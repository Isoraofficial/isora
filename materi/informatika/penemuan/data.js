var data = [
  {
    title: "Abakus (Sempoa)",
    year: "sekitar 2300 SM",
    tag: ["Sejarah Komputasi", "Alat Hitung"],
    summary: "Alat hitung manual paling awal yang diketahui, digunakan di Mesopotamia kuno untuk melakukan operasi aritmetika dasar seperti penjumlahan dan pengurangan.",
    impacts: [
      "Menjadi cikal bakal konsep komputasi dan representasi bilangan.",
      "Digunakan selama ribuan tahun di berbagai peradaban (Mesir, Yunani, Romawi, Cina, Jepang).",
      "Meletakkan dasar bagi pengembangan alat hitung mekanis selanjutnya."
    ],
    facts: [
      "Abakus bukan sekadar alat hitung, tetapi juga sistem representasi bilangan posisional.",
      "Hingga saat ini, abakus masih digunakan di beberapa negara untuk mengajarkan aritmetika dasar."
    ]
  },
  {
    title: "Algoritma (Al-Khawarizmi)",
    year: "sekitar 820 M",
    tag: ["Algoritma", "Matematika"],
    summary: "Muhammad ibn Musa al-Khawarizmi, seorang ilmuwan Persia, memperkenalkan metode sistematis untuk menyelesaikan persamaan linear dan kuadratik, yang kemudian menjadi dasar konsep algoritma.",
    impacts: [
      "Kata 'algoritma' berasal dari namanya (Algoritmi).",
      "Meletakkan dasar bagi aljabar dan komputasi sistematis.",
      "Karyanya diterjemahkan ke bahasa Latin dan memengaruhi perkembangan matematika Eropa."
    ],
    facts: [
      "Al-Khawarizmi juga dikenal sebagai 'bapak aljabar'.",
      "Konsep algoritmanya digunakan dalam berbagai bidang, dari matematika hingga ilmu komputer modern."
    ]
  },
  {
    title: "Mesin Hitung Mekanis (Pascaline)",
    year: "1642",
    tag: ["Komputasi Mekanis", "Kalkulator"],
    summary: "Blaise Pascal menciptakan Pascaline, mesin hitung mekanis pertama yang mampu melakukan penjumlahan dan pengurangan secara otomatis menggunakan roda gigi.",
    impacts: [
      "Menjadi tonggak penting dalam evolusi alat hitung.",
      "Membuktikan bahwa operasi aritmetika dapat diotomatisasi.",
      "Menginspirasi pengembangan mesin hitung mekanis selanjutnya."
    ],
    facts: [
      "Pascal membuat Pascaline untuk membantu ayahnya, seorang kolektor pajak, dalam menghitung.",
      "Mesin ini menggunakan mekanisme 'carry' (simpanan) otomatis untuk penjumlahan."
    ]
  },
  {
    title: "Mesin Analitik (Analytical Engine)",
    year: "1834–1836",
    tag: ["Komputer Mekanis", "Desain Komputer"],
    summary: "Charles Babbage merancang Analytical Engine, desain pertama untuk komputer general-purpose yang dapat diprogram menggunakan kartu berlubang.",
    impacts: [
      "Memiliki semua elemen penting komputer modern: unit pemrosesan (mill), memori (store), dan input/output.",
      "Memperkenalkan konsep pemrograman menggunakan kartu berlubang.",
      "Menjadi blueprint konseptual bagi komputer modern."
    ],
    facts: [
      "Mesin ini tidak pernah selesai dibangun pada masa hidup Babbage karena keterbatasan teknologi.",
      "Desainnya jauh lebih maju dari zamannya dan baru diakui pentingnya pada abad ke-20."
    ]
  },
  {
    title: "Program Komputer Pertama (Ada Lovelace)",
    year: "1843",
    tag: ["Pemrograman", "Sejarah Komputasi"],
    summary: "Ada Lovelace menulis program pertama untuk Analytical Engine, sebuah algoritma untuk menghitung bilangan Bernoulli, dalam catatannya saat menerjemahkan karya Babbage.",
    impacts: [
      "Dianggap sebagai programmer pertama di dunia.",
      "Menyadari bahwa komputer dapat digunakan untuk hal lebih dari sekadar matematika (musik, simbol).",
      "Meletakkan dasar bagi konsep pemrograman dan computational thinking."
    ],
    facts: [
      "Lovelace adalah putri dari penyair Lord Byron.",
      "Catatannya tentang Analytical Engine jauh lebih luas daripada terjemahan itu sendiri."
    ]
  },
  {
    title: "Aljabar Boolean",
    year: "1854",
    tag: ["Logika", "Matematika"],
    summary: "George Boole menerbitkan 'An Investigation of the Laws of Thought' yang memperkenalkan aljabar Boolean, sistem logika dengan dua nilai (0 dan 1) yang menjadi dasar sirkuit digital.",
    impacts: [
      "Menjadi fondasi teoretis bagi seluruh sirkuit digital dan komputer modern.",
      "Memungkinkan representasi logika dalam bentuk matematis.",
      "Digunakan dalam desain sirkuit terintegrasi dan bahasa pemrograman."
    ],
    facts: [
      "Boole adalah seorang matematikawan otodidak.",
      "Aljabar Boolean baru diterapkan secara praktis hampir 100 tahun kemudian oleh Claude Shannon."
    ]
  },
  {
    title: "Kartu Berlubang (Punched Cards) untuk Data",
    year: "1890",
    tag: ["Pengolahan Data", "Sejarah Komputasi"],
    summary: "Herman Hollerith mengembangkan sistem kartu berlubang untuk sensus Amerika Serikat 1890, memungkinkan pengolahan data dalam skala besar secara otomatis.",
    impacts: [
      "Merevolusi pengolahan data dan menjadi dasar bagi industri komputer.",
      "Perusahaannya kemudian menjadi inti dari IBM.",
      "Kartu berlubang digunakan sebagai media penyimpanan dan input selama beberapa dekade."
    ],
    facts: [
      "Sistem Hollerith memproses data sensus 1890 dalam waktu kurang dari satu tahun, jauh lebih cepat dari perkiraan 8 tahun.",
      "Kartu berlubang menjadi simbol komputasi selama era mainframe."
    ]
  },
  {
    title: "Teori Informasi (Claude Shannon)",
    year: "1948",
    tag: ["Teori Informasi", "Komunikasi"],
    summary: "Claude Shannon menerbitkan 'A Mathematical Theory of Communication' yang mendefinisikan informasi sebagai entropi dan memperkenalkan konsep bit sebagai unit informasi.",
    impacts: [
      "Meletakkan dasar bagi komunikasi digital, kompresi data, dan teori kode.",
      "Mengubah cara kita memahami informasi secara matematis.",
      "Menjadi fondasi bagi internet, telekomunikasi, dan penyimpanan data modern."
    ],
    facts: [
      "Shannon dianggap sebagai 'bapak teori informasi'.",
      "Karyanya juga meletakkan dasar bagi kriptografi modern."
    ]
  },
  {
    title: "Arsitektur Von Neumann",
    year: "1945",
    tag: ["Arsitektur Komputer", "Sejarah Komputasi"],
    summary: "John von Neumann mendeskripsikan arsitektur komputer yang menyimpan program dan data dalam memori yang sama, memungkinkan komputer untuk diprogram ulang secara fleksibel.",
    impacts: [
      "Menjadi arsitektur standar bagi hampir semua komputer modern.",
      "Memisahkan unit pemrosesan (CPU) dari memori.",
      "Memungkinkan konsep stored-program computer."
    ],
    facts: [
      "Arsitektur ini pertama kali diimplementasikan pada komputer EDVAC.",
      "Sebelumnya, komputer seperti ENIAC diprogram dengan mengubah kabel secara fisik."
    ]
  },
  {
    title: "Transistor",
    year: "1947",
    tag: ["Elektronika", "Perangkat Keras"],
    summary: "John Bardeen, Walter Brattain, dan William Shockley di Bell Labs menemukan transistor, komponen semikonduktor yang menggantikan tabung vakum yang besar dan panas.",
    impacts: [
      "Memicu revolusi elektronika dan memungkinkan miniaturisasi perangkat.",
      "Menjadi komponen dasar bagi semua sirkuit terintegrasi dan mikroprosesor.",
      "Membuka jalan bagi komputer yang lebih kecil, cepat, dan andal."
    ],
    facts: [
      "Penemuan transistor dianggap sebagai salah satu penemuan paling penting abad ke-20.",
      "Ketiganya menerima Hadiah Nobel Fisika pada 1956."
    ]
  },
  {
    title: "Tes Turing",
    year: "1950",
    tag: ["Kecerdasan Buatan", "Filsafat Komputasi"],
    summary: "Alan Turing mengusulkan 'Tes Turing' dalam makalahnya 'Computing Machinery and Intelligence' sebagai kriteria untuk menentukan apakah mesin dapat menunjukkan perilaku cerdas yang setara dengan manusia.",
    impacts: [
      "Menjadi fondasi filosofis bagi bidang kecerdasan buatan.",
      "Memicu perdebatan tentang sifat kecerdasan dan kesadaran mesin.",
      "Tetap menjadi konsep penting dalam diskusi tentang AI hingga saat ini."
    ],
    facts: [
      "Turing awalnya menyebutnya sebagai 'imitation game'.",
      "Tes ini melibatkan percakapan teks antara manusia dan mesin yang tidak terlihat."
    ]
  },
  {
    title: "Komputer Elektronik Pertama (ENIAC)",
    year: "1946",
    tag: ["Komputer", "Sejarah Komputasi"],
    summary: "ENIAC (Electronic Numerical Integrator and Computer) dikembangkan oleh John Mauchly dan J. Presper Eckert, menjadi komputer elektronik general-purpose pertama yang dapat diprogram ulang.",
    impacts: [
      "Menjadi cikal bakal komputer modern.",
      "Digunakan untuk menghitung tabel balistik militer.",
      "Membuktikan kecepatan dan potensi komputasi elektronik."
    ],
    facts: [
      "ENIAC berisi sekitar 18.000 tabung vakum dan beratnya mencapai 30 ton.",
      "ENIAC diprogram dengan mengatur ulang kabel dan sakelar, bukan dengan perangkat lunak."
    ]
  },
  {
    title: "Bahasa Pemrograman Tingkat Tinggi Pertama (Plankalkül)",
    year: "1942–1945",
    tag: ["Bahasa Pemrograman", "Perangkat Lunak"],
    summary: "Konrad Zuse merancang Plankalkül, bahasa pemrograman tingkat tinggi pertama yang dirancang untuk komputer, meskipun tidak diimplementasikan secara luas pada saat itu.",
    impacts: [
      "Menjadi cikal bakal bahasa pemrograman modern.",
      "Memperkenalkan konsep struktur data dan pemrograman terstruktur.",
      "Karyanya baru diakui secara luas setelah beberapa dekade kemudian."
    ],
    facts: [
      "Zuse mengembangkan Plankalkül untuk komputer Z3 yang ia bangun.",
      "Bahasa ini memiliki fitur canggih seperti tipe data dan array, jauh mendahului zamannya."
    ]
  },
  {
    title: "Sirkuit Terintegrasi (Integrated Circuit)",
    year: "1958",
    tag: ["Elektronika", "Perangkat Keras"],
    summary: "Jack Kilby (Texas Instruments) dan Robert Noyce (Fairchild Semiconductor) secara independen mengembangkan sirkuit terintegrasi, yang menggabungkan banyak transistor pada satu chip silikon.",
    impacts: [
      "Memungkinkan miniaturisasi besar-besaran perangkat elektronik.",
      "Menjadi dasar bagi mikroprosesor dan komputer modern.",
      "Memicu revolusi mikroelektronika."
    ],
    facts: [
      "Kilby menerima Hadiah Nobel Fisika pada tahun 2000 untuk penemuan ini.",
      "Sirkuit terintegrasi pertama hanya berisi beberapa komponen, tetapi kini dapat berisi miliaran transistor."
    ]
  },
  {
    title: "COBOL (Bahasa Pemrograman Bisnis)",
    year: "1959",
    tag: ["Bahasa Pemrograman", "Perangkat Lunak"],
    summary: "COBOL (Common Business-Oriented Language) dikembangkan oleh komite industri yang dipimpin oleh Grace Hopper, dirancang khusus untuk aplikasi bisnis dan pengolahan data.",
    impacts: [
      "Menjadi bahasa standar untuk sistem perbankan dan administrasi selama beberapa dekade.",
      "Memperkenalkan konsep portabilitas program antar komputer.",
      "Masih digunakan hingga saat ini di banyak sistem warisan (legacy systems)."
    ],
    facts: [
      "Grace Hopper juga dikenal sebagai 'ratu perangkat lunak' dan penemu compiler.",
      "COBOL dirancang agar mudah dibaca oleh manajer bisnis, bukan hanya programmer."
    ]
  },
  {
    title: "Mouse Komputer dan GUI",
    year: "1963–1968",
    tag: ["Interaksi Manusia-Komputer", "Perangkat Keras"],
    summary: "Douglas Engelbart menemukan mouse komputer dan mempopulerkan konsep Graphical User Interface (GUI) melalui demonstrasi legendaris 'The Mother of All Demos' pada 1968.",
    impacts: [
      "Mengubah cara manusia berinteraksi dengan komputer dari CLI ke GUI.",
      "Menjadi standar antarmuka bagi semua komputer pribadi modern.",
      "Memicu pengembangan perangkat input dan sistem operasi berbasis grafis."
    ],
    facts: [
      "Mouse pertama terbuat dari kayu dan memiliki dua roda besi, bukan bola.",
      "Engelbart menerima paten untuk mouse pada tahun 1970."
    ]
  },
  {
    title: "Sistem Operasi UNIX",
    year: "1969",
    tag: ["Sistem Operasi", "Perangkat Lunak"],
    summary: "Ken Thompson dan Dennis Ritchie di Bell Labs mengembangkan UNIX, sistem operasi multitasking dan multi-user yang portabel dan berpengaruh besar.",
    impacts: [
      "Menjadi fondasi bagi banyak sistem operasi modern (Linux, macOS, Android).",
      "Memperkenalkan konsep hierarki sistem file dan shell.",
      "Ditulis dalam bahasa C, memungkinkan portabilitas ke berbagai perangkat keras."
    ],
    facts: [
      "UNIX awalnya dikembangkan untuk komputer PDP-7.",
      "Filosofi UNIX 'everything is a file' menjadi prinsip desain yang berpengaruh."
    ]
  },
  {
    title: "Jaringan ARPANET (Cikal Bakal Internet)",
    year: "1969",
    tag: ["Jaringan", "Internet"],
    summary: "ARPANET, jaringan komputer pertama yang menggunakan packet switching, menghubungkan empat universitas di Amerika Serikat dan menjadi cikal bakal internet.",
    impacts: [
      "Memperkenalkan konsep packet switching yang menjadi dasar internet.",
      "Menjadi jaringan pertama yang menghubungkan komputer dari berbagai lokasi.",
      "Meletakkan dasar bagi pengembangan protokol TCP/IP."
    ],
    facts: [
      "Koneksi pertama ARPANET terjadi pada 29 Oktober 1969 antara UCLA dan Stanford Research Institute.",
      "ARPANET dikembangkan oleh Departemen Pertahanan Amerika Serikat (DARPA)."
    ]
  },
  {
    title: "Bahasa Pemrograman C",
    year: "1972",
    tag: ["Bahasa Pemrograman", "Perangkat Lunak"],
    summary: "Dennis Ritchie di Bell Labs mengembangkan bahasa C, bahasa pemrograman prosedural yang efisien dan portabel, yang menjadi fondasi bagi banyak bahasa modern.",
    impacts: [
      "Menjadi bahasa yang paling berpengaruh dalam sejarah komputasi.",
      "Digunakan untuk menulis sistem operasi UNIX dan banyak perangkat lunak sistem.",
      "Menjadi dasar bagi bahasa C++, Java, C#, dan lainnya."
    ],
    facts: [
      "C awalnya dikembangkan untuk menulis ulang sistem operasi UNIX agar portabel.",
      "Buku 'The C Programming Language' karya Kernighan dan Ritchie menjadi standar de-facto."
    ]
  },
  {
    title: "Mikroprosesor (Intel 4004)",
    year: "1971",
    tag: ["Perangkat Keras", "Mikroelektronika"],
    summary: "Intel merilis 4004, mikroprosesor komersial pertama yang menggabungkan seluruh unit pemrosesan pusat (CPU) dalam satu chip tunggal.",
    impacts: [
      "Memungkinkan terciptanya komputer pribadi yang kecil dan terjangkau.",
      "Memicu revolusi mikrokomputer.",
      "Menjadi otak bagi berbagai perangkat elektronik modern."
    ],
    facts: [
      "Intel 4004 berisi sekitar 2.300 transistor.",
      "Dikembangkan oleh tim yang dipimpin oleh Federico Faggin, Ted Hoff, dan Stanley Mazor."
    ]
  },
  {
    title: "E-mail (Surat Elektronik)",
    year: "1971",
    tag: ["Internet", "Komunikasi"],
    summary: "Ray Tomlinson mengirim email pertama melalui ARPANET dan memperkenalkan penggunaan simbol '@' untuk memisahkan nama pengguna dan nama host.",
    impacts: [
      "Merevolusi komunikasi digital dan menjadi salah satu aplikasi internet pertama.",
      "Menciptakan standar alamat email yang masih digunakan hingga kini.",
      "Membuka jalan bagi komunikasi bisnis dan pribadi modern."
    ],
    facts: [
      "Email pertama yang dikirim Tomlinson berisi pesan uji coba yang tidak diingatnya.",
      "Simbol '@' dipilih karena tidak muncul dalam nama orang pada umumnya."
    ]
  },
  {
    title: "SQL (Structured Query Language)",
    year: "1974",
    tag: ["Basis Data", "Perangkat Lunak"],
    summary: "Donald Chamberlin dan Raymond Boyce di IBM mengembangkan SEQUEL (kemudian menjadi SQL), bahasa standar untuk mengelola dan memanipulasi basis data relasional.",
    impacts: [
      "Menjadi bahasa standar untuk basis data relasional di seluruh dunia.",
      "Memungkinkan pengguna untuk mengakses dan memanipulasi data tanpa perlu tahu struktur fisiknya.",
      "Menjadi fondasi bagi hampir semua aplikasi modern yang menggunakan basis data."
    ],
    facts: [
      "SQL didasarkan pada model relasional yang dikemukakan oleh E.F. Codd pada tahun 1970.",
      "SQL pertama kali diimplementasikan secara komersial oleh Oracle pada tahun 1979."
    ]
  },
  {
    title: "Public Key Cryptography (RSA)",
    year: "1977",
    tag: ["Keamanan", "Kriptografi"],
    summary: "Ron Rivest, Adi Shamir, dan Leonard Adleman mengembangkan algoritma RSA, sistem kriptografi kunci publik pertama yang praktis dan aman.",
    impacts: [
      "Menjadi fondasi bagi keamanan internet modern (HTTPS, SSL/TLS).",
      "Memungkinkan komunikasi aman tanpa perlu bertukar kunci rahasia terlebih dahulu.",
      "Digunakan dalam tanda tangan digital, email terenkripsi, dan transaksi online."
    ],
    facts: [
      "RSA didasarkan pada kesulitan memfaktorkan bilangan prima yang sangat besar.",
      "Konsep kriptografi kunci publik pertama kali diperkenalkan oleh Diffie dan Hellman pada 1976."
    ]
  },
  {
    title: "Komputer Pribadi (Apple II)",
    year: "1977",
    tag: ["Komputer Pribadi", "Perangkat Keras"],
    summary: "Steve Jobs dan Steve Wozniak merilis Apple II, salah satu komputer pribadi pertama yang sukses secara komersial dan terjangkau bagi konsumen rumahan.",
    impacts: [
      "Memicu revolusi komputer pribadi.",
      "Membuat komputer dapat diakses oleh masyarakat umum, bukan hanya perusahaan atau hobiis.",
      "Mendorong lahirnya industri perangkat lunak konsumen."
    ],
    facts: [
      "Apple II merupakan salah satu komputer pertama yang dilengkapi dengan casing, keyboard, dan monitor dalam satu paket.",
      "Apple II digunakan di banyak sekolah dan rumah pada akhir 1970-an dan 1980-an."
    ]
  },
  {
    title: "Spreadsheet (VisiCalc)",
    year: "1979",
    tag: ["Aplikasi Perangkat Lunak", "Produktivitas"],
    summary: "Dan Bricklin dan Bob Frankston merilis VisiCalc, program spreadsheet pertama untuk komputer pribadi, yang merevolusi cara orang bekerja dengan data keuangan.",
    impacts: [
      "Menjadi 'killer app' pertama yang mendorong penjualan komputer pribadi.",
      "Mengubah cara bisnis melakukan perencanaan dan analisis keuangan.",
      "Menjadi cikal bakal aplikasi spreadsheet modern seperti Microsoft Excel dan Google Sheets."
    ],
    facts: [
      "VisiCalc awalnya dirilis untuk Apple II.",
      "VisiCalc dianggap sebagai salah satu aplikasi paling berpengaruh dalam sejarah komputasi pribadi."
    ]
  },
  {
    title: "TCP/IP (Protokol Internet)",
    year: "1983",
    tag: ["Jaringan", "Internet"],
    summary: "Vint Cerf dan Bob Kahn mengembangkan protokol TCP/IP yang menjadi standar komunikasi data di internet, memungkinkan interoperabilitas antar jaringan yang berbeda.",
    impacts: [
      "Menjadi fondasi teknis bagi internet global.",
      "Memungkinkan komunikasi data yang andal dan terdesentralisasi.",
      "Digunakan oleh hampir semua perangkat yang terhubung ke internet saat ini."
    ],
    facts: [
      "1 Januari 1983 sering disebut sebagai 'ulang tahun internet' ketika ARPANET beralih sepenuhnya ke TCP/IP.",
      "Cerf dan Kahn menerima Presidential Medal of Freedom atas kontribusi mereka."
    ]
  },
  {
    title: "Sistem Operasi GUI (Macintosh)",
    year: "1984",
    tag: ["Sistem Operasi", "Interaksi Manusia-Komputer"],
    summary: "Apple merilis Macintosh, komputer pertama yang mempopulerkan antarmuka pengguna grafis (GUI) dan mouse secara luas di pasar konsumen.",
    impacts: [
      "Membuat komputer lebih mudah digunakan oleh orang awam.",
      "Menjadi standar bagi sistem operasi modern (Windows, macOS, Linux).",
      "Memicu persaingan dalam desain antarmuka pengguna."
    ],
    facts: [
      "Macintosh diperkenalkan melalui iklan Super Bowl yang ikonik, '1984'.",
      "GUI pada Macintosh terinspirasi dari penelitian Xerox PARC."
    ]
  },
  {
    title: "World Wide Web (WWW)",
    year: "1989",
    tag: ["Internet", "Web"],
    summary: "Tim Berners-Lee di CERN mengusulkan World Wide Web, sistem hypertext yang memungkinkan akses dan berbagi informasi melalui internet menggunakan browser dan URL.",
    impacts: [
      "Membuat internet dapat diakses oleh jutaan orang di seluruh dunia.",
      "Menciptakan ekosistem web yang mencakup situs web, browser, dan mesin pencari.",
      "Mengubah cara manusia bekerja, belajar, berkomunikasi, dan berbisnis."
    ],
    facts: [
      "Situs web pertama diluncurkan pada tahun 1991.",
      "Berners-Lee menciptakan HTML, HTTP, dan URL, yang menjadi fondasi web modern."
    ]
  },
  {
    title: "Linux (Sistem Operasi Open Source)",
    year: "1991",
    tag: ["Sistem Operasi", "Open Source"],
    summary: "Linus Torvalds merilis kernel Linux, sistem operasi open source yang dikembangkan secara kolaboratif oleh komunitas global.",
    impacts: [
      "Menjadi salah satu sistem operasi paling banyak digunakan di server, superkomputer, dan perangkat Android.",
      "Membuktikan kekuatan model pengembangan open source.",
      "Mendorong inovasi dalam komputasi awan dan perangkat tertanam."
    ],
    facts: [
      "Linux awalnya dikembangkan sebagai proyek hobi Torvalds saat kuliah.",
      "Kernel Linux kini digunakan oleh miliaran perangkat di seluruh dunia, termasuk Android."
    ]
  },
  {
    title: "Search Engine (Google)",
    year: "1998",
    tag: ["Web", "Algoritma"],
    summary: "Larry Page dan Sergey Brin meluncurkan Google, mesin pencari yang menggunakan algoritma PageRank untuk memberikan hasil pencarian yang relevan berdasarkan struktur tautan web.",
    impacts: [
      "Merevolusi cara orang mengakses informasi di internet.",
      "Menjadi salah satu perusahaan teknologi paling berpengaruh di dunia.",
      "Mengubah industri periklanan dan pemasaran digital."
    ],
    facts: [
      "Google awalnya dikembangkan di Stanford University.",
      "PageRank mengukur pentingnya halaman web berdasarkan jumlah dan kualitas tautan yang mengarah ke halaman tersebut."
    ]
  },
  {
    title: "WiFi (Standar 802.11)",
    year: "1997",
    tag: ["Jaringan", "Komunikasi Nirkabel"],
    summary: "Standar IEEE 802.11 untuk jaringan area lokal nirkabel (WiFi) dirilis, memungkinkan koneksi internet tanpa kabel.",
    impacts: [
      "Membebaskan pengguna dari keterikatan kabel jaringan.",
      "Mendorong pertumbuhan perangkat mobile dan IoT.",
      "Menjadi standar konektivitas nirkabel di rumah, kantor, dan ruang publik."
    ],
    facts: [
      "WiFi menggunakan gelombang radio untuk mentransmisikan data.",
      "Teknologi dasar WiFi (frequency hopping) terkait dengan penemuan Hedy Lamarr pada 1940-an."
    ]
  },
  {
    title: "GPS (Global Positioning System)",
    year: "1978 (operasional penuh 1995)",
    tag: ["Navigasi", "Satelit"],
    summary: "Amerika Serikat mengembangkan GPS, sistem navigasi satelit global yang memungkinkan penentuan posisi dan waktu secara akurat di seluruh dunia.",
    impacts: [
      "Merevolusi navigasi, transportasi, dan logistik.",
      "Menjadi komponen penting dalam smartphone, kendaraan, dan aplikasi peta.",
      "Memungkinkan sinkronisasi waktu presisi tinggi untuk jaringan komputer."
    ],
    facts: [
      "GPS menggunakan konstelasi sekitar 30 satelit yang mengorbit Bumi.",
      "Sinyal GPS harus mengoreksi efek relativistik (dilasi waktu) agar akurat."
    ]
  },
  {
    title: "USB (Universal Serial Bus)",
    year: "1996",
    tag: ["Perangkat Keras", "Standar Koneksi"],
    summary: "USB dikembangkan oleh konsorsium perusahaan teknologi untuk menstandarkan koneksi periferal komputer, menggantikan berbagai port serial dan paralel yang berbeda-beda.",
    impacts: [
      "Menyederhanakan koneksi perangkat eksternal seperti keyboard, mouse, dan flash drive.",
      "Memungkinkan transfer data dan daya dalam satu kabel.",
      "Menjadi standar koneksi yang hampir universal di komputer modern."
    ],
    facts: [
      "USB awalnya dirilis pada tahun 1996 dengan kecepatan 12 Mbps.",
      "USB-C, generasi terbaru, mendukung transfer daya dan data berkecepatan tinggi serta dapat dibalik."
    ]
  },
  {
    title: "IPv6 (Protokol Internet Generasi Baru)",
    year: "1998",
    tag: ["Jaringan", "Internet"],
    summary: "IPv6 dikembangkan untuk mengatasi keterbatasan alamat IPv4 (32-bit) dengan menggunakan alamat 128-bit, menyediakan ruang alamat yang jauh lebih besar.",
    impacts: [
      "Memungkinkan pertumbuhan internet yang berkelanjutan dengan miliaran perangkat baru.",
      "Meningkatkan keamanan dan efisiensi routing.",
      "Menjadi fondasi bagi Internet of Things (IoT)."
    ],
    facts: [
      "IPv6 menyediakan sekitar 3,4 × 10^38 alamat, cukup untuk memberikan alamat IP ke setiap atom di Bumi.",
      "Adopsi IPv6 masih berlangsung secara bertahap di seluruh dunia."
    ]
  },
  {
    title: "Cloud Computing",
    year: "2006",
    tag: ["Komputasi Awan", "Infrastruktur"],
    summary: "Amazon Web Services (AWS) meluncurkan layanan cloud computing komersial pertama (EC2 dan S3), memungkinkan perusahaan menyewa sumber daya komputasi melalui internet.",
    impacts: [
      "Mengubah cara perusahaan membangun dan menjalankan aplikasi.",
      "Menghilangkan kebutuhan investasi besar dalam infrastruktur fisik.",
      "Mendorong inovasi dalam big data, AI, dan aplikasi web modern."
    ],
    facts: [
      "Istilah 'cloud computing' dipopulerkan oleh Eric Schmidt (Google) sekitar tahun 2006.",
      "Cloud computing menjadi fondasi bagi layanan seperti Netflix, Spotify, dan aplikasi modern lainnya."
    ]
  },
  {
    title: "Blockchain dan Bitcoin",
    year: "2008–2009",
    tag: ["Keamanan", "Teknologi Terdistribusi"],
    summary: "Satoshi Nakamoto (pseudonim) memperkenalkan Bitcoin, mata uang kripto pertama yang menggunakan teknologi blockchain untuk mencatat transaksi secara terdesentralisasi dan aman.",
    impacts: [
      "Memperkenalkan konsep ledger terdistribusi yang tidak dapat diubah.",
      "Memicu gelombang inovasi dalam cryptocurrency dan aplikasi blockchain.",
      "Menginspirasi pengembangan smart contracts dan aplikasi terdesentralisasi (DApps)."
    ],
    facts: [
      "Bitcoin pertama ditambang pada Januari 2009.",
      "Identitas asli Satoshi Nakamoto hingga kini masih misterius."
    ]
  },
  {
    title: "Deep Learning (AlexNet)",
    year: "2012",
    tag: ["Kecerdasan Buatan", "Machine Learning"],
    summary: "Alex Krizhevsky, Ilya Sutskever, dan Geoffrey Hinton memenangkan kompetisi ImageNet menggunakan Convolutional Neural Network (CNN) yang dalam (AlexNet), memicu revolusi deep learning.",
    impacts: [
      "Membuktikan keunggulan deep learning dalam pengenalan gambar.",
      "Memicu adopsi luas deep learning dalam computer vision, NLP, dan bidang lainnya.",
      "Menjadi tonggak kebangkitan AI modern."
    ],
    facts: [
      "AlexNet dilatih menggunakan GPU, yang memungkinkan pemrosesan data dalam skala besar.",
      "Penurunan error rate yang drastis membuat komunitas AI terkejut dan beralih ke deep learning."
    ]
  },
  {
    title: "Transformer (Arsitektur NLP)",
    year: "2017",
    tag: ["Kecerdasan Buatan", "NLP"],
    summary: "Peneliti Google memperkenalkan arsitektur Transformer dalam makalah 'Attention Is All You Need', yang merevolusi pemrosesan bahasa alami dengan mekanisme self-attention.",
    impacts: [
      "Menjadi fondasi bagi model bahasa besar (LLM) seperti GPT, BERT, dan ChatGPT.",
      "Memungkinkan terjemahan mesin, ringkasan teks, dan generasi teks yang lebih akurat.",
      "Mengubah lanskap AI dan aplikasi berbasis bahasa."
    ],
    facts: [
      "Transformer menggantikan arsitektur RNN dan LSTM yang lebih lambat.",
      "Mekanisme 'attention' memungkinkan model untuk fokus pada bagian relevan dari input."
    ]
  },
  {
    title: "ChatGPT (Model Bahasa Besar)",
    year: "2022",
    tag: ["Kecerdasan Buatan", "NLP"],
    summary: "OpenAI merilis ChatGPT, model bahasa besar berbasis GPT-3.5 yang mampu memahami dan menghasilkan teks mirip manusia, serta berinteraksi dalam percakapan.",
    impacts: [
      "Membuat AI generatif dapat diakses oleh publik secara luas.",
      "Memicu gelombang investasi dan pengembangan AI di seluruh industri.",
      "Mengubah cara orang bekerja, belajar, dan berinteraksi dengan teknologi."
    ],
    facts: [
      "ChatGPT mencapai 100 juta pengguna aktif dalam waktu dua bulan, menjadikannya aplikasi konsumen dengan pertumbuhan tercepat saat itu.",
      "Model ini dilatih pada sejumlah besar data teks dari internet."
    ]
  },
  {
    title: "Pengembangan Awal Kecerdasan Buatan (Logic Theorist)",
    year: "1956",
    tag: ["Kecerdasan Buatan", "Sejarah AI"],
    summary: "Allen Newell, Herbert Simon, dan Cliff Shaw mengembangkan Logic Theorist, program AI pertama yang mampu membuktikan teorema matematika, menandai lahirnya bidang AI.",
    impacts: [
      "Menjadi program AI pertama yang menunjukkan penalaran simbolik.",
      "Memperkenalkan konsep pemrosesan simbolik dalam AI.",
      "Memicu antusiasme dan pendanaan untuk penelitian AI pada dekade berikutnya."
    ],
    facts: [
      "Istilah 'Artificial Intelligence' diciptakan pada konferensi Dartmouth pada tahun 1956.",
      "Logic Theorist mampu membuktikan 38 dari 52 teorema dalam Principia Mathematica."
    ]
  },
  {
    title: "Perceptron (Jaringan Saraf Tiruan Pertama)",
    year: "1958",
    tag: ["Kecerdasan Buatan", "Machine Learning"],
    summary: "Frank Rosenblatt mengembangkan Perceptron, model jaringan saraf tiruan pertama yang dapat belajar dari data melalui penyesuaian bobot.",
    impacts: [
      "Menjadi cikal bakal jaringan saraf modern dan deep learning.",
      "Memperkenalkan konsep pembelajaran mesin dari data.",
      "Memicu gelombang pertama penelitian neural network."
    ],
    facts: [
      "Perceptron awalnya diimplementasikan dalam perangkat keras, bukan perangkat lunak.",
      "Perceptron hanya mampu menyelesaikan masalah linear, keterbatasan yang kemudian diatasi oleh multilayer perceptron."
    ]
  },
  {
    title: "Sistem Pakar (Expert Systems)",
    year: "1970-an",
    tag: ["Kecerdasan Buatan", "Sistem Pakar"],
    summary: "Sistem pakar seperti MYCIN dan DENDRAL dikembangkan untuk meniru kemampuan pengambilan keputusan seorang ahli di bidang tertentu, menggunakan basis pengetahuan dan mesin inferensi.",
    impacts: [
      "Menjadi aplikasi AI komersial pertama yang sukses.",
      "Digunakan dalam diagnosis medis, eksplorasi mineral, dan konfigurasi komputer.",
      "Meletakkan dasar bagi sistem berbasis pengetahuan dan AI modern."
    ],
    facts: [
      "MYCIN mampu mendiagnosis infeksi darah dengan akurasi setara dokter spesialis.",
      "Sistem pakar mencapai puncak popularitasnya pada 1980-an sebelum mengalami 'AI winter'."
    ]
  },
  {
    title: "Deep Blue (Catur Komputer)",
    year: "1997",
    tag: ["Kecerdasan Buatan", "Permainan"],
    summary: "Komputer Deep Blue milik IBM mengalahkan juara dunia catur Garry Kasparov dalam pertandingan enam game, menandai pertama kalinya komputer mengalahkan juara dunia catur.",
    impacts: [
      "Menjadi tonggak sejarah dalam AI dan komputasi.",
      "Membuktikan kemampuan komputer dalam memproses dan menganalisis sejumlah besar kemungkinan.",
      "Memicu diskusi tentang batas antara kecerdasan manusia dan mesin."
    ],
    facts: [
      "Deep Blue mampu mengevaluasi sekitar 200 juta posisi catur per detik.",
      "Kemenangan Deep Blue dianggap sebagai momen penting dalam sejarah AI."
    ]
  },
  {
    title: "AlphaGo (AI untuk Permainan Go)",
    year: "2016",
    tag: ["Kecerdasan Buatan", "Reinforcement Learning"],
    summary: "AlphaGo dari DeepMind mengalahkan juara dunia Go, Lee Sedol, dalam pertandingan bersejarah, menggunakan kombinasi deep learning dan reinforcement learning.",
    impacts: [
      "Menunjukkan kemampuan AI dalam menguasai permainan yang sangat kompleks.",
      "Memajukan teknik reinforcement learning dan pencarian pohon Monte Carlo.",
      "Menginspirasi pengembangan AI untuk aplikasi dunia nyata."
    ],
    facts: [
      "Go memiliki lebih banyak kemungkinan posisi daripada jumlah atom di alam semesta.",
      "Kemenangan AlphaGo disaksikan oleh lebih dari 200 juta orang di seluruh dunia."
    ]
  },
  {
    title: "Model Bahasa Besar (Large Language Models/LLM)",
    year: "2018–sekarang",
    tag: ["Kecerdasan Buatan", "NLP"],
    summary: "Model bahasa besar seperti BERT (2018), GPT-3 (2020), dan GPT-4 (2023) dikembangkan menggunakan arsitektur Transformer dengan miliaran parameter, memungkinkan pemahaman dan generasi teks yang sangat canggih.",
    impacts: [
      "Merevolusi pemrosesan bahasa alami dan aplikasi berbasis teks.",
      "Memungkinkan terjemahan, ringkasan, pembuatan konten, dan chatbots yang lebih baik.",
      "Menjadi fondasi bagi AI generatif modern."
    ],
    facts: [
      "GPT-3 memiliki 175 miliar parameter, salah satu model AI terbesar yang pernah dibuat.",
      "Model-model ini dilatih pada data teks dalam jumlah yang sangat besar dari internet."
    ]
  },
  {
    title: "Sistem Operasi Android",
    year: "2008",
    tag: ["Sistem Operasi", "Mobile"],
    summary: "Google merilis Android, sistem operasi berbasis Linux untuk perangkat mobile, yang kemudian menjadi sistem operasi smartphone paling banyak digunakan di dunia.",
    impacts: [
      "Mendemokratisasi akses smartphone di seluruh dunia.",
      "Menciptakan ekosistem aplikasi mobile terbesar.",
      "Mendorong inovasi dalam komputasi mobile dan perangkat wearable."
    ],
    facts: [
      "Android awalnya dikembangkan oleh Android Inc. sebelum diakuisisi Google pada 2005.",
      "Android kini berjalan di lebih dari 2,5 miliar perangkat aktif di seluruh dunia."
    ]
  },
  {
    title: "iPhone (Smartphone Modern)",
    year: "2007",
    tag: ["Perangkat Mobile", "Interaksi Manusia-Komputer"],
    summary: "Steve Jobs dan Apple memperkenalkan iPhone, smartphone pertama dengan layar sentuh multi-touch dan antarmuka yang sepenuhnya berbasis sentuhan, mengubah industri mobile.",
    impacts: [
      "Mendefinisikan ulang kategori smartphone dan standar desain perangkat mobile.",
      "Memicu revolusi aplikasi mobile dan ekonomi app store.",
      "Mengubah cara orang berkomunikasi, mengakses informasi, dan menghibur diri."
    ],
    facts: [
      "iPhone pertama diluncurkan pada 29 Juni 2007.",
      "iPhone memperkenalkan konsep 'app store' yang kemudian diikuti oleh platform lain."
    ]
  },
  {
    title: "Git (Sistem Kontrol Versi Terdistribusi)",
    year: "2005",
    tag: ["Perangkat Lunak", "Kolaborasi"],
    summary: "Linus Torvalds mengembangkan Git, sistem kontrol versi terdistribusi yang memungkinkan pengembang bekerja secara kolaboratif dan melacak perubahan kode dengan efisien.",
    impacts: [
      "Merevolusi cara tim pengembang bekerja sama dalam proyek perangkat lunak.",
      "Menjadi standar industri untuk version control.",
      "Memungkinkan platform seperti GitHub dan GitLab yang mengubah ekosistem open source."
    ],
    facts: [
      "Git dikembangkan untuk mengelola kernel Linux yang memiliki ribuan kontributor.",
      "Git memungkinkan operasi branching dan merging yang sangat cepat."
    ]
  },
  {
    title: "Docker (Containerization)",
    year: "2013",
    tag: ["Perangkat Lunak", "DevOps"],
    summary: "Docker memperkenalkan platform container yang memungkinkan pengembang mengemas aplikasi beserta dependensinya, sehingga dapat berjalan konsisten di berbagai lingkungan.",
    impacts: [
      "Menyederhanakan deployment dan scaling aplikasi.",
      "Menjadi fondasi bagi arsitektur microservices dan DevOps modern.",
      "Mempercepat siklus pengembangan dan rilis perangkat lunak."
    ],
    facts: [
      "Docker menggunakan teknologi container Linux (cgroups dan namespaces).",
      "Docker image dapat dijalankan di mana saja, dari laptop hingga server cloud."
    ]
  },
  {
    title: "Kubernetes (Orkestrasi Container)",
    year: "2014",
    tag: ["Perangkat Lunak", "DevOps"],
    summary: "Google merilis Kubernetes, platform orkestrasi container open-source yang mengotomatiskan deployment, scaling, dan manajemen aplikasi berbasis container.",
    impacts: [
      "Menjadi standar de-facto untuk orkestrasi container skala besar.",
      "Memungkinkan pengelolaan aplikasi yang kompleks dengan reliability tinggi.",
      "Mendukung pertumbuhan cloud-native dan microservices."
    ],
    facts: [
      "Kubernetes awalnya dikembangkan oleh Google berdasarkan pengalaman mereka mengelola container dalam skala besar.",
      "Nama 'Kubernetes' berasal dari bahasa Yunani yang berarti 'juru mudi' atau 'pilot'."
    ]
  },
  {
    title: "TensorFlow (Framework Machine Learning)",
    year: "2015",
    tag: ["Kecerdasan Buatan", "Perangkat Lunak"],
    summary: "Google merilis TensorFlow, framework open-source untuk machine learning dan deep learning yang memungkinkan pengembang membangun dan melatih model AI dengan lebih mudah.",
    impacts: [
      "Mendemokratisasi pengembangan AI dan machine learning.",
      "Menjadi salah satu framework AI paling populer di dunia.",
      "Mempercepat penelitian dan aplikasi AI di berbagai industri."
    ],
    facts: [
      "TensorFlow awalnya dikembangkan oleh tim Google Brain.",
      "TensorFlow mendukung komputasi pada CPU, GPU, dan TPU."
    ]
  },
  {
    title: "PyTorch (Framework Deep Learning)",
    year: "2016",
    tag: ["Kecerdasan Buatan", "Perangkat Lunak"],
    summary: "Facebook (Meta) merilis PyTorch, framework deep learning open-source yang fleksibel dan mudah digunakan, terutama untuk penelitian dan pengembangan model AI.",
    impacts: [
      "Menjadi framework pilihan utama bagi banyak peneliti AI.",
      "Mendorong inovasi dalam deep learning dan aplikasi AI.",
      "Bersaing dengan TensorFlow dalam ekosistem pengembangan AI."
    ],
    facts: [
      "PyTorch dikenal karena antarmuka yang 'pythonic' dan dinamis.",
      "PyTorch digunakan untuk melatih model-model besar seperti GPT dan BERT."
    ]
  },
  {
    title: "HTTP/2 dan HTTP/3 (Protokol Web Modern)",
    year: "2015 (HTTP/2) dan 2022 (HTTP/3)",
    tag: ["Jaringan", "Web"],
    summary: "HTTP/2 dan HTTP/3 dikembangkan untuk meningkatkan kecepatan dan efisiensi komunikasi web, dengan fitur seperti multiplexing, kompresi header, dan protokol QUIC.",
    impacts: [
      "Mempercepat loading halaman web dan mengurangi latensi.",
      "Meningkatkan efisiensi jaringan dan pengalaman pengguna.",
      "Menjadi standar baru dalam komunikasi web modern."
    ],
    facts: [
      "HTTP/2 didasarkan pada protokol SPDY yang dikembangkan Google.",
      "HTTP/3 menggunakan QUIC (Quick UDP Internet Connections) yang dikembangkan Google."
    ]
  },
  {
    title: "5G (Jaringan Seluler Generasi Kelima)",
    year: "2019",
    tag: ["Jaringan", "Telekomunikasi"],
    summary: "5G diluncurkan secara komersial, menawarkan kecepatan data yang jauh lebih tinggi, latensi rendah, dan kapasitas koneksi yang lebih besar dibandingkan generasi sebelumnya.",
    impacts: [
      "Memungkinkan aplikasi seperti kendaraan otonom, IoT skala besar, dan realitas virtual.",
      "Merevolusi industri telekomunikasi dan mobile broadband.",
      "Menjadi fondasi bagi ekonomi digital dan transformasi industri."
    ],
    facts: [
      "5G dapat mencapai kecepatan hingga 10 Gbps, sekitar 100 kali lebih cepat dari 4G.",
      "5G menggunakan frekuensi radio yang lebih tinggi (mmWave) untuk kecepatan tinggi."
    ]
  }
];
