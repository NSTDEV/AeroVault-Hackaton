use aiken/collection/dict
use aiken/collection/list
use aiken/crypto.{VerificationKeyHash}
use cardano/address.{Script, VerificationKey}
use cardano/assets.{
  PolicyId, from_asset, from_lovelace, lovelace_of, quantity_of, tokens,
}
use cardano/transaction.{
  InlineDatum, Input, Output, OutputReference, Transaction, placeholder,
}
use contracts_library/authorization
use helpers.{mock_output_reference, test_policy_id}

const marker = "AEROGARDEN"

const flexible = 1

const shared = 2

pub type Action {
  Open
  TopUp
  Harvest
}

fn authorized(owner: VerificationKeyHash, tx: Transaction) -> Bool {
  authorization.is_authorized(
    VerificationKey(owner),
    tx.extra_signatories,
    tx.withdrawals,
  )
}

fn valid_mint(tx: Transaction, policy: PolicyId, amount: Int) -> Bool {
  ( tx.mint |> tokens(policy) |> dict.to_pairs() ) == [Pair(marker, amount)]
}

fn carries_pot(output: Output, policy: PolicyId) -> Bool {
  output.address.payment_credential == Script(policy) && quantity_of(
    output.value,
    policy,
    marker,
  ) == 1
}

fn pot_value(output: Output, policy: PolicyId) -> Bool {
  let value = assets.merge(
    from_lovelace(lovelace_of(output.value)),
    from_asset(policy, marker, 1),
  )
  output.value == value
}

validator garden(
  owner: VerificationKeyHash,
  target: Int,
  kind: Int,
  seed: OutputReference,
) {
  mint(action: Action, policy: PolicyId, tx: Transaction) {
    when action is {
      Open -> {
        expect [pot] = list.filter(
          tx.outputs,
          fn(out) { carries_pot(out, policy) },
        )
        and {
          target >= 2_000_000,
          kind >= 0 && kind <= 2,
          valid_mint(tx, policy, 1),
          authorized(owner, tx),
          list.any(tx.inputs, fn(input) { input.output_reference == seed }),
          pot_value(pot, policy),
          lovelace_of(pot.value) >= 2_000_000,
        }
      }
      Harvest -> and {
          valid_mint(tx, policy, -1),
          list.any(tx.inputs, fn(input) { carries_pot(input.output, policy) }),
        }
      TopUp -> False
    }
  }

  spend(
    _datum: Option<Data>,
    action: Action,
    ref: OutputReference,
    tx: Transaction,
  ) {
    expect Some(own) = list.find(
      tx.inputs,
      fn(input) { input.output_reference == ref },
    )
    expect Script(policy) = own.output.address.payment_credential
    let balance = lovelace_of(own.output.value)
    expect carries_pot(own.output, policy) && pot_value(own.output, policy)
    when action is {
      TopUp -> {
        expect [next] = list.filter(
          tx.outputs,
          fn(out) { carries_pot(out, policy) },
        )
        and {
          kind == shared || authorized(owner, tx),
          dict.is_empty(tokens(tx.mint, policy)),
          pot_value(next, policy),
          lovelace_of(next.value) > balance,
        }
      }
      Harvest -> {
        let tag: Data = ref
        and {
          authorized(owner, tx),
          kind == flexible || balance >= target,
          valid_mint(tx, policy, -1),
          list.any(
            tx.outputs,
            fn(out) {
              out.address.payment_credential == VerificationKey(owner) && out.datum == InlineDatum(
                tag,
              ) && lovelace_of(out.value) >= balance
            },
          ),
        }
      }
      Open -> False
    }
  }

  else(_) {
    fail
  }
}

const owner = #"11111111111111111111111111111111111111111111111111111111"

const target = 10_000_000

fn pot(amount: Int) -> Output {
  Output {
    address: address.from_script(test_policy_id),
    value: assets.merge(
      from_lovelace(amount),
      from_asset(test_policy_id, marker, 1),
    ),
    datum: transaction.NoDatum,
    reference_script: None,
  }
}

fn old_pot(amount: Int) -> Input {
  Input { output_reference: mock_output_reference(1), output: pot(amount) }
}

fn top_up(amount: Int, signed: Bool) -> Transaction {
  Transaction {
    ..placeholder,
    inputs: [old_pot(5_000_000)],
    outputs: [pot(amount)],
    extra_signatories: if signed {
      [owner]
    } else {
      []
    },
  }
}

fn harvest(amount: Int, paid: Int, signed: Bool, tag_ok: Bool) -> Transaction {
  let tag: Data = mock_output_reference(
    if tag_ok {
      1
    } else {
      2
    },
  )
  Transaction {
    ..placeholder,
    inputs: [old_pot(amount)],
    outputs: [
      Output {
        address: address.from_verification_key(owner),
        value: from_lovelace(paid),
        datum: InlineDatum(tag),
        reference_script: None,
      },
    ],
    extra_signatories: if signed {
      [owner]
    } else {
      []
    },
    mint: from_asset(test_policy_id, marker, -1),
  }
}

fn try_spend(kind: Int, action: Action, tx: Transaction) -> Bool {
  garden.spend(
    owner,
    target,
    kind,
    mock_output_reference(0),
    None,
    action,
    mock_output_reference(1),
    tx,
  )
}

test planting_requires_seed_and_owner() {
  let seed = mock_output_reference(0)
  let tx = Transaction {
    ..placeholder,
    inputs: [Input { output_reference: seed, output: pot(5_000_000) }],
    outputs: [pot(5_000_000)],
    mint: from_asset(test_policy_id, marker, 1),
    extra_signatories: [owner],
  }
  and {
    garden.mint(owner, target, 0, seed, Open, test_policy_id, tx),
    !garden.mint(
      owner,
      target,
      0,
      seed,
      Open,
      test_policy_id,
      Transaction { ..tx, inputs: [] },
    ),
    !garden.mint(
      owner,
      target,
      0,
      seed,
      Open,
      test_policy_id,
      Transaction { ..tx, extra_signatories: [] },
    ),
  }
}

test shared_accepts_guest() {
  try_spend(shared, TopUp, top_up(8_000_000, False))
}

test private_rejects_guest() {
  !try_spend(0, TopUp, top_up(8_000_000, False))
}

test top_up_cannot_reduce_savings() {
  !try_spend(0, TopUp, top_up(4_000_000, True))
}

test permanent_harvest_unlocks_at_goal() {
  try_spend(0, Harvest, harvest(target, target, True, True)) && !try_spend(
    0,
    Harvest,
    harvest(5_000_000, 5_000_000, True, True),
  )
}

test flexible_harvest_can_be_early() {
  try_spend(flexible, Harvest, harvest(5_000_000, 5_000_000, True, True))
}

test only_owner_can_harvest_shared_pot() {
  !try_spend(shared, Harvest, harvest(target, target, False, True))
}

test cannot_reuse_or_shorten_payout() {
  !try_spend(0, Harvest, harvest(target, target, True, False)) && !try_spend(
    0,
    Harvest,
    harvest(target, target - 1, True, True),
  )
}

test marker_must_burn_on_harvest() {
  let tx = harvest(target, target, True, True)
  and {
    garden.mint(
      owner,
      target,
      0,
      mock_output_reference(0),
      Harvest,
      test_policy_id,
      tx,
    ),
    !try_spend(0, Harvest, Transaction { ..tx, mint: assets.zero }),
  }
}
