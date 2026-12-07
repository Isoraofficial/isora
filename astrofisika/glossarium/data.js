var data = [
  {
    name: "Astrofisika",
    definition: "Cabang astronomi yang mempelajari sifat fisik, kimia, dan evolusi objek langit serta proses yang terjadi di dalamnya.",
    description: "Astrofisika menerapkan prinsip-prinsip fisika (mekanika, termodinamika, elektromagnetisme, relativitas, fisika kuantum) untuk memahami bintang, galaksi, nebula, lubang hitam, dan alam semesta secara keseluruhan. Berbeda dengan astronomi klasik yang fokus pada posisi dan gerak, astrofisika menanyakan 'mengapa' dan 'bagaimana' di balik fenomena langit."
  },
  {
    name: "Bintang",
    definition: "Bola gas panas yang sangat masif dan memancarkan cahaya akibat reaksi fusi nuklir di intinya.",
    description: "Bintang terbentuk dari awan molekul yang runtuh karena gravitasi. Di intinya, hidrogen diubah menjadi helium melalui fusi nuklir, melepaskan energi yang menopang bintang melawan gravitasi. Matahari adalah bintang terdekat dengan Bumi, berjarak sekitar $149{,}6$ juta km dan bersuhu permukaan $5.778$ K."
  },
  {
    name: "Galaksi",
    definition: "Sistem masif yang terdiri dari bintang, gas, debu, materi gelap, dan objek lain yang terikat oleh gravitasi.",
    description: "Galaksi berukuran puluhan ribu hingga ratusan ribu tahun cahaya dan berisi jutaan hingga triliunan bintang. Bima Sakti adalah galaksi rumah kita, berisi sekitar $100$–$400$ miliar bintang. Galaksi diklasifikasikan menjadi spiral, elips, dan tidak beraturan."
  },
  {
    name: "Nebula",
    definition: "Awan gas dan debu antarbintang yang menjadi tempat pembentukan bintang atau sisa ledakan bintang.",
    description: "Nebula dapat berupa nebula emisi (memancarkan cahaya sendiri karena ionisasi bintang muda), nebula refleksi (memantulkan cahaya bintang), nebula gelap (menyerap cahaya), atau nebula planet (sisa bintang bermassa rendah). Contoh terkenal: Nebula Orion, Nebula Kepiting (sisa supernova)."
  },
  {
    name: "Lubang Hitam",
    definition: "Wilayah ruang-waktu dengan gravitasi sangat kuat sehingga tidak ada apa pun, termasuk cahaya, yang dapat melarikan diri dari horizon peristiwa.",
    description: "Lubang hitam terbentuk dari keruntuhan gravitasi bintang masif atau dari penggabungan objek kompak. Ukurannya ditentukan oleh radius Schwarzschild $r_s = 2GM/c^2$. Lubang hitam supermasif dengan massa jutaan hingga miliaran massa Matahari berada di pusat sebagian besar galaksi."
  },
  {
    name: "Horizon Peristiwa (Event Horizon)",
    definition: "Batas imajiner di sekitar lubang hitam di mana kecepatan lepas sama dengan kecepatan cahaya.",
    description: "Objek yang melewati horizon peristiwa tidak dapat kembali karena semua jalur ruang-waktu di dalamnya menuju singularitas. Bagi pengamat luar, objek yang jatuh ke lubang hitam tampak melambat dan memerah karena dilasi waktu gravitasi."
  },
  {
    name: "Supernova",
    definition: "Ledakan dahsyat yang menandai akhir kehidupan bintang masif atau ledakan termonuklir katai putih.",
    description: "Supernova tipe II berasal dari keruntuhan inti bintang bermassa $\\gtrsim 8\\ M_\\odot$, sedangkan tipe Ia berasal dari ledakan katai putih yang melebihi batas Chandrasekhar. Supernova menyebarkan elemen berat ke medium antarbintang dan menjadi sumber utama unsur di alam semesta."
  },
  {
    name: "Katai Putih",
    definition: "Sisa inti bintang bermassa rendah yang telah kehabisan bahan bakar nuklir, sangat padat dan didukung oleh tekanan degenerasi elektron.",
    description: "Katai putih memiliki massa sekitar $0{,}5$–$1{,}4\\ M_\\odot$ tetapi ukuran sebesar Bumi, sehingga kerapatannya sangat tinggi (sekitar $10^9\\ \\text{kg/m}^3$). Batas massa maksimum katai putih adalah batas Chandrasekhar sekitar $1{,}44\\ M_\\odot$."
  },
  {
    name: "Bintang Neutron",
    definition: "Sisa keruntuhan bintang masif yang sangat padat, tersusun hampir seluruhnya dari neutron, dengan massa sekitar $1{,}4$–$2{,}1\\ M_\\odot$.",
    description: "Bintang neutron memiliki radius sekitar $10$–$12$ km dan kerapatan mencapai $10^{17}\\ \\text{kg/m}^3$. Jika berputar cepat dan memancarkan sinar terarah, bintang neutron disebut pulsar. Medan magnetnya bisa mencapai $10^{12}$ kali medan magnet Bumi."
  },
  {
    name: "Pulsar",
    definition: "Bintang neutron yang berputar sangat cepat dan memancarkan berkas radiasi elektromagnetik secara periodik.",
    description: "Pulsar terdeteksi dari pulsa radio teratur dengan periode mulai dari beberapa milidetik hingga beberapa detik. Sumbu medan magnetnya tidak sejajar dengan sumbu rotasi, sehingga berkas radiasi menyapu pengamat seperti mercusuar kosmik."
  },
  {
    name: "Magnetar",
    definition: "Bintang neutron dengan medan magnet luar biasa kuat, mencapai $10^{14}$–$10^{15}$ kali medan magnet Bumi.",
    description: "Magnetar adalah jenis bintang neutron dengan medan magnet terkuat di alam semesta. Semburan sinar-X dan sinar gamma dari magnetar dapat terdeteksi dari galaksi lain. Medan magnet yang begitu kuat dapat mengubah sifat atom dan ruang hampa di sekitarnya."
  },
  {
    name: "Materi Gelap",
    definition: "Materi hipotetis yang tidak memancarkan atau menyerap cahaya, tetapi terdeteksi melalui pengaruh gravitasinya pada materi terlihat.",
    description: "Materi gelap menyusun sekitar $27\\%$ dari total energi-energi alam semesta. Bukti keberadaannya meliputi kurva rotasi galaksi yang datar, gerak galaksi dalam gugus yang terlalu cepat, dan lensa gravitasi. Sifat partikelnya belum diketahui, meskipun banyak kandidat seperti WIMP dan axion diteliti."
  },
  {
    name: "Energi Gelap",
    definition: "Bentuk energi hipotetis yang menyusun sekitar $68\\%$ alam semesta dan menyebabkan percepatan ekspansi kosmik.",
    description: "Energi gelap ditemukan dari pengamatan supernova tipe Ia pada 1998 yang menunjukkan bahwa ekspansi alam semesta dipercepat, bukan diperlambat. Konstanta kosmologis $\\Lambda$ dalam relativitas umum adalah kandidat utama energi gelap, meskipun sifat fisiknya masih menjadi misteri terbesar kosmologi."
  },
  {
    name: "Big Bang",
    definition: "Model kosmologis yang menyatakan bahwa alam semesta dimulai dari keadaan sangat panas dan padat sekitar $13{,}8$ miliar tahun lalu dan terus mengembang hingga sekarang.",
    description: "Big Bang bukanlah ledakan di ruang, melainkan ekspansi ruang itu sendiri. Bukti utama meliputi ekspansi Hubble, radiasi latar belakang gelombang mikro kosmik (CMB), dan kelimpahan unsur ringan (hidrogen, helium, litium). Model ini menjelaskan asal-usul alam semesta yang teramati."
  },
  {
    name: "Radiasi Latar Belakang Gelombang Mikro Kosmik (CMB)",
    definition: "Radiasi sisa dari Big Bang yang memenuhi seluruh alam semesta dengan suhu sekitar $2{,}7$ K.",
    description: "CMB dipancarkan sekitar 380.000 tahun setelah Big Bang ketika alam semesta cukup dingin untuk atom netral terbentuk dan cahaya dapat merambat bebas. Fluktuasi kecil pada CMB (orde $10^{-5}$ K) menjadi 'benih' struktur galaksi dan gugus galaksi. Data CMB menjadi salah satu bukti terkuat teori Big Bang."
  },
  {
    name: "Pergeseran Merah (Redshift)",
    definition: "Peningkatan panjang gelombang cahaya dari objek yang menjauh dari pengamat, sering dinotasikan dengan $z$.",
    description: "Pergeseran merah kosmologis terjadi karena ekspansi ruang selama cahaya merambat, bukan karena gerak objek melalui ruang. Hubungan antara pergeseran merah dan jarak memungkinkan pengukuran laju ekspansi alam semesta (konstanta Hubble) dan usia objek-objek jauh."
  },
  {
    name: "Konstanta Hubble ($H_0$)",
    definition: "Laju ekspansi alam semesta saat ini, dinyatakan dalam km/s per megaparsec.",
    description: "Nilai konstanta Hubble masih menjadi subjek penelitian dengan dua metode utama yang menghasilkan nilai berbeda: pengukuran lokal (sekitar $73$ km/s/Mpc dari Cepheid dan supernova) dan pengukuran CMB (sekitar $67$ km/s/Mpc dari Planck). Perbedaan ini dikenal sebagai 'ketegangan Hubble'."
  },
  {
    name: "Tahun Cahaya",
    definition: "Satuan jarak yang setara dengan jarak yang ditempuh cahaya dalam ruang hampa selama satu tahun, sekitar $9{,}461 \\times 10^{12}$ km.",
    description: "Tahun cahaya adalah satuan jarak, bukan waktu. Karena cahaya membutuhkan waktu untuk merambat, melihat objek pada jarak satu tahun cahaya berarti melihat objek tersebut sebagaimana adanya satu tahun yang lalu."
  },
  {
    name: "Parsec",
    definition: "Satuan jarak astronomi yang setara dengan sekitar $3{,}26$ tahun cahaya atau $3{,}086 \\times 10^{13}$ km.",
    description: "Satu parsec didefinisikan sebagai jarak di mana 1 AU (jarak Bumi–Matahari) akan tampak sebesar 1 detik busur. Nama 'parsec' berasal dari 'parallax of one arcsecond'. Parsec adalah satuan standar untuk mengukur jarak bintang dan galaksi."
  },
  {
    name: "Satuan Astronomi (AU)",
    definition: "Jarak rata-rata dari Bumi ke Matahari, sekitar $149{,}6$ juta km.",
    description: "AU digunakan sebagai satuan jarak dalam tata surya. Sebagai perbandingan, Neptunus berjarak sekitar 30 AU dari Matahari, sedangkan awan Oort diperkirakan membentang hingga 100.000 AU."
  },
  {
    name: "Magnitudo",
    definition: "Skala logaritmik untuk mengukur kecerahan objek astronomi, di mana semakin kecil nilai magnitudo, semakin terang objeknya.",
    description: "Magnitudo semu ($m$) mengukur kecerahan tampak dari Bumi, sedangkan magnitudo absolut ($M$) mengukur luminositas intrinsik pada jarak 10 parsec. Selisih 5 magnitudo sama dengan perbandingan kecerahan 100 kali. Matahari memiliki magnitudo semu $-26{,}7$, Sirius $-1{,}46$."
  },
  {
    name: "Diagram Hertzsprung-Russell (HR)",
    definition: "Diagram yang memplot luminositas bintang terhadap suhu efektifnya, mengungkap pola evolusi bintang.",
    description: "Diagram HR menunjukkan bahwa bintang tidak tersebar acak, tetapi mengelompok menjadi deret utama, raksasa, super raksasa, dan katai putih. Bintang menghabiskan sebagian besar hidupnya di deret utama, termasuk Matahari yang berumur sekitar $10$ miliar tahun."
  },
  {
    name: "Deret Utama (Main Sequence)",
    definition: "Tahap evolusi bintang di mana bintang membakar hidrogen menjadi helium di intinya, mencakup sekitar 90% umur bintang.",
    description: "Bintang deret utama berada pada pita diagonal diagram HR dari bintang panas terang ke bintang dingin redup. Massa bintang menentukan posisinya di deret utama — bintang masif lebih panas dan lebih terang tetapi hidup lebih singkat."
  },
  {
    name: "Raksasa Merah",
    definition: "Bintang berevolusi yang telah meninggalkan deret utama, mengembang menjadi sangat besar dan mendingin di permukaannya.",
    description: "Raksasa merah terbentuk ketika bintang kehabisan hidrogen di intinya dan mulai membakar hidrogen di kulit luar inti. Bintang mengembang hingga puluhan hingga ratusan kali radius aslinya. Matahari akan menjadi raksasa merah sekitar $5$ miliar tahun dari sekarang."
  },
  {
    name: "Cepheid",
    definition: "Bintang variabel yang berdenyut secara teratur dengan periode berkorelasi langsung dengan luminositasnya.",
    description: "Hubungan periode-luminositas Cepheid ditemukan oleh Henrietta Leavitt (1912) dan menjadikan Cepheid sebagai 'lilin standar' untuk mengukur jarak galaksi. Cepheid digunakan Hubble untuk membuktikan bahwa galaksi Andromeda berada di luar Bima Sakti."
  },
  {
    name: "Supernova Tipe Ia",
    definition: "Ledakan termonuklir katai putih yang telah menyerap massa hingga melebihi batas Chandrasekhar.",
    description: "Supernova tipe Ia memiliki luminositas puncak yang hampir seragam (sekitar $10^{10}\\ L_\\odot$), menjadikannya lilin standar yang sangat baik untuk mengukur jarak kosmologis. Pengamatan supernova tipe Ia pada 1998 mengungkap percepatan ekspansi alam semesta."
  },
  {
    name: "Kurva Rotasi Galaksi",
    definition: "Grafik kecepatan orbit bintang atau gas dalam galaksi sebagai fungsi jarak dari pusat galaksi.",
    description: "Kurva rotasi galaksi spiral tetap datar di bagian luar, bukan menurun seperti yang diprediksi dari massa bintang terlihat. Ini menjadi salah satu bukti terkuat keberadaan materi gelap, karena kecepatan yang tetap membutuhkan massa yang terus bertambah di bagian luar galaksi."
  },
  {
    name: "Inti Galaksi Aktif (AGN)",
    definition: "Inti galaksi yang memancarkan energi sangat besar akibat akresi materi ke lubang hitam supermasif.",
    description: "AGN mencakup Seyfert, quasar, blazar, dan radio galaksi. Energi AGN dapat melebihi total energi seluruh bintang di galaksi induk. Radiasi dipancarkan dari cakram akresi dan jet relativistik yang tegak lurus terhadap cakram."
  },
  {
    name: "Quasar",
    definition: "Inti galaksi aktif yang sangat terang dan jauh, didukung oleh lubang hitam supermasif yang aktif mengakresi materi.",
    description: "Quasar dapat memancarkan energi hingga $10^{14}\\ L_\\odot$ dari wilayah seukuran tata surya. Quasar 3C 273, ditemukan pada 1963, adalah salah satu quasar paling terang yang diketahui, berjarak sekitar $2{,}4$ miliar tahun cahaya."
  },
  {
    name: "Blazar",
    definition: "Jenis AGN dengan jet relativistik yang mengarah hampir langsung ke pengamat, menghasilkan variasi kecerahan ekstrem.",
    description: "Karena jet diarahkan ke Bumi, pancaran Doppler relativistik memperkuat emisi dan membuat blazar tampak sangat terang serta bervariasi cepat. Blazar adalah salah satu sumber sinar gamma paling terang di langit."
  },
  {
    name: "Jet Relativistik",
    definition: "Aliran plasma yang dipancarkan dari sekitar objek kompak dengan kecepatan mendekati kecepatan cahaya.",
    description: "Jet relativistik teramati pada AGN, bintang neutron, dan lubang hitam bermassa bintang. Medan magnet yang kuat dan putaran objek pusat memfokuskan aliran materi menjadi jet sempit. Jet dapat memanjang hingga jutaan tahun cahaya."
  },
  {
    name: "Cakram Akresi",
    definition: "Cakram materi yang berputar dan jatuh ke objek masif karena gravitasi, melepaskan energi melalui gesekan dan medan magnet.",
    description: "Cakram akresi terbentuk di sekitar bintang neutron, lubang hitam, dan katai putih dalam sistem biner. Materi yang jatuh ke dalam melepaskan energi potensial gravitasi dalam jumlah besar, memanaskan cakram hingga jutaan derajat dan menghasilkan emisi sinar-X."
  },
  {
    name: "Sinar-X Astronomi",
    definition: "Radiasi elektromagnetik berenergi tinggi dari objek langit, biasanya berasal dari gas panas di sekitar objek kompak.",
    description: "Sinar-X astronomi hanya dapat diamati dari luar atmosfer Bumi. Sumber utama meliputi gas panas di gugus galaksi, cakram akresi di sekitar lubang hitam dan bintang neutron, serta sisa supernova."
  },
  {
    name: "Semburan Sinar Gamma (GRB)",
    definition: "Ledakan sinar gamma paling terang di alam semesta, berlangsung beberapa detik hingga beberapa menit.",
    description: "GRB panjang (lebih dari 2 detik) berasal dari keruntuhan inti bintang masif (hypernova), sedangkan GRB pendek berasal dari penggabungan objek kompak (bintang neutron atau lubang hitam). GRB dapat melepaskan energi lebih besar dari Matahari selama seluruh hidupnya dalam hitungan detik."
  },
  {
    name: "Gelombang Gravitasi",
    definition: "Riak dalam ruang-waktu yang merambat dengan kecepatan cahaya, dihasilkan oleh percepatan massa asimetris.",
    description: "Gelombang gravitasi diprediksi oleh Einstein (1916) dan pertama kali dideteksi oleh LIGO pada 2015 dari penggabungan dua lubang hitam. Deteksi ini membuka jendela baru dalam astronomi dan mengonfirmasi relativitas umum dalam medan gravitasi ekstrem."
  },
  {
    name: "Lensa Gravitasi",
    definition: "Pembelokan cahaya oleh medan gravitasi benda masif, menghasilkan bayangan ganda atau cincin Einstein.",
    description: "Lensa gravitasi adalah konsekuensi relativitas umum. Digunakan untuk mengukur massa galaksi dan gugus galaksi, mendeteksi exoplanet, dan mempelajari materi gelap. Pengamatan lensa gravitasi juga menjadi salah satu bukti independen materi gelap."
  },
  {
    name: "Mikrolensa Gravitasi",
    definition: "Peristiwa lensa gravitasi sementara ketika sebuah bintang atau objek kompak melintas di depan bintang latar belakang.",
    description: "Mikrolensa digunakan untuk mendeteksi exoplanet dan objek kompak yang tidak terlihat, termasuk planet bebas dan lubang hitam bermassa bintang. Durasi peristiwa biasanya beberapa hari hingga beberapa minggu."
  },
  {
    name: "Medium Antarbintang (ISM)",
    definition: "Materi yang mengisi ruang antara bintang-bintang dalam galaksi, terdiri dari gas, debu, dan medan magnet.",
    description: "ISM memiliki kerapatan sangat rendah (sekitar 1 atom per cm³) tetapi luas totalnya sangat besar. ISM adalah tempat lahirnya bintang baru dan tempat sisa supernova menyebarkan elemen berat. Komposisinya didominasi hidrogen dan helium."
  },
  {
    name: "Awan Molekul",
    definition: "Wilayah ISM yang dingin dan padat, kaya molekul hidrogen ($H_2$), tempat pembentukan bintang.",
    description: "Awan molekul memiliki suhu $10$–$50$ K dan kerapatan $10^2$–$10^6$ partikel/cm³. Nebula Orion adalah contoh awan molekul masif yang sedang aktif membentuk bintang. Debu di dalamnya melindungi molekul dari radiasi ultraviolet."
  },
  {
    name: "Fusi Nuklir Bintang",
    definition: "Reaksi penggabungan inti atom ringan menjadi lebih berat yang melepaskan energi besar, menjadi sumber energi bintang.",
    description: "Di inti Matahari, empat inti hidrogen bergabung menjadi satu inti helium melalui siklus proton-proton, melepaskan energi sekitar $26{,}73$ MeV per reaksi. Pada bintang masif, siklus CNO mendominasi. Fusi unsur yang lebih berat (karbon, oksigen, silikon) terjadi pada tahap akhir evolusi bintang masif."
  },
  {
    name: "Nukleosintesis",
    definition: "Proses pembentukan unsur-unsur kimia di alam semesta melalui reaksi nuklir di bintang, supernova, dan Big Bang.",
    description: "Unsur ringan (H, He, Li) terbentuk selama Big Bang. Unsur hingga besi (Fe) terbentuk melalui fusi di inti bintang. Unsur yang lebih berat dari besi terbentuk melalui proses penangkapan neutron (s-process dan r-process) di bintang neutron dan supernova."
  },
  {
    name: "Batuan Antarplanet",
    definition: "Objek batuan kecil yang mengorbit Matahari, terutama terkonsentrasi di sabuk asteroid antara Mars dan Jupiter.",
    description: "Sabuk asteroid berisi jutaan objek dengan ukuran dari beberapa meter hingga ratusan kilometer. Ceres adalah objek terbesar di sabuk asteroid dengan diameter sekitar $940$ km. Asteroid juga dapat ditemukan di orbit lain, seperti Trojan dan Near-Earth Objects (NEO)."
  },
  {
    name: "Komet",
    definition: "Objek es dan debu yang mengorbit Matahari dengan orbit sangat eksentrik, membentuk ekor saat mendekati Matahari.",
    description: "Komet berasal dari awan Oort (jarak sangat jauh) atau sabuk Kuiper. Saat mendekati Matahari, es menguap dan membentuk koma (atmosfer sementara) serta ekor gas dan debu. Komet Halley adalah salah satu yang paling terkenal dengan periode 76 tahun."
  },
  {
    name: "Sabuk Kuiper",
    definition: "Wilayah di luar orbit Neptunus yang berisi objek es kecil, termasuk Pluto dan planet katai lainnya.",
    description: "Sabuk Kuiper membentang dari sekitar 30 hingga 50 AU dari Matahari. Objek di sabuk ini adalah sisa-sisa pembentukan tata surya yang tidak pernah bergabung menjadi planet. Pluto, Haumea, Makemake, dan Eris adalah planet katai yang terkait."
  },
  {
    name: "Awan Oort",
    definition: "Awan hipotetis objek es yang sangat jauh di tepi tata surya, sumber komet berperiode panjang.",
    description: "Awan Oort diperkirakan membentang dari sekitar 2.000 hingga 100.000 AU dari Matahari. Objek di awan Oort sangat sulit diamati secara langsung karena sangat jauh dan gelap, tetapi keberadaannya disimpulkan dari orbit komet berperiode panjang."
  },
  {
    name: "Eksoplanet",
    definition: "Planet yang mengorbit bintang selain Matahari.",
    description: "Exoplanet pertama yang mengorbit bintang normal (51 Pegasi b) ditemukan pada 1995. Hingga kini, lebih dari 5.000 exoplanet terkonfirmasi, dengan berbagai ukuran dan orbit, dari raksasa gas panas hingga planet berbatu di zona layak huni."
  },
  {
    name: "Zona Layak Huni",
    definition: "Wilayah di sekitar bintang di mana suhu permukaan planet memungkinkan air cair berada di permukaannya.",
    description: "Zona layak huni bergantung pada luminositas dan suhu bintang. Untuk Matahari, zona ini membentang dari sekitar 0,95 hingga 1,37 AU. Namun, faktor lain seperti atmosfer planet, medan magnet, dan aktivitas bintang juga mempengaruhi habitabilitas."
  },
  {
    name: "Transit Exoplanet",
    definition: "Peristiwa ketika sebuah planet melintas di depan bintangnya dari sudut pandang pengamat, menyebabkan penurunan kecerahan bintang.",
    description: "Metode transit adalah salah satu metode paling produktif untuk mendeteksi exoplanet. Misi Kepler dan TESS menggunakan metode ini. Penurunan fluks transit sebanding dengan kuadrat rasio jari-jari planet dan bintang. Transit juga dapat digunakan untuk mempelajari atmosfer exoplanet melalui spektroskopi."
  },
  {
    name: "Superbubble",
    definition: "Rongga besar di medium antarbintang yang terbentuk dari ledakan supernova dan angin bintang masif secara berkelompok.",
    description: "Superbubble dapat membentang ratusan hingga ribuan tahun cahaya. Energi dari ledakan supernova dan angin bintang yang kuat mendorong gas keluar dan menciptakan rongga berisi gas panas bertekanan rendah. Superbubble dapat memicu atau menghentikan pembentukan bintang di sekitarnya."
  },
  {
    name: "Gelembung Lokal",
    definition: "Rongga di medium antarbintang yang mengelilingi tata surya kita, terbentuk dari supernova purba.",
    description: "Tata surya kita berada di dalam Gelembung Lokal yang berukuran sekitar 300 tahun cahaya dan berisi gas panas berkerapatan rendah ($10^{-2}$ atom/cm³). Gelembung ini terbentuk dari ledakan supernova yang terjadi dalam 10–20 juta tahun terakhir."
  },
  {
    name: "Sinar Kosmik",
    definition: "Partikel berenergi tinggi yang berasal dari luar angkasa dan terus-menerus menghujani atmosfer Bumi.",
    description: "Sinar kosmik terdiri dari proton, inti atom, dan elektron dengan energi mulai dari MeV hingga $10^{20}$ eV. Sebagian besar berasal dari dalam galaksi (supernova remnant), sebagian kecil dari luar galaksi. Atmosfer Bumi melindungi kehidupan dari sebagian besar sinar kosmik."
  },
  {
    name: "Neutrino Astronomi",
    definition: "Neutrino yang diproduksi oleh proses astrofisika, seperti fusi nuklir di Matahari atau ledakan supernova.",
    description: "Neutrino adalah partikel bermassa sangat kecil, tidak bermuatan, dan berinteraksi sangat lemah dengan materi. Detektor seperti Super-Kamiokande, IceCube, dan Borexino mendeteksi neutrino dari Matahari, supernova, dan sumber eksotis lainnya. Neutrino membawa informasi dari inti bintang yang tidak dapat diamati secara langsung."
  },
  {
    name: "Energi Ikatan Gravitasi",
    definition: "Energi yang diperlukan untuk memisahkan semua materi suatu objek melawan gaya gravitasinya sendiri hingga jarak tak terhingga.",
    description: "Untuk bintang, energi ikatan gravitasi berorde $GM^2/R$. Untuk Matahari, nilainya sekitar $4 \\times 10^{41}$ J, jauh lebih besar daripada energi yang dipancarkan Matahari dalam setahun. Energi ikatan yang sangat besar membuat bintang stabil selama miliaran tahun."
  }
];