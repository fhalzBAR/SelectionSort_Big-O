# Mengurutkan Nilai Mahasiswwa dengan Selection Sort Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): **[isi nomor]**

## 1. Judul
Mengurutkan Nilai Mahasiswwa dengan Selection Sort Iteratif vs Rekursif.

## 2. Anggota Kelompok
| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
|108082500030|Faiz Haidar Al Faruqi|---|
|108082530007|Muhammad Faiz Dwi Riskha Kertanegara|---|
|108082500008|Raihan Dwi Fatturrahman|---|
|108082500032|Moch Hazzel Saputra Yachya|---|

## 3. Deskripsi Studi Kasus
Program ini dibuat untuk mengurutkan data nilai mahasiswa secara menaik (ascending) menggunakan algoritma Selection Sort dalam dua pendekatan, yaitu versi iteratif dan versi rekursif. Tujuannya adalah membandingkan waktu eksekusi (running time) dari kedua pendekatan tersebut dengan berbagai ukuran data masukan sejumlah n data. Dengan demikian, program membantu mempermudah analisis efisiensi dan kompleksitas algoritma pengurutan nilai mahasiswa secara langsung.

**Dataset:**
Sumber: Data simulasi (dibangkitkan secara acak oleh program pada rentang nilai `0–100`).
Jumlah data: Variasi ukuran masukan n.
Kolom: Nilai (bilangan bulat `0-100`).


## 4. Deskripsi Dua Algoritma
### 4.1 Versi Iteratif
Selection Sort iteratif merupakan algoritma pengurutan yang menggunakan perulangan (looping) untuk mencari nilai terkecil dari bagian array yang belum terurut. Nilai terkecil tersebut kemudian ditukar dengan elemen pada posisi awal bagian yang belum terurut. Proses ini dilakukan secara berulang hingga seluruh data nilai mahasiswa tersusun secara menaik (ascending).

Potongan kode:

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

### 4.2 Versi Rekursif
Selection Sort rekursif merupakan algoritma pengurutan yang menggunakan pemanggilan fungsi secara berulang (recursion) untuk mengurutkan data. Cara kerjanya hampir sama dengan versi iteratif, yaitu mencari nilai terkecil dari bagian array yang belum terurut, kemudian menukarnya dengan elemen pada posisi awal. Perbedaannya terletak pada penggunaan pemanggilan fungsi kembali untuk melanjutkan proses pengurutan ke posisi berikutnya.
Potongan kode:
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

Base case: Kondisi berhenti terdapat pada pernyataan if (i >= arr.length - 1) return arr;. Artinya, proses rekursi akan berhenti ketika indeks sudah mencapai elemen terakhir karena seluruh data telah selesai diurutkan.
Recursive case: Kondisi rekursif terjadi ketika indeks belum mencapai elemen terakhir. Fungsi akan mencari nilai terkecil, melakukan pertukaran posisi, kemudian memanggil dirinya sendiri dengan indeks i + 1 untuk melanjutkan pengurutan.

### 4.3 Alasan Pemilihan
Algoritma Selection Sort dipilih karena memiliki cara kerja yang sederhana dan mudah dipahami, sehingga cocok digunakan untuk mempelajari serta menganalisis kompleksitas algoritma pengurutan. Algoritma ini juga memiliki dua pendekatan implementasi, yaitu iteratif dan rekursif, yang memungkinkan kelompok kami membandingkan perbedaan waktu eksekusi dan penggunaan memori dari kedua pendekatan tersebut. Studi kasus pengurutan nilai mahasiswa dipilih karena data nilai berupa bilangan yang dapat diurutkan secara menaik (ascending). Selain itu, jumlah data dapat divariasikan untuk mengetahui bagaimana pertambahan ukuran masukan memengaruhi kinerja algoritma. Dengan demikian, melalui studi kasus ini, kelompok kami dapat memahami perbedaan pendekatan iteratif dan rekursif serta menganalisis efisiensi keduanya berdasarkan hasil pengujian.

## 5. Cara Menjalankan Aplikasi
```bash
# contoh untuk HTML/JS murni
git clone https://github.com/[username]/[nama-repo].git
cd [nama-repo]/src
# buka index.html di browser (atau pakai ekstensi Live Server di VS Code)
```
Tuliskan juga kebutuhan instalasi jika memakai Flask, Django, Node.js, dan lain-lain.

## 6. Screenshot Aplikasi
Simpan gambar di folder `screenshots/`, lalu tampilkan:

![Tampilan utama](screenshots/tampilan-utama.png)
![Hasil pengukuran](screenshots/hasil-pengukuran.png)

## 7. Grafik Perbandingan Running Time
![Grafik running time](screenshots/grafik-running-time.png)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| 100 | 0.1200 | 0.1000 |
| 250 | 0.1000 | 0.2000 |
| 500 | 0.3400 | 0.4000 |
| 1000 | 1.2200 | 1.6200 |
| 2000 | 4.6600 | 5.7600 |
| 4000 | 17.2200 | 23.5600 |

Jelaskan cara mengukur: fungsi yang dipakai (misalnya `performance.now()` / `time.perf_counter()`), berapa kali diulang, dan bahwa yang diukur **hanya proses algoritma**, bukan tampilan.

## 8. Tabel Kelas Kompleksitas
| Versi | Relasi / Hitungan | Best case | Worst case | Average case | Kelas |
|---|---|---|---|---|---|
| Iteratif | T(n) = … | | | | O(…) |
| Rekursif | T(n) = … | | | | O(…) |

Tuliskan langkah perhitungannya (aturan penjumlahan untuk iteratif, metode substitusi untuk rekursif).

## 9. Analisis Perbandingan
Bandingkan hasil grafik dengan hasil perhitungan:
- Apakah bentuk grafik sesuai dengan kelas kompleksitas?
- Versi mana yang lebih cepat dan kenapa? (overhead pemanggilan fungsi, stack, dll.)
- Kapan sebaiknya memakai versi iteratif atau rekursif?

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
3. [Sumber dataset]
4. [Sumber lain]
