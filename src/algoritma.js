// =====================================================================
//  Algoritma Selection Sort (Iteratif vs Rekursif)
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

// Versi REKURSIF
function versiRekursif(data, i = 0, arr = data.slice()) {
  if (i >= arr.length - 1) return arr;

  let minIdx = i;
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[j] < arr[minIdx]) minIdx = j;
  }
  const tmp = arr[i];
  arr[i] = arr[minIdx];
  arr[minIdx] = tmp;

  return versiRekursif(data, i + 1, arr);
}

// Isi data array
// Ganti data = "acak" | "terurut" | "terbalik" sesuai kebutuhan untuk menguji algoritma sesuai data yang diinginkan
// data = "acak" untuk cek data yang acak
// data = "terurut" untuk cek data yang sudah terurut (base case)
// data = "terbalik" untuk cek data yang terbalik (worst case)

const data = "acak";

function buatData(n) {
  const data = new Array(n);
  for (let i = 0; i < n; i++) {
    if (data === "terurut") {
      data[i] = Math.floor((i / n) * 101);
    } else if (data === "terbalik") {
      data[i] = 100 - Math.floor((i / n) * 101);
    } else {
      data[i] = Math.floor(Math.random() * 101);
    }
  }
  return data;
}

// Ukuran masukan yang diuji
const UKURAN_N = [100, 250, 500, 1000, 2000, 4000];
// Berapa kali tiap pengukuran diulang (diambil rata-ratanya)
const ULANG = 5;
