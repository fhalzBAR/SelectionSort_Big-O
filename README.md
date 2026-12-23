# Mengurutkan Transaksi Coffee Shop berdasarkan Harga Satuan Menggunakan Selection Sort Iteratif dan Quick Sort Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): **35**

## 1. Judul
Implementasi Fitur Pengurutan Transaksi berdasarkan Harga Satuan pada Aplikasi Point-of-Sale (POS) Kedai Kopi Menggunakan Algoritma Selection Sort Iteratif dan Quick Sort Rekursif.

## 2. Anggota Kelompok
|     NIM    |            Nama Lengkap            | Kontribusi |
|------------|------------------------------------|------------|
|108082500030|Faiz Haidar Al Faruqi               |------------|
|108082530007|Muhammad Faiz Dwi Riskha Kertanegara|------------|
|108082500008|Raihan Dwi Fatturrahman             |------------|
|108082500032|Moch Hazzel Saputra Yachya          |------------|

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
Aplikasi ini dibuat menggunakan HTML dan JavaScript murni sehingga tidak memerlukan instalasi tambahan (seperti Node.js, Python, atau database).

*Clone* atau unduh repositori ini:
```bash
git clone https://github.com/fhalzBAR/SelectionSort_Big-O.git
cd SelectionSort_Big-O/src
```

## 6. Screenshot Aplikasi
Simpan gambar di folder `screenshots/`, lalu tampilkan:

Tampilan utama:
<img width="1918" height="928" alt="Screenshot 2026-12-23 014612" src="https://github.com/user-attachments/assets/07942b80-e893-4347-86a6-6c9d8757b5ff" />

Hasil pengukuran:
<img width="991" height="922" alt="Hasil Pengukuran Running Time" src="https://github.com/user-attachments/assets/8c39d9c5-e719-42ef-a696-a716c3c8af74" />



## 7. Grafik Perbandingan Running Time
<img width="732" height="497" alt="Screenshot 2026-12-23 014630(1)" src="https://github.com/user-attachments/assets/97d3cf3a-a8a9-4328-b818-8a795431a46a" />


| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|--------------------|---------------|---------------|
|         100        |     0.1800    |    0.1000     |
|         200        |     0.4400    |    0.0400     |
|         400        |     1.3800    |    0.2800     |
|         800        |     5.9000    |    0.4800     |
|        1000        |     9.2400    |    0.6600     |
|        1500        |    18.9000    |    1.2600     |
|        2000        |    33.5000    |    2.6000     |
|        4000        |   143.8800    |    9.4200     |

Selesai (acak): 8 ukuran n diukur, masing-masing diulang 5 kali. Hasil iteratif dan rekursif sama.

## 8. Tabel Kelas Kompleksitas
|   Versi  |                        Relasi / Hitungan                             |  Best case | Worst case | Average case | Kelas  |
|----------|----------------------------------------------------------------------|------------|------------|--------------|--------|
| Iteratif |                     T(n) = (1/2)n^2 + (5/2)n - 2                     |   O(n^2)   |   O(n^2)   |    O(n^2)    | O(n^2) |
| Rekursif | Best/Average Case: T(n) = 2T(n/2) + n dan Worst Case: T(n) = T(n -1) | O(n log n) |   O(n^2)   |  O(n log n)  | O(n^2) |

Tuliskan langkah perhitungannya (aturan penjumlahan untuk iteratif, metode substitusi untuk rekursif).
[Langkah perhitungan Versi Iteraif](screenshots/Analisis-Kertas-Iteratif.png)
[Langkah perhitungan Versi Rekursif](screenshots/Analisis-Kertas-Rekursif.png)

## 9. Analisis Perbandingan

### 9.1 Kesesuaian Grafik dengan Kelas Kompleksitas
Berdasarkan grafik running time, Selection Sort Iteratif menunjukkan peningkatan waktu eksekusi yang cukup signifikan seiring bertambahnya jumlah data. Hal ini sesuai dengan teori kompleksitas waktu Selection Sort, yaitu \(O(n^2)\), karena algoritma melakukan perbandingan secara berulang untuk mencari elemen terkecil dari bagian data yang belum terurut.

Sementara itu, Quick Sort Rekursif menunjukkan peningkatan waktu eksekusi yang lebih lambat dibandingkan Selection Sort. Hal ini sesuai dengan kompleksitas waktu rata-rata Quick Sort, yaitu \(O(n \log n)\). Penggunaan metode divide and conquer memungkinkan data dibagi menjadi beberapa bagian sehingga proses pengurutan menjadi lebih efisien.

Dari grafik tersebut, terlihat bahwa perbedaan waktu eksekusi kedua algoritma semakin besar ketika ukuran masukan bertambah. Hasil ini menunjukkan bahwa pengujian secara umum sesuai dengan teori kompleksitas waktu masing-masing algoritma.

### 9.2 Perbandingan Kecepatan Kedua Versi
Berdasarkan hasil pengujian terhadap delapan ukuran masukan, Quick Sort Rekursif memiliki waktu eksekusi yang lebih cepat dibandingkan Selection Sort Iteratif pada seluruh ukuran data yang diuji.

Pada jumlah data sebanyak 100, Selection Sort membutuhkan waktu 0,1000 ms, sedangkan Quick Sort tercatat 0,0000 ms. Ketika jumlah data meningkat menjadi 1.000, Selection Sort membutuhkan waktu 9,2600 ms, sedangkan Quick Sort hanya membutuhkan waktu 0,6600 ms.

Perbedaan semakin terlihat ketika jumlah data mencapai 4.000. Selection Sort membutuhkan waktu 127,8600 ms, sedangkan Quick Sort hanya membutuhkan waktu 9,0200 ms.

Hal ini menunjukkan bahwa Selection Sort mengalami peningkatan waktu eksekusi yang lebih besar seiring bertambahnya jumlah data. Sebaliknya, Quick Sort mampu mempertahankan waktu eksekusi yang lebih rendah karena menggunakan pendekatan divide and conquer.

Dengan demikian, berdasarkan hasil pengujian, Quick Sort Rekursif lebih unggul dalam hal kecepatan eksekusi dibandingkan Selection Sort Iteratif, terutama ketika digunakan untuk mengurutkan data dalam jumlah besar.

### 9.3 Kapan Sebaiknya Menggunakan Versi Iteratif atau Rekursif?
Pemilihan algoritma pengurutan sebaiknya disesuaikan dengan jumlah data dan kebutuhan aplikasi.

Selection Sort Iteratif lebih cocok digunakan ketika:
- Jumlah data yang akan diurutkan relatif sedikit.
- Membutuhkan algoritma yang sederhana dan mudah dipahami.
- Menginginkan implementasi tanpa pemanggilan fungsi secara rekursif.
- Digunakan untuk kebutuhan pembelajaran dasar algoritma pengurutan.
Quick Sort Rekursif lebih cocok digunakan ketika:
- Jumlah data yang akan diurutkan cukup besar.
- Membutuhkan waktu pengurutan yang lebih cepat.
- Mengolah data transaksi dalam jumlah banyak.
- Menginginkan algoritma dengan kompleksitas waktu rata-rata \(O(n \log n)\).
Berdasarkan studi kasus aplikasi Point-of-Sale (POS) kedai kopi, Quick Sort Rekursif lebih direkomendasikan untuk mengurutkan transaksi apabila jumlah data yang diproses besar. Hal ini didukung oleh hasil pengujian yang menunjukkan bahwa Quick Sort memiliki waktu eksekusi lebih rendah dibandingkan Selection Sort pada seluruh ukuran masukan yang diuji.

Sementara itu, Selection Sort Iteratif tetap dapat digunakan untuk pengurutan data dalam jumlah kecil karena mekanismenya sederhana dan mudah diimplementasikan.

Catatan: Pada bagian 9.2, angka yang digunakan sudah disesuaikan dengan tabel hasil pengujianmu. Pastikan juga grafik menggunakan data yang sama agar analisis dan hasil pengujian konsisten.

ini
Oke, berarti bagian nomor 9 harus menggunakan data hasil pengujian pada screenshot ini, bukan angka dari tabel sebelumnya.

Berikut revisi nomor 9 yang sudah disesuaikan dengan hasil pengujian terbaru.
9. Analisis Perbandingan
9.1 Kesesuaian Grafik dengan Kelas Kompleksitas
Berdasarkan grafik running time, Selection Sort Iteratif menunjukkan peningkatan waktu eksekusi yang cukup signifikan seiring bertambahnya jumlah data. Hal ini sesuai dengan teori kompleksitas waktu Selection Sort, yaitu \(O(n^2)\), karena algoritma melakukan perbandingan secara berulang untuk mencari elemen terkecil dari bagian data yang belum terurut.

Sementara itu, Quick Sort Rekursif menunjukkan peningkatan waktu eksekusi yang lebih lambat dibandingkan Selection Sort. Hal ini sesuai dengan kompleksitas waktu rata-rata Quick Sort, yaitu \(O(n \log n)\). Penggunaan metode divide and conquer memungkinkan data dibagi menjadi beberapa bagian sehingga proses pengurutan menjadi lebih efisien.

Dari grafik tersebut, terlihat bahwa perbedaan waktu eksekusi kedua algoritma semakin besar ketika ukuran masukan bertambah. Hasil ini menunjukkan bahwa pengujian secara umum sesuai dengan teori kompleksitas waktu masing-masing algoritma.
9.2 Perbandingan Kecepatan Kedua Versi
Berdasarkan hasil pengujian terhadap delapan ukuran masukan, Quick Sort Rekursif memiliki waktu eksekusi yang lebih cepat dibandingkan Selection Sort Iteratif pada seluruh ukuran data yang diuji.

Pada jumlah data sebanyak 100, Selection Sort membutuhkan waktu 0,1000 ms, sedangkan Quick Sort tercatat 0,0000 ms. Ketika jumlah data meningkat menjadi 1.000, Selection Sort membutuhkan waktu 9,2600 ms, sedangkan Quick Sort hanya membutuhkan waktu 0,6600 ms.

Perbedaan semakin terlihat ketika jumlah data mencapai 4.000. Selection Sort membutuhkan waktu 127,8600 ms, sedangkan Quick Sort hanya membutuhkan waktu 9,0200 ms.

Hal ini menunjukkan bahwa Selection Sort mengalami peningkatan waktu eksekusi yang lebih besar seiring bertambahnya jumlah data. Sebaliknya, Quick Sort mampu mempertahankan waktu eksekusi yang lebih rendah karena menggunakan pendekatan divide and conquer.

Dengan demikian, berdasarkan hasil pengujian, Quick Sort Rekursif lebih unggul dalam hal kecepatan eksekusi dibandingkan Selection Sort Iteratif, terutama ketika digunakan untuk mengurutkan data dalam jumlah besar.
9.3 Kapan Sebaiknya Menggunakan Versi Iteratif atau Rekursif?
Pemilihan algoritma pengurutan sebaiknya disesuaikan dengan jumlah data dan kebutuhan aplikasi.

Selection Sort Iteratif lebih cocok digunakan ketika:
- Jumlah data yang akan diurutkan relatif sedikit.
- Membutuhkan algoritma yang sederhana dan mudah dipahami.
- Menginginkan implementasi tanpa pemanggilan fungsi secara rekursif.
- Digunakan untuk kebutuhan pembelajaran dasar algoritma pengurutan.

Quick Sort Rekursif lebih cocok digunakan ketika:
- Jumlah data yang akan diurutkan cukup besar.
- Membutuhkan waktu pengurutan yang lebih cepat.
- Mengolah data transaksi dalam jumlah banyak.
- Menginginkan algoritma dengan kompleksitas waktu rata-rata \(O(n \log n)\).

Berdasarkan studi kasus aplikasi Point-of-Sale (POS) kedai kopi, Quick Sort Rekursif lebih direkomendasikan untuk mengurutkan transaksi dalam jumlah besar. Hal ini didukung oleh hasil pengujian yang menunjukkan bahwa Quick Sort memiliki waktu eksekusi lebih rendah dibandingkan Selection Sort pada seluruh ukuran masukan yang diuji.
Sementara itu, Selection Sort Iteratif tetap dapat digunakan untuk pengurutan data dalam jumlah kecil karena mekanismenya sederhana dan mudah diimplementasikan.

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
3. Agung Pambudi. (n.d.). Coffee Shop Sales (Maven Roasters) [Dataset]. Kaggle. https://www.kaggle.com/datasets/agungpambudi/trends-product-coffee-shop-sales-revenue-dataset
4. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). Introduction to Algorithms (4th ed.). MIT Press.
