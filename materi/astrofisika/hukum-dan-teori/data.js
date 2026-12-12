var data = [
  {
    name: "Hukum Gravitasi Universal Newton",
    tag: ["Mekanika Langit", "Gravitasi"],
    proposer: "Isaac Newton (1687)",
    summary: "Hukum yang menyatakan bahwa setiap partikel materi di alam semesta menarik partikel materi lainnya dengan gaya yang berbanding lurus dengan hasil kali massanya dan berbanding terbalik dengan kuadrat jarak antara keduanya.",
    formula: "$$F = G \\frac{m_1 m_2}{r^2}$$",
    points: [
      "Gaya gravitasi selalu tarik-menarik, tidak pernah tolak-menolak.",
      "Semakin besar massa benda, semakin besar gaya tariknya.",
      "Semakin jauh jarak antar benda, gaya tariknya melemah secara kuadratik.",
      "Konstanta $G \\approx 6{,}674 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$."
    ],
    description: "Sebelum Newton, orang tahu benda jatuh ke bawah tetapi tidak tahu bahwa hukum yang sama juga mengatur gerak planet di langit. Newton menyatukan fisika bumi dan langit dalam satu persamaan sederhana.",
    example: "Gaya gravitasi Bumi yang menarik apel ke bawah adalah gaya yang sama yang menarik Bulan agar tetap mengorbit Bumi."
  },
  {
    name: "Hukum I Kepler (Orbit Elips)",
    tag: ["Mekanika Orbit", "Tata Surya"],
    proposer: "Johannes Kepler (1609)",
    summary: "Hukum yang menyatakan bahwa setiap planet bergerak mengelilingi Matahari dalam orbit berbentuk elips, dengan Matahari berada di salah satu titik fokusnya.",
    formula: "$$r = \\frac{a(1 - e^2)}{1 + e\\cos\\theta}$$",
    points: [
      "Orbit planet tidak berbentuk lingkaran sempurna, tetapi elips.",
      "$a$ = sumbu semi-mayor; $e$ = eksentrisitas orbit.",
      "Matahari berada di salah satu fokus elips, bukan di pusat.",
      "Semakin besar eksentrisitas, semakin lonjong bentuk orbitnya."
    ],
    description: "Hukum ini membantah anggapan kuno bahwa orbit planet berbentuk lingkaran sempurna. Data pengamatan Tycho Brahe menunjukkan bahwa orbit Mars menyimpang dari lingkaran.",
    example: "Bumi memiliki orbit elips dengan eksentrisitas kecil ($e \\approx 0{,}0167$), sehingga jarak Bumi–Matahari bervariasi sepanjang tahun."
  },
  {
    name: "Hukum II Kepler (Luas Sama)",
    tag: ["Mekanika Orbit", "Tata Surya"],
    proposer: "Johannes Kepler (1609)",
    summary: "Hukum yang menyatakan bahwa garis yang menghubungkan planet dengan Matahari menyapu luas daerah yang sama dalam selang waktu yang sama.",
    formula: "$$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{konstan}$$",
    points: [
      "Laju sapuan luas oleh garis planet–Matahari selalu konstan.",
      "Planet bergerak lebih cepat saat dekat Matahari (perihelion).",
      "Planet bergerak lebih lambat saat jauh dari Matahari (aphelion).",
      "Hukum ini merupakan konsekuensi dari kekekalan momentum sudut."
    ],
    description: "Hukum ini menjelaskan mengapa planet bergerak lebih cepat saat berada di dekat Matahari. Newton kemudian menjelaskan fenomena ini sebagai akibat dari kekekalan momentum sudut dalam medan gravitasi terpusat.",
    example: "Bumi bergerak lebih cepat mengelilingi Matahari pada bulan Januari (perihelion) dibandingkan bulan Juli (aphelion)."
  },
  {
    name: "Hukum III Kepler (Harmoni)",
    tag: ["Mekanika Orbit", "Tata Surya"],
    proposer: "Johannes Kepler (1619)",
    summary: "Hukum yang menyatakan bahwa kuadrat periode orbit planet sebanding dengan pangkat tiga sumbu semi-mayor orbitnya.",
    formula: "$$T^2 = \\frac{4\\pi^2}{GM} a^3$$",
    points: [
      "$T$ = periode orbit (waktu satu putaran penuh).",
      "$a$ = sumbu semi-mayor orbit.",
      "$M$ = massa benda pusat (Matahari).",
      "Berlaku juga untuk satelit yang mengorbit planet atau bintang."
    ],
    description: "Hukum ini menghubungkan jarak planet dari Matahari dengan waktu yang dibutuhkan untuk satu kali mengorbit. Menjadi alat penting untuk menentukan massa benda langit.",
    example: "Planet yang jaraknya 4 kali jarak Bumi–Matahari memiliki periode orbit $4^{3/2} = 8$ kali periode Bumi, yaitu sekitar 8 tahun."
  },
  {
    name: "Hukum Vis-Viva (Kecepatan Orbit)",
    tag: ["Mekanika Orbit"],
    proposer: "Gottfried Wilhelm Leibniz (1689)",
    summary: "Persamaan yang menghubungkan kecepatan orbit benda langit dengan jaraknya dari benda pusat dan sumbu semi-mayor orbitnya.",
    formula: "$$v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)$$",
    points: [
      "$v$ = kecepatan orbit pada jarak $r$ dari pusat.",
      "Kecepatan bertambah saat benda mendekati pusat massa.",
      "Untuk orbit lingkaran ($r = a$): $v = \\sqrt{GM/r}$.",
      "Kecepatan lepas (escape velocity): $v_{esc} = \\sqrt{2GM/r}$."
    ],
    description: "Hukum ini menggabungkan kekekalan energi dan momentum sudut dalam medan gravitasi. Nama 'vis-viva' berasal dari konsep 'gaya hidup' Leibniz.",
    example: "Kecepatan orbit Bumi mengelilingi Matahari sekitar 30 km/s; pada perihelion sedikit lebih cepat, pada aphelion sedikit lebih lambat."
  },
  {
    name: "Hukum Kekekalan Momentum Sudut",
    tag: ["Mekanika Langit"],
    proposer: "Isaac Newton (1687)",
    summary: "Hukum yang menyatakan bahwa momentum sudut total sistem yang tidak dipengaruhi torsi eksternal bersifat kekal.",
    formula: "$$L = m \\cdot r \\cdot v \\cdot \\sin\\theta = \\text{konstan}$$",
    points: [
      "$L$ = momentum sudut (kg·m²/s).",
      "Kekal jika tidak ada torsi eksternal.",
      "Menjelaskan mengapa planet bergerak lebih cepat saat dekat pusat massa.",
      "Menjelaskan pembentukan cakram protoplanet dan galaksi."
    ],
    description: "Kekekalan momentum sudut adalah prinsip fundamental dalam astrofisika, dari skala orbit planet hingga pembentukan galaksi dan bintang.",
    example: "Awan gas yang runtuh menjadi bintang berputar semakin cepat saat mengkerut, karena momentum sudutnya kekal — seperti peseluncur es yang menarik tangannya."
  },
  {
    name: "Teorema Virial",
    tag: ["Mekanika Langit", "Struktur Galaksi"],
    proposer: "Rudolf Clausius (1870)",
    summary: "Teorema yang menyatakan bahwa untuk sistem terikat yang stabil dalam medan gravitasi, dua kali energi kinetik total sama dengan negatif energi potensial total.",
    formula: "$$2\\langle K \\rangle + \\langle U \\rangle = 0$$",
    points: [
      "$K$ = energi kinetik total sistem.",
      "$U$ = energi potensial gravitasi total.",
      "Berlaku untuk sistem dalam kesetimbangan dinamis.",
      "Digunakan untuk mengukur massa galaksi dan gugus galaksi."
    ],
    description: "Teorema ini menjadi alat penting untuk menentukan massa objek astronomi yang tidak dapat ditimbang secara langsung, seperti galaksi dan gugus galaksi.",
    example: "Dengan mengukur kecepatan bintang-bintang dalam sebuah galaksi, teorema virial memungkinkan perkiraan massa total galaksi — termasuk materi gelap yang tidak terlihat."
  },
  {
    name: "Hukum Stefan-Boltzmann",
    tag: ["Radiasi", "Bintang"],
    proposer: "Josef Stefan (1879) & Ludwig Boltzmann (1884)",
    summary: "Hukum yang menyatakan bahwa total energi yang dipancarkan benda hitam per satuan luas per satuan waktu sebanding dengan pangkat empat suhu absolutnya.",
    formula: "$$L = 4\\pi R^2 \\sigma T^4$$",
    points: [
      "$L$ = luminositas bintang (W).",
      "$R$ = jari-jari bintang (m).",
      "$T$ = suhu permukaan (K).",
      "$\\sigma \\approx 5{,}67 \\times 10^{-8}\\ \\text{W/(m}^2\\cdot\\text{K}^4)$."
    ],
    description: "Hukum ini menjadi dasar penentuan ukuran dan luminositas bintang dari pengamatan suhu dan fluks radiasi.",
    example: "Bintang dengan suhu permukaan dua kali lipat Matahari memancarkan energi 16 kali lebih besar per satuan luas, karena $2^4 = 16$."
  },
  {
    name: "Hukum Wien (Pergeseran Wien)",
    tag: ["Radiasi", "Spektroskopi"],
    proposer: "Wilhelm Wien (1893)",
    summary: "Hukum yang menyatakan bahwa panjang gelombang radiasi maksimum yang dipancarkan benda hitam berbanding terbalik dengan suhu absolutnya.",
    formula: "$$\\lambda_{max} T = b \\approx 2{,}898 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}$$",
    points: [
      "$\\lambda_{max}$ = panjang gelombang puncak emisi.",
      "$T$ = suhu absolut benda hitam.",
      "Bintang yang lebih panas memancarkan puncak pada panjang gelombang lebih pendek.",
      "Menjelaskan mengapa bintang biru lebih panas daripada bintang merah."
    ],
    description: "Hukum ini menjelaskan hubungan antara warna bintang dengan suhunya — bintang biru lebih panas, bintang merah lebih dingin.",
    example: "Matahari dengan suhu permukaan sekitar 5.800 K memancarkan puncak pada panjang gelombang sekitar 500 nm, sesuai dengan cahaya hijau-kuning."
  },
  {
    name: "Hukum Radiasi Planck",
    tag: ["Radiasi", "Fisika Kuantum"],
    proposer: "Max Planck (1900)",
    summary: "Hukum yang menjelaskan spektrum radiasi benda hitam sebagai fungsi panjang gelombang dan suhu, dengan mengasumsikan energi terkuantisasi.",
    formula: "$$B_\\lambda(T) = \\frac{2hc^2}{\\lambda^5} \\cdot \\frac{1}{e^{hc/(\\lambda k T)} - 1}$$",
    points: [
      "Menjelaskan spektrum kontinu benda hitam secara lengkap.",
      "Menyelesaikan 'bencana ultraviolet' dari fisika klasik.",
      "Menjadi titik awal lahirnya fisika kuantum.",
      "Mencakup Hukum Wien (batas $\\lambda$ kecil) dan Rayleigh-Jeans (batas $\\lambda$ besar)."
    ],
    description: "Planck memperkenalkan konstanta $h$ dan gagasan bahwa energi dipancarkan dalam paket diskrit (kuanta) untuk menjelaskan spektrum benda hitam.",
    example: "Spektrum Matahari dan bintang lain sesuai dengan kurva Planck pada suhu masing-masing, memungkinkan penentuan suhu dari spektrumnya."
  },
  {
    name: "Hukum Kirchhoff Radiasi",
    tag: ["Radiasi", "Spektroskopi"],
    proposer: "Gustav Kirchhoff (1859)",
    summary: "Hukum yang menyatakan bahwa pada kesetimbangan termal, emisivitas suatu benda pada panjang gelombang tertentu sama dengan absorptivitasnya.",
    formula: "$$\\varepsilon_\\lambda = \\alpha_\\lambda$$",
    points: [
      "Benda yang baik menyerap radiasi juga baik memancarkannya.",
      "Benda hitam sempurna memiliki $\\alpha = \\varepsilon = 1$.",
      "Menjelaskan terbentuknya garis absorpsi dan emisi dalam spektrum bintang.",
      "Menjadi dasar spektroskopi astronomi modern."
    ],
    description: "Hukum ini menjadi dasar spektroskopi astrofisika — memungkinkan penentuan komposisi kimia bintang dari spektrumnya.",
    example: "Garis absorpsi gelap pada spektrum Matahari menunjukkan unsur-unsur di atmosfer Matahari yang menyerap cahaya pada panjang gelombang tertentu."
  },
  {
    name: "Hukum Rayleigh-Jeans",
    tag: ["Radiasi"],
    proposer: "Lord Rayleigh & James Jeans (1900–1905)",
    summary: "Pendekatan klasik terhadap radiasi benda hitam yang berlaku pada panjang gelombang panjang (frekuensi rendah), tetapi gagal pada panjang gelombang pendek.",
    formula: "$$B_\\nu(T) = \\frac{2\\nu^2 k T}{c^2}$$",
    points: [
      "Berlaku baik untuk panjang gelombang panjang (radio, inframerah jauh).",
      "Gagal pada panjang gelombang pendek (menghasilkan 'bencana ultraviolet').",
      "Merupakan batas panjang gelombang besar dari Hukum Planck.",
      "Menjadi salah satu kegagalan penting fisika klasik."
    ],
    description: "Kegagalan Hukum Rayleigh-Jeans pada panjang gelombang pendek menjadi salah satu motivasi lahirnya fisika kuantum.",
    example: "Dipakai untuk menghitung emisi radio dari benda langit pada panjang gelombang panjang, di mana pendekatan klasik masih akurat."
  },
  {
    name: "Efek Doppler Relativistik",
    tag: ["Spektroskopi", "Relativitas"],
    proposer: "Albert Einstein (1905)",
    summary: "Perubahan frekuensi dan panjang gelombang cahaya akibat gerak relatif sumber dan pengamat, dengan mempertimbangkan efek relativistik pada kecepatan tinggi.",
    formula: "$$1 + z = \\sqrt{\\frac{1 + \\beta}{1 - \\beta}} \\quad \\text{dengan } \\beta = \\frac{v}{c}$$",
    points: [
      "Pergeseran merah (redshift): sumber menjauhi pengamat.",
      "Pergeseran biru (blueshift): sumber mendekati pengamat.",
      "Berbeda dari efek Doppler klasik pada kecepatan mendekati $c$.",
      "Menjadi dasar pengukuran kecepatan bintang dan galaksi."
    ],
    description: "Efek ini memungkinkan astronom mengukur kecepatan radial bintang dan galaksi dari pergeseran garis spektrumnya.",
    example: "Galaksi yang bergerak menjauh pada kecepatan 10% kecepatan cahaya menunjukkan pergeseran merah $z \\approx 0{,}105$."
  },
  {
    name: "Efek Zeeman",
    tag: ["Spektroskopi", "Medan Magnet"],
    proposer: "Pieter Zeeman (1896)",
    summary: "Fenomena terpecahnya garis spektral menjadi beberapa komponen ketika atom berada dalam medan magnet eksternal.",
    formula: "$$\\Delta E = \\mu_B \\cdot B \\cdot m_l$$",
    points: [
      "$\\mu_B$ = magneton Bohr.",
      "$B$ = kuat medan magnet.",
      "$m_l$ = bilangan kuantum magnetik.",
      "Digunakan untuk mengukur medan magnet bintang dan bintik matahari."
    ],
    description: "Efek Zeeman memungkinkan astronom mengukur kekuatan medan magnet di permukaan Matahari dan bintang dari spektrumnya.",
    example: "Bintik matahari yang memiliki medan magnet kuat menunjukkan pemisahan garis spektral yang jelas sesuai efek Zeeman."
  },
  {
    name: "Persamaan Saha (Ionisasi)",
    tag: ["Spektroskopi", "Fisika Atom"],
    proposer: "Meghnad Saha (1920)",
    summary: "Persamaan yang menjelaskan derajat ionisasi gas pada kesetimbangan termal sebagai fungsi suhu dan kerapatan elektron.",
    formula: "$$\\frac{n_{i+1} n_e}{n_i} = \\frac{2}{\\Lambda^3} \\frac{U_{i+1}}{U_i} e^{-\\chi/kT}$$",
    points: [
      "Menjelaskan mengapa garis spektral unsur tertentu muncul pada suhu tertentu.",
      "Menjadi dasar klasifikasi spektral bintang (OBAFGKM).",
      "Bergantung pada suhu dan kerapatan elektron.",
      "Menjelaskan perbedaan spektrum bintang dengan suhu berbeda."
    ],
    description: "Persamaan Saha menjelaskan mengapa bintang dengan suhu berbeda menunjukkan garis spektral yang berbeda meskipun komposisi kimianya serupa.",
    example: "Garis hidrogen paling kuat pada bintang kelas A (sekitar 10.000 K), karena pada suhu itu hidrogen terionisasi sebagian secara optimal."
  },
  {
    name: "Persamaan Boltzmann (Populasi)",
    tag: ["Spektroskopi", "Fisika Atom"],
    proposer: "Ludwig Boltzmann (1870-an)",
    summary: "Persamaan yang menjelaskan distribusi atom atau molekul pada tingkat energi yang berbeda dalam kesetimbangan termal.",
    formula: "$$\\frac{N_i}{N_j} = \\frac{g_i}{g_j} e^{-(E_i - E_j)/(kT)}$$",
    points: [
      "$N_i, N_j$ = populasi tingkat energi $i$ dan $j$.",
      "$g_i, g_j$ = degenerasi tingkat energi.",
      "$E_i, E_j$ = energi tingkat energi.",
      "Menjelaskan intensitas relatif garis spektral."
    ],
    description: "Bersama Persamaan Saha, persamaan Boltzmann menjelaskan intensitas garis spektral dari bintang dan nebula.",
    example: "Intensitas garis emisi dari nebula dapat digunakan untuk menentukan suhu dan kerapatan gas jika populasi tingkat energi diketahui."
  },
  {
    name: "Rumus Larmor (Radiasi Muatan Dipercepat)",
    tag: ["Radiasi", "Elektromagnetisme"],
    proposer: "Joseph Larmor (1897)",
    summary: "Rumus yang menyatakan bahwa muatan listrik yang dipercepat memancarkan radiasi elektromagnetik, dengan daya sebanding kuadrat percepatannya.",
    formula: "$$P = \\frac{2}{3} \\frac{e^2 a^2}{c^3}$$",
    points: [
      "Menjelaskan radiasi dari elektron yang dipercepat di medan magnet.",
      "Menjadi dasar teori radiasi synchrotron.",
      "Daya radiasi sebanding dengan kuadrat percepatan.",
      "Relevan dalam astrofisika untuk plasma dan sinar kosmik."
    ],
    description: "Rumus ini menjelaskan mengapa partikel bermuatan yang bergerak melingkar dalam medan magnet (seperti di sekitar bintang neutron) memancarkan radiasi kuat.",
    example: "Elektron yang berputar cepat dalam medan magnet bintang neutron memancarkan radiasi synchrotron yang terdeteksi sebagai emisi radio dan sinar-X."
  },
  {
    name: "Hamburan Thomson",
    tag: ["Radiasi", "Fisika Plasma"],
    proposer: "J. J. Thomson (1906)",
    summary: "Hamburan elastis foton oleh elektron bebas, di mana foton kehilangan arah tetapi tidak kehilangan energi.",
    formula: "$$\\sigma_T = \\frac{8\\pi}{3} \\left(\\frac{e^2}{4\\pi\\varepsilon_0 m_e c^2}\\right)^2 \\approx 6{,}65 \\times 10^{-29}\\ \\text{m}^2$$",
    points: [
      "Berlaku ketika energi foton jauh lebih kecil dari energi diam elektron.",
      "Menjadi sumber opasitas utama di dalam bintang.",
      "Tidak mengubah panjang gelombang foton.",
      "Berbeda dengan hamburan Compton pada energi tinggi."
    ],
    description: "Hamburan Thomson adalah salah satu proses opasitas terpenting di interior bintang, membatasi aliran radiasi keluar.",
    example: "Di dalam Matahari, foton memerlukan waktu puluhan ribu tahun untuk keluar karena terus-menerus dihamburkan oleh elektron bebas (hamburan Thomson)."
  },
  {
    name: "Efek Compton Invers",
    tag: ["Radiasi", "Astrofisika Energi Tinggi"],
    proposer: "Subrahmanyan Chandrasekhar (1950-an)",
    summary: "Proses di mana foton berenergi rendah memperoleh energi dari elektron berenergi tinggi, menghasilkan foton berenergi lebih tinggi.",
    formula: "$$\\Delta E_\\gamma \\approx \\frac{4}{3} \\gamma^2 \\beta^2 E_\\gamma$$",
    points: [
      "Kebalikan dari hamburan Compton biasa.",
      "Terjadi pada plasma panas dengan elektron relativistik.",
      "Menjelaskan emisi sinar-X dari gugus galaksi.",
      "Penting dalam model jet aktif galaksi dan quasar."
    ],
    description: "Efek Compton invers menjelaskan mengapa gas panas di gugus galaksi memancarkan sinar-X yang lebih energetik daripada yang diperkirakan.",
    example: "Foton microwave latar belakang (CMB) yang melewati gas panas di gugus galaksi mendapatkan energi dan bergeser ke sinar-X (efek Sunyaev-Zel'dovich)."
  },
  {
    name: "Persamaan Kesetimbangan Hidrostatik",
    tag: ["Struktur Bintang"],
    proposer: "Joseph von Fraunhofer & Robert Emden (abad ke-19 hingga ke-20)",
    summary: "Persamaan yang menyatakan bahwa gradien tekanan di dalam bintang menyeimbangkan gaya gravitasi, menjaga bintang tetap stabil.",
    formula: "$$\\frac{dP}{dr} = -\\frac{G M(r) \\rho(r)}{r^2}$$",
    points: [
      "Menyeimbangkan tekanan ke luar dan gravitasi ke dalam.",
      "Berlaku untuk bintang, planet, dan atmosfer.",
      "Menentukan profil tekanan dan kerapatan bintang.",
      "Salah satu dari empat persamaan struktur bintang."
    ],
    description: "Tanpa kesetimbangan hidrostatik, bintang akan runtuh karena gravitasi atau meledak karena tekanan internal. Persamaan ini menjelaskan mengapa bintang stabil selama miliaran tahun.",
    example: "Di pusat Matahari, tekanan mencapai miliaran atmosfer, cukup untuk menahan berat lapisan atas yang setara dengan 300.000 massa Bumi."
  },
  {
    name: "Persamaan Kontinuitas Massa",
    tag: ["Struktur Bintang"],
    proposer: "Struktur bintang klasik",
    summary: "Persamaan yang menyatakan bahwa laju perubahan massa terhadap jari-jari bintang sebanding dengan kerapatan lokal dan luas permukaan bola.",
    formula: "$$\\frac{dM(r)}{dr} = 4\\pi r^2 \\rho(r)$$",
    points: [
      "Menghubungkan distribusi massa dengan kerapatan.",
      "Digunakan bersama kesetimbangan hidrostatik untuk memodelkan bintang.",
      "Merupakan bentuk konservasi massa pada simetri bola.",
      "Menentukan massa total bintang dengan integrasi."
    ],
    description: "Persamaan ini memastikan bahwa massa bintang terdistribusi secara konsisten dengan kerapatannya di setiap lapisan.",
    example: "Dengan mengintegrasikan persamaan ini bersama kerapatan yang diperoleh dari model bintang, astronom dapat menghitung total massa bintang."
  },
  {
    name: "Persamaan Transpor Radiasi",
    tag: ["Struktur Bintang", "Radiasi"],
    proposer: "Arthur Eddington (1926)",
    summary: "Persamaan yang menyatakan bahwa gradien suhu di dalam bintang sebanding dengan fluks radiasi dan opasitas, dan berbanding terbalik dengan kubus suhu.",
    formula: "$$\\frac{dT}{dr} = -\\frac{3\\kappa\\rho L(r)}{16\\pi a c r^2 T^3}$$",
    points: [
      "$\\kappa$ = opasitas (kemampuan menyerap radiasi).",
      "Menjelaskan bagaimana energi mengalir dari inti ke permukaan.",
      "Berlaku jika transpor radiasi mendominasi.",
      "Jika gradien terlalu curam, konveksi mengambil alih."
    ],
    description: "Persamaan ini menggambarkan bagaimana foton berdifusi dari inti bintang yang panas ke permukaan yang lebih dingin.",
    example: "Di Matahari, transpor radiasi mendominasi di bagian dalam, tetapi konveksi mengambil alih di lapisan luar (zona konvektif)."
  },
  {
    name: "Persamaan Transpor Konveksi",
    tag: ["Struktur Bintang"],
    proposer: "Ludwig Prandtl (1920-an) & struktur bintang modern",
    summary: "Persamaan yang menggambarkan transpor energi melalui gerakan fluida (konveksi) ketika gradien suhu melebihi gradien adiabatik.",
    formula: "$$\\nabla_{rad} > \\nabla_{ad} \\Rightarrow \\text{konveksi terjadi}$$",
    points: [
      "Konveksi terjadi jika gradien radiasi melebihi gradien adiabatik.",
      "Membawa energi melalui gerakan massa gas.",
      "Menciptakan zona konvektif di bintang.",
      "Penting untuk bintang bermassa rendah dan lapisan luar bintang."
    ],
    description: "Konveksi adalah mekanisme transpor energi yang efisien di zona luar bintang, menciptakan sel-sel konveksi yang terlihat sebagai granulasi di permukaan Matahari.",
    example: "Granulasi di permukaan Matahari adalah manifestasi puncak sel konveksi yang membawa panas dari bawah ke permukaan."
  },
  {
    name: "Siklus Proton-Proton (p-p Chain)",
    tag: ["Fusi Nuklir", "Bintang"],
    proposer: "Hans Bethe & Charles Critchfield (1938)",
    summary: "Reaksi fusi nuklir yang mengubah hidrogen menjadi helium di inti bintang bermassa rendah hingga menengah seperti Matahari, melepaskan energi besar.",
    formula: "$$4^1\\text{H} \\rightarrow ^4\\text{He} + 2e^+ + 2\\nu_e + 26{,}73\\ \\text{MeV}$$",
    points: [
      "Sumber energi utama Matahari dan bintang bermassa rendah.",
      "Terjadi melalui beberapa langkah reaksi.",
      "Melepaskan sekitar 26,73 MeV per inti helium.",
      "Menghasilkan neutrino yang dapat dideteksi di Bumi."
    ],
    description: "Siklus p-p adalah sumber energi utama Matahari, mengubah sekitar 600 juta ton hidrogen menjadi helium setiap detiknya.",
    example: "Neutrino yang dihasilkan oleh siklus p-p di Matahari terdeteksi di Bumi oleh detektor seperti Super-Kamiokande."
  },
  {
    name: "Siklus CNO (Karbon-Nitrogen-Oksigen)",
    tag: ["Fusi Nuklir", "Bintang"],
    proposer: "Hans Bethe & Carl Friedrich von Weizsäcker (1938–1939)",
    summary: "Reaksi fusi nuklir yang menggunakan karbon, nitrogen, dan oksigen sebagai katalis untuk mengubah hidrogen menjadi helium di bintang bermassa lebih besar dari Matahari.",
    formula: "$$4^1\\text{H} \\rightarrow ^4\\text{He} + 2e^+ + 2\\nu_e + 26{,}73\\ \\text{MeV (dikatalisis C, N, O)}$$",
    points: [
      "Mendominasi pada bintang dengan massa $\\gtrsim 1{,}3\\ M_\\odot$.",
      "Karbon, nitrogen, dan oksigen berperan sebagai katalis.",
      "Suhu inti lebih tinggi diperlukan daripada siklus p-p.",
      "Menghasilkan neutrino juga, tetapi dengan spektrum berbeda."
    ],
    description: "Siklus CNO menjadi sumber energi dominan pada bintang masif dan sangat sensitif terhadap suhu, membuat inti bintang masif sangat panas.",
    example: "Pada bintang dengan massa 2 kali Matahari, siklus CNO menyumbang lebih dari 50% energi yang dihasilkan."
  },
  {
    name: "Hubungan Massa-Luminositas",
    tag: ["Struktur Bintang", "Evolusi Bintang"],
    proposer: "Arthur Eddington (1924)",
    summary: "Hubungan empiris yang menyatakan bahwa luminositas bintang deret utama kira-kira sebanding dengan pangkat 3,5 dari massanya.",
    formula: "$$L \\propto M^{3{,}5}$$",
    points: [
      "Bintang masif jauh lebih terang daripada bintang bermassa rendah.",
      "Bintang 10 kali massa Matahari memiliki luminositas sekitar $10^{3{,}5} \\approx 3.000$ kali Matahari.",
      "Menentukan umur bintang di deret utama.",
      "Merupakan hasil dari kesetimbangan hidrostatik dan transpor radiasi."
    ],
    description: "Hubungan ini menjelaskan mengapa bintang masif memiliki umur yang lebih pendek — mereka membakar bahan bakar nuklirnya jauh lebih cepat.",
    example: "Bintang dengan 10 kali massa Matahari hidup hanya sekitar 30 juta tahun, sedangkan Matahari hidup sekitar 10 miliar tahun."
  },
  {
    name: "Diagram Hertzsprung-Russell",
    tag: ["Evolusi Bintang", "Klasifikasi Bintang"],
    proposer: "Ejnar Hertzsprung & Henry Norris Russell (1911–1913)",
    summary: "Diagram yang memplot luminositas bintang terhadap suhu efektifnya, mengungkap pola dan tahapan evolusi bintang.",
    formula: "$$\\text{Sumbu-Y: } L/L_\\odot \\quad \\text{Sumbu-X: } T_{eff}$$",
    points: [
      "Membagi bintang menjadi deret utama, raksasa, super raksasa, dan katai putih.",
      "Matahari berada di deret utama.",
      "Menunjukkan hubungan antara suhu, luminositas, dan ukuran bintang.",
      "Menjadi alat fundamental dalam studi evolusi bintang."
    ],
    description: "Diagram HR adalah salah satu alat paling penting dalam astrofisika — memungkinkan klasifikasi bintang dan pemahaman tentang tahapan evolusinya.",
    example: "Bintang deret utama (seperti Matahari) membentang diagonal dari kiri atas (panas dan terang) ke kanan bawah (dingin dan redup)."
  },
  {
    name: "Hubungan Periode-Luminositas (Cepheid)",
    tag: ["Bintang Variabel", "Pengukuran Jarak"],
    proposer: "Henrietta Swan Leavitt (1912)",
    summary: "Hubungan yang menyatakan bahwa periode denyut bintang variabel Cepheid berkorelasi langsung dengan luminositas intrinsiknya.",
    formula: "$$M = a \\log P + b$$",
    points: [
      "Cepheid yang berdenyut lebih lambat lebih terang.",
      "Menjadi dasar pengukuran jarak galaksi dan kosmologi.",
      "Leavitt menemukannya dari pengamatan awan Magellan.",
      "Digunakan oleh Hubble untuk membuktikan bahwa galaksi di luar Bima Sakti."
    ],
    description: "Hubungan ini merevolusi astronomi dengan menyediakan 'lilin standar' untuk mengukur jarak ke galaksi jauh.",
    example: "Cepheid dengan periode 10 hari memiliki luminositas sekitar 3.000 kali Matahari, memungkinkan penentuan jarak galaksi dari magnitudo tampaknya."
  },
  {
    name: "Batas Chandrasekhar",
    tag: ["Katai Putih", "Bintang"],
    proposer: "Subrahmanyan Chandrasekhar (1931)",
    summary: "Batas massa maksimum katai putih yang dapat ditopang oleh tekanan degenerasi elektron, sekitar 1,44 kali massa Matahari.",
    formula: "$$M_{Ch} \\approx 1{,}44\\ M_\\odot$$",
    points: [
      "Massa katai putih tidak dapat melebihi batas ini.",
      "Jika melebihi, bintang akan runtuh menjadi bintang neutron atau lubang hitam.",
      "Bergantung pada komposisi kimia inti (karbon-oksigen).",
      "Menjadi dasar pemahaman supernova tipe Ia."
    ],
    description: "Batas Chandrasekhar menjelaskan mengapa katai putih memiliki massa terbatas dan mengapa supernova tipe Ia terjadi pada massa yang konsisten.",
    example: "Supernova tipe Ia terjadi ketika katai putih menyerap materi hingga melebihi batas Chandrasekhar, memicu ledakan termonuklir."
  },
  {
    name: "Batas Tolman-Oppenheimer-Volkoff",
    tag: ["Bintang Neutron", "Relativitas"],
    proposer: "Richard Tolman, J. Robert Oppenheimer, & George Volkoff (1939)",
    summary: "Batas massa maksimum bintang neutron yang dapat ditopang oleh tekanan degenerasi neutron, sekitar 2–3 kali massa Matahari.",
    formula: "$$M_{TOV} \\approx 2{,}1 - 3{,}0\\ M_\\odot$$",
    points: [
      "Batas massa bintang neutron sebelum runtuh menjadi lubang hitam.",
      "Bergantung pada persamaan keadaan materi neutron.",
      "Nilai tepatnya masih menjadi topik penelitian.",
      "Menjadi batas antara bintang neutron dan lubang hitam."
    ],
    description: "Batas TOV adalah batas massa maksimum bintang neutron — objek paling padat yang dapat ditopang oleh tekanan degenerasi materi.",
    example: "Bintang neutron yang melebihi batas TOV akan runtuh menjadi lubang hitam, memicu ledakan sinar gamma atau kilonova."
  },
  {
    name: "Luminositas Eddington",
    tag: ["Struktur Bintang", "Radiasi"],
    proposer: "Arthur Eddington (1921)",
    summary: "Batas luminositas maksimum yang dapat dimiliki bintang sebelum tekanan radiasi keluar melebihi gravitasi ke dalam.",
    formula: "$$L_{Edd} = \\frac{4\\pi G M m_p c}{\\sigma_T}$$",
    points: [
      "Menentukan batas atas luminositas bintang dan objek akresi.",
      "Jika melebihi batas ini, lapisan luar akan terlempar keluar.",
      "Penting dalam studi quasar, AGN, dan lubang hitam supermasif.",
      "Membatasi laju akresi pada objek masif."
    ],
    description: "Luminositas Eddington menjelaskan mengapa quasar dan AGN memiliki batas luminositas maksimum, dan mengapa lubang hitam supermasif tidak dapat 'makan' terlalu cepat.",
    example: "Lubang hitam supermasif dengan 10 miliar massa Matahari memiliki luminositas Eddington sekitar $3 \\times 10^{14}$ kali Matahari."
  },
  {
    name: "Hukum Hubble-Lemaître",
    tag: ["Kosmologi", "Galaksi"],
    proposer: "Edwin Hubble (1929) & Georges Lemaître (1927)",
    summary: "Hukum yang menyatakan bahwa galaksi menjauh dari kita dengan kecepatan yang sebanding dengan jaraknya, menunjukkan bahwa alam semesta mengembang.",
    formula: "$$v = H_0 \\cdot d$$",
    points: [
      "$v$ = kecepatan menjauh galaksi (km/s).",
      "$d$ = jarak galaksi (Mpc).",
      "$H_0 \\approx 67$–$73\\ \\text{km/s/Mpc}$ (nilai tepat masih diperdebatkan).",
      "Menjadi bukti utama teori Big Bang."
    ],
    description: "Hukum ini menunjukkan bahwa alam semesta mengembang — galaksi yang lebih jauh menjauh lebih cepat. Menjadi salah satu penemuan terpenting dalam astronomi abad ke-20.",
    example: "Galaksi pada jarak 100 Mpc menjauh dengan kecepatan sekitar 7.000 km/s, sesuai dengan $H_0 \\approx 70\\ \\text{km/s/Mpc}$."
  },
  {
    name: "Persamaan Friedmann",
    tag: ["Kosmologi", "Relativitas"],
    proposer: "Alexander Friedmann (1922)",
    summary: "Persamaan yang menggambarkan evolusi skala faktor alam semesta sebagai fungsi waktu, berdasarkan relativitas umum Einstein.",
    formula: "$$\\left(\\frac{\\dot{a}}{a}\\right)^2 = \\frac{8\\pi G}{3}\\rho - \\frac{kc^2}{a^2} + \\frac{\\Lambda c^2}{3}$$",
    points: [
      "$a$ = skala faktor alam semesta.",
      "$\\rho$ = total kerapatan energi.",
      "$k$ = kelengkungan spasial (-1, 0, +1).",
      "$\\Lambda$ = konstanta kosmologis (energi gelap)."
    ],
    description: "Persamaan Friedmann adalah fondasi kosmologi modern — menjelaskan bagaimana alam semesta mengembang, melambat, atau berakselerasi.",
    example: "Dengan mengukur kerapatan energi dan laju ekspansi saat ini, astronom dapat menentukan nasib akhir alam semesta."
  },
  {
    name: "Persamaan Fluida Kosmologi",
    tag: ["Kosmologi"],
    proposer: "Georges Lemaître (1927) & kosmologi modern",
    summary: "Persamaan yang menyatakan kekekalan energi dalam alam semesta yang mengembang, menghubungkan perubahan kerapatan dengan laju ekspansi.",
    formula: "$$\\dot{\\rho} + 3\\frac{\\dot{a}}{a}\\left(\\rho + \\frac{P}{c^2}\\right) = 0$$",
    points: [
      "Merupakan bentuk konservasi energi kosmologis.",
      "Bergantung pada persamaan keadaan ($P = w\\rho c^2$).",
      "Menjelaskan bagaimana kerapatan materi dan radiasi berubah seiring ekspansi.",
      "Digunakan bersama persamaan Friedmann untuk memodelkan evolusi kosmik."
    ],
    description: "Persamaan ini menjelaskan bagaimana energi dan materi 'diencerkan' seiring ekspansi alam semesta, dengan laju yang bergantung pada persamaan keadaan komponen kosmik.",
    example: "Kerapatan radiasi menurun sebagai $a^{-4}$, kerapatan materi sebagai $a^{-3}$, sedangkan energi gelap tetap konstan."
  },
  {
    name: "Persamaan Akselerasi Kosmologi",
    tag: ["Kosmologi"],
    proposer: "Alexander Friedmann (1922)",
    summary: "Persamaan yang menggambarkan percepatan atau perlambatan ekspansi alam semesta akibat gravitasi dan tekanan.",
    formula: "$$\\frac{\\ddot{a}}{a} = -\\frac{4\\pi G}{3}\\left(\\rho + \\frac{3P}{c^2}\\right) + \\frac{\\Lambda c^2}{3}$$",
    points: [
      "Menentukan apakah ekspansi dipercepat atau diperlambat.",
      "Materi dan radiasi memperlambat ekspansi.",
      "Energi gelap (konstanta kosmologis) mempercepat ekspansi.",
      "Observasi supernova 1998 menunjukkan ekspansi dipercepat."
    ],
    description: "Persamaan ini menjelaskan penemuan mengejutkan pada 1998 bahwa ekspansi alam semesta justru dipercepat, mengarah pada konsep energi gelap.",
    example: "Supernova tipe Ia pada jarak jauh tampak lebih redup dari yang diperkirakan — bukti bahwa ekspansi alam semesta dipercepat oleh energi gelap."
  },
  {
    name: "Parameter Densitas Kosmologi",
    tag: ["Kosmologi"],
    proposer: "Kosmologi modern",
    summary: "Rasio antara kerapatan energi aktual alam semesta dan kerapatan kritis yang menentukan geometri dan nasib akhir alam semesta.",
    formula: "$$\\Omega = \\frac{\\rho}{\\rho_c} \\quad \\text{dengan } \\rho_c = \\frac{3H^2}{8\\pi G}$$",
    points: [
      "$\\Omega = 1$: alam semesta datar (flat).",
      "$\\Omega > 1$: alam semesta tertutup (melengkung positif).",
      "$\\Omega < 1$: alam semesta terbuka (melengkung negatif).",
      "Observasi menunjukkan $\\Omega \\approx 1$."
    ],
    description: "Parameter densitas menentukan geometri alam semesta — apakah ruang melengkung positif, negatif, atau datar. Observasi CMB menunjukkan bahwa alam semesta hampir datar.",
    example: "Komposisi alam semesta saat ini: sekitar 68% energi gelap, 27% materi gelap, dan 5% materi biasa, dengan total $\\Omega \\approx 1$."
  },
  {
    name: "Pergeseran Merah Kosmologis",
    tag: ["Kosmologi"],
    proposer: "Kosmologi relativistik",
    summary: "Pergeseran panjang gelombang cahaya akibat ekspansi alam semesta selama perjalanan cahaya dari sumber ke pengamat.",
    formula: "$$1 + z = \\frac{a(t_{obs})}{a(t_{em})}$$",
    points: [
      "$z$ = pergeseran merah kosmologis.",
      "$a(t_{obs})$ = skala faktor saat pengamatan.",
      "$a(t_{em})$ = skala faktor saat emisi.",
      "Berbeda dari pergeseran Doppler karena disebabkan ekspansi ruang."
    ],
    description: "Pergeseran merah kosmologis adalah konsekuensi langsung dari ekspansi ruang — bukan karena galaksi bergerak melalui ruang, tetapi karena ruang di antara mereka mengembang.",
    example: "Galaksi dengan $z = 1$ memancarkan cahaya saat alam semesta berukuran setengah dari ukuran sekarang, sekitar 8 miliar tahun yang lalu."
  },
  {
    name: "Modulus Jarak",
    tag: ["Astronomi Observasional"],
    proposer: "Astronomi klasik",
    summary: "Hubungan matematis antara magnitudo tampak, magnitudo absolut, dan jarak suatu objek astronomi.",
    formula: "$$m - M = 5\\log_{10}\\left(\\frac{d}{10\\ \\text{pc}}\\right)$$",
    points: [
      "$m$ = magnitudo tampak.",
      "$M$ = magnitudo absolut.",
      "$d$ = jarak dalam parsec.",
      "Menjadi dasar pengukuran jarak di astronomi."
    ],
    description: "Modulus jarak adalah alat fundamental untuk menentukan jarak objek astronomi dari magnitudo tampak dan absolutnya.",
    example: "Sebuah bintang dengan magnitudo absolut 1 dan magnitudo tampak 6 berada pada jarak sekitar 100 parsec dari Bumi."
  },
  {
    name: "Hukum Tully-Fisher",
    tag: ["Galaksi", "Pengukuran Jarak"],
    proposer: "R. Brent Tully & J. Richard Fisher (1977)",
    summary: "Hubungan empiris yang menyatakan bahwa luminositas galaksi spiral sebanding dengan pangkat empat kecepatan rotasi maksimumnya.",
    formula: "$$L \\propto v_{max}^4$$",
    points: [
      "Berlaku untuk galaksi spiral.",
      "Kecepatan rotasi diukur dari pelebaran garis spektral.",
      "Menjadi metode pengukuran jarak galaksi.",
      "Berkaitan dengan kurva rotasi galaksi."
    ],
    description: "Hukum Tully-Fisher memungkinkan penentuan jarak galaksi spiral dengan mengukur kecepatan rotasinya dari pelebaran garis spektral.",
    example: "Galaksi dengan kecepatan rotasi 200 km/s memiliki luminositas sekitar 16 kali lebih besar daripada galaksi dengan kecepatan rotasi 100 km/s."
  },
  {
    name: "Hukum Faber-Jackson",
    tag: ["Galaksi", "Pengukuran Jarak"],
    proposer: "Sandra Faber & Robert Jackson (1976)",
    summary: "Hubungan empiris yang menyatakan bahwa luminositas galaksi elips sebanding dengan pangkat empat dispersi kecepatan bintangnya.",
    formula: "$$L \\propto \\sigma^4$$",
    points: [
      "Berlaku untuk galaksi elips.",
      "Dispersi kecepatan diukur dari pelebaran garis spektral.",
      "Menjadi metode pengukuran jarak galaksi elips.",
      "Analog dengan Tully-Fisher untuk galaksi spiral."
    ],
    description: "Hukum Faber-Jackson memungkinkan penentuan jarak galaksi elips dari dispersi kecepatan bintang-bintangnya.",
    example: "Galaksi elips dengan dispersi kecepatan 300 km/s memiliki luminositas sekitar 81 kali lebih besar daripada yang memiliki dispersi 100 km/s."
  },
  {
    name: "Relasi M–Sigma (M-σ)",
    tag: ["Galaksi", "Lubang Hitam Supermasif"],
    proposer: "Laura Ferrarese, Karl Gebhardt, dan lainnya (2000)",
    summary: "Hubungan empiris yang menyatakan bahwa massa lubang hitam supermasif di pusat galaksi sebanding dengan pangkat empat dispersi kecepatan bintang di bulge galaksi.",
    formula: "$$M_{BH} \\propto \\sigma^4$$",
    points: [
      "Menghubungkan massa lubang hitam supermasif dengan sifat galaksi induk.",
      "Menunjukkan ko-evolusi lubang hitam dan galaksi.",
      "Ditemukan melalui pengamatan kecepatan bintang di sekitar pusat galaksi.",
      "Penting untuk memahami evolusi galaksi."
    ],
    description: "Relasi M-σ menunjukkan bahwa lubang hitam supermasif dan galaksi induknya tumbuh bersama melalui proses umpan balik.",
    example: "Galaksi dengan dispersi kecepatan 200 km/s cenderung memiliki lubang hitam supermasif dengan massa sekitar 100 juta massa Matahari."
  },
  {
    name: "Massa Jeans (Ketidakstabilan Jeans)",
    tag: ["Pembentukan Bintang", "Fisika Antariksa"],
    proposer: "James Jeans (1902)",
    summary: "Massa minimum awan gas yang diperlukan agar gravitasi dapat mengalahkan tekanan termal dan memicu keruntuhan untuk membentuk bintang.",
    formula: "$$M_J = \\left(\\frac{5kT}{G\\mu m_H}\\right)^{3/2} \\left(\\frac{3}{4\\pi\\rho}\\right)^{1/2}$$",
    points: [
      "Awan dengan massa melebihi $M_J$ akan runtuh membentuk bintang.",
      "Bergantung pada suhu dan kerapatan awan.",
      "Suhu rendah dan kerapatan tinggi mempermudah keruntuhan.",
      "Menjadi dasar teori pembentukan bintang."
    ],
    description: "Massa Jeans menjelaskan mengapa hanya awan molekul dingin dan padat yang dapat runtuh membentuk bintang.",
    example: "Awan molekul dengan suhu 10 K dan kerapatan $10^4$ partikel/cm³ memerlukan massa minimum sekitar beberapa ribu massa Matahari untuk runtuh."
  },
  {
    name: "Hukum Skala Faktor Kosmologi",
    tag: ["Kosmologi"],
    proposer: "Kosmologi relativistik",
    summary: "Hubungan yang menyatakan bahwa jarak fisik antara dua titik dalam alam semesta mengembang sebanding dengan skala faktor kosmologis.",
    formula: "$$d(t) = a(t) \\cdot \\chi$$",
    points: [
      "$a(t)$ = skala faktor pada waktu $t$.",
      "$\\chi$ = jarak komaoving (tetap).",
      "Menjelaskan mengapa galaksi menjauh satu sama lain.",
      "Menjadi dasar interpretasi pergeseran merah kosmologis."
    ],
    description: "Skala faktor adalah ukuran 'besar' alam semesta sebagai fungsi waktu — semua jarak fisik mengembang sebanding dengan faktor ini.",
    example: "Jika skala faktor menjadi dua kali lipat, semua jarak antar galaksi juga menjadi dua kali lipat, dan panjang gelombang foton yang merambat juga memanjang."
  },
  {
    name: "Radius Schwarzschild",
    tag: ["Lubang Hitam", "Relativitas Umum"],
    proposer: "Karl Schwarzschild (1916)",
    summary: "Radius horizon peristiwa lubang hitam — jarak dari pusat di mana kecepatan lepas sama dengan kecepatan cahaya.",
    formula: "$$r_s = \\frac{2GM}{c^2}$$",
    points: [
      "Horizon peristiwa tidak dapat dilampaui dari dalam.",
      "$M$ = massa lubang hitam.",
      "Untuk Matahari: $r_s \\approx 3$ km.",
      "Untuk Bumi: $r_s \\approx 9$ mm."
    ],
    description: "Radius Schwarzschild menentukan ukuran horizon peristiwa lubang hitam — batas di mana cahaya pun tidak dapat melarikan diri.",
    example: "Lubang hitam dengan massa 10 kali Matahari memiliki radius Schwarzschild sekitar 30 km."
  },
  {
    name: "Radiasi Hawking",
    tag: ["Lubang Hitam", "Fisika Kuantum"],
    proposer: "Stephen Hawking (1974)",
    summary: "Prediksi teoretis bahwa lubang hitam memancarkan radiasi termal akibat efek kuantum di dekat horizon peristiwa, dan perlahan menguap.",
    formula: "$$T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}$$",
    points: [
      "Suhu radiasi berbanding terbalik dengan massa lubang hitam.",
      "Lubang hitam kecil lebih panas dan lebih cepat menguap.",
      "Menghubungkan relativitas umum dan mekanika kuantum.",
      "Belum teramati secara langsung."
    ],
    description: "Radiasi Hawking adalah salah satu prediksi paling penting dalam fisika teoretis, menunjukkan bahwa lubang hitam tidak sepenuhnya hitam.",
    example: "Lubang hitam bermassa Matahari memiliki suhu Hawking sekitar $6 \\times 10^{-8}$ K — terlalu dingin untuk dideteksi saat ini."
  },
  {
    name: "Hukum Area Lubang Hitam",
    tag: ["Lubang Hitam", "Termodinamika"],
    proposer: "Stephen Hawking & Jacob Bekenstein (1970-an)",
    summary: "Hukum yang menyatakan bahwa luas horizon peristiwa lubang hitam tidak pernah berkurang dalam proses klasik, analog dengan hukum kedua termodinamika.",
    formula: "$$dA \\geq 0 \\quad \\text{dan} \\quad S_{BH} = \\frac{k_B c^3}{4G\\hbar} A$$",
    points: [
      "Luas horizon peristiwa tidak pernah berkurang.",
      "Entropi lubang hitam sebanding dengan luas horizon.",
      "Menghubungkan gravitasi dengan termodinamika.",
      "Menjadi dasar hipotesis holografi."
    ],
    description: "Hukum area menunjukkan hubungan mendalam antara gravitasi, termodinamika, dan teori informasi — salah satu petunjuk menuju teori gravitasi kuantum.",
    example: "Ketika lubang hitam menyerap materi, luas horizonnya bertambah, sesuai dengan peningkatan entropi."
  },
  {
    name: "Persamaan Lensa Gravitasi",
    tag: ["Relativitas Umum", "Astronomi Observasional"],
    proposer: "Albert Einstein (1915)",
    summary: "Pembelokan cahaya oleh medan gravitasi benda masif, menghasilkan pembentukan bayangan ganda atau cincin Einstein.",
    formula: "$$\\theta_E = \\sqrt{\\frac{4GM}{c^2} \\cdot \\frac{D_{LS}}{D_L D_S}}$$",
    points: [
      "Massa membelokkan ruang-waktu dan cahaya.",
      "Menghasilkan bayangan ganda atau cincin Einstein.",
      "Digunakan untuk mengukur massa benda langit.",
      "Menjadi alat untuk mendeteksi materi gelap."
    ],
    description: "Lensa gravitasi adalah konsekuensi relativitas umum yang kini menjadi alat penting untuk mengukur massa galaksi dan mendeteksi exoplanet.",
    example: "Cincin Einstein yang teramati di sekitar galaksi jauh menunjukkan lensa gravitasi oleh galaksi masif di depannya."
  },
  {
    name: "Presesi Perihelion Merkurius",
    tag: ["Relativitas Umum", "Mekanika Orbit"],
    proposer: "Albert Einstein (1915) & Urbain Le Verrier (1859)",
    summary: "Pergeseran bertahap titik perihelion orbit Merkurius akibat efek relativistik, yang pertama kali menjelaskan anomali yang tidak dapat dijelaskan Newton.",
    formula: "$$\\Delta\\varphi = \\frac{6\\pi GM}{c^2 a(1 - e^2)}$$",
    points: [
      "Presesi Newton: 5.557 detik busur per abad.",
      "Presesi relativistik: tambahan 43 detik busur per abad.",
      "Menjadi salah satu bukti pertama relativitas umum.",
      "Mengoreksi kelebihan presesi yang tidak dapat dijelaskan."
    ],
    description: "Presesi perihelion Merkurius adalah salah satu ujian pertama dan paling penting bagi relativitas umum Einstein.",
    example: "Anomali presesi Merkurius sebesar 43 detik busur per abad dijelaskan dengan sangat akurat oleh relativitas umum Einstein."
  },
  {
    name: "Dilatasi Waktu Gravitasi",
    tag: ["Relativitas Umum"],
    proposer: "Albert Einstein (1915)",
    summary: "Fenomena di mana waktu berjalan lebih lambat di medan gravitasi yang lebih kuat, seperti di dekat lubang hitam atau permukaan Bumi dibandingkan di luar angkasa.",
    formula: "$$\\frac{t_\\infty}{t_r} = \\frac{1}{\\sqrt{1 - \\frac{r_s}{r}}}$$",
    points: [
      "Waktu berjalan lebih lambat di medan gravitasi kuat.",
      "Menjadi dasar koreksi GPS dan satelit.",
      "Semakin dekat horizon peristiwa, semakin besar efeknya.",
      "Dikonfirmasi oleh eksperimen Pound-Rebka."
    ],
    description: "Dilatasi waktu gravitasi adalah konsekuensi langsung dari relativitas umum — medan gravitasi kuat memperlambat laju waktu.",
    example: "Jam di permukaan Bumi berjalan sekitar 1 miliar detik lebih lambat per tahun dibandingkan jam di orbit satelit GPS."
  }
];
