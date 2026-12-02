# Mengurutkan Nilai Mahasiswwa dengan Selection Sort Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): **[isi nomor]**

## 1. Judul
Mengurutkan Nilai Mahasiswwa dengan Selection Sort Iteratif vs Rekursif.

## 2. Anggota Kelompok
| NIM | Nama Lengkap | Kontribusi |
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
Penjelasan singkat + potongan kode/pseudocode.

### 4.2 Versi Rekursif
Penjelasan singkat + potongan kode/pseudocode. Sebutkan **base case** dan **recursive case**.

### 4.3 Alasan Pemilihan
Kenapa algoritma ini cocok untuk studi kasus kalian?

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
| | | |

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
