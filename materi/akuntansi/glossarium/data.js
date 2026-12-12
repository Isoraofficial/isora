const data = [
  {
    name: "Akuntansi",
    definition: "Sistem informasi yang mengidentifikasi, mencatat, mengklasifikasi, meringkas, dan melaporkan transaksi keuangan suatu entitas untuk menghasilkan laporan keuangan yang berguna bagi pengambilan keputusan.",
    description: "Akuntansi bukan sekadar pembukuan. Ia mencakup proses komunikasi informasi ekonomi kepada pemangku kepentingan seperti investor, kreditor, dan manajemen. Dua cabang utamanya adalah akuntansi keuangan (untuk pihak eksternal) dan akuntansi manajemen (untuk pihak internal)."
  },
  {
    name: "Aset",
    definition: "Sumber daya ekonomi yang dikendalikan oleh entitas sebagai akibat dari peristiwa masa lalu dan memiliki potensi menghasilkan manfaat ekonomi di masa depan.",
    description: "Aset dapat berwujud (kas, persediaan, bangunan) atau tidak berwujud (paten, goodwill). Kriteria utama aset adalah adanya kontrol dan potensi manfaat ekonomi, bukan sekadar kepemilikan legal. Aset diklasifikasikan menjadi aset lancar dan aset tidak lancar.[reference:0]"
  },
  {
    name: "Liabilitas",
    definition: "Kewajiban kini entitas untuk menyerahkan sumber daya ekonomi sebagai akibat dari peristiwa masa lalu.",
    description: "Liabilitas mencerminkan utang atau komitmen entitas kepada pihak lain, yang penyelesaiannya akan mengakibatkan arus keluar sumber daya ekonomi. Contohnya meliputi utang usaha, utang bank, dan kewajiban pajak.[reference:1]"
  },
  {
    name: "Ekuitas",
    definition: "Hak residual atas aset entitas setelah dikurangi seluruh liabilitasnya.",
    description: "Ekuitas mencerminkan kekayaan bersih pemilik atau pemegang saham. Dalam persamaan akuntansi dasar, Ekuitas = Aset − Liabilitas. Untuk perusahaan, ekuitas sering disebut sebagai modal pemilik atau ekuitas pemegang saham.[reference:2]"
  },
  {
    name: "Pendapatan",
    definition: "Kenaikan aset atau penurunan liabilitas yang mengakibatkan kenaikan ekuitas, selain yang berasal dari kontribusi pemilik.",
    description: "Pendapatan mencerminkan hasil dari kegiatan operasi utama entitas, seperti penjualan barang atau jasa. Dalam akuntansi akrual, pendapatan diakui ketika telah dihasilkan (earned), bukan saat kas diterima.[reference:3]"
  },
  {
    name: "Beban",
    definition: "Penurunan aset atau kenaikan liabilitas yang mengakibatkan penurunan ekuitas, selain yang berasal dari distribusi kepada pemilik.",
    description: "Beban mencerminkan penggunaan sumber daya dalam upaya menghasilkan pendapatan, seperti biaya gaji, sewa, dan penyusutan. Pengakuan beban mengikuti prinsip pengaitan (matching principle) dengan pendapatan yang dihasilkan.[reference:4]"
  },
  {
    name: "Laporan Laba Rugi",
    definition: "Laporan keuangan yang menyajikan pendapatan, beban, dan laba atau rugi bersih suatu entitas selama periode tertentu.",
    description: "Laporan laba rugi menunjukkan kinerja keuangan entitas. Laba bersih dihitung dengan mengurangkan total beban dari total pendapatan. Laporan ini menjadi dasar untuk menilai profitabilitas dan efisiensi operasi.[reference:5]"
  },
  {
    name: "Neraca (Laporan Posisi Keuangan)",
    definition: "Laporan keuangan yang menyajikan posisi aset, liabilitas, dan ekuitas suatu entitas pada tanggal tertentu.",
    description: "Neraca adalah 'potret' kondisi keuangan pada satu titik waktu. Ia mengikuti persamaan akuntansi dasar: Aset = Liabilitas + Ekuitas. Neraca membantu menilai likuiditas, solvabilitas, dan struktur modal entitas.[reference:7]"
  },
  {
    name: "Laporan Arus Kas",
    definition: "Laporan keuangan yang menyajikan arus kas masuk dan keluar entitas selama periode tertentu, diklasifikasikan ke dalam aktivitas operasi, investasi, dan pendanaan.",
    description: "Laporan arus kas melengkapi laba rugi dan neraca dengan menunjukkan bagaimana kas dihasilkan dan digunakan. Laba bersih dari laba rugi merupakan titik awal penyesuaian dalam laporan arus kas metode tidak langsung.[reference:8]"
  },
  {
    name: "Sistem Pencatatan Ganda (Double-Entry)",
    definition: "Sistem pembukuan di mana setiap transaksi dicatat pada minimal dua akun, dengan total sisi debit sama dengan total sisi kredit.",
    description: "Sistem ini menjaga keseimbangan persamaan akuntansi. Setiap transaksi memengaruhi setidaknya dua posisi—satu didebit dan satu dikredit—sehingga sumber daya dan penggunaannya dapat dilacak secara sistematis.[reference:9][reference:10]"
  },
  {
    name: "Debit",
    definition: "Sisi kiri suatu akun dalam sistem pencatatan ganda; dalam akun aset dan beban, debit mencatat kenaikan, sedangkan dalam akun liabilitas, ekuitas, dan pendapatan, debit mencatat penurunan.",
    description: "Debit bukan berarti 'bertambah' atau 'berkurang' secara universal; maknanya bergantung pada jenis akun. Aturan debit-kredit merupakan konvensi fundamental yang memungkinkan pencatatan transaksi secara konsisten.[reference:11]"
  },
  {
    name: "Kredit",
    definition: "Sisi kanan suatu akun dalam sistem pencatatan ganda; dalam akun liabilitas, ekuitas, dan pendapatan, kredit mencatat kenaikan, sedangkan dalam akun aset dan beban, kredit mencatat penurunan.",
    description: "Kredit adalah pasangan dari debit. Setiap transaksi harus memiliki total debit yang sama dengan total kredit agar persamaan akuntansi tetap seimbang.[reference:12]"
  },
  {
    name: "Jurnal",
    definition: "Catatan kronologis pertama suatu transaksi keuangan, yang mencatat akun yang didebit dan dikredit beserta jumlahnya.",
    description: "Jurnal adalah 'buku harian' akuntansi. Sebelum diposting ke buku besar, setiap transaksi harus dicatat dalam jurnal untuk menjaga jejak audit dan urutan waktu.[reference:13]"
  },
  {
    name: "Buku Besar (Ledger)",
    definition: "Kumpulan akun-akun yang saling berhubungan dan merupakan kesatuan tersendiri dalam suatu entitas.",
    description: "Buku besar mengelompokkan transaksi berdasarkan akun, sehingga saldo setiap akun dapat diketahui. Buku besar umum berisi semua akun, sedangkan buku besar pembantu (subsidiary ledger) memberikan rincian untuk akun tertentu seperti piutang dan utang.[reference:14]"
  },
  {
    name: "Bagan Akun (Chart of Accounts)",
    definition: "Daftar akun yang ada dalam suatu entitas, lengkap dengan nama dan nomor kodenya, yang disusun secara sistematis.",
    description: "Bagan akun menjadi pedoman untuk mengklasifikasikan transaksi ke dalam akun yang tepat. Struktur kode biasanya mencerminkan klasifikasi akun (aset, liabilitas, ekuitas, pendapatan, beban).[reference:15]"
  },
  {
    name: "Neraca Saldo (Trial Balance)",
    definition: "Daftar saldo seluruh akun buku besar pada suatu tanggal tertentu, yang disusun untuk memastikan total debit sama dengan total kredit.",
    description: "Neraca saldo bukan laporan keuangan formal, melainkan alat verifikasi internal. Jika total debit dan kredit tidak sama, terdapat kesalahan pencatatan yang harus ditemukan dan dikoreksi."
  },
  {
    name: "Dasar Akrual (Accrual Basis)",
    definition: "Dasar akuntansi di mana pendapatan dan beban diakui pada periode terjadinya transaksi ekonomi, tanpa memandang kapan kas diterima atau dibayarkan.",
    description: "Dasar akrual memberikan gambaran kinerja yang lebih akurat daripada dasar kas, karena mengaitkan pendapatan dengan beban pada periode yang sama. Standar akuntansi keuangan umumnya mewajibkan penggunaan dasar akrual.[reference:17][reference:18]"
  },
  {
    name: "Dasar Kas (Cash Basis)",
    definition: "Dasar akuntansi di mana pendapatan dan beban diakui hanya ketika kas benar-benar diterima atau dibayarkan.",
    description: "Dasar kas lebih sederhana tetapi kurang mencerminkan kinerja ekonomi yang sebenarnya, karena transaksi yang belum melibatkan kas tidak dicatat. Dasar ini sering digunakan oleh entitas kecil atau untuk tujuan perpajakan tertentu.[reference:19]"
  },
  {
    name: "Piutang Usaha (Accounts Receivable)",
    definition: "Jumlah yang masih harus diterima entitas dari pelanggan atas barang atau jasa yang telah diserahkan.",
    description: "Piutang usaha timbul dari penjualan kredit. Dalam neraca, piutang usaha diklasifikasikan sebagai aset lancar jika diharapkan tertagih dalam waktu kurang dari satu tahun.[reference:20]"
  },
  {
    name: "Utang Usaha (Accounts Payable)",
    definition: "Jumlah yang masih harus dibayar entitas kepada pemasok atau vendor atas barang atau jasa yang telah diterima.",
    description: "Utang usaha merupakan liabilitas jangka pendek yang timbul dari pembelian kredit. Manajemen utang usaha yang efektif penting untuk menjaga likuiditas dan hubungan baik dengan pemasok.[reference:21]"
  },
  {
    name: "Beban Akrual (Accrued Expenses)",
    definition: "Beban yang telah terjadi selama periode akuntansi tetapi pembayarannya baru jatuh tempo pada periode berikutnya.",
    description: "Contoh beban akrual meliputi gaji yang masih harus dibayar dan bunga utang yang belum dibayarkan. Beban ini diakui pada periode terjadinya untuk memenuhi prinsip pengaitan, meskipun kas belum keluar.[reference:22]"
  },
  {
    name: "Pendapatan Akrual (Accrued Revenue)",
    definition: "Pendapatan yang telah dihasilkan pada akhir periode pelaporan tetapi entitas belum menerbitkan faktur atau menagihnya.",
    description: "Pendapatan akrual diakui untuk mencerminkan hak entitas yang sudah timbul, meskipun kas belum diterima. Contohnya adalah jasa yang telah diselesaikan tetapi belum ditagihkan kepada klien.[reference:23]"
  },
  {
    name: "Penyusutan (Depreciation)",
    definition: "Alokasi sistematis nilai aset tetap berwujud yang dapat disusutkan selama masa manfaatnya.",
    description: "Penyusutan mencerminkan penurunan nilai aset akibat penggunaan, keausan, atau keusangan. Metode umum meliputi garis lurus, saldo menurun, dan unit produksi. Penyusutan adalah beban non-kas yang memengaruhi laba tetapi tidak arus kas.[reference:24]"
  },
  {
    name: "Amortisasi (Amortisation)",
    definition: "Alokasi sistematis nilai aset tidak berwujud selama masa manfaatnya.",
    description: "Amortisasi serupa dengan penyusutan, tetapi diterapkan pada aset tidak berwujud seperti paten, goodwill, dan lisensi. Istilah ini juga digunakan untuk alokasi diskon atau premi obligasi selama umur obligasi.[reference:25][reference:26]"
  },
  {
    name: "Akumulasi Penyusutan",
    definition: "Total penyusutan yang telah dibebankan terhadap suatu aset atau kelompok aset sejak perolehan hingga tanggal tertentu.",
    description: "Akumulasi penyusutan adalah akun kontra-aset yang mengurangi nilai buku bruto aset. Nilai buku bersih aset dihitung sebagai harga perolehan dikurangi akumulasi penyusutan.[reference:27]"
  },
  {
    name: "Nilai Buku (Book Value)",
    definition: "Nilai suatu aset yang tercatat dalam pembukuan, yaitu harga perolehan dikurangi akumulasi penyusutan atau amortisasi.",
    description: "Nilai buku tidak selalu mencerminkan nilai pasar aset. Untuk aset tetap, nilai buku bersih adalah selisih antara biaya perolehan dan akumulasi penyusutan.[reference:28]"
  },
  {
    name: "Harga Perolehan (Historical Cost)",
    definition: "Prinsip akuntansi yang mencatat aset dan liabilitas berdasarkan nilai transaksi awal pada saat perolehan.",
    description: "Harga perolehan merupakan dasar pengukuran yang paling umum dan objektif. Namun, untuk beberapa instrumen keuangan dan aset biologis, standar akuntansi mengizinkan atau mewajibkan pengukuran nilai wajar.[reference:29]"
  },
  {
    name: "Nilai Wajar (Fair Value)",
    definition: "Harga yang akan diterima untuk menjual suatu aset atau dibayarkan untuk mentransfer suatu liabilitas dalam transaksi teratur antara pelaku pasar pada tanggal pengukuran.",
    description: "Nilai wajar mencerminkan kondisi pasar saat ini dan digunakan untuk instrumen keuangan, properti investasi, dan aset biologis. Pengukurannya dapat didasarkan pada harga pasar yang teramati atau model penilaian.[reference:30]"
  },
  {
    name: "Prinsip Pengaitan (Matching Principle)",
    definition: "Prinsip akuntansi yang mengharuskan beban diakui pada periode yang sama dengan pendapatan yang dihasilkan oleh beban tersebut.",
    description: "Prinsip ini memastikan laba bersih mencerminkan kinerja periode secara akurat. Contohnya, harga pokok penjualan diakui pada periode yang sama dengan pendapatan penjualan.[reference:31]"
  },
  {
    name: "Prinsip Konservatisme (Prudence)",
    definition: "Prinsip akuntansi yang mengharuskan kehati-hatian dalam menghadapi ketidakpastian, sehingga aset dan pendapatan tidak dicatat lebih tinggi, dan liabilitas serta beban tidak dicatat lebih rendah.",
    description: "Konservatisme bukan berarti sengaja merendahkan laba, tetapi memastikan bahwa ketidakpastian diakui secara hati-hati. Prinsip ini mencegah overstatement laba dan aset.[reference:32]"
  },
  {
    name: "Entitas Pelaporan",
    definition: "Unit pemerintahan atau organisasi yang terdiri dari satu atau lebih entitas akuntansi yang wajib menyampaikan laporan pertanggungjawaban berupa laporan keuangan.",
    description: "Konsep entitas pelaporan memisahkan entitas dari pemiliknya untuk tujuan akuntansi. Laporan keuangan disusun untuk entitas, bukan untuk pemilik atau manajer secara pribadi.[reference:33]"
  },
  {
    name: "Kebijakan Akuntansi",
    definition: "Prinsip-prinsip, dasar-dasar, konvensi, aturan, dan praktik spesifik yang dipilih oleh suatu entitas dalam penyusunan dan penyajian laporan keuangan.",
    description: "Kebijakan akuntansi harus diterapkan secara konsisten dan diungkapkan dalam catatan atas laporan keuangan. Contohnya meliputi metode penyusutan yang dipilih dan dasar pengukuran persediaan.[reference:34]"
  },
  {
    name: "Modal Kerja (Working Capital)",
    definition: "Selisih antara aset lancar dan liabilitas lancar, yang menunjukkan likuiditas jangka pendek entitas.",
    description: "Modal kerja positif menunjukkan kemampuan entitas memenuhi kewajiban jangka pendeknya. Modal kerja negatif dapat menjadi tanda kesulitan likuiditas, meskipun tidak selalu patologis bagi beberapa model bisnis."
  },
  {
    name: "Aset Lancar (Current Assets)",
    definition: "Aset yang diharapkan dapat dikonversi menjadi kas, dijual, atau dikonsumsi dalam siklus operasi normal, biasanya dalam waktu 12 bulan.",
    description: "Contoh aset lancar meliputi kas, piutang usaha, persediaan, dan beban dibayar di muka. Klasifikasi ini penting untuk analisis likuiditas."
  },
  {
    name: "Liabilitas Lancar (Current Liabilities)",
    definition: "Kewajiban yang diharapkan dapat diselesaikan dalam siklus operasi normal, biasanya dalam waktu 12 bulan.",
    description: "Contoh liabilitas lancar meliputi utang usaha, beban akrual, dan bagian utang jangka panjang yang jatuh tempo dalam satu tahun. Liabilitas lancar dibandingkan dengan aset lancar untuk menilai likuiditas."
  },
  {
    name: "Persediaan (Inventory)",
    definition: "Aset yang dimiliki untuk dijual dalam kegiatan usaha biasa, dalam proses produksi untuk dijual, atau dalam bentuk bahan atau perlengkapan yang akan digunakan dalam proses produksi atau pemberian jasa.",
    description: "Persediaan diukur pada mana yang lebih rendah antara biaya perolehan dan nilai realisasi neto. Metode penilaian umum meliputi FIFO (first-in, first-out) dan rata-rata tertimbang.[reference:38]"
  },
  {
    name: "Harga Pokok Penjualan (Cost of Goods Sold)",
    definition: "Biaya langsung yang dikeluarkan untuk memperoleh atau memproduksi barang yang dijual selama periode tertentu.",
    description: "HPP dihitung dari persediaan awal ditambah pembelian bersih dikurangi persediaan akhir. HPP dikurangkan dari pendapatan penjualan untuk menghasilkan laba bruto.[reference:39]"
  },
  {
    name: "Laba Bruto (Gross Profit)",
    definition: "Selisih antara pendapatan penjualan bersih dan harga pokok penjualan.",
    description: "Laba bruto menunjukkan efisiensi produksi dan penetapan harga sebelum memperhitungkan beban operasi. Margin laba bruto adalah rasio laba bruto terhadap penjualan bersih."
  },
  {
    name: "Laba Operasi (Operating Profit)",
    definition: "Laba yang dihasilkan dari operasi utama entitas, dihitung setelah mengurangkan beban operasi dari laba bruto.",
    description: "Laba operasi mencerminkan kinerja operasional inti tanpa memperhitungkan biaya pendanaan dan pajak. Ia sering digunakan untuk menilai efisiensi manajemen."
  },
  {
    name: "Laba Bersih (Net Profit)",
    definition: "Laba akhir setelah semua pendapatan dan beban, termasuk biaya pendanaan dan pajak, diperhitungkan.",
    description: "Laba bersih adalah ukuran profitabilitas paling komprehensif dalam laporan laba rugi. Laba bersih merupakan titik awal dalam laporan arus kas metode tidak langsung."
  },
  {
    name: "Diskonto",
    definition: "Jumlah selisih kurang antara nilai kini kewajiban dengan nilai jatuh tempo kewajiban karena tingkat bunga nominal lebih rendah dari tingkat bunga efektif.",
    description: "Dalam akuntansi obligasi, diskonto terjadi ketika obligasi dijual di bawah nilai nominalnya. Diskonto diamortisasi selama umur obligasi dan menambah beban bunga efektif.[reference:41]"
  },
  {
    name: "Investasi",
    definition: "Aset yang dimaksudkan untuk memperoleh manfaat ekonomi seperti bunga, dividen, dan royalti, atau manfaat sosial sehingga dapat meningkatkan kemampuan entitas.",
    description: "Investasi dapat bersifat jangka pendek (dapat dicairkan dalam 12 bulan) atau jangka panjang. Klasifikasi dan pengukurannya bergantung pada jenis instrumen dan tujuan kepemilikan.[reference:42]"
  },
  {
    name: "Kas",
    definition: "Uang tunai dan saldo simpanan di bank yang setiap saat dapat digunakan untuk membiayai kegiatan entitas.",
    description: "Kas adalah aset paling likuid. Dalam laporan arus kas, kas dan setara kas mencakup investasi jangka sangat pendek yang sangat likuid dengan risiko perubahan nilai yang tidak signifikan.[reference:43]"
  },
  {
    name: "Rekonsiliasi Bank",
    definition: "Proses mencocokkan saldo kas menurut catatan entitas dengan saldo menurut rekening koran bank, untuk mengidentifikasi perbedaan dan kesalahan.",
    description: "Rekonsiliasi bank merupakan kontrol internal penting untuk mendeteksi kesalahan pencatatan, penipuan, atau transaksi yang belum tercatat oleh salah satu pihak.[reference:44]"
  },
  {
    name: "Pemeriksaan (Audit)",
    definition: "Pemeriksaan independen atas laporan keuangan atau catatan keuangan entitas untuk menilai kewajarannya sesuai dengan standar akuntansi yang berlaku.",
    description: "Audit eksternal dilakukan oleh akuntan publik independen untuk memberikan opini atas kewajaran laporan keuangan. Audit internal dilakukan oleh unit dalam organisasi untuk mengevaluasi pengendalian dan efisiensi.[reference:45]"
  },
  {
    name: "Pengendalian Internal",
    definition: "Kebijakan dan prosedur yang dirancang untuk melindungi aset entitas, memastikan keandalan pelaporan keuangan, dan mendorong efisiensi operasi serta kepatuhan terhadap hukum.",
    description: "Pengendalian internal mencakup pemisahan tugas, otorisasi transaksi, rekonsiliasi, dan pengamanan fisik aset. Sistem yang lemah meningkatkan risiko kecurangan dan kesalahan."
  },
  {
    name: "Akuntansi Manajemen",
    definition: "Cabang akuntansi yang menyediakan informasi keuangan dan non-keuangan untuk manajemen internal guna perencanaan, pengendalian, dan pengambilan keputusan.",
    description: "Berbeda dari akuntansi keuangan yang berorientasi pada pihak eksternal dan standar formal, akuntansi manajemen lebih fleksibel dan berfokus pada kebutuhan pengambilan keputusan internal, seperti analisis biaya dan anggaran."
  },
  {
    name: "Activity-Based Costing (ABC)",
    definition: "Metode alokasi biaya overhead yang membebankan biaya ke aktivitas terlebih dahulu, kemudian membebankan biaya aktivitas ke produk atau jasa berdasarkan pemicu biaya (cost driver).",
    description: "ABC memberikan alokasi biaya overhead yang lebih akurat daripada metode tradisional, terutama dalam lingkungan yang kompleks dengan beragam produk. Metode ini mengidentifikasi hubungan kausal antara aktivitas dan biaya.[reference:46]"
  },
  {
    name: "Pemicu Biaya (Cost Driver)",
    definition: "Faktor apa pun yang menyebabkan perubahan biaya suatu aktivitas.",
    description: "Dalam ABC, pemicu biaya digunakan untuk membebankan biaya aktivitas ke objek biaya. Contohnya meliputi jumlah persiapan mesin, jumlah pesanan pelanggan, atau jam tenaga kerja langsung.[reference:47]"
  }
];
