var data = [
  {
    name: "Penyusunan Laporan Keuangan Bulanan UMKM",
    tag: ["Akuntansi Keuangan", "UMKM"],
    description: "Setiap akhir bulan, UMKM menyusun tiga laporan utama: Laba Rugi, Perubahan Modal, dan Neraca. Tujuannya untuk mengetahui kondisi keuangan usaha dan menjadi dasar pengambilan keputusan pemilik, seperti ekspansi atau pengurangan biaya operasional.",
    example: "Warung kopi kecil mencatat pendapatan Rp30 juta, biaya bahan baku Rp12 juta, gaji Rp6 juta, sewa Rp3 juta. Laba bersih Rp9 juta dicatat dalam laporan laba rugi bulanan."
  },
  {
    name: "Pencatatan Kas Masuk dan Kas Keluar Harian",
    tag: ["Akuntansi Kas", "Operasional"],
    description: "Setiap transaksi penerimaan dan pengeluaran kas dicatat ke dalam buku kas harian. Tujuannya memastikan saldo kas fisik sesuai dengan catatan (cash opname) dan mencegah penyalahgunaan.",
    example: "Toko kelontong mencatat penjualan tunai Rp1,5 juta dan pembayaran listrik Rp300 ribu dalam buku kas hari itu, sehingga saldo akhir dapat diverifikasi dengan uang di laci kasir."
  },
  {
    name: "Penyusunan Anggaran Perusahaan Tahunan",
    tag: ["Akuntansi Manajemen", "Perencanaan"],
    description: "Perusahaan menyusun anggaran pendapatan dan belanja untuk tahun berikutnya berdasarkan data historis dan proyeksi penjualan. Anggaran menjadi alat pengendalian dan tolok ukur evaluasi kinerja manajemen.",
    example: "PT Maju Jaya memproyeksikan penjualan Rp12 miliar tahun depan dan mengalokasikan biaya produksi Rp8 miliar, pemasaran Rp800 juta, dan operasional Rp1,2 miliar."
  },
  {
    name: "Analisis Rasio Keuangan untuk Kredit Bank",
    tag: ["Analisis Laporan", "Perbankan"],
    description: "Bank menganalisis rasio likuiditas (current ratio), solvabilitas (debt-to-equity), dan profitabilitas (ROA, ROE) sebelum menyetujui permohonan kredit. Rasio ini menunjukkan kemampuan perusahaan membayar utang.",
    example: "PT Sejahtera mengajukan kredit Rp2 miliar. Bank menganalisis current ratio 1,8 dan DER 0,9 — keduanya memenuhi standar, sehingga kredit disetujui."
  },
  {
    name: "Perhitungan Harga Pokok Produksi (HPP)",
    tag: ["Akuntansi Biaya", "Manufaktur"],
    description: "Manufaktur menghitung HPP dengan menjumlahkan biaya bahan baku, tenaga kerja langsung, dan overhead pabrik. HPP digunakan untuk menentukan harga jual dan mengukur margin laba kotor.",
    example: "Pabrik roti menghitung HPP per loaf: tepung Rp3.000 + gula Rp1.000 + tenaga kerja Rp2.000 + listrik oven Rp500 = Rp6.500. Harga jual Rp10.000 memberi margin 35%."
  },
  {
    name: "Penentuan Harga Jual Berbasis Markup",
    tag: ["Akuntansi Manajemen", "Penetapan Harga"],
    description: "Harga jual ditentukan dengan menambahkan markup tertentu di atas HPP. Markup harus menutupi biaya operasional dan menghasilkan laba yang wajar sesuai target perusahaan.",
    example: "Restoran menetapkan markup 200% dari HPP: bahan baku Rp15.000 menjadi harga jual Rp45.000, dengan margin untuk operasional dan laba."
  },
  {
    name: "Perhitungan Titik Impas (Break Even Point)",
    tag: ["Akuntansi Manajemen", "Analisis BEP"],
    formula: "$$BEP_{unit} = \\frac{\\text{Biaya Tetap}}{\\text{Harga Jual} - \\text{Biaya Variabel per Unit}}$$",
    variables: [
      { symbol: "$BEP_{unit}$", meaning: "jumlah unit yang harus terjual agar tidak rugi" },
      { symbol: "$\\text{Biaya Tetap}$", meaning: "biaya yang tidak berubah terhadap volume (Rp)" },
      { symbol: "$\\text{Harga Jual}$", meaning: "harga jual per unit (Rp)" },
      { symbol: "$\\text{Biaya Variabel per Unit}$", meaning: "biaya variabel per unit (Rp)" }
    ],
    description: "BEP menghitung jumlah penjualan minimum agar perusahaan tidak mengalami kerugian. Berguna untuk menentukan target penjualan dan menilai kelayakan bisnis baru.",
    example: "Biaya tetap Rp30 juta, harga jual Rp50.000, biaya variabel Rp30.000. BEP = 30.000.000 / (50.000 − 30.000) = 1.500 unit."
  },
  {
    name: "Penyusunan Laporan Arus Kas (Cash Flow)",
    tag: ["Akuntansi Keuangan", "Laporan"],
    description: "Laporan arus kas mengelompokkan penerimaan dan pengeluaran kas menjadi tiga aktivitas: operasi, investasi, dan pendanaan. Laporan ini menunjukkan kemampuan perusahaan menghasilkan kas untuk operasional dan pembayaran utang.",
    example: "PT Sentosa memiliki arus kas operasi Rp500 juta, investasi −Rp200 juta (beli mesin), pendanaan Rp100 juta (pinjaman). Kenaikan kas bersih Rp400 juta."
  },
  {
    name: "Pencatatan Penyusutan Aset Tetap",
    tag: ["Akuntansi Aset", "Penyusutan"],
    formula: "$$\\text{Penyusutan} = \\frac{\\text{Harga Perolehan} - \\text{Nilai Residu}}{\\text{Umur Ekonomis}}$$",
    variables: [
      { symbol: "$\\text{Penyusutan}$", meaning: "biaya penyusutan tahunan (Rp)" },
      { symbol: "$\\text{Harga Perolehan}$", meaning: "harga beli aset (Rp)" },
      { symbol: "$\\text{Nilai Residu}$", meaning: "nilai sisa di akhir umur (Rp)" },
      { symbol: "$\\text{Umur Ekonomis}$", meaning: "estimasi umur pemakaian (tahun)" }
    ],
    description: "Aset tetap seperti mesin, kendaraan, dan bangunan disusutkan setiap tahun sesuai metode garis lurus atau saldo menurun. Penyusutan mengurangi laba dan mencerminkan penurunan nilai aset.",
    example: "Mesin dibeli Rp200 juta, nilai residu Rp20 juta, umur 5 tahun. Penyusutan per tahun = (200 − 20) / 5 = Rp36 juta."
  },
  {
    name: "Pencatatan Persediaan Metode FIFO",
    tag: ["Akuntansi Persediaan", "FIFO"],
    description: "Metode First In First Out mengasumsikan barang yang pertama masuk dijual pertama, sehingga HPP dihitung dari harga beli tertua dan persediaan akhir dinilai dari harga beli terbaru.",
    example: "Toko elektronik membeli 10 TV @Rp3 juta dan kemudian 10 TV @Rp3,5 juta. Menjual 15 TV — 10 dari batch pertama (Rp30 juta) + 5 dari batch kedua (Rp17,5 juta) = HPP Rp47,5 juta."
  },
  {
    name: "Pencatatan Persediaan Metode Average",
    tag: ["Akuntansi Persediaan", "Rata-rata"],
    formula: "$$\\text{Harga Rata-rata} = \\frac{\\text{Total Nilai Persediaan}}{\\text{Total Unit Persediaan}}$$",
    variables: [
      { symbol: "$\\text{Harga Rata-rata}$", meaning: "harga pokok rata-rata per unit (Rp)" },
      { symbol: "$\\text{Total Nilai}$", meaning: "nilai total seluruh unit (Rp)" },
      { symbol: "$\\text{Total Unit}$", meaning: "jumlah total unit persediaan" }
    ],
    description: "Metode average menghitung harga pokok rata-rata semua unit sehingga tidak bergantung urutan pembelian. Cocok untuk barang homogen dengan fluktuasi harga.",
    example: "Persediaan 100 unit senilai Rp5 juta dan 200 unit senilai Rp12 juta. Rata-rata = (5 + 12) juta / 300 = Rp56.667 per unit."
  },
  {
    name: "Rekonsiliasi Bank",
    tag: ["Akuntansi Kas", "Kontrol"],
    description: "Proses mencocokkan saldo kas menurut catatan perusahaan dengan saldo menurut rekening koran bank, untuk mengidentifikasi selisih seperti cek beredar, setoran dalam perjalanan, atau biaya bank.",
    example: "Catatan kas perusahaan Rp50 juta, rekening koran Rp55 juta. Setelah ditelusuri, ada cek beredar Rp6 juta dan biaya administrasi bank Rp1 juta, sehingga saldo disesuaikan menjadi Rp49 juta di kedua sisi."
  },
  {
    name: "Penyusunan Neraca Saldo (Trial Balance)",
    tag: ["Akuntansi Keuangan", "Siklus"],
    description: "Neraca saldo merupakan daftar seluruh akun beserta saldo debit dan kreditnya. Total debit harus sama dengan total kredit untuk memastikan tidak ada kesalahan pencatatan.",
    example: "Setelah jurnal penyesuaian, perusahaan menyusun neraca saldo: total debit Rp850 juta = total kredit Rp850 juta, menandakan pencatatan seimbang."
  },
  {
    name: "Jurnal Penyesuaian Akhir Periode",
    tag: ["Akuntansi Keuangan", "Jurnal"],
    description: "Jurnal penyesuaian dibuat untuk mencatat transaksi yang belum tercatat seperti beban dibayar di muka, pendapatan diterima di muka, penyusutan, dan beban yang masih harus dibayar, agar laporan keuangan mencerminkan kondisi sebenarnya.",
    example: "Asuransi dibayar Rp12 juta untuk 12 bulan di bulan Juni. Jurnal penyesuaian mencatat beban asuransi 6 bulan (Rp6 juta) dan sisa Rp6 juta sebagai aset."
  },
  {
    name: "Perhitungan PPh 21 Karyawan",
    tag: ["Akuntansi Pajak", "PPh"],
    description: "Perusahaan memotong PPh 21 dari gaji karyawan berdasarkan tarif progresif pajak penghasilan. Pemotongan disetor ke kas negara dan dilaporkan melalui SPT Masa PPh 21.",
    example: "Karyawan bergaji Rp10 juta/bulan (Rp120 juta/tahun) dengan PTKP Rp54 juta. PKP = Rp66 juta, PPh terutang sekitar Rp3,3 juta per tahun, dipotong Rp275.000/bulan."
  },
  {
    name: "Perhitungan PPN Keluaran dan Masukan",
    tag: ["Akuntansi Pajak", "PPN"],
    formula: "$$\\text{PPN Terutang} = \\text{PPN Keluaran} - \\text{PPN Masukan}$$",
    variables: [
      { symbol: "$\\text{PPN Keluaran}$", meaning: "PPN atas penjualan (Rp)" },
      { symbol: "$\\text{PPN Masukan}$", meaning: "PPN atas pembelian (Rp)" },
      { symbol: "$\\text{PPN Terutang}$", meaning: "PPN yang harus disetor ke negara (Rp)" }
    ],
    description: "PKP (Pengusaha Kena Pajak) menghitung PPN terutang sebagai selisih antara PPN keluaran dan masukan, kemudian menyetorkan dan melaporkannya setiap masa pajak.",
    example: "Penjualan Rp100 juta menghasilkan PPN keluaran Rp11 juta; pembelian Rp60 juta menghasilkan PPN masukan Rp6,6 juta. PPN terutang = 11 − 6,6 = Rp4,4 juta."
  },
  {
    name: "Pencatatan Piutang Usaha dan Cadangan Kerugian",
    tag: ["Akuntansi Piutang", "Konservatisme"],
    description: "Perusahaan mencatat piutang usaha dari penjualan kredit. Untuk mengantisipasi piutang tak tertagih, dibentuk cadangan kerugian piutang berdasarkan estimasi persentase tertentu.",
    example: "Piutang usaha Rp500 juta dengan estimasi 2% tak tertagih. Dibentuk cadangan kerugian piutang Rp10 juta sehingga nilai bersih piutang Rp490 juta."
  },
  {
    name: "Pencatatan Utang Usaha dan Utang Bank",
    tag: ["Akuntansi Utang", "Liabilitas"],
    description: "Utang diklasifikasikan menjadi utang jangka pendek (jatuh tempo <1 tahun) dan jangka panjang (>1 tahun). Pencatatan yang tepat memengaruhi rasio likuiditas dan keputusan pembiayaan.",
    example: "Perusahaan memiliki utang usaha Rp200 juta (jangka pendek) dan utang bank Rp1 miliar (jangka panjang, 5 tahun). Keduanya disajikan terpisah di neraca."
  },
  {
    name: "Penyusunan Laporan Perubahan Ekuitas",
    tag: ["Akuntansi Keuangan", "Ekuitas"],
    description: "Laporan perubahan ekuitas menunjukkan pergerakan modal pemilik: modal awal, laba/rugi periode, prive, dan modal akhir. Penting untuk perusahaan perseorangan dan firma.",
    example: "Modal awal Rp500 juta, laba Rp150 juta, prive Rp50 juta. Modal akhir = 500 + 150 − 50 = Rp600 juta."
  },
  {
    name: "Akuntansi untuk Perusahaan Jasa",
    tag: ["Akuntansi Keuangan", "Jasa"],
    description: "Perusahaan jasa mencatat pendapatan dari jasa yang diberikan, biaya operasional, dan tidak memiliki persediaan barang. Contoh: klinik, konsultan, bengkel, salon.",
    example: "Klinik gigi mencatat pendapatan perawatan Rp15 juta, biaya gaji dokter Rp6 juta, sewa Rp2 juta. Laba bersih bulan itu Rp7 juta."
  },
  {
    name: "Akuntansi untuk Perusahaan Dagang",
    tag: ["Akuntansi Keuangan", "Dagang"],
    description: "Perusahaan dagang membeli barang dan menjualnya kembali tanpa mengubah bentuk. Perlu pencatatan pembelian, penjualan, retur, dan persediaan barang dagang.",
    example: "Toko bangunan membeli 500 sak semen @Rp50.000 (Rp25 juta), menjual 300 sak @Rp65.000 (Rp19,5 juta). HPP 300 sak = Rp15 juta, laba kotor Rp4,5 juta."
  },
  {
    name: "Akuntansi untuk Perusahaan Manufaktur",
    tag: ["Akuntansi Keuangan", "Manufaktur"],
    description: "Perusahaan manufaktur memiliki tiga jenis persediaan: bahan baku, barang dalam proses, dan barang jadi. HPP dihitung dengan menjumlahkan biaya produksi periode berjalan.",
    example: "Pabrik tekstil memiliki persediaan bahan baku Rp100 juta, biaya tenaga kerja Rp50 juta, overhead Rp30 juta, dan barang jadi akhir Rp40 juta, menghasilkan HPP Rp140 juta."
  },
  {
    name: "Analisis Laporan Keuangan Vertikal dan Horizontal",
    tag: ["Analisis Laporan", "Manajemen"],
    description: "Analisis vertikal membandingkan setiap pos laporan dengan total (common size), sedangkan horizontal membandingkan pos antar periode untuk melihat tren pertumbuhan atau penurunan.",
    example: "Penjualan 2023 Rp100 miliar, 2024 Rp120 miliar → pertumbuhan 20%. Beban pokok penjualan 2024 65% dari penjualan, naik dari 60% tahun sebelumnya."
  },
  {
    name: "Penilaian Investasi dengan NPV",
    tag: ["Akuntansi Manajemen", "Investasi"],
    formula: "$$NPV = \\sum_{t=1}^{n} \\frac{CF_t}{(1+r)^t} - I_0$$",
    variables: [
      { symbol: "$NPV$", meaning: "Net Present Value (Rp)" },
      { symbol: "$CF_t$", meaning: "arus kas tahun ke-t (Rp)" },
      { symbol: "$r$", meaning: "tingkat diskonto (%)" },
      { symbol: "$I_0$", meaning: "investasi awal (Rp)" }
    ],
    description: "NPV digunakan untuk menilai kelayakan proyek investasi dengan mendiskontokan arus kas masa depan ke nilai sekarang. NPV positif berarti proyek layak dijalankan.",
    example: "Investasi Rp500 juta menghasilkan kas Rp150 juta/tahun selama 5 tahun, diskonto 10%. NPV sekitar Rp68,6 juta → proyek layak."
  },
  {
    name: "Penilaian Investasi dengan IRR",
    tag: ["Akuntansi Manajemen", "Investasi"],
    formula: "$$NPV = 0 \\Rightarrow \\sum_{t=1}^{n} \\frac{CF_t}{(1+IRR)^t} = I_0$$",
    variables: [
      { symbol: "$IRR$", meaning: "Internal Rate of Return (%)" },
      { symbol: "$CF_t$", meaning: "arus kas tahun ke-t (Rp)" },
      { symbol: "$I_0$", meaning: "investasi awal (Rp)" }
    ],
    description: "IRR adalah tingkat diskonto yang membuat NPV sama dengan nol. Proyek diterima jika IRR lebih tinggi dari biaya modal (cost of capital).",
    example: "Proyek dengan investasi Rp500 juta dan kas Rp150 juta/tahun selama 5 tahun memiliki IRR ≈ 15,2%. Diterima jika biaya modal 10%."
  },
  {
    name: "Perhitungan Payback Period",
    tag: ["Akuntansi Manajemen", "Investasi"],
    formula: "$$\\text{Payback Period} = \\frac{\\text{Investasi Awal}}{\\text{Arus Kas Tahunan}}$$",
    variables: [
      { symbol: "$\\text{Payback Period}$", meaning: "waktu pengembalian investasi (tahun)" },
      { symbol: "$\\text{Investasi Awal}$", meaning: "modal awal yang dikeluarkan (Rp)" },
      { symbol: "$\\text{Arus Kas Tahunan}$", meaning: "arus kas bersih per tahun (Rp)" }
    ],
    description: "Payback period menghitung berapa lama investasi dapat kembali dari arus kas yang dihasilkan. Semakin pendek periode, semakin baik dari sisi risiko.",
    example: "Investasi Rp600 juta dengan kas Rp200 juta/tahun memiliki payback period 3 tahun."
  },
  {
    name: "Perhitungan Biaya Modal (WACC)",
    tag: ["Akuntansi Manajemen", "Keuangan"],
    formula: "$$WACC = W_d \\cdot K_d(1 - T) + W_e \\cdot K_e$$",
    variables: [
      { symbol: "$WACC$", meaning: "Weighted Average Cost of Capital (%)" },
      { symbol: "$W_d, W_e$", meaning: "proporsi utang dan ekuitas" },
      { symbol: "$K_d$", meaning: "biaya utang (%)" },
      { symbol: "$K_e$", meaning: "biaya ekuitas (%)" },
      { symbol: "$T$", meaning: "tarif pajak (%)" }
    ],
    description: "WACC digunakan sebagai tingkat diskonto minimum untuk menilai proyek investasi. Mencerminkan biaya rata-rata modal dari utang dan ekuitas.",
    example: "Struktur modal 40% utang (bunga 10%, pajak 25%) dan 60% ekuitas (biaya 15%). WACC = 0,4 × 10% × 0,75 + 0,6 × 15% = 12%."
  },
  {
    name: "Perhitungan Margin Laba Kotor",
    tag: ["Analisis Laporan", "Profitabilitas"],
    formula: "$$\\text{Margin Laba Kotor} = \\frac{\\text{Penjualan} - \\text{HPP}}{\\text{Penjualan}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Penjualan}$", meaning: "total pendapatan penjualan (Rp)" },
      { symbol: "$\\text{HPP}$", meaning: "harga pokok penjualan (Rp)" }
    ],
    description: "Margin laba kotor menunjukkan persentase laba sebelum biaya operasional. Margin rendah bisa menandakan biaya produksi tinggi atau harga jual kurang optimal.",
    example: "Penjualan Rp500 juta, HPP Rp350 juta. Margin = (500 − 350) / 500 × 100% = 30%."
  },
  {
    name: "Perhitungan Margin Laba Bersih",
    tag: ["Analisis Laporan", "Profitabilitas"],
    formula: "$$\\text{Margin Laba Bersih} = \\frac{\\text{Laba Bersih}}{\\text{Penjualan}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba setelah pajak (Rp)" },
      { symbol: "$\\text{Penjualan}$", meaning: "total pendapatan penjualan (Rp)" }
    ],
    description: "Margin laba bersih menunjukkan persentase laba akhir dari setiap rupiah penjualan setelah semua biaya dan pajak dikurangkan.",
    example: "Penjualan Rp1 miliar, laba bersih Rp120 juta. Margin = 12%, artinya setiap Rp1.000 penjualan menghasilkan laba Rp120."
  },
  {
    name: "Perhitungan Current Ratio (Rasio Lancar)",
    tag: ["Analisis Laporan", "Likuiditas"],
    formula: "$$\\text{Current Ratio} = \\frac{\\text{Aset Lancar}}{\\text{Utang Lancar}}$$",
    variables: [
      { symbol: "$\\text{Aset Lancar}$", meaning: "aset yang dapat dicairkan dalam 1 tahun (Rp)" },
      { symbol: "$\\text{Utang Lancar}$", meaning: "liabilitas jatuh tempo <1 tahun (Rp)" }
    ],
    description: "Current ratio mengukur kemampuan perusahaan membayar utang jangka pendek dengan aset lancarnya. Nilai 1,5–2,0 umumnya dianggap sehat.",
    example: "Aset lancar Rp800 juta, utang lancar Rp500 juta. Current ratio = 1,6 → perusahaan mampu membayar utang jangka pendek dengan aman."
  },
  {
    name: "Perhitungan Debt-to-Equity Ratio",
    tag: ["Analisis Laporan", "Solvabilitas"],
    formula: "$$\\text{DER} = \\frac{\\text{Total Utang}}{\\text{Total Ekuitas}}$$",
    variables: [
      { symbol: "$\\text{DER}$", meaning: "Debt-to-Equity Ratio" },
      { symbol: "$\\text{Total Utang}$", meaning: "seluruh liabilitas (Rp)" },
      { symbol: "$\\text{Total Ekuitas}$", meaning: "total modal pemilik (Rp)" }
    ],
    description: "DER mengukur proporsi utang terhadap ekuitas. DER tinggi menandakan risiko keuangan lebih besar karena perusahaan lebih bergantung pada utang.",
    example: "Total utang Rp600 juta, ekuitas Rp400 juta. DER = 1,5 → setiap Rp1 ekuitas didukung Rp1,50 utang (cukup tinggi)."
  },
  {
    name: "Perhitungan Return on Assets (ROA)",
    tag: ["Analisis Laporan", "Profitabilitas"],
    formula: "$$ROA = \\frac{\\text{Laba Bersih}}{\\text{Total Aset}} \\times 100\\%$$",
    variables: [
      { symbol: "$ROA$", meaning: "Return on Assets (%)" },
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba setelah pajak (Rp)" },
      { symbol: "$\\text{Total Aset}$", meaning: "total aset perusahaan (Rp)" }
    ],
    description: "ROA mengukur seberapa efisien perusahaan menggunakan asetnya untuk menghasilkan laba. ROA yang tinggi menunjukkan manajemen aset yang efektif.",
    example: "Laba bersih Rp150 juta, total aset Rp1,5 miliar. ROA = 10% → setiap Rp100 aset menghasilkan laba Rp10."
  },
  {
    name: "Perhitungan Return on Equity (ROE)",
    tag: ["Analisis Laporan", "Profitabilitas"],
    formula: "$$ROE = \\frac{\\text{Laba Bersih}}{\\text{Total Ekuitas}} \\times 100\\%$$",
    variables: [
      { symbol: "$ROE$", meaning: "Return on Equity (%)" },
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba setelah pajak (Rp)" },
      { symbol: "$\\text{Total Ekuitas}$", meaning: "total modal pemilik (Rp)" }
    ],
    description: "ROE mengukur tingkat pengembalian investasi pemilik. ROE tinggi berarti perusahaan efisien menghasilkan laba dari modal pemegang saham.",
    example: "Laba bersih Rp150 juta, ekuitas Rp1 miliar. ROE = 15% → pemegang saham memperoleh return 15% dari modalnya."
  },
  {
    name: "Akuntansi untuk Persediaan Barang Konsinyasi",
    tag: ["Akuntansi Khusus", "Konsinyasi"],
    description: "Barang konsinyasi adalah barang yang dititipkan penjual ke pihak lain (konsinyi) untuk dijual. Barang tetap milik pengirim (konsinyor) sampai terjual, sehingga tidak dicatat sebagai persediaan oleh penerima.",
    example: "Penerbit buku menitipkan 100 buku ke toko. Toko tidak mencatat sebagai persediaan, hanya mencatat komisi 20% saat buku terjual."
  },
  {
    name: "Akuntansi untuk Sewa Guna Usaha (Leasing)",
    tag: ["Akuntansi Khusus", "Leasing"],
    description: "Sewa guna usaha dibedakan menjadi operating lease (sewa biasa) dan finance lease (sewa pembiayaan). Finance lease dicatat sebagai aset dan liabilitas oleh penyewa.",
    example: "Perusahaan menyewa mesin selama 5 tahun dengan opsi beli. Karena transfer kepemilikan di akhir periode, transaksi dicatat sebagai finance lease — mesin diakui sebagai aset dan utang sewa."
  },
  {
    name: "Akuntansi untuk Anuitas Pinjaman",
    tag: ["Akuntansi Keuangan", "Pinjaman"],
    formula: "$$\\text{Angsuran} = \\frac{P \\cdot i}{1 - (1+i)^{-n}}$$",
    variables: [
      { symbol: "$\\text{Angsuran}$", meaning: "angsuran per periode (Rp)" },
      { symbol: "$P$", meaning: "pokok pinjaman (Rp)" },
      { symbol: "$i$", meaning: "suku bunga per periode (desimal)" },
      { symbol: "$n$", meaning: "jumlah periode pembayaran" }
    ],
    description: "Pinjaman dengan angsuran tetap dihitung menggunakan rumus anuitas. Setiap angsuran terdiri dari pokok dan bunga, dengan proporsi bunga menurun tiap periode.",
    example: "Pinjaman Rp240 juta, bunga 1%/bulan, 24 bulan. Angsuran = (240 jt × 0,01) / (1 − 1,01⁻²⁴) ≈ Rp11,3 juta/bulan."
  },
  {
    name: "Pencatatan Transaksi Valuta Asing",
    tag: ["Akuntansi Internasional", "Valas"],
    description: "Transaksi dalam mata uang asing dicatat pada kurs saat transaksi terjadi, kemudian disesuaikan pada kurs akhir periode. Selisih kurs diakui sebagai laba/rugi selisih kurs.",
    example: "PT Ekspor mencatat penjualan US$10.000 pada kurs Rp15.000 = Rp150 juta. Saat pelunasan kurs Rp15.300, muncul laba selisih kurs Rp3 juta."
  },
  {
    name: "Penyusunan Laporan Konsolidasi Perusahaan Induk",
    tag: ["Akuntansi Lanjutan", "Konsolidasi"],
    description: "Perusahaan induk yang memiliki >50% saham anak perusahaan wajib menyusun laporan keuangan konsolidasi, menggabungkan aset, liabilitas, dan laba seluruh grup setelah eliminasi transaksi antar perusahaan.",
    example: "Grup ABC memiliki PT A dan PT B. Laporan konsolidasi menggabungkan total aset kedua entitas dan mengeliminasi penjualan antar grup Rp50 miliar."
  },
  {
    name: "Akuntansi untuk Investasi Saham",
    tag: ["Akuntansi Investasi", "Saham"],
    description: "Investasi saham dicatat menggunakan metode biaya (jika kepemilikan <20%), metode ekuitas (20–50%), atau konsolidasi (>50%). Metode dipilih berdasarkan tingkat pengaruh investor.",
    example: "PT Alpha membeli 30% saham PT Beta. Karena kepemilikan >20%, digunakan metode ekuitas — bagian laba PT Beta diakui sebagai pendapatan PT Alpha."
  },
  {
    name: "Perhitungan Pajak Badan (PPh Badan)",
    tag: ["Akuntansi Pajak", "PPh Badan"],
    formula: "$$\\text{PPh Badan} = \\text{Penghasilan Kena Pajak} \\times \\text{Tarif PPh}$$",
    variables: [
      { symbol: "$\\text{Penghasilan Kena Pajak}$", meaning: "laba fiskal setelah koreksi (Rp)" },
      { symbol: "$\\text{Tarif PPh}$", meaning: "tarif pajak badan (22% sesuai UU HPP)" }
    ],
    description: "PPh Badan dihitung dari laba fiskal (laba akuntansi setelah koreksi fiskal) dikali tarif 22%. Perusahaan dapat memanfaatkan fasilitas pengurangan tarif jika memenuhi syarat.",
    example: "Laba akuntansi Rp2 miliar, koreksi fiskal +Rp200 juta. Penghasilan Kena Pajak Rp2,2 miliar. PPh Badan = 22% × Rp2,2 miliar = Rp484 juta."
  },
  {
    name: "Penyusunan SPT Tahunan PPh Badan",
    tag: ["Akuntansi Pajak", "Pelaporan"],
    description: "Setiap tahun perusahaan wajib melaporkan SPT Tahunan PPh Badan yang memuat penghasilan, biaya, koreksi fiskal, dan PPh terutang. Batas waktu pelaporan 4 bulan setelah tutup buku.",
    example: "PT Sejahtera menutup buku 31 Desember 2024, wajib melaporkan SPT Tahunan PPh Badan paling lambat 30 April 2025."
  },
  {
    name: "Akuntansi Zakat dan Infaq untuk Lembaga Amil",
    tag: ["Akuntansi Syariah", "Zakat"],
    description: "Lembaga amil zakat mencatat penerimaan zakat, infaq, dan sedekah sesuai PSAK Syariah. Dana zakat dikelola terpisah dari dana infaq/sedekah dan disalurkan kepada 8 asnaf.",
    example: "LAZ menerima zakat Rp500 juta dan infaq Rp100 juta. Dana zakat disalurkan ke 8 asnaf sesuai syariat, dana infaq dapat untuk operasional amil."
  },
  {
    name: "Akuntansi untuk Koperasi Simpan Pinjam",
    tag: ["Akuntansi Khusus", "Koperasi"],
    description: "Koperasi simpan pinjam mencatat simpanan anggota (pokok, wajib, sukarela), pinjaman anggota, dan Sisa Hasil Usaha (SHU) yang dibagi sesuai kontribusi anggota.",
    example: "Koperasi memiliki simpanan wajib Rp200 juta dan memberikan pinjaman Rp500 juta. SHU tahunan Rp60 juta dibagi berdasarkan jasa modal dan jasa usaha anggota."
  },
  {
    name: "Perhitungan Harga Pokok Penjualan (HPP) Perusahaan Dagang",
    tag: ["Akuntansi Biaya", "Dagang"],
    formula: "$$HPP = \\text{Persediaan Awal} + \\text{Pembelian Bersih} - \\text{Persediaan Akhir}$$",
    variables: [
      { symbol: "$HPP$", meaning: "Harga Pokok Penjualan (Rp)" },
      { symbol: "$\\text{Persediaan Awal}$", meaning: "nilai persediaan awal periode (Rp)" },
      { symbol: "$\\text{Pembelian Bersih}$", meaning: "pembelian dikurangi retur dan diskon (Rp)" },
      { symbol: "$\\text{Persediaan Akhir}$", meaning: "nilai persediaan akhir periode (Rp)" }
    ],
    description: "HPP perusahaan dagang dihitung dari persediaan awal ditambah pembelian bersih dikurangi persediaan akhir. HPP menjadi dasar perhitungan laba kotor.",
    example: "Persediaan awal Rp100 juta + pembelian Rp400 juta − persediaan akhir Rp120 juta = HPP Rp380 juta."
  },
  {
    name: "Penyusunan Buku Besar dan Buku Pembantu",
    tag: ["Akuntansi Keuangan", "Pencatatan"],
    description: "Buku besar menampung ringkasan semua transaksi per akun, sedangkan buku pembantu (subsidiary ledger) mencatat rincian per pelanggan, pemasok, atau jenis persediaan. Keduanya harus cocok saldonya.",
    example: "Buku besar Piutang Usaha menunjukkan saldo Rp500 juta, cocok dengan total buku pembantu piutang per pelanggan (A Rp200 juta, B Rp300 juta)."
  },
  {
    name: "Perhitungan Komisi Penjualan dan Bonus",
    tag: ["Akuntansi Manajemen", "Insentif"],
    description: "Komisi penjualan dihitung berdasarkan persentase dari penjualan atau laba kotor. Bonus dapat diberikan jika target penjualan tercapai. Beban komisi diakui sebagai biaya penjualan.",
    example: "Sales mendapat komisi 3% dari penjualan. Jika menjual Rp500 juta, komisi = Rp15 juta, dibayarkan bersama gaji bulanan."
  },
  {
    name: "Akuntansi untuk Proyek Konstruksi (Persentase Penyelesaian)",
    tag: ["Akuntansi Khusus", "Konstruksi"],
    description: "Pendapatan proyek konstruksi diakui berdasarkan persentase penyelesaian (percentage of completion) sesuai PSAK 72. Pendapatan dan biaya diakui secara proporsional terhadap kemajuan fisik proyek.",
    example: "Kontraktor memiliki proyek Rp10 miliar dengan biaya Rp8 miliar. Pada tahun pertama, 40% pekerjaan selesai. Pendapatan diakui 40% × Rp10 miliar = Rp4 miliar."
  },
  {
    name: "Pencatatan Biaya Dibayar di Muka",
    tag: ["Akuntansi Keuangan", "Akrual"],
    description: "Biaya dibayar di muka seperti sewa, asuransi, atau iklan dicatat sebagai aset lancar pada saat pembayaran, kemudian diamortisasi sebagai beban selama periode manfaatnya.",
    example: "Sewa ruko 12 bulan dibayar di muka Rp120 juta. Setiap bulan diakui beban sewa Rp10 juta dan aset sewa dibayar di muka berkurang Rp10 juta."
  },
  {
    name: "Pencatatan Pendapatan Diterima di Muka",
    tag: ["Akuntansi Keuangan", "Akrual"],
    description: "Pendapatan yang diterima sebelum jasa/barang diserahkan dicatat sebagai liabilitas (pendapatan diterima di muka). Pendapatan diakui secara bertahap saat kewajiban dipenuhi.",
    example: "Kursus menerima biaya 10 sesi Rp5 juta di muka. Setiap sesi selesai, diakui pendapatan Rp500.000 dan liabilitas berkurang Rp500.000."
  },
  {
    name: "Penyusunan Laporan Keuangan untuk SPT Tahunan",
    tag: ["Akuntansi Pajak", "Pelaporan"],
    description: "Laporan keuangan (Neraca, Laba Rugi, Perubahan Ekuitas, Arus Kas, dan Catatan) menjadi lampiran wajib SPT Tahunan PPh Badan. Laporan ini menjadi dasar penghitungan penghasilan kena pajak.",
    example: "PT ABC melampirkan laporan keuangan audited dalam SPT Tahunan bersama form 1771 dan rekap koreksi fiskal untuk menghitung PPh Badan."
  },
  {
    name: "Akuntansi untuk Usaha Franchise",
    tag: ["Akuntansi Khusus", "Franchise"],
    description: "Penerima franchise (franchisee) mencatat biaya franchise fee sebagai aset tak berwujud dan diamortisasi. Pembayaran royalti bulanan dicatat sebagai beban operasional.",
    example: "Franchisee membayar franchise fee Rp150 juta (diamortisasi 5 tahun = Rp30 juta/tahun) dan royalti 5% dari penjualan bulanan Rp80 juta = Rp4 juta."
  },
  {
    name: "Perhitungan Cadangan Kerugian Piutang Metode Persentase Penjualan",
    tag: ["Akuntansi Piutang", "Estimasi"],
    formula: "$$\\text{Cadangan} = \\text{Penjualan Kredit} \\times \\%\\ \\text{estimasi tak tertagih}$$",
    variables: [
      { symbol: "$\\text{Cadangan}$", meaning: "cadangan kerugian piutang periode ini (Rp)" },
      { symbol: "$\\text{Penjualan Kredit}$", meaning: "total penjualan kredit periode (Rp)" },
      { symbol: "$\\%\\ \\text{estimasi}$", meaning: "persentase estimasi piutang tak tertagih (%)" }
    ],
    description: "Metode persentase penjualan mengestimasi cadangan kerugian piutang berdasarkan persentase tertentu dari penjualan kredit periode berjalan, sesuai prinsip konservatisme.",
    example: "Penjualan kredit Rp800 juta dengan estimasi 1,5% tak tertagih. Cadangan = Rp12 juta, dicatat sebagai beban kerugian piutang."
  },
  {
    name: "Penyusunan Laporan Keuangan untuk IPO",
    tag: ["Akuntansi Pasar Modal", "IPO"],
    description: "Sebelum IPO, perusahaan harus menyusun laporan keuangan yang diaudit oleh akuntan publik terdaftar OJK, mencakup minimal 3 tahun terakhir, sebagai bagian dari prospektus penawaran saham.",
    example: "PT GoTo dan PT Bukalapak menyusun laporan keuangan audited 3 tahun terakhir sebelum IPO di BEI, sebagai syarat prospektus."
  },
  {
    name: "Audit Internal dan Pengendalian Internal",
    tag: ["Audit", "Pengendalian"],
    description: "Audit internal mengevaluasi efektivitas pengendalian internal perusahaan, mencegah kecurangan, dan memastikan kepatuhan terhadap kebijakan. Hasil audit menjadi dasar perbaikan proses bisnis.",
    example: "Audit internal menemukan selisih kas Rp5 juta di kasir. Investigasi mengungkap prosedur cash opname harian tidak dijalankan, sehingga SOP diperketat."
  },
  {
    name: "Perhitungan Biaya Overhead Pabrik (BOP)",
    tag: ["Akuntansi Biaya", "Manufaktur"],
    formula: "$$BOP_{per\\ unit} = \\frac{\\text{Total BOP}}{\\text{Total Unit Produksi}}$$",
    variables: [
      { symbol: "$BOP_{per\\ unit}$", meaning: "biaya overhead per unit (Rp)" },
      { symbol: "$\\text{Total BOP}$", meaning: "total biaya overhead pabrik (Rp)" },
      { symbol: "$\\text{Total Unit Produksi}$", meaning: "total unit yang diproduksi" }
    ],
    description: "BOP mencakup biaya tidak langsung seperti listrik pabrik, penyusutan mesin, dan gaji mandor. Alokasi BOP per unit diperlukan untuk menghitung HPP yang akurat.",
    example: "Total BOP bulanan Rp60 juta (listrik Rp20 juta, penyusutan Rp30 juta, gaji mandor Rp10 juta), produksi 3.000 unit. BOP/unit = Rp20.000."
  }
];
