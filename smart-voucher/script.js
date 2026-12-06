// 1. input data
const namaAsli = prompt("Nama pelanggan:", "  M. Raihan Qori K.  ");
const kelas = prompt("Kelas pelanggan:", "X RPL 2");
const nomorUrut = prompt("Nomor urut transaksi (contoh: 001):", "001");
const jenisVoucher = prompt(
  "Jenis voucher:\n" +
  "- Voucher 1 Jam  (Rp2.000)\n" +
  "- Voucher 3 Jam  (Rp5.000)\n" +
  "- Voucher 1 Hari (Rp10.000)\n" +
  "- Voucher 7 Hari (Rp25.000)\n" +
  "- Voucher 30 Hari (Rp75.000)",
  "Voucher 1 Hari"
);

const harga = Number(prompt("Harga voucher (angka saja):", "10000"));
const jumlah = Number(prompt("Jumlah voucher yang dibeli:", "3"));
const pembayaran = Number(prompt("Uang pembayaran (angka saja):", "50000"));

// 2. operasi string
const nama = namaAsli.trim();
const namaKapital = nama.toUpperCase();
const jumlahKarakter = nama.length;
const jenisKecil = jenisVoucher.toLowerCase();
const kode = "SV-" + nomorUrut;

// 3. perhitungan
const biayaAdmin = 1000;
const subtotal = harga * jumlah;
const diskon = subtotal * 5 / 100;
const total = subtotal - diskon + biayaAdmin;
const kembalian = pembayaran - total;

// 4. output
const struk = `===== SMART VOUCHER =====
Kode Transaksi : ${kode}
Nama           : ${namaKapital}
Kelas          : ${kelas}
Voucher        : ${jenisKecil}
Harga          : Rp${harga.toLocaleString("id-ID")}
Jumlah         : ${jumlah}
-------------------------
Subtotal       : Rp${subtotal.toLocaleString("id-ID")}
Diskon 5%      : Rp${diskon.toLocaleString("id-ID")}
Biaya Admin    : Rp${biayaAdmin.toLocaleString("id-ID")}
Total Bayar    : Rp${total.toLocaleString("id-ID")}
Uang Bayar     : Rp${pembayaran.toLocaleString("id-ID")}
Kembalian      : Rp${kembalian.toLocaleString("id-ID")}`;

// conso;e
console.log(struk);

// html
document.getElementById("struk").textContent = struk;
