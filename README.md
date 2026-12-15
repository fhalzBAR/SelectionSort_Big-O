# Mengurutkan Transaksi Coffee Shop berdasarkan Harga Satuan Menggunakan Selection Sort Iteratif dan Quick Sort Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): **35**

## 1. Judul
Implementasi Fitur Pengurutan Transaksi berdasarkan Harga Satuan pada Aplikasi Point-of-Sale (POS) Kedai Kopi Menggunakan Algoritma Selection Sort Iteratif dan Quick Sort Rekursif.

## 2. Anggota Kelompok
| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
|108082500030|Faiz Haidar Al Faruqi|---|
|108082530007|Muhammad Faiz Dwi Riskha Kertanegara|---|
|108082500008|Raihan Dwi Fatturrahman|---|
|108082500032|Moch Hazzel Saputra Yachya|---|

## 3. Deskripsi Studi Kasus
Program ini dibuat untuk mengimplementasikan fitur pengurutan daftar transaksi berdasarkan harga satuan produk (unit_price) pada aplikasi Point-of-Sale (POS) kedai kopi. Pengurutan dilakukan secara menaik (ascending), mulai dari harga produk termurah hingga termahal.

Program menyediakan dua pilihan algoritma pengurutan, yaitu Selection Sort dengan pendekatan iteratif dan Quick Sort dengan pendekatan rekursif. Kedua algoritma digunakan untuk membandingkan kinerja pengurutan berdasarkan waktu eksekusi dan jumlah perbandingan pada berbagai ukuran data.
Pengguna dapat memilih algoritma yang ingin digunakan melalui aplikasi. Hasil pengurutan kemudian ditampilkan berdasarkan harga satuan produk, disertai informasi waktu eksekusi dan jumlah perbandingan yang dilakukan oleh masing-masing algoritma.

Dengan adanya fitur ini, pemilik kedai kopi dapat lebih mudah menganalisis transaksi berdasarkan harga satuan produk, sekaligus memahami perbedaan efisiensi antara kedua algoritma pengurutan.

**Dataset:**
- Nama Dataset: Coffee Shop Sales (Maven Roasters).
- Sumber: Kaggle.
- Jumlah data: Menggunakan sampling atau duplikasi data dari dataset asli untuk memenuhi kebutuhan pengujian dengan berbagai ukuran masukan.
- Kolom utama: unit_price (harga satuan produk).
- Kolom pendukung: transaction_date dan store_location.
- Link: https://www.kaggle.com/datasets/agungpambudi/trends-product-coffee-shop-sales-revenue-dataset

## 4. Deskripsi Dua Algoritma
### 4.1 Versi Iteratif
Selection Sort merupakan algoritma pengurutan yang bekerja dengan mencari elemen terkecil dari bagian data yang belum terurut, kemudian menukarnya dengan elemen pada posisi awal bagian tersebut.
Pada studi kasus ini, Selection Sort digunakan untuk mengurutkan transaksi berdasarkan kolom unit_price secara menaik (ascending). Proses pengurutan dilakukan menggunakan perulangan (looping) hingga seluruh data berada dalam urutan harga yang sesuai.

Cara kerja algoritma:
- Menentukan posisi awal dari bagian data yang belum terurut.
- Mencari harga satuan terkecil pada bagian data tersebut.
- Menukar posisi elemen terkecil dengan elemen pada posisi awal.
- Mengulangi proses hingga seluruh data selesai diurutkan.

Potongan kode:

### 4.2 Versi Rekursif
Quick Sort merupakan algoritma pengurutan yang menggunakan pendekatan divide and conquer, yaitu membagi data menjadi beberapa bagian berdasarkan sebuah elemen yang disebut pivot.
Pada studi kasus ini, Quick Sort digunakan untuk mengurutkan transaksi berdasarkan kolom unit_price secara menaik (ascending). Algoritma bekerja dengan memilih pivot, kemudian membagi data menjadi dua bagian, yaitu data yang memiliki harga lebih kecil dari pivot dan data yang memiliki harga lebih besar dari pivot.
Proses tersebut dilanjutkan secara rekursif hingga setiap bagian hanya memiliki satu atau tidak memiliki elemen lagi.

Cara kerja algoritma:
- Memilih sebuah elemen sebagai pivot.
- Membagi data berdasarkan nilai pivot (partitioning).
- Memindahkan elemen yang lebih kecil ke bagian kiri pivot dan elemen yang lebih besar ke bagian kanan pivot.
- Memanggil fungsi Quick Sort secara rekursif untuk mengurutkan bagian kiri dan kanan.
- Menghentikan proses ketika bagian data tidak dapat dibagi lagi.

Potongan kode:

### 4.3 Alasan Pemilihan
Selection Sort dan Quick Sort dipilih karena keduanya memiliki karakteristik kompleksitas yang berbeda sehingga menarik untuk dibandingkan dalam pengujian kinerja algoritma.

Selection Sort dipilih karena memiliki mekanisme pengurutan yang sederhana dan mudah dipahami. Algoritma ini menggunakan pendekatan iteratif dengan mencari elemen terkecil secara berulang. Namun, Selection Sort memiliki kompleksitas waktu O(n²) pada kondisi terbaik, rata-rata, maupun terburuk.

Sementara itu, Quick Sort dipilih karena menggunakan pendekatan divide and conquer yang memungkinkan proses pengurutan dilakukan dengan lebih efisien. Quick Sort memiliki kompleksitas waktu rata-rata O(n log n), meskipun pada kondisi terburuk dapat mencapai O(n²) apabila pemilihan pivot menghasilkan pembagian data yang tidak seimbang.

Studi kasus transaksi kedai kopi dipilih karena harga satuan produk merupakan data numerik yang dapat diurutkan secara langsung. Selain itu, dataset Coffee Shop Sales menyediakan informasi transaksi yang dapat digunakan sebagai data pengujian untuk melihat pengaruh ukuran masukan terhadap kinerja kedua algoritma.
Melalui perbandingan ini, kelompok kami dapat menganalisis perbedaan kompleksitas waktu, jumlah perbandingan, serta performa kedua algoritma pada kondisi data yang berbeda.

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

### 9.1 Kesesuaian Grafik dengan Kelas Kompleksitas

### 9.2 Perbandingan Kecepatan Kedua Versi

### 9.3 Kapan Sebaiknya Menggunakan Versi Iteratif atau Rekursif?

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
