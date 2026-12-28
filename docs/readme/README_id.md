<div align="center">

<img src="../assets/magnt-logo.png" alt="Logo magnt: Reverse Engineer Anything" width="200">

# magnt: Reverse Engineer Anything

**Suka dengan sebuah fitur? Pahami cara kerjanya sampai ke level biner.**

Tanyakan kepada agen coding Anda tentang sebuah aplikasi, game, atau situs web. magnt membantunya membedah isinya,<br />
menjelaskan cara kerja sebuah fitur, menunjukkan buktinya, dan membuat versi serupa untuk proyek Anda.

[![Bintang GitHub](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![Lisensi MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · **Bahasa Indonesia** · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="Mulai" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Agen coding Anda bertanya kepada magnt apa yang dilakukan /usr/bin/true. magnt membukanya di Hopper, menemukan titik masuk di 0x100000368, dan menunjukkan dua instruksi mesinnya: mov w0, #0x0 dan ret. Program melaporkan berhasil lalu keluar." width="1000" />

<sub>magnt membuka program sungguhan di Hopper untuk sebuah agen. Jawabannya disertai instruksi mesin yang mendasarinya.</sub>

</div>

## Apa yang dilakukan magnt

Ada fitur di sebuah aplikasi yang ingin Anda hadirkan di produk sendiri?
Minta agen Anda menyelidikinya dengan magnt. Agen dapat memeriksa aplikasi tanpa
kode sumbernya, menjelaskan cara kerja fitur tersebut, menunjukkan buktinya, dan
membuat versi serupa untuk proyek Anda.

magnt menghubungkan agen Anda dengan alat untuk memeriksa biner native, aplikasi
JavaScript dan Electron, assembly .NET, serta situs web. Anda juga dapat memakai
alat yang sama dari terminal. Analisis berjalan di komputer Anda sendiri, dan
hasilnya mencakup bukti serta keterbatasan di balik setiap kesimpulan.

## Mulai

Jika [Node.js](https://nodejs.org/) sudah terpasang,
jalankan perintah ini dari folder tepercaya di luar proyek yang ingin Anda
analisis:

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

Pilih agen Anda, setujui rencana penyiapan, lalu mulai ulang agen Anda. Proses
penyiapan membuat cadangan konfigurasi Anda yang sudah ada terlebih dahulu.
Analisis native dapat menggunakan Hopper, Ghidra, IDA, atau Kuna jika Anda
memilikinya; proses penyiapan dapat memasang Hopper untuk Anda setelah meminta
persetujuan. Setelah itu, coba
[investigasi pertama Anda](../getting-started/mcp-prompts.md).

Untuk memperbarui nanti, jalankan `magnt update`, lalu `magnt setup`, atau minta
agen Anda memperbarui magnt. Dapatkan magnt hanya dari repositori ini.

Penyiapan berfungsi dengan [agen yang didukung](../getting-started/installation.md#supported-agents);
agen lain yang mendukung server MCP lokal dapat menggunakan
[pendaftaran manual](../getting-started/installation.md#mcp-registry).
[Panduan instalasi](../getting-started/installation.md) juga membahas pembaruan
dan pemecahan masalah.

## Studi Kasus

### Game dinosaurus: ubah kecepatannya

<img src="../assets/readme/dino.jpg" alt="Game dinosaurus yang dibuat ulang sedang melompat, dengan slider kecepatan, di samping jawaban agen: kecepatan dimulai dari 6 dan bertambah 0,001 setiap pembaruan, selama masih di bawah 13." width="800" />

Temukan aturan yang membuat game makin cepat, lalu buat ulang game-nya dengan
slider kecepatan.

### Notion: ikuti proses salin dari halaman ke clipboard

<img src="../assets/readme/notion.jpg" alt="Jalur aksi salin di Notion, dari halaman melalui preload dan proses utama hingga ke clipboard Electron, yang dihubungkan oleh kanal notion:clipboard:write." width="800" />

Telusuri bagaimana aplikasi desktop Notion menyalin teks dan HTML, langkah demi
langkah, beserta kode di setiap langkah.

### Aegis: buat ulang kode OTP aplikasi Android

<img src="../assets/readme/aegis.jpg" alt="Demo yang mengubah waktu jam menjadi blok 30 detik dan kode enam digit, di samping jawaban agen: aplikasi mencampur nomor blok dengan kunci akun." width="800" />

Temukan cara autentikator Aegis membuat kode OTP enam digitnya, lalu buat ulang
perhitungannya dengan jam yang bisa Anda geser.

### DX-Ball: ungkap arah suara dalam game

<img src="../assets/readme/dx-ball.jpg" alt="Perhitungan arah suara DX-Ball, dari fungsi di 0x00406400 hingga kode C hasil rekonstruksi yang dirawat dan diperiksa terhadap 3.205 kasus asli." width="800" />

Ungkap bagaimana posisi sebuah bata menentukan dari arah mana Anda mendengar
benturannya, lalu periksa kode C hasil rekonstruksi terhadap aslinya dalam
3.205 kasus.
[Repositori rekonstruksi](https://github.com/N0zoM1z0/dx-ball)

### CTF: pecahkan soal flag checker

<img src="../assets/readme/ctf.jpg" alt="Salah satu mask flag checker yang memilih satu posisi, di samping jawaban agen: 26 mask menghasilkan 26 persamaan, dan menyelesaikannya menghasilkan flag." width="800" />

Temukan pemeriksaan dalam tantangan masked squares DownUnderCTF, ubah menjadi
persamaan, lalu verifikasi flag-nya dengan program aslinya.

### TH04: ungkap pola peluru melingkar di game DOS

<img src="../assets/readme/th04.jpg" alt="Dua formasi melingkar berisi 16 peluru, satu tetap dan satu diarahkan ke pemain, berjarak 16 satuan sudut." width="800" />

Temukan cara game PC-98 ini mengatur jarak peluru dalam formasi melingkar dan
mengarahkannya ke pemain.
[Repositori rekonstruksi](https://github.com/N0zoM1z0/th04)

Pernah memakai magnt untuk sesuatu yang menarik? Bagikan melalui
[issue](https://github.com/heldworld/rea/issues) atau
[pull request](https://github.com/heldworld/rea/pulls) beserta targetnya,
pertanyaan Anda, dan apa yang Anda temukan.

## Cara Kerja magnt

1. **Anda bertanya** kepada agen tentang aplikasi, game, atau situs web di
   komputer Anda.
2. **magnt membedah aplikasinya** untuk agen Anda, dengan alat seperti Hopper,
   Ghidra, atau IDA, dan menemukan kode di balik fitur tersebut.
3. **Agen Anda membaca buktinya**: kodenya, di mana kode itu dipakai, dan apa
   yang masih belum diketahui. Agen dapat mengajukan pertanyaan lanjutan ke magnt.
4. **Agen Anda memakai apa yang dipelajarinya** untuk menjelaskan fitur tersebut,
   atau untuk membuat dan menguji versinya bagi proyek Anda.

Agen terhubung ke magnt melalui MCP, dan alat baris perintah menjalankan langkah
yang sama.

<a id="current-status"></a>

## Apa Saja yang Bisa Dianalisis

magnt mencakup biner native, aplikasi JavaScript dan Electron, situs web, assembly
.NET, aplikasi Android, firmware, serta rekaman aktivitas runtime dan jaringan.
Lihat [target yang didukung dan persyaratannya](../reference/supported-targets.md)
serta [panduan](../README.md).

Agen Anda juga dapat melihat isi program saat program itu berjalan, misalnya
untuk membaca memorinya, dengan Frida, atau dengan GDB atau Rizin di Linux.

<a id="choosing-a-deep-analysis-provider"></a>

Untuk dekompilasi native, pilih penyedia yang mendukung format target dan sistem
operasi Anda. Lihat [memilih penyedia analisis mendalam](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Sudah memakai Ghidra atau IDA? Lihat [memakai Ghidra atau IDA dengan agen AI](../providers/ida-provider.md).

## Juga tersedia

- **Alat baris perintah.** Jalankan analisis yang sama dari terminal, misalnya
  `magnt analyze-javascript-application /path/to/app --json`.
  Lihat [panduan CLI dan Bukti](../getting-started/cli.md).
- **Lingkungan latihan untuk agen.** Buat salinan lokal dari rekaman sesi web
  atau aplikasi desktop Linux agar agen dapat berlatih menjalankan tugas dan
  memeriksa hasilnya. Lihat [Membangun lingkungan RL](../agent-environments.md).

## Dokumentasi

- [Instalasi dan penyiapan](../getting-started/installation.md): pendaftaran agen, konfigurasi penyedia, pembaruan, dan penghapusan instalasi.
- [Kesiapan dan pemecahan masalah](../getting-started/installation.md#check-readiness-for-your-task): diagnosis satu agen atau mesin analisis.
- [CLI dan Bukti](../getting-started/cli.md): perintah, pemilihan penyedia, snapshot, impor/ekspor, dan kode keluar (exit status).
- [Kontrak MCP](../reference/mcp-contracts.md) dan [prompt agen](../getting-started/mcp-prompts.md): hasil alat, sesi, dan investigasi terpandu.
- [Katalog alat](../reference/mcp-contracts.md#generated-catalog): inventaris alat, penyedia, dan perintah CLI yang dihasilkan otomatis.

Laporkan kerentanan melalui [SECURITY.md](../../SECURITY.md).

## Berkontribusi

Kami akan senang sekali jika Anda membantu magnt!
[Buka issue](https://github.com/heldworld/rea/issues) untuk melaporkan bug atau
menyarankan fitur, atau [kirim pull request](https://github.com/heldworld/rea/pulls)
untuk memperbaiki kode atau dokumentasi. Lihat [CONTRIBUTING.md](../../CONTRIBUTING.md)
untuk penyiapan pengembangan dan pemeriksaan, serta
[panduan pengujian](../development/testing.md) untuk jalur verifikasi.

Terima kasih kepada semua orang yang menggunakan magnt, melaporkan bug, menguji
build, dan menyumbangkan perbaikan.

## Penafian

Lihat [DISCLAIMER.md](../../DISCLAIMER.md) untuk panduan penggunaan yang bertanggung jawab.

Sikap proyek terhadap penggunaan ilegal atau tanpa izin berlaku untuk semua versi,
saluran distribusi, dan platform magnt; setiap salinan tetap terikat pada lisensi
yang berlaku baginya.

magnt ditujukan untuk penelitian, pendidikan, interoperabilitas, pelestarian
perangkat lunak, dan analisis perangkat lunak yang Anda miliki atau diizinkan
untuk Anda periksa, sesuai hukum.

## Lisensi

[MIT](../../LICENSE)

Kode yang ditulis oleh proyek magnt dilisensikan di bawah MIT. Materi pihak ketiga tetap
memakai lisensi dan pemberitahuan hak ciptanya sendiri; lihat
[Pemberitahuan pihak ketiga](../../THIRD_PARTY_NOTICES.md) untuk daftar dependensi,
teks lisensi yang disertakan, dan ketentuan alat eksternal.

**Anda harus memperoleh alat komersial secara sah dan berhak menggunakannya**,
termasuk dekompiler IDA Pro / Hex-Rays, Hopper, dan JEB, sesuai lisensi yang
berlaku. magnt tidak memberikan lisensi alat, kunci, atau hak aktivasi apa pun.
Versi uji coba dan demo tetap tunduk pada ketentuan vendor, termasuk batasan
pengguna, fitur, otomatisasi, dan berbagi keluaran. Salinan bajakan, kunci curian,
berbagi kunci tanpa izin, dan mengakali batasan lisensi tidak diizinkan. Panduan
ini tidak mengubah lisensi MIT maupun lisensi pihak ketiga.
