# AeroVault

[English](#english) · [Español](#español)

## English

Built by **Nahuel Troncoso** as a solo entry for the Cardano DevX Hackathon.

AeroVault turns savings goals into a small Frutiger Aero garden. Plant with test ADA on Cardano Preprod, water the pot with another deposit, and harvest to withdraw according to the pot's rules. The plant grows with the confirmed on-chain balance.

| Pot | Deposits and withdrawals |
| --- | --- |
| Permanent | The owner adds funds and can withdraw the full balance at the goal. |
| Nursery | The owner can add funds or withdraw the full balance at any time. |
| Shared | Anyone with the pot code can add funds. Only the owner can withdraw, once the goal is reached. |

### Run the demo

1. Sign in to [Blockfrost](https://blockfrost.io/), then choose **Add project**, select **Cardano Preprod** and save. Copy the **Project ID**. At the root of this repo, copy `.env.example` to `.env.local` and paste your key after `AV_BLOCKFROST_PROJECT_ID=`. Keep the key in `.env.local` on your machine.
2. From the repository root, run `just frontend`. Open [the home page](http://127.0.0.1:4173) and choose **Open the garden**. Use Node.js 24, Aiken 1.1.24 and `just`. On Windows, run the command in Git Bash.
3. Switch Lace to **Preprod**, load test ADA from the Cardano testnet faucet and connect. Use a funded wallet with at least two separate ADA-only outputs so one can cover collateral. Start with at least 20 tADA to cover the demo, fees and the reference script output.
4. For a quick demo, plant a **Permanent** pot with **5 tADA** toward a **10 tADA** goal. Once it confirms, **Harvest** should be disabled. Water it with **5 tADA** and wait for confirmation. Harvest returns all **10 tADA** to the wallet that planted it. Each action asks for a wallet signature.

The browser keeps the pot names and codes. Use **Copy code** to back up a pot. On another device, paste it under **Open or restore a pot**. For a shared pot, a second wallet can use the same code to send a contribution. To move the whole garden, download a backup from the recovery panel and import it on the new device. The backup contains pot details and preferences. Continue using the same Preprod wallet to withdraw your funds.

Once you connect, AeroVault remembers your wallet on this browser. It restores an authorized connection through Lace, which handles unlocking and signing. Harvested plants move to **Harvested**, where you can see the recovered amount and transaction.

### Tests

- `just build` compiles the Aiken validators and bundles the blueprint for MeshJS.
- `just test` runs Aiken tests, MeshJS tests and the Yaci DevKit integration. The Garden tests cover seed and owner authorization, growth with another wallet, early withdrawal, and the owner receiving the full balance. The GitHub Actions workflow requires the Yaci integration on Linux.
### Preprod deployment

Planting publishes the applied validator as a reference script in an owner-controlled output. Each pot has its own script address and marker policy ID. The three values below identify the same example pot on Preprod.

| Example Preprod pot | Verified value |
| --- | --- |
| Script address | `addr_test1wzu23kn3mlvj2ljpw6tzqlucd2m8pkmny98c3v5emmxzaec9n3umr` |
| Policy ID | `b8a8da71dfd9257e417696207f986ab670db73214f88b299decc2ee7` |
| Planting and reference script transaction | [View on Cardanoscan](https://preprod.cardanoscan.io/transaction/fb5cabc9a1172b164f1c86b14538b6ea1f9aaaa83adcbfee31e2a788f95bc010) |

The validator uses the authorization predicate from **ContractsLibrary for Aiken v0.2.0**. The repository builds on the `cardano-init` scaffold and its Gift Card sample. AeroVault’s interface, illustration and pot logic were made for this version. See [the protocol spec](spec/aerogarden.md) for the inputs, outputs and rules.

The business model would sell optional garden looks. Deposits fund the savings goals.

## Español

Hecho por **Nahuel Troncoso** como participación individual en el Cardano DevX Hackathon.

AeroVault convierte metas de ahorro en un jardín Frutiger Aero. Plantás con ADA de prueba en Cardano Preprod, regás con otro aporte y cosechás para retirar el saldo según las reglas de la maceta. La planta crece con el saldo confirmado en la red.

| Maceta | Aportes y retiros |
| --- | --- |
| Permanente | Quien plantó aporta y puede retirar el saldo completo al llegar a la meta. |
| Semillero | Quien plantó puede aportar o retirar el saldo completo en cualquier momento. |
| Compartida | Cualquiera con el código puede aportar. Quien plantó retira al llegar a la meta. |

### Cómo probarlo

1. Iniciá sesión en [Blockfrost](https://blockfrost.io/), elegí **Add project**, seleccioná **Cardano Preprod** y guardá. Copiá el **Project ID**. En la raíz del repo, copiá `.env.example` a `.env.local` y pegá la clave después de `AV_BLOCKFROST_PROJECT_ID=`. Guardá la clave en tu copia local de `.env.local`.
2. Desde la raíz del repo, ejecutá `just frontend`. Abrí [la portada](http://127.0.0.1:4173) y elegí **Entrar al jardín**. Usá Node.js 24, Aiken 1.1.24 y `just`. En Windows, corré el comando desde Git Bash.
3. Cambiá Lace a **Preprod**, pedí tADA en el faucet de Cardano y conectá la billetera. Prepará al menos dos salidas separadas con solo ADA de prueba, así una puede quedar como garantía. Para la demo, empezá con al menos 20 tADA para cubrir los aportes, las comisiones y la salida con el script de referencia.
4. Plantá una maceta **Permanente** con **5 tADA** y una meta de **10 tADA**. Cuando confirme, **Cosechar** tiene que aparecer deshabilitado. Regá con otros **5 tADA**, esperá la confirmación y cosechá para devolver los **10 tADA** a la billetera que plantó. Cada operación se firma desde Lace.

El navegador guarda los nombres y códigos. Usá **Copiar código** para guardar una copia de la maceta y **Abrir o recuperar una maceta** para volver a agregarla desde otro navegador. En una maceta compartida, una segunda billetera puede usar ese mismo código para aportar. Para mover todo el jardín, descargá una copia desde el panel de recuperación e importala en el otro equipo. La copia contiene los datos de las macetas y sus estilos. Para retirar fondos, usá la misma billetera de Preprod.

Una vez que conectás, AeroVault recuerda tu billetera en este navegador. Si Lace mantiene el permiso, recupera la conexión. Lace se encarga del desbloqueo y la firma. Las plantas pasan a **Cosechadas** con el importe recuperado y su transacción.

### Pruebas y Preprod

- `just build` compila los validadores de Aiken y prepara el blueprint para MeshJS.
- `just test` corre las pruebas de Aiken, MeshJS y la integración con Yaci DevKit. Las pruebas del jardín cubren la firma de quien planta, el aporte desde otra billetera, el retiro antes de la meta y que se devuelva el saldo completo a quien plantó. GitHub Actions exige que corra la integración en Linux.
- Al plantar se publica el script de referencia en una salida controlada por quien plantó. La [tabla de despliegue en Preprod](#preprod-deployment) reúne la dirección del script, el policy ID y la transacción de la maceta de ejemplo.

El contrato usa la autorización de **ContractsLibrary para Aiken v0.2.0**. El proyecto parte del scaffold de `cardano-init` y conserva el ejemplo Gift Card. La interfaz, la ilustración y la lógica de macetas se hicieron para esta versión. Los detalles del contrato están en [la especificación](spec/aerogarden.md).

El modelo de negocio sería vender aspectos opcionales para el jardín. Los depósitos van a las metas de ahorro.
