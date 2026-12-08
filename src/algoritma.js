// =====================================================================
//  GANTI BAGIAN INI dengan algoritma dari nomor studi kasus kelompokmu.
//  Contoh di bawah: menjumlahkan semua elemen array (O(n)).
//  Dilarang memakai fungsi bawaan seperti Array.sort(), indexOf(), dll.
// =====================================================================

// Versi ITERATIF
function versiIteratif(data) {
  const arr = data.slice();
  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    const tmp = arr[i];
    arr[i] = arr[minIdx];
    arr[minIdx] = tmp;
  }
  return arr;
}

// Versi REKURSIF (bagi dua supaya kedalaman rekursi hanya log n, aman dari stack overflow)
function versiRekursif(data, kiri = 0, kanan = data.length - 1) {
  if (kiri > kanan) return 0;                 // base case: kosong
  if (kiri === kanan) return data[kiri];      // base case: satu elemen
  const tengah = Math.floor((kiri + kanan) / 2);
  return versiRekursif(data, kiri, tengah) + versiRekursif(data, tengah + 1, kanan);
}

// Membuat data uji berukuran n. Ganti dengan data dari dataset kalian.
function buatData(n) {
  const data = new Array(n);
  for (let i = 0; i < n; i++) data[i] = Math.floor(Math.random() * 1000);
  return data;
}

// Ukuran masukan yang diuji
const UKURAN_N = [1000, 5000, 10000, 50000, 100000, 500000, 1000000];
// Berapa kali tiap pengukuran diulang (diambil rata-ratanya)
const ULANG = 5;
