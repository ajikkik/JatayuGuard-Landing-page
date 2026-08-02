# Design System — JatayuGuard (Global Source of Truth)

Diturunkan dari `brief-untuk-claude-code.md` dan `konsep-landing-page-jatayuguard.md`.
Baca file ini sebelum membuat atau mengubah komponen apa pun.

> Jika ada file di `design-system/pages/<nama-halaman>.md`, aturan di file itu
> **menimpa** aturan di sini. Kalau tidak ada, pakai file ini sepenuhnya.

---

## 1. Pattern

**Scroll-Triggered Storytelling.** Lima chapter mengikuti tahapan membatik, bukan
`01 / 02 / 03`. Struktur halaman ikut mengajarkan proses budaya yang dilindungi
produk.

```
1. NGLOROD    → Hero        (ritual gunungan + pernyataan masalah)
2. NYANTING   → Masalah     (statistik BPS/UNESCO, ambang RH & suhu)
3. NYELUP     → Solusi      (+ SIGNATURE DEMO: Batik Risk Index)
4. NGERINGKAN → Validasi    (survei 59 responden, TAM/SAM/SOM)
5. DADI       → CTA         (paket harga + formulir institusional)
```

Divider antar-section: motif diagonal parang via clip-path/SVG parametrik per
breakpoint — bukan garis lurus horizontal.

---

## 2. Warna — peran TERKUNCI

Aturan induk: **90% viewport didominasi Malam + Mori.** Warna lain hanya muncul
saat animasi ter-trigger (hover, drag, scroll ke section tertentu) — reward
visual, bukan default state.

| Token | Hex | Peran | Boleh dipakai di |
|---|---|---|---|
| Malam | `#1C1410` | Base gelap | Nglorod, Nyanting |
| Mori | `#F2E8D8` | Base terang | Ngeringkan, Dadi |
| Soga | `#8B3A2B` | Aksen "retak/bahaya" | Section masalah & demo saat risiko tinggi |
| Indigo | `#2F4858` | Aksen sekunder | Nyelup (proses celup) |
| Prada | `#C9A050` | Aksen emas | **HANYA** CTA button & angka penting |
| Lumut | `#3D6B4F` | Status "AMAN" | **HANYA** demo interaktif |

Status tengah **WASPADA** pada demo TIDAK memakai Prada — Prada terkunci untuk
CTA & angka penting. Eskalasi warna demo tetap dalam satu keluarga:
Lumut → Soga terang → Soga penuh.

### 2a. Varian teks — wajib, hasil audit kontras

Soga dan Lumut **gagal WCAG AA sebagai teks di atas Malam**. Hex asli tetap
dipakai untuk fill motif, stroke, dan background; varian di bawah dipakai saat
warna status jadi teks di section gelap.

| Token | Hex | di atas Malam | di atas Indigo |
|---|---|---|---|
| `soga-terang` | `#C96A52` | 4.90:1 ✅ | 2.59:1 ❌ |
| `lumut-terang` | `#6FA97F` | 6.62:1 ✅ | 3.50:1 ❌ |
| `mori-redup` | `#C1B5A3` | 8.99:1 ✅ | 4.75:1 ✅ |
| `malam-redup` | `#5C5147` | — | 6.36:1 ✅ di atas Mori |

**`soga-terang` & `lumut-terang` hanya aman di atas Malam, TIDAK di atas
Indigo.** Karena keduanya dipakai sebagai teks status di demo — yang duduk di
section Nyelup yang ber-Indigo — panel demo wajib memakai `bg-malam/85`
(bukan `/25`) supaya permukaannya mendekati Malam murni. Jangan pernah menaruh
kedua warna ini langsung di atas Indigo.

**`mori-redup` diubah dari `#A89C8B` ke `#C1B5A3`.** Nilai lama hanya 3.56:1 di
atas Indigo — gagal AA, padahal seluruh body text Nyelup ada di sana.

### 2b. Kontras yang sudah diverifikasi

Diaudit dengan hitungan luminansi WCAG, bukan perkiraan mata.

| Pasangan | Rasio | Status |
|---|---|---|
| Mori / Malam | 14.96:1 | ✅ |
| Malam / Mori | 14.96:1 | ✅ |
| Mori / Indigo | 7.91:1 | ✅ |
| Prada / Malam | 7.46:1 | ✅ (aman untuk CTA) |
| Soga / Mori | 6.32:1 | ✅ |
| ~~Soga / Malam~~ | 2.37:1 | ❌ dekoratif saja |
| ~~Lumut / Malam~~ | 2.95:1 | ❌ dekoratif saja |

---

## 3. Tipografi

| Peran | Font | Catatan |
|---|---|---|
| Display | **Fraunces** | Variable, `opsz 120` + `WONK 1` → kesan "terukir canting". **Headline saja.** |
| Body | **IBM Plex Sans** | 400 / 500 / 600 |
| Utility & data | **IBM Plex Mono** | Angka suhu, RH, index, statistik, label eyebrow |

- Body minimum 16px (cegah auto-zoom iOS), line-height 1.6
- Angka dalam kolom/tabel pakai `tabular-nums` supaya tidak menggeser layout
- Skala Fraunces diturunkan **bertahap** per breakpoint, bukan shrink linear

---

## 4. Motion

- Easing lambat `--ease-canting` `cubic-bezier(0.65, 0, 0.35, 1)`, durasi **400–800ms**.
  Meniru rembesan malam & proses celup — bukan easing snappy khas tech-startup.
- Scroll-triggered **per section**, bukan semua jalan bareng dari awal.
- Gunungan: `rotate` dulu (untilt), **baru** `translate` — berurutan, biar berasa
  "dipegang tangan dalang".
- Hanya animasikan `transform` & `opacity`. Jangan animasikan `width`/`height`/`top`/`left`.

Stack: **Lenis** (fisik scroll) + **anime.js** (animasi elemen, di-trigger dari
progress scroll Lenis).

```js
const lenis = new Lenis({
  lerp: 0.09,
  duration: 1.4,
  wheelMultiplier: 0.9,
  autoRaf: true,
});
```

**Non-negotiable:** `prefers-reduced-motion` dimatikan di dua lapis —
guard CSS global di `globals.css` **dan** di sisi JS lewat hook
`useHematGerak()` (`src/lib/useHematGerak.ts`). Hook ini satu-satunya sumber
kebenaran; Lenis di Fase 3 wajib memakainya juga, jangan panggil `matchMedia`
sendiri.

### Pembagian tugas anime.js

| Kebutuhan | API | Alasan |
|---|---|---|
| Nilai yang di-update terus saat drag/scroll | `createAnimatable` | Satu instance, di-set imperatif. Tidak membuat animasi baru per event. |
| Koreografi diskret (status berpindah, reveal) | `animate()` | Sekali jalan, punya awal & akhir jelas. |
| Menggambar garis SVG bertahap | `pathLength="1"` + `stroke-dashoffset` | Tidak perlu mengukur panjang path saat runtime. |

Loop render hanya boleh menulis **CSS custom property ke satu elemen
pembungkus**, tidak menyentuh React state dan tidak menyentuh puluhan node
SVG. Pola ini dipakai di `BatikRiskIndex` dan wajib diikuti Fase 3 & 4.

Token durasi & easing terpusat di `src/lib/gerak.ts` (`EASE_CANTING`,
`DURASI`, `JEDA_URUT`). Jangan tulis angka durasi atau kurva langsung di
komponen — semua animasi harus berbagi ritme yang sama.

### Aturan wajib: konten tidak boleh bergantung pada JS untuk muncul

Pengungkap scroll (`src/components/Ungkap.tsx`) menyembunyikan state awal lewat
CSS yang bergantung pada class `.gerak` di `<html>`. Class itu hanya dipasang
oleh skrip inline di `layout.tsx` kalau JS hidup DAN reduced motion tidak
diminta. Hasilnya:

| Kondisi | Perilaku |
|---|---|
| Normal | Tersembunyi sebelum paint pertama, lalu diungkap saat scroll — tanpa kedipan |
| Reduced motion | Terlihat penuh, tanpa animasi |
| JS mati / gagal | Terlihat penuh — class `.gerak` tidak pernah terpasang |
| anime.js error | `try/catch` memaksa elemen terlihat |

**Jangan pernah** memakai `opacity: 0` statis yang butuh JS untuk dibatalkan.

Pemicu reveal berlapis tiga (IntersectionObserver + listener scroll/resize +
pemeriksaan `getBoundingClientRect` saat mount). Kegagalan satu lapis tidak
boleh menyembunyikan konten. Syarat pemicu hanya memeriksa tepi ATAS elemen —
elemen yang sudah terlewat jauh di atas layar tetap harus terungkap, kalau
tidak lompatan anchor akan meninggalkan blok di atasnya tersembunyi.

### Ritual gunungan (hero) — tirai menutup lalu membuka

State 1 = tirai Malam pekat menutupi hero, dua kayon miring 25° muncul dari
gelap. State 2 = untilt dulu, baru geser ke tepi sambil tirai memudar.
State 3 = settle di tepi, mengecil saat discroll.

**Tirai yang macet menutup = halaman tak terbaca.** Karena itu ada tiga lapis
pengaman, dan ketiganya wajib dipertahankan:

1. State 3 adalah **default CSS**. Tanpa JS, hero langsung tampil terbuka.
2. Skrip inline di `layout.tsx` melepas class `tirai` setelah 5 detik. Skrip
   itu polos — tidak bergantung React maupun anime.js — jadi tetap jalan meski
   kedua bundle gagal dimuat.
3. Timer di komponen memaksa State 3 kalau timeline tidak selesai (kecuali tab
   sedang tersembunyi, karena penundaan di situ wajar).

**Kepemilikan opacity tirai tidak boleh menganggur.** Class `tirai` dilepas
begitu timeline dibuat, sedangkan timeline baru menyentuh opacity tirai pada
detik 1,7. Tanpa `utils.set(tirai, { opacity: 1 })` di awal, ada jeda tanpa
pemilik dan CSS mengembalikannya ke 0 — tirai tidak pernah menutup.

Headline **tidak pernah dianimasikan**: ia ter-paint penuh sejak awal dan hanya
tertutup tirai secara visual, sehingga LCP tidak ikut tertahan.

**z-index wajib turun lagi setelah ritual.** Wadah ritual default `z-index: 0`
(di belakang konten). JS menaikkannya ke 20 hanya selama tirai menutup, lalu
menurunkannya di `onComplete` **dan** di jalur `buka()`. Kalau salah satu jalur
terlewat, kayon menutupi headline & tombol selamanya.

**Ukuran kayon digerakkan oleh TINGGI.** Rasio gambar ~0,8 (lebar : tinggi),
jadi tinggi 78% menghasilkan lebar ~455px — di layar 390px dua kayon selebar
itu bertemu di tengah dan menutupi layar, bukan jadi vignette tepi.

| Breakpoint | Tinggi | Posisi | Opasitas settle | Skala tutup |
|---|---|---|---|---|
| <640px | 44% | −60% | 0.4 | 4.2× |
| ≥640px | 58% | −34% | 0.4 | 4.2× |
| ≥768px | 70% | −16% | 0.7 | 2.2× |
| ≥1024px | 78% | −1rem | 0.7 | 2.2× |

Opasitas settle diatur lewat CSS per breakpoint, bukan style inline, supaya
nilainya tetap benar tanpa JS. Gunungan berwarna emas terang dan di layar
sempit ia persis di belakang teks — di sana ia harus jauh lebih redup.

Headline hero **tidak pernah disembunyikan** — menahannya sampai animasi
selesai akan menunda LCP, dan hero justru elemen penentu skor itu. Ritual
dibawakan sepenuhnya oleh kayon & cahaya, yang keduanya `aria-hidden`.

| Breakpoint | Tilt | Geser | Skala awal | Laju |
|---|---|---|---|---|
| ≥768px | 10° | 30% lebar viewport | 1.16 | 1× |
| <768px | 6° | 24% lebar viewport | 1.10 | 0.8× (20% lebih cepat) |

Urutan State 2 wajib **berurutan, bukan bersamaan**: untilt dulu (`rotate` → 0),
baru geser (`x` → 0). Poros rotasi di alas kayon (`transform-origin: 50% 100%`)
supaya terasa dipegang tangan dalang.

**Jangan pasang kelas transform Tailwind** (`-translate-y-1/2`, `-translate-x-1/2`)
pada elemen yang transform-nya digarap anime.js — anime.js menimpanya dan
pemusatan jadi rusak. Pusatkan lewat `top`+`height` atau `mx-auto`.

Settle scroll-responsive (`--mundur`) ditulis ke elemen **wadah**, bukan ke tiap
kayon, supaya tidak bertabrakan dengan transform timeline.

### Dua jebakan pustaka yang sudah memakan korban

**1. Ambang batas Scroll Observer anime.js urutannya container DULU.**
`enter: "top 85%"` berarti container=top, target=85% — kebalikan dari dugaan
umum. Salah tulis membuat SELURUH konten tidak pernah muncul, dan tidak
terdeteksi typecheck maupun lint. Kalau memakainya lagi, pakai bentuk objek
`{ container, target }` yang eksplisit.

**2. `duration` di konstruktor Lenis membatalkan `lerp`.**
Lenis meneruskan `options.duration` ke setiap gulungan wheel, dan
`Animate.advance()` mengevaluasi cabang duration+easing sebelum cabang lerp.
Jadi memasang keduanya membuat lerp diabaikan total dan scroll terasa seperti
default. `duration` hanya boleh diberikan **per pemanggilan `scrollTo()`**.

---

## 5. Tekstur per section

Catatan self-critique konsep §10: Nglorod & Nyanting sama-sama gelap. Tiap
section wajib punya tekstur berbeda agar tidak terbaca "dark theme monoton".

| Class | Section | Tekstur |
|---|---|---|
| `.tekstur-nglorod` | Nglorod | Radial glow Prada dari celah gapura (cahaya dalang) |
| `.tekstur-nyanting` | Nyanting | Grid hairline presisi 88px (garis canting) |
| `.tekstur-nyelup` | Nyelup | Gradien Malam → Indigo meresap dari bawah |
| `.tekstur-mori` | Ngeringkan, Dadi | Anyaman diagonal 45° halus |

---

## 6. Aturan non-negotiable

- [ ] `prefers-reduced-motion` direspons di semua animasi custom
- [ ] Kontras WCAG AA untuk semua teks (lihat §2b — jangan pakai Soga/Lumut asli sebagai teks di Malam)
- [ ] Touch target minimal **44×44px** di semua elemen interaktif
- [ ] Demo slider **keyboard-accessible**, bukan hanya drag mouse/touch
- [ ] Baseline responsif mulai **360px**
- [ ] Zoom tidak pernah dinonaktifkan (`maximumScale`/`userScalable` dibiarkan default)
- [ ] Focus ring Prada 2px selalu terlihat — jangan pernah dihapus
- [ ] Ikon vektor (Phosphor), **tidak pernah emoji**
- [ ] Nomor WhatsApp di `src/lib/site.ts` masih **placeholder** — isi sebelum deploy
- [ ] Env formulir kontak belum diisi — lihat `.env.example`

## 6b. Formulir kontak

Satu-satunya bagian proyek yang butuh backend: `src/app/api/kontak/route.ts`.
Tanpa dependensi tambahan — Resend dipanggil lewat REST API pakai `fetch`.

| Kondisi | Balasan |
|---|---|
| Honeypot terisi | `200 {ok:true}` — bot tidak diberi tahu jebakannya ketahuan |
| Field kosong / email salah | `400 {galat:{…}}` per field |
| Env belum diisi | `503` + arahan ke WhatsApp |
| Resend gagal / jaringan putus | `502` + arahan ke WhatsApp |

**Jangan pernah membalas 200 saat email tidak benar-benar terkirim.**
Pengunjung institusional yang mengira pesannya sampai padahal hilang jauh lebih
merugikan daripada pesan galat yang jujur.

---

## 5a. Glassmorphism

Empat kelas di `globals.css`. **Tingkat transparansi tidak boleh dinaikkan
tanpa menghitung ulang kontras** — angkanya hasil audit, bukan selera.

| Kelas | Latar | Alasan angkanya |
|---|---|---|
| `.kaca-navbar` | malam/80 | Navbar melayang di atas gunungan EMAS (`#FE9620`). Di malam/60 teks sekunder cuma **3.84:1** — gagal AA. |
| `.kaca-gelap` | malam/45 | Di atas Indigo, teks sekunder masih 6.4:1. Aman untuk kartu fitur. |
| `.kaca-pekat` | malam/85 | Panel demo. Teks status memakai `soga-terang`, yang di malam/80 baru **4.48:1**. Wajib sepekat ini. |
| `.kaca-terang` | putih/55 | Section Mori. Teks sekunder 7.0:1. |

Aturan pendukung:

- **`saturate(140%)` wajib menyertai blur.** Tanpa itu kaca terlihat berkabut
  abu-abu, bukan seperti kaca.
- **Urutan properti: `-webkit-backdrop-filter` DULU, `backdrop-filter` TERAKHIR.**
  Kalau dibalik, Lightning CSS membuang deklarasi standarnya dan hanya
  menyisakan versi webkit — Firefox kehilangan seluruh efek kaca.
- **Ada fallback `@supports not`** yang memekatkan permukaan saat
  `backdrop-filter` tidak didukung, supaya teks tetap terbaca.
- **Kartu harga primer TIDAK memakai kaca.** Ia satu-satunya CTA utama di
  section itu dan harus paling berat secara visual; kaca justru melemahkannya.

Hierarki permukaan yang dihasilkan: `kaca-pekat` (demo) > `kaca-terang` /
`kaca-gelap` (kartu) > `kaca-navbar` (kroma).

---

## 6a. Aset

Aset ditaruh di `public/aset/` dengan nama baku (lihat `public/aset/README.md`).
`src/lib/aset.ts` mendeteksi keberadaannya saat render di server, lalu komponen
memilih sendiri: pakai aset asli kalau ada, pakai pengganti kalau belum.

**Tidak boleh ada gambar rusak di halaman.** Setiap aset baru wajib punya jalur
pengganti — jangan `<img src>` langsung ke file yang belum tentu ada.

| Aset | File | Pengganti sementara |
|---|---|---|
| Kain batik | `batik-kain.jpg` | Motif parang SVG |
| Logo | `logo-jatayuguard.svg` | Wordmark teks |
| Purwarupa | `purwarupa-gunungan.jpg` | — |
| Dashboard | `dashboard-monitoring.png` | — |

### Simulasi kerusakan pada foto kain

Foto asli **tidak pernah diwarnai ulang** — motif batik harus tetap terbaca
bahkan di indeks 100. Kerusakan adalah lapisan di atasnya, dan batasnya ditahan:

| Lapisan | Variabel | Rentang |
|---|---|---|
| Warna memudar | `--jenuh` (saturate) | 1 → 0.62 |
| Noda Soga merembes (multiply) | `--tint` | 0 → 0.34 |
| Serat retak | `--retak-0..5`, `--retak-op` | 0 → 0.8 |

---

## 7. Struktur file

```
src/
  app/
    layout.tsx        font + metadata + viewport
    globals.css       design token (@theme) + tekstur + guard reduced-motion
    page.tsx          komposisi 5 section
  components/
    Navbar.tsx        sticky + CTA institusional ringkas
    Footer.tsx
    Gunungan.tsx      siluet kayon + garis sirkuit PCB
    ui/
      Cta.tsx         CtaPrimer (Prada) / CtaSekunderGelap / CtaSekunderTerang
      Eyebrow.tsx     label tahapan membatik
      Divider.tsx     divider diagonal parang
    sections/         Nglorod, Nyanting, Nyelup, Ngeringkan, Dadi
  lib/
    site.ts           nomor WA, harga, ambang, konfigurasi CTA & nav
    content.ts        seluruh copy (sumber: proposal.md)
```

---

## 8. Anti-pattern

- ❌ Prada dipakai di luar CTA & angka penting
- ❌ Soga atau Lumut sebagai warna teks di atas Malam
- ❌ Emoji sebagai ikon struktural
- ❌ Section dinamai angka (`01 / 02 / 03`) alih-alih tahapan membatik
- ❌ Divider garis lurus horizontal
- ❌ Easing snappy < 300ms untuk transisi section
- ❌ Trust marker ditumpuk semua di section akhir
- ❌ Angka statistik ditulis ulang dari ingatan — selalu cek `proposal.md`
