var data = [
  {
    name: "Pembakaran Metana",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$CH_4 + 2O_2 \\xrightarrow{\\text{api}} CO_2 + 2H_2O$$",
    type: "Eksotermik",
    conditions: "Percikan api, oksigen berlebih",
    description: "Pembakaran sempurna metana menghasilkan karbon dioksida dan uap air. Reaksi ini melepaskan energi panas yang besar dan merupakan reaksi utama pada kompor gas rumah tangga. Ketika oksigen tidak mencukupi, pembakaran tidak sempurna dan menghasilkan karbon monoksida (CO) yang berbahaya.",
    observable: [
      "Api berwarna biru",
      "Panas terasa (eksotermik)",
      "Terdapat uap air pada permukaan dingin",
      "Tidak ada asap jika pembakaran sempurna"
    ],
    application: "Bahan bakar kompor gas, pemanas ruangan, dan pembangkit listrik tenaga gas."
  },
  {
    name: "Sintesis Amonia (Haber-Bosch)",
    tag: ["Sintesis", "Kesetimbangan", "Industri"],
    equation: "$$N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g) \\quad \\Delta H = -92\\ \\text{kJ/mol}$$",
    type: "Eksotermik",
    conditions: "Suhu 400–500 °C, tekanan 150–300 atm, katalis besi (Fe)",
    description: "Proses Haber-Bosch mereaksikan gas nitrogen dan hidrogen menjadi amonia dengan bantuan katalis besi. Reaksi ini bersifat kesetimbangan (reversibel) dan eksotermik. Karena jumlah mol gas berkurang, tekanan tinggi menggeser kesetimbangan ke arah produk sesuai Prinsip Le Chatelier.",
    observable: [
      "Gas amonia berbau tajam menyengat",
      "Konversi tidak pernah mencapai 100% (reaksi kesetimbangan)",
      "Suhu optimum kompromi antara laju dan hasil"
    ],
    application: "Produksi pupuk urea dan ZA, bahan baku asam nitrat, dan refrigeran industri."
  },
  {
    name: "Pembakaran Etanol",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$C_2H_5OH + 3O_2 \\xrightarrow{\\text{api}} 2CO_2 + 3H_2O$$",
    type: "Eksotermik",
    conditions: "Percikan api, oksigen berlebih",
    description: "Pembakaran sempurna etanol menghasilkan karbon dioksida dan uap air. Etanol sering digunakan sebagai bahan bakar alternatif (bioetanol) karena menghasilkan pembakaran yang lebih bersih dibandingkan bensin, dengan emisi polutan yang lebih rendah.",
    observable: [
      "Api berwarna biru terang",
      "Panas terasa (eksotermik)",
      "Uap air terbentuk pada permukaan dingin",
      "Tidak menghasilkan jelaga"
    ],
    application: "Bahan bakar bioetanol, spiritus, bahan bakar kendaraan flex-fuel, dan laboratorium."
  },
  {
    name: "Pembakaran Propana (LPG)",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$C_3H_8 + 5O_2 \\xrightarrow{\\text{api}} 3CO_2 + 4H_2O$$",
    type: "Eksotermik",
    conditions: "Percikan api, oksigen berlebih",
    description: "Pembakaran sempurna propana menghasilkan karbon dioksida dan uap air. Propana adalah komponen utama LPG yang digunakan sebagai bahan bakar rumah tangga. Pembakaran sempurna menghasilkan nyala biru tanpa asap.",
    observable: [
      "Api biru bersih",
      "Panas tinggi (eksotermik)",
      "Uap air terbentuk pada permukaan dingin",
      "Tidak ada jelaga"
    ],
    application: "Bahan bakar tabung LPG rumah tangga, kompor portabel, dan pemanas."
  },
  {
    name: "Pembakaran Oktana (Bensin)",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$2C_8H_{18} + 25O_2 \\xrightarrow{\\text{api}} 16CO_2 + 18H_2O$$",
    type: "Eksotermik",
    conditions: "Percikan api busi, tekanan tinggi",
    description: "Pembakaran sempurna oktana (komponen utama bensin) menghasilkan karbon dioksida dan uap air. Reaksi ini menjadi dasar mesin pembakaran dalam kendaraan. Pembakaran tidak sempurna menghasilkan polutan seperti CO dan partikulat.",
    observable: [
      "Ledakan pembakaran di dalam silinder mesin",
      "Panas tinggi (eksotermik)",
      "Gas buang mengandung CO₂ dan H₂O",
      "Kadang terbentuk jelaga jika tidak sempurna"
    ],
    application: "Mesin bensin kendaraan bermotor, generator, dan mesin pemotong rumput."
  },
  {
    name: "Fotosintesis",
    tag: ["Biokimia", "Redoks"],
    equation: "$$6CO_2 + 6H_2O \\xrightarrow{\\text{cahaya, klorofil}} C_6H_{12}O_6 + 6O_2$$",
    type: "Endotermik",
    conditions: "Cahaya Matahari, klorofil, suhu optimum",
    description: "Proses kimia paling penting di Bumi, di mana tumbuhan mengubah karbon dioksida dan air menjadi glukosa dan oksigen menggunakan energi cahaya Matahari. Reaksi ini bersifat endotermik karena membutuhkan energi cahaya, dan menjadi sumber utama oksigen atmosfer.",
    observable: [
      "Tumbuhan melepaskan gelembung oksigen di air",
      "Daun tampak hijau karena klorofil",
      "Membutuhkan cahaya Matahari"
    ],
    application: "Produksi oksigen atmosfer, dasar rantai makanan, dan pertanian."
  },
  {
    name: "Respirasi Seluler",
    tag: ["Biokimia", "Redoks"],
    equation: "$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{energi (ATP)}$$",
    type: "Eksotermik",
    conditions: "Kehadiran oksigen, enzim dalam sel",
    description: "Proses kebalikan fotosintesis yang terjadi di dalam mitokondria sel. Glukosa dipecah dengan bantuan oksigen untuk menghasilkan ATP, karbon dioksida, dan air. Reaksi ini menjadi sumber energi utama bagi seluruh aktivitas tubuh makhluk hidup aerobik.",
    observable: [
      "Pelepasan energi (ATP)",
      "Pernapasan mengeluarkan CO₂ dan H₂O",
      "Panas tubuh dihasilkan"
    ],
    application: "Metabolisme energi tubuh, pernapasan, dan produksi panas tubuh."
  },
  {
    name: "Fermentasi Alkohol",
    tag: ["Biokimia", "Fermentasi"],
    equation: "$$C_6H_{12}O_6 \\xrightarrow{\\text{ragi}} 2C_2H_5OH + 2CO_2$$",
    type: "Eksotermik",
    conditions: "Ragi (Saccharomyces cerevisiae), suhu 25–30 °C, tanpa oksigen",
    description: "Fermentasi glukosa oleh ragi menghasilkan etanol dan karbon dioksida. Proses ini telah digunakan ribuan tahun untuk membuat roti, bir, anggur, dan tapai. Pada pembuatan roti, CO₂ yang dihasilkan mengembangkan adonan, sedangkan etanol menguap saat pemanggangan.",
    observable: [
      "Gelembung gas CO₂ muncul",
      "Bau alkohol tercium",
      "Adonan roti mengembang",
      "Suhu sedikit naik (eksotermik)"
    ],
    application: "Industri roti, minuman fermentasi (bir, anggur), dan bioetanol."
  },
  {
    name: "Netralisasi Asam Klorida dan Natrium Hidroksida",
    tag: ["Asam-Basa", "Netralisasi"],
    equation: "$$HCl + NaOH \\rightarrow NaCl + H_2O$$",
    type: "Eksotermik",
    conditions: "Larutan encer, suhu kamar",
    description: "Reaksi netralisasi klasik antara asam kuat dan basa kuat yang menghasilkan garam dan air. Reaksi ini bersifat eksotermik dan menjadi dasar titrasi asam-basa. Hasil akhirnya adalah larutan garam netral dengan pH sekitar 7.",
    observable: [
      "Panas terasa (eksotermik)",
      "pH mendekati 7",
      "Indikator berubah warna pada titik ekuivalen",
      "Tidak ada gelembung gas"
    ],
    application: "Titrasi asam-basa, penetralan limbah, dan produksi garam meja."
  },
  {
    name: "Seng dengan Asam Sulfat Encer",
    tag: ["Redoks", "Logam-Asam"],
    equation: "$$Zn + H_2SO_4 \\rightarrow ZnSO_4 + H_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Asam sulfat encer, suhu kamar",
    description: "Seng bereaksi dengan asam sulfat encer menghasilkan seng sulfat dan gas hidrogen. Reaksi ini merupakan contoh reaksi redoks di mana seng teroksidasi menjadi Zn²⁺ dan ion H⁺ tereduksi menjadi gas H₂. Gas hidrogen yang dihasilkan dapat diuji dengan nyala api yang menghasilkan bunyi 'pop'.",
    observable: [
      "Gelembung gas H₂ muncul",
      "Logam seng larut perlahan",
      "Bunyi 'pop' saat didekatkan api",
      "Larutan menjadi hangat"
    ],
    application: "Produksi gas hidrogen di laboratorium dan demonstrasi reaksi redoks."
  },
  {
    name: "Seng dengan Asam Klorida",
    tag: ["Redoks", "Logam-Asam"],
    equation: "$$Zn + 2HCl \\rightarrow ZnCl_2 + H_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Asam klorida encer, suhu kamar",
    description: "Seng bereaksi dengan asam klorida menghasilkan seng klorida dan gas hidrogen. Reaksi ini serupa dengan reaksi seng dengan asam sulfat, menunjukkan sifat khas logam yang berada di atas hidrogen dalam deret aktivitas. Gelembung gas H₂ terbentuk cukup cepat pada suhu kamar.",
    observable: [
      "Gelembung gas H₂ muncul cepat",
      "Logam seng larut",
      "Larutan menghangat",
      "Gas dapat dibakar dengan bunyi pop"
    ],
    application: "Uji logam aktif, produksi H₂ skala laboratorium, dan pembersihan logam."
  },
  {
    name: "Reaksi Termit (Aluminium + Besi Oksida)",
    tag: ["Redoks", "Piroteknik"],
    equation: "$$2Al + Fe_2O_3 \\xrightarrow{\\text{panas}} Al_2O_3 + 2Fe$$",
    type: "Sangat Eksotermik",
    conditions: "Pemicu panas tinggi (magnesium strip), tanpa air",
    description: "Reaksi termit adalah reaksi redoks sangat eksotermik di mana aluminium mereduksi besi oksida menjadi besi cair. Suhu mencapai sekitar 2500 °C, cukup untuk melelehkan besi. Digunakan untuk pengelasan rel kereta api dan aplikasi militer.",
    observable: [
      "Cahaya sangat terang (menyilaukan)",
      "Percikan api dan asap putih",
      "Besi cair dihasilkan",
      "Suhu ekstrem (~2500 °C)"
    ],
    application: "Pengelasan rel kereta api, pembakaran logam, dan granat termit militer."
  },
  {
    name: "Natrium dengan Air",
    tag: ["Redoks", "Logam Alkali"],
    equation: "$$2Na + 2H_2O \\rightarrow 2NaOH + H_2\\uparrow$$",
    type: "Sangat Eksotermik",
    conditions: "Air, suhu kamar",
    description: "Natrium bereaksi hebat dengan air menghasilkan natrium hidroksida dan gas hidrogen. Reaksi ini sangat eksotermik sehingga gas H₂ yang terbentuk dapat menyala atau meledak. Menunjukkan sifat khas logam alkali yang sangat reaktif.",
    observable: [
      "Natrium bergerak acak di permukaan air",
      "Gelembung gas H₂ terbentuk",
      "Nyala api kuning kadang muncul",
      "Larutan menjadi basa (fenolftalein merah)"
    ],
    application: "Demonstrasi reaktivitas logam alkali dan produksi NaOH di laboratorium."
  },
  {
    name: "Kalium dengan Air",
    tag: ["Redoks", "Logam Alkali"],
    equation: "$$2K + 2H_2O \\rightarrow 2KOH + H_2\\uparrow$$",
    type: "Sangat Eksotermik",
    conditions: "Air, suhu kamar",
    description: "Kalium bereaksi lebih hebat daripada natrium ketika bersentuhan dengan air. Kalium langsung terbakar dengan nyala ungu (khas kalium) karena panas reaksi yang sangat tinggi. Reaksi ini menghasilkan kalium hidroksida dan gas hidrogen.",
    observable: [
      "Nyala api ungu (khas kalium)",
      "Ledakan kecil",
      "Gelembung H₂ cepat",
      "Larutan menjadi basa"
    ],
    application: "Demonstrasi deret aktivitas logam dan sifat logam alkali."
  },
  {
    name: "Pembentukan Karat Besi",
    tag: ["Redoks", "Korosi"],
    equation: "$$4Fe + 3O_2 + 6H_2O \\rightarrow 4Fe(OH)_3 \\rightarrow 2Fe_2O_3 \\cdot nH_2O$$",
    type: "Eksotermik",
    conditions: "Kelembapan dan oksigen, waktu lama",
    description: "Karat besi terbentuk melalui reaksi elektrokimia antara besi, oksigen, dan air. Besi teroksidasi menjadi ion Fe²⁺, lalu teroksidasi lebih lanjut dan mengendap sebagai besi oksida terhidrasi berwarna cokelat kemerahan. Karat bersifat porous sehingga tidak melindungi besi di bawahnya.",
    observable: [
      "Warna cokelat kemerahan pada besi",
      "Permukaan menjadi kasar dan berpori",
      "Logam perlahan keropos",
      "Berlangsung lambat (berminggu-minggu)"
    ],
    application: "Pemahaman korosi, pencegahan dengan cat atau galvanisasi."
  },
  {
    name: "Penguraian Hidrogen Peroksida",
    tag: ["Dekomposisi", "Redoks"],
    equation: "$$2H_2O_2 \\xrightarrow{\\text{katalis}} 2H_2O + O_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Katalis (MnO₂, KI), atau cahaya, atau suhu tinggi",
    description: "Hidrogen peroksida terurai menjadi air dan gas oksigen. Reaksi ini dipercepat oleh katalis seperti mangan dioksida. Dalam tubuh, enzim katalase melakukan fungsi yang sama untuk menetralkan H₂O₂ yang bersifat racun. Dekomposisi spontan terjadi perlahan bahkan tanpa katalis.",
    observable: [
      "Gelembung gas O₂ muncul",
      "Suhu naik (eksotermik)",
      "Busanya banyak jika katalis ditambahkan",
      "Gas O₂ dapat menyalakan bara api"
    ],
    application: "Antiseptik luka, pemutih rambut, dan uji katalis."
  },
  {
    name: "Penguraian Kalsium Karbonat",
    tag: ["Dekomposisi", "Termal"],
    equation: "$$CaCO_3 \\xrightarrow{\\Delta} CaO + CO_2\\uparrow$$",
    type: "Endotermik",
    conditions: "Pemanasan tinggi (~900 °C)",
    description: "Kalsium karbonat (batu kapur) terurai menjadi kalsium oksida (kapur tohor) dan karbon dioksida saat dipanaskan pada suhu tinggi. Reaksi ini adalah dasar industri semen dan pembuatan kapur. Bersifat endotermik karena membutuhkan panas.",
    observable: [
      "Gas CO₂ keluar (mengeruhkan air kapur)",
      "Residu putih (CaO) terbentuk",
      "Butuh panas terus-menerus",
      "Batu kapur kehilangan massa"
    ],
    application: "Industri semen, produksi kapur tohor, dan pembuatan kaca."
  },
  {
    name: "Penguraian Natrium Bikarbonat",
    tag: ["Dekomposisi", "Termal"],
    equation: "$$2NaHCO_3 \\xrightarrow{\\Delta} Na_2CO_3 + H_2O + CO_2\\uparrow$$",
    type: "Endotermik",
    conditions: "Pemanasan (~100 °C)",
    description: "Natrium bikarbonat (soda kue) terurai saat dipanaskan menghasilkan natrium karbonat, air, dan karbon dioksida. Gas CO₂ yang dihasilkan mengembangkan adonan kue. Reaksi ini menjadi dasar penggunaan soda kue sebagai pengembang pada pembuatan roti dan kue.",
    observable: [
      "Gas CO₂ menggelembungkan adonan",
      "Warna putih berubah kekuningan jika terlalu panas",
      "Butuh panas",
      "Residu basa (Na₂CO₃)"
    ],
    application: "Pengembang kue, pemadam api dapur (dry powder), dan antasida."
  },
  {
    name: "Penguraian Kalium Klorat",
    tag: ["Dekomposisi", "Redoks"],
    equation: "$$2KClO_3 \\xrightarrow{\\text{MnO}_2,\\ \\Delta} 2KCl + 3O_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Pemanasan dengan katalis MnO₂",
    description: "Kalium klorat terurai menjadi kalium klorida dan gas oksigen saat dipanaskan dengan katalis mangan dioksida. Ini adalah salah satu metode laboratorium untuk menghasilkan gas oksigen murni. Reaksi sangat eksotermik dan dapat berbahaya jika tidak dikontrol.",
    observable: [
      "Gas O₂ keluar cepat",
      "Bara api menyala terang saat diuji",
      "Reaksi berlangsung hebat",
      "Residu putih KCl"
    ],
    application: "Produksi oksigen laboratorium, korek api, dan kembang api."
  },
  {
    name: "Cuka dengan Soda Kue",
    tag: ["Asam-Basa", "Gas"],
    equation: "$$CH_3COOH + NaHCO_3 \\rightarrow CH_3COONa + H_2O + CO_2\\uparrow$$",
    type: "Endotermik",
    conditions: "Suhu kamar",
    description: "Asam asetat (cuka) bereaksi dengan natrium bikarbonat (soda kue) menghasilkan natrium asetat, air, dan karbon dioksida. Reaksi ini menghasilkan letupan busa yang khas dan sering digunakan sebagai pengganti baking powder dalam resep, serta demonstrasi gunung meletus di sekolah.",
    observable: [
      "Busa/letupan gas CO₂",
      "Bunyi mendesis",
      "Suhu sedikit turun (endotermik)",
      "Bau cuka berkurang"
    ],
    application: "Pengganti baking powder, pembersih alami, dan demonstrasi sains."
  },
  {
    name: "Antasida Menetralkan Asam Lambung",
    tag: ["Asam-Basa", "Farmasi"],
    equation: "$$CaCO_3 + 2HCl \\rightarrow CaCl_2 + H_2O + CO_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Lambung (suhu tubuh, pH rendah)",
    description: "Kalsium karbonat dalam antasida menetralkan kelebihan asam klorida di lambung menghasilkan kalsium klorida, air, dan karbon dioksida. Reaksi ini menaikkan pH lambung, mengurangi rasa perih akibat iritasi dinding lambung. Efek sampingnya adalah sendawa karena gas CO₂.",
    observable: [
      "Rasa perih berkurang",
      "Kadang disertai sendawa",
      "pH lambung naik",
      "Gelembung kecil di lambung"
    ],
    application: "Obat maag dan gangguan asam lambung."
  },
  {
    name: "Reaksi Saponifikasi (Pembuatan Sabun)",
    tag: ["Organik", "Esterifikasi"],
    equation: "$$C_3H_5(OOCR)_3 + 3NaOH \\xrightarrow{\\Delta} C_3H_5(OH)_3 + 3RCOONa$$",
    type: "Eksotermik",
    conditions: "Pemanasan, basa kuat (NaOH atau KOH)",
    description: "Trigliserida (lemak atau minyak) bereaksi dengan basa kuat menghasilkan gliserol dan garam asam lemak (sabun). Proses ini disebut saponifikasi dan telah digunakan ribuan tahun untuk membuat sabun. Sabun yang dihasilkan memiliki ekor hidrofobik dan kepala hidrofilik.",
    observable: [
      "Campuran mengental seperti pasta",
      "Busa muncul saat diaduk",
      "Bau khas sabun",
      "Larutan menjadi basa"
    ],
    application: "Industri sabun mandi, sabun cuci, dan gliserol."
  },
  {
    name: "Esterifikasi (Pembuatan Ester Beraroma)",
    tag: ["Organik", "Esterifikasi"],
    equation: "$$CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O$$",
    type: "Endotermik",
    conditions: "Katalis asam (H₂SO₄ pekat), pemanasan",
    description: "Asam karboksilat bereaksi dengan alkohol menghasilkan ester dan air, dengan katalis asam sulfat pekat. Reaksi bersifat reversibel dan berlangsung lambat pada suhu kamar. Ester yang dihasilkan memiliki aroma khas buah-buahan, sehingga banyak digunakan dalam parfum dan perisa makanan.",
    observable: [
      "Aroma harum buah muncul",
      "Larutan memisah menjadi dua lapisan",
      "Reaksi lambat, butuh pemanasan",
      "Katalis asam sulfat diperlukan"
    ],
    application: "Industri parfum, perisa makanan, dan pelarut organik."
  },
  {
    name: "Substitusi Metana dengan Klorin",
    tag: ["Organik", "Substitusi"],
    equation: "$$CH_4 + Cl_2 \\xrightarrow{\\text{UV}} CH_3Cl + HCl$$",
    type: "Eksotermik",
    conditions: "Cahaya ultraviolet, gas klorin",
    description: "Metana bereaksi dengan gas klorin di bawah sinar UV melalui mekanisme radikal bebas, menghasilkan klorometana dan asam klorida. Reaksi ini dapat berlanjut menghasilkan diklorometana, triklorometana (kloroform), dan karbon tetraklorida. Merupakan contoh reaksi substitusi pada alkana.",
    observable: [
      "Gas HCl terbentuk (asap putih di udara lembap)",
      "Bau khas kloroform",
      "Butuh cahaya UV",
      "Campuran produk bertingkat"
    ],
    application: "Produksi pelarut organik, kloroform, dan senyawa klorometana."
  },
  {
    name: "Adisi Bromin pada Etena",
    tag: ["Organik", "Adisi"],
    equation: "$$C_2H_4 + Br_2 \\rightarrow C_2H_4Br_2$$",
    type: "Eksotermik",
    conditions: "Suhu kamar, larutan Br₂ dalam CCl₄",
    description: "Etena (alkena) mengalami reaksi adisi dengan bromin menghasilkan 1,2-dibromoetana. Warna merah-cokelat bromin memudar saat reaksi berlangsung, yang menjadi uji khas untuk ikatan rangkap. Reaksi ini tidak terjadi pada alkana, sehingga dapat digunakan untuk membedakan alkana dan alkena.",
    observable: [
      "Warna merah-cokelat Br₂ memudar",
      "Larutan menjadi tidak berwarna",
      "Tidak ada gas dihasilkan",
      "Reaksi cepat pada suhu kamar"
    ],
    application: "Uji ikatan rangkap pada alkena dan sintesis senyawa dibromo."
  },
  {
    name: "Adisi Bromin pada Asetilen",
    tag: ["Organik", "Adisi"],
    equation: "$$C_2H_2 + 2Br_2 \\rightarrow C_2H_2Br_4$$",
    type: "Eksotermik",
    conditions: "Suhu kamar, Br₂ berlebih",
    description: "Asetilen (alkuna) mengalami adisi dua kali dengan bromin menghasilkan 1,1,2,2-tetrabromoetana. Karena memiliki ikatan rangkap tiga, asetilen dapat mengadisi dua molekul Br₂. Warna bromin memudar, sama seperti pada alkena tetapi membutuhkan dua kali jumlah bromin.",
    observable: [
      "Warna Br₂ memudar",
      "Butuh 2 mol Br₂ per mol asetilen",
      "Tidak ada gas dihasilkan",
      "Reaksi bertahap (adisi ganda)"
    ],
    application: "Uji alkuna dan sintesis senyawa tetrabromo."
  },
  {
    name: "Polimerisasi Etilena (Pembentukan Polietilen)",
    tag: ["Polimerisasi", "Adisi"],
    equation: "$$n\\,CH_2{=}CH_2 \\xrightarrow{\\text{katalis}} (\\text{–}CH_2\\text{–}CH_2\\text{–})_n$$",
    type: "Eksotermik",
    conditions: "Katalis Ziegler-Natta, tekanan dan suhu terkontrol",
    description: "Etilena (monomer) bergabung membentuk polietilena (polimer) melalui polimerisasi adisi. Tidak ada produk sampingan karena ikatan rangkap terbuka dan membentuk rantai panjang. Polietilena adalah plastik paling banyak diproduksi di dunia.",
    observable: [
      "Monomer gas berubah menjadi padatan plastik",
      "Tidak ada produk sampingan",
      "Suhu naik (eksotermik)",
      "Produk tidak larut air"
    ],
    application: "Produksi kantong plastik, botol, dan kemasan makanan."
  },
  {
    name: "Polimerisasi Kondensasi Nilon-6,6",
    tag: ["Polimerisasi", "Kondensasi"],
    equation: "$$n\\,H_2N{-}(CH_2)_6{-}NH_2 + n\\,HOOC{-}(CH_2)_4{-}COOH \\rightarrow \\text{nilon-6,6} + 2n\\,H_2O$$",
    type: "Endotermik",
    conditions: "Pemanasan, kondensasi",
    description: "Heksametilendiamina (diamina) bereaksi dengan asam adipat (diasam) melalui polimerisasi kondensasi membentuk nilon-6,6 dan air sebagai produk sampingan. Nilon adalah serat sintetis pertama yang diproduksi massal (DuPont, 1935) dan menjadi fondasi industri tekstil modern.",
    observable: [
      "Terbentuk lapisan polimer di antarmuka",
      "Air sebagai produk sampingan",
      "Serat kuat dan elastis",
      "Reaksi antarmuka dua fase"
    ],
    application: "Produksi serat tekstil, tali, karpet, dan komponen otomotif."
  },
  {
    name: "Pembakaran Belerang",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$S + O_2 \\xrightarrow{\\text{api}} SO_2$$",
    type: "Eksotermik",
    conditions: "Percikan api, oksigen",
    description: "Belerang terbakar dalam oksigen menghasilkan gas sulfur dioksida dengan nyala biru yang khas. SO₂ yang dihasilkan memiliki bau menyengat dan menjadi bahan baku utama pembuatan asam sulfat melalui proses kontak. Reaksi ini juga bertanggung jawab atas hujan asam di atmosfer.",
    observable: [
      "Nyala api biru",
      "Gas berbau menyengat (SO₂)",
      "Asap putih tipis",
      "Panas terasa"
    ],
    application: "Produksi asam sulfat, vulkanisasi karet, dan fungisida."
  },
  {
    name: "Pembakaran Karbon",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$C + O_2 \\xrightarrow{\\text{api}} CO_2$$",
    type: "Eksotermik",
    conditions: "Percikan api, oksigen berlebih",
    description: "Karbon (dalam bentuk arang, grafit, atau intan) terbakar dalam oksigen menghasilkan karbon dioksida. Reaksi ini menjadi dasar pembakaran bahan bakar fosil dan menjadi sumber energi utama peradaban manusia. Jika oksigen terbatas, hasilnya adalah CO yang beracun.",
    observable: [
      "Bara api merah-kuning",
      "Panas tinggi (eksotermik)",
      "Gas CO₂ tidak berwarna dan tidak berbau",
      "Arang menjadi abu"
    ],
    application: "Bahan bakar arang, pembakaran batu bara, dan proses metalurgi."
  },
  {
    name: "Pembakaran Hidrogen",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$2H_2 + O_2 \\xrightarrow{\\text{api}} 2H_2O$$",
    type: "Sangat Eksotermik",
    conditions: "Percikan api atau katalis",
    description: "Hidrogen terbakar dalam oksigen menghasilkan air, tanpa polutan lain. Reaksi ini sangat eksotermik dan telah lama dikenal sebagai 'reaksi ledakan hidrogen' karena dapat menghasilkan ledakan dahsyat jika rasio gas tidak dikontrol. Menjadi dasar teknologi sel bahan bakar hidrogen.",
    observable: [
      "Ledakan ringan (bunyi 'pop')",
      "Api hampir tidak terlihat di siang hari",
      "Uap air terbentuk",
      "Panas sangat tinggi"
    ],
    application: "Bahan bakar roket, sel bahan bakar hidrogen, dan balon udara."
  },
  {
    name: "Sintesis Natrium Klorida (Pembentukan Garam)",
    tag: ["Sintesis", "Redoks"],
    equation: "$$2Na + Cl_2 \\xrightarrow{\\text{panas}} 2NaCl$$",
    type: "Sangat Eksotermik",
    conditions: "Pemanasan logam natrium dalam gas klorin",
    description: "Natrium logam bereaksi hebat dengan gas klorin menghasilkan natrium klorida (garam meja). Reaksi ini sangat eksotermik dan menghasilkan nyala kuning terang. Menunjukkan pembentukan ikatan ionik antara logam alkali dan halogen.",
    observable: [
      "Nyala kuning menyilaukan",
      "Kristal putih garam terbentuk",
      "Panas hebat",
      "Bau klorin hilang setelah reaksi"
    ],
    application: "Produksi garam industri, demonstrasi ikatan ionik."
  },
  {
    name: "Pembakaran Magnesium",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$2Mg + O_2 \\xrightarrow{\\text{api}} 2MgO$$",
    type: "Sangat Eksotermik",
    conditions: "Percikan api, oksigen",
    description: "Magnesium terbakar dengan nyala putih yang sangat terang, menghasilkan magnesium oksida (serbuk putih). Cahaya yang dihasilkan sangat kuat sehingga digunakan pada flash fotografi kuno dan kembang api. Reaksi ini sangat eksotermik dan sulit dipadamkan dengan air.",
    observable: [
      "Nyala putih menyilaukan",
      "Panas sangat tinggi",
      "Serbuk putih MgO sebagai residu",
      "Sulit dipadamkan dengan air"
    ],
    application: "Kembang api, suar darurat, dan flash fotografi kuno."
  },
  {
    name: "Pembakaran Aluminium",
    tag: ["Pembakaran", "Redoks"],
    equation: "$$4Al + 3O_2 \\xrightarrow{\\text{api}} 2Al_2O_3$$",
    type: "Sangat Eksotermik",
    conditions: "Pemanasan tinggi untuk memulai",
    description: "Aluminium terbakar dalam oksigen menghasilkan aluminium oksida, membentuk lapisan pelindung yang melindungi logam di bawahnya dari korosi lebih lanjut. Lapisan oksida ini (alumina) adalah alasan aluminium sangat tahan karat. Reaksi pembakaran aluminium sangat eksotermik.",
    observable: [
      "Nyala putih terang",
      "Lapisan putih pada permukaan logam",
      "Panas tinggi",
      "Terbentuk kerak pelindung"
    ],
    application: "Anodisasi aluminium, kembang api, dan propelan roket padat."
  },
  {
    name: "Oksidasi Tembaga",
    tag: ["Redoks", "Oksidasi"],
    equation: "$$2Cu + O_2 \\xrightarrow{\\Delta} 2CuO$$",
    type: "Eksotermik",
    conditions: "Pemanasan di udara",
    description: "Tembaga teroksidasi menjadi tembaga(II) oksida hitam saat dipanaskan di udara. Reaksi ini merupakan contoh oksidasi logam oleh oksigen, dan menjadi dasar terbentuknya patina hijau pada atap tembaga (setelah reaksi lanjutan dengan CO₂ dan air).",
    observable: [
      "Warna tembaga kemerahan berubah menjadi hitam",
      "Terbentuk lapisan CuO",
      "Butuh pemanasan",
      "Panas dilepaskan"
    ],
    application: "Produksi CuO untuk katalis, pigmen, dan baterai."
  },
  {
    name: "Reduksi Besi Oksida dengan Karbon Monoksida (Blast Furnace)",
    tag: ["Redoks", "Metalurgi"],
    equation: "$$Fe_2O_3 + 3CO \\xrightarrow{1500\\ ^\\circ C} 2Fe + 3CO_2$$",
    type: "Eksotermik",
    conditions: "Suhu tinggi (~1500 °C), tanur tinggi",
    description: "Besi diekstraksi dari bijihnya (hematit) dalam blast furnace melalui reduksi oleh karbon monoksida. Reaksi ini adalah dasar industri baja global. CO dihasilkan dari pembakaran kokas, dan besi cair yang dihasilkan dikumpulkan di dasar tungku.",
    observable: [
      "Besi cair mengalir di dasar tungku",
      "Gas CO₂ keluar dari atas",
      "Suhu sangat tinggi",
      "Terak (slag) terpisah dari besi"
    ],
    application: "Produksi besi dan baja, industri metalurgi."
  },
  {
    name: "Elektrolisis Air",
    tag: ["Elektrokimia", "Dekomposisi"],
    equation: "$$2H_2O \\xrightarrow{\\text{listrik}} 2H_2 + O_2$$",
    type: "Endotermik",
    conditions: "Arus listrik DC, elektroda inert (Pt atau grafit), elektrolit (asam/basa)",
    description: "Air terurai menjadi gas hidrogen dan oksigen melalui elektrolisis. Gas H₂ dihasilkan di katoda (2 bagian) dan O₂ di anoda (1 bagian), sesuai perbandingan stoikiometri. Proses ini menyimpan energi listrik menjadi energi kimia dalam bentuk gas hidrogen.",
    observable: [
      "Gelembung gas di kedua elektroda",
      "Volume H₂ dua kali O₂",
      "Gas H₂ mudah terbakar",
      "Gas O₂ menyalakan bara api"
    ],
    application: "Produksi hidrogen hijau, pengisian sel bahan bakar, dan demonstrasi stoikiometri."
  },
  {
    name: "Elektrolisis Natrium Klorida Leleh",
    tag: ["Elektrokimia", "Dekomposisi"],
    equation: "$$2NaCl(l) \\xrightarrow{\\text{listrik}} 2Na + Cl_2\\uparrow$$",
    type: "Endotermik",
    conditions: "NaCl leleh (suhu ~800 °C), arus listrik DC",
    description: "Elektrolisis NaCl leleh (tanpa air) menghasilkan logam natrium di katoda dan gas klorin di anoda. Proses ini adalah cara utama produksi logam natrium secara industri (proses Downs). Suhu tinggi diperlukan untuk melelehkan NaCl.",
    observable: [
      "Logam natrium mengapung di permukaan",
      "Gas klorin hijau-kuning di anoda",
      "Suhu sangat tinggi",
      "Butuh listrik besar"
    ],
    application: "Produksi logam natrium dan gas klorin (proses Downs)."
  },
  {
    name: "Elektrolisis Larutan Natrium Klorida",
    tag: ["Elektrokimia", "Redoks"],
    equation: "$$2NaCl + 2H_2O \\xrightarrow{\\text{listrik}} 2NaOH + H_2\\uparrow + Cl_2\\uparrow$$",
    type: "Endotermik",
    conditions: "Larutan NaCl pekat (brine), elektroda inert",
    description: "Elektrolisis larutan NaCl (brine) menghasilkan natrium hidroksida, gas hidrogen, dan gas klorin (proses klor-alkali). Ini adalah metode utama produksi NaOH dan Cl₂ secara industri. Hasil berbeda dengan elektrolisis NaCl leleh karena adanya air.",
    observable: [
      "Gas H₂ di katoda",
      "Gas Cl₂ (kuning-hijau) di anoda",
      "Larutan menjadi basa (NaOH)",
      "Bau khas klorin"
    ],
    application: "Produksi NaOH, Cl₂, dan H₂ skala industri (klor-alkali)."
  },
  {
    name: "Reaksi Sel Daniell (Zn + CuSO₄)",
    tag: ["Elektrokimia", "Redoks"],
    equation: "$$Zn + CuSO_4 \\rightarrow ZnSO_4 + Cu$$",
    type: "Eksotermik",
    conditions: "Larutan CuSO₄, logam Zn",
    description: "Seng mereduksi ion tembaga(II) dalam larutan CuSO₄, menghasilkan seng sulfat dan logam tembaga. Reaksi ini adalah dasar dari sel Daniell, sel elektrokimia pertama. Logam tembaga mengendap pada permukaan seng, sedangkan larutan menjadi lebih pucat (biru memudar).",
    observable: [
      "Warna biru CuSO₄ memudar",
      "Endapan merah-cokelat Cu terbentuk",
      "Logam seng larut",
      "Panas dilepaskan"
    ],
    application: "Sel Daniell (baterai awal), pelapisan tembaga, dan demonstrasi redoks."
  },
  {
    name: "Reaksi Aki Asam Timbal",
    tag: ["Elektrokimia", "Redoks"],
    equation: "$$Pb + PbO_2 + 2H_2SO_4 \\rightleftharpoons 2PbSO_4 + 2H_2O$$",
    type: "Eksotermik",
    conditions: "Asam sulfat, elektroda Pb dan PbO₂",
    description: "Aki kendaraan berbasis reaksi redoks reversibel antara timbal dan timbal dioksida dalam asam sulfat. Saat discharge (menyalakan mesin), reaksi berjalan ke kanan menghasilkan listrik. Saat charge (diisi ulang), reaksi berjalan ke kiri memulihkan elektroda.",
    observable: [
      "Menghasilkan listrik",
      "Terbentuk PbSO₄ (endapan putih)",
      "Massa jenis elektrolit turun saat discharge",
      "Bisa diisi ulang (rechargeable)"
    ],
    application: "Aki kendaraan bermotor, sistem UPS, dan penyimpanan energi."
  },
  {
    name: "Reaksi Baterai Alkaline",
    tag: ["Elektrokimia", "Redoks"],
    equation: "$$Zn + 2MnO_2 + H_2O \\rightarrow ZnO + 2MnO(OH)$$",
    type: "Eksotermik",
    conditions: "Elektrolit KOH, elektroda Zn dan MnO₂",
    description: "Baterai alkaline mengubah energi kimia menjadi energi listrik melalui reaksi redoks antara seng dan mangan dioksida dalam elektrolit basa KOH. Baterai ini menyimpan energi 2–3 kali lebih banyak daripada baterai karbon-seng konvensional dan umum pada remote, mainan, dan senter.",
    observable: [
      "Tegangan 1,5 V dihasilkan",
      "Tidak bisa diisi ulang (primer)",
      "Baterai habis saat Zn terkonsumsi",
      "Tidak ada gelembung gas (sealed)"
    ],
    application: "Remote TV, mainan, senter, dan perangkat portabel."
  },
  {
    name: "Pengendapan Perak Klorida",
    tag: ["Pengendapan", "Analitik"],
    equation: "$$AgNO_3 + NaCl \\rightarrow AgCl\\downarrow + NaNO_3$$",
    type: "Eksotermik",
    conditions: "Larutan encer, suhu kamar, gelap",
    description: "Perak nitrat bereaksi dengan natrium klorida membentuk endapan putih perak klorida yang tidak larut air. Reaksi ini adalah uji klasik untuk ion klorida dan perak, serta dasar fotografi hitam-putih (karena AgCl peka cahaya).",
    observable: [
      "Endapan putih AgCl terbentuk",
      "Larutan menjadi keruh",
      "Endapan larut dalam amonia encer",
      "AgCl menghitam di bawah cahaya"
    ],
    application: "Uji klorida kualitatif, fotografi hitam-putih, dan analisis gravimetri."
  },
  {
    name: "Pengendapan Barium Sulfat",
    tag: ["Pengendapan", "Analitik"],
    equation: "$$BaCl_2 + Na_2SO_4 \\rightarrow BaSO_4\\downarrow + 2NaCl$$",
    type: "Eksotermik",
    conditions: "Larutan encer, suhu kamar",
    description: "Barium klorida bereaksi dengan natrium sulfat membentuk endapan putih barium sulfat yang tidak larut air. BaSO₄ sangat tidak larut sehingga digunakan dalam uji sulfat dan sebagai cairan kontras pada pemeriksaan rontgen saluran pencernaan.",
    observable: [
      "Endapan putih BaSO₄",
      "Larutan menjadi keruh",
      "Tidak larut dalam asam",
      "Sangat padat"
    ],
    application: "Uji sulfat, analisis gravimetri, dan cairan kontras rontgen."
  },
  {
    name: "Besi dengan Tembaga(II) Sulfat",
    tag: ["Redoks", "Pengendapan"],
    equation: "$$Fe + CuSO_4 \\rightarrow FeSO_4 + Cu$$",
    type: "Eksotermik",
    conditions: "Larutan CuSO₄, logam Fe",
    description: "Besi mereduksi ion tembaga(II) dalam larutan CuSO₄, menghasilkan besi(II) sulfat dan endapan tembaga. Reaksi ini menunjukkan bahwa besi lebih reaktif daripada tembaga (di atasnya dalam deret aktivitas logam). Warna biru CuSO₄ memudar dan endapan merah-cokelat tembaga terbentuk.",
    observable: [
      "Warna biru memudar",
      "Endapan merah-cokelat Cu",
      "Besi larut perlahan",
      "Panas dilepaskan"
    ],
    application: "Demonstrasi deret aktivitas, dan elektroplating tidak langsung."
  },
  {
    name: "Tembaga dengan Perak Nitrat",
    tag: ["Redoks", "Pengendapan"],
    equation: "$$Cu + 2AgNO_3 \\rightarrow Cu(NO_3)_2 + 2Ag$$",
    type: "Eksotermik",
    conditions: "Larutan AgNO₃, logam Cu",
    description: "Tembaga mereduksi ion perak dalam larutan AgNO₃, menghasilkan tembaga(II) nitrat dan endapan perak logam. Reaksi ini menunjukkan tembaga lebih reaktif daripada perak. Endapan perak halus berbentuk seperti pohon (silver tree) jika dilakukan dengan hati-hati.",
    observable: [
      "Endapan perak keperakan",
      "Larutan menjadi biru (Cu²⁺)",
      "Tembaga larut",
      "Bentuk kristal perak bercabang"
    ],
    application: "Pemurnian perak, demonstrasi deret aktivitas, dan silver mirror test."
  },
  {
    name: "Magnesium dengan Asam Klorida",
    tag: ["Redoks", "Logam-Asam"],
    equation: "$$Mg + 2HCl \\rightarrow MgCl_2 + H_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Asam klorida encer, suhu kamar",
    description: "Magnesium bereaksi cepat dengan asam klorida encer menghasilkan magnesium klorida dan gas hidrogen. Reaksi ini lebih cepat daripada seng atau besi karena magnesium lebih reaktif. Menjadi demonstrasi populer untuk reaksi logam-asam dan deret aktivitas.",
    observable: [
      "Gelembung gas H₂ cepat",
      "Logam Mg larut",
      "Larutan menghangat",
      "Gas dapat dibakar dengan bunyi pop"
    ],
    application: "Demonstrasi deret aktivitas logam dan produksi H₂ lab."
  },
  {
    name: "Reduksi Tembaga(II) Oksida dengan Hidrogen",
    tag: ["Redoks", "Reduksi"],
    equation: "$$CuO + H_2 \\xrightarrow{\\Delta} Cu + H_2O$$",
    type: "Eksotermik",
    conditions: "Pemanasan, gas H₂ mengalir",
    description: "Tembaga(II) oksida hitam direduksi oleh gas hidrogen menjadi tembaga logam kemerahan, sambil menghasilkan uap air. Reaksi ini menunjukkan sifat reduktor hidrogen dan menjadi demonstrasi klasik untuk konsep reduksi-oksidasi.",
    observable: [
      "Warna hitam CuO berubah menjadi merah-cokelat Cu",
      "Tetesan air terbentuk pada bagian dingin",
      "Butuh pemanasan",
      "Gas H₂ dikonsumsi"
    ],
    application: "Demonstrasi reduksi, pemurnian logam, dan analisis CuO."
  },
  {
    name: "Reduksi Tembaga(II) Oksida dengan Karbon",
    tag: ["Redoks", "Metalurgi"],
    equation: "$$2CuO + C \\xrightarrow{\\Delta} 2Cu + CO_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Pemanasan tinggi, serbuk karbon",
    description: "Karbon mereduksi tembaga(II) oksida menjadi tembaga logam, menghasilkan karbon dioksida. Reaksi ini adalah dasar ekstraksi logam dari oksidanya menggunakan karbon (reduksi karbotermik), prinsip yang sama dengan blast furnace untuk besi.",
    observable: [
      "Warna hitam berubah menjadi merah-cokelat",
      "Gelembung gas CO₂",
      "Butuh pemanasan tinggi",
      "Logam tembaga terbentuk"
    ],
    application: "Ekstraksi logam dari bijih, metalurgi tembaga, dan demonstrasi reduksi."
  },
  {
    name: "Natrium Karbonat dengan Asam Klorida",
    tag: ["Asam-Basa", "Gas"],
    equation: "$$Na_2CO_3 + 2HCl \\rightarrow 2NaCl + H_2O + CO_2\\uparrow$$",
    type: "Eksotermik",
    conditions: "Larutan encer, suhu kamar",
    description: "Natrium karbonat (soda abu) bereaksi dengan asam klorida menghasilkan natrium klorida, air, dan gas karbon dioksida. Reaksi ini mirip dengan soda kue + cuka, tetapi lebih kuat karena Na₂CO₃ lebih basa. Digunakan dalam uji karbonat dan sebagai standar titrasi asam.",
    observable: [
      "Gelembung gas CO₂ cepat",
      "Larutan menjadi netral",
      "Busa keluar dari wadah",
      "Butuh 2 mol HCl per mol Na₂CO₃"
    ],
    application: "Standar titrasi asam, uji karbonat, dan pembersih industri."
  }
];
