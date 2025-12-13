const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question('Masukkan Nama: ', (nama) => {
rl.question('Masukkan Umur: ', (umur) => {
    const age = parseInt(umur);

    // Validasi Umur
    if (age < 21) {
    const sisaUmur = 21 - age;
    console.log(`Maaf ${nama}, umur kamu kurang ${sisaUmur} tahun lagi`);
    rl.close();
    } else {
    console.log("Umur cukup, lanjut ke pengecekan uang...");
    rl.close();
    }
});
});