const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Masukkan Nama: ', (nama) => {
  rl.question('Masukkan Umur: ', (umur) => {
    const age = parseInt(umur);

    if (age < 21) {
      const sisaUmur = 21 - age;
      console.log(`Maaf ${nama}, umur kamu kurang ${sisaUmur} tahun lagi`);
      rl.close();
    } else {
      rl.question('Masukkan Jumlah Uang: ', (uang) => {
        const money = parseInt(uang);

        if (money < 500000) {
          console.log(`Maaf ${nama}, uang kamu cuma ${money}, datang lagi lain kali`);
        } else {
          console.log(`Selamat datang ${nama}`);
        }
        rl.close();
      });
    }
  });
});
