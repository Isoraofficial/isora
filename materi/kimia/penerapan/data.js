var data = [
  {
    name: "Fotosintesis",
    tag: ["Biokimia", "Tanaman"],
    formula: "$$6CO_2 + 6H_2O \\xrightarrow{cahaya,\\ klorofil} C_6H_{12}O_6 + 6O_2$$",
    variables: [
      { symbol: "$CO_2$", meaning: "karbon dioksida dari udara" },
      { symbol: "$H_2O$", meaning: "air dari tanah" },
      { symbol: "$C_6H_{12}O_6$", meaning: "glukosa sebagai hasil" },
      { symbol: "$O_2$", meaning: "oksigen yang dilepas ke udara" }
    ],
    description: "Proses kimia paling penting di Bumi: tumbuhan mengubah energi cahaya Matahari menjadi energi kimia dalam bentuk glukosa, sekaligus melepaskan oksigen yang dibutuhkan seluruh makhluk hidup aerobik. Fotosintesis adalah sumber utama oksigen atmosfer dan dasar seluruh rantai makanan.",
    example: "Satu pohon dewasa dapat menyerap sekitar $22$ kg $CO_2$ per tahun dan melepaskan oksigen yang cukup untuk kebutuhan dua orang."
  },
  {
    name: "Respirasi Seluler",
    tag: ["Biokimia", "Metabolisme"],
    formula: "$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{energi (ATP)}$$",
    variables: [
      { symbol: "$C_6H_{12}O_6$", meaning: "glukosa sebagai sumber energi" },
      { symbol: "$O_2$", meaning: "oksigen yang dihirup" },
      { symbol: "$CO_2$", meaning: "karbon dioksida yang dihembuskan" },
      { symbol: "$H_2O$", meaning: "air sebagai produk sampingan" }
    ],
    description: "Proses kebalikan fotosintesis yang terjadi di dalam sel semua makhluk hidup aerobik. Glukosa dipecah dengan bantuan oksigen untuk menghasilkan ATP, molekul energi yang menggerakkan seluruh aktivitas tubuh, mulai dari kontraksi otot hingga transmisi saraf.",
    example: "Satu molekul glukosa menghasilkan sekitar $38$ ATP, cukup untuk menggerakkan otot jari Anda menekan tombol keyboard selama beberapa detik."
  },
  {
    name: "Fermentasi Alkohol",
    tag: ["Biokimia", "Mikrobiologi"],
    formula: "$$C_6H_{12}O_6 \\xrightarrow{ragi} 2C_2H_5OH + 2CO_2$$",
    variables: [
      { symbol: "$C_6H_{12}O_6$", meaning: "glukosa (gula)" },
      { symbol: "$C_2H_5OH$", meaning: "etanol (alkohol)" },
      { symbol: "$CO_2$", meaning: "gas karbon dioksida" }
    ],
    description: "Proses pengubahan gula menjadi alkohol dan karbon dioksida oleh mikroorganisme seperti ragi. Digunakan sejak ribuan tahun lalu untuk membuat roti, tapai, bir, dan anggur. Pada roti, $CO_2$ yang dihasilkan mengembangkan adonan; pada minuman, etanol yang dihasilkan memberi efek memabukkan.",
    example: "Roti mengembang karena ragi memfermentasi gula dalam tepung dan menghasilkan gelembung $CO_2$ yang terperangkap dalam gluten."
  },
  {
    name: "Vaksin (Antigen-Antibodi)",
    tag: ["Biokimia", "Imunologi"],
    description: "Vaksin bekerja dengan memasukkan antigen yang dilemahkan atau tidak aktif ke dalam tubuh, sehingga sistem imun dapat mengenali dan mengingat patogen tersebut tanpa harus sakit. Sel B kemudian memproduksi antibodi spesifik terhadap antigen itu. Jika patogen asli muncul di kemudian hari, tubuh sudah siap memproduksi antibodi yang sama dengan cepat.",
    example: "Vaksin campak yang diberikan pada usia $9$ bulan memberikan perlindungan lebih dari $95\\%$ seumur hidup tanpa perlu booster rutin."
  },
  {
    name: "Tes Kehamilan (Antibodi hCG)",
    tag: ["Biokimia", "Diagnostik"],
    description: "Tes kehamilan strip bekerja berdasarkan reaksi antigen-antibodi. Hormon hCG yang diproduksi plasenta setelah implantasi embrio akan berikatan dengan antibodi yang sudah dilapiskan pada strip, kemudian dideteksi oleh antibodi kedua yang membawa partikel berwarna, menghasilkan garis visual. Reaksi ini sangat spesifik sehingga tidak terganggu oleh hormon lain dalam urin.",
    example: "Tes kehamilan modern dapat mendeteksi hCG pada konsentrasi serendah $20$ mIU/mL urin, akurat sekitar $99\\%$ setelah satu minggu terlambat haid."
  },
  {
    name: "Tes Golongan Darah (Aglutinasi)",
    tag: ["Biokimia", "Hematologi"],
    description: "Golongan darah ditentukan oleh jenis antigen pada permukaan sel darah merah. Tes golongan darah dilakukan dengan meneteskan antibodi anti-A dan anti-B pada sampel darah; jika terjadi penggumpalan (aglutinasi), berarti antigen tersebut ada. Golongan darah AB memiliki kedua antigen, O tidak memiliki keduanya.",
    example: "Transfusi darah yang salah golongan dapat menyebabkan aglutinasi masif, menggumpalkan sel darah dan berpotensi fatal — itulah pentingnya tes golongan darah sebelum transfusi."
  },
  {
    name: "Cairan Infus NaCl 0,9%",
    tag: ["Kimia Medis", "Farmasi"],
    formula: "$$M = \\frac{n}{V}, \\quad 0{,}9\\%\\ (m/v) \\approx 154\\ \\text{mmol/L}$$",
    variables: [
      { symbol: "$M$", meaning: "molaritas larutan (mol/L)" },
      { symbol: "$n$", meaning: "jumlah mol NaCl (mol)" },
      { symbol: "$V$", meaning: "volume larutan (L)" }
    ],
    description: "Cairan infus fisiologis (normal saline) memiliki konsentrasi garam yang sama dengan darah manusia sehingga aman dimasukkan ke pembuluh darah tanpa merusak sel. Digunakan untuk rehidrasi, pengenceran obat, dan pemeliharaan tekanan osmotik pasien di rumah sakit.",
    example: "Pasien demam berdarah yang kehilangan cairan mendapat infus $0{,}9\\%$ NaCl untuk menggantikan volume plasma tanpa menyebabkan sel darah membengkak atau menyusut."
  },
  {
    name: "Antiseptik Alkohol 70%",
    tag: ["Kimia Medis", "Mikrobiologi"],
    description: "Alkohol 70% lebih efektif membunuh bakteri dan virus dibandingkan alkohol 95%. Air dalam larutan membantu alkohol menembus membran sel mikroba sebelum proteinnya terkoagulasi, sementara alkohol murni 95% justru mengeraskan dinding luar sel sehingga mikroba tidak mati sepenuhnya. Konsentrasi 70% adalah titik optimal antara daya penetrasi dan efektivitas denaturasi protein.",
    example: "Hand sanitizer di rumah sakit menggunakan alkohol $70\\%$ karena efektif membunuh sebagian besar bakteri patogen dalam waktu $30$ detik kontak."
  },
  {
    name: "Aspirin (Asam Asetilsalisilat)",
    tag: ["Kimia Medis", "Farmasi"],
    formula: "$$\\text{Asam salisilat} + \\text{anhidrida asetat} \\rightarrow \\text{aspirin} + \\text{asam asetat}$$",
    variables: [
      { symbol: "$\\text{Asam salisilat}$", meaning: "senyawa awal dari kulit kayu willow" },
      { symbol: "$\\text{Anhidrida asetat}$", meaning: "reagen pengasetilasi" },
      { symbol: "$\\text{Aspirin}$", meaning: "asetilsalisilat, obat analgesik" }
    ],
    description: "Aspirin adalah obat sintetis pertama yang diproduksi massal (Bayer, 1899) melalui reaksi asetilasi. Bekerja dengan menghambat enzim COX yang memproduksi prostaglandin, sehingga menurunkan demam, meredakan nyeri, dan mengurangi peradangan. Dosis rendah juga digunakan sebagai pengencer darah untuk mencegah serangan jantung.",
    example: "Satu tablet aspirin $500$ mg dapat menurunkan demam dan meredakan sakit kepala dalam $30$–$45$ menit setelah diminum."
  },
  {
    name: "Antasida (Netralisasi Asam Lambung)",
    tag: ["Kimia Medis", "Farmasi"],
    formula: "$$CaCO_3 + 2HCl \\rightarrow CaCl_2 + H_2O + CO_2$$",
    variables: [
      { symbol: "$CaCO_3$", meaning: "kalsium karbonat, bahan utama antasida" },
      { symbol: "$HCl$", meaning: "asam lambung" },
      { symbol: "$CaCl_2$", meaning: "garam netral yang aman" }
    ],
    description: "Obat maag bekerja dengan menetralkan kelebihan asam lambung ($HCl$) melalui reaksi asam-basa. Kalsium karbonat atau magnesium hidroksida bereaksi dengan asam lambung membentuk garam, air, dan (pada karbonat) gas $CO_2$, sehingga pH lambung naik dan rasa perih berkurang.",
    example: "Setelah mengonsumsi antasida, pH lambung yang awalnya sekitar $1{,}5$ dapat naik menjadi $4$–$5$, cukup untuk mengurangi iritasi dinding lambung."
  },
  {
    name: "Sabun (Saponifikasi)",
    tag: ["Kimia Rumah Tangga", "Organik"],
    formula: "$$\\text{Trigliserida} + 3NaOH \\rightarrow \\text{gliserol} + 3RCOONa$$",
    variables: [
      { symbol: "$\\text{Trigliserida}$", meaning: "lemak atau minyak (ester gliserol dan asam lemak)" },
      { symbol: "$NaOH$", meaning: "natrium hidroksida (basa kuat)" },
      { symbol: "$RCOONa$", meaning: "garam natrium asam lemak = sabun" }
    ],
    description: "Sabun dibuat dengan mereaksikan lemak hewani atau minyak nabati dengan basa kuat (proses saponifikasi). Molekul sabun memiliki ekor hidrofobik (suka minyak) dan kepala hidrofilik (suka air), sehingga dapat mengikat kotoran berminyak dan membawanya larut dalam air saat dibilas.",
    example: "Sabun mandi tradisional yang dibuat dari minyak kelapa dan NaOH menghasilkan busa lebih banyak karena asam laurat (C12) lebih pendek rantainya."
  },
  {
    name: "Detergen (Surfaktan Sintetis)",
    tag: ["Kimia Rumah Tangga", "Organik"],
    description: "Detergen adalah surfaktan sintetis yang bekerja seperti sabun, tetapi lebih efektif di air sadah (mengandung ion kalsium dan magnesium) karena gugus sulfonatnya tidak mengendap dengan ion-ion tersebut. Detergen juga dapat diformulasikan untuk kebutuhan khusus seperti deterjen kaporit dan deterjen rendah busa untuk mesin cuci front-loading.",
    example: "Di daerah dengan air sumur yang keras, detergen bekerja lebih baik daripada sabun karena tidak membentuk endapan dengan ion $Ca^{2+}$ dan $Mg^{2+}$."
  },
  {
    name: "Pasta Gigi (Fluoridasi Email)",
    tag: ["Kimia Kesehatan", "Farmasi"],
    formula: "$$Ca_5(PO_4)_3OH + F^- \\rightarrow Ca_5(PO_4)_3F + OH^-$$",
    variables: [
      { symbol: "$Ca_5(PO_4)_3OH$", meaning: "hidroksiapatit, mineral utama email gigi" },
      { symbol: "$F^-$", meaning: "ion fluorida dari pasta gigi" },
      { symbol: "$Ca_5(PO_4)_3F$", meaning: "fluorapatit, lebih tahan asam" }
    ],
    description: "Fluorida dalam pasta gigi menggantikan gugus hidroksil pada email gigi, membentuk fluorapatit yang jauh lebih tahan terhadap asam penyebab karies. Pasta gigi juga mengandung kalsium karbonat sebagai abrasif halus dan natrium lauril sulfat sebagai surfaktan pembentuk busa.",
    example: "Pasta gigi berfluorida $1.450$ ppm dapat mengurangi karies gigi hingga $40\\%$ pada anak-anak jika digunakan secara rutin dua kali sehari."
  },
  {
    name: "Pemutih Pakaian (Natrium Hipoklorit)",
    tag: ["Kimia Rumah Tangga", "Oksidator"],
    formula: "$$NaClO + H_2O \\rightarrow HOCl + NaOH$$",
    variables: [
      { symbol: "$NaClO$", meaning: "natrium hipoklorit, zat aktif pemutih" },
      { symbol: "$HOCl$", meaning: "asam hipoklorit, oksidator kuat" }
    ],
    description: "Pemutih pakaian bekerja dengan mengoksidasi pigmen warna pada noda dan serat kain, sehingga warnanya hilang. Senyawa aktifnya, asam hipoklorit ($HOCl$), adalah oksidator kuat yang juga berperan sebagai disinfektan, menjadikan pemutih efektif menghilangkan noda sekaligus membunuh kuman.",
    example: "Pemutih klorin efektif pada kain putih dari kapas, tetapi harus dihindari pada kain wol atau sutera karena dapat merusak serat protein."
  },
  {
    name: "Deodoran Antiperspiran (Aluminium Hidroksida)",
    tag: ["Kimia Kosmetik", "Kesehatan"],
    formula: "$$Al^{3+} + 3H_2O \\rightarrow Al(OH)_3 \\downarrow + 3H^+$$",
    variables: [
      { symbol: "$Al^{3+}$", meaning: "ion aluminium dari senyawa seperti aluminium klorohidrat" },
      { symbol: "$Al(OH)_3$", meaning: "gel aluminium hidroksida yang menyumbat pori" }
    ],
    description: "Antiperspiran bekerja dengan mengendapkan gel aluminium hidroksida di muara kelenjar keringat, mengurangi jumlah keringat yang keluar. Deodoran bekerja dengan senyawa antibakteri yang membunuh bakteri penyebab bau, tanpa menghambat keringat. Banyak produk modern menggabungkan keduanya.",
    example: "Antiperspiran dengan aluminium klorohidrat $20\\%$ dapat mengurangi produksi keringat hingga $50\\%$ selama beberapa jam setelah aplikasi."
  },
  {
    name: "Soda Kue (Dekomposisi Termal)",
    tag: ["Kimia Makanan", "Rumah Tangga"],
    formula: "$$2NaHCO_3 \\xrightarrow{\\Delta} Na_2CO_3 + H_2O + CO_2\\uparrow$$",
    variables: [
      { symbol: "$NaHCO_3$", meaning: "natrium bikarbonat (soda kue)" },
      { symbol: "$CO_2$", meaning: "gas pengembang adonan" }
    ],
    description: "Soda kue ($NaHCO_3$) terurai saat dipanaskan, menghasilkan gas karbon dioksida yang mengembangkan adonan kue dan roti. Dalam resep dengan bahan asam (seperti buttermilk atau cuka), soda kue juga bereaksi pada suhu kamar, sehingga kue harus segera dipanggang setelah adonan dicampur.",
    example: "Satu sendok teh soda kue dapat menghasilkan sekitar $100$ mL gas $CO_2$, cukup untuk mengembangkan satu loyang kue bolu."
  },
  {
    name: "Reaksi Cuka dan Soda Kue",
    tag: ["Kimia Rumah Tangga", "Asam-Basa"],
    formula: "$$CH_3COOH + NaHCO_3 \\rightarrow CH_3COONa + H_2O + CO_2\\uparrow$$",
    variables: [
      { symbol: "$CH_3COOH$", meaning: "asam asetat (cuka dapur)" },
      { symbol: "$NaHCO_3$", meaning: "natrium bikarbonat (soda kue)" },
      { symbol: "$CO_2$", meaning: "gas yang dihasilkan" }
    ],
    description: "Reaksi klasik asam-basa yang menghasilkan gas $CO_2$ secara cepat, sering digunakan untuk simulasi gunung meletus di sekolah, pengganti baking powder dalam resep, dan pembersih alami untuk noda kerak. Reaksi ini menetralkan kedua zat dan menyisakan larutan garam natrium asetat.",
    example: "Menuangkan cuka ke soda kue menghasilkan letupan busa yang signifikan — fenomena yang sama dipakai dalam kue bolu untuk mengembangkan adonan tanpa oven."
  },
  {
    name: "Pengawetan Ikan dengan Garam",
    tag: ["Kimia Makanan", "Biokimia"],
    description: "Penggaraman mengawetkan ikan atau daging melalui osmosis: konsentrasi garam tinggi di luar sel menarik keluar air dari sel bakteri dan jamur pembusuk, sehingga mereka mengering dan mati atau berhenti berkembang biak. Teknik ini telah digunakan ribuan tahun sebelum refrigerator ditemukan.",
    example: "Ikan asin dapat bertahan berbulan-bulan tanpa lemari es karena kadar garamnya mencapai $20$–$30\\%$, jauh di atas batas toleransi bakteri pembusuk."
  },
  {
    name: "Pengawetan Asam (Acar dan Asinan)",
    tag: ["Kimia Makanan", "Asam-Basa"],
    formula: "$$CH_3COOH \\Rightarrow \\text{pH} \\downarrow \\ (\\text{di bawah } 4{,}6) \\Rightarrow \\text{bakteri terhambat}$$",
    variables: [
      { symbol: "$CH_3COOH$", meaning: "asam asetat dari cuka" },
      { symbol: "$\\text{pH}$", meaning: "derajat keasaman larutan" }
    ],
    description: "Mengawetkan sayur atau buah dalam larutan cuka menurunkan pH hingga di bawah $4{,}6$, tingkat yang tidak dapat ditoleransi oleh sebagian besar bakteri pembusuk dan patogen (termasuk Clostridium botulinum). Proses ini juga memberi rasa asam khas pada acar dan asinan.",
    example: "Acar mentimun dalam cuka pH $3$ dapat bertahan berminggu-minggu di kulkas tanpa rusak, sementara mentimun segar hanya bertahan beberapa hari."
  },
  {
    name: "Pengasapan Ikan",
    tag: ["Kimia Makanan", "Biokimia"],
    description: "Pengasapan mengawetkan ikan melalui dua mekanisme: pengeringan permukaan (menghilangkan air) dan penyerapan senyawa fenol dari asap kayu yang memiliki sifat antimikroba dan antioksidan. Selain mengawetkan, pengasapan juga memberi cita rasa dan warna khas pada ikan asap.",
    example: "Ikan salmon asap dapat bertahan beberapa minggu di kulkas karena kombinasi penurunan kadar air, senyawa fenol, dan garam dalam proses pengasapan."
  },
  {
    name: "Es Kering (Sublimasi CO2 Padat)",
    tag: ["Kimia Fisika", "Pendinginan"],
    formula: "$$CO_2(s) \\xrightarrow{1\\ atm} CO_2(g) \\quad (T_{sublimasi} = -78{,}5\\ ^\\circ C)$$",
    variables: [
      { symbol: "$CO_2(s)$", meaning: "karbon dioksida dalam bentuk padat" },
      { symbol: "$CO_2(g)$", meaning: "karbon dioksida gas" }
    ],
    description: "Es kering adalah karbon dioksida padat yang menyublim (berubah langsung dari padat ke gas) pada suhu $-78{,}5\\ ^\\circ C$. Karena tidak melewati fase cair, es kering tidak meninggalkan sisa air saat mencair, menjadikannya ideal untuk pengiriman makanan beku, pertunjukan panggung (kabut), dan pendinginan tanpa basah.",
    example: "Perusahaan pengiriman es krim menggunakan es kering untuk menjaga suhu $-20\\ ^\\circ C$ selama beberapa hari pengiriman tanpa perlu listrik."
  },
  {
    name: "MSG (Monosodium Glutamat)",
    tag: ["Kimia Makanan", "Aditif"],
    description: "MSG adalah garam natrium dari asam glutamat, asam amino alami yang terdapat dalam daging, keju, dan jamur. MSG bekerja dengan mengaktifkan reseptor rasa umami di lidah, memberikan cita rasa gurih yang intens. Meskipun sering menjadi kontroversi, MSG dinyatakan aman oleh badan pengawas pangan dunia (FDA, EFSA).",
    example: "Mie instan mengandung sekitar $1$ gram MSG per bungkus, jumlah yang cukup untuk memberikan rasa gurih tanpa perlu tambahan daging."
  },
  {
    name: "Pembakaran Bensin (Oktana)",
    tag: ["Kimia Energi", "Pembakaran"],
    formula: "$$2C_8H_{18} + 25O_2 \\rightarrow 16CO_2 + 18H_2O + \\text{energi}$$",
    variables: [
      { symbol: "$C_8H_{18}$", meaning: "oktana, komponen utama bensin" },
      { symbol: "$O_2$", meaning: "oksigen dari udara" },
      { symbol: "$CO_2, H_2O$", meaning: "produk pembakaran sempurna" }
    ],
    description: "Mesin kendaraan mengubah energi kimia bensin menjadi energi gerak melalui pembakaran. Setiap liter bensin yang terbakar sempurna melepaskan sekitar $34$ MJ energi, cukup untuk menggerakkan mobil sejauh $10$–$15$ km. Pembakaran tidak sempurna menghasilkan polutan seperti $CO$ dan partikulat.",
    example: "Satu liter bensin setara energi sekitar $8.000$ kkal — kira-kira $400$ kali energi yang dibutuhkan satu orang untuk berjalan satu kilometer."
  },
  {
    name: "LPG (Pembakaran Propana-Butana)",
    tag: ["Kimia Energi", "Rumah Tangga"],
    formula: "$$C_3H_8 + 5O_2 \\rightarrow 3CO_2 + 4H_2O + \\text{energi}$$",
    variables: [
      { symbol: "$C_3H_8$", meaning: "propana, komponen utama LPG" },
      { symbol: "$O_2$", meaning: "oksigen dari udara" },
      { symbol: "$CO_2, H_2O$", meaning: "produk pembakaran" }
    ],
    description: "LPG adalah campuran propana dan butana yang dicairkan di bawah tekanan. Dalam bentuk cair, volumenya $250$ kali lebih kecil daripada gasnya, sehingga mudah disimpan dalam tabung. Saat keluar dari tabung, LPG menguap dan terbakar bersih dengan nyala biru, menjadikannya bahan bakar utama untuk memasak rumah tangga.",
    example: "Tabung LPG $12$ kg setara dengan sekitar $6$ liter bensin dalam hal kandungan energi ($\\sim 550$ MJ), cukup untuk kebutuhan memasak satu keluarga selama sekitar satu bulan."
  },
  {
    name: "Baterai Alkaline (Sel Kering)",
    tag: ["Elektrokimia", "Energi"],
    formula: "$$Zn + 2MnO_2 + H_2O \\rightarrow ZnO + 2MnO(OH)$$",
    variables: [
      { symbol: "$Zn$", meaning: "seng sebagai anoda (terminal negatif)" },
      { symbol: "$MnO_2$", meaning: "mangan dioksida sebagai katoda (terminal positif)" },
      { symbol: "$KOH$", meaning: "kalium hidroksida sebagai elektrolit" }
    ],
    description: "Baterai alkaline mengubah energi kimia menjadi energi listrik melalui reaksi redoks antara seng dan mangan dioksida dalam elektrolit basa (KOH). Nama 'alkaline' merujuk pada elektrolit basanya. Baterai ini menyimpan energi sekitar $2$–$3$ kali lebih banyak daripada baterai karbon-seng konvensional dan umum digunakan pada remote, mainan, dan senter.",
    example: "Satu baterai AA alkaline memiliki tegangan $1{,}5$ V dan kapasitas sekitar $2.500$ mAh, cukup untuk menyalakan remote TV selama beberapa bulan."
  },
  {
    name: "Aki Kendaraan (Asam Timbal)",
    tag: ["Elektrokimia", "Otomotif"],
    formula: "$$Pb + PbO_2 + 2H_2SO_4 \\rightleftharpoons 2PbSO_4 + 2H_2O$$",
    variables: [
      { symbol: "$Pb$", meaning: "timbal murni (anoda)" },
      { symbol: "$PbO_2$", meaning: "timbal dioksida (katoda)" },
      { symbol: "$H_2SO_4$", meaning: "asam sulfat sebagai elektrolit" }
    ],
    description: "Aki kendaraan adalah baterai isi ulang (rechargeable) berbasis reaksi timbal dan asam sulfat. Saat aki digunakan (discharge), timbal dan timbal dioksida bereaksi dengan asam sulfat membentuk timbal sulfat dan air, menghasilkan listrik. Saat mesin menyala, alternator mengisi ulang aki melalui reaksi balik (charge).",
    example: "Aki mobil $12$ V berkapasitas $60$ Ah dapat menyuplai arus $60$ ampere selama $1$ jam, cukup untuk menyalakan lampu dan sistem kelistrikan saat mesin mati."
  },
  {
    name: "Katalis Konverter (Knalpot)",
    tag: ["Kimia Lingkungan", "Otomotif"],
    formula: "$$2CO + O_2 \\xrightarrow{Pt/Pd} 2CO_2, \\quad 2NO \\xrightarrow{Rh} N_2 + O_2$$",
    variables: [
      { symbol: "$Pt/Pd$", meaning: "platina dan paladium sebagai katalis oksidasi" },
      { symbol: "$Rh$", meaning: "rodium sebagai katalis reduksi" },
      { symbol: "$CO, NO$", meaning: "gas beracun hasil pembakaran tidak sempurna" }
    ],
    description: "Katalis konverter di sistem knalpot mengubah gas beracun hasil pembakaran mesin menjadi gas yang lebih aman sebelum dilepas ke atmosfer. Logam mulia (platina, paladium, rodium) berperan sebagai katalis yang mempercepat reaksi oksidasi $CO$ menjadi $CO_2$ dan reduksi $NO$ menjadi $N_2$.",
    example: "Kendaraan modern dengan katalis konverter dapat mengurangi emisi $CO$ hingga $90\\%$ dan $NO_x$ hingga $70\\%$ dibandingkan kendaraan tanpa katalis."
  },
  {
    name: "Airbag (Natrium Azida)",
    tag: ["Kimia Terapan", "Keselamatan"],
    formula: "$$2NaN_3 \\xrightarrow{\\text{pemicu}} 2Na + 3N_2\\uparrow$$",
    variables: [
      { symbol: "$NaN_3$", meaning: "natrium azida, bahan pengisi airbag" },
      { symbol: "$N_2$", meaning: "gas nitrogen yang mengembangkan airbag" }
    ],
    description: "Airbag mengembang melalui reaksi dekomposisi natrium azida ($NaN_3$) yang dipicu oleh sensor benturan listrik. Reaksi ini menghasilkan gas nitrogen dalam jumlah besar hanya dalam $30$–$50$ milidetik, cukup cepat untuk melindungi penumpang sebelum tubuhnya membentur setir atau dashboard.",
    example: "Satu airbag pengemudi berisi sekitar $50$–$100$ gram natrium azida yang menghasilkan sekitar $67$ liter gas nitrogen saat terpicu."
  },
  {
    name: "Semen Portland (Hidrasi)",
    tag: ["Kimia Material", "Konstruksi"],
    formula: "$$2Ca_2SiO_4 + 4H_2O \\rightarrow C_3S_2H_3 + Ca(OH)_2$$",
    variables: [
      { symbol: "$Ca_2SiO_4$", meaning: "belit, senyawa kalsium silikat dalam semen" },
      { symbol: "$H_2O$", meaning: "air pencampur" },
      { symbol: "$C_3S_2H_3$", meaning: "kalsium silikat hidrat (C-S-H) sebagai perekat" }
    ],
    description: "Semen Portland mengeras melalui reaksi hidrasi: kalsium silikat dalam semen bereaksi dengan air membentuk gel kalsium silikat hidrat (C-S-H) yang menjadi perekat antara agregat pasir dan kerikil. Proses ini berlangsung selama berhari-hari hingga berminggu-minggu, memberikan kekuatan akhir beton.",
    example: "Beton yang terbuat dari semen Portland mencapai $70\\%$ kekuatan akhirnya dalam $7$ hari, dan kekuatan penuh setelah $28$ hari."
  },
  {
    name: "Kaca (Silikat Amorf)",
    tag: ["Kimia Material", "Optik"],
    formula: "$$SiO_2 + Na_2CO_3 + CaCO_3 \\xrightarrow{1500\\ ^\\circ C} \\text{kaca (silikat amorf)}$$",
    variables: [
      { symbol: "$SiO_2$", meaning: "silika dari pasir kuarsa" },
      { symbol: "$Na_2CO_3$", meaning: "soda abu sebagai penurun titik leleh" },
      { symbol: "$CaCO_3$", meaning: "batu kapur sebagai penstabil" }
    ],
    description: "Kaca diproduksi dengan melelehkan pasir kuarsa ($SiO_2$) bersama soda abu dan batu kapur pada suhu sekitar $1500\\ ^\\circ C$. Ketiga bahan bereaksi membentuk material amorf transparan yang kaku saat didinginkan. Komposisi dan aditifnya menentukan sifat kaca (bening, berwarna, tahan panas, atau tahan benturan).",
    example: "Kaca jendela standar mengandung sekitar $72\\%$ silika, $14\\%$ soda, dan $10\\%$ kapur, dengan suhu transisi sekitar $550\\ ^\\circ C$."
  },
  {
    name: "Keramik (Kaolin ke Mullite)",
    tag: ["Kimia Material", "Keramik"],
    formula: "$$\\text{Kaolin}\\ [Al_2Si_2O_5(OH)_4] \\xrightarrow{1200\\ ^\\circ C} \\text{mullite} + SiO_2$$",
    variables: [
      { symbol: "$\\text{Kaolin}$", meaning: "lempung putih sebagai bahan baku utama" },
      { symbol: "$\\text{Mullite}$", meaning: "aluminium silikat kristalin yang kuat" }
    ],
    description: "Keramik dibuat dari lempung (kaolin) yang dibentuk dan dibakar pada suhu tinggi. Selama pembakaran, kaolin terdehidrasi dan bertransformasi menjadi mullite dan silika, menghasilkan material keras, tahan panas, dan tahan kimia yang digunakan pada tembikar, ubin, dan isolator listrik.",
    example: "Porselen adalah keramik kualitas tertinggi dengan kadar kaolin lebih tinggi dan dibakar pada $1300\\ ^\\circ C$, menghasilkan permukaan halus dan tembus cahaya."
  },
  {
    name: "Kapur Tulis (Kalsium Sulfat)",
    tag: ["Kimia Material", "Pendidikan"],
    formula: "$$CaSO_4 \\cdot 2H_2O \\xrightarrow{150\\ ^\\circ C} CaSO_4 \\cdot \\tfrac{1}{2}H_2O + \\tfrac{3}{2}H_2O$$",
    variables: [
      { symbol: "$CaSO_4 \\cdot 2H_2O$", meaning: "gipsum alami" },
      { symbol: "$CaSO_4 \\cdot \\tfrac{1}{2}H_2O$", meaning: "kalsium sulfat hemihidrat (gips)" }
    ],
    description: "Kapur tulis modern dibuat dari gipsum ($CaSO_4 \\cdot 2H_2O$) yang dipanaskan untuk menghilangkan sebagian air kristalnya, kemudian dicetak dan dikeringkan. Saat digunakan, kapur tulis menyerap kelembapan dan mengeras perlahan. Kapur tulis alami yang lebih lama terbuat dari kalsium karbonat ($CaCO_3$).",
    example: "Satu batang kapur tulis berukuran $8$ cm dapat digunakan untuk menulis sekitar $100$ baris di papan tulis sebelum habis."
  },
  {
    name: "Peleburan Baja (Blast Furnace)",
    tag: ["Metalurgi", "Industri"],
    formula: "$$Fe_2O_3 + 3CO \\xrightarrow{1500\\ ^\\circ C} 2Fe + 3CO_2$$",
    variables: [
      { symbol: "$Fe_2O_3$", meaning: "bijih besi (hematit)" },
      { symbol: "$CO$", meaning: "karbon monoksida dari pembakaran kokas" },
      { symbol: "$Fe$", meaning: "besi cair (kemudian diolah menjadi baja)" }
    ],
    description: "Baja diproduksi dalam tungku sembur (blast furnace) dengan mereduksi bijih besi menggunakan karbon monoksida dari pembakaran kokas. Hasilnya adalah besi mentah dengan kandungan karbon tinggi, yang kemudian diolah lebih lanjut menjadi baja dengan menghilangkan kelebihan karbon dan menambahkan unsur paduan.",
    example: "Satu tungku sembur besar dapat memproduksi hingga $10.000$ ton besi cair per hari, cukup untuk membangun sekitar $500$ mobil."
  },
  {
    name: "Ekstraksi Emas (Sianidasi)",
    tag: ["Metalurgi", "Kimia Anorganik"],
    formula: "$$4Au + 8NaCN + O_2 + 2H_2O \\rightarrow 4Na[Au(CN)_2] + 4NaOH$$",
    variables: [
      { symbol: "$Au$", meaning: "emas logam dari bijih" },
      { symbol: "$NaCN$", meaning: "natrium sianida, pelarut emas" },
      { symbol: "$Na[Au(CN)_2]$", meaning: "kompleks emas sianida yang larut air" }
    ],
    description: "Emas diekstraksi dari bijihnya menggunakan proses sianidasi, di mana logam emas dilarutkan oleh larutan natrium sianida dalam kehadiran oksigen. Kompleks emas sianida yang terbentuk kemudian diendapkan kembali sebagai logam emas murni melalui elektrolisis atau reduksi seng.",
    example: "Satu ton bijih emas kelas rendah (kandungan $1$ gram/ton) dapat menghasilkan sekitar $1$ gram emas melalui proses sianidasi."
  },
  {
    name: "Pengelasan Oksi-Asetilen",
    tag: ["Kimia Terapan", "Metalurgi"],
    formula: "$$2C_2H_2 + 5O_2 \\rightarrow 4CO_2 + 2H_2O + \\text{panas}\\ (3300\\ ^\\circ C)$$",
    variables: [
      { symbol: "$C_2H_2$", meaning: "gas asetilen sebagai bahan bakar" },
      { symbol: "$O_2$", meaning: "oksigen murni" },
      { symbol: "$CO_2, H_2O$", meaning: "hasil pembakaran" }
    ],
    description: "Pengelasan oksi-asetilen menggunakan nyala api dari pembakaran asetilen dengan oksigen murni yang dapat mencapai suhu $3300\\ ^\\circ C$, cukup untuk melelehkan logam dan menyambungnya. Teknik ini digunakan untuk mengelas baja, memotong logam, dan memanaskan komponen yang akan dibengkokkan.",
    example: "Nyala asetilen-oksigen adalah salah satu nyala terpanas yang dapat dicapai dengan bahan bakar gas, cukup untuk memotong pelat baja tebal $10$ cm."
  },
  {
    name: "Polietilen (Plastik Kantong)",
    tag: ["Polimer", "Material"],
    formula: "$$n\\,CH_2{=}CH_2 \\xrightarrow{katalis} (\\text{–}CH_2\\text{–}CH_2\\text{–})_n$$",
    variables: [
      { symbol: "$CH_2{=}CH_2$", meaning: "etilena (monomer)" },
      { symbol: "$(\\text{–}CH_2\\text{–}CH_2\\text{–})_n$", meaning: "polietilena (polimer)" },
      { symbol: "$n$", meaning: "jumlah unit berulang ($10^3$–$10^5$)" }
    ],
    description: "Polietilen adalah plastik paling banyak diproduksi di dunia, digunakan untuk kantong belanja, botol, dan kemasan makanan. Dibuat melalui polimerisasi adisi etilena dengan bantuan katalis Ziegler-Natta. Sifatnya yang ringan, murah, dan tahan air membuatnya populer, tetapi juga menyebabkan masalah lingkungan karena sulit terurai.",
    example: "Satu kantong plastik belanja biasa terbuat dari polietilena dengan berat hanya sekitar $5$ gram, tetapi membutuhkan waktu ratusan tahun untuk terurai di alam."
  },
  {
    name: "Nilon (Polimer Kondensasi)",
    tag: ["Polimer", "Material"],
    formula: "$$n\\,H_2N{-}(CH_2)_6{-}NH_2 + n\\,HOOC{-}(CH_2)_4{-}COOH \\rightarrow \\text{nilon-6,6} + 2n\\,H_2O$$",
    variables: [
      { symbol: "$H_2N{-}(CH_2)_6{-}NH_2$", meaning: "heksametilendiamina (diamin)" },
      { symbol: "$HOOC{-}(CH_2)_4{-}COOH$", meaning: "asam adipat (diasam)" }
    ],
    description: "Nilon adalah polimer sintetis pertama yang diproduksi massal (DuPont, 1935), digunakan untuk pakaian, tali, dan karpet. Terbentuk melalui polimerisasi kondensasi antara diamina dan diasam, menghasilkan ikatan amida dan air sebagai produk sampingan. Nilon kuat, elastis, dan tahan lama.",
    example: "Stoking nilon yang ditemukan pada 1939 menjadi sensasi karena jauh lebih tahan lama daripada stoking sutra, sekaligus lebih murah."
  },
  {
    name: "Super Glue (Sianoakrilat)",
    tag: ["Polimer", "Adhesif"],
    formula: "$$n\\,CH_2{=}C(CN)COOR \\xrightarrow{H_2O} \\text{poli(sianoakrilat)}$$",
    variables: [
      { symbol: "$CH_2{=}C(CN)COOR$", meaning: "monomer sianoakrilat (R = alkil)" },
      { symbol: "$H_2O$", meaning: "uap air dari udara sebagai pemicu" }
    ],
    description: "Lem super (super glue) mengeras dalam hitungan detik karena monomer sianoakrilat berpolimerisasi dengan sangat cepat ketika bersentuhan dengan uap air di udara atau permukaan benda. Ikatan yang terbentuk sangat kuat dan tahan terhadap banyak pelarut, menjadikannya perekat serbaguna untuk rumah tangga dan industri.",
    example: "Satu tetes lem super dapat menahan beban hingga $100$ kg per sentimeter persegi setelah mengeras sempurna dalam $24$ jam."
  },
  {
    name: "Vulkanisasi Karet",
    tag: ["Polimer", "Material"],
    formula: "$$\\text{Karet mentah} + S_8 \\xrightarrow{150\\ ^\\circ C} \\text{karet tervulkanisasi}$$",
    variables: [
      { symbol: "$\\text{Karet mentah}$", meaning: "poliisoprena (lateks alami)" },
      { symbol: "$S_8$", meaning: "belerang sebagai agen vulkanisasi" }
    ],
    description: "Vulkanisasi adalah proses pemanasan karet alam dengan belerang untuk membentuk ikatan silang antar rantai polimer. Proses ini mengubah lateks yang lengket dan lemah menjadi karet yang elastis, kuat, dan tahan terhadap suhu serta pelarut. Ditemukan Charles Goodyear pada 1839 dan menjadi fondasi industri ban modern.",
    example: "Ban mobil modern mengandung sekitar $2\\%$ belerang yang membentuk ikatan silang dalam karet, memberikan elastisitas dan kekuatan yang dibutuhkan untuk menahan gesekan jalan."
  },
  {
    name: "Tinta Printer (Pigmen)",
    tag: ["Kimia Terapan", "Tinta"],
    description: "Tinta printer tersusun dari pigmen atau zat warna, pelarut, dan aditif. Pada printer inkjet, tinta biasanya berbasis air dengan pigmen halus; pada printer laser, toner berupa bubuk pigmen yang menempel secara elektrostatik kemudian dilelehkan oleh panas. Warna dasar CMYK (cyan, magenta, yellow, key/black) dicampur untuk menghasilkan berbagai warna.",
    example: "Satu kartrid tinta printer inkjet standar berisi sekitar $5$ mL tinta, cukup untuk mencetak sekitar $200$ halaman teks."
  },
  {
    name: "Klorinasi Air Minum",
    tag: ["Kimia Lingkungan", "Kesehatan"],
    formula: "$$Cl_2 + H_2O \\rightarrow HOCl + HCl$$",
    variables: [
      { symbol: "$Cl_2$", meaning: "gas klorin yang dilarutkan" },
      { symbol: "$HOCl$", meaning: "asam hipoklorit, disinfektan aktif" },
      { symbol: "$HCl$", meaning: "asam klorida" }
    ],
    description: "Klorinasi air minum adalah metode desinfeksi paling umum di dunia. Klorin yang dilarutkan dalam air membentuk asam hipoklorit ($HOCl$) yang mampu membunuh bakteri, virus, dan parasit penyebab penyakit seperti kolera dan tifus. Metode ini telah menyelamatkan jutaan nyawa sejak awal abad ke-20.",
    example: "PDAM menambahkan klorin hingga kadar $0{,}2$–$0{,}5$ mg/L pada air yang didistribusikan, cukup untuk membunuh patogen namun aman untuk dikonsumsi."
  },
  {
    name: "Filter Air (Ion Exchange)",
    tag: ["Kimia Lingkungan", "Pengolahan Air"],
    formula: "$$2R{-}SO_3^-Na^+ + Ca^{2+} \\rightarrow (R{-}SO_3^-)_2Ca^{2+} + 2Na^+$$",
    variables: [
      { symbol: "$R{-}SO_3^-Na^+$", meaning: "resin penukar ion bermuatan natrium" },
      { symbol: "$Ca^{2+}$", meaning: "ion kalsium penyebab air sadah" }
    ],
    description: "Filter pelunak air menggunakan resin penukar ion untuk menggantikan ion kalsium ($Ca^{2+}$) dan magnesium ($Mg^{2+}$) penyebab kesadahan dengan ion natrium ($Na^+$) yang lebih lembut. Resin dapat diregenerasi dengan larutan garam pekat, sehingga dapat digunakan berulang kali selama bertahun-tahun.",
    example: "Air sumur dengan kesadahan $300$ ppm setelah melewati filter ion exchange turun menjadi kurang dari $50$ ppm, sehingga lebih aman untuk pemanas air dan mesin cuci."
  },
  {
    name: "Masker Karbon Aktif (Adsorpsi)",
    tag: ["Kimia Lingkungan", "Keselamatan"],
    description: "Karbon aktif adalah bentuk karbon dengan pori-pori sangat kecil yang memberikan luas permukaan sangat besar (hingga $1000\\ m^2$ per gram). Masker dan filter udara menggunakan karbon aktif untuk menyerap molekul gas dan senyawa organik volatil (VOC) melalui gaya Van der Waals, menjernihkan udara yang dihirup.",
    example: "Satu gram karbon aktif memiliki luas permukaan setara dengan lapangan sepak bola, cukup untuk menyerap berbagai gas beracun dalam masker gas darurat."
  },
  {
    name: "Pemadam Api CO2",
    tag: ["Kimia Keselamatan", "Kebakaran"],
    description: "Pemadam api CO2 memadamkan api dengan dua mekanisme: menyesakkan api dari oksigen (karena CO2 lebih berat daripada udara) dan menurunkan suhu (karena CO2 mengembang sangat dingin saat keluar dari tabung bertekanan). Sangat cocok untuk memadamkan api listrik dan cairan mudah terbakar karena tidak meninggalkan residu.",
    example: "Pemadam api CO2 ukuran $5$ kg dapat memadamkan api kecil di panel listrik dalam hitungan detik tanpa meninggalkan sisa yang merusak peralatan elektronik."
  },
  {
    name: "Pupuk Urea (CO(NH2)2)",
    tag: ["Kimia Pertanian", "Agrokimia"],
    formula: "$$2NH_3 + CO_2 \\xrightarrow{150\\ ^\\circ C,\\ 150\\ atm} CO(NH_2)_2 + H_2O$$",
    variables: [
      { symbol: "$NH_3$", meaning: "amonia dari proses Haber-Bosch" },
      { symbol: "$CO_2$", meaning: "karbon dioksida" },
      { symbol: "$CO(NH_2)_2$", meaning: "urea, pupuk nitrogen" }
    ],
    description: "Urea adalah pupuk nitrogen dengan kandungan N tertinggi ($46\\%$), sehingga paling efisien untuk meningkatkan hasil panen. Diproduksi dari amonia dan karbon dioksida melalui proses Bosch-Meiser. Di dalam tanah, urea dihidrolisis oleh enzim urease menjadi amonium dan karbon dioksida yang dapat diserap tanaman.",
    example: "Satu hektar sawah membutuhkan sekitar $200$–$300$ kg urea per musim tanam, menyumbang sebagian besar kebutuhan nitrogen tanaman padi."
  },
  {
    name: "Pupuk NPK (Campuran)",
    tag: ["Kimia Pertanian", "Agrokimia"],
    description: "Pupuk NPK adalah pupuk majemuk yang menyediakan tiga unsur hara utama tanaman sekaligus: nitrogen (N), fosfor (P), dan kalium (K). Perbandingan N:P:K disesuaikan dengan fase pertumbuhan tanaman — misalnya NPK 16:16:16 untuk pertumbuhan umum, atau NPK 12:12:17:2 untuk tanaman buah. Penggunaan pupuk NPK jauh lebih efisien dibandingkan pemberian pupuk tunggal secara terpisah.",
    example: "Pupuk NPK 15:15:15 yang dijual di toko pertanian berarti mengandung $15\\%$ nitrogen, $15\\%$ fosfor (sebagai $P_2O_5$), dan $15\\%$ kalium (sebagai $K_2O$)."
  },
  {
    name: "Parfum (Senyawa Ester)",
    tag: ["Kimia Organik", "Kosmetik"],
    formula: "$$R{-}COOH + R'{-}OH \\xrightarrow{H^+} R{-}COO{-}R' + H_2O$$",
    variables: [
      { symbol: "$R{-}COOH$", meaning: "asam karboksilat (bau menyengat)" },
      { symbol: "$R'{-}OH$", meaning: "alkohol" },
      { symbol: "$R{-}COO{-}R'$", meaning: "ester dengan aroma harum" }
    ],
    description: "Aroma parfum berasal dari senyawa ester, yang terbentuk dari reaksi esterifikasi antara asam karboksilat dan alkohol. Setiap ester memiliki aroma khas — misalnya isoamil asetat beraroma pisang, etil butirat beraroma nanas, dan benzil asetat beraroma melati. Parfum modern mencampur puluhan hingga ratusan ester untuk menciptakan aroma unik.",
    example: "Parfum mewah bisa mengandung lebih dari $100$ senyawa ester berbeda, masing-masing memberi nuansa aroma (floral, woody, citrus) yang berbeda."
  },
  {
    name: "Kembang Api (Warna Nyala)",
    tag: ["Kimia Anorganik", "Piroteknik"],
    formula: "$$\\text{Garam logam} + \\text{oksidator} \\xrightarrow{\\text{panas}} \\text{nyala berwarna}$$",
    variables: [
      { symbol: "$\\text{Garam logam}$", meaning: "senyawa logam pemberi warna" },
      { symbol: "$\\text{Oksidator}$", meaning: "kalium nitrat atau kalium klorat" }
    ],
    description: "Warna kembang api berasal dari emisi cahaya oleh atom logam yang tereksitasi panas. Setiap logam memberikan warna khas: stronsium (merah), barium (hijau), tembaga (biru), natrium (kuning), dan kalium (ungu). Oksidator seperti kalium nitrat menyediakan oksigen agar pembakaran berlangsung cepat dan terang.",
    example: "Kembang api merah menggunakan garam stronsium nitrat, sedangkan kembang api hijau menggunakan barium nitrat — setiap warna memerlukan suhu nyala yang berbeda untuk tampil optimal."
  },
  {
    name: "Fotografi (Perak Halida)",
    tag: ["Kimia Analitik", "Fotografi"],
    formula: "$$2AgBr \\xrightarrow{cahaya} 2Ag + Br_2$$",
    variables: [
      { symbol: "$AgBr$", meaning: "perak bromida pada film fotografi" },
      { symbol: "$Ag$", meaning: "perak logam yang terbentuk saat terpapar cahaya" }
    ],
    description: "Fotografi film tradisional menggunakan garam perak halida (perak bromida, klorida, atau iodida) yang sensitif terhadap cahaya. Saat terpapar cahaya, sebagian ion perak tereduksi menjadi logam perak, membentuk gambar laten. Proses pencucian (development) memperkuat gambar ini, sedangkan fixer menghentikan reaksi lebih lanjut.",
    example: "Satu lembar film 35 mm mengandung miliaran kristal perak bromida, masing-masing dapat menangkap foton dan berkontribusi pada detail gambar akhir."
  },
  {
    name: "Korosi Besi (Karat)",
    tag: ["Elektrokimia", "Material"],
    formula: "$$4Fe + 3O_2 + 6H_2O \\rightarrow 4Fe(OH)_3 \\rightarrow 2Fe_2O_3 \\cdot nH_2O$$",
    variables: [
      { symbol: "$Fe$", meaning: "besi logam" },
      { symbol: "$O_2$", meaning: "oksigen dari udara" },
      { symbol: "$H_2O$", meaning: "air sebagai medium" },
      { symbol: "$Fe_2O_3 \\cdot nH_2O$", meaning: "karat (besi oksida terhidrasi)" }
    ],
    description: "Karat terbentuk melalui reaksi elektrokimia antara besi, oksigen, dan air. Besi teroksidasi menjadi ion $Fe^{2+}$, kemudian teroksidasi lebih lanjut dan mengendap sebagai besi oksida terhidrasi berwarna coklat kemerahan. Karat bersifat porous sehingga tidak melindungi besi di bawahnya, menyebabkan korosi berlanjut hingga logam habis.",
    example: "Jembatan baja tanpa perlindungan dapat kehilangan kekuatan hingga $10\\%$ dalam $10$ tahun akibat korosi, itulah pentingnya pelapisan cat atau galvanisasi seng."
  }
];
