# AeroVault pots

A pot holds lovelace and one marker named `AEROGARDEN` at a parameterized Plutus V3 script address. The script uses the owner payment key hash, a target in lovelace, a kind (permanent = 0, nursery = 1, shared = 2), and a one-time seed output reference. The applied script hash is also the marker policy ID.

| Transaction | Rules |
| --- | --- |
| Plant | The owner signs and spends the seed UTxO. Mint one marker and place it alongside at least 2 tADA in a single pot output. The frontend transaction also publishes the applied validator as a reference script in a separate owner-controlled output. |
| Top up | Spend the current pot and keep one marker at its script address. The new pot has a strictly larger lovelace balance. The owner signs for permanent and nursery pots. Anyone can fund a shared pot. |
| Harvest | The owner signs. Permanent and shared pots require the target balance. The entire pot balance goes back to the owner's payment key, and the marker is burned. The payout has an inline datum with the consumed pot output reference, so a payout cannot satisfy two withdrawals. |

One pot can exist per seed and policy. The on-chain balance is the source of truth for growth. Shared contributions become part of the owner's pot. The current user interface supports closing a pot and withdrawing its full balance. It stores names and pot configurations locally and exports them in a recoverable pot code.
