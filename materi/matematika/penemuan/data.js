const data = [
  {
    title: "Tulang Ishango",
    year: "c. 20.000 SM",
    tag: ["Aritmetika", "Prasejarah"],
    summary: "Artefak tulang dari Zaire (kini RD Kongo) dengan goresan berkelompok yang diduga merepresentasikan barisan bilangan, termasuk bilangan prima dan operasi kelipatan dua. Ini adalah salah satu objek matematis tertua yang diketahui, menunjukkan bahwa manusia prasejarah telah melakukan abstraksi numerik jauh sebelum tulisan ditemukan.",
    impacts: [
      "Membuktikan bahwa akar pemikiran matematis sudah ada sejak era prasejarah, jauh sebelum peradaban klasik",
      "Menjadi bukti material tertua tentang penggunaan pola bilangan dan kemungkinan sistem basis campuran (10 dan 12)"
    ],
    facts: [
      "Tulang ini ditemukan pada 1950 oleh geolog Belgia Jean de Heinzelin di dekat sumber Sungai Nil.",
      "Salah satu kolom goresan berisi deret 11, 13, 17, 19—yang oleh sebagian peneliti ditafsirkan sebagai daftar bilangan prima antara 10 dan 20.",
      "Penanggalan karbon menunjukkan usia artefak ini kemungkinan besar berada dalam rentang 20.000–26.000 tahun sebelum sekarang, meskipun beberapa sumber menyebut angka 18.000–20.000 SM."
    ]
  },
  {
    title: "Plimpton 322",
    year: "c. 1800 SM",
    tag: ["Geometri", "Teori Bilangan"],
    summary: "Tablet tanah liat Babilonia berisi 15 baris tripel Pythagoras (pasangan bilangan bulat yang memenuhi $a^2 + b^2 = c^2$) dalam sistem basis 60. Tablet ini menunjukkan bahwa bangsa Babilonia telah memahami hubungan sisi segitiga siku-siku lebih dari seribu tahun sebelum Pythagoras, dan ini adalah tabel tripel Pythagoras, bukan tabel trigonometri dalam pengertian modern.",
    impacts: [
      "Menjadi bukti tertua pengetahuan tentang tripel Pythagoras, mendahului Pythagoras lebih dari 1.000 tahun",
      "Mengungkap tingkat lanjut aritmetika Babilonia, termasuk kemampuan menghasilkan tripel secara sistematis"
    ],
    facts: [
      "Tablet ini dinamai sesuai koleksi George Arthur Plimpton, yang membelinya pada 1922.",
      "Meskipun sering disebut 'tabel trigonometri', para sejarawan menegaskan bahwa konsep sudut pada masa Babilonia berbeda dari trigonometri modern."
    ]
  },
  {
    title: "Papirus Rhind",
    year: "c. 1650 SM",
    tag: ["Aritmetika", "Geometri"],
    summary: "Dokumen matematika Mesir kuno yang disalin oleh juru tulis Ahmes dari sumber yang lebih tua. Papirus ini memuat sekitar 85 soal tentang pecahan satuan, persamaan linear, luas, dan volume—termasuk pendekatan nilai π—yang menjadi salah satu sumber utama pengetahuan matematika Mesir.",
    impacts: [
      "Menjadi sumber primer terpenting untuk memahami matematika Mesir kuno",
      "Menunjukkan penguasaan pecahan satuan dan metode penyelesaian persamaan yang menjadi ciri khas aritmetika Mesir"
    ],
    facts: [
      "Papirus ini dinamai Alexander Henry Rhind, yang membelinya di Luxor pada 1858.",
      "Salah satu soal terkenal di dalamnya adalah 'soal 79' yang melibatkan deret geometri, sering dikaitkan dengan teka-teki 'rumah tujuh kucing'."
    ]
  },
  {
    title: "Teorema Thales",
    year: "c. 600 SM",
    tag: ["Geometri"],
    summary: "Thales dari Miletus merumuskan bahwa sudut yang dibentuk oleh diameter pada keliling lingkaran adalah sudut siku-siku, serta teorema proporsionalitas segmen garis sejajar. Ia dianggap sebagai orang pertama yang membuktikan pernyataan geometris secara deduktif, bukan sekadar mengamati pola.",
    impacts: [
      "Menandai kelahiran geometri deduktif dalam tradisi Yunani",
      "Menjadi fondasi bagi perkembangan teorema proporsionalitas yang kemudian disistematisasi dalam Elemen Euclid"
    ],
    facts: [
      "Thales dianggap sebagai salah satu dari Tujuh Orang Bijak Yunani dan sering disebut 'bapak geometri deduktif'.",
      "Teorema proporsionalitas yang menyandang namanya (Thales' theorem) menyatakan bahwa garis sejajar yang memotong dua sisi segitiga membagi sisi-sisi itu dalam perbandingan yang sama."
    ]
  },
  {
    title: "Teorema Pythagoras",
    year: "c. 500 SM",
    tag: ["Geometri", "Trigonometri"],
    summary: "Teorema yang menyatakan bahwa dalam segitiga siku-siku, kuadrat panjang sisi miring sama dengan jumlah kuadrat panjang kedua sisi lainnya ($a^2 + b^2 = c^2$). Pythagoras dan sekolahnya diyakini sebagai yang pertama memberikan pembuktian formal di dunia Yunani, meskipun hubungan ini sudah dikenal oleh Babilonia dan India sebelumnya.",
    impacts: [
      "Menjadi fondasi mutlak bagi trigonometri, geometri analitik, dan geometri diferensial",
      "Digunakan secara masif dalam arsitektur, navigasi, dan ilmu ukur tanah sepanjang sejarah"
    ],
    facts: [
      "Meskipun dinamai Pythagoras, tablet Plimpton 322 dari Babilonia (c. 1800 SM) sudah memuat tripel Pythagoras.",
      "Kaum Pythagorean meyakini bahwa seluruh alam semesta dapat dijelaskan melalui bilangan dan rasio harmonis.",
      "Pythagoras sendiri hidup sekitar 570–495 SM, sehingga periode aktivitas sekolahnya pada akhir abad ke-6 SM menjadi konteks yang lebih tepat untuk penetapan tanggal ini."
    ]
  },
  {
    title: "Elemen Euclid",
    year: "c. 300 SM",
    tag: ["Geometri", "Logika Matematika"],
    summary: "Risalah 13 buku yang menyistematisasi geometri dan teori bilangan elementer Yunani ke dalam struktur aksiomatik-deduktif: definisi, postulat, dan pembuktian proposisi. Elemen menjadi teks matematika paling berpengaruh sepanjang sejarah dan model bagi metode aksiomatik dalam matematika.",
    impacts: [
      "Menjadi buku teks matematika tertua yang masih digunakan secara berkelanjutan hingga abad ke-20",
      "Menetapkan standar pembuktian deduktif dan struktur aksiomatik yang menjadi fondasi matematika modern"
    ],
    facts: [
      "Elemen memuat pembuktian Teorema Pythagoras (Proposisi 47 Buku I) yang menjadi rujukan selama lebih dari dua milenium.",
      "Euclid juga membuktikan bahwa bilangan prima tidak terhingga banyaknya dan memberikan algoritma untuk mencari FPB (Algoritma Euclid)."
    ]
  },
  {
    title: "Metode Archimedes (Kalkulus Awal)",
    year: "c. 250 SM",
    tag: ["Geometri", "Analisis"],
    summary: "Archimedes mengembangkan metode 'exhaustion' untuk menghitung luas dan volume bangun lengkung—termasuk lingkaran, bola, dan parabola—dengan mendekatinya melalui poligon berisi banyak sisi. Ia juga memberikan batas atas dan bawah untuk π serta merumuskan prinsip tuas dan hidrostatika.",
    impacts: [
      "Menjadi cikal bakal konsep limit dan integral yang kemudian diformalkan dalam kalkulus",
      "Memberikan pendekatan numerik π yang menjadi standar selama berabad-abad"
    ],
    facts: [
      "Archimedes membuktikan bahwa volume bola adalah dua pertiga volume silinder yang menyelimutinya, dan meminta gambar itu diukir di batu nisannya.",
      "Ia dianggap sebagai salah satu matematikawan terbesar sepanjang masa dan 'bapak matematika terapan' karena kontribusinya pada mekanika dan hidrostatika."
    ]
  },
  {
    title: "Sembilan Bab tentang Seni Matematika",
    year: "c. 100 SM–50 M",
    tag: ["Aljabar", "Aritmetika"],
    summary: "Kompilasi matematika Tiongkok kuno yang menjadi teks standar selama hampir dua milenium. Buku ini memuat 246 soal tentang aritmetika, pecahan, luas, volume, persamaan linear, dan segitiga siku-siku, termasuk penggunaan metode eliminasi untuk sistem persamaan linear.",
    impacts: [
      "Menjadi sumber matematika paling penting di Tiongkok dan Asia Timur, sebanding dengan Elemen Euclid di Barat",
      "Memuat versi awal metode eliminasi Gauss dan algoritma akar kuadrat yang sistematis"
    ],
    facts: [
      "Bab 8 memuat metode 'aturan array persegi panjang' yang merupakan pendahulu eliminasi Gauss untuk menyelesaikan sistem persamaan linear.",
      "Teks ini disusun oleh para sarjana Dinasti Han dan kemudian dikomentari oleh Liu Hui pada abad ke-3 M."
    ]
  },
  {
    title: "Angka Nol (Śūnya)",
    year: "628 M",
    tag: ["Aritmetika", "Aljabar"],
    summary: "Brahmagupta dalam kitab Brāhmasphuṭasiddhānta adalah matematikawan pertama yang menetapkan aturan aritmetika formal untuk nol sebagai bilangan yang berdiri sendiri—bukan sekadar penanda kekosongan—termasuk aturan penjumlahan, pengurangan, dan perkalian dengan nol.",
    impacts: [
      "Menjadi fondasi mutlak bagi sistem bilangan desimal posisional yang digunakan di seluruh dunia saat ini",
      "Memungkinkan perkembangan aljabar dan kalkulus karena nol menyediakan representasi formal untuk 'tidak ada' dalam persamaan"
    ],
    facts: [
      "Brahmagupta juga merumuskan aturan untuk bilangan negatif ('utang' dan 'kekayaan'), yang menjadi dasar aritmetika bertanda.",
      "Konsep nol sebagai bilangan kemudian menyebar ke dunia Islam dan Eropa melalui karya Al-Khwarizmi dan Fibonacci."
    ]
  },
  {
    title: "Aljabar (Kitab al-Jabr)",
    year: "c. 820 M",
    tag: ["Aljabar", "Aritmetika"],
    summary: "Al-Khwarizmi menulis 'Al-Kitab al-mukhtasar fi hisab al-jabr wa'l-muqabala' yang memisahkan aljabar dari aritmetika menjadi disiplin ilmu tersendiri. Di dalamnya, ia memperkenalkan metode sistematis untuk memanipulasi persamaan, memindahkan suku, dan menyelesaikan persamaan linear serta kuadratik.",
    impacts: [
      "Menjadi fondasi bagi seluruh cabang aljabar modern",
      "Kata 'aljabar' berasal langsung dari 'al-jabr' dalam judul kitabnya, dan nama Al-Khwarizmi dilatinkan menjadi 'Algoritmi'—asal istilah 'algoritma'"
    ],
    facts: [
      "Al-Khwarizmi juga menulis kitab tentang sistem bilangan Hindu-Arab yang berperan besar dalam menyebarkan sistem desimal posisional ke dunia Islam dan Eropa.",
      "Karyanya menjadi jembatan antara matematika Yunani dan India dengan tradisi matematika Eropa abad pertengahan."
    ]
  },
  {
    title: "Klasifikasi Persamaan Kubik",
    year: "1070 M",
    tag: ["Aljabar", "Geometri"],
    summary: "Omar Khayyam menulis 'Treatise on Demonstration of Problems of Algebra' yang mengklasifikasikan semua persamaan kubik ke dalam 25 tipe dan menyelesaikannya melalui konstruksi geometris menggunakan irisan kerucut. Ia juga menyadari bahwa beberapa persamaan kubik tidak dapat diselesaikan dengan penggaris dan jangka saja.",
    impacts: [
      "Menjadi karya sistematis pertama tentang persamaan kubik dan meletakkan dasar bagi geometri analitik",
      "Mengungkap keterbatasan konstruksi penggaris-jangka, yang kemudian menjadi tema sentral dalam aljabar modern"
    ],
    facts: [
      "Khayyam menyatakan bahwa solusi persamaan kubik tertentu memerlukan irisan kerucut dan tidak mungkin diselesaikan dengan penggaris dan jangka.",
      "Selain matematika, ia dikenal sebagai penyair melalui Rubaiyat, dan berkontribusi pada reformasi kalender Persia."
    ]
  },
  {
    title: "Liber Abaci dan Deret Fibonacci",
    year: "1202 M",
    tag: ["Aritmetika", "Aljabar"],
    summary: "Fibonacci (Leonardo dari Pisa) menulis 'Liber Abaci' yang memperkenalkan sistem bilangan Hindu-Arab (0–9) dan metode aritmetikanya ke Eropa. Buku ini juga memuat soal terkenal tentang perkembangbiakan kelinci yang melahirkan barisan Fibonacci.",
    impacts: [
      "Memicu revolusi aritmetika di Eropa dengan menggantikan angka Romawi dan abakus dengan sistem desimal posisional",
      "Barisan Fibonacci menjadi salah satu barisan paling terkenal dalam matematika dan muncul dalam berbagai fenomena alam"
    ],
    facts: [
      "Fibonacci mempelajari sistem bilangan Arab saat berdagang di Afrika Utara bersama ayahnya.",
      "Barisan Fibonacci (1, 1, 2, 3, 5, 8, …) memiliki kaitan erat dengan rasio emas dan banyak ditemukan dalam pola pertumbuhan tanaman."
    ]
  },
  {
    title: "Logaritma",
    year: "1614 M",
    tag: ["Aljabar", "Analisis"],
    summary: "John Napier menerbitkan 'Mirifici Logarithmorum Canonis Descriptio' yang memperkenalkan logaritma sebagai alat untuk menyederhanakan perkalian dan pembagian dengan mengubahnya menjadi penjumlahan dan pengurangan. Tabel logaritma Napier segera menjadi alat hitung tak tergantikan bagi astronom dan insinyur.",
    impacts: [
      "Mengubah praktik komputasi ilmiah dengan menyediakan cara efisien untuk perkalian, pembagian, dan akar",
      "Menjadi fondasi bagi perkembangan fungsi logaritma dan eksponensial dalam kalkulus"
    ],
    facts: [
      "Napier awalnya menyebut logaritma sebagai 'bilangan artifisial' dan mengembangkan idenya terutama untuk keperluan trigonometri.",
      "Henry Briggs kemudian menyederhanakan logaritma Napier menjadi logaritma basis 10 yang kita kenal sebagai logaritma umum."
    ]
  },
  {
    title: "Geometri Analitik",
    year: "1637 M",
    tag: ["Geometri", "Aljabar"],
    summary: "René Descartes dalam 'La Géométrie' memperkenalkan sistem koordinat yang memungkinkan representasi kurva geometris sebagai persamaan aljabar. Ini menyatukan geometri dan aljabar, memungkinkan penyelesaian masalah geometri melalui manipulasi persamaan.",
    impacts: [
      "Menjadi fondasi bagi kalkulus, fisika matematis, dan seluruh cabang geometri modern",
      "Membuka jalan bagi representasi grafis fungsi dan analisis kurva melalui persamaan"
    ],
    facts: [
      "Descartes dianggap sebagai 'bapak filsafat modern' dan geometri analitiknya muncul sebagai lampiran dari karyanya tentang metode ilmiah.",
      "Pierre de Fermat secara independen mengembangkan ide serupa, dan keduanya sering dianggap sebagai penemu bersama geometri analitik."
    ]
  },
  {
    title: "Kalkulus Diferensial dan Integral",
    year: "c. 1665–1684",
    tag: ["Analisis", "Geometri"],
    summary: "Isaac Newton (metode fluxions, 1665) dan Gottfried Wilhelm Leibniz (calculus differentialis, 1684) secara independen mengembangkan kalkulus—alat matematika untuk mempelajari laju perubahan dan akumulasi. Leibniz mengembangkan notasi $dy/dx$ dan $\int$ yang masih digunakan hingga kini.",
    impacts: [
      "Menjadi bahasa universal fisika modern, teknik, ekonomi, dan hampir semua ilmu kuantitatif",
      "Memungkinkan penyelesaian masalah yang sebelumnya mustahil, seperti luas daerah lengkung dan gerak benda"
    ],
    facts: [
      "Newton mengembangkan kalkulus untuk memecahkan masalah gerak planet, sedangkan Leibniz mengembangkannya sebagai sistem simbolik umum.",
      "Kedua matematikawan terlibat dalam sengketa prioritas yang pahit, tetapi notasi Leibniz-lah yang akhirnya diadopsi secara universal."
    ]
  },
  {
    title: "Teori Probabilitas",
    year: "1654 M",
    tag: ["Probabilitas", "Kombinatorika"],
    summary: "Korespondensi antara Blaise Pascal dan Pierre de Fermat tentang masalah permainan dadu melahirkan teori probabilitas matematis. Mereka mengembangkan metode sistematis untuk menghitung peluang dan nilai harapan, termasuk segitiga Pascal dan prinsip kombinatorial.",
    impacts: [
      "Menjadi dasar bagi statistika, ilmu aktuaria, keuangan kuantitatif, dan pengambilan keputusan rasional",
      "Mengubah cara manusia memahami ketidakpastian dari takdir menjadi fenomena yang dapat dikuantifikasi"
    ],
    facts: [
      "Masalah pemicunya adalah 'problem of points': bagaimana membagi taruhan secara adil jika permainan berhenti sebelum selesai.",
      "Pascal dan Fermat tidak pernah menerbitkan teori mereka bersama; kontribusi mereka tersebar dalam surat-menyurat dan karya terpisah."
    ]
  },
  {
    title: "Teori Grafik (Jembatan Königsberg)",
    year: "1736 M",
    tag: ["Kombinatorika", "Topologi"],
    summary: "Leonhard Euler memecahkan masalah Tujuh Jembatan Königsberg dengan membuktikan bahwa tidak ada rute yang melintasi setiap jembatan tepat sekali. Dalam prosesnya, ia meletakkan dasar teori grafik dengan merepresentasikan daratan sebagai simpul dan jembatan sebagai sisi.",
    impacts: [
      "Menjadi titik awal teori grafik, salah satu cabang kombinatorika yang paling banyak aplikasinya",
      "Memperkenalkan gagasan invariant topologis (derajat simpul) yang tidak bergantung pada bentuk geometris"
    ],
    facts: [
      "Euler membuktikan bahwa perjalanan semacam itu hanya mungkin jika setiap simpul memiliki derajat genap, atau tepat dua simpul berderajat ganjil.",
      "Makalahnya pada 1736 dianggap sebagai kontribusi paling awal pada teori grafik."
    ]
  },
  {
    title: "Rumus Euler ($e^{i\pi} + 1 = 0$)",
    year: "1748 M",
    tag: ["Analisis", "Bilangan Kompleks"],
    summary: "Leonhard Euler merumuskan identitas $e^{i\pi} + 1 = 0$ yang menghubungkan lima konstanta fundamental matematika: $e$, $i$, $\pi$, $1$, dan $0$. Rumus ini adalah kasus khusus dari rumus Euler $e^{ix} = \cos x + i \sin x$ yang menjembatani fungsi eksponensial dan trigonometri.",
    impacts: [
      "Menjadi salah satu persamaan paling indah dan mendalam dalam matematika, menyatukan cabang-cabang yang tampak terpisah",
      "Menjadi alat penting dalam analisis Fourier, teknik elektro, dan fisika kuantum"
    ],
    facts: [
      "Richard Feynman menyebut identitas ini sebagai 'permata matematika' dan 'rumus paling luar biasa dalam matematika'.",
      "Euler kehilangan penglihatan matanya pada usia lanjut, tetapi produktivitasnya tetap luar biasa hingga akhir hidupnya."
    ]
  },
  {
    title: "Aljabar Boolean",
    year: "1847–1854",
    tag: ["Logika", "Aljabar"],
    summary: "George Boole dalam 'The Mathematical Analysis of Logic' (1847) dan 'The Laws of Thought' (1854) memperkenalkan sistem aljabar yang menerapkan metode matematika pada logika. Dengan merepresentasikan benar/salah sebagai 1/0 dan operasi logika sebagai operasi aljabar, Boole menciptakan bahasa formal untuk penalaran.",
    impacts: [
      "Menjadi fondasi teoretis bagi desain sirkuit digital dan arsitektur komputer modern",
      "Membuka jalan bagi logika simbolik modern dan ilmu komputer teoretis"
    ],
    facts: [
      "Claude Shannon pada 1938 menunjukkan bahwa aljabar Boolean dapat digunakan untuk merancang rangkaian relay listrik—kelahiran ilmu komputer digital.",
      "Boole adalah seorang profesor matematika di Queen's College, Cork, Irlandia, dan sebagian besar karyanya dihasilkan tanpa latar belakang universitas formal."
    ]
  },
  {
    title: "Geometri Non-Euclid",
    year: "1829–1832",
    tag: ["Geometri", "Logika"],
    summary: "Nikolai Lobachevsky (1829) dan János Bolyai (1832) secara independen mengembangkan geometri hiperbolik yang memenuhi semua postulat Euclid kecuali postulat kelima (paralel). Ini membuktikan bahwa geometri Euclid bukanlah satu-satunya geometri yang konsisten secara logis.",
    impacts: [
      "Merevolusi pemahaman tentang ruang dan membuka jalan bagi geometri Riemann yang menjadi dasar relativitas umum Einstein",
      "Menunjukkan bahwa aksioma geometri bersifat hipotetis, bukan kebenaran apriori tentang dunia fisik"
    ],
    facts: [
      "Carl Friedrich Gauss juga menemukan geometri non-Euclid tetapi tidak menerbitkannya karena khawatir kontroversi.",
      "Dalam geometri hiperbolik, jumlah sudut segitiga selalu kurang dari 180 derajat."
    ]
  },
  {
    title: "Teori Grup dan Teori Galois",
    year: "1830–1832",
    tag: ["Aljabar", "Teori Bilangan"],
    summary: "Évariste Galois mengembangkan teori yang menghubungkan solvabilitas persamaan polinomial dengan struktur grup permutasi akar-akarnya, setelah Niels Henrik Abel membuktikan bahwa persamaan derajat lima tidak dapat diselesaikan dengan radikal. Galois meletakkan dasar teori grup sebagai bahasa simetri.",
    impacts: [
      "Menjadi fondasi aljabar abstrak modern dan teori Galois, yang menghubungkan teori medan dan teori grup",
      "Memberikan kerangka untuk memahami simetri dalam matematika, fisika partikel, dan kimia kuantum"
    ],
    facts: [
      "Galois meninggal dalam duel pada 31 Mei 1832 dalam usia 20 tahun, sehari setelah menuliskan ide-ide revolusionernya dalam surat kepada teman.",
      "Abel meninggal karena tuberkulosis pada usia 26 tahun, hanya dua hari sebelum tawaran jabatan profesor di Berlin tiba."
    ]
  },
  {
    title: "Teori Himpunan dan Bilangan Transfinite",
    year: "1874–1897",
    tag: ["Teori Himpunan", "Logika"],
    summary: "Georg Cantor mengembangkan teori himpunan dan memperkenalkan konsep kardinalitas untuk membandingkan ukuran himpunan tak hingga. Ia membuktikan bahwa bilangan real tidak dapat dipasangkan satu-satu dengan bilangan asli (tak terhitung), dan mengembangkan hierarki bilangan transfinite.",
    impacts: [
      "Menjadi fondasi bagi hampir seluruh matematika modern, dari analisis hingga topologi",
      "Mengubah pemahaman tentang ketakhinggaan dari konsep filosofis menjadi objek matematis yang dapat dianalisis"
    ],
    facts: [
      "Cantor membuktikan bahwa himpunan kuasa dari sembarang himpunan selalu memiliki kardinalitas lebih besar dari himpunan itu sendiri.",
      "Teori himpunan Cantor awalnya ditolak oleh banyak matematikawan terkemuka, termasuk Leopold Kronecker, yang menyebutnya 'penyakit'."
    ]
  },
  {
    title: "Program Hilbert dan Teorema Ketidaklengkapan Gödel",
    year: "1900–1931",
    tag: ["Logika", "Fondasi Matematika"],
    summary: "David Hilbert merumuskan program untuk membuktikan konsistensi dan kelengkapan seluruh matematika melalui metode finitistik. Kurt Gödel kemudian membuktikan dua teorema ketidaklengkapan (1931) yang menunjukkan bahwa setiap sistem formal yang konsisten dan cukup kuat untuk aritmetika pasti mengandung pernyataan yang tidak dapat dibuktikan maupun disangkal di dalam sistem tersebut.",
    impacts: [
      "Mengakhiri harapan program Hilbert untuk fondasi matematika yang lengkap dan konsisten secara formal",
      "Mengubah arah filsafat matematika dan ilmu komputer teoretis, terutama teori komputabilitas"
    ],
    facts: [
      "Teorema pertama Gödel menyatakan bahwa ada pernyataan aritmetika yang benar tetapi tidak dapat dibuktikan dalam sistem formal tertentu.",
      "Teorema kedua menyatakan bahwa sistem semacam itu tidak dapat membuktikan konsistensinya sendiri—jika sistem tersebut konsisten."
    ]
  },
  {
    title: "Mesin Turing dan Teori Komputabilitas",
    year: "1936 M",
    tag: ["Ilmu Komputer", "Logika"],
    summary: "Alan Turing memperkenalkan model abstrak 'mesin Turing' untuk mendefinisikan apa yang dimaksud dengan komputasi secara matematis. Ia membuktikan adanya masalah yang tidak dapat dipecahkan oleh mesin Turing (masalah halting), yang menjadi fondasi teori komputabilitas dan ilmu komputer teoretis.",
    impacts: [
      "Menjadi model fundamental bagi seluruh ilmu komputer dan teori bahasa pemrograman",
      "Menetapkan batas-batas fundamental komputasi yang masih relevan hingga era komputer kuantum"
    ],
    facts: [
      "Turing membuktikan bahwa masalah halting—menentukan apakah suatu program akan berhenti atau berjalan selamanya—tidak dapat diselesaikan oleh algoritma umum.",
      "Konsep 'mesin Turing' menjadi dasar definisi 'Turing-complete', yang berarti suatu sistem komputasi mampu melakukan semua yang dapat dilakukan mesin Turing."
    ]
  },
  {
    title: "Teori Informasi",
    year: "1948 M",
    tag: ["Teori Informasi", "Probabilitas"],
    summary: "Claude Shannon menerbitkan 'A Mathematical Theory of Communication' yang mendefinisikan informasi secara kuantitatif melalui entropi, dan menetapkan batas fundamental untuk kompresi dan transmisi data. Teori ini mengubah komunikasi menjadi disiplin matematis.",
    impacts: [
      "Menjadi fondasi bagi seluruh sistem komunikasi digital, kompresi data, dan kriptografi modern",
      "Memperkenalkan konsep 'bit' sebagai unit fundamental informasi"
    ],
    facts: [
      "Shannon mendefinisikan entropi sebagai ukuran ketidakpastian dalam pesan, dengan rumus $H = -\sum p_i \log_2 p_i$.",
      "Makalahnya yang panjangnya hanya sekitar 50 halaman dianggap sebagai salah satu karya paling berpengaruh dalam sejarah teknik."
    ]
  },
  {
    title: "Teori Permainan (Game Theory)",
    year: "1928–1944",
    tag: ["Teori Permainan", "Ekonomi Matematika"],
    summary: "John von Neumann membuktikan teorema minimaks untuk permainan zero-sum pada 1928, dan bersama Oskar Morgenstern menerbitkan 'Theory of Games and Economic Behavior' (1944) yang meletakkan dasar teori permainan modern—analisis matematis tentang interaksi strategis.",
    impacts: [
      "Menjadi alat utama dalam ekonomi, ilmu politik, biologi evolusioner, dan ilmu komputer (misalnya desain mekanisme dan lelang)",
      "Mengubah cara ilmuwan sosial memodelkan perilaku rasional dan konflik"
    ],
    facts: [
      "Teori permainan telah menghasilkan lebih dari delapan Hadiah Nobel, terutama di bidang ekonomi.",
      "Teorema minimaks von Neumann menyatakan bahwa dalam permainan zero-sum dua pemain, selalu ada strategi campuran optimal bagi kedua pemain."
    ]
  },
  {
    title: "Teori Kekacauan (Chaos Theory)",
    year: "1963 M",
    tag: ["Sistem Dinamik", "Analisis"],
    summary: "Edward Lorenz menemukan bahwa sistem persamaan diferensial sederhana untuk konveksi atmosfer menunjukkan perilaku kacau: perbedaan kecil pada kondisi awal menghasilkan perbedaan besar dan tak terprediksi dalam jangka panjang (efek kupu-kupu). Ini menantang pandangan determinisme Laplace.",
    impacts: [
      "Mengubah pemahaman tentang keterprediksian dalam meteorologi, fisika, biologi, dan ekonomi",
      "Memperkenalkan konsep 'atraktor aneh' dan sensitivitas terhadap kondisi awal sebagai ciri sistem kacau"
    ],
    facts: [
      "Lorenz menemukan efek kupu-kupu secara tidak sengaja ketika menjalankan ulang simulasi cuaca dengan data yang dibulatkan.",
      "Sistem Lorenz, yang awalnya diturunkan dari persamaan konveksi Rayleigh-Bénard, menjadi model standar dalam studi kekacauan deterministik."
    ]
  },
  {
    title: "Fraktal dan Himpunan Mandelbrot",
    year: "1975–1980",
    tag: ["Geometri", "Sistem Dinamik"],
    summary: "Benoit Mandelbrot memperkenalkan istilah 'fraktal' untuk objek geometris dengan dimensi fraksional dan pola yang berulang pada skala berbeda. Himpunan Mandelbrot, yang didefinisikan oleh iterasi $z_{n+1} = z_n^2 + c$, menjadi ikon fraktal dan menunjukkan kompleksitas tak terbatas dari aturan sederhana.",
    impacts: [
      "Mengubah cara matematikawan dan ilmuwan memandang bentuk dan kompleksitas alam, dari garis pantai hingga jaringan pembuluh darah",
      "Menjadi alat penting dalam grafika komputer, kompresi gambar, dan pemodelan fenomena alam"
    ],
    facts: [
      "Mandelbrot menemukan istilah 'fraktal' dari kata Latin 'fractus', yang berarti 'pecah' atau 'tidak teratur'.",
      "Himpunan Mandelbrot adalah himpunan bilangan kompleks $c$ yang orbitnya di bawah iterasi $z^2 + c$ tetap terbatas."
    ]
  },
  {
    title: "Teori Kompleksitas dan NP-Kelengkapan",
    year: "1971–1972",
    tag: ["Ilmu Komputer", "Kombinatorika"],
    summary: "Stephen Cook (1971) dan Leonid Levin (1973) secara independen mendefinisikan kelas kompleksitas NP dan membuktikan teorema Cook-Levin: masalah SAT (kepuasan Boolean) adalah NP-complete. Richard Karp (1972) kemudian menunjukkan banyak masalah kombinatorial lain yang juga NP-complete.",
    impacts: [
      "Menjadi fondasi teori kompleksitas komputasi dan panduan untuk memahami masalah mana yang secara komputasi 'sulit'",
      "Pertanyaan P vs NP menjadi salah satu masalah terbuka paling penting dalam matematika dan ilmu komputer"
    ],
    facts: [
      "Masalah P vs NP adalah salah satu dari tujuh Millennium Prize Problems yang masing-masing berhadiah $1 juta.",
      "NP-complete berarti masalah tersebut termasuk dalam NP dan setiap masalah dalam NP dapat direduksi menjadi masalah tersebut dalam waktu polinomial."
    ]
  },
  {
    title: "Teorema Terakhir Fermat (Pembuktian Wiles)",
    year: "1994 M",
    tag: ["Teori Bilangan", "Aljabar"],
    summary: "Andrew Wiles, dengan bantuan Richard Taylor, membuktikan Teorema Terakhir Fermat yang menyatakan bahwa persamaan $x^n + y^n = z^n$ tidak memiliki solusi bilangan bulat positif untuk $n > 2$. Pembuktian ini menggunakan teknik canggih dari teori bilangan modern, termasuk kurva eliptik dan bentuk modular.",
    impacts: [
      "Menyelesaikan salah satu masalah paling terkenal dalam matematika yang telah terbuka selama lebih dari 350 tahun",
      "Membuka hubungan mendalam antara teori bilangan, geometri aljabar, dan representasi automorfik"
    ],
    facts: [
      "Fermat menuliskan teorema ini di margin buku Diophantus pada 1637, dengan catatan bahwa ia memiliki pembuktian yang luar biasa tetapi marginnya terlalu sempit.",
      "Wiles mengumumkan pembuktiannya pada 1993, tetapi celah ditemukan; ia berhasil memperbaikinya pada 1994."
    ]
  },
  {
    title: "Hipotesis Riemann",
    year: "1859 M",
    tag: ["Teori Bilangan", "Analisis Kompleks"],
    summary: "Bernhard Riemann merumuskan hipotesis bahwa semua nol nontrivial dari fungsi zeta Riemann memiliki bagian real 1/2. Hipotesis ini mengkodekan distribusi bilangan prima secara mendalam dan merupakan salah satu masalah terbuka paling penting dalam matematika.",
    impacts: [
      "Menjadi salah satu dari tujuh Millennium Prize Problems dan masalah paling terkenal dalam teori bilangan",
      "Jika terbukti, akan memberikan pemahaman yang jauh lebih presisi tentang distribusi bilangan prima"
    ],
    facts: [
      "Hipotesis ini telah diverifikasi secara numerik untuk lebih dari 10 triliun (10¹³) nol pertama, tetapi pembuktian umumnya masih belum ditemukan.",
      "Riemann mengusulkannya dalam makalahnya pada 1859 yang berjudul 'On the Number of Primes Less Than a Given Magnitude'."
    ]
  },
  {
    title: "Program Erlangen dan Klasifikasi Geometri",
    year: "1872 M",
    tag: ["Geometri", "Aljabar"],
    summary: "Felix Klein merumuskan 'Program Erlangen' yang mengklasifikasikan geometri berdasarkan grup transformasi yang mengawetkan sifat-sifatnya. Ini menyatukan geometri Euclidean, projektif, afin, dan non-Euclid dalam satu kerangka grup.",
    impacts: [
      "Menjadi kerangka konseptual untuk memahami geometri sebagai studi tentang invarian di bawah grup transformasi",
      "Memengaruhi perkembangan geometri diferensial, topologi, dan fisika teoretis"
    ],
    facts: [
      "Program Erlangen memandang geometri sebagai studi tentang ruang yang dilengkapi dengan grup transformasi, dan sifat-sifat geometris adalah invarian di bawah aksi grup tersebut.",
      "Klein adalah matematikawan Jerman yang juga berkontribusi pada teori grup, geometri non-Euclid, dan sejarah matematika."
    ]
  },
  {
    title: "Aljabar Matriks dan Vektor",
    year: "1843–1858",
    tag: ["Aljabar", "Geometri"],
    summary: "Arthur Cayley mengembangkan aljabar matriks sebagai disiplin mandiri, termasuk perkalian matriks dan invers. William Rowan Hamilton memperkenalkan kuaternion (1843), sistem bilangan empat dimensi yang tidak komutatif dan menjadi pendahulu aljabar vektor modern.",
    impacts: [
      "Menjadi fondasi bagi aljabar linear, yang kini menjadi bahasa standar fisika kuantum, grafika komputer, dan statistika multivariat",
      "Memperluas konsep bilangan melampaui bilangan real dan kompleks ke struktur aljabar yang lebih umum"
    ],
    facts: [
      "Hamilton menemukan kuaternion dalam sebuah momen inspirasi saat berjalan di Dublin dan mengukir rumusnya di batu jembatan Brougham.",
      "Cayley membuktikan teorema Cayley-Hamilton, yang menyatakan bahwa setiap matriks memenuhi polinomial karakteristiknya sendiri."
    ]
  },
  {
    title: "Teori Bilangan Analitik (Teorema Bilangan Prima)",
    year: "1896 M",
    tag: ["Teori Bilangan", "Analisis"],
    summary: "Jacques Hadamard dan Charles de la Vallée Poussin secara independen membuktikan Teorema Bilangan Prima, yang menyatakan bahwa jumlah bilangan prima kurang dari $x$ asimtotik terhadap $x / \ln x$. Pembuktian ini menggunakan alat analisis kompleks, terutama fungsi zeta Riemann.",
    impacts: [
      "Menjadi tonggak teori bilangan analitik dan menunjukkan kekuatan metode analisis kompleks dalam teori bilangan",
      "Memberikan deskripsi presisi tentang kepadatan bilangan prima di sepanjang garis bilangan"
    ],
    facts: [
      "Teorema ini pertama kali dikonjekturkan oleh Carl Friedrich Gauss dan Adrien-Marie Legendre berdasarkan data numerik.",
      "Pembuktiannya memerlukan pengembangan teori fungsi zeta dan analisis kompleks yang mendalam."
    ]
  },
  {
    title: "Teori Ukuran dan Integral Lebesgue",
    year: "1902 M",
    tag: ["Analisis", "Teori Ukuran"],
    summary: "Henri Lebesgue memperkenalkan integral Lebesgue, yang memperluas konsep integral Riemann ke kelas fungsi yang jauh lebih luas dengan menggunakan teori ukuran. Ini memungkinkan integrasi fungsi-fungsi yang sangat tidak teratur dan menjadi dasar analisis fungsional modern.",
    impacts: [
      "Menjadi fondasi bagi analisis real modern, teori probabilitas aksiomatik, dan analisis Fourier",
      "Memungkinkan pengembangan teori ruang L^p dan analisis fungsional"
    ],
    facts: [
      "Integral Lebesgue didefinisikan melalui pendekatan bertahap berdasarkan ukuran himpunan, bukan partisi domain seperti pada integral Riemann.",
      "Lebesgue juga berkontribusi pada topologi dan teori dimensi."
    ]
  },
  {
    title: "Teori Kategori",
    year: "1945 M",
    tag: ["Aljabar", "Fondasi Matematika"],
    summary: "Samuel Eilenberg dan Saunders Mac Lane memperkenalkan teori kategori sebagai bahasa universal untuk matematika, dengan objek dan morfisme sebagai konsep primitif. Teori ini menyatukan konstruksi dari berbagai cabang matematika melalui gagasan functor dan natural transformation.",
    impacts: [
      "Menjadi bahasa pemersatu dalam matematika modern, digunakan dalam aljabar, topologi, logika, dan ilmu komputer teoretis",
      "Memungkinkan transfer konsep dan teorema antar cabang matematika melalui kesetaraan kategorikal"
    ],
    facts: [
      "Teori kategori awalnya dikembangkan untuk kebutuhan topologi aljabar, tetapi kemudian menyebar ke hampir semua bidang matematika.",
      "Konsep 'adjunction' dalam teori kategori menjadi salah satu gagasan paling fundamental dan serbaguna."
    ]
  },
  {
    title: "Teorema Ketidaklengkapan dan Logika Matematika Modern",
    year: "1931 M",
    tag: ["Logika", "Fondasi Matematika"],
    summary: "Kurt Gödel membuktikan bahwa setiap sistem formal yang konsisten dan cukup kuat untuk aritmetika tidak lengkap—ada pernyataan benar yang tidak dapat dibuktikan di dalam sistem. Ini menghancurkan harapan program Hilbert untuk fondasi matematika yang lengkap dan konsisten secara formal.",
    impacts: [
      "Mengubah arah filsafat matematika dan menetapkan batas fundamental dari metode aksiomatik",
      "Menjadi fondasi bagi teori komputabilitas dan logika matematika modern"
    ],
    facts: [
      "Gödel menggunakan teknik 'penomoran Gödel' untuk mengkodekan pernyataan tentang sistem ke dalam sistem itu sendiri.",
      "Teorema kedua Gödel menyatakan bahwa sistem semacam itu tidak dapat membuktikan konsistensinya sendiri."
    ]
  },
  {
    title: "Aljabar Homologis dan Topologi Aljabar",
    year: "1940-an",
    tag: ["Topologi", "Aljabar"],
    summary: "Aljabar homologis berkembang sebagai alat untuk mempelajari invarian topologis ruang melalui barisan kompleks dan homologi. Ini memungkinkan klasifikasi ruang topologi dan menjadi bahasa penting dalam geometri aljabar dan teori bilangan modern.",
    impacts: [
      "Menjadi kerangka fundamental dalam topologi aljabar, geometri aljabar, dan teori representasi",
      "Memungkinkan pembuktian teorema-teorema mendalam tentang ruang dan pemetaan yang tidak dapat diakses dengan metode elementer"
    ],
    facts: [
      "Henri Poincaré meletakkan dasar homologi pada akhir abad ke-19, tetapi formalisasi modernnya terjadi pada 1940-an.",
      "Aljabar homologis memainkan peran kunci dalam pembuktian Teorema Terakhir Fermat oleh Wiles."
    ]
  },
  {
    title: "Geometri Diferensial dan Relativitas Umum",
    year: "1854–1915",
    tag: ["Geometri", "Fisika Matematika"],
    summary: "Bernhard Riemann menggeneralisasi geometri ke ruang lengkung berdimensi arbitrer (1854), yang kemudian menjadi kerangka matematis bagi relativitas umum Einstein (1915). Geometri Riemann memungkinkan deskripsi gravitasi sebagai kelengkungan ruang-waktu.",
    impacts: [
      "Menjadi fondasi matematis bagi teori relativitas umum dan kosmologi modern",
      "Membuka cabang geometri diferensial yang kini penting dalam fisika teoretis dan teori medan kuantum"
    ],
    facts: [
      "Riemann mengembangkan geometrinya dalam kuliah habilitasi pada 1854, yang dihadiri oleh Gauss.",
      "Einstein memerlukan geometri Riemann untuk merumuskan persamaan medan gravitasi yang menjelaskan kelengkungan ruang-waktu oleh massa dan energi."
    ]
  },
  {
    title: "Algoritma Euclid",
    year: "c. 300 SM",
    tag: ["Algoritma", "Teori Bilangan"],
    summary: "Algoritma Euclid adalah metode sistematis untuk mencari pembagi persekutuan terbesar (FPB) dari dua bilangan bulat dengan pembagian berulang. Ini adalah salah satu algoritma tertua yang masih digunakan hingga kini dan menjadi contoh klasik algoritma efisien.",
    impacts: [
      "Menjadi algoritma tertua yang masih digunakan secara luas dalam matematika dan ilmu komputer",
      "Menjadi dasar bagi aritmetika modular dan kriptografi modern (misalnya RSA)"
    ],
    facts: [
      "Algoritma ini muncul dalam Elemen Euclid (Buku VII) dan telah digunakan selama lebih dari 2.000 tahun.",
      "Kompleksitas waktunya terkait erat dengan bilangan Fibonacci, dan merupakan salah satu algoritma paling efisien yang diketahui."
    ]
  },
  {
    title: "Sistem Bilangan Posisional Desimal",
    year: "c. 500 M",
    tag: ["Aritmetika", "Notasi"],
    summary: "Sistem bilangan Hindu-Arab dengan sepuluh digit (0–9) dan nilai tempat dikembangkan di India dan kemudian disempurnakan oleh matematikawan Islam. Sistem ini menggantikan angka Romawi dan memungkinkan operasi aritmetika yang efisien.",
    impacts: [
      "Menjadi sistem bilangan standar di seluruh dunia dan fondasi aritmetika modern",
      "Memungkinkan perkembangan aljabar dan ilmu hitung karena notasi yang ringkas dan operasi yang mudah"
    ],
    facts: [
      "Sistem ini diperkenalkan ke Eropa melalui Liber Abaci Fibonacci pada 1202.",
      "Kata 'algoritma' berasal dari nama Al-Khwarizmi, yang menulis tentang sistem bilangan Hindu-Arab."
    ]
  },
  {
    title: "Trigonometri dan Tabel Trigonometri",
    year: "c. 150 M",
    tag: ["Trigonometri", "Astronomi"],
    summary: "Ptolemy dalam Almagest menyusun tabel trigonometri (tabel chord) yang menjadi standar selama berabad-abad. Matematikawan India dan Islam kemudian mengembangkan fungsi sinus, kosinus, dan tangen modern serta identitas trigonometri.",
    impacts: [
      "Menjadi alat penting dalam astronomi, navigasi, dan surveying",
      "Menjadi fondasi bagi analisis Fourier dan fisika gelombang"
    ],
    facts: [
      "Kata 'sinus' berasal dari terjemahan Latin dari kata Arab 'jayb' yang berarti 'lipatan' atau 'bukaan'.",
      "Matematikawan India seperti Aryabhata mengembangkan tabel sinus yang sangat akurat pada abad ke-5 M."
    ]
  },
  {
    title: "Kombinatorika dan Segitiga Pascal",
    year: "1654 M",
    tag: ["Kombinatorika", "Probabilitas"],
    summary: "Blaise Pascal mempelajari segitiga aritmetika (segitiga Pascal) yang menunjukkan koefisien binomial dan hubungan kombinatorial. Segitiga ini telah dikenal sebelumnya di Tiongkok dan Persia, tetapi Pascal menggunakannya secara sistematis dalam teori probabilitas.",
    impacts: [
      "Menjadi alat fundamental dalam kombinatorika, probabilitas, dan aljabar",
      "Memperkenalkan metode rekursif untuk menghitung koefisien binomial"
    ],
    facts: [
      "Segitiga Pascal telah muncul dalam karya matematikawan Tiongkok Jia Xian (abad ke-11) dan Persia Omar Khayyam.",
      "Setiap baris segitiga Pascal menjumlahkan pangkat dua dari baris sebelumnya."
    ]
  },
  {
    title: "Kalkulus Variasi",
    year: "1744 M",
    tag: ["Analisis", "Optimasi"],
    summary: "Leonhard Euler dan Joseph-Louis Lagrange mengembangkan kalkulus variasi untuk mencari fungsi yang mengoptimalkan suatu fungsional—misalnya, kurva terpendek antara dua titik atau permukaan dengan luas minimum. Persamaan Euler-Lagrange menjadi alat utama.",
    impacts: [
      "Menjadi fondasi bagi mekanika analitik, teori medan, dan optimasi modern",
      "Memungkinkan perumusan prinsip aksi terkecil dalam fisika teoretis"
    ],
    facts: [
      "Kalkulus variasi digunakan untuk membuktikan bahwa lintasan cahaya mengikuti prinsip Fermat (waktu tempuh minimum).",
      "Persamaan Euler-Lagrange adalah persamaan diferensial yang harus dipenuhi oleh fungsi optimal."
    ]
  },
  {
    title: "Persamaan Diferensial dan Fisika Matematika",
    year: "1700-an–1800-an",
    tag: ["Analisis", "Fisika Matematika"],
    summary: "Matematikawan seperti Euler, Lagrange, dan Laplace mengembangkan persamaan diferensial sebagai alat untuk memodelkan gerak benda, aliran fluida, dan medan elektromagnetik. Persamaan diferensial parsial seperti persamaan gelombang dan persamaan Laplace menjadi pusat fisika matematika.",
    impacts: [
      "Menjadi bahasa utama fisika teoretis dan teknik",
      "Memungkinkan prediksi fenomena alam melalui model matematis yang dapat dipecahkan"
    ],
    facts: [
      "Persamaan Laplace $\\nabla^2 f = 0$ muncul dalam gravitasi, elektrostatika, dan aliran fluida potensial.",
      "Joseph Fourier mengembangkan deret Fourier pada 1822 untuk menyelesaikan persamaan panas."
    ]
  },
  {
    title: "Teori Bilangan Elementer dan Aritmetika Modular",
    year: "1801 M",
    tag: ["Teori Bilangan", "Aljabar"],
    summary: "Carl Friedrich Gauss menerbitkan 'Disquisitiones Arithmeticae' yang menyistematisasi teori bilangan elementer, termasuk kongruensi modular, hukum resiprositas kuadratik, dan teori bentuk kuadratik. Karya ini menjadi fondasi teori bilangan modern.",
    impacts: [
      "Menjadi fondasi teori bilangan sebagai disiplin matematika yang mandiri",
      "Memperkenalkan notasi kongruensi $a \\equiv b \\pmod{n}$ yang masih digunakan hingga kini"
    ],
    facts: [
      "Gauss membuktikan hukum resiprositas kuadratik, yang ia sebut sebagai 'teorema emas'.",
      "Disquisitiones Arithmeticae ditulis ketika Gauss berusia 21 tahun dan menjadi salah satu karya paling berpengaruh dalam sejarah matematika."
    ]
  },
  {
    title: "Geometri Projektif",
    year: "1639 M",
    tag: ["Geometri"],
    summary: "Gérard Desargues dan Blaise Pascal mengembangkan geometri projektif, yang mempelajari sifat-sifat bangun yang invarian di bawah transformasi projektif. Teorema Pascal tentang segi enam dalam konik menjadi salah satu hasil paling terkenal.",
    impacts: [
      "Menjadi fondasi bagi geometri aljabar dan teori perspektif dalam seni Renaisans",
      "Memperkenalkan gagasan titik di tak hingga dan garis di tak hingga"
    ],
    facts: [
      "Pascal membuktikan teoremanya pada usia 16 tahun, dan ini merupakan kontribusi awalnya pada matematika.",
      "Geometri projektif kemudian diformalkan secara aksiomatik pada abad ke-19 dan ke-20."
    ]
  },
  {
    title: "Analisis Vektor dan Kalkulus Vektor",
    year: "1880-an",
    tag: ["Aljabar", "Analisis"],
    summary: "Josiah Willard Gibbs dan Oliver Heaviside mengembangkan kalkulus vektor—gradien, divergensi, dan curl—sebagai alat untuk fisika medan elektromagnetik. Ini menyederhanakan notasi dan perhitungan dalam elektromagnetisme Maxwell.",
    impacts: [
      "Menjadi bahasa standar fisika medan, mekanika fluida, dan elektromagnetisme",
      "Memungkinkan perumusan ringkas persamaan Maxwell dan hukum-hukum fisika lainnya"
    ],
    facts: [
      "Heaviside menyederhanakan persamaan Maxwell dari 20 persamaan menjadi empat persamaan vektor yang kita kenal sekarang.",
      "Notasi gradien, divergensi, dan curl yang dikembangkan Gibbs dan Heaviside masih menjadi standar dalam fisika dan teknik."
    ]
  },
  {
    title: "Teori Kekacauan dan Atraktor Aneh",
    year: "1963 M",
    tag: ["Sistem Dinamik", "Fisika Matematika"],
    summary: "Edward Lorenz menemukan atraktor aneh dalam sistem persamaan diferensial tiga dimensi yang menjadi model klasik kekacauan deterministik. Sistem Lorenz menunjukkan bahwa sistem deterministik sederhana dapat menghasilkan perilaku yang tampak acak dan tidak dapat diprediksi dalam jangka panjang.",
    impacts: [
      "Mengubah pemahaman tentang prediktabilitas dalam meteorologi, fisika, dan ilmu-ilmu kompleks",
      "Menjadi inspirasi bagi studi sistem dinamik nonlinier dan teori kekacauan"
    ],
    facts: [
      "Atraktor Lorenz berbentuk seperti sayap kupu-kupu dan telah menjadi ikon visual teori kekacauan.",
      "Sistem Lorenz awalnya diturunkan untuk memodelkan konveksi atmosfer, tetapi kemudian menjadi model umum untuk sistem kacau."
    ]
  },
  {
    title: "Metode Numerik dan Analisis Numerik",
    year: "1940-an–sekarang",
    tag: ["Analisis Numerik", "Ilmu Komputer"],
    summary: "Metode numerik seperti metode Newton, interpolasi, dan metode Runge-Kutta berkembang menjadi disiplin mandiri untuk menyelesaikan masalah matematika secara aproksimatif menggunakan komputer. Analisis numerik mempelajari stabilitas, akurasi, dan efisiensi algoritma numerik.",
    impacts: [
      "Memungkinkan solusi praktis untuk masalah matematika yang tidak memiliki solusi analitik",
      "Menjadi fondasi simulasi komputer dalam fisika, teknik, keuangan, dan ilmu iklim"
    ],
    facts: [
      "Metode Newton untuk mencari akar persamaan telah dikenal sejak abad ke-17, tetapi analisis konvergensinya berkembang pada abad ke-20.",
      "Analisis numerik modern sangat bergantung pada aritmetika floating-point dan teori galat pembulatan."
    ]
  },
  {
    title: "Teori Bahasa Formal dan Automata",
    year: "1950-an",
    tag: ["Ilmu Komputer", "Logika"],
    summary: "Noam Chomsky dan lain-lain mengembangkan hierarki bahasa formal (regular, context-free, context-sensitive, recursively enumerable) yang berhubungan dengan model otomata. Ini menjadi fondasi teori bahasa pemrograman dan kompilator.",
    impacts: [
      "Menjadi dasar bagi desain bahasa pemrograman, kompilator, dan teori parsing",
      "Menghubungkan logika matematika dengan ilmu komputer melalui teori automata"
    ],
    facts: [
      "Hierarki Chomsky menghubungkan kelas bahasa formal dengan jenis otomata yang dapat mengenalinya.",
      "Teori automata juga digunakan dalam verifikasi perangkat keras dan desain sirkuit digital."
    ]
  },
  {
    title: "Teori Kriptografi Modern",
    year: "1976–1977",
    tag: ["Teori Bilangan", "Ilmu Komputer"],
    summary: "Whitfield Diffie dan Martin Hellman memperkenalkan kriptografi kunci publik (1976), dan Ron Rivest, Adi Shamir, serta Leonard Adleman mengembangkan algoritma RSA (1977). Kriptografi modern didasarkan pada masalah matematika sulit seperti faktorisasi bilangan bulat dan logaritma diskret.",
    impacts: [
      "Memungkinkan komunikasi aman melalui internet dan menjadi fondasi keamanan siber modern",
      "Menghubungkan teori bilangan dengan aplikasi praktis dalam kehidupan sehari-hari"
    ],
    facts: [
      "Keamanan RSA bergantung pada kesulitan memfaktorkan bilangan bulat besar menjadi faktor primanya.",
      "Kriptografi kunci publik memungkinkan dua pihak yang belum pernah bertemu untuk berkomunikasi secara aman."
    ]
  },
  {
    title: "Algoritma dan Struktur Data (Ilmu Komputer)",
    year: "1960-an–sekarang",
    tag: ["Ilmu Komputer", "Kombinatorika"],
    summary: "Pengembangan algoritma efisien dan struktur data seperti pohon biner, tabel hash, dan graf menjadi inti ilmu komputer. Analisis asimtotik (notasi Big-O) menjadi alat standar untuk membandingkan efisiensi algoritma.",
    impacts: [
      "Menjadi fondasi bagi semua perangkat lunak dan sistem komputer modern",
      "Memungkinkan solusi efisien untuk masalah skala besar dalam basis data, jaringan, dan kecerdasan buatan"
    ],
    facts: [
      "Notasi Big-O diperkenalkan oleh Paul Bachmann pada 1894 dan dipopulerkan oleh Donald Knuth dalam analisis algoritma.",
      "Algoritma quicksort, yang dikembangkan oleh Tony Hoare pada 1960, adalah salah satu algoritma pengurutan paling banyak digunakan."
    ]
  },
  {
    title: "Teori Kategori dan Aljabar Abstrak",
    year: "1945 M",
    tag: ["Aljabar", "Fondasi Matematika"],
    summary: "Samuel Eilenberg dan Saunders Mac Lane memperkenalkan teori kategori sebagai bahasa universal untuk matematika, dengan objek dan morfisme sebagai konsep primitif. Teori ini menyatukan konstruksi dari berbagai cabang matematika melalui functor dan natural transformation.",
    impacts: [
      "Menjadi bahasa pemersatu dalam matematika modern, digunakan dalam aljabar, topologi, logika, dan ilmu komputer teoretis",
      "Memungkinkan transfer konsep dan teorema antar cabang matematika melalui kesetaraan kategorikal"
    ],
    facts: [
      "Teori kategori awalnya dikembangkan untuk kebutuhan topologi aljabar, tetapi kemudian menyebar ke hampir semua bidang matematika.",
      "Konsep 'adjunction' dalam teori kategori menjadi salah satu gagasan paling fundamental dan serbaguna."
    ]
  },
  {
    title: "Teori Himpunan Aksiomatik (ZFC)",
    year: "1908–1922",
    tag: ["Teori Himpunan", "Logika"],
    summary: "Ernst Zermelo (1908) dan Abraham Fraenkel (1922) mengembangkan sistem aksioma ZFC (Zermelo-Fraenkel dengan Aksioma Pilihan) yang menjadi fondasi standar teori himpunan modern. Sistem ini menghindari paradoks yang muncul dalam teori himpunan naif Cantor.",
    impacts: [
      "Menjadi fondasi standar bagi hampir seluruh matematika modern",
      "Menyediakan kerangka formal untuk membicarakan himpunan, kardinalitas, dan konstruksi matematis"
    ],
    facts: [
      "Aksioma Pilihan (AC) adalah aksioma yang paling kontroversial dalam ZFC karena konsekuensi non-konstruktifnya.",
      "Konsistensi relatif ZFC tidak dapat dibuktikan di dalam ZFC sendiri, sesuai dengan teorema ketidaklengkapan Gödel."
    ]
  },
  {
    title: "Teori Distribusi dan Analisis Fungsional",
    year: "1940-an–1950-an",
    tag: ["Analisis", "Fisika Matematika"],
    summary: "Laurent Schwartz mengembangkan teori distribusi (1950), yang memperluas konsep fungsi untuk mencakup 'fungsi delta' Dirac dan objek singular lainnya. Analisis fungsional berkembang sebagai studi ruang vektor berdimensi tak hingga dan operator linear.",
    impacts: [
      "Menjadi fondasi bagi fisika kuantum, teori medan kuantum, dan persamaan diferensial parsial modern",
      "Memungkinkan perumusan rigor tentang objek matematika yang sebelumnya dianggap tidak formal"
    ],
    facts: [
      "Fungsi delta Dirac, yang diperkenalkan oleh fisikawan Paul Dirac, adalah contoh utama distribusi yang bukan fungsi dalam pengertian klasik.",
      "Analisis fungsional menjadi kerangka matematis bagi mekanika kuantum, di mana observabel adalah operator pada ruang Hilbert."
    ]
  },
  {
    title: "Teori Kekacauan dan Sistem Dinamik Nonlinier",
    year: "1960-an–1970-an",
    tag: ["Sistem Dinamik", "Analisis"],
    summary: "Studi tentang sistem dinamik nonlinier mengungkap fenomena seperti bifurkasi, atraktor aneh, dan kekacauan deterministik. Matematikawan seperti Stephen Smale dan lain-lain mengembangkan teori sistem dinamik yang menjelaskan perilaku jangka panjang sistem nonlinier.",
    impacts: [
      "Mengubah pemahaman tentang prediktabilitas dalam fisika, biologi, ekonomi, dan ilmu-ilmu kompleks",
      "Menjadi dasar bagi teori kekacauan dan studi sistem kompleks"
    ],
    facts: [
      "Stephen Smale mengembangkan 'horseshoe map' yang menjadi model kanonik untuk dinamika kacau.",
      "Teori bifurkasi menjelaskan bagaimana perilaku sistem berubah secara kualitatif ketika parameter diubah."
    ]
  },
  {
    title: "Aljabar Komutatif dan Geometri Aljabar",
    year: "1950-an–sekarang",
    tag: ["Aljabar", "Geometri"],
    summary: "Aljabar komutatif dan geometri aljabar berkembang sebagai cabang utama matematika modern, mempelajari varietas aljabar melalui ideal, gelanggang, dan skema. Tokoh-tokoh seperti Alexander Grothendieck merevolusi bidang ini dengan konsep skema dan topologi étale.",
    impacts: [
      "Menjadi kerangka fundamental dalam teori bilangan modern, termasuk pembuktian Teorema Terakhir Fermat",
      "Memungkinkan pemahaman geometris tentang persamaan aljabar dan solusinya"
    ],
    facts: [
      "Grothendieck dianggap sebagai salah satu matematikawan paling berpengaruh abad ke-20, meskipun karyanya sangat abstrak dan sulit diakses.",
      "Skema Grothendieck memperluas konsep varietas aljabar untuk mencakup objek yang lebih umum dan fleksibel."
    ]
  },
  {
    title: "Teori Knot dan Topologi Dimensi Rendah",
    year: "1980-an–sekarang",
    tag: ["Topologi", "Geometri"],
    summary: "Teori knot mempelajari sifat topologis simpul dalam ruang tiga dimensi, dengan aplikasi dalam kimia, biologi, dan fisika. Vaughan Jones menemukan polinomial knot (1984) yang merevolusi bidang ini dan menghubungkannya dengan aljabar operator dan fisika statistik.",
    impacts: [
      "Menjadi jembatan antara topologi, aljabar, dan fisika matematika",
      "Memungkinkan klasifikasi dan pemahaman knot melalui invarian aljabar"
    ],
    facts: [
      "Polinomial Jones adalah invarian knot yang dapat membedakan banyak knot yang sebelumnya tidak dapat dibedakan oleh invarian klasik.",
      "Teori knot memiliki aplikasi dalam studi DNA dan protein, di mana rantai polimer dapat terikat dalam simpul."
    ]
  },
  {
    title: "Teori Bilangan Komputasional dan Kriptografi",
    year: "1970-an–sekarang",
    tag: ["Teori Bilangan", "Ilmu Komputer"],
    summary: "Teori bilangan komputasional menggabungkan teori bilangan dengan algoritma dan kompleksitas komputasi, menghasilkan algoritma efisien untuk uji primalitas, faktorisasi, dan logaritma diskret. Bidang ini menjadi fondasi kriptografi modern dan keamanan informasi.",
    impacts: [
      "Memungkinkan komunikasi aman dan tanda tangan digital yang menjadi fondasi ekonomi digital",
      "Menghubungkan pertanyaan teoretis tentang bilangan dengan aplikasi praktis yang mendalam"
    ],
    facts: [
      "Algoritma AKS (2002) memberikan uji primalitas deterministik dalam waktu polinomial, menyelesaikan masalah terbuka selama berabad-abad.",
      "Keamanan kriptografi kunci publik bergantung pada asumsi kompleksitas masalah matematika seperti faktorisasi bilangan bulat."
    ]
  },
  {
    title: "Teori Pembuktian dan Logika Intuisionistik",
    year: "1930-an–sekarang",
    tag: ["Logika", "Fondasi Matematika"],
    summary: "Logika intuisionistik, yang dikembangkan oleh L.E.J. Brouwer dan Arend Heyting, menolak hukum eksklusi tengah dan menekankan konstruktivitas pembuktian. Teori pembuktian modern mempelajari struktur formal pembuktian dan hubungannya dengan komputasi melalui korespondensi Curry-Howard.",
    impacts: [
      "Menjadi fondasi bagi matematika konstruktif dan ilmu komputer teoretis",
      "Korespondensi Curry-Howard menghubungkan pembuktian formal dengan program komputer"
    ],
    facts: [
      "Dalam logika intuisionistik, pernyataan 'P atau tidak P' tidak berlaku umum, karena memerlukan konstruksi eksplisit salah satu disjung.",
      "Korespondensi Curry-Howard menyatakan bahwa pembuktian dalam logika intuisionistik setara dengan program dalam kalkulus lambda yang bertipe."
    ]
  },
  {
    title: "Teori Kategori dan Pemrograman Fungsional",
    year: "1980-an–sekarang",
    tag: ["Ilmu Komputer", "Aljabar"],
    summary: "Teori kategori diterapkan dalam ilmu komputer, terutama dalam pemrograman fungsional, melalui konsep functor, monad, dan adjunction. Bahasa seperti Haskell dan OCaml menggunakan konsep kategori untuk desain bahasa dan verifikasi program.",
    impacts: [
      "Mengubah cara ilmuwan komputer memahami struktur dan komposisi program",
      "Menjembatani matematika abstrak dengan rekayasa perangkat lunak yang andal"
    ],
    facts: [
      "Monad, konsep dari teori kategori, menjadi pola desain penting dalam pemrograman fungsional untuk menangani efek samping secara terkontrol.",
      "Korespondensi Curry-Howard-Lambek menghubungkan logika, kalkulus lambda, dan teori kategori dalam satu kerangka."
    ]
  },
  {
    title: "Teori Kekacauan dan Fraktal dalam Ilmu Kompleks",
    year: "1970-an–sekarang",
    tag: ["Sistem Dinamik", "Geometri"],
    summary: "Fraktal dan teori kekacauan menjadi fondasi studi sistem kompleks, memungkinkan pemodelan fenomena alam yang memiliki struktur multi-skala dan perilaku nonlinier. Mandelbrot, Lorenz, dan lain-lain mengubah cara ilmuwan memandang kompleksitas.",
    impacts: [
      "Menjadi alat penting dalam ilmu iklim, biologi sistem, keuangan, dan ilmu jaringan",
      "Mengubah pandangan tentang keteraturan dan kompleksitas dalam alam"
    ],
    facts: [
      "Fraktal digunakan untuk memodelkan garis pantai, awan, jaringan pembuluh darah, dan pola pertumbuhan kota.",
      "Teori kekacauan menunjukkan bahwa sistem deterministik sederhana dapat menghasilkan perilaku yang secara efektif tidak dapat diprediksi."
    ]
  },
  {
    title: "Teori Optimasi dan Riset Operasi",
    year: "1940-an–sekarang",
    tag: ["Optimasi", "Matematika Terapan"],
    summary: "Riset operasi dan optimasi matematis berkembang selama Perang Dunia II untuk mengelola logistik dan sumber daya secara efisien. Metode seperti pemrograman linear (simplex), pemrograman dinamik, dan teori antrean menjadi alat penting dalam industri dan manajemen.",
    impacts: [
      "Menjadi fondasi bagi manajemen rantai pasok, penjadwalan, dan pengambilan keputusan ekonomi",
      "Memungkinkan solusi efisien untuk masalah alokasi sumber daya yang kompleks"
    ],
    facts: [
      "Metode simplex, yang dikembangkan oleh George Dantzig pada 1947, adalah salah satu algoritma paling sukses dalam sejarah matematika terapan.",
      "Riset operasi awalnya digunakan untuk mengoptimalkan konvoi dan distribusi logistik selama Perang Dunia II."
    ]
  },
  {
    title: "Teori Bilangan dan Kurva Eliptik",
    year: "1950-an–sekarang",
    tag: ["Teori Bilangan", "Geometri Aljabar"],
    summary: "Kurva eliptik—kurva aljabar berbentuk $y^2 = x^3 + ax + b$—menjadi pusat teori bilangan modern, menghubungkan teori bilangan elementer dengan geometri aljabar dan bentuk modular. Kurva ini memainkan peran kunci dalam pembuktian Teorema Terakhir Fermat dan kriptografi kurva eliptik.",
    impacts: [
      "Menjadi jembatan antara teori bilangan, geometri aljabar, dan fisika matematika",
      "Memungkinkan kriptografi kurva eliptik yang efisien dan aman untuk komunikasi digital"
    ],
    facts: [
      "Teorema Terakhir Fermat dibuktikan melalui hubungan antara kurva eliptik dan bentuk modular (teorema modularitas).",
      "Kriptografi kurva eliptik menawarkan tingkat keamanan yang sama dengan RSA tetapi dengan kunci yang jauh lebih pendek."
    ]
  },
  {
    title: "Teori Pembelajaran Mesin dan Statistik Matematis",
    year: "1950-an–sekarang",
    tag: ["Statistika", "Ilmu Komputer"],
    summary: "Teori pembelajaran mesin dan statistik matematis mengembangkan kerangka formal untuk pembelajaran dari data, termasuk teori VC (Vapnik-Chervonenkis), regularisasi, dan analisis generalisasi. Bidang ini menggabungkan probabilitas, optimasi, dan ilmu komputer.",
    impacts: [
      "Menjadi fondasi bagi kecerdasan buatan modern, pengenalan pola, dan analisis data skala besar",
      "Mengubah cara ilmuwan dan industri memanfaatkan data untuk prediksi dan pengambilan keputusan"
    ],
    facts: [
      "Dimensi VC mengukur kapasitas suatu kelas hipotesis dan menentukan kemampuan generalisasi algoritma pembelajaran.",
      "Teori pembelajaran statistik memberikan jaminan teoretis tentang kinerja algoritma pembelajaran pada data yang tidak terlihat."
    ]
  },
  {
    title: "Teori Kuantum dan Matematika Operator",
    year: "1920-an–sekarang",
    tag: ["Fisika Matematika", "Analisis Fungsional"],
    summary: "Matematika mekanika kuantum dikembangkan melalui ruang Hilbert, operator self-adjoint, dan teori spektral. John von Neumann memberikan formulasi aksiomatik mekanika kuantum pada 1932, yang menjadi fondasi bagi fisika matematika modern.",
    impacts: [
      "Menjadi fondasi matematis bagi mekanika kuantum dan teori medan kuantum",
      "Memperkenalkan konsep ruang Hilbert dan operator yang kini digunakan dalam analisis fungsional dan teori probabilitas"
    ],
    facts: [
      "Von Neumann membuktikan bahwa mekanika kuantum dapat dirumuskan secara rigor dalam ruang Hilbert.",
      "Teori spektral operator self-adjoint menjadi alat utama dalam memahami observabel fisika kuantum."
    ]
  },
  {
    title: "Teori Kompleksitas Algoritma dan Kelas P vs NP",
    year: "1971 M",
    tag: ["Ilmu Komputer", "Kombinatorika"],
    summary: "Stephen Cook merumuskan pertanyaan P vs NP: apakah setiap masalah yang solusinya dapat diverifikasi dengan cepat juga dapat diselesaikan dengan cepat? Ini menjadi salah satu masalah terbuka paling penting dalam ilmu komputer dan matematika.",
    impacts: [
      "Menjadi pertanyaan sentral dalam teori kompleksitas komputasi",
      "Memengaruhi pemahaman tentang batas-batas komputasi efisien dan keamanan kriptografi"
    ],
    facts: [
      "P vs NP adalah salah satu dari tujuh Millennium Prize Problems.",
      "Jika P = NP, maka banyak masalah optimasi dan kriptografi akan runtuh, dengan konsekuensi besar bagi keamanan digital."
    ]
  },
  {
    title: "Teori Bilangan dan Aritmetika Modular dalam Kriptografi",
    year: "1970-an–sekarang",
    tag: ["Teori Bilangan", "Ilmu Komputer"],
    summary: "Aritmetika modular dan teori bilangan menjadi dasar kriptografi kunci publik, termasuk RSA, Diffie-Hellman, dan kriptografi kurva eliptik. Keamanan sistem ini bergantung pada kesulitan masalah matematika seperti faktorisasi bilangan bulat dan logaritma diskret.",
    impacts: [
      "Menjadi fondasi keamanan komunikasi digital dan ekonomi internet",
      "Menunjukkan bagaimana matematika murni dapat memiliki aplikasi praktis yang mendalam"
    ],
    facts: [
      "RSA didasarkan pada kesulitan memfaktorkan bilangan bulat besar, yang dipercaya secara komputasi sulit tetapi belum terbukti.",
      "Kriptografi kurva eliptik menggunakan struktur grup pada kurva eliptik untuk mencapai keamanan dengan kunci lebih pendek."
    ]
  },
  {
    title: "Teori Graf dan Jaringan Kompleks",
    year: "1990-an–sekarang",
    tag: ["Kombinatorika", "Ilmu Komputer"],
    summary: "Teori graf berkembang menjadi studi jaringan kompleks, termasuk jaringan skala-bebas, jaringan dunia kecil, dan model pertumbuhan jaringan. Barabási dan Albert menunjukkan bahwa banyak jaringan nyata (internet, jaringan sosial, jaringan biologi) mengikuti distribusi derajat power-law.",
    impacts: [
      "Menjadi alat penting untuk memahami internet, jaringan sosial, jaringan biologi, dan sistem kompleks lainnya",
      "Memungkinkan analisis ketahanan, penyebaran informasi, dan dinamika jaringan"
    ],
    facts: [
      "Model Barabási-Albert menjelaskan pembentukan jaringan skala-bebas melalui mekanisme 'preferential attachment'.",
      "Jaringan dunia kecil (small-world networks) memiliki jarak rata-rata pendek antara simpul-simpulnya, seperti yang ditemukan dalam eksperimen Milgram."
    ]
  },
  {
    title: "Teori Kekacauan dan Prediktabilitas dalam Ilmu Iklim",
    year: "1960-an–sekarang",
    tag: ["Sistem Dinamik", "Ilmu Iklim"],
    summary: "Teori kekacauan dan sistem dinamik nonlinier menjadi fondasi pemahaman prediktabilitas iklim. Lorenz menunjukkan bahwa atmosfer bersifat kacau, dengan batas prediktabilitas sekitar dua minggu, yang mengubah cara ilmuwan memandang prakiraan cuaca dan perubahan iklim.",
    impacts: [
      "Menjadi fondasi bagi ilmu iklim modern dan pemahaman tentang batas prediktabilitas cuaca",
      "Memengaruhi kebijakan dan komunikasi tentang ketidakpastian iklim"
    ],
    facts: [
      "Batas prediktabilitas cuaca sekitar dua minggu disebabkan oleh pertumbuhan eksponensial galat kecil dalam sistem kacau.",
      "Model iklim global menggunakan prinsip-prinsip sistem dinamik dan teori kekacauan untuk memahami perilaku jangka panjang."
    ]
  },
  {
    title: "Teori Kategori dan Semantik Bahasa Pemrograman",
    year: "1990-an–sekarang",
    tag: ["Ilmu Komputer", "Logika"],
    summary: "Teori kategori menjadi fondasi semantik denotasional bahasa pemrograman, menghubungkan konstruksi bahasa dengan objek matematika. Monad dan functor menjadi konsep kunci dalam pemrograman fungsional dan verifikasi program.",
    impacts: [
      "Menjadi kerangka formal untuk memahami makna program dan komposisi perangkat lunak",
      "Memungkinkan verifikasi formal dan desain bahasa pemrograman yang lebih aman"
    ],
    facts: [
      "Semantik denotasional memetakan program ke objek matematika, memungkinkan pembuktian sifat program melalui aljabar.",
      "Monad digunakan dalam Haskell untuk menangani efek samping seperti I/O dan state secara murni dan terkontrol."
    ]
  },
  {
    title: "Teori Optimasi Konveks dan Pembelajaran Mesin",
    year: "2000-an–sekarang",
    tag: ["Optimasi", "Statistika"],
    summary: "Optimasi konveks menjadi alat utama dalam pembelajaran mesin dan statistik modern, memungkinkan solusi efisien untuk masalah regresi, klasifikasi, dan jaringan saraf. Algoritma seperti gradient descent dan metode interior-point menjadi standar.",
    impacts: [
      "Menjadi fondasi bagi algoritma pembelajaran mesin yang digunakan dalam kecerdasan buatan modern",
      "Memungkinkan solusi skala besar untuk masalah optimasi dalam industri dan riset"
    ],
    facts: [
      "Masalah optimasi konveks memiliki minimum global yang unik, sehingga algoritma lokal dapat menemukan solusi optimal.",
      "Penurunan gradien stokastik, yang dikembangkan untuk jaringan saraf, adalah salah satu algoritma optimasi paling banyak digunakan dalam pembelajaran mesin."
    ]
  },
  {
    title: "Teori Bilangan dan Hipotesis Riemann (Status Terbuka)",
    year: "1859–sekarang",
    tag: ["Teori Bilangan", "Analisis Kompleks"],
    summary: "Hipotesis Riemann tetap menjadi salah satu masalah terbuka paling penting dalam matematika. Hipotesis ini menyatakan bahwa semua nol nontrivial fungsi zeta Riemann memiliki bagian real 1/2, yang akan memberikan informasi mendalam tentang distribusi bilangan prima.",
    impacts: [
      "Menjadi salah satu dari tujuh Millennium Prize Problems",
      "Memengaruhi teori bilangan, kriptografi, dan pemahaman tentang distribusi bilangan prima"
    ],
    facts: [
      "Hipotesis ini telah diverifikasi untuk lebih dari 10 triliun nol pertama, tetapi pembuktian umumnya masih belum ada.",
      "Banyak teorema dalam teori bilangan telah dibuktikan dengan asumsi Hipotesis Riemann, sehingga pembuktiannya akan memperkuat banyak hasil sekaligus."
    ]
  }
];
