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

<img width="364" height="261" alt="Screenshot 2026-12-09 141614" src="https://github.com/user-attachments/assets/97652303-b6ae-4679-a173-f230085f9f22" />


### 4.2 Versi Rekursif
Selection Sort rekursif merupakan algoritma pengurutan yang menggunakan pemanggilan fungsi secara berulang (recursion) untuk mengurutkan data. Cara kerjanya hampir sama dengan versi iteratif, yaitu mencari nilai terkecil dari bagian array yang belum terurut, kemudian menukarnya dengan elemen pada posisi awal. Perbedaannya terletak pada penggunaan pemanggilan fungsi kembali untuk melanjutkan proses pengurutan ke posisi berikutnya.

Potongan kode:

<img width="377" height="267" alt="Screenshot 2026-12-09 141622" src="https://github.com/user-attachments/assets/0805577f-9163-48cc-bcc4-278419050db6" />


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
Berdasarkan hasil pengujian dan grafik running time, algoritma Selection Sort versi iteratif dan rekursif menunjukkan pola pertumbuhan waktu eksekusi yang cenderung meningkat seiring bertambahnya jumlah data masukan (n). Hal ini sesuai dengan hasil analisis kompleksitas kedua algoritma yang memiliki kompleksitas waktu **O(n²)**.

### 9.1 Kesesuaian Grafik dengan Kelas Kompleksitas
Berdasarkan hasil perhitungan, Selection Sort versi iteratif maupun rekursif memiliki kompleksitas waktu O(n²). Hal ini disebabkan oleh proses pencarian nilai terkecil yang dilakukan berulang kali pada bagian array yang belum terurut.
Hasil pengujian menunjukkan bahwa ketika jumlah data meningkat, waktu eksekusi kedua algoritma juga mengalami peningkatan. Terutama pada ukuran data 1.000 hingga 4.000, terlihat bahwa waktu eksekusi meningkat cukup signifikan. Dengan demikian, bentuk grafik sudah menunjukkan pola pertumbuhan yang sesuai dengan kelas kompleksitas kuadratik (O(n²)).
Meskipun demikian, terdapat sedikit perbedaan pada ukuran data yang lebih kecil. Hal tersebut dapat dipengaruhi oleh faktor pengukuran, seperti overhead sistem dan ketelitian timer yang digunakan.

### 9.2 Perbandingan Kecepatan Kedua Versi
Berdasarkan hasil pengujian, Selection Sort versi iteratif secara umum memiliki waktu eksekusi yang lebih cepat dibandingkan versi rekursif, khususnya pada ukuran data yang lebih besar.
Pada jumlah data 4.000, versi iteratif membutuhkan waktu 17,2200 ms, sedangkan versi rekursif membutuhkan waktu 23,5600 ms. Perbedaan tersebut terjadi karena versi rekursif memiliki overhead tambahan dari pemanggilan fungsi secara berulang (function call). Selain itu, setiap pemanggilan rekursif membutuhkan ruang pada call stack untuk menyimpan informasi pemanggilan fungsi sebelumnya.
Sementara itu, versi iteratif menggunakan perulangan secara langsung tanpa melakukan pemanggilan fungsi berulang, sehingga penggunaan memorinya lebih efisien.
Meskipun pada jumlah data 100 versi rekursif sedikit lebih cepat, hasil tersebut tidak menunjukkan bahwa versi rekursif secara keseluruhan lebih unggul. Perbedaan pada ukuran data kecil dapat dipengaruhi oleh variasi pengukuran running time.

### 9.3 Kapan Sebaiknya Menggunakan Versi Iteratif atau Rekursif?
Pemilihan antara versi iteratif dan rekursif dapat disesuaikan dengan kebutuhan program.
1. **Versi Iteratif:** Lebih disarankan untuk pengolahan data dalam jumlah besar karena tidak memiliki overhead pemanggilan fungsi rekursif dan menggunakan memori tambahan yang lebih sedikit. Versi ini juga lebih sesuai ketika efisiensi waktu dan penggunaan memori menjadi prioritas.
2. **Versi Rekursif:** Lebih sesuai digunakan untuk mempelajari konsep rekursi dan memahami penyelesaian masalah melalui pemanggilan fungsi secara berulang. Pendekatan ini juga dapat digunakan ketika suatu permasalahan secara alami lebih mudah dijelaskan atau diselesaikan secara rekursif.
Berdasarkan hasil pengujian, kelompok kami menyimpulkan bahwa Selection Sort versi iteratif lebih unggul dalam hal waktu eksekusi dan penggunaan memori. Namun, kedua versi tetap memiliki kompleksitas waktu O(n²), sehingga perbedaan utamanya terletak pada overhead implementasi, bukan pada kelas kompleksitas algoritmanya.

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
3. OpenDSA. (n.d.). *Selection Sort*. OpenDSA Data Structures and Algorithms. https://opendsa.org/OpenDSA/Books/Catalog/html/SelectionSort.html
4. Mozilla Developer Network (MDN). (n.d.). *Performance: now() method*. https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
5. Big-O?. *Dataset Simulasi Nilai Mahasiswa*. Data dibangkitkan secara acak oleh program untuk keperluan pengujian algoritma.
