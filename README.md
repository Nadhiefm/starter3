# Vector Valley · Sprint 03 · Pelataran Menara

**25TI2103 Aljabar Linear (Praktikum) · Semester III · Bab 5**

Sprint 03 starts in the Level 3 courtyard. It has its own Rust/WASM engine, Axum server, SQLite database, and login session. You can start with a fresh account. Your starting party contains Slime Tunas and Slime Bara. Open **Tim** and choose **Slime aktif** in the courtyard to switch slimes before an encounter.

## Run locally

`advance` and `stationary` are implemented in `game_wasm/src/markov.rs`.

Install Git, Rust/Cargo, the `wasm32-unknown-unknown` target, `wasm-pack`, and your platform's C/C++ build tools. Run from this folder:

```sh
rustup target add wasm32-unknown-unknown
cd game_wasm
cargo test --locked
wasm-pack build --target web --out-dir ../public/pkg
cd ../server
cargo run --locked
```

Open [http://localhost:43104](http://localhost:43104/) and use this example test account.

- Username `uji-sprint03`
- Password `Vector-Uji-03!`

The server creates the account the first time you log in with an unused username. If the example username already has a different password, choose a new test username. Use the same password when you log in again.

Use `VECTOR_VALLEY_PORT` to choose a different port if you run another copy. The database is created at `server/game.db`.

## Play

1. Move through the courtyard with WASD, the arrow keys, or the on-screen arrows. Stand beside the **POLBAN** sign near the arena and press **E** or tap the interaction button. Read **POLBAN ALIN MR** for a hint about the Trainer's challenge. Use the same control beside the Trainer to start a duel.
2. Choose **Serang** or **Bertahan**. The game advances the distribution in Rust and samples the enemy action. No percentage input is required.
3. Compare the distribution for the completed turn with the action and HP summary. For a Trainer, the first turn shows 80% Serang and 20% Bertahan. The next shows 70% and 30%.
4. To catch a slime, approach a wild one on the paths and interact. Reduce its HP to half or less while keeping it alive, then choose **Tangkap**. Choose a captured slime under **Slime aktif** for a later duel. The Trainer keeps their slime.
5. In the courtyard, open the weather menu at the top right and use **Perbarui cuaca** to advance the weather. Log in again with the same account to check your saved weather, captured slimes, and completed turns.

Once the game saves the final turn, use **Kembali ke Pelataran** to return to the same tile. Check **Tim → Status debug** for the tile, camera offset, nearby encounter, and save status.

## Chapter 5 · Markov chains

Treat a probability distribution as a column vector $x_k$. Each column of the transition matrix $P$ describes the next-state probabilities from the corresponding current state. Entries are nonnegative and each column sums to one. Compute $x_{k+1}=Px_k$.

For the reference matrix with columns `(0.8, 0.2)` and `(0.3, 0.7)`, the first step from `(1, 0)` yields `(0.8, 0.2)`. Iterating approaches the stationary distribution `(0.6, 0.4)`. Compare distributions with a tolerance because floating-point results are approximate.

## Student work and evidence

- Complete the two exercises in `game_wasm/src/markov.rs`. Run the supplied tests, then build WASM and demonstrate how the displayed probabilities relate to the next action or weather state.
- Review `migrations/03_weather_and_battle.sql`. Trace a turn from the engine to the API and SQLite. Explain how the unique turn key prevents duplicate log entries when the browser retries a save. Show that a caught slime, the current weather, and completed turns are still available after a server restart and login.
- Fill in [the Sprint 03 Word jobsheet](docs/JOBSHEET_BAB5_VECTOR_VALLEY.docx) with your calculations, code, test output, and screenshots. Submit the completed jobsheet and source through Microsoft Teams. Use a test account for your evidence.

Reference: Howard Anton and Chris Rorres, *Elementary Linear Algebra: Applications Version*, 11th ed., §5.5, Dynamical Systems and Markov Chains.

## Tampilan Sprint 03

Setelah login, pilih **Jelajahi pelataran**. Baca papan JTK di kiri dengan E. Trainer merah berada dua langkah ke kanan dari titik awal. Menu **Cuaca dan musim** mengatur tampilan semi, gugur, atau salju. Pratinjau cuaca hanya berlaku pada kanvas di menu. **Perbarui cuaca** menjalankan transisi Markov dan menyimpan keadaan hasil sampling. Pengaturan visual bersifat sementara.

Karakter dan efek memakai Ninja Adventure (CC0) dari Pixel-Boy dan AAA. Komponen UI memakai [Complete UI Essential Pack Free oleh Crusenho](https://crusenho.itch.io/complete-ui-essential-pack) dengan lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ukuran dan tata letak disesuaikan melalui CSS. Lihat [kredit aset](public/sprites/credits.txt). Tekstur tanah dibuat menggunakan AI. Folder public/pkg dihasilkan saat build WASM.

Jika WASM sudah dibangun dan ruang disk terbatas, jalankan server dari folder server di PowerShell dengan konfigurasi yang dipakai saat pengujian.

```powershell
$env:CARGO_PROFILE_DEV_DEBUG = '0'
$env:CARGO_INCREMENTAL = '0'
cargo run --locked
```
