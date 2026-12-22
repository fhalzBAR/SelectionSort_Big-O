// =====================================================================
//  Algoritma Selection Sort (Iteratif vs Rekursif)
// =====================================================================

// Versi ITERATIF: Selection Sort berdasarkan unit_price (ascending)
function versiIteratif(data) {
  const arr = data.slice();
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (Number(arr[j].unit_price) < Number(arr[minIdx].unit_price)) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
    }
  }

  return arr;
}

// Versi REKURSIF: Quick Sort berdasarkan unit_price (ascending)
function versiRekursif(data, low = 0, high = null, arr = null) {
  const kerja = arr === null ? data.slice() : arr;
  const kanan = high === null ? kerja.length - 1 : high;

  if (low >= kanan) return kerja;

  const pivot = Number(kerja[kanan].unit_price);
  let i = low - 1;

  for (let j = low; j < kanan; j++) {
    if (Number(kerja[j].unit_price) <= pivot) {
      i++;
      const tmp = kerja[i];
      kerja[i] = kerja[j];
      kerja[j] = tmp;
    }
  }

  const tmpPivot = kerja[i + 1];
  kerja[i + 1] = kerja[kanan];
  kerja[kanan] = tmpPivot;

  const p = i + 1;
  versiRekursif(data, low, p - 1, kerja);
  versiRekursif(data, p + 1, kanan, kerja);

  return kerja;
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
