// Kelas Induk
class Karyawan {
  constructor(nama, gaji) {
    this.nama = nama;
    this.gaji = gaji;
  }

  hitungBonus() {
    return 0;
  }
}

// Kelas Turunan: Karyawan Tetap
class KaryawanTetap extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.10; // Bonus 10%
  }
}

// Kelas Turunan: Karyawan Kontrak
class KaryawanKontrak extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.05; // Bonus 5%
  }
}


const Budi = new KaryawanTetap("Budi", 8000000);

const Sita = new KaryawanKontrak("Sita", 6000000);

console.log("Bonus Budi:", Budi.hitungBonus());
console.log("Bonus Sita", Sita.hitungBonus());

const total = Budi.hitungBonus() + Sita.hitungBonus();
console.log("Total Bonus:", total);