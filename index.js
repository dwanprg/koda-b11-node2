import { stdin as input, stdout as output } from "node:process";
import readline from "node:readline/promises";
import { withoutMoment } from "./convert-manual.js";
import { withMoment } from "./convert-moment.js";

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    while (true) {
      console.clear();
      console.log(" ======== PROGRAM CONVERT TANGGAL ========");
      console.log("1. Convert With Moment");
      console.log("2. Convert Without Moment");
      console.log("0. Keluar");
      console.log("------------------------------------------");

      const choice = (await rl.question("Pilih metode (0-2): ")).trim();

      if (choice === "0") {
        console.clear();
        console.log("Program selesai. Terima kasih!");
        return;
      }

      if (choice !== "1" && choice !== "2") {
        console.clear();
        console.log("Pilihan menu tidak valid!\n");
        continue;
      }

      console.clear();
      loopDate: while (true) {
        console.log(
          `=== Metode: ${choice === "1" ? "With Moment" : "Without Moment"} ===`,
        );
        const inputDate = (
          await rl.question(
            "Masukkan tanggal (DD-MM-YYYY) atau ketik '0' untuk kembali ke Menu Utama: ",
          )
        ).trim();

        if (inputDate === "0") {
          break;
        }

        const result =
          choice === "1" ? withMoment(inputDate) : withoutMoment(inputDate);

        if (!result) {
          console.clear();
          console.log("Format tanggal salah\n");
        } else {
          console.clear();
          console.log(`Hasil konversi: ${result}`);

          while (true) {
            console.log("\n-----------------------------------------");
            console.log("1. Convert tanggal lagi");
            console.log("2. Kembali ke Menu Utama");
            console.log("0. Keluar program");
            const action = (await rl.question("Pilih opsi (0-2): ")).trim();

            switch (action) {
              case "1":
                console.clear();
                continue loopDate;
              case "2":
                break loopDate;
              case "0":
                console.clear();
                console.log("Program selesai. Terima kasih!");
                return;
              default:
                console.clear();
                console.log(`Hasil konversi: ${result}`);
                console.log("\nPilihan tidak valid!");
                break;
            }
          }
        }
      }
    }
  } catch (err) {
    console.clear();
    if (err.name === "AbortError") {
      console.log("Program dihentikan. Terima kasih!");
    } else {
      console.error("Terjadi kesalahan:", err.message);
    }
  } finally {
    rl.close();
  }
}

main();
