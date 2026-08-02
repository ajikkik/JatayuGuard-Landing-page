# Aset JatayuGuard

Taruh file di folder ini dengan **nama persis** seperti di bawah. Situs mendeteksi
otomatis: begitu file ada, ia langsung dipakai. Kalau belum ada, situs tetap jalan
dengan pengganti sementara — tidak akan ada gambar rusak.

Setelah menaruh file, cukup refresh browser (dev server sudah hot reload).

---

## 1. Kain batik — `batik-kain.jpg`

Dipakai sebagai dasar demo Batik Risk Index.

| | |
|---|---|
| Nama file | `batik-kain.jpg` (atau `.png` / `.webp`) |
| Ukuran minimum | 1400 × 1000 px |
| Rasio ideal | mendekati 4:3 (dipotong otomatis ke 340:250) |

**Cara memotret yang paling bagus untuk keperluan ini:**

- Kain dibentang **rata**, tidak terlipat dan tidak bergelombang
- Cahaya **merata** — hindari sinar matahari langsung yang bikin satu sisi terang sebelah
- Potret **tegak lurus dari atas**, jangan miring
- Ambil bagian yang motifnya **berulang penuh**, bukan tepi kain atau pinggiran polos
- Jangan pakai filter, jangan naikkan saturasi — warna asli justru yang dibutuhkan

Motif parang paling nyambung dengan konsep halaman ini, tapi motif lain juga boleh.

> Demo akan menambahkan lapisan kerusakan di atas foto ini: warna memudar,
> noda Soga merembes, lalu retak halus muncul. Jadi kirim foto kain yang
> **kondisinya bagus** — kerusakannya yang disimulasikan, bukan diambil dari foto.

---

## 1b. Gunungan — `gunungan.webp` ✅ sudah ada

Kayon untuk ritual pembuka di hero. **Sudah terpasang.**

| | |
|---|---|
| File aktif | `gunungan.webp` — 900 × 1125 px, 104 KB |
| Asal | PNG 1280 × 1600 px, 1,8 MB → dikompres 94% |
| Latar | transparan ✅ |

Kalau nanti mau ganti: taruh PNG latar transparan bernama `gunungan.png`,
lalu minta saya kompres ulang ke WebP. Jangan biarkan PNG mentah berukuran
megabyte di folder ini — gunungan tampil paling awal di hero dan ikut
menentukan skor LCP.

Urutan prioritas yang dibaca situs: `.webp` → `.avif` → `.svg` → `.png`.

---

## 2. Logo — `logo-jatayuguard.svg`

Menggantikan wordmark teks di navbar dan footer.

| | |
|---|---|
| Nama file | `logo-jatayuguard.svg` (paling bagus) atau `logo-jatayuguard.png` |
| Kalau PNG | minimum 512 px, **latar transparan** |

Kalau ada versi horizontal (logo + tulisan bersebelahan) dan versi ikon saja,
kirim keduanya: `logo-jatayuguard.svg` dan `logo-ikon.svg`.

---

## 3. Purwarupa gunungan — `purwarupa-gunungan.jpg`

Foto casing 3D print. Dipakai di section Nyelup untuk mendukung klaim
"bukan casing plastik pabrikan tanpa nilai lokal".

| | |
|---|---|
| Nama file | `purwarupa-gunungan.jpg` |
| Ukuran minimum | 1600 px sisi terpanjang |

Latar polos (kain putih atau meja bersih) jauh lebih bagus daripada latar ramai.
Kalau ada foto yang memperlihatkan alatnya **terpasang di ruang penyimpanan asli**,
itu lebih bernilai lagi untuk audiens museum — kirim juga sebagai
`purwarupa-terpasang.jpg`.

---

## 4. Dashboard monitoring — `dashboard-monitoring.png`

Screenshot tampilan suhu, kelembaban, dan Batik Risk Index.

| | |
|---|---|
| Nama file | `dashboard-monitoring.png` |
| Ukuran minimum | 1200 px lebar |

Ambil saat menampilkan **data yang masuk akal**, bukan nilai nol atau error.
Kalau ada informasi pribadi (nama akun, token, URL internal), tutup dulu
sebelum dikirim.

---

## Catatan hak pakai

Pastikan foto kain batik yang dikirim memang milik Anda atau Anda punya izin
memakainya di website publik — terutama kalau koleksinya milik museum atau
kolektor lain.
