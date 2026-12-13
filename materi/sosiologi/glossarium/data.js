const data = [
  {
    name: "Achieved Status",
    definition: "Status sosial yang diperoleh individu melalui usaha, pilihan, atau prestasi pribadi, bukan karena faktor bawaan sejak lahir.",
    description: "Berbeda dari ascribed status, achieved status bersifat terbuka dan dapat berubah sepanjang hidup. Contohnya meliputi status sebagai lulusan universitas, profesional, atau tokoh politik yang dipilih."
  },
  {
    name: "Agency",
    definition: "Kemampuan individu untuk bertindak secara mandiri dan membuat pilihan berdasarkan kehendak sendiri, meskipun pilihan tersebut dibatasi oleh kendala struktural.",
    description: "Dalam sosiologi, agency selalu berdialektika dengan struktur. Individu tidak sepenuhnya ditentukan oleh struktur sosial, tetapi juga tidak sepenuhnya bebas dari pengaruhnya."
  },
  {
    name: "Alienasi",
    definition: "Perasaan terasing, tidak berdaya, dan terpisah dari produk kerja, proses kerja, diri sendiri, atau masyarakat, yang muncul ketika individu kehilangan kendali atas kehidupannya.",
    description: "Konsep ini awalnya dikembangkan Marx untuk menjelaskan kondisi pekerja di bawah kapitalisme industri, tetapi kini digunakan secara lebih luas untuk menggambarkan keterasingan sosial modern."
  },
  {
    name: "Anomie",
    definition: "Keadaan di mana norma-norma sosial melemah atau runtuh, sehingga individu kehilangan pedoman perilaku dan merasa terputus dari tatanan sosial.",
    description: "Durkheim mengaitkan anomie dengan perubahan sosial yang cepat dan bunuh diri anomik, sementara Merton menggunakannya untuk menjelaskan deviasi ketika tujuan budaya tidak sejalan dengan sarana institusional yang tersedia."
  },
  {
    name: "Ascribed Status",
    definition: "Status sosial yang diperoleh individu sejak lahir atau diberikan oleh masyarakat berdasarkan karakteristik yang tidak dapat dipilih, seperti usia, jenis kelamin, ras, atau garis keturunan.",
    description: "Ascribed status bersifat tertutup dan biasanya tidak berubah. Dalam sistem kasta, ascribed status menentukan hampir seluruh aspek kehidupan individu."
  },
  {
    name: "Birokrasi",
    definition: "Bentuk organisasi formal yang ditandai oleh pembagian kerja yang jelas, hierarki otoritas, aturan tertulis, dan impersonalitas dalam menjalankan fungsi administratif.",
    description: "Weber menganalisis birokrasi sebagai bentuk organisasi rasional-legal yang paling efisien secara teknis, tetapi juga memperingatkan potensinya menjadi 'iron cage' yang mendehumanisasi."
  },
  {
    name: "Bourgeoisie",
    definition: "Dalam teori Marx, kelas kapitalis yang memiliki alat-alat produksi dan memperoleh keuntungan dari kerja kelas pekerja (proletariat).",
    description: "Istilah ini berasal dari bahasa Prancis dan secara harfiah berarti 'penduduk kota'. Dalam analisis Marxis, bourgeoisie adalah kelas dominan dalam masyarakat kapitalis."
  },
  {
    name: "Capitalism",
    definition: "Sistem ekonomi di mana alat produksi dimiliki secara privat dan dioperasikan untuk menghasilkan keuntungan dalam kerangka pasar, dengan tenaga kerja disediakan oleh pekerja upahan.",
    description: "Kapitalisme menjadi ciri utama masyarakat modern menurut Marx, Weber, dan Durkheim, meskipun ketiganya menganalisisnya dari perspektif yang berbeda."
  },
  {
    name: "Caste System",
    definition: "Sistem stratifikasi sosial tertutup di mana posisi sosial individu ditentukan sejak lahir dan tidak dapat diubah, biasanya berdasarkan garis keturunan, perkawinan endogami, dan keyakinan religius.",
    description: "Sistem kasta di India adalah contoh paling dikenal, di mana hierarki sosial dianggap sakral dan individu terikat pada kasta kelahirannya sepanjang hidup."
  },
  {
    name: "Class",
    definition: "Sekelompok orang yang berbagi posisi sosial serupa berdasarkan faktor ekonomi seperti kekayaan, pendapatan, pendidikan, latar belakang keluarga, dan pekerjaan.",
    description: "Berbeda dari kasta, kelas bersifat relatif terbuka dan memungkinkan mobilitas sosial. Marx membedakan kelas berdasarkan kepemilikan alat produksi, sedangkan Weber menambahkan dimensi status dan partai."
  },
  {
    name: "Class Consciousness",
    definition: "Kesadaran kolektif anggota suatu kelas sosial tentang posisi mereka dalam struktur sosial dan kepentingan bersama mereka, terutama dalam menghadapi kelas lain.",
    description: "Marx berargumen bahwa kelas pekerja perlu mengembangkan kesadaran kelas untuk melakukan perubahan revolusioner. Tanpa kesadaran ini, mereka tetap menjadi 'kelas dalam dirinya sendiri' dan belum menjadi 'kelas untuk dirinya sendiri'."
  },
  {
    name: "Collective Consciousness",
    definition: "Keseluruhan keyakinan dan sentimen bersama yang dimiliki anggota suatu masyarakat, yang berfungsi mengikat mereka menjadi satu kesatuan sosial.",
    description: "Durkheim memperkenalkan konsep ini untuk menjelaskan solidaritas sosial. Dalam masyarakat tradisional, kesadaran kolektif sangat kuat dan menyeragamkan; dalam masyarakat modern, ia menjadi lebih abstrak dan terfokus pada nilai-nilai individualisme."
  },
  {
    name: "Conflict Theory",
    definition: "Perspektif sosiologi makro yang memandang masyarakat sebagai arena persaingan untuk memperebutkan sumber daya terbatas, di mana institusi sosial cenderung menguntungkan kelompok yang berkuasa.",
    description: "Berakar pada pemikiran Marx, teori konflik menekankan peran ketidaksetaraan, kekuasaan, dan dominasi dalam membentuk tatanan sosial, serta mendorong perubahan sosial melalui konflik."
  },
  {
    name: "Crime",
    definition: "Perilaku yang melanggar hukum resmi dan dapat dikenai sanksi formal oleh negara.",
    description: "Sosiologi membedakan crime dari deviance: tidak semua deviasi merupakan kejahatan, dan tidak semua kejahatan dianggap devian oleh semua kelompok. Definisi kejahatan bervariasi lintas masyarakat dan waktu."
  },
  {
    name: "Cultural Capital",
    definition: "Bentuk modal yang terdiri dari pengetahuan, keterampilan, pendidikan, dan disposisi budaya yang dimiliki individu, yang dapat digunakan untuk memperoleh keuntungan sosial.",
    description: "Bourdieu berargumen bahwa cultural capital, bersama modal ekonomi dan sosial, berperan dalam reproduksi ketidaksetaraan antar generasi. Anak-anak dari kelas menengah cenderung memiliki cultural capital yang lebih sesuai dengan tuntutan institusi pendidikan."
  },
  {
    name: "Deviance",
    definition: "Perilaku, keyakinan, atau karakteristik yang melanggar norma sosial dan memicu reaksi negatif dari masyarakat.",
    description: "Deviasi bersifat relatif: apa yang dianggap devian bergantung pada konteks budaya, waktu, dan kelompok sosial. Teori labeling menekankan bahwa deviasi bukan hanya tentang tindakan, tetapi juga tentang bagaimana masyarakat memberi label pada pelakunya."
  },
  {
    name: "Discrimination",
    definition: "Perlakuan tidak adil atau berbeda terhadap individu atau kelompok berdasarkan karakteristik tertentu seperti ras, gender, agama, atau usia.",
    description: "Diskriminasi adalah manifestasi perilaku dari prasangka. Ia dapat bersifat individual (tindakan pribadi) atau institusional (kebijakan dan praktik organisasi yang merugikan kelompok tertentu)."
  },
  {
    name: "Functionalism",
    definition: "Perspektif sosiologi yang memandang masyarakat sebagai sistem yang terdiri dari bagian-bagian yang saling terkait dan bekerja sama untuk memenuhi kebutuhan sosial dan mempertahankan kestabilan.",
    description: "Fungsionalisme menekankan kontribusi institusi sosial seperti keluarga, pendidikan, dan agama terhadap kelangsungan masyarakat. Kritik utama terhadap perspektif ini adalah kecenderungannya mengabaikan konflik dan perubahan sosial."
  },
  {
    name: "Gender",
    definition: "Konstruksi sosial yang membedakan peran, perilaku, dan identitas antara laki-laki dan perempuan, yang dipelajari melalui sosialisasi dan bervariasi lintas budaya dan waktu.",
    description: "Gender berbeda dari sex (jenis kelamin biologis). Sosiologi gender meneliti bagaimana perbedaan gender diciptakan, direproduksi, dan diubah melalui interaksi sosial, institusi, dan struktur kekuasaan."
  },
  {
    name: "Globalization",
    definition: "Proses meningkatnya keterhubungan dan saling ketergantungan antar masyarakat di seluruh dunia dalam bidang ekonomi, politik, budaya, dan teknologi.",
    description: "Globalisasi tidak hanya menyatukan, tetapi juga menciptakan ketidaksetaraan dan konflik baru. Castells menganalisisnya melalui konsep network society, sementara Beck menekankan munculnya risiko global yang melampaui batas negara."
  },
  {
    name: "Habitus",
    definition: "Disposisi atau kecenderungan yang terbentuk secara sosial dan membimbing cara individu berpikir, merasa, dan bertindak sesuai dengan posisi mereka dalam struktur sosial.",
    description: "Konsep Bourdieu ini menjelaskan bagaimana struktur sosial terinternalisasi dalam diri individu dan direproduksi melalui praktik sehari-hari, sering kali tanpa disadari."
  },
  {
    name: "Institution",
    definition: "Pola perilaku sosial yang mapan, terorganisasi, dan bertahan lama yang mengatur interaksi dalam bidang kehidupan tertentu, seperti keluarga, pendidikan, agama, ekonomi, dan politik.",
    description: "Institusi menyediakan kerangka norma dan peran yang memungkinkan masyarakat berfungsi secara teratur. Durkheim dan fungsionalis menekankan fungsi integratif institusi, sementara teori konflik menyoroti bagaimana institusi dapat melanggengkan ketidaksetaraan."
  },
  {
    name: "Interactionism (Symbolic)",
    definition: "Perspektif sosiologi mikro yang menekankan bahwa manusia bertindak berdasarkan makna yang diberikan pada simbol dan objek, dan makna tersebut dihasilkan serta dimodifikasi melalui interaksi sosial.",
    description: "Berakar pada pemikiran Mead dan Blumer, interaksionisme simbolik mempelajari bagaimana individu menegosiasikan makna dalam kehidupan sehari-hari, membentuk identitas, dan menciptakan tatanan sosial melalui interaksi."
  },
  {
    name: "Labeling Theory",
    definition: "Teori yang menyatakan bahwa deviasi bukan hanya tentang tindakan, tetapi tentang bagaimana masyarakat memberikan label 'devian' kepada individu atau kelompok, yang kemudian dapat mendorong individu tersebut menginternalisasi identitas tersebut.",
    description: "Becker dan Lemert menunjukkan bahwa label sosial dapat menjadi self-fulfilling prophecy. Deviasi primer (tindakan awal) dapat berkembang menjadi deviasi sekunder ketika individu menerima dan menginternalisasi label yang diberikan."
  },
  {
    name: "Minority Group",
    definition: "Kelompok sosial yang berada dalam posisi subordinat atau kurang memiliki kekuasaan dalam masyarakat, yang dibedakan berdasarkan karakteristik fisik atau budaya dan menjadi sasaran perlakuan tidak adil secara kolektif.",
    description: "Menurut Louis Wirth, kelompok minoritas tidak ditentukan oleh jumlah anggotanya, melainkan oleh posisi kekuasaannya. Kelompok minoritas dapat berjumlah besar secara numerik tetapi tetap mengalami subordinasi sosial."
  },
  {
    name: "Mobility (Social)",
    definition: "Pergerakan individu atau kelompok dari satu posisi sosial ke posisi sosial lainnya dalam struktur stratifikasi, baik secara vertikal (naik atau turun) maupun horizontal.",
    description: "Mobilitas vertikal melibatkan perubahan status sosial yang lebih tinggi atau lebih rendah, sedangkan mobilitas horizontal adalah perpindahan antar posisi yang setara. Sistem kelas memungkinkan mobilitas, sedangkan sistem kasta menutupnya."
  },
  {
    name: "Modernization",
    definition: "Proses transformasi sosial, ekonomi, dan politik dari masyarakat tradisional menuju masyarakat modern, yang ditandai oleh industrialisasi, urbanisasi, rasionalisasi, dan diferensiasi struktural.",
    description: "Teori modernisasi klasik cenderung linear dan Eurosentris, mengasumsikan bahwa semua masyarakat akan mengikuti jalur yang sama menuju modernitas. Kritik poskolonial dan teori dependensi menantang asumsi ini."
  },
  {
    name: "Norm",
    definition: "Aturan atau standar perilaku yang diterima dan diharapkan oleh kelompok atau masyarakat, yang didukung oleh sanksi sosial.",
    description: "Norma dapat bersifat formal (tertulis dalam hukum) atau informal (tidak tertulis, seperti adat dan kebiasaan). Durkheim menekankan peran norma dalam mengatur perilaku dan mencegah anomie."
  },
  {
    name: "Patriarchy",
    definition: "Sistem sosial di mana laki-laki memegang kekuasaan dominan dalam struktur politik, ekonomi, dan sosial, serta nilai-nilai maskulin diutamakan di atas nilai-nilai feminin.",
    description: "Patriarki bukan sekadar keyakinan individual, tetapi struktur yang tertanam dalam institusi dan praktik sosial. Sosiologi gender menganalisis bagaimana patriarki direproduksi melalui keluarga, pendidikan, media, dan negara."
  },
  {
    name: "Power",
    definition: "Kemampuan individu atau kelompok untuk memengaruhi, mengendalikan, atau memaksa orang lain, bahkan ketika ada perlawanan.",
    description: "Weber mendefinisikan power sebagai peluang untuk memaksakan kehendak dalam hubungan sosial, terlepas dari dasar peluang tersebut. Foucault memperluas konsep ini dengan menunjukkan bahwa power beroperasi melalui pengetahuan dan wacana, bukan hanya melalui paksaan."
  },
  {
    name: "Prejudice",
    definition: "Sikap negatif atau permusuhan terhadap individu atau kelompok berdasarkan keanggotaan mereka dalam kelompok tertentu, yang sering kali didasarkan pada stereotip dan tidak pada pengalaman langsung.",
    description: "Prasangka melibatkan komponen kognitif (stereotip), afektif (emosi negatif), dan konatif (kecenderungan bertindak). Ia berbeda dari diskriminasi, yang merupakan manifestasi perilaku dari prasangka."
  },
  {
    name: "Proletariat",
    definition: "Dalam teori Marx, kelas pekerja yang tidak memiliki alat produksi dan harus menjual tenaga kerjanya untuk bertahan hidup.",
    description: "Proletariat adalah kelas yang dieksploitasi dalam sistem kapitalis. Marx memprediksi bahwa proletariat akan mengembangkan kesadaran kelas dan melakukan revolusi untuk menggulingkan kapitalisme."
  },
  {
    name: "Race",
    definition: "Kategori sosial yang dibentuk berdasarkan perbedaan fisik yang dianggap signifikan oleh masyarakat, yang sering kali digunakan untuk mengklasifikasikan dan memberi peringkat kelompok manusia.",
    description: "Sosiologi menekankan bahwa race adalah konstruksi sosial, bukan kategori biologis yang objektif. Meskipun perbedaan fisik ada, makna dan konsekuensi sosial dari perbedaan tersebut diproduksi oleh masyarakat."
  },
  {
    name: "Rationalization",
    definition: "Proses di mana tindakan sosial dan organisasi sosial semakin didasarkan pada perhitungan efisiensi, aturan formal, dan logika instrumental, menggantikan tradisi, emosi, atau nilai-nilai substansial.",
    description: "Weber melihat rasionalisasi sebagai ciri utama modernitas, yang termanifestasi dalam birokrasi, kapitalisme, dan hukum formal. Namun, ia juga memperingatkan tentang 'iron cage' rasionalisasi yang dapat membatasi kebebasan manusia."
  },
  {
    name: "Role",
    definition: "Seperangkat harapan dan norma yang terkait dengan posisi sosial tertentu, yang membimbing perilaku individu yang menempati posisi tersebut.",
    description: "Peran sosial dipelajari melalui sosialisasi dan dapat menimbulkan konflik peran ketika harapan dari berbagai peran yang dijalani individu saling bertentangan."
  },
  {
    name: "Sanction",
    definition: "Reaksi sosial—baik positif maupun negatif—terhadap perilaku individu atau kelompok, yang berfungsi menegakkan norma dan mendorong konformitas.",
    description: "Sanksi positif memberikan imbalan atas perilaku yang sesuai, sedangkan sanksi negatif memberikan hukuman atas pelanggaran. Sanksi dapat bersifat formal (melalui institusi) atau informal (melalui reaksi sehari-hari)."
  },
  {
    name: "Secularization",
    definition: "Proses menurunnya pengaruh agama institusional dalam kehidupan sosial, politik, dan budaya, serta meningkatnya orientasi pada nilai-nilai duniawi dan rasional.",
    description: "Sekularisasi bukan berarti hilangnya religiositas individu, melainkan pergeseran peran agama dari pusat kehidupan publik ke ranah privat. Proses ini bervariasi lintas masyarakat dan tidak bersifat linear."
  },
  {
    name: "Social Change",
    definition: "Transformasi dalam struktur sosial, institusi, norma, dan pola perilaku masyarakat sepanjang waktu.",
    description: "Perubahan sosial dapat bersifat evolusioner atau revolusioner, dan dipengaruhi oleh faktor seperti teknologi, konflik, perubahan lingkungan, dan gerakan sosial. Sosiologi mempelajari arah, kecepatan, dan konsekuensi perubahan sosial."
  },
  {
    name: "Social Control",
    definition: "Mekanisme dan proses yang digunakan masyarakat untuk mengatur perilaku individu dan kelompok agar sesuai dengan norma dan nilai yang berlaku.",
    description: "Kontrol sosial dapat bersifat formal (hukum, polisi, pengadilan) atau informal (keluarga, teman sebaya, opini publik). Teori kontrol sosial menjelaskan mengapa individu tidak melakukan deviasi, bukan mengapa mereka melakukannya."
  },
  {
    name: "Social Fact",
    definition: "Cara bertindak, berpikir, dan merasa yang berada di luar individu dan memiliki kekuatan memaksa untuk mengendalikan perilaku individu tersebut.",
    description: "Durkheim mendefinisikan fakta sosial sebagai objek studi sosiologi. Contohnya termasuk hukum, moral, bahasa, dan tingkat bunuh diri. Fakta sosial harus dijelaskan oleh fakta sosial lain, bukan oleh keadaan psikologis individu."
  },
  {
    name: "Social Stratification",
    definition: "Pengelompokan masyarakat ke dalam lapisan-lapisan hierarkis berdasarkan akses yang tidak merata terhadap sumber daya bernilai, seperti kekayaan, kekuasaan, dan prestise.",
    description: "Stratifikasi sosial dapat didasarkan pada kelas, kasta, atau status. Ia menciptakan ketidaksetaraan struktural yang memengaruhi peluang hidup individu dan kelompok."
  },
  {
    name: "Socialization",
    definition: "Proses di mana individu mempelajari norma, nilai, peran, dan keterampilan yang diperlukan untuk berfungsi sebagai anggota masyarakat.",
    description: "Sosialisasi berlangsung sepanjang hidup, dimulai dari sosialisasi primer dalam keluarga dan berlanjut melalui sekolah, teman sebaya, media, dan pekerjaan. Agen sosialisasi membentuk identitas dan perilaku individu."
  },
  {
    name: "Society",
    definition: "Keseluruhan hubungan sosial yang terorganisasi di antara individu-individu yang hidup bersama dalam suatu wilayah dan berbagi budaya, institusi, dan norma.",
    description: "Sosiologi mempelajari masyarakat pada berbagai tingkat analisis, dari interaksi mikro hingga struktur makro. Masyarakat bukan sekadar kumpulan individu, melainkan sistem sosial yang memiliki dinamika sendiri."
  },
  {
    name: "Status",
    definition: "Posisi sosial yang ditempati individu dalam struktur sosial, yang menentukan hak, kewajiban, dan harapan yang terkait dengannya.",
    description: "Status dapat bersifat ascribed (diperoleh sejak lahir) atau achieved (diperoleh melalui usaha). Seseorang biasanya menempati beberapa status sekaligus, yang membentuk status set."
  },
  {
    name: "Stigma",
    definition: "Atribut atau karakteristik yang merendahkan yang mengurangi status sosial individu dan mendiskualifikasi mereka dari penerimaan sosial penuh.",
    description: "Goffman menganalisis bagaimana individu dengan stigma mengelola identitas mereka melalui strategi seperti menyembunyikan stigma atau bergabung dengan kelompok sebaya. Stigma dapat melekat pada kondisi fisik, mental, atau sosial."
  },
  {
    name: "Structure (Social)",
    definition: "Pola hubungan sosial yang relatif stabil dan mapan, serta aturan dan sumber daya yang membentuk dan membatasi tindakan individu dalam masyarakat.",
    description: "Struktur sosial mencakup institusi, hierarki, dan jaringan sosial. Dalam teori strukturasi Giddens, struktur bukanlah kerangka eksternal yang membatasi, melainkan direproduksi melalui tindakan individu."
  },
  {
    name: "Theory",
    definition: "Seperangkat pernyataan yang saling terkait secara logis yang berusaha menjelaskan dan memprediksi fenomena sosial.",
    description: "Teori sosiologi menyediakan kerangka konseptual untuk memahami masyarakat. Perspektif utama meliputi fungsionalisme, teori konflik, dan interaksionisme simbolik, yang masing-masing menekankan aspek berbeda dari realitas sosial."
  },
  {
    name: "Total Institution",
    definition: "Institusi di mana individu terisolasi dari masyarakat luas dan hidup di bawah otoritas tunggal yang mengatur hampir seluruh aspek kehidupan sehari-hari.",
    description: "Goffman menganalisis institusi total seperti penjara, rumah sakit jiwa, dan barak militer, serta menggambarkan proses 'mortifikasi diri' yang dialami penghuni melalui ritual degradasi dan kehilangan kontrol."
  },
  {
    name: "Urbanization",
    definition: "Proses pertumbuhan dan perluasan kota-kota, serta peningkatan proporsi penduduk yang tinggal di daerah perkotaan.",
    description: "Urbanisasi berkaitan erat dengan industrialisasi dan modernisasi. Sosiologi perkotaan mempelajari pola kehidupan kota, termasuk segregasi spasial, kemiskinan urban, dan perubahan komunitas."
  },
  {
    name: "Value",
    definition: "Keyakinan atau prinsip yang dianggap penting dan berharga oleh individu atau kelompok, yang menjadi pedoman dalam menilai perilaku dan membuat keputusan.",
    description: "Nilai berbeda dari norma: nilai bersifat abstrak dan umum, sedangkan norma lebih spesifik dan mengatur perilaku konkret. Nilai-nilai budaya membentuk norma dan institusi sosial."
  }
];
