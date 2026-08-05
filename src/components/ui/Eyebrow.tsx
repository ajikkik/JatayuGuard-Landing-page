/**
 * Label tahapan membatik. Bukan "01 / 02 / 03" — nama section ikut mengajarkan
 * proses budaya yang dilindungi produk ini (konsep §3).
 *
 * Bungkusnya sengaja polos. Versi sebelumnya memakai "garis pendek + mono
 * uppercase + tracking lebar", kombinasi yang dipakai lima kali berturut-turut
 * dan jadi penanda desain generik paling mudah dikenali (EVALUASI §2.2).
 * Ironinya: nama tahapnya justru bagian paling orisinal di halaman ini, tapi
 * dibungkus cara paling templat yang tersedia.
 *
 * Yang dibuang dan alasannya:
 *  - garis pendek 32px  → dekorasi murni, tidak memisahkan apa pun
 *  - uppercase          → "Nglorod" adalah nama, bukan label sistem
 *  - tracking 0.22em    → hanya perlu saat huruf besar semua
 *  - font-mono          → mono dipesan untuk DATA (angka suhu, RH, indeks,
 *                         harga). Dipakai untuk label juga, ia kehilangan
 *                         makna sebagai penanda begitu angka sungguhan muncul.
 *
 * Yang tersisa mengerjakan tugas yang sama: teks kecil, warna redup, jarak.
 */
export function Eyebrow({
  children,
  terang = false,
}: {
  children: string;
  terang?: boolean;
}) {
  return (
    <p
      className={`text-sm font-medium ${
        terang ? "text-malam-redup" : "text-mori-redup"
      }`}
    >
      {children}
    </p>
  );
}
