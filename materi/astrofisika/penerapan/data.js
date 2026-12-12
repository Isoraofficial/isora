var data = [
  {
    name: "GPS (Global Positioning System)",
    tag: ["Navigasi", "Relativitas"],
    formula: "$$\\Delta t' = \\frac{\\Delta t}{\\sqrt{1 - \\frac{v^2}{c^2}}}, \\quad \\Delta t_g = \\Delta t\\left(1 - \\frac{GM}{rc^2}\\right)$$",
    variables: [
      { symbol: "$\\Delta t'$", meaning: "waktu yang teramati di Bumi (s)" },
      { symbol: "$\\Delta t$", meaning: "waktu proper di satelit (s)" },
      { symbol: "$v$", meaning: "kecepatan satelit (~3,9 km/s)" },
      { symbol: "$c$", meaning: "kecepatan cahaya, $2{,}998 \\times 10^8$ m/s" },
      { symbol: "$G$", meaning: "konstanta gravitasi, $6{,}674 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$" },
      { symbol: "$M$", meaning: "massa Bumi, $5{,}972 \\times 10^{24}$ kg" },
      { symbol: "$r$", meaning: "jarak satelit ke pusat Bumi (m)" }
    ],
    description: "GPS bergantung pada koreksi relativistik: jam atom di satelit berjalan lebih cepat sekitar $38\\ \\mu\\text{s}$/hari dibandingkan jam di Bumi karena kombinasi dilasi waktu (relativitas khusus) dan dilatasi gravitasi (relativitas umum). Tanpa koreksi ini, posisi GPS akan meleset hingga $10$ km setiap hari.",
    example: "Ponsel Anda menentukan posisi dengan akurasi beberapa meter karena chip GPS melakukan koreksi relativistik terhadap sinyal waktu dari 24 satelit yang mengorbit Bumi."
  },
  {
    name: "Sinkronisasi Jam Atom Global",
    tag: ["Waktu", "Metrologi"],
    formula: "$$\\Delta f = \\frac{\\Delta E}{h}$$",
    variables: [
      { symbol: "$\\Delta f$", meaning: "frekuensi transisi atom (Hz)" },
      { symbol: "$\\Delta E$", meaning: "selisih energi antara dua tingkat (J)" },
      { symbol: "$h$", meaning: "konstanta Planck, $6{,}626 \\times 10^{-34}$ J·s" }
    ],
    description: "Jam atom sesium-133 mendefinisikan satu detik sebagai $9.192.631.770$ siklus transisi antara dua tingkat hiperhalus. Standar waktu global (UTC) disinkronkan melalui satelit dan jaringan serat optik berdasarkan prinsip ini.",
    example: "Server komputer di seluruh dunia menyinkronkan waktu ke UTC melalui protokol NTP untuk menjaga transaksi keuangan dan jaringan telekomunikasi tetap konsisten."
  },
  {
    name: "Kalender Hijriah dan Masehi",
    tag: ["Waktu", "Astronomi Budaya"],
    description: "Kalender Masehi didasarkan pada periode revolusi Bumi mengelilingi Matahari (~365,25 hari), sedangkan kalender Hijriah didasarkan pada siklus fase Bulan (~29,5 hari per bulan). Keduanya menggunakan pengamatan astronomi untuk penyesuaian.",
    example: "Penentuan awal Ramadan dan Idulfitri bergantung pada pengamatan hilal (bulan sabit muda) yang menggunakan perhitungan posisi Bulan dan Matahari."
  },
  {
    name: "Navigasi Pelayaran dengan Bintang",
    tag: ["Navigasi", "Astronomi Klasik"],
    description: "Sebelum GPS, pelaut menentukan posisi dengan mengukur sudut bintang terhadap horizon (sextant) dan menggunakan tabel astronomi untuk menentukan garis lintang dan bujur. Bintang Utara (Polaris) menunjukkan arah utara di belahan Bumi utara.",
    example: "Pelaut tradisional Polinesia menggunakan pola bintang dan rasi untuk navigasi ribuan kilometer melintasi Samudra Pasifik tanpa instrumen modern."
  },
  {
    name: "Navigasi Penerbangan (Inertial + Bintang)",
    tag: ["Navigasi", "Dirgantara"],
    description: "Pesawat modern menggunakan navigasi inersia (giroskop dan akselerometer) yang dikalibrasi dengan pengamatan bintang dan GPS untuk penerbangan jarak jauh. Sistem ini penting ketika GPS tidak tersedia atau terganggu.",
    example: "Pesawat komersial memiliki sistem backup navigasi berbasis bintang dan inersia untuk berjaga-jaga jika GPS mengalami gangguan atau jamming."
  },
  {
    name: "Orbit Satelit Komunikasi",
    tag: ["Komunikasi", "Mekanika Orbit"],
    formula: "$$v_{orbit} = \\sqrt{\\frac{GM}{r}}, \\quad T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$$",
    variables: [
      { symbol: "$v_{orbit}$", meaning: "kecepatan orbit satelit (m/s)" },
      { symbol: "$T$", meaning: "periode orbit (s)" },
      { symbol: "$G$", meaning: "konstanta gravitasi, $6{,}674 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$" },
      { symbol: "$M$", meaning: "massa Bumi, $5{,}972 \\times 10^{24}$ kg" },
      { symbol: "$r$", meaning: "jarak satelit dari pusat Bumi (m)" }
    ],
    description: "Satelit komunikasi geostasioner ditempatkan pada orbit dengan periode sama dengan rotasi Bumi ($24$ jam), yaitu pada ketinggian sekitar $35.786$ km, sehingga satelit tampak diam di atas satu titik di Bumi.",
    example: "Satelit Palapa dan Telkom di Indonesia berada di orbit geostasioner untuk menyediakan layanan TV dan telekomunikasi ke seluruh nusantara."
  },
  {
    name: "Internet Satelit (Starlink, OneWeb)",
    tag: ["Komunikasi", "Internet"],
    description: "Konstelasi ribuan satelit kecil di orbit rendah Bumi (LEO, sekitar $500$–$1.200$ km) menyediakan koneksi internet broadband ke daerah terpencil. Orbit rendah meminimalkan latensi hingga $20$–$40$ ms.",
    example: "Di Indonesia, layanan internet satelit seperti Starlink menyediakan koneksi ke pulau-pulau terpencil tanpa infrastruktur kabel bawah laut."
  },
  {
    name: "Penyiaran TV Satelit",
    tag: ["Komunikasi", "Media"],
    description: "Siaran TV satelit menggunakan frekuensi radio Ku-band atau C-band untuk mentransmisikan sinyal digital dari stasiun bumi ke satelit, lalu dipancarkan kembali ke penerima di seluruh wilayah cakupan.",
    example: "Penyedia TV berlangganan seperti Transvision dan MNC Vision menyiarkan ratusan channel ke rumah pelanggan melalui satelit geostasioner."
  },
  {
    name: "Prakiraan Cuaca Berbasis Satelit",
    tag: ["Meteorologi", "Satelit"],
    description: "Satelit meteorologi memantau awan, suhu permukaan laut, uap air, dan pola angin untuk meningkatkan akurasi prakiraan cuaca jangka pendek dan menengah. Data ini menjadi input untuk model numerik cuaca.",
    example: "BMKG menggunakan data satelit Himawari-8/-9 (Jepang) dan Citra (Indonesia) untuk memantau badai tropis dan memprediksi cuaca harian."
  },
  {
    name: "Pemantauan Perubahan Iklim",
    tag: ["Lingkungan", "Satelit"],
    description: "Satelit mengukur konsentrasi gas rumah kaca, luas es kutub, tinggi permukaan laut, dan tutupan hutan untuk memantau perubahan iklim global secara konsisten dalam jangka panjang.",
    example: "Data satelit NASA dan ESA menunjukkan penurunan luas es laut Arktik sekitar 13% per dekade sejak 1979."
  },
  {
    name: "Deteksi Kebakaran Hutan",
    tag: ["Lingkungan", "Mitigasi"],
    description: "Satelit dengan sensor inframerah mendeteksi titik panas (hotspot) di permukaan Bumi, memungkinkan deteksi kebakaran hutan dalam hitungan jam dan respons cepat dari pemadam kebakaran.",
    example: "BRIN dan LAPAN menggunakan data satelit Terra/Aqua (MODIS) dan Sentinel untuk memantau hotspot karhutla di Kalimantan dan Sumatra."
  },
  {
    name: "Pertanian Presisi Berbasis Satelit",
    tag: ["Pertanian", "Satelit"],
    description: "Citra satelit multispektral memantau kesehatan tanaman melalui indeks vegetasi (NDVI), membantu petani mengoptimalkan irigasi, pemupukan, dan pemanenan pada lahan yang luas.",
    example: "Perkebunan kelapa sawit besar menggunakan citra satelit untuk mendeteksi dini serangan hama dan kekurangan nutrisi sebelum gejala terlihat di lapangan."
  },
  {
    name: "Perikanan Modern (Deteksi Kawanan Ikan)",
    tag: ["Perikanan", "Satelit"],
    description: "Data satelit suhu permukaan laut dan klorofil digunakan untuk memprediksi lokasi kawanan ikan. Nelayan modern memanfaatkan informasi ini untuk meningkatkan efisiensi tangkapan tanpa penjelajahan berlebihan.",
    example: "Kapal ikan Jepang dan Norwegia menggunakan peta prediksi kawanan ikan berbasis satelit untuk menghemat bahan bakar hingga 30%."
  },
  {
    name: "Peringatan Dini Tsunami",
    tag: ["Mitigasi Bencana", "Kelautan"],
    description: "Sistem peringatan tsunami menggabungkan data seismik (gempa bawah laut), buoy tekanan laut, dan satelit untuk mendeteksi tsunami dan mengirim peringatan dalam hitungan menit setelah gempa.",
    example: "Setelah gempa Aceh 2004, Indonesia membangun sistem InaTEWS yang mengintegrasikan data dari ratusan sensor seismik, buoy, dan GPS untuk peringatan tsunami."
  },
  {
    name: "Peringatan Dini Asteroid Berbahaya (NEO)",
    tag: ["Mitigasi", "Planetologi"],
    description: "Program pengamatan Near-Earth Objects (NEO) mendeteksi dan memetakan orbit asteroid yang berpotensi menabrak Bumi. Data ini memungkinkan penilaian risiko dan perencanaan misi defleksi jika diperlukan.",
    example: "Misi DART NASA (2022) berhasil menabrak asteroid Dimorphos untuk menguji teknologi defleksi asteroid menggunakan tumbukan kinetik."
  },
  {
    name: "Pemantauan Aktivitas Gunung Berapi",
    tag: ["Vulkanologi", "Satelit"],
    description: "Satelit mendeteksi anomali panas, deformasi permukaan (melalui radar interferometri), dan emisi gas SO₂ untuk memantau aktivitas gunung berapi dan memprediksi letusan.",
    example: "Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG) memanfaatkan data satelit Sentinel-1 untuk memantau deformasi gunung Merapi dan Sinabung."
  },
  {
    name: "Prediksi Gerhana Matahari dan Bulan",
    tag: ["Astronomi Observasional", "Mekanika Langit"],
    formula: "$$\\sin\\beta = \\sin i \\cdot \\sin(\\lambda - \\Omega)$$",
    variables: [
      { symbol: "$\\beta$", meaning: "lintang ekliptika Bulan" },
      { symbol: "$i$", meaning: "inklinasi orbit Bulan terhadap ekliptika, $5{,}145^\\circ$" },
      { symbol: "$\\lambda$", meaning: "bujur ekliptika Bulan" },
      { symbol: "$\\Omega$", meaning: "bujur simpul naik orbit Bulan" }
    ],
    description: "Gerhana terjadi ketika Matahari, Bumi, dan Bulan berada dalam satu garis lurus. Karena orbit Bulan miring $5{,}1^\\circ$ terhadap ekliptika, gerhana hanya terjadi pada periode 'musim gerhana' yang dapat diprediksi bertahun-tahun sebelumnya.",
    example: "Gerhana Matahari total di Indonesia pada 9 Maret 2016 telah diprediksi dengan akurasi detik dan jalur totalitasnya sejak bertahun-tahun sebelumnya."
  },
  {
    name: "Pengukuran Pasang Surut Air Laut",
    tag: ["Kelautan", "Gravitasi"],
    formula: "$$F_{pasut} = G\\frac{M_{bulan} \\cdot m}{r_{bulan}^2} - G\\frac{M_{matahari} \\cdot m}{r_{matahari}^2}$$",
    variables: [
      { symbol: "$F_{pasut}$", meaning: "gaya pasang surut neto (N)" },
      { symbol: "$M_{bulan}$", meaning: "massa Bulan, $7{,}342 \\times 10^{22}$ kg" },
      { symbol: "$M_{matahari}$", meaning: "massa Matahari, $1{,}989 \\times 10^{30}$ kg" },
      { symbol: "$r_{bulan}$", meaning: "jarak Bumi–Bulan (~384.400 km)" },
      { symbol: "$r_{matahari}$", meaning: "jarak Bumi–Matahari (~149,6 juta km)" }
    ],
    description: "Pasang surut air laut disebabkan oleh perbedaan gaya gravitasi Bulan dan Matahari pada sisi Bumi yang berbeda. Pasang maksimum terjadi saat Bulan dan Matahari sejajar (spring tide), pasang minimum saat tegak lurus (neap tide).",
    example: "Pelabuhan Tanjung Priok menggunakan tabel pasang surut yang dihitung dari posisi Bulan dan Matahari untuk mengatur jadwal sandar kapal besar."
  },
  {
    name: "Navigasi Drone dengan GPS",
    tag: ["Navigasi", "Robotika"],
    description: "Drone modern menggunakan GPS, IMU (Inertial Measurement Unit), dan sensor penglihatan untuk navigasi otonom. GPS menyediakan posisi absolut, sedangkan IMU mempertahankan stabilitas dan orientasi.",
    example: "Drone pengiriman paket dan drone pertanian menggunakan GPS dengan akurasi sentimeter (RTK-GPS) untuk mengikuti jalur yang presisi di atas lahan."
  },
  {
    name: "Kendaraan Otonom (Self-Driving Car)",
    tag: ["Transportasi", "Sensor"],
    description: "Mobil otonom menggunakan kombinasi kamera, LiDAR, radar, dan GPS untuk memahami lingkungan sekitar. Prinsip-prinsip fisika (kinematika, optik, gelombang elektromagnetik) mendasari semua sensor ini.",
    example: "Tesla, Waymo, dan produsen mobil listrik modern menggunakan sensor berlapis untuk navigasi otonom level 4–5 di kota-kota tertentu."
  },
  {
    name: "MRI (Magnetic Resonance Imaging)",
    tag: ["Medis", "Magnet"],
    formula: "$$\\omega_0 = \\gamma \\cdot B_0$$",
    variables: [
      { symbol: "$\\omega_0$", meaning: "frekuensi resonansi Larmor (rad/s)" },
      { symbol: "$\\gamma$", meaning: "rasio gyromagnetik inti hidrogen, $2{,}675 \\times 10^8\\ \\text{rad/(s}\\cdot\\text{T)}$" },
      { symbol: "$B_0$", meaning: "kuat medan magnet eksternal (T)" }
    ],
    description: "MRI menggunakan medan magnet superkonduktor (1,5–7 T) untuk menyelaraskan spin inti hidrogen dalam tubuh. Gelombang radio pada frekuensi Larmor memicu resonansi, dan sinyal yang kembali diolah menjadi gambar organ dalam tanpa radiasi pengion.",
    example: "Pemeriksaan MRI otak di rumah sakit umumnya menggunakan medan 1,5 T dengan frekuensi Larmor hidrogen sekitar 64 MHz."
  },
  {
    name: "PET Scan (Positron Emission Tomography)",
    tag: ["Medis", "Fisika Nuklir"],
    formula: "$$e^+ + e^- \\rightarrow 2\\gamma, \\quad E_\\gamma = m_e c^2 \\approx 511\\ \\text{keV}$$",
    variables: [
      { symbol: "$e^+$", meaning: "positron (antielektron)" },
      { symbol: "$e^-$", meaning: "elektron" },
      { symbol: "$E_\\gamma$", meaning: "energi foton sinar gamma yang dihasilkan" },
      { symbol: "$m_e$", meaning: "massa elektron, $9{,}109 \\times 10^{-31}$ kg" },
      { symbol: "$c$", meaning: "kecepatan cahaya, $2{,}998 \\times 10^8$ m/s" }
    ],
    description: "PET scan menggunakan radioisotop pemancar positron (misalnya F-18 dalam FDG) yang terakumulasi di jaringan aktif. Ketika positron bertemu elektron, terjadi anihilasi yang menghasilkan dua foton sinar gamma 511 keV berlawanan arah, dideteksi untuk membentuk gambar metabolisme tubuh.",
    example: "PET scan digunakan untuk mendeteksi penyebaran kanker dan memantau aktivitas otak pada penyakit Alzheimer."
  },
  {
    name: "Radioterapi Kanker dengan Sinar-X dan Proton",
    tag: ["Medis", "Fisika Radiasi"],
    description: "Radioterapi menghancurkan sel kanker dengan radiasi pengion (sinar-X, sinar gamma, atau proton). Dosis radiasi diukur dalam gray (Gy), dan perencanaan menggunakan prinsip-prinsip fisika medis termasuk interaksi radiasi dengan materi.",
    example: "Terapi proton (proton therapy) memungkinkan pengiriman dosis tinggi ke tumor tanpa merusak jaringan sehat di sekitarnya karena proton melepaskan energinya pada kedalaman tertentu (Bragg peak)."
  },
  {
    name: "Radiografi Industri (Non-Destructive Testing)",
    tag: ["Industri", "Radiasi"],
    description: "Sinar-X dan sinar gamma digunakan untuk memeriksa cacat internal pada struktur logam, pipa las, dan komponen mesin tanpa merusaknya. Prinsipnya sama dengan radiografi medis, tetapi dengan energi yang lebih tinggi.",
    example: "Perusahaan minyak dan gas menggunakan radiografi industri untuk memeriksa kualitas sambungan las pada pipa tekanan tinggi sebelum dipasang."
  },
  {
    name: "Deteksi Bahan Nuklir (Non-Proliferasi)",
    tag: ["Keamanan", "Fisika Nuklir"],
    description: "Detektor radiasi (Geiger-Müller, sintilasi, semikonduktor) dan spektroskopi gamma digunakan untuk mendeteksi dan mengidentifikasi bahan radioaktif di perbatasan dan instalasi nuklir sesuai regulasi IAEA.",
    example: "Bandara dan pelabuhan internasional dilengkapi portal deteksi radiasi untuk mencegah penyelundupan bahan nuklir atau radioaktif."
  },
  {
    name: "Spektroskopi Forensik",
    tag: ["Forensik", "Spektroskopi"],
    formula: "$$\\lambda_{max} \\cdot T = b \\approx 2{,}898 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}$$",
    variables: [
      { symbol: "$\\lambda_{max}$", meaning: "panjang gelombang puncak emisi (m)" },
      { symbol: "$T$", meaning: "suhu absolut (K)" },
      { symbol: "$b$", meaning: "konstanta Wien" }
    ],
    description: "Spektroskopi (serapan atom, emisi, Raman, FTIR) digunakan dalam forensik untuk mengidentifikasi bahan seperti obat, residu peluru, dan cat. Prinsip-prinsip yang sama dengan spektroskopi astrofisika diterapkan pada skala laboratorium.",
    example: "Laboratorium forensik menggunakan spektroskopi untuk mengidentifikasi jenis logam pada residu senjata api dalam kasus kriminal."
  },
  {
    name: "Eksplorasi Minyak dan Gas Bumi",
    tag: ["Energi", "Geofisika"],
    description: "Metode seismik refleksi (menggunakan prinsip gelombang mekanik yang sama dengan seismologi astrofisika) digunakan untuk memetakan struktur bawah permukaan dan mendeteksi cadangan minyak dan gas.",
    example: "Perusahaan seperti Pertamina menggunakan survei seismik 3D untuk memetakan reservoir minyak di bawah dasar laut dan daratan."
  },
  {
    name: "Sonar dan Deteksi Kapal Selam",
    tag: ["Kelautan", "Akustik"],
    formula: "$$d = \\frac{v \\cdot t}{2}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak ke objek (m)" },
      { symbol: "$v$", meaning: "cepat rambat bunyi di air, ~1.500 m/s" },
      { symbol: "$t$", meaning: "waktu tempuh pulang-pergi bunyi (s)" }
    ],
    description: "Sonar aktif dan pasif menggunakan prinsip perambatan bunyi di bawah air untuk mendeteksi kapal selam, kawanan ikan, dan topografi dasar laut. Prinsip ini mirip dengan metode astronomi yang menggunakan gelombang untuk memetakan objek jauh.",
    example: "Kapal perang modern menggunakan sonar aktif untuk mendeteksi keberadaan kapal selam dalam operasi pertahanan maritim."
  },
  {
    name: "Metalurgi dari Meteorit",
    tag: ["Material", "Planetologi"],
    description: "Studi tentang meteorit membantu memahami proses pembentukan logam di tata surya awal. Beberapa meteorit besi mengandung paduan logam yang tidak umum di Bumi, menginspirasi riset material baru.",
    example: "Pisau dan artefak besi kuno dari Mesir kuno menggunakan meteorit sebagai sumber besi sebelum teknologi peleburan bijih besi dikembangkan."
  },
  {
    name: "Material Tahan Panas untuk Roket",
    tag: ["Dirgantara", "Material"],
    description: "Pengembangan material tahan panas untuk nosel roket dan pelindung panas wahana antariksa didasarkan pada prinsip perpindahan panas dan ablasi yang dikembangkan dalam astrofisika dan ilmu antariksa.",
    example: "Ubin pelindung panas Space Shuttle menggunakan silika keramik yang dikembangkan dari riset material untuk menghadapi suhu ribuan derajat saat masuk kembali ke atmosfer."
  },
  {
    name: "Panel Surya (Sel Fotovoltaik)",
    tag: ["Energi Terbarukan", "Fisika Kuantum"],
    formula: "$$E = h \\cdot f$$",
    variables: [
      { symbol: "$E$", meaning: "energi foton (J)" },
      { symbol: "$h$", meaning: "konstanta Planck, $6{,}626 \\times 10^{-34}$ J·s" },
      { symbol: "$f$", meaning: "frekuensi foton (Hz)" }
    ],
    description: "Panel surya mengubah energi foton dari Matahari menjadi energi listrik melalui efek fotolistrik. Prinsip yang sama dengan deteksi cahaya di teleskop astronomi.",
    example: "Pembangkit Listrik Tenaga Surya (PLTS) di Indonesia dan seluruh dunia menggunakan sel silikon untuk menghasilkan listrik dari radiasi Matahari."
  },
  {
    name: "Energi Fusi Nuklir (Matahari Buatan)",
    tag: ["Energi", "Fusi"],
    formula: "$$E = \\Delta m \\cdot c^2$$",
    variables: [
      { symbol: "$E$", meaning: "energi yang dihasilkan (J)" },
      { symbol: "$\\Delta m$", meaning: "defek massa (kg)" },
      { symbol: "$c$", meaning: "kecepatan cahaya, $2{,}998 \\times 10^8$ m/s" }
    ],
    description: "Reaktor fusi nuklir meniru proses yang terjadi di inti Matahari: menggabungkan inti hidrogen menjadi helium dengan melepaskan energi besar. Proyek ITER dan DEMO bertujuan mewujudkan energi bersih yang tak terbatas.",
    example: "Proyek ITER di Prancis sedang mengembangkan reaktor fusi dengan plasma 150 juta °C — sepuluh kali lebih panas dari inti Matahari."
  },
  {
    name: "Komputasi Kuantum (dari Fisika Kuantum)",
    tag: ["Komputasi", "Fisika Kuantum"],
    description: "Komputer kuantum memanfaatkan prinsip superposisi dan keterikatan kuantum yang pertama kali dipelajari dalam konteks spektroskopi atom dan molekul — salah satu fondasi astrofisika modern.",
    example: "IBM, Google, dan IonQ sedang mengembangkan komputer kuantum yang dapat memecahkan masalah yang tidak dapat diselesaikan superkomputer klasik."
  },
  {
    name: "Sinkronisasi Jaringan Keuangan Global",
    tag: ["Keuangan", "Waktu Presisi"],
    description: "Transaksi keuangan global (seperti SWIFT, bursa saham) membutuhkan sinkronisasi waktu hingga mikrodetik, yang bergantung pada jam atom GPS dan jam atom laboratorium untuk kesesuaian urutan transaksi.",
    example: "Bursa saham New York (NYSE) dan London Stock Exchange menggunakan timestamp presisi berbasis GPS untuk mencatat urutan transaksi dengan adil."
  },
  {
    name: "Kriptografi Kuantum (QKD)",
    tag: ["Keamanan", "Fisika Kuantum"],
    description: "Distribusi kunci kuantum (QKD) menggunakan prinsip mekanika kuantum (khususnya ketidakpastian dan no-cloning) untuk mendistribusikan kunci enkripsi yang aman secara teoretis, tidak dapat disadap tanpa terdeteksi.",
    example: "Cina membangun jaringan QKD sepanjang 2.000 km antara Beijing dan Shanghai, serta satelit Micius untuk distribusi kunci kuantum antar-benua."
  },
  {
    name: "Resolusi Sudut Teleskop",
    tag: ["Observasi", "Optik"],
    formula: "$$\\theta = 1{,}22 \\cdot \\frac{\\lambda}{D}$$",
    variables: [
      { symbol: "$\\theta$", meaning: "resolusi sudut (rad)" },
      { symbol: "$\\lambda$", meaning: "panjang gelombang cahaya (m)" },
      { symbol: "$D$", meaning: "diameter bukaan teleskop (m)" }
    ],
    description: "Resolusi teleskop dibatasi oleh difraksi (kriteria Rayleigh). Teleskop yang lebih besar memberikan resolusi lebih tinggi, baik untuk astronomi maupun pengamatan Bumi dari satelit.",
    example: "Teleskop James Webb (JWST, $6{,}5$ m) dapat membedakan objek yang dipisahkan hingga 0,03 detik busur, cukup untuk mendeteksi atmosfer exoplanet."
  },
  {
    name: "Pemetaan Digital (GIS dan Citra Satelit)",
    tag: ["Pemetaan", "Geoinformatika"],
    description: "Peta digital modern menggunakan citra satelit beresolusi tinggi dan data GPS untuk membuat peta yang dapat diperbarui secara real-time, mendukung navigasi, perencanaan kota, dan respons bencana.",
    example: "Google Maps, OpenStreetMap, dan peta digital Indonesia (Ina-Geoportal) menggunakan citra satelit dan data GPS untuk pemetaan presisi."
  },
  {
    name: "Pemantauan Gas Rumah Kaca dari Satelit",
    tag: ["Lingkungan", "Spektroskopi"],
    description: "Satelit seperti OCO-2 (NASA) dan Sentinel-5P (ESA) mengukur konsentrasi CO₂, metana, dan nitrogen dioksida di atmosfer dengan spektroskopi inframerah resolusi tinggi, memetakan sumber emisi secara global.",
    example: "Data satelit OCO-2 mengungkap hotspot emisi CO₂ dari pembangkit listrik dan kebakaran hutan di seluruh dunia."
  },
  {
    name: "Pengukuran Medan Magnet Bumi (Geomagnetisme)",
    tag: ["Geofisika", "Magnet"],
    description: "Medan magnet Bumi diukur dengan magnetometer berbasis satelit (Swarm) untuk memahami interior Bumi, navigasi, dan prediksi badai geomagnetik. Prinsip yang sama dengan pengukuran medan magnet bintang.",
    example: "Misi Swarm ESA memetakan medan magnet Bumi dengan presisi tinggi untuk memantau pergerakan inti Bumi dan prediksi pembalikan kutub magnet."
  },
  {
    name: "VLBI (Very Long Baseline Interferometry)",
    tag: ["Observasi", "Interferometri"],
    formula: "$$\\theta_{res} \\approx \\frac{\\lambda}{B}$$",
    variables: [
      { symbol: "$\\theta_{res}$", meaning: "resolusi sudut (rad)" },
      { symbol: "$\\lambda$", meaning: "panjang gelombang observasi (m)" },
      { symbol: "$B$", meaning: "panjang baseline antar-teleskop (m)" }
    ],
    description: "VLBI menggabungkan sinyal dari teleskop yang tersebar di berbagai benua untuk mencapai resolusi sudut setara teleskop seukuran Bumi. Teknik ini digunakan untuk pencitraan lubang hitam (EHT) dan geodesi presisi.",
    example: "Event Horizon Telescope menggunakan VLBI untuk mencitrakan lubang hitam di M87, dengan baseline efektif sebesar diameter Bumi."
  },
  {
    name: "Deteksi Exoplanet dengan Metode Transit",
    tag: ["Exoplanet", "Fotometri"],
    formula: "$$\\frac{\\Delta F}{F} = \\left(\\frac{R_p}{R_s}\\right)^2$$",
    variables: [
      { symbol: "$\\Delta F/F$", meaning: "kedalaman transit (penurunan fluks relatif)" },
      { symbol: "$R_p$", meaning: "jari-jari planet (m)" },
      { symbol: "$R_s$", meaning: "jari-jari bintang (m)" }
    ],
    description: "Ketika sebuah planet melintas di depan bintangnya, cahaya bintang meredup sedikit. Penurunan fluks sebanding dengan kuadrat rasio jari-jari planet dan bintang. Metode ini digunakan misi Kepler dan TESS.",
    example: "Misi TESS NASA telah menemukan lebih dari 300 exoplanet terkonfirmasi, termasuk planet berbatu di zona layak huni."
  },
  {
    name: "Deteksi Exoplanet dengan Kecepatan Radial",
    tag: ["Exoplanet", "Spektroskopi"],
    formula: "$$\\Delta\\lambda/\\lambda \\approx v/c$$",
    variables: [
      { symbol: "$\\Delta\\lambda/\\lambda$", meaning: "pergeseran relatif panjang gelombang" },
      { symbol: "$v$", meaning: "kecepatan radial bintang (m/s)" },
      { symbol: "$c$", meaning: "kecepatan cahaya, $2{,}998 \\times 10^8$ m/s" }
    ],
    description: "Planet yang mengorbit bintang menyebabkan bintang bergerak mengelilingi pusat massa sistem, terdeteksi sebagai pergeseran Doppler pada garis spektrum bintang. Metode ini memberikan informasi tentang massa planet.",
    example: "Penemuan 51 Pegasi b (exoplanet pertama, 1995) menggunakan metode kecepatan radial dengan teleskop spektroskopi resolusi tinggi."
  },
  {
    name: "Klasifikasi Spektral Bintang",
    tag: ["Astronomi Observasional", "Spektroskopi"],
    formula: "$$\\lambda_{max} = \\frac{b}{T}$$",
    variables: [
      { symbol: "$\\lambda_{max}$", meaning: "panjang gelombang puncak (m)" },
      { symbol: "$b$", meaning: "konstanta Wien, $2{,}898 \\times 10^{-3}$ m·K" },
      { symbol: "$T$", meaning: "suhu permukaan bintang (K)" }
    ],
    description: "Bintang diklasifikasikan berdasarkan suhu permukaannya (kelas OBAFGKM) dari analisis spektrum. Suhu ditentukan dari puncak emisi menurut Hukum Wien, dan komposisi kimia dari garis serapan.",
    example: "Matahari adalah bintang kelas G2V dengan suhu permukaan 5.778 K, tampak kekuningan pada spektrum, dan berumur sekitar 4,6 miliar tahun."
  },
  {
    name: "Studi Atmosfer Bintang (Model Atmosfer)",
    tag: ["Astrofisika Bintang", "Spektroskopi"],
    description: "Model atmosfer bintang menggabungkan persamaan kesetimbangan hidrostatik, transpor radiasi, dan opasitas untuk memprediksi spektrum emisi/absorpsi. Model ini memungkinkan penentuan suhu, gravitasi permukaan, dan kelimpahan unsur bintang.",
    example: "Perangkat lunak seperti ATLAS, PHOENIX, dan MARCS digunakan untuk menganalisis spektrum bintang dengan presisi tinggi."
  },
  {
    name: "Lensa Gravitasi untuk Pengukuran Massa",
    tag: ["Kosmologi", "Relativitas"],
    formula: "$$\\theta_E = \\sqrt{\\frac{4GM}{c^2}\\cdot\\frac{D_{LS}}{D_L D_S}}$$",
    variables: [
      { symbol: "$\\theta_E$", meaning: "radius cincin Einstein (rad)" },
      { symbol: "$G$", meaning: "konstanta gravitasi, $6{,}674 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$" },
      { symbol: "$M$", meaning: "massa lensa (galaksi/gugus) (kg)" },
      { symbol: "$c$", meaning: "kecepatan cahaya, $2{,}998 \\times 10^8$ m/s" },
      { symbol: "$D_{LS}, D_L, D_S$", meaning: "jarak angular lensa-sumber, pengamat-lensa, pengamat-sumber" }
    ],
    description: "Massa galaksi dan gugus galaksi dapat diukur dari pembelokan cahaya objek latar belakang (lensa gravitasi). Metode ini juga digunakan untuk mendeteksi dan memetakan materi gelap.",
    example: "Pengamatan Hubble terhadap gugus galaksi MACS J0416 mengungkap cincin Einstein yang memungkinkan pengukuran massa gugus hingga $10^{15}$ massa Matahari."
  },
  {
    name: "Astrofotografi Amatir",
    tag: ["Hiburan", "Observasi"],
    description: "Astrofotografi menggabungkan teknik fotografi dengan pengetahuan astronomi untuk mengabadikan objek langit seperti nebula, galaksi, dan planet. Perkembangan sensor CMOS dan perangkat lunak pengolahan citra astronomi membuatnya mudah diakses.",
    example: "Komunitas astrofotografi Indonesia rutin mengabadikan Bima Sakti dari lokasi gelap seperti Bromo dan Sumba, memakai kamera DSLR dan teleskop amatir."
  },
  {
    name: "Kalibrasi Teleskop dan Instrumen Astronomi",
    tag: ["Observasi", "Instrumentasi"],
    description: "Setiap teleskop dan instrumen astronomi harus dikalibrasi secara berkala menggunakan bintang standar, lampu kalibrasi, dan sumber laboratorium untuk memastikan data yang dihasilkan akurat dan dapat dibandingkan.",
    example: "Observatorium Bosscha di Lembang melakukan kalibrasi fotometri rutin menggunakan bintang standar Landolt untuk penelitian bintang variabel."
  },
  {
    name: "Deteksi Neutrino Astronomi (IceCube, Super-K)",
    tag: ["Astronomi Neutrino", "Fisika Partikel"],
    description: "Detektor neutrino seperti IceCube (Antartika) dan Super-Kamiokande (Jepang) mendeteksi neutrino dari Matahari, supernova, dan sumber astrofisika eksotis. Neutrino adalah pembawa informasi yang tidak terganggu oleh medan magnet atau materi.",
    example: "IceCube mendeteksi neutrino berenergi tinggi dari blazar TXS 0506+056 pada 2017, membuka era astronomi neutrino multi-pesan."
  },
  {
    name: "Prediksi Badai Matahari (Space Weather)",
    tag: ["Cuaca Antariksa", "Mitigasi"],
    description: "Aktivitas Matahari (flare, CME) dapat mengganggu satelit, jaringan listrik, dan komunikasi. Pemantauan berkelanjutan dari satelit SOHO, SDO, dan Parker Solar Probe memungkinkan prediksi badai geomagnetik dengan peringatan beberapa jam hingga beberapa hari sebelumnya.",
    example: "Badai geomagnetik Carrington (1859) jika terjadi hari ini dapat menyebabkan kerugian triliunan dolar; prediksi cuaca antariksa modern menjadi krusial bagi operator satelit."
  },
  {
    name: "Pengukuran Laju Ekspansi Kosmik (H₀)",
    tag: ["Kosmologi", "Pengukuran Jarak"],
    formula: "$$v = H_0 \\cdot d$$",
    variables: [
      { symbol: "$v$", meaning: "kecepatan resesi galaksi (km/s)" },
      { symbol: "$H_0$", meaning: "konstanta Hubble, ~67–73 km/s/Mpc" },
      { symbol: "$d$", meaning: "jarak galaksi (Mpc)" }
    ],
    description: "Pengukuran konstanta Hubble menggunakan Cepheid (lilin standar) dan supernova tipe Ia memungkinkan penentuan usia dan nasib alam semesta. Terdapat ketegangan antara nilai pengukuran lokal dan nilai dari CMB.",
    example: "Pengukuran dengan Teleskop Hubble (SH0ES) memberikan $H_0 \\approx 73$ km/s/Mpc, sedangkan dari Planck CMB memberikan $H_0 \\approx 67$ km/s/Mpc — perbedaan yang menjadi salah satu misteri kosmologi terbesar."
  }
];
