// =====================================================================
//  Fitur Urutkan Transaksi Berdasarkan Harga Satuan (`unit_price`)
//  Aplikasi Point-of-Sale (POS) Kedai Kopi · Dataset Coffee Shop Sales
//  - versiIteratif : Selection Sort (iteratif)
//  - versiRekursif : Quick Sort (rekursif)
// =====================================================================

let DATA_TRANSAKSI_CSV = [];

function deteksiPemisah(barisHeader) {
  let jumlahPipe = 0;
  let jumlahKoma = 0;
  for (let i = 0; i < barisHeader.length; i++) {
    if (barisHeader[i] === "|") jumlahPipe++;
    if (barisHeader[i] === ",") jumlahKoma++;
  }
  return jumlahPipe >= jumlahKoma ? "|" : ",";
}

function parseCSVTransaksi(teksCSV) {
  if (!teksCSV || typeof teksCSV !== "string") return [];

  const barisMentah = teksCSV.split(/\r?\n/);
  const barisValid = [];
  for (let i = 0; i < barisMentah.length; i++) {
    const trimmed = barisMentah[i].trim();
    if (trimmed.length > 0) barisValid.push(trimmed);
  }
  if (barisValid.length < 2) return [];

  const delimiter = deteksiPemisah(barisValid[0]);
  const header = barisValid[0].split(delimiter).map(h => h.trim());

  const idxHarga = header.indexOf("unit_price");
  const idxTanggal = header.indexOf("transaction_date");
  const idxLokasi = header.indexOf("store_location");

  if (idxHarga === -1) return [];

  const hasil = [];
  for (let i = 1; i < barisValid.length; i++) {
    const kolom = barisValid[i].split(delimiter);
    const harga = Number((kolom[idxHarga] || "").trim());
    if (Number.isNaN(harga)) continue;

    hasil.push({
      unit_price: harga,
      transaction_date: idxTanggal >= 0 ? (kolom[idxTanggal] || "").trim() : "",
      store_location: idxLokasi >= 0 ? (kolom[idxLokasi] || "").trim() : ""
    });
  }
  return hasil;
}

function importDatasetDariTeks(teksCSV) {
  const parsed = parseCSVTransaksi(teksCSV);
  if (parsed.length > 0) {
    DATA_TRANSAKSI_CSV = parsed;
  }
  return DATA_TRANSAKSI_CSV.length;
}

async function importDatasetDariURL(urlCSV = "./coffee-shop-sales-revenue.csv") {
  const respon = await fetch(urlCSV);
  if (!respon.ok) {
    throw new Error(`Gagal memuat CSV (${respon.status})`);
  }
  const teks = await respon.text();
  return importDatasetDariTeks(teks);
}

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


// Ganti data = "acak" | "terurut" | "terbalik" sesuai kebutuhan untuk menguji algoritma sesuai data yang diinginkan
// TIPE_DATA = "acak" untuk cek data yang acak
// TIPE_DATA = "terurut" untuk cek data yang sudah terurut (base case)
// TIPE_DATA = "terbalik" untuk cek data yang terbalik (worst case)

const TIPE_DATA = "acak";

function buatData(n) {
  const sumber = DATA_TRANSAKSI_CSV.length > 0 ? DATA_TRANSAKSI_CSV : DATA_CADANGAN;
  const hasil = new Array(n);
  const langkah = sumber.length > 1 ? 9973 : 1;

  for (let i = 0; i < n; i++) {
    const idxSumber = (i * langkah) % sumber.length;
    const item = sumber[idxSumber];
    hasil[i] = {
      unit_price: Number(item.unit_price),
      transaction_date: item.transaction_date,
      store_location: item.store_location
    };
  }

  if (TIPE_DATA === "terurut") {
    return versiIteratif(hasil);
  }

  if (TIPE_DATA === "terbalik") {
    const terurutNaik = versiIteratif(hasil);
    const terurutTurun = new Array(n);
    for (let i = 0; i < n; i++) {
      terurutTurun[i] = terurutNaik[n - 1 - i];
    }
    return terurutTurun;
  }

  return hasil;
}

// Ukuran masukan yang diuji
const UKURAN_N = [100, 200, 400, 800, 1000, 1500, 2000, 4000];
// Berapa kali tiap pengukuran diulang (diambil rata-ratanya)
const ULANG = 5;
