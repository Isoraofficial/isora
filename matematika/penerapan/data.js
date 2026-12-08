var data = [
  {
    name: "Model SIR (Penyebaran Penyakit)",
    tag: ["Epidemiologi", "Persamaan Diferensial"],
    formula: "$$\\frac{dS}{dt} = -\\beta \\frac{SI}{N}, \\quad \\frac{dI}{dt} = \\beta \\frac{SI}{N} - \\gamma I, \\quad \\frac{dR}{dt} = \\gamma I$$",
    variables: [
      { symbol: "$S$", meaning: "jumlah individu rentan (Susceptible)" },
      { symbol: "$I$", meaning: "jumlah individu terinfeksi (Infectious)" },
      { symbol: "$R$", meaning: "jumlah individu sembuh (Recovered)" },
      { symbol: "$\\beta$", meaning: "laju penularan" },
      { symbol: "$\\gamma$", meaning: "laju kesembuhan" },
      { symbol: "$N$", meaning: "total populasi" }
    ],
    description: "Model matematika kompartemen yang membagi populasi menjadi tiga kelompok untuk memodelkan penyebaran penyakit menular. Model ini digunakan secara global oleh organisasi kesehatan dunia (WHO) dan pemerintah untuk memprediksi puncak pandemi, menentukan kebijakan lockdown, dan merencanakan kapasitas rumah sakit.",
    example: "Pada awal pandemi COVID-19, model SIR digunakan untuk memperkirakan kapan puncak infeksi akan terjadi dan berapa tempat tidur ICU yang dibutuhkan, sehingga kebijakan pembatasan sosial dapat diambil sebelum sistem kesehatan runtuh."
  },
  {
    name: "Transformasi Fourier (Pengolahan Sinyal)",
    tag: ["Analisis", "Teknik Elektro"],
    formula: "$$F(\\omega) = \\int_{-\\infty}^{\\infty} f(t) e^{-i\\omega t} dt$$",
    variables: [
      { symbol: "$F(\\omega)$", meaning: "representasi sinyal dalam domain frekuensi" },
      { symbol: "$f(t)$", meaning: "sinyal dalam domain waktu" },
      { symbol: "$\\omega$", meaning: "frekuensi sudut" },
      { symbol: "$t$", meaning: "waktu" }
    ],
    description: "Transformasi matematika yang memecah sinyal kompleks menjadi gelombang sinus dan kosinus penyusunnya. Ini adalah fondasi dari seluruh teknologi komunikasi modern, mulai dari kompresi audio MP3, pengolahan citra medis (CT scan dan MRI), hingga teknologi 5G dan radar.",
    example: "Saat Anda mengambil gambar dengan kamera ponsel, Transformasi Fourier digunakan untuk memfilter noise (derau) dan menajamkan detail gambar secara instan sebelum gambar disimpan."
  },
  {
    name: "Kriptografi Kunci Publik (RSA)",
    tag: ["Teori Bilangan", "Keamanan Siber"],
    formula: "$$c \\equiv m^e \\pmod{n}, \\quad m \\equiv c^d \\pmod{n}$$",
    variables: [
      { symbol: "$m$", meaning: "pesan asli (plaintext)" },
      { symbol: "$c$", meaning: "pesan terenkripsi (ciphertext)" },
      { symbol: "$e$", meaning: "kunci publik untuk enkripsi" },
      { symbol: "$d$", meaning: "kunci privat untuk dekripsi" },
      { symbol: "$n$", meaning: "modulus (hasil kali dua bilangan prima besar)" }
    ],
    description: "Algoritma kriptografi asimetris yang menjadi tulang punggung keamanan internet. RSA memungkinkan pengiriman data rahasia (seperti kata sandi dan transaksi perbankan) melalui jaringan publik tanpa perlu bertukar kunci rahasia terlebih dahulu, memanfaatkan sifat sulitnya memfaktorkan bilangan prima yang sangat besar.",
    example: "Setiap kali Anda mengunjungi situs web dengan gembok (HTTPS) atau melakukan transfer bank online, algoritma RSA memastikan bahwa data Anda tidak dapat dibaca oleh pihak yang menyadap koneksi."
  },
  {
    name: "Kalman Filter (Navigasi GPS)",
    tag: ["Aljabar Linear", "Teori Kontrol"],
    formula: "$$\\hat{x}_{k} = \\hat{x}_{k}^{-} + K_k (z_k - H \\hat{x}_{k}^{-})$$",
    variables: [
      { symbol: "$\\hat{x}_{k}$", meaning: "estimasi keadaan saat ini" },
      { symbol: "$\\hat{x}_{k}^{-}$", meaning: "prediksi keadaan sebelumnya" },
      { symbol: "$K_k$", meaning: "Kalman gain (bobot koreksi)" },
      { symbol: "$z_k$", meaning: "pengukuran sensor" },
      { symbol: "$H$", meaning: "matriks pengamatan" }
    ],
    description: "Algoritma matematika yang menggabungkan serangkaian pengukuran yang mengandung noise (derau) untuk memperkirakan keadaan sistem yang sebenarnya. Filter ini sangat penting dalam navigasi GPS, kendaraan otonom, dan peluncuran roket karena mampu menggabungkan data dari berbagai sensor untuk mendapatkan posisi yang jauh lebih akurat.",
    example: "Pada ponsel Anda, Kalman Filter menggabungkan data dari GPS, akselerometer, dan giroskop untuk menentukan posisi dan orientasi perangkat secara presisi, bahkan saat sinyal GPS melemah di dalam gedung."
  },
  {
    name: "Aljabar Linear dalam Grafik Komputer",
    tag: ["Aljabar Linear", "Grafik"],
    formula: "$$\\mathbf{v}' = \\mathbf{M} \\mathbf{v}$$",
    variables: [
      { symbol: "$\\mathbf{v}$", meaning: "vektor posisi awal (x, y, z)" },
      { symbol: "$\\mathbf{v}'$", meaning: "vektor posisi setelah transformasi" },
      { symbol: "$\\mathbf{M}$", meaning: "matriks transformasi (rotasi, skala, translasi)" }
    ],
    description: "Setiap adegan 3D dalam film, video game, atau simulasi teknik direpresentasikan sebagai kumpulan titik (vertex) yang dioperasikan menggunakan matriks transformasi. Operasi perkalian matriks memungkinkan rotasi, penskalaan, dan perpindahan objek secara efisien dalam waktu nyata, yang menjadi dasar dari seluruh industri animasi dan desain berbantuan komputer (CAD).",
    example: "Saat karakter dalam video game berputar atau bergerak, ribuan titik yang membentuk karakter tersebut dikalikan dengan matriks rotasi dan translasi setiap detiknya untuk menghasilkan animasi yang mulus."
  },
  {
    name: "Persamaan Black-Scholes (Penentuan Harga Opsi)",
    tag: ["Keuangan", "Persamaan Diferensial Stokastik"],
    formula: "$$\\frac{\\partial V}{\\partial t} + \\frac{1}{2}\\sigma^2 S^2 \\frac{\\partial^2 V}{\\partial S^2} + rS \\frac{\\partial V}{\\partial S} - rV = 0$$",
    variables: [
      { symbol: "$V$", meaning: "harga opsi" },
      { symbol: "$S$", meaning: "harga aset dasar (saham)" },
      { symbol: "$t$", meaning: "waktu" },
      { symbol: "$r$", meaning: "suku bunga bebas risiko" },
      { symbol: "$\\sigma$", meaning: "volatilitas aset" }
    ],
    description: "Model matematika yang digunakan untuk menentukan harga opsi keuangan (financial derivatives). Persamaan ini merevolusi pasar keuangan global dengan memberikan cara yang sistematis untuk menilai risiko dan harga kontrak opsi, yang menjadi instrumen penting dalam lindung nilai (hedging) dan spekulasi di pasar modal.",
    example: "Manajer investasi menggunakan model ini untuk menentukan harga wajar kontrak opsi saham, sehingga mereka dapat melindungi portofolio dari fluktuasi pasar yang ekstrem."
  },
  {
    name: "Persamaan Maxwell (Elektromagnetik)",
    tag: ["Kalkulus", "Fisika"],
    formula: "$$\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}, \\quad \\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}$$",
    variables: [
      { symbol: "$\\mathbf{E}$", meaning: "medan listrik" },
      { symbol: "$\\mathbf{B}$", meaning: "medan magnet" },
      { symbol: "$\\rho$", meaning: "kerapatan muatan" },
      { symbol: "$\\mathbf{J}$", meaning: "kerapatan arus" }
    ],
    description: "Persamaan Maxwell, yang dirumuskan menggunakan kalkulus vektor (divergensi dan curl), adalah fondasi dari seluruh teori elektromagnetisme. Persamaan ini menjelaskan bagaimana medan listrik dan magnet dihasilkan dan berinteraksi, yang menjadi dasar bagi penemuan gelombang radio, radar, dan seluruh teknologi nirkabel modern.",
    example: "Perancangan antena untuk jaringan Wi-Fi dan 5G bergantung pada penyelesaian persamaan Maxwell untuk memprediksi pola radiasi dan efisiensi transmisi sinyal."
  },
  {
    name: "Optimasi Linear (Metode Simpleks)",
    tag: ["Optimasi", "Riset Operasi"],
    formula: "$$\\text{Maksimumkan } \\mathbf{c}^T \\mathbf{x} \\quad \\text{dengan kendala } \\mathbf{A}\\mathbf{x} \\leq \\mathbf{b}, \\; \\mathbf{x} \\geq 0$$",
    variables: [
      { symbol: "$\\mathbf{c}$", meaning: "vektor koefisien fungsi tujuan" },
      { symbol: "$\\mathbf{x}$", meaning: "vektor variabel keputusan" },
      { symbol: "$\\mathbf{A}$", meaning: "matriks koefisien kendala" },
      { symbol: "$\\mathbf{b}$", meaning: "vektor batas kendala" }
    ],
    description: "Teknik optimasi matematika untuk menemukan solusi terbaik (maksimum atau minimum) dari suatu fungsi tujuan linear dengan batasan linear. Metode ini digunakan secara luas dalam logistik, penjadwalan produksi, dan manajemen rantai pasok global untuk meminimalkan biaya sekaligus memaksimalkan keuntungan.",
    example: "Perusahaan pengiriman global menggunakan optimasi linear untuk menentukan rute pengiriman paling efisien bagi ribuan truk, menghemat jutaan liter bahan bakar setiap tahunnya."
  },
  {
    name: "Jaringan Syaraf Tiruan (Deep Learning)",
    tag: ["Aljabar Linear", "Kecerdasan Buatan"],
    formula: "$$\\mathbf{y} = \\sigma(\\mathbf{W}\\mathbf{x} + \\mathbf{b})$$",
    variables: [
      { symbol: "$\\mathbf{y}$", meaning: "vektor keluaran (output)" },
      { symbol: "$\\mathbf{x}$", meaning: "vektor masukan (input)" },
      { symbol: "$\\mathbf{W}$", meaning: "matriks bobot (weights)" },
      { symbol: "$\\mathbf{b}$", meaning: "vektor bias" },
      { symbol: "$\\sigma$", meaning: "fungsi aktivasi non-linear" }
    ],
    description: "Jaringan syaraf tiruan adalah model komputasi yang terinspirasi dari otak manusia, dibangun dari operasi aljabar linear (perkalian matriks) dan fungsi aktivasi non-linear. Teknologi ini mendasari terobosan dalam pengenalan suara, visi komputer, penerjemahan bahasa otomatis, dan sistem rekomendasi yang digunakan oleh miliaran orang setiap hari.",
    example: "Saat Anda menggunakan fitur pengenalan wajah di ponsel, jaringan syaraf tiruan memproses piksel gambar melalui lapisan-lapisan matriks untuk mengidentifikasi wajah Anda dalam hitungan milidetik."
  },
  {
    name: "Teori Permainan (Nash Equilibrium)",
    tag: ["Probabilitas", "Ekonomi"],
    formula: "$$u_i(s_i^*, s_{-i}^*) \\geq u_i(s_i, s_{-i}^*) \\quad \\forall s_i$$",
    variables: [
      { symbol: "$u_i$", meaning: "fungsi utilitas pemain ke-i" },
      { symbol: "$s_i$", meaning: "strategi pemain ke-i" },
      { symbol: "$s_i^*$", meaning: "strategi keseimbangan (Nash Equilibrium)" }
    ],
    description: "Kerangka matematika untuk menganalisis interaksi strategis antara individu-individu rasional. Teori ini digunakan secara luas dalam ekonomi, ilmu politik, dan biologi evolusioner untuk memahami perilaku pasar, lelang, negosiasi internasional, dan bahkan evolusi kerja sama antar spesies.",
    example: "Lelang frekuensi radio untuk jaringan 5G oleh pemerintah menggunakan prinsip teori permainan untuk merancang aturan lelang yang memaksimalkan pendapatan negara sekaligus mencegah monopoli."
  },
  {
    name: "Geometri Fraktal dalam Kompresi Gambar",
    tag: ["Geometri", "Kompresi Data"],
    formula: "$$\\dim_B F = \\lim_{\\epsilon \\to 0} \\frac{\\log N(\\epsilon)}{\\log(1/\\epsilon)}$$",
    variables: [
      { symbol: "$\\dim_B F$", meaning: "dimensi box-counting dari fraktal" },
      { symbol: "$N(\\epsilon)$", meaning: "jumlah kotak berukuran $\\epsilon$ yang menutupi fraktal" }
    ],
    description: "Fraktal adalah bentuk geometris yang memiliki sifat self-similarity (kemiripan diri) pada skala yang berbeda. Prinsip ini digunakan dalam algoritma kompresi gambar fraktal, yang mampu memampatkan gambar dengan rasio kompresi sangat tinggi, serta dalam pemodelan bentuk-bentuk alam seperti garis pantai, awan, dan jaringan pembuluh darah.",
    example: "Algoritma kompresi fraktal digunakan untuk menyimpan citra satelit beresolusi tinggi, memungkinkan transmisi data gambar yang lebih cepat dari luar angkasa ke Bumi."
  },
  {
    name: "Rantai Markov (PageRank Google)",
    tag: ["Probabilitas", "Ilmu Komputer"],
    formula: "$$P(X_{n+1} = j \\mid X_n = i) = p_{ij}$$",
    variables: [
      { symbol: "$X_n$", meaning: "keadaan sistem pada waktu ke-n" },
      { symbol: "$p_{ij}$", meaning: "probabilitas transisi dari keadaan i ke keadaan j" }
    ],
    description: "Proses stokastik yang memodelkan transisi antar keadaan, di mana probabilitas keadaan berikutnya hanya bergantung pada keadaan saat ini. Rantai Markov digunakan dalam prediksi cuaca, antrean, dan yang paling terkenal, algoritma PageRank Google yang menentukan peringkat halaman web berdasarkan probabilitas pengguna berpindah dari satu halaman ke halaman lain.",
    example: "Google menggunakan variasi rantai Markov untuk mengurutkan hasil pencarian, memastikan halaman yang paling relevan dan otoritatif muncul di posisi teratas."
  },
  {
    name: "Fast Fourier Transform (FFT) dalam MRI",
    tag: ["Analisis", "Medis"],
    formula: "$$X_k = \\sum_{n=0}^{N-1} x_n e^{-i 2\\pi k n / N}$$",
    variables: [
      { symbol: "$X_k$", meaning: "koefisien Fourier ke-k" },
      { symbol: "$x_n$", meaning: "sampel sinyal diskrit ke-n" },
      { symbol: "$N$", meaning: "jumlah sampel" }
    ],
    description: "FFT adalah algoritma efisien untuk menghitung Transformasi Fourier Diskrit. Dalam pencitraan MRI, FFT digunakan untuk mengubah data sinyal mentah yang diperoleh dari medan magnet menjadi gambar anatomis tubuh manusia yang detail, memungkinkan diagnosis medis tanpa pembedahan.",
    example: "Mesin MRI di rumah sakit modern menggunakan FFT untuk merekonstruksi gambar otak dari data sinyal yang dikumpulkan dalam waktu singkat, sehingga pasien tidak perlu berada di dalam tabung terlalu lama."
  },
  {
    name: "Kalkulus Integral dalam Perhitungan Volume",
    tag: ["Kalkulus", "Teknik"],
    formula: "$$V = \\int_{a}^{b} A(x) dx$$",
    variables: [
      { symbol: "$V$", meaning: "volume total" },
      { symbol: "$A(x)$", meaning: "luas penampang pada posisi x" },
      { symbol: "$x$", meaning: "posisi sepanjang sumbu benda" }
    ],
    description: "Integral tentu digunakan untuk menghitung volume total dari bentuk yang tidak beraturan, seperti tangki air, kolam, wadah penyimpanan, atau reservoir. Dengan mengetahui fungsi luas penampang pada setiap titik, integral memungkinkan perhitungan volume yang akurat untuk perencanaan kapasitas dan logistik.",
    example: "Insinyur sipil menggunakan integral untuk menghitung volume air yang dapat ditampung bendungan berdasarkan data topografi dasar sungai, membantu menentukan kapasitas dan potensi pembangkit listrik tenaga air."
  },
  {
    name: "Aljabar Boolean dalam Sirkuit Digital",
    tag: ["Logika", "Elektronika"],
    formula: "$$A \\cdot \\bar{A} = 0, \\quad A + \\bar{A} = 1$$",
    variables: [
      { symbol: "$A$", meaning: "variabel Boolean (0 atau 1)" },
      { symbol: "$\\bar{A}$", meaning: "komplemen dari A" }
    ],
    description: "Aljabar Boolean adalah fondasi matematis dari seluruh sirkuit digital modern. Operasi logika AND, OR, dan NOT diterapkan pada transistor untuk membentuk gerbang logika, yang kemudian dirangkai menjadi mikroprosesor, memori, dan seluruh perangkat komputasi yang kita gunakan saat ini.",
    example: "Setiap tombol pada keyboard Anda terhubung ke gerbang logika Boolean yang mengubah tekanan fisik menjadi kode biner yang dapat diproses oleh komputer."
  },
  {
    name: "Persamaan Diferensial Parsial dalam Prediksi Iklim",
    tag: ["Kalkulus", "Meteorologi"],
    formula: "$$\\frac{\\partial u}{\\partial t} + u \\frac{\\partial u}{\\partial x} = -\\frac{1}{\\rho}\\frac{\\partial p}{\\partial x} + \\nu \\frac{\\partial^2 u}{\\partial x^2}$$",
    variables: [
      { symbol: "$u$", meaning: "kecepatan fluida" },
      { symbol: "$p$", meaning: "tekanan" },
      { symbol: "$\\rho$", meaning: "kerapatan" },
      { symbol: "$\\nu$", meaning: "viskositas kinematik" }
    ],
    description: "Persamaan Navier-Stokes dan persamaan diferensial parsial lainnya digunakan untuk memodelkan dinamika atmosfer dan laut. Model iklim global menyelesaikan persamaan-persamaan ini secara numerik pada superkomputer untuk memprediksi perubahan iklim, pola cuaca ekstrem, dan kenaikan permukaan air laut.",
    example: "Lembaga meteorologi dunia menggunakan model ini untuk memprediksi lintasan badai dan memberikan peringatan dini evakuasi kepada jutaan orang."
  },
  {
    name: "Teori Graf dalam Navigasi dan Transportasi",
    tag: ["Teori Graf", "Logistik"],
    formula: "$$\\min \\sum_{(i,j) \\in E} c_{ij} x_{ij}$$",
    variables: [
      { symbol: "$c_{ij}$", meaning: "biaya perjalanan dari simpul i ke j" },
      { symbol: "$x_{ij}$", meaning: "variabel keputusan biner untuk jalur yang dipilih" },
      { symbol: "$E$", meaning: "himpunan sisi (jalur) dalam graf" }
    ],
    description: "Teori graf digunakan untuk memodelkan jaringan transportasi sebagai kumpulan simpul (kota) dan sisi (jalan). Algoritma seperti Dijkstra dan A* menemukan rute terpendek atau tercepat, yang menjadi inti dari aplikasi navigasi seperti Google Maps dan sistem manajemen armada logistik global.",
    example: "Aplikasi navigasi di ponsel Anda menggunakan teori graf untuk menghitung rute tercepat ke tujuan, dengan mempertimbangkan kondisi lalu lintas secara real-time."
  },
  {
    name: "Metode Monte Carlo dalam Simulasi dan Prediksi",
    tag: ["Probabilitas", "Komputasi"],
    formula: "$$\\langle A \\rangle \\approx \\frac{1}{N} \\sum_{i=1}^{N} A(x_i)$$",
    variables: [
      { symbol: "$\\langle A \\rangle$", meaning: "estimasi nilai rata-rata" },
      { symbol: "$N$", meaning: "jumlah sampel acak" },
      { symbol: "$x_i$", meaning: "sampel acak dari distribusi" }
    ],
    description: "Metode Monte Carlo menggunakan sampling acak untuk menyelesaikan masalah matematika yang kompleks, seperti simulasi cuaca, manajemen risiko keuangan, dan pemodelan fisika partikel. Metode ini memungkinkan para ilmuwan untuk memodelkan sistem dengan banyak variabel acak yang tidak mungkin dihitung secara analitik.",
    example: "Bank investasi menggunakan simulasi Monte Carlo untuk menghitung Value at Risk portofolio, memperkirakan potensi kerugian dalam berbagai skenario pasar untuk menentukan cadangan modal yang memadai."
  },
  {
    name: "Aljabar Linear dalam Analisis Komponen Utama (PCA)",
    tag: ["Aljabar Linear", "Statistika"],
    formula: "$$\\mathbf{X} = \\mathbf{U} \\mathbf{\\Sigma} \\mathbf{V}^T$$",
    variables: [
      { symbol: "$\\mathbf{X}$", meaning: "matriks data" },
      { symbol: "$\\mathbf{U}$", meaning: "matriks vektor singular kiri" },
      { symbol: "$\\mathbf{\\Sigma}$", meaning: "matriks diagonal nilai singular" },
      { symbol: "$\\mathbf{V}^T$", meaning: "matriks vektor singular kanan" }
    ],
    description: "PCA adalah teknik aljabar linear yang menggunakan dekomposisi nilai singular (SVD) untuk mereduksi dimensi data yang kompleks menjadi komponen utama yang paling informatif. Teknik ini digunakan secara luas dalam pengenalan wajah, kompresi data, dan analisis data ilmiah untuk mengungkap pola tersembunyi dalam kumpulan data besar.",
    example: "Dalam bioinformatika, PCA digunakan untuk menganalisis data ekspresi gen dari ribuan pasien, mengelompokkan mereka berdasarkan pola penyakit yang serupa untuk pengobatan yang lebih personal."
  },
  {
    name: "Turunan Parsial dalam Optimasi Machine Learning",
    tag: ["Kalkulus", "Kecerdasan Buatan"],
    formula: "$$\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta L(\\theta_t)$$",
    variables: [
      { symbol: "$\\theta$", meaning: "parameter model" },
      { symbol: "$\\eta$", meaning: "laju pembelajaran (learning rate)" },
      { symbol: "$L$", meaning: "fungsi kerugian (loss function)" },
      { symbol: "$\\nabla_\\theta$", meaning: "gradien terhadap parameter" }
    ],
    description: "Gradient descent adalah algoritma optimasi yang menggunakan turunan parsial untuk menemukan nilai minimum dari fungsi kerugian. Algoritma ini adalah mesin di balik pelatihan semua model machine learning dan deep learning modern, memungkinkan komputer untuk 'belajar' dari data dengan menyesuaikan parameter secara iteratif.",
    example: "Saat Anda melatih model untuk mengenali gambar kucing, gradient descent menyesuaikan jutaan parameter jaringan syaraf tiruan sedikit demi sedikit hingga model dapat membedakan kucing dari anjing dengan akurasi tinggi."
  },
  {
    name: "Kriptografi Kurva Eliptik (ECC)",
    tag: ["Teori Bilangan", "Kriptografi"],
    formula: "$$y^2 = x^3 + ax + b \\pmod{p}$$",
    variables: [
      { symbol: "$x, y$", meaning: "koordinat titik pada kurva" },
      { symbol: "$a, b$", meaning: "koefisien kurva" },
      { symbol: "$p$", meaning: "bilangan prima modulus" }
    ],
    description: "Kriptografi kurva eliptik (ECC) adalah metode enkripsi kunci publik yang menggunakan struktur aljabar dari kurva eliptik pada medan hingga. ECC menawarkan tingkat keamanan yang setara dengan RSA tetapi dengan ukuran kunci yang jauh lebih kecil, membuatnya ideal untuk perangkat dengan sumber daya terbatas seperti ponsel dan kartu pintar.",
    example: "Protokol keamanan iMessage Apple dan aplikasi perpesanan terenkripsi lainnya menggunakan ECC untuk memastikan pesan Anda tidak dapat dibaca oleh pihak ketiga."
  },
  {
    name: "Model Logistik dalam Dinamika Populasi",
    tag: ["Kalkulus", "Biologi"],
    formula: "$$\\frac{dP}{dt} = rP \\left(1 - \\frac{P}{K}\\right)$$",
    variables: [
      { symbol: "$P$", meaning: "ukuran populasi" },
      { symbol: "$r$", meaning: "laju pertumbuhan intrinsik" },
      { symbol: "$K$", meaning: "kapasitas daya dukung lingkungan" }
    ],
    description: "Model logistik adalah persamaan diferensial yang menggambarkan pertumbuhan populasi yang dibatasi oleh kapasitas lingkungan. Model ini digunakan dalam ekologi untuk memprediksi dinamika populasi hewan, dalam perikanan untuk menentukan kuota tangkapan berkelanjutan, dan dalam epidemiologi untuk memahami penyebaran penyakit.",
    example: "Pengelola taman nasional menggunakan model ini untuk memperkirakan populasi gajah dan menentukan kebijakan konservasi yang seimbang dengan kapasitas habitat."
  },
  {
    name: "Matriks Transformasi dalam Robotika",
    tag: ["Aljabar Linear", "Robotika"],
    formula: "$$\\mathbf{T} = \\begin{bmatrix} \\mathbf{R} & \\mathbf{t} \\\\ \\mathbf{0} & 1 \\end{bmatrix}$$",
    variables: [
      { symbol: "$\\mathbf{T}$", meaning: "matriks transformasi homogen" },
      { symbol: "$\\mathbf{R}$", meaning: "matriks rotasi 3x3" },
      { symbol: "$\\mathbf{t}$", meaning: "vektor translasi 3D" }
    ],
    description: "Robotika menggunakan matriks transformasi homogen untuk menghitung posisi dan orientasi setiap sendi dan ujung efektor robot. Kinematika langsung dan terbalik, yang merupakan inti dari kontrol robot, diselesaikan menggunakan perkalian matriks untuk memastikan gerakan robot presisi dan aman.",
    example: "Lengan robot di jalur perakitan mobil menggunakan matriks transformasi untuk memindahkan alat las ke titik pengelasan yang tepat dengan akurasi sub-milimeter."
  },
  {
    name: "Distribusi Normal dalam Kontrol Kualitas",
    tag: ["Statistika", "Manufaktur"],
    formula: "$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$",
    variables: [
      { symbol: "$\\mu$", meaning: "rata-rata" },
      { symbol: "$\\sigma$", meaning: "standar deviasi" },
      { symbol: "$x$", meaning: "nilai variabel acak" }
    ],
    description: "Distribusi normal (kurva lonceng) adalah distribusi probabilitas yang paling penting dalam statistik. Dalam kontrol kualitas industri, distribusi ini digunakan untuk memantau variasi produk dan memastikan bahwa proses manufaktur berada dalam batas toleransi yang dapat diterima, meminimalkan cacat produksi.",
    example: "Pabrik semikonduktor menggunakan distribusi normal untuk memantau ketebalan lapisan silikon pada chip komputer, memastikan setiap chip memenuhi standar kinerja yang ketat."
  },
  {
    name: "Logaritma dalam Skala Desibel (Audio)",
    tag: ["Aljabar", "Akustik"],
    formula: "$$L_{dB} = 10 \\log_{10} \\left(\\frac{I}{I_0}\\right)$$",
    variables: [
      { symbol: "$L_{dB}$", meaning: "tingkat intensitas suara dalam desibel" },
      { symbol: "$I$", meaning: "intensitas suara" },
      { symbol: "$I_0$", meaning: "intensitas referensi ambang pendengaran" }
    ],
    description: "Skala desibel adalah skala logaritmik yang digunakan untuk mengukur intensitas suara, sinyal listrik, dan daya. Karena telinga manusia merespons suara secara logaritmik, penggunaan logaritma memungkinkan representasi rentang intensitas yang sangat luas (dari bisikan hingga konser rock) dalam angka yang mudah dikelola.",
    example: "Insinyur audio menggunakan skala desibel untuk mencampur musik di studio, memastikan keseimbangan volume antar instrumen yang nyaman didengar oleh telinga manusia."
  },
  {
    name: "Geometri Diferensial dalam Relativitas Umum",
    tag: ["Geometri", "Fisika"],
    formula: "$$R_{\\mu\\nu} - \\frac{1}{2}R g_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}$$",
    variables: [
      { symbol: "$R_{\\mu\\nu}$", meaning: "tensor Ricci" },
      { symbol: "$R$", meaning: "skalar Ricci" },
      { symbol: "$g_{\\mu\\nu}$", meaning: "metrik ruang-waktu" },
      { symbol: "$T_{\\mu\\nu}$", meaning: "tensor energi-momentum" }
    ],
    description: "Persamaan medan Einstein adalah seperangkat persamaan diferensial parsial yang menghubungkan kelengkungan ruang-waktu dengan distribusi massa dan energi. Geometri diferensial menyediakan bahasa matematika yang diperlukan untuk merumuskan relativitas umum, yang menjadi dasar bagi pemahaman kita tentang lubang hitam, gelombang gravitasi, dan evolusi alam semesta.",
    example: "Deteksi gelombang gravitasi oleh LIGO pada tahun 2015 merupakan konfirmasi langsung dari prediksi persamaan Einstein ini, membuka jendela baru dalam astronomi."
  },
  {
    name: "Analisis Numerik dalam Prakiraan Cuaca",
    tag: ["Analisis Numerik", "Meteorologi"],
    formula: "$$u^{n+1}_i = u^n_i - \\frac{\\Delta t}{2\\Delta x} (u^n_{i+1} - u^n_{i-1})$$",
    variables: [
      { symbol: "$u^n_i$", meaning: "nilai variabel pada titik i dan waktu n" },
      { symbol: "$\\Delta t$", meaning: "langkah waktu" },
      { symbol: "$\\Delta x$", meaning: "jarak antar grid" }
    ],
    description: "Analisis numerik adalah cabang matematika yang mengembangkan algoritma untuk mendapatkan solusi aproksimasi dari masalah matematika yang kompleks. Dalam prakiraan cuaca, metode beda hingga (finite difference) digunakan untuk menyelesaikan persamaan atmosfer secara diskrit pada superkomputer, memungkinkan prediksi cuaca harian yang akurat.",
    example: "Badan meteorologi dunia menjalankan model numerik setiap beberapa jam untuk memprediksi suhu, curah hujan, dan kecepatan angin, yang menjadi dasar peringatan dini bencana alam."
  },
  {
    name: "Kombinatorika dalam Desain Jaringan Komunikasi",
    tag: ["Kombinatorika", "Jaringan"],
    formula: "$$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$$",
    variables: [
      { symbol: "$n$", meaning: "jumlah total elemen" },
      { symbol: "$k$", meaning: "jumlah elemen yang dipilih" }
    ],
    description: "Kombinatorika mempelajari cara menghitung dan mengatur objek diskrit. Dalam desain jaringan komunikasi, kombinatorika digunakan untuk merancang topologi jaringan yang optimal, mengalokasikan frekuensi radio, dan mengembangkan kode koreksi kesalahan yang memastikan data terkirim dengan benar melalui saluran yang bising.",
    example: "Operator telekomunikasi menggunakan kombinatorika untuk mengalokasikan frekuensi yang tersedia ke ribuan menara BTS tanpa saling mengganggu, memastikan kualitas sinyal yang baik bagi pelanggan."
  },
  {
    name: "Persamaan Gelombang dalam Seismologi",
    tag: ["Kalkulus", "Geofisika"],
    formula: "$$\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\nabla^2 u$$",
    variables: [
      { symbol: "$u$", meaning: "perpindahan gelombang" },
      { symbol: "$c$", meaning: "kecepatan gelombang" },
      { symbol: "$\\nabla^2$", meaning: "operator Laplace" }
    ],
    description: "Persamaan gelombang adalah persamaan diferensial parsial yang menggambarkan propagasi gelombang, termasuk gelombang seismik yang dihasilkan oleh gempa bumi. Dengan menganalisis bagaimana gelombang ini merambat melalui lapisan bumi, para ilmuwan dapat menentukan lokasi episentrum gempa dan memetakan struktur internal bumi.",
    example: "Sistem peringatan dini tsunami menggunakan data gelombang seismik untuk mendeteksi gempa bawah laut dan memperkirakan waktu kedatangan tsunami ke pesisir, memberikan waktu evakuasi yang berharga."
  },
  {
    name: "Dekomposisi Nilai Singular (SVD) dalam Kompresi Data",
    tag: ["Aljabar Linear", "Ilmu Komputer"],
    formula: "$$\\mathbf{A} = \\mathbf{U} \\mathbf{\\Sigma} \\mathbf{V}^*$$",
    variables: [
      { symbol: "$\\mathbf{A}$", meaning: "matriks data asli" },
      { symbol: "$\\mathbf{U}$", meaning: "matriks ortogonal kiri" },
      { symbol: "$\\mathbf{\\Sigma}$", meaning: "matriks diagonal nilai singular" },
      { symbol: "$\\mathbf{V}^*$", meaning: "matriks ortogonal kanan konjugat transpos" }
    ],
    description: "Dekomposisi Nilai Singular (SVD) adalah teknik aljabar linear yang memfaktorkan matriks menjadi tiga matriks penyusun. SVD digunakan dalam kompresi data, sistem rekomendasi, dan pengolahan citra untuk mengekstrak fitur utama dan mengurangi dimensi data tanpa kehilangan informasi penting.",
    example: "Netflix menggunakan SVD untuk menganalisis preferensi menonton jutaan pengguna dan merekomendasikan film yang paling mungkin mereka sukai, meningkatkan keterlibatan pengguna."
  },
  {
    name: "Teori Kendali Optimal dalam Aerospace",
    tag: ["Kalkulus Variasi", "Aerospace"],
    formula: "$$J = \\int_{t_0}^{t_f} L(x, u, t) dt$$",
    variables: [
      { symbol: "$J$", meaning: "fungsional biaya yang akan diminimalkan" },
      { symbol: "$x$", meaning: "keadaan sistem (posisi, kecepatan)" },
      { symbol: "$u$", meaning: "sinyal kendali (gaya dorong)" }
    ],
    description: "Teori kendali optimal menggunakan kalkulus variasi untuk menentukan sinyal kendali yang meminimalkan biaya (seperti bahan bakar) sambil mencapai tujuan (seperti orbit target). Prinsip Maximum Pontryagin adalah alat matematika kunci yang digunakan untuk merancang lintasan roket dan pesawat ruang angkasa yang efisien.",
    example: "SpaceX menggunakan algoritma kendali optimal untuk meluncurkan dan mendaratkan kembali roket Falcon 9 secara presisi, menghemat biaya dengan menggunakan kembali roket."
  },
  {
    name: "Persamaan Panas dalam Rekayasa Termal",
    tag: ["Kalkulus", "Teknik"],
    formula: "$$\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u$$",
    variables: [
      { symbol: "$u$", meaning: "suhu pada posisi dan waktu tertentu" },
      { symbol: "$\\alpha$", meaning: "difusivitas termal material" },
      { symbol: "$\\nabla^2$", meaning: "operator Laplace" }
    ],
    description: "Persamaan panas menggambarkan bagaimana suhu menyebar dalam suatu material seiring waktu. Persamaan ini digunakan dalam desain sistem pendingin elektronik, manajemen termal kendaraan listrik, isolasi bangunan, dan perancangan penukar kalor (heat exchanger) untuk memastikan perangkat beroperasi pada suhu optimal.",
    example: "Insinyur desain chip komputer menggunakan persamaan panas untuk merancang sistem pendingin yang mencegah prosesor overheat saat menjalankan beban kerja berat seperti gaming atau rendering video."
  },
  {
    name: "Kalkulus dalam Analisis Biaya Marginal",
    tag: ["Kalkulus", "Ekonomi"],
    formula: "$$MC(q) = \\frac{dC(q)}{dq}$$",
    variables: [
      { symbol: "$MC$", meaning: "biaya marginal" },
      { symbol: "$C(q)$", meaning: "fungsi biaya total" },
      { symbol: "$q$", meaning: "kuantitas produksi" }
    ],
    description: "Turunan dalam kalkulus digunakan untuk menghitung laju perubahan, seperti biaya marginal dan pendapatan marginal dalam ekonomi. Konsep ini memungkinkan perusahaan untuk menentukan tingkat produksi yang memaksimalkan keuntungan, serta membantu pembuat kebijakan dalam menganalisis dampak pajak dan subsidi.",
    example: "Perusahaan manufaktur menggunakan biaya marginal untuk memutuskan apakah akan meningkatkan produksi satu unit lagi; jika pendapatan marginal melebihi biaya marginal, produksi tambahan akan meningkatkan keuntungan."
  },
  {
    name: "Aljabar Linear dalam Sistem Rekomendasi",
    tag: ["Aljabar Linear", "Kecerdasan Buatan"],
    formula: "$$\\hat{r}_{ui} = \\mathbf{p}_u^T \\mathbf{q}_i$$",
    variables: [
      { symbol: "$\\hat{r}_{ui}$", meaning: "prediksi rating pengguna u untuk item i" },
      { symbol: "$\\mathbf{p}_u$", meaning: "vektor laten pengguna" },
      { symbol: "$\\mathbf{q}_i$", meaning: "vektor laten item" }
    ],
    description: "Sistem rekomendasi menggunakan faktorisasi matriks (sebuah teknik aljabar linear) untuk menemukan hubungan tersembunyi antara pengguna dan item. Dengan memfaktorkan matriks rating yang jarang menjadi vektor laten, sistem dapat memprediksi preferensi pengguna dan merekomendasikan produk, film, atau lagu yang relevan.",
    example: "Spotify menggunakan faktorisasi matriks untuk menganalisis jutaan playlist dan lagu, menciptakan rekomendasi mingguan yang dipersonalisasi untuk setiap pengguna."
  },
  {
    name: "Gerak Brown Geometris dalam Keuangan",
    tag: ["Probabilitas", "Keuangan"],
    formula: "$$dS_t = \\mu S_t dt + \\sigma S_t dW_t$$",
    variables: [
      { symbol: "$S_t$", meaning: "harga aset pada waktu t" },
      { symbol: "$\\mu$", meaning: "laju pengembalian yang diharapkan" },
      { symbol: "$\\sigma$", meaning: "volatilitas" },
      { symbol: "$dW_t$", meaning: "proses Wiener (gerak Brown)" }
    ],
    description: "Gerak Brown geometris adalah model matematika yang digunakan untuk memodelkan pergerakan harga saham dan aset keuangan lainnya. Model ini mengasumsikan bahwa perubahan harga memiliki komponen deterministik (drift) dan komponen acak (volatilitas), dan menjadi dasar bagi penentuan harga opsi dan manajemen risiko di pasar keuangan global.",
    example: "Bank investasi menggunakan model ini untuk menghitung Value at Risk (VaR) dari portofolio mereka, memperkirakan kerugian maksimum yang mungkin terjadi dalam kondisi pasar normal."
  },
  {
    name: "Teori Informasi dalam Kompresi Data",
    tag: ["Teori Informasi", "Ilmu Komputer"],
    formula: "$$H(X) = -\\sum_{i} P(x_i) \\log_2 P(x_i)$$",
    variables: [
      { symbol: "$H(X)$", meaning: "entropi informasi" },
      { symbol: "$P(x_i)$", meaning: "probabilitas simbol ke-i" }
    ],
    description: "Entropi Shannon mengukur jumlah rata-rata informasi yang dihasilkan oleh sumber data. Teori informasi ini menjadi dasar bagi semua algoritma kompresi data lossless (seperti ZIP dan PNG) dan lossy (seperti JPEG dan MP3), memungkinkan penyimpanan dan transmisi data yang efisien di seluruh dunia.",
    example: "Format file ZIP yang Anda gunakan untuk mengompres dokumen bekerja dengan mengurangi entropi data, menghilangkan redundansi untuk menghemat ruang penyimpanan."
  },
  {
    name: "Geometri Proyektif dalam Visi Komputer",
    tag: ["Geometri", "Visi Komputer"],
    formula: "$$\\mathbf{x} \\sim \\mathbf{P} \\mathbf{X}$$",
    variables: [
      { symbol: "$\\mathbf{x}$", meaning: "titik pada gambar 2D (koordinat homogen)" },
      { symbol: "$\\mathbf{X}$", meaning: "titik pada ruang 3D (koordinat homogen)" },
      { symbol: "$\\mathbf{P}$", meaning: "matriks proyeksi kamera" }
    ],
    description: "Geometri proyektif mempelajari sifat-sifat geometris yang invarian terhadap transformasi proyektif. Dalam visi komputer, geometri ini digunakan untuk mengkalibrasi kamera, merekonstruksi model 3D dari gambar 2D, dan melacak objek, yang menjadi dasar bagi mobil otonom, robotika, dan augmented reality.",
    example: "Mobil Tesla menggunakan geometri proyektif untuk menggabungkan gambar dari beberapa kamera dan membangun representasi 3D lingkungan sekitarnya, memungkinkan navigasi otonom yang aman."
  },
  {
    name: "Metode Beda Hingga dalam Computational Fluid Dynamics (CFD)",
    tag: ["Analisis Numerik", "Mekanika Fluida"],
    formula: "$$\\frac{\\partial u}{\\partial t} \\approx \\frac{u^{n+1}_i - u^n_i}{\\Delta t}$$",
    variables: [
      { symbol: "$u^n_i$", meaning: "nilai variabel pada grid i dan waktu n" },
      { symbol: "$\\Delta t$", meaning: "langkah waktu" }
    ],
    description: "Metode beda hingga adalah teknik numerik untuk menyelesaikan persamaan diferensial parsial dengan mengganti turunan dengan aproksimasi diskrit. Metode ini digunakan secara luas dalam Computational Fluid Dynamics (CFD) untuk mensimulasikan aliran udara di sekitar pesawat, aliran air di bendungan, dan pendinginan komponen elektronik.",
    example: "Insinyur aerodinamika menggunakan CFD untuk menguji desain sayap pesawat baru di komputer sebelum membuat prototipe fisik, menghemat biaya dan waktu pengembangan."
  },
  {
    name: "Rantai Markov dalam Analisis Kredit",
    tag: ["Probabilitas", "Keuangan"],
    formula: "$$P(X_{n+1}=j \\mid X_n=i) = p_{ij}$$",
    variables: [
      { symbol: "$X_n$", meaning: "status kredit pada periode n" },
      { symbol: "$p_{ij}$", meaning: "probabilitas transisi dari status i ke status j" }
    ],
    description: "Lembaga pemeringkat kredit menggunakan rantai Markov untuk memodelkan transisi status kredit (misalnya dari 'AAA' ke 'AA' atau 'default'). Dengan menganalisis probabilitas transisi ini, bank dapat memperkirakan risiko gagal bayar portofolio pinjaman dan menetapkan cadangan modal yang memadai.",
    example: "Bank sentral menggunakan model rantai Markov untuk stress-testing sistem perbankan, mensimulasikan bagaimana perubahan kondisi ekonomi mempengaruhi kualitas kredit secara agregat."
  },
  {
    name: "Trigonometri dalam Navigasi dan Survei Tanah",
    tag: ["Trigonometri", "Navigasi"],
    formula: "$$d = \\frac{h}{\\tan\\theta}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak horizontal ke objek" },
      { symbol: "$h$", meaning: "ketinggian pengamat" },
      { symbol: "$\\theta$", meaning: "sudut depresi atau elevasi" }
    ],
    description: "Trigonometri digunakan secara luas dalam navigasi laut, penerbangan, dan survei tanah untuk mengukur jarak dan posisi objek yang tidak dapat diukur secara langsung. Dengan mengukur sudut dari dua titik yang diketahui, surveyor dapat menentukan jarak ke titik yang jauh menggunakan aturan sinus dan tangen.",
    example: "Seorang surveyor di atas menara setinggi 50 meter mengukur sudut depresi 30° ke sebuah kapal di laut. Jarak kapal dari dasar menara adalah $d = 50 / \\tan(30^\\circ) = 50\\sqrt{3} \\approx 86{,}6$ meter."
  },
  {
    name: "Linear Quadratic Regulator (LQR) dalam Kontrol",
    tag: ["Aljabar Linear", "Teori Kontrol"],
    formula: "$$J = \\int_0^\\infty (\\mathbf{x}^T \\mathbf{Q} \\mathbf{x} + \\mathbf{u}^T \\mathbf{R} \\mathbf{u}) dt$$",
    variables: [
      { symbol: "$\\mathbf{x}$", meaning: "vektor keadaan" },
      { symbol: "$\\mathbf{u}$", meaning: "vektor kendali" },
      { symbol: "$\\mathbf{Q}, \\mathbf{R}$", meaning: "matriks bobot biaya" }
    ],
    description: "Linear Quadratic Regulator (LQR) adalah metode kontrol optimal yang menggunakan aljabar linear untuk menentukan matriks umpan balik yang meminimalkan fungsi biaya kuadratik. LQR digunakan dalam sistem kontrol penerbangan, robotika, dan stabilisasi satelit untuk mencapai kinerja yang optimal dengan konsumsi energi minimal.",
    example: "Sistem autopilot pesawat komersial menggunakan LQR untuk menjaga pesawat tetap stabil dalam menghadapi turbulensi, memberikan kenyamanan dan keselamatan bagi penumpang."
  },
  {
    name: "Teorema Bayes dalam Diagnosis Medis",
    tag: ["Probabilitas", "Medis"],
    formula: "$$P(A \\mid B) = \\frac{P(B \\mid A) P(A)}{P(B)}$$",
    variables: [
      { symbol: "$P(A \\mid B)$", meaning: "probabilitas penyakit A jika hasil tes B positif" },
      { symbol: "$P(B \\mid A)$", meaning: "sensitivitas tes" },
      { symbol: "$P(A)$", meaning: "prevalensi penyakit" },
      { symbol: "$P(B)$", meaning: "probabilitas hasil tes positif secara keseluruhan" }
    ],
    description: "Teorema Bayes adalah fondasi statistik Bayesian yang memungkinkan pembaruan keyakinan berdasarkan bukti baru. Dalam diagnosis medis, teorema ini digunakan untuk menghitung probabilitas sebenarnya bahwa pasien mengidap penyakit tertentu setelah menerima hasil tes, dengan mempertimbangkan prevalensi penyakit dan akurasi tes.",
    example: "Dokter menggunakan teorema Bayes untuk menafsirkan hasil tes skrining kanker; tes positif pada populasi berisiko rendah mungkin merupakan positif palsu, sehingga keputusan pengobatan harus mempertimbangkan probabilitas pra-tes."
  },
  {
    name: "Persamaan Difusi dalam Ilmu Lingkungan",
    tag: ["Kalkulus", "Lingkungan"],
    formula: "$$\\frac{\\partial C}{\\partial t} = D \\nabla^2 C$$",
    variables: [
      { symbol: "$C$", meaning: "konsentrasi polutan" },
      { symbol: "$D$", meaning: "koefisien difusi" }
    ],
    description: "Persamaan difusi menggambarkan bagaimana konsentrasi suatu zat menyebar dari daerah dengan konsentrasi tinggi ke rendah. Model ini digunakan untuk memprediksi penyebaran polutan di udara dan air, membantu pembuat kebijakan merancang strategi pengendalian pencemaran dan menetapkan standar kualitas lingkungan.",
    example: "Badan lingkungan hidup menggunakan model difusi untuk memprediksi seberapa jauh asap dari kebakaran hutan akan menyebar dan mempengaruhi kualitas udara di kota-kota sekitarnya."
  },
  {
    name: "Teori Graf dalam Analisis Jejaring Sosial",
    tag: ["Teori Graf", "Sosiologi"],
    formula: "$$C_i = \\frac{2 E_i}{k_i (k_i - 1)}$$",
    variables: [
      { symbol: "$C_i$", meaning: "koefisien clustering simpul i" },
      { symbol: "$E_i$", meaning: "jumlah sisi di antara tetangga simpul i" },
      { symbol: "$k_i$", meaning: "derajat simpul i" }
    ],
    description: "Teori graf digunakan untuk memodelkan jejaring sosial sebagai kumpulan simpul (individu) dan sisi (hubungan). Algoritma graf dapat mengidentifikasi komunitas, mengukur pengaruh individu, dan melacak penyebaran informasi atau misinformasi, yang sangat penting dalam pemasaran digital dan analisis opini publik.",
    example: "Platform media sosial menggunakan analisis graf untuk mendeteksi akun bot dan kampanye disinformasi dengan menganalisis pola konektivitas yang tidak wajar."
  },
  {
    name: "Aljabar Linear dalam Pemrosesan Citra Medis",
    tag: ["Aljabar Linear", "Medis"],
    formula: "$$\\mathbf{y} = \\mathbf{A} \\mathbf{x} + \\mathbf{n}$$",
    variables: [
      { symbol: "$\\mathbf{y}$", meaning: "sinyal pengukuran" },
      { symbol: "$\\mathbf{A}$", meaning: "matriks sistem" },
      { symbol: "$\\mathbf{x}$", meaning: "citra yang akan direkonstruksi" },
      { symbol: "$\\mathbf{n}$", meaning: "noise" }
    ],
    description: "Rekonstruksi citra medis, seperti CT scan dan MRI, melibatkan penyelesaian sistem persamaan linear yang besar. Aljabar linear menyediakan metode seperti transformasi Radon dan algoritma rekonstruksi aljabar untuk mengubah data proyeksi menjadi gambar anatomis yang dapat digunakan untuk diagnosis.",
    example: "Mesin CT scan memutar sumber sinar-X dan detektor di sekitar pasien, mengumpulkan ratusan proyeksi yang kemudian diproses dengan algoritma aljabar linear untuk menghasilkan gambar irisan melintang tubuh."
  },
  {
    name: "Kalkulus dalam Optimasi Portofolio Markowitz",
    tag: ["Kalkulus", "Keuangan"],
    formula: "$$\\max_{\\mathbf{w}} \\frac{\\mathbf{w}^T \\boldsymbol{\\mu}}{\\sqrt{\\mathbf{w}^T \\boldsymbol{\\Sigma} \\mathbf{w}}}$$",
    variables: [
      { symbol: "$\\mathbf{w}$", meaning: "vektor bobot portofolio" },
      { symbol: "$\\boldsymbol{\\mu}$", meaning: "vektor pengembalian yang diharapkan" },
      { symbol: "$\\boldsymbol{\\Sigma}$", meaning: "matriks kovariansi" }
    ],
    description: "Model Markowitz menggunakan kalkulus dan aljabar linear untuk menemukan portofolio investasi yang optimal, yaitu portofolio yang memaksimalkan pengembalian untuk tingkat risiko tertentu. Ini adalah fondasi dari teori portofolio modern yang digunakan oleh manajer investasi di seluruh dunia.",
    example: "Dana pensiun menggunakan model ini untuk mengalokasikan aset antara saham, obligasi, dan properti, memastikan bahwa dana tersebut tumbuh cukup untuk membayar pensiunan tanpa mengambil risiko yang berlebihan."
  },
  {
    name: "Persamaan Diferensial dalam Kinetika Kimia",
    tag: ["Kalkulus", "Kimia"],
    formula: "$$\\frac{d[A]}{dt} = -k[A]^n$$",
    variables: [
      { symbol: "$[A]$", meaning: "konsentrasi reaktan A" },
      { symbol: "$k$", meaning: "konstanta laju reaksi" },
      { symbol: "$n$", meaning: "orde reaksi" }
    ],
    description: "Kinetika kimia menggunakan persamaan diferensial untuk menggambarkan laju reaksi, yaitu seberapa cepat reaktan diubah menjadi produk. Model matematika ini penting dalam desain reaktor kimia, industri farmasi, dan studi tentang polusi atmosfer, memungkinkan prediksi waktu dan kondisi optimal untuk reaksi.",
    example: "Industri farmasi menggunakan persamaan kinetika untuk menentukan tanggal kedaluwarsa obat, memastikan bahwa obat tersebut tetap efektif dan aman selama masa penyimpanan."
  },
  {
    name: "Geometri Kurva Katenari dalam Desain Jembatan",
    tag: ["Geometri", "Teknik Sipil"],
    formula: "$$y = a \\cosh\\left(\\frac{x}{a}\\right)$$",
    variables: [
      { symbol: "$y$", meaning: "ketinggian kabel pada posisi horizontal x" },
      { symbol: "$x$", meaning: "jarak horizontal dari titik terendah" },
      { symbol: "$a$", meaning: "parameter yang bergantung pada tegangan dan berat kabel" }
    ],
    description: "Kurva katenari adalah bentuk geometris yang terbentuk oleh kabel atau rantai yang menggantung bebas di bawah pengaruh gravitasi. Bentuk ini menjadi dasar desain kabel utama pada jembatan gantung (suspension bridge) seperti Golden Gate dan Akashi Kaikyo, serta kabel listrik bertegangan tinggi dan atap stadion.",
    example: "Insinyur jembatan menggunakan persamaan katenari untuk menghitung panjang kabel, tegangan, dan tinggi menara pada jembatan gantung, memastikan struktur mampu menahan beban lalu lintas dan angin kencang dengan aman."
  },
  {
    name: "Regresi Linear dalam Analisis Data",
    tag: ["Statistika", "Analisis Data"],
    formula: "$$\\hat{y} = \\beta_0 + \\beta_1 x$$",
    variables: [
      { symbol: "$\\hat{y}$", meaning: "nilai prediksi variabel terikat" },
      { symbol: "$x$", meaning: "variabel bebas" },
      { symbol: "$\\beta_0$", meaning: "intersep (nilai y saat x = 0)" },
      { symbol: "$\\beta_1$", meaning: "kemiringan (perubahan y untuk setiap satuan x)" }
    ],
    description: "Regresi linear adalah teknik statistika untuk memodelkan hubungan antara variabel terikat dan satu atau lebih variabel bebas dengan garis lurus terbaik. Teknik ini adalah fondasi dari analisis data modern, digunakan dalam prediksi penjualan, analisis ekonomi, ilmu sosial, dan penelitian medis untuk mengidentifikasi tren dan membuat perkiraan.",
    example: "Seorang analis bisnis menggunakan regresi linear untuk memprediksi penjualan berdasarkan anggaran iklan, membantu perusahaan mengalokasikan sumber daya pemasaran secara lebih efektif."
  },
  {
    name: "Bilangan Kompleks dalam Sirkuit AC",
    tag: ["Bilangan Kompleks", "Teknik Elektro"],
    formula: "$$Z = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)$$",
    variables: [
      { symbol: "$Z$", meaning: "impedansi total sirkuit" },
      { symbol: "$R$", meaning: "resistansi" },
      { symbol: "$\\omega$", meaning: "frekuensi sudut" },
      { symbol: "$L$", meaning: "induktansi" },
      { symbol: "$C$", meaning: "kapasitansi" },
      { symbol: "$j$", meaning: "satuan imajiner ($j^2 = -1$)" }
    ],
    description: "Bilangan kompleks digunakan untuk menganalisis sirkuit arus bolak-balik (AC) karena memungkinkan representasi impedansi (hambatan total), tegangan, dan arus sebagai fasor yang memiliki magnitudo dan fase. Teknik ini adalah alat fundamental dalam desain sirkuit listrik, motor, transformator, dan sistem tenaga listrik.",
    example: "Insinyur listrik menggunakan bilangan kompleks untuk menghitung impedansi total pada rangkaian RLC, yang menentukan frekuensi resonansi dan efisiensi transfer daya pada sistem audio, radio, dan jaringan listrik."
  }
];