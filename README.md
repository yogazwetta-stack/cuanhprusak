# CUNAHPRUSAK PEKANBARU

Website statis katalog tipe HP Android untuk membantu pelanggan mengenali perangkat sebelum menawarkan IC. Desain putih-biru, responsif, dengan WhatsApp admin dan fitur berbagi lokasi berbasis izin browser.

## Nomor WhatsApp admin

Sudah diatur pada `config.js` menjadi `62895428423781` (nomor 0895428423781 dalam format internasional).

## Database tipe HP dan gambar

Edit `data/hp.json`. Setiap varian dapat berisi:

```json
[
  {
    "merek": "Nama Merek",
    "tipe_hp": "Nama Tipe HP",
    "ram_gb": 8,
    "internal_gb": 256,
    "harga_rp": 1700000,
    "gambar": "https://alamat-gambar-hp.jpg"
  }
]
```

Kolom `gambar` atau `image_url` berisi URL gambar perangkat. Jika kosong, katalog menampilkan ilustrasi HP sederhana. Data awal dikosongkan agar tidak mengarang tipe, harga, atau gambar. Masukkan kembali data hasil ekstraksi 9 file ke dalam array JSON ini.

## Database IC

`data/ic.json` disediakan terpisah untuk data kode/harga IC saat tersedia.

## WhatsApp dan lokasi

Pesan WhatsApp dibuka dengan teks siap kirim. Lokasi baru diminta setelah pelanggan menekan tombol Bagikan lokasi saya dan menyetujui izin browser. Fitur lokasi memerlukan HTTPS (GitHub Pages sudah HTTPS).

## Publikasi

Unggah seluruh isi folder ke repositori GitHub dan aktifkan GitHub Pages. Jangan membuka `index.html` langsung dari file manager karena browser dapat membatasi `fetch()` JSON; gunakan GitHub Pages atau Live Server.
