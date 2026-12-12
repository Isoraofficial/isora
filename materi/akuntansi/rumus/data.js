var data = [
  {
    name: "Persamaan Dasar Akuntansi",
    tag: ["Persamaan Dasar"],
    formula: "$$\\text{Aset} = \\text{Liabilitas} + \\text{Ekuitas}$$",
    variables: [
      { symbol: "$\\text{Aset}$", meaning: "total sumber daya ekonomi yang dikendalikan entitas" },
      { symbol: "$\\text{Liabilitas}$", meaning: "total kewajiban kepada pihak eksternal" },
      { symbol: "$\\text{Ekuitas}$", meaning: "hak residual pemilik atas aset setelah dikurangi liabilitas" }
    ],
    description: "Fondasi sistem pencatatan ganda. Setiap transaksi harus menjaga keseimbangan persamaan ini; jika satu sisi berubah, sisi lain harus berubah dengan jumlah yang sama.",
    example: "Aset Rp 500.000.000 = Liabilitas Rp 300.000.000 + Ekuitas Rp 200.000.000."
  },
  {
    name: "Laba Bersih",
    tag: ["Profitabilitas"],
    formula: "$$\\text{Laba Bersih} = \\text{Pendapatan} - \\text{Beban}$$",
    variables: [
      { symbol: "$\\text{Pendapatan}$", meaning: "total pendapatan yang diakui pada periode berjalan" },
      { symbol: "$\\text{Beban}$", meaning: "total beban yang diakui pada periode yang sama" }
    ],
    description: "Mengukur kinerja keuangan akhir entitas. Laba bersih positif menunjukkan keuntungan, negatif menunjukkan kerugian.",
    example: "Pendapatan Rp 800.000.000 − Beban Rp 650.000.000 = Laba Bersih Rp 150.000.000."
  },
  {
    name: "Laba Bruto",
    tag: ["Profitabilitas"],
    formula: "$$\\text{Laba Bruto} = \\text{Penjualan Bersih} - \\text{HPP}$$",
    variables: [
      { symbol: "$\\text{Penjualan Bersih}$", meaning: "penjualan bruto dikurangi retur, potongan, dan diskon penjualan" },
      { symbol: "$\\text{HPP}$", meaning: "harga pokok penjualan, yaitu biaya langsung barang yang terjual" }
    ],
    description: "Mengukur efisiensi produksi dan penetapan harga sebelum memperhitungkan beban operasi.",
    example: "Penjualan Bersih Rp 800.000.000 − HPP Rp 500.000.000 = Laba Bruto Rp 300.000.000."
  },
  {
    name: "Laba Operasi",
    tag: ["Profitabilitas"],
    formula: "$$\\text{Laba Operasi} = \\text{Laba Bruto} - \\text{Beban Operasi}$$",
    variables: [
      { symbol: "$\\text{Laba Bruto}$", meaning: "selisih penjualan bersih dan HPP" },
      { symbol: "$\\text{Beban Operasi}$", meaning: "beban penjualan, umum, dan administrasi" }
    ],
    description: "Mengukur profitabilitas dari operasi inti entitas, sebelum memperhitungkan biaya pendanaan dan pajak.",
    example: "Laba Bruto Rp 300.000.000 − Beban Operasi Rp 150.000.000 = Laba Operasi Rp 150.000.000."
  },
  {
    name: "Harga Pokok Penjualan (HPP)",
    tag: ["Persediaan"],
    formula: "$$\\text{HPP} = \\text{Persediaan Awal} + \\text{Pembelian Bersih} - \\text{Persediaan Akhir}$$",
    variables: [
      { symbol: "$\\text{Persediaan Awal}$", meaning: "nilai persediaan pada awal periode" },
      { symbol: "$\\text{Pembelian Bersih}$", meaning: "pembelian dikurangi retur pembelian dan diskon pembelian" },
      { symbol: "$\\text{Persediaan Akhir}$", meaning: "nilai persediaan pada akhir periode" }
    ],
    description: "Menghitung biaya langsung barang yang terjual selama periode, digunakan dalam laporan laba rugi.",
    example: "Persediaan Awal Rp 100.000.000 + Pembelian Bersih Rp 500.000.000 − Persediaan Akhir Rp 100.000.000 = HPP Rp 500.000.000."
  },
  {
    name: "Margin Laba Bruto",
    tag: ["Profitabilitas"],
    formula: "$$\\text{Margin Laba Bruto} = \\frac{\\text{Laba Bruto}}{\\text{Penjualan Bersih}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Bruto}$", meaning: "selisih penjualan bersih dan HPP" },
      { symbol: "$\\text{Penjualan Bersih}$", meaning: "penjualan setelah dikurangi retur dan diskon" }
    ],
    description: "Mengukur persentase laba kotor dari setiap rupiah penjualan, menunjukkan efisiensi harga dan biaya produksi.",
    example: "Rp 300.000.000 ÷ Rp 800.000.000 × 100% = 37,5%."
  },
  {
    name: "Margin Laba Bersih",
    tag: ["Profitabilitas"],
    formula: "$$\\text{Margin Laba Bersih} = \\frac{\\text{Laba Bersih}}{\\text{Penjualan Bersih}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba akhir setelah seluruh pendapatan dan beban" },
      { symbol: "$\\text{Penjualan Bersih}$", meaning: "penjualan setelah dikurangi retur dan diskon" }
    ],
    description: "Mengukur persentase laba bersih dari setiap rupiah penjualan setelah memperhitungkan semua beban.",
    example: "Rp 150.000.000 ÷ Rp 800.000.000 × 100% = 18,75%."
  },
  {
    name: "Margin Laba Operasi",
    tag: ["Profitabilitas"],
    formula: "$$\\text{Margin Laba Operasi} = \\frac{\\text{Laba Operasi}}{\\text{Penjualan Bersih}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Operasi}$", meaning: "laba sebelum bunga dan pajak (EBIT)" },
      { symbol: "$\\text{Penjualan Bersih}$", meaning: "penjualan setelah dikurangi retur dan diskon" }
    ],
    description: "Mengukur efisiensi operasional inti tanpa pengaruh struktur pendanaan dan tarif pajak.",
    example: "Rp 150.000.000 ÷ Rp 800.000.000 × 100% = 18,75%."
  },
  {
    name: "Return on Assets (ROA)",
    tag: ["Profitabilitas"],
    formula: "$$\\text{ROA} = \\frac{\\text{Laba Bersih}}{\\text{Total Aset}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba akhir periode" },
      { symbol: "$\\text{Total Aset}$", meaning: "rata-rata total aset selama periode" }
    ],
    description: "Mengukur kemampuan entitas menghasilkan laba dari seluruh aset yang dimilikinya.",
    example: "Laba Bersih Rp 150.000.000 ÷ Total Aset Rp 1.000.000.000 × 100% = 15%."
  },
  {
    name: "Return on Equity (ROE)",
    tag: ["Profitabilitas"],
    formula: "$$\\text{ROE} = \\frac{\\text{Laba Bersih}}{\\text{Total Ekuitas}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba akhir periode" },
      { symbol: "$\\text{Total Ekuitas}$", meaning: "rata-rata total ekuitas pemegang saham" }
    ],
    description: "Mengukur tingkat pengembalian yang dihasilkan dari modal yang diinvestasikan pemilik.",
    example: "Rp 150.000.000 ÷ Rp 500.000.000 × 100% = 30%."
  },
  {
    name: "Return on Investment (ROI)",
    tag: ["Profitabilitas"],
    formula: "$$\\text{ROI} = \\frac{\\text{Laba Bersih}}{\\text{Total Investasi}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Laba Bersih}$", meaning: "keuntungan bersih dari investasi" },
      { symbol: "$\\text{Total Investasi}$", meaning: "jumlah modal yang diinvestasikan" }
    ],
    description: "Menilai efisiensi suatu investasi dengan membandingkan keuntungan yang diperoleh terhadap biaya investasi.",
    example: "Laba Rp 150.000.000 ÷ Investasi Rp 750.000.000 × 100% = 20%."
  },
  {
    name: "Rasio Lancar (Current Ratio)",
    tag: ["Likuiditas"],
    formula: "$$\\text{Rasio Lancar} = \\frac{\\text{Aset Lancar}}{\\text{Liabilitas Lancar}}$$",
    variables: [
      { symbol: "$\\text{Aset Lancar}$", meaning: "aset yang dapat dikonversi menjadi kas dalam 12 bulan" },
      { symbol: "$\\text{Liabilitas Lancar}$", meaning: "kewajiban yang jatuh tempo dalam 12 bulan" }
    ],
    description: "Mengukur kemampuan entitas memenuhi kewajiban jangka pendeknya dengan aset lancar. Nilai di atas 1 umumnya dianggap sehat.",
    example: "Aset Lancar Rp 300.000.000 ÷ Liabilitas Lancar Rp 200.000.000 = 1,5."
  },
  {
    name: "Rasio Cepat (Quick Ratio)",
    tag: ["Likuiditas"],
    formula: "$$\\text{Rasio Cepat} = \\frac{\\text{Aset Lancar} - \\text{Persediaan}}{\\text{Liabilitas Lancar}}$$",
    variables: [
      { symbol: "$\\text{Aset Lancar}$", meaning: "total aset lancar" },
      { symbol: "$\\text{Persediaan}$", meaning: "persediaan yang paling tidak likuid di antara aset lancar" },
      { symbol: "$\\text{Liabilitas Lancar}$", meaning: "total kewajiban jangka pendek" }
    ],
    description: "Mengukur likuiditas tanpa mengandalkan persediaan, karena persediaan membutuhkan waktu untuk dijual menjadi kas.",
    example: "(Rp 300.000.000 − Rp 100.000.000) ÷ Rp 200.000.000 = 1,0."
  },
  {
    name: "Rasio Kas (Cash Ratio)",
    tag: ["Likuiditas"],
    formula: "$$\\text{Rasio Kas} = \\frac{\\text{Kas} + \\text{Setara Kas}}{\\text{Liabilitas Lancar}}$$",
    variables: [
      { symbol: "$\\text{Kas} + \\text{Setara Kas}$", meaning: "kas dan investasi sangat likuid dengan jatuh tempo tiga bulan atau kurang" },
      { symbol: "$\\text{Liabilitas Lancar}$", meaning: "total kewajiban jangka pendek" }
    ],
    description: "Mengukur kemampuan entitas membayar kewajiban jangka pendek hanya dengan kas dan setara kas yang tersedia.",
    example: "Kas Rp 80.000.000 ÷ Liabilitas Lancar Rp 200.000.000 = 0,4."
  },
  {
    name: "Modal Kerja (Working Capital)",
    tag: ["Likuiditas"],
    formula: "$$\\text{Modal Kerja} = \\text{Aset Lancar} - \\text{Liabilitas Lancar}$$",
    variables: [
      { symbol: "$\\text{Aset Lancar}$", meaning: "total aset jangka pendek" },
      { symbol: "$\\text{Liabilitas Lancar}$", meaning: "total liabilitas jangka pendek" }
    ],
    description: "Mengukur likuiditas operasional jangka pendek. Nilai positif menunjukkan kemampuan membiayai operasi sehari-hari.",
    example: "Rp 300.000.000 − Rp 200.000.000 = Rp 100.000.000."
  },
  {
    name: "Debt-to-Asset Ratio (DAR)",
    tag: ["Solvabilitas"],
    formula: "$$\\text{DAR} = \\frac{\\text{Total Liabilitas}}{\\text{Total Aset}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Total Liabilitas}$", meaning: "seluruh kewajiban, baik jangka pendek maupun panjang" },
      { symbol: "$\\text{Total Aset}$", meaning: "seluruh aset entitas" }
    ],
    description: "Mengukur proporsi aset yang dibiayai oleh utang. Semakin tinggi rasio, semakin besar risiko keuangan entitas.",
    example: "Rp 500.000.000 ÷ Rp 1.000.000.000 × 100% = 50%."
  },
  {
    name: "Debt-to-Equity Ratio (DER)",
    tag: ["Solvabilitas"],
    formula: "$$\\text{DER} = \\frac{\\text{Total Liabilitas}}{\\text{Total Ekuitas}}$$",
    variables: [
      { symbol: "$\\text{Total Liabilitas}$", meaning: "seluruh kewajiban entitas" },
      { symbol: "$\\text{Total Ekuitas}$", meaning: "total ekuitas pemegang saham" }
    ],
    description: "Membandingkan total utang dengan ekuitas, menunjukkan seberapa besar entitas dibiayai oleh kreditor dibanding pemilik.",
    example: "Rp 500.000.000 ÷ Rp 500.000.000 = 1,0 (utang dan ekuitas berimbang)."
  },
  {
    name: "Equity Ratio",
    tag: ["Solvabilitas"],
    formula: "$$\\text{Equity Ratio} = \\frac{\\text{Total Ekuitas}}{\\text{Total Aset}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Total Ekuitas}$", meaning: "total ekuitas pemegang saham" },
      { symbol: "$\\text{Total Aset}$", meaning: "total aset entitas" }
    ],
    description: "Mengukur proporsi aset yang dibiayai oleh ekuitas sendiri, mencerminkan kemandirian finansial entitas.",
    example: "Rp 500.000.000 ÷ Rp 1.000.000.000 × 100% = 50%."
  },
  {
    name: "Times Interest Earned (TIE)",
    tag: ["Solvabilitas"],
    formula: "$$\\text{TIE} = \\frac{\\text{EBIT}}{\\text{Beban Bunga}}$$",
    variables: [
      { symbol: "$\\text{EBIT}$", meaning: "laba sebelum bunga dan pajak" },
      { symbol: "$\\text{Beban Bunga}$", meaning: "total beban bunga periode berjalan" }
    ],
    description: "Mengukur kemampuan entitas menutup beban bunga dengan laba operasinya. Nilai di bawah 1 mengindikasikan risiko gagal bayar bunga.",
    example: "EBIT Rp 200.000.000 ÷ Beban Bunga Rp 50.000.000 = 4,0."
  },
  {
    name: "Perputaran Persediaan (Inventory Turnover)",
    tag: ["Aktivitas"],
    formula: "$$\\text{Perputaran Persediaan} = \\frac{\\text{HPP}}{\\text{Rata-rata Persediaan}}$$",
    variables: [
      { symbol: "$\\text{HPP}$", meaning: "harga pokok penjualan periode berjalan" },
      { symbol: "$\\text{Rata-rata Persediaan}$", meaning: "(persediaan awal + persediaan akhir) ÷ 2" }
    ],
    description: "Mengukur seberapa cepat persediaan terjual dan diganti selama periode. Semakin tinggi, semakin efisien manajemen persediaan.",
    example: "HPP Rp 500.000.000 ÷ Rata-rata Persediaan Rp 100.000.000 = 5 kali per tahun."
  },
  {
    name: "Days Inventory Outstanding (DIO)",
    tag: ["Aktivitas"],
    formula: "$$\\text{DIO} = \\frac{365}{\\text{Perputaran Persediaan}}$$",
    variables: [
      { symbol: "$365$", meaning: "jumlah hari dalam satu tahun (dapat diganti 360 untuk konvensi tertentu)" },
      { symbol: "$\\text{Perputaran Persediaan}$", meaning: "rasio perputaran persediaan" }
    ],
    description: "Mengukur rata-rata jumlah hari yang dibutuhkan persediaan untuk terjual.",
    example: "365 ÷ 5 = 73 hari."
  },
  {
    name: "Perputaran Piutang (Receivables Turnover)",
    tag: ["Aktivitas"],
    formula: "$$\\text{Perputaran Piutang} = \\frac{\\text{Penjualan Kredit}}{\\text{Rata-rata Piutang}}$$",
    variables: [
      { symbol: "$\\text{Penjualan Kredit}$", meaning: "penjualan yang dilakukan secara kredit" },
      { symbol: "$\\text{Rata-rata Piutang}$", meaning: "(piutang awal + piutang akhir) ÷ 2" }
    ],
    description: "Mengukur seberapa cepat entitas menagih piutangnya. Semakin tinggi, semakin cepat kas masuk dari pelanggan.",
    example: "Penjualan Kredit Rp 600.000.000 ÷ Rata-rata Piutang Rp 100.000.000 = 6 kali per tahun."
  },
  {
    name: "Days Sales Outstanding (DSO)",
    tag: ["Aktivitas"],
    formula: "$$\\text{DSO} = \\frac{365}{\\text{Perputaran Piutang}}$$",
    variables: [
      { symbol: "$365$", meaning: "jumlah hari dalam satu tahun" },
      { symbol: "$\\text{Perputaran Piutang}$", meaning: "rasio perputaran piutang" }
    ],
    description: "Mengukur rata-rata jumlah hari yang dibutuhkan untuk menagih piutang usaha.",
    example: "365 ÷ 6 ≈ 60,83 hari."
  },
  {
    name: "Perputaran Utang (Payables Turnover)",
    tag: ["Aktivitas"],
    formula: "$$\\text{Perputaran Utang} = \\frac{\\text{Pembelian Kredit}}{\\text{Rata-rata Utang Usaha}}$$",
    variables: [
      { symbol: "$\\text{Pembelian Kredit}$", meaning: "pembelian yang dilakukan secara kredit" },
      { symbol: "$\\text{Rata-rata Utang Usaha}$", meaning: "(utang awal + utang akhir) ÷ 2" }
    ],
    description: "Mengukur seberapa cepat entitas membayar utang usahanya kepada pemasok.",
    example: "Pembelian Kredit Rp 400.000.000 ÷ Rata-rata Utang Rp 80.000.000 = 5 kali per tahun."
  },
  {
    name: "Days Payable Outstanding (DPO)",
    tag: ["Aktivitas"],
    formula: "$$\\text{DPO} = \\frac{365}{\\text{Perputaran Utang}}$$",
    variables: [
      { symbol: "$365$", meaning: "jumlah hari dalam satu tahun" },
      { symbol: "$\\text{Perputaran Utang}$", meaning: "rasio perputaran utang usaha" }
    ],
    description: "Mengukur rata-rata jumlah hari yang dibutuhkan entitas untuk membayar pemasoknya.",
    example: "365 ÷ 5 = 73 hari."
  },
  {
    name: "Siklus Konversi Kas (Cash Conversion Cycle)",
    tag: ["Aktivitas"],
    formula: "$$\\text{CCC} = \\text{DIO} + \\text{DSO} - \\text{DPO}$$",
    variables: [
      { symbol: "$\\text{DIO}$", meaning: "days inventory outstanding, lama persediaan tersimpan" },
      { symbol: "$\\text{DSO}$", meaning: "days sales outstanding, lama piutang tertagih" },
      { symbol: "$\\text{DPO}$", meaning: "days payable outstanding, lama utang dibayar" }
    ],
    description: "Mengukur jumlah hari antara pengeluaran kas untuk persediaan dan penerimaan kas dari penjualan. Semakin pendek, semakin baik likuiditas.",
    example: "73 + 60,83 − 73 = 60,83 hari."
  },
  {
    name: "Perputaran Total Aset (Total Asset Turnover)",
    tag: ["Aktivitas"],
    formula: "$$\\text{TATO} = \\frac{\\text{Penjualan Bersih}}{\\text{Total Aset}}$$",
    variables: [
      { symbol: "$\\text{Penjualan Bersih}$", meaning: "penjualan setelah retur dan diskon" },
      { symbol: "$\\text{Total Aset}$", meaning: "rata-rata total aset" }
    ],
    description: "Mengukur efisiensi penggunaan seluruh aset untuk menghasilkan penjualan.",
    example: "Rp 800.000.000 ÷ Rp 1.000.000.000 = 0,8 kali per tahun."
  },
  {
    name: "Perputaran Aset Tetap (Fixed Asset Turnover)",
    tag: ["Aktivitas"],
    formula: "$$\\text{FATO} = \\frac{\\text{Penjualan Bersih}}{\\text{Aset Tetap Neto}}$$",
    variables: [
      { symbol: "$\\text{Penjualan Bersih}$", meaning: "penjualan setelah retur dan diskon" },
      { symbol: "$\\text{Aset Tetap Neto}$", meaning: "aset tetap setelah dikurangi akumulasi penyusutan" }
    ],
    description: "Mengukur seberapa efektif entitas menggunakan aset tetapnya untuk menghasilkan penjualan.",
    example: "Rp 800.000.000 ÷ Rp 400.000.000 = 2 kali per tahun."
  },
  {
    name: "Earnings per Share (EPS)",
    tag: ["Pasar & Saham"],
    formula: "$$\\text{EPS} = \\frac{\\text{Laba Bersih} - \\text{Dividen Preferen}}{\\text{Jumlah Saham Beredar}}$$",
    variables: [
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba bersih periode berjalan" },
      { symbol: "$\\text{Dividen Preferen}$", meaning: "dividen yang menjadi hak pemegang saham preferen" },
      { symbol: "$\\text{Jumlah Saham Beredar}$", meaning: "rata-rata tertimbang saham biasa beredar" }
    ],
    description: "Mengukur laba yang tersedia untuk setiap lembar saham biasa. Indikator utama profitabilitas bagi investor.",
    example: "(Rp 150.000.000 − Rp 0) ÷ 1.000.000 saham = Rp 150 per saham."
  },
  {
    name: "Price-to-Earnings Ratio (PER)",
    tag: ["Pasar & Saham"],
    formula: "$$\\text{PER} = \\frac{\\text{Harga Saham}}{\\text{EPS}}$$",
    variables: [
      { symbol: "$\\text{Harga Saham}$", meaning: "harga pasar per lembar saham" },
      { symbol: "$\\text{EPS}$", meaning: "laba per saham" }
    ],
    description: "Menunjukkan berapa kali investor bersedia membayar untuk setiap rupiah laba entitas. PER tinggi dapat mencerminkan ekspektasi pertumbuhan.",
    example: "Harga Rp 1.500 ÷ EPS Rp 150 = 10 kali."
  },
  {
    name: "Dividends per Share (DPS)",
    tag: ["Pasar & Saham"],
    formula: "$$\\text{DPS} = \\frac{\\text{Total Dividen}}{\\text{Jumlah Saham Beredar}}$$",
    variables: [
      { symbol: "$\\text{Total Dividen}$", meaning: "total dividen tunai yang dibagikan" },
      { symbol: "$\\text{Jumlah Saham Beredar}$", meaning: "jumlah saham yang berhak atas dividen" }
    ],
    description: "Mengukur jumlah dividen yang dibagikan kepada pemegang saham untuk setiap lembar saham.",
    example: "Total Dividen Rp 50.000.000 ÷ 1.000.000 saham = Rp 50 per saham."
  },
  {
    name: "Dividend Yield",
    tag: ["Pasar & Saham"],
    formula: "$$\\text{Dividend Yield} = \\frac{\\text{DPS}}{\\text{Harga Saham}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{DPS}$", meaning: "dividen per saham tahunan" },
      { symbol: "$\\text{Harga Saham}$", meaning: "harga pasar per lembar saham" }
    ],
    description: "Mengukur tingkat pengembalian dividen relatif terhadap harga saham, berguna bagi investor yang berorientasi pendapatan.",
    example: "DPS Rp 50 ÷ Harga Rp 1.500 × 100% = 3,33%."
  },
  {
    name: "Dividend Payout Ratio (DPR)",
    tag: ["Pasar & Saham"],
    formula: "$$\\text{DPR} = \\frac{\\text{DPS}}{\\text{EPS}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{DPS}$", meaning: "dividen per saham" },
      { symbol: "$\\text{EPS}$", meaning: "laba per saham" }
    ],
    description: "Mengukur proporsi laba bersih yang dibagikan sebagai dividen. Sisanya ditahan untuk pertumbuhan.",
    example: "DPS Rp 50 ÷ EPS Rp 150 × 100% = 33,33%."
  },
  {
    name: "Book Value per Share (BVPS)",
    tag: ["Pasar & Saham"],
    formula: "$$\\text{BVPS} = \\frac{\\text{Total Ekuitas} - \\text{Dividen Preferen}}{\\text{Jumlah Saham Beredar}}$$",
    variables: [
      { symbol: "$\\text{Total Ekuitas}$", meaning: "total ekuitas pemegang saham" },
      { symbol: "$\\text{Dividen Preferen}$", meaning: "nilai ekuitas yang menjadi hak saham preferen" },
      { symbol: "$\\text{Jumlah Saham Beredar}$", meaning: "jumlah saham biasa yang beredar" }
    ],
    description: "Mengukur nilai buku bersih per lembar saham biasa, menunjukkan nilai aset bersih yang menjadi hak setiap saham.",
    example: "(Rp 500.000.000 − Rp 0) ÷ 1.000.000 saham = Rp 500 per saham."
  },
  {
    name: "Penyusutan Garis Lurus (Straight-Line)",
    tag: ["Penyusutan"],
    formula: "$$\\text{Penyusutan} = \\frac{\\text{Harga Perolehan} - \\text{Nilai Residu}}{\\text{Umur Ekonomis}}$$",
    variables: [
      { symbol: "$\\text{Harga Perolehan}$", meaning: "biaya perolehan aset tetap" },
      { symbol: "$\\text{Nilai Residu}$", meaning: "perkiraan nilai sisa di akhir umur ekonomis" },
      { symbol: "$\\text{Umur Ekonomis}$", meaning: "perkiraan jumlah tahun aset dapat digunakan" }
    ],
    description: "Metode penyusutan paling umum, membebankan beban penyusutan dengan jumlah yang sama setiap tahun selama umur aset.",
    example: "(Rp 100.000.000 − Rp 10.000.000) ÷ 5 tahun = Rp 18.000.000 per tahun."
  },
  {
    name: "Penyusutan Saldo Menurun (Declining Balance)",
    tag: ["Penyusutan"],
    formula: "$$\\text{Penyusutan} = \\text{Nilai Buku} \\times \\text{Tingkat Penyusutan}$$",
    variables: [
      { symbol: "$\\text{Nilai Buku}$", meaning: "nilai buku aset pada awal tahun (harga perolehan − akumulasi penyusutan)" },
      { symbol: "$\\text{Tingkat Penyusutan}$", meaning: "persentase penyusutan per tahun, sering kali kelipatan dari tarif garis lurus" }
    ],
    description: "Metode penyusutan dipercepat yang membebankan beban lebih besar pada tahun-tahun awal dan menurun seiring waktu.",
    example: "Nilai Buku Rp 100.000.000 × 20% = Rp 20.000.000 pada tahun pertama."
  },
  {
    name: "Penyusutan Unit Produksi (Units of Production)",
    tag: ["Penyusutan"],
    formula: "$$\\text{Penyusutan} = \\frac{\\text{Harga Perolehan} - \\text{Nilai Residu}}{\\text{Total Kapasitas Produksi}} \\times \\text{Produksi Aktual}$$",
    variables: [
      { symbol: "$\\text{Harga Perolehan}$", meaning: "biaya perolehan aset" },
      { symbol: "$\\text{Nilai Residu}$", meaning: "perkiraan nilai sisa" },
      { symbol: "$\\text{Total Kapasitas Produksi}$", meaning: "perkiraan total unit yang dapat dihasilkan aset" },
      { symbol: "$\\text{Produksi Aktual}$", meaning: "jumlah unit yang diproduksi pada periode berjalan" }
    ],
    description: "Metode penyusutan berbasis penggunaan, cocok untuk aset yang penggunaannya bervariasi antar periode.",
    example: "(Rp 100.000.000 − Rp 10.000.000) ÷ 1.000.000 unit × 200.000 unit = Rp 18.000.000."
  },
  {
    name: "Nilai Buku Aset (Book Value)",
    tag: ["Penyusutan"],
    formula: "$$\\text{Nilai Buku} = \\text{Harga Perolehan} - \\text{Akumulasi Penyusutan}$$",
    variables: [
      { symbol: "$\\text{Harga Perolehan}$", meaning: "biaya perolehan aset tetap" },
      { symbol: "$\\text{Akumulasi Penyusutan}$", meaning: "total penyusutan yang telah dibebankan sejak perolehan" }
    ],
    description: "Menghitung nilai tercatat aset dalam neraca setelah dikurangi akumulasi penyusutan.",
    example: "Rp 100.000.000 − Rp 36.000.000 = Rp 64.000.000."
  },
  {
    name: "Laba Ditahan Akhir (Ending Retained Earnings)",
    tag: ["Laba Ditahan"],
    formula: "$$\\text{Laba Ditahan Akhir} = \\text{Laba Ditahan Awal} + \\text{Laba Bersih} - \\text{Dividen}$$",
    variables: [
      { symbol: "$\\text{Laba Ditahan Awal}$", meaning: "saldo laba ditahan pada awal periode" },
      { symbol: "$\\text{Laba Bersih}$", meaning: "laba bersih periode berjalan" },
      { symbol: "$\\text{Dividen}$", meaning: "total dividen yang dibagikan" }
    ],
    description: "Menghitung perubahan laba ditahan, yaitu bagian ekuitas yang berasal dari akumulasi laba yang tidak dibagikan.",
    example: "Rp 200.000.000 + Rp 150.000.000 − Rp 50.000.000 = Rp 300.000.000."
  },
  {
    name: "Bunga Sederhana (Simple Interest)",
    tag: ["Nilai Waktu Uang"],
    formula: "$$I = P \\times r \\times t$$",
    variables: [
      { symbol: "$I$", meaning: "jumlah bunga" },
      { symbol: "$P$", meaning: "pokok pinjaman atau investasi" },
      { symbol: "$r$", meaning: "suku bunga tahunan (dalam bentuk desimal)" },
      { symbol: "$t$", meaning: "jangka waktu dalam tahun" }
    ],
    description: "Menghitung bunga yang dihitung hanya atas pokok, tanpa bunga berbunga.",
    example: "P Rp 10.000.000 × r 5% × t 3 tahun = Rp 1.500.000."
  },
  {
    name: "Bunga Majemuk (Compound Interest)",
    tag: ["Nilai Waktu Uang"],
    formula: "$$A = P(1 + r)^n$$",
    variables: [
      { symbol: "$A$", meaning: "nilai akhir (pokok + bunga)" },
      { symbol: "$P$", meaning: "pokok awal" },
      { symbol: "$r$", meaning: "suku bunga per periode (desimal)" },
      { symbol: "$n$", meaning: "jumlah periode pemajemukan" }
    ],
    description: "Menghitung nilai akhir investasi ketika bunga juga menghasilkan bunga pada periode berikutnya.",
    example: "P Rp 10.000.000 × (1 + 5%)³ = Rp 11.576.250."
  },
  {
    name: "Nilai Sekarang (Present Value)",
    tag: ["Nilai Waktu Uang"],
    formula: "$$PV = \\frac{FV}{(1 + r)^n}$$",
    variables: [
      { symbol: "$PV$", meaning: "nilai sekarang" },
      { symbol: "$FV$", meaning: "nilai masa depan" },
      { symbol: "$r$", meaning: "tingkat diskonto per periode" },
      { symbol: "$n$", meaning: "jumlah periode" }
    ],
    description: "Menghitung nilai sekarang dari sejumlah uang yang akan diterima di masa depan, dengan memperhitungkan tingkat diskonto.",
    example: "FV Rp 11.576.250 ÷ (1 + 5%)³ = Rp 10.000.000."
  },
  {
    name: "Nilai Masa Depan (Future Value)",
    tag: ["Nilai Waktu Uang"],
    formula: "$$FV = PV(1 + r)^n$$",
    variables: [
      { symbol: "$FV$", meaning: "nilai masa depan" },
      { symbol: "$PV$", meaning: "nilai sekarang" },
      { symbol: "$r$", meaning: "tingkat bunga per periode" },
      { symbol: "$n$", meaning: "jumlah periode" }
    ],
    description: "Menghitung nilai di masa depan dari sejumlah uang yang diinvestasikan hari ini pada tingkat bunga tertentu.",
    example: "PV Rp 10.000.000 × (1 + 5%)³ = Rp 11.576.250."
  },
  {
    name: "Net Present Value (NPV)",
    tag: ["Penganggaran Modal"],
    formula: "$$\\text{NPV} = \\sum_{t=1}^{n} \\frac{CF_t}{(1+r)^t} - I_0$$",
    variables: [
      { symbol: "$CF_t$", meaning: "arus kas pada periode ke-$t$" },
      { symbol: "$r$", meaning: "tingkat diskonto (biaya modal)" },
      { symbol: "$n$", meaning: "jumlah periode proyek" },
      { symbol: "$I_0$", meaning: "investasi awal" }
    ],
    description: "Menghitung selisih antara nilai sekarang arus kas masuk dan investasi awal. NPV positif berarti proyek layak dijalankan.",
    example: "Arus kas Rp 200.000.000/tahun selama 5 tahun, diskonto 10%, investasi awal Rp 700.000.000 → NPV ≈ Rp 58.160.000."
  },
  {
    name: "Payback Period",
    tag: ["Penganggaran Modal"],
    formula: "$$\\text{Payback Period} = \\frac{\\text{Investasi Awal}}{\\text{Arus Kas Tahunan}}$$",
    variables: [
      { symbol: "$\\text{Investasi Awal}$", meaning: "jumlah modal yang diinvestasikan di awal" },
      { symbol: "$\\text{Arus Kas Tahunan}$", meaning: "arus kas bersih tahunan yang diharapkan (jika seragam)" }
    ],
    description: "Menghitung waktu yang dibutuhkan untuk menutup investasi awal dari arus kas yang dihasilkan. Semakin pendek, semakin baik.",
    example: "Investasi Rp 700.000.000 ÷ Arus Kas Rp 200.000.000 per tahun = 3,5 tahun."
  },
  {
    name: "Weighted Average Cost of Capital (WACC)",
    tag: ["Penganggaran Modal"],
    formula: "$$\\text{WACC} = \\left(\\frac{E}{V} \\times R_e\\right) + \\left(\\frac{D}{V} \\times R_d \\times (1 - T)\\right)$$",
    variables: [
      { symbol: "$E$", meaning: "nilai pasar ekuitas" },
      { symbol: "$D$", meaning: "nilai pasar utang" },
      { symbol: "$V$", meaning: "total nilai ($E + D$)" },
      { symbol: "$R_e$", meaning: "biaya ekuitas" },
      { symbol: "$R_d$", meaning: "biaya utang sebelum pajak" },
      { symbol: "$T$", meaning: "tarif pajak korporasi" }
    ],
    description: "Menghitung biaya modal rata-rata tertimbang, yaitu tingkat pengembalian minimum yang harus dihasilkan entitas untuk memuaskan seluruh penyedia modal.",
    example: "E=V=50%, Re=15%, D=V=50%, Rd=10%, T=25% → 50%×15% + 50%×10%×75% = 7,5% + 3,75% = 11,25%."
  },
  {
    name: "Break-Even Point (Unit)",
    tag: ["Analisis CVP"],
    formula: "$$\\text{BEP (unit)} = \\frac{\\text{Biaya Tetap}}{\\text{Harga Jual per Unit} - \\text{Biaya Variabel per Unit}}$$",
    variables: [
      { symbol: "$\\text{Biaya Tetap}$", meaning: "total biaya yang tidak berubah dengan volume produksi" },
      { symbol: "$\\text{Harga Jual per Unit}$", meaning: "harga jual satu unit produk" },
      { symbol: "$\\text{Biaya Variabel per Unit}$", meaning: "biaya variabel untuk satu unit produk" }
    ],
    description: "Menghitung jumlah unit yang harus dijual agar total pendapatan sama dengan total biaya (laba nol).",
    example: "Biaya Tetap Rp 200.000.000 ÷ (Rp 100.000 − Rp 60.000) = 5.000 unit."
  },
  {
    name: "Break-Even Point (Rupiah)",
    tag: ["Analisis CVP"],
    formula: "$$\\text{BEP (Rp)} = \\frac{\\text{Biaya Tetap}}{1 - \\frac{\\text{Biaya Variabel}}{\\text{Penjualan}}}$$",
    variables: [
      { symbol: "$\\text{Biaya Tetap}$", meaning: "total biaya tetap" },
      { symbol: "$\\text{Biaya Variabel}$", meaning: "total biaya variabel" },
      { symbol: "$\\text{Penjualan}$", meaning: "total penjualan" }
    ],
    description: "Menghitung nilai penjualan (dalam rupiah) yang diperlukan agar tercapai titik impas.",
    example: "Biaya Tetap Rp 200.000.000 ÷ (1 − 0,6) = Rp 500.000.000."
  },
  {
    name: "Margin Kontribusi (Contribution Margin)",
    tag: ["Analisis CVP"],
    formula: "$$\\text{Margin Kontribusi} = \\text{Penjualan} - \\text{Biaya Variabel}$$",
    variables: [
      { symbol: "$\\text{Penjualan}$", meaning: "total pendapatan penjualan" },
      { symbol: "$\\text{Biaya Variabel}$", meaning: "total biaya variabel" }
    ],
    description: "Mengukur jumlah yang tersedia untuk menutup biaya tetap dan menghasilkan laba. Semakin tinggi, semakin besar potensi laba.",
    example: "Penjualan Rp 800.000.000 − Biaya Variabel Rp 480.000.000 = Rp 320.000.000."
  },
  {
    name: "Margin of Safety",
    tag: ["Analisis CVP"],
    formula: "$$\\text{Margin of Safety} = \\frac{\\text{Penjualan Aktual} - \\text{Penjualan BEP}}{\\text{Penjualan Aktual}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Penjualan Aktual}$", meaning: "penjualan yang benar-benar terjadi" },
      { symbol: "$\\text{Penjualan BEP}$", meaning: "penjualan pada titik impas" }
    ],
    description: "Mengukur seberapa besar penjualan dapat turun sebelum entitas mengalami kerugian. Semakin tinggi, semakin aman posisi entitas.",
    example: "(Rp 800.000.000 − Rp 500.000.000) ÷ Rp 800.000.000 × 100% = 37,5%."
  }
];
