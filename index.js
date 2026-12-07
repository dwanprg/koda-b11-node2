import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";
import { withMoment } from "./convert-moment.js";
import { withOutMoment } from "./convert-manual.js";

async function main() {
  const rl = readline.createInterface({ input, output });

  while (true) {
    console.log(" ======== PROGRAM CONVERT TANGGAL ========");
    console.log("1. Convert With Moment");
    console.log("2. Convert With Out Moment");
    console.log("0. Keluar");
    console.log("------------------------------------------");

    const choice = (await rl.question("Pilih metode (0-2): ")).trim();

    if (choice === "0") {
      console.log("Program selesai. Terima kasih!");
      rl.close();
      return;
    }

    if (choice !== "1" && choice !== "2") {
      console.log("Pilihan menu tidak valid!");
      continue;
    }

    loopDate: while (true) {
      const inputDate = (
        await rl.question(
          "\nMasukkan tanggal (DD-MM-YYYY) atau ketik '0' untuk kembali ke Menu Utama: ",
        )
      ).trim();

      if (inputDate === "0") {
        break;
      }

      const result =
        choice === "1" ? withMoment(inputDate) : withOutMoment(inputDate);

      if (!result) {
        console.log("Format tanggal salah");
      } else {
        console.log(`Hasil konversi: ${result}`);

        while (true) {
          console.log("\n-----------------------------------------");
          console.log("1. Convert tanggal lagi");
          console.log("2. Kembali ke Menu Utama");
          console.log("0. Keluar program");
          const action = (await rl.question("Pilih opsi (0-2): ")).trim();

          switch (action) {
            case "1":
              continue loopDate;
            case "2":
              break loopDate;
            case "0":
              console.log("Program selesai. Terima kasih!");
              rl.close();
              return;
            default:
              console.log("Pilihan tidak valid!");
              break;
          }
        }
      }
    }
  }
}

main();
