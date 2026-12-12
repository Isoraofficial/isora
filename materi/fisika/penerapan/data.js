var data = [
  {
    name: "Rem Kendaraan (Gesekan)",
    tag: ["Mekanika", "Otomotif"],
    formula: "$$f_k = \\mu_k N$$",
    variables: [
      { symbol: "$f_k$", meaning: "gaya gesek kinetis" },
      { symbol: "$\\mu_k$", meaning: "koefisien gesek kinetis" },
      { symbol: "$N$", meaning: "gaya normal (berat kendaraan)" }
    ],
    description: "Rem kendaraan bekerja dengan memanfaatkan gaya gesek antara kampas rem dan cakram (atau drum). Energi kinetik kendaraan diubah menjadi energi panas melalui gesekan, sehingga kendaraan melambat dan akhirnya berhenti. Semakin besar gaya normal dan koefisien gesek, semakin besar gaya pengereman.",
    example: "Mobil bermassa 1.500 kg dengan koefisien gesek 0,7 mengalami gaya gesek sekitar 10.290 N saat mengerem, cukup untuk menghentikan kendaraan dalam jarak aman dari kecepatan 60 km/jam."
  },
  {
    name: "Airbag Mobil (Impuls)",
    tag: ["Mekanika", "Keselamatan"],
    formula: "$$F \\cdot \\Delta t = \\Delta p$$",
    variables: [
      { symbol: "$F$", meaning: "gaya yang dialami penumpang" },
      { symbol: "$\\Delta t$", meaning: "selang waktu kontak" },
      { symbol: "$\\Delta p$", meaning: "perubahan momentum penumpang" }
    ],
    description: "Airbag memperpanjang waktu kontak saat penumpang terhentak ke depan ketika terjadi tabrakan. Karena perubahan momentum tetap sama (dari kecepatan awal ke nol), memperbesar $\\Delta t$ akan memperkecil gaya $F$ yang dialami penumpang, sehingga mengurangi risiko cedera serius.",
    example: "Tanpa airbag, kepala penumpang bisa berhenti dalam 0,01 detik dengan gaya ribuan Newton. Dengan airbag, waktu kontak menjadi sekitar 0,1 detik — gaya yang dirasakan berkurang 10 kali lipat."
  },
  {
    name: "Sabuk Keselamatan (Inersia)",
    tag: ["Mekanika", "Keselamatan"],
    formula: "$$\\sum F = 0 \\Rightarrow v = \\text{konstan}$$",
    variables: [
      { symbol: "$\\sum F$", meaning: "jumlah gaya pada tubuh penumpang" },
      { symbol: "$v$", meaning: "kecepatan tubuh penumpang" }
    ],
    description: "Sesuai Hukum I Newton, tubuh penumpang cenderung mempertahankan keadaan geraknya. Saat mobil mengerem mendadak, tubuh tetap bergerak ke depan dengan kecepatan semula. Sabuk keselamatan memberikan gaya yang menahan tubuh agar tidak terlempar, mendistribusikan gaya impuls ke area tubuh yang lebih kuat.",
    example: "Saat mobil menabrak pada kecepatan 50 km/jam, penumpang tanpa sabuk akan terus bergerak ke depan dengan kecepatan tersebut, berpotensi menabrak dashboard atau terlempar keluar kendaraan."
  },
  {
    name: "Jam Bandul (Getaran Harmonik)",
    tag: ["Mekanika", "Pengukuran Waktu"],
    formula: "$$T = 2\\pi\\sqrt{\\frac{L}{g}}$$",
    variables: [
      { symbol: "$T$", meaning: "periode ayunan" },
      { symbol: "$L$", meaning: "panjang tali bandul" },
      { symbol: "$g$", meaning: "percepatan gravitasi" }
    ],
    description: "Jam bandul memanfaatkan sifat periodik getaran bandul sederhana. Untuk simpangan kecil, periode ayunan hanya bergantung pada panjang tali dan percepatan gravitasi, tidak bergantung pada massa bandul maupun amplitudo. Sifat ini membuat bandul menjadi penjaga waktu yang akurat selama berabad-abad.",
    example: "Bandul dengan panjang 1 meter memiliki periode sekitar 2 detik di permukaan Bumi, sehingga setiap ayunan bolak-balik memakan waktu 2 detik — dasar dari mekanisme jam 'seconds pendulum' klasik."
  },
  {
    name: "Katrol (Pesawat Sederhana)",
    tag: ["Mekanika", "Pesawat Sederhana"],
    formula: "$$F = \\frac{W}{n}$$",
    variables: [
      { symbol: "$F$", meaning: "gaya tarik yang dibutuhkan" },
      { symbol: "$W$", meaning: "berat beban" },
      { symbol: "$n$", meaning: "jumlah tali penopang pada sistem katrol bergerak" }
    ],
    description: "Katrol bergerak menggandakan keuntungan mekanis: semakin banyak tali yang menopang beban, semakin kecil gaya yang diperlukan untuk mengangkatnya. Prinsip ini dipakai pada kerekan sumur, derek, dan sistem pengangkat di pelabuhan.",
    example: "Untuk mengangkat beban 100 kg dengan sistem dua katrol (n = 2), hanya diperlukan gaya sekitar 500 N — setengah dari berat beban — meskipun tali harus ditarik dua kali lebih panjang."
  },
  {
    name: "Kunci Pas (Torsi)",
    tag: ["Mekanika", "Perkakas"],
    formula: "$$\\tau = F \\cdot r \\cdot \\sin\\theta$$",
    variables: [
      { symbol: "$\\tau$", meaning: "torsi (momen gaya)" },
      { symbol: "$F$", meaning: "gaya yang diberikan" },
      { symbol: "$r$", meaning: "panjang lengan kunci" },
      { symbol: "$\\theta$", meaning: "sudut antara gaya dan lengan" }
    ],
    description: "Kunci pas memperbesar torsi dengan memperpanjang lengan gaya. Semakin panjang kunci, semakin besar torsi yang dihasilkan untuk gaya yang sama. Prinsip ini menjelaskan mengapa kunci roda yang panjang lebih mudah digunakan dibanding kunci pendek, dan mengapa pipa sering ditambahkan sebagai perpanjangan saat membuka baut yang sangat kencang.",
    example: "Dengan kunci sepanjang 0,3 m dan gaya 100 N yang tegak lurus, diperoleh torsi 30 N·m — cukup untuk mengencangkan baut roda mobil pada spesifikasi standar."
  },
  {
    name: "Timbangan Badan (Berat vs Massa)",
    tag: ["Mekanika", "Pengukuran"],
    formula: "$$w = m \\cdot g$$",
    variables: [
      { symbol: "$w$", meaning: "berat (gaya)" },
      { symbol: "$m$", meaning: "massa benda" },
      { symbol: "$g$", meaning: "percepatan gravitasi" }
    ],
    description: "Timbangan badan mengukur gaya berat yang diberikan tubuh pada pegas atau sensor. Karena nilai $g$ dianggap konstan di permukaan Bumi, hasil pengukuran biasanya langsung dikonversi menjadi massa (kg). Jika dibawa ke Bulan, angka yang ditunjukkan timbangan akan berbeda meskipun massa tubuh tetap sama.",
    example: "Orang bermassa 60 kg di Bumi memiliki berat sekitar 588 N. Di Bulan ($g \\approx 1{,}6 \\text{ m/s}^2$), beratnya hanya sekitar 96 N, meskipun massanya tetap 60 kg."
  },
  {
    name: "Tendangan Bola (Gerak Parabola)",
    tag: ["Mekanika", "Olahraga"],
    formula: "$$y = x\\tan\\theta - \\frac{g x^2}{2v_0^2 \\cos^2\\theta}$$",
    variables: [
      { symbol: "$y$", meaning: "ketinggian bola pada posisi horizontal $x$" },
      { symbol: "$x$", meaning: "jarak horizontal" },
      { symbol: "$\\theta$", meaning: "sudut tendangan" },
      { symbol: "$v_0$", meaning: "kecepatan awal bola" },
      { symbol: "$g$", meaning: "percepatan gravitasi" }
    ],
    description: "Setelah ditendang, bola mengikuti lintasan parabola karena hanya dipengaruhi gravitasi (mengabaikan hambatan udara). Sudut tendangan optimal untuk mencapai jarak maksimum adalah 45°, sedangkan sudut lebih tinggi menghasilkan lintasan lebih tinggi tetapi jarak horizontal lebih pendek.",
    example: "Pemain sepak bola yang menendang bola dengan kecepatan 20 m/s pada sudut 45° dapat mencapai jarak horizontal sekitar 40 meter sebelum bola menyentuh tanah."
  },
  {
    name: "Panah Busur (Energi Potensial Elastis)",
    tag: ["Mekanika", "Olahraga"],
    formula: "$$E_p = \\tfrac{1}{2} k x^2$$",
    variables: [
      { symbol: "$E_p$", meaning: "energi potensial elastis" },
      { symbol: "$k$", meaning: "konstanta pegas busur" },
      { symbol: "$x$", meaning: "besar simpangan (tarikan)" }
    ],
    description: "Saat busur ditarik, energi otot pemanah disimpan sebagai energi potensial elastis pada busur. Ketika dilepaskan, energi ini diubah menjadi energi kinetik anak panah. Semakin besar tarikan dan semakin kaku busur, semakin besar energi yang tersimpan, sehingga anak panah melesat lebih cepat.",
    example: "Busur dengan konstanta pegas 400 N/m yang ditarik 0,5 meter menyimpan energi sekitar 50 Joule — cukup untuk melesatkan anak panah seberat 30 gram pada kecepatan sekitar 58 m/s."
  },
  {
    name: "Neraca Pegas (Hukum Hooke)",
    tag: ["Mekanika", "Pengukuran"],
    formula: "$$F = k \\cdot \\Delta x$$",
    variables: [
      { symbol: "$F$", meaning: "gaya yang bekerja pada pegas" },
      { symbol: "$k$", meaning: "konstanta pegas" },
      { symbol: "$\\Delta x$", meaning: "perpanjangan pegas" }
    ],
    description: "Neraca pegas mengukur gaya berdasarkan perpanjangan pegas yang sebanding dengan gaya yang diberikan (Hukum Hooke). Semakin besar gaya, semakin besar perpanjangan pegas. Prinsip ini dipakai pada timbangan gantung, pengukur tegangan tali, dan sensor gaya di berbagai alat industri.",
    example: "Pegas dengan konstanta 200 N/m yang bertambah panjang 5 cm sedang menahan gaya sebesar 10 N — setara dengan beban sekitar 1 kg."
  },
  {
    name: "Termos Air (Isolasi Termal)",
    tag: ["Termodinamika", "Rumah Tangga"],
    formula: "$$\\frac{Q}{t} = \\frac{kA\\Delta T}{d}$$",
    variables: [
      { symbol: "$Q/t$", meaning: "laju perpindahan kalor" },
      { symbol: "$k$", meaning: "konduktivitas termal material" },
      { symbol: "$A$", meaning: "luas permukaan" },
      { symbol: "$\\Delta T$", meaning: "perbedaan suhu" },
      { symbol: "$d$", meaning: "ketebalan dinding" }
    ],
    description: "Termos air menggunakan dinding berlapis dengan ruang vakum di antaranya. Vakum hampir tidak memiliki partikel, sehingga konduksi dan konveksi dapat ditekan, sementara lapisan reflektif mengurangi radiasi. Hasilnya, panas air di dalamnya bertahan jauh lebih lama daripada wadah biasa.",
    example: "Air panas bersuhu 90°C dalam termos berkualitas baik bisa tetap di atas 70°C setelah 12 jam, sedangkan dalam gelas biasa akan mendingin dalam waktu kurang dari satu jam."
  },
  {
    name: "AC (Siklus Pendinginan)",
    tag: ["Termodinamika", "Pendinginan"],
    formula: "$$Q_c = Q_h - W$$",
    variables: [
      { symbol: "$Q_c$", meaning: "kalor yang diserap dari ruangan (dingin)" },
      { symbol: "$Q_h$", meaning: "kalor yang dibuang ke luar ruangan (panas)" },
      { symbol: "$W$", meaning: "kerja yang dilakukan kompresor" }
    ],
    description: "AC memindahkan kalor dari dalam ruangan ke luar ruangan menggunakan siklus refrigerasi. Refrigeran menyerap kalor saat menguap di dalam ruangan, lalu melepaskannya saat mengembun di luar. Karena butuh kerja kompresor, jumlah kalor yang dibuang ke luar selalu lebih besar daripada kalor yang diserap dari dalam.",
    example: "AC 1 PK dengan daya sekitar 750 W dapat memindahkan sekitar 2.500 W kalor dari ruangan — artinya, kalor yang dibuang ke luar mencapai sekitar 3.250 W."
  },
  {
    name: "Kaca Jendela Ganda (Isolasi Konduksi)",
    tag: ["Termodinamika", "Bangunan"],
    formula: "$$\\frac{Q}{t} = \\frac{kA\\Delta T}{d}$$",
    variables: [
      { symbol: "$Q/t$", meaning: "laju kalor yang bocor melalui jendela" },
      { symbol: "$k$", meaning: "konduktivitas termal material" },
      { symbol: "$A$", meaning: "luas jendela" },
      { symbol: "$d$", meaning: "ketebalan total isolasi" }
    ],
    description: "Kaca jendela ganda terdiri dari dua lapis kaca dengan lapisan udara atau gas di antaranya. Karena udara adalah konduktor panas yang buruk, laju perpindahan kalor antara dalam dan luar ruangan berkurang drastis. Teknologi ini umum di gedung hemat energi di negara beriklim ekstrem.",
    example: "Kaca jendela ganda dapat mengurangi kehilangan panas hingga 50% dibandingkan kaca tunggal, sehingga menghemat biaya pemanas atau pendingin ruangan secara signifikan."
  },
  {
    name: "Panci Masak (Konduksi)",
    tag: ["Termodinamika", "Rumah Tangga"],
    formula: "$$\\frac{Q}{t} = \\frac{kA\\Delta T}{d}$$",
    variables: [
      { symbol: "$Q/t$", meaning: "laju kalor dari api ke makanan" },
      { symbol: "$k$", meaning: "konduktivitas termal logam panci" },
      { symbol: "$\\Delta T$", meaning: "perbedaan suhu api dan isi panci" }
    ],
    description: "Panci logam memasak makanan melalui konduksi: panas dari api merambat melalui logam ke bagian dalam panci, lalu ke makanan. Logam seperti aluminium dan tembaga dipilih karena konduktivitas termalnya tinggi, sehingga panas cepat merata. Gagang panci dibuat dari bahan isolator agar tidak membakar tangan.",
    example: "Panci aluminium menghantarkan panas sekitar 5 kali lebih cepat daripada panci stainless steel, sehingga air di dalamnya lebih cepat mendidih pada api yang sama."
  },
  {
    name: "Angin Laut dan Angin Darat (Konveksi Alami)",
    tag: ["Termodinamika", "Meteorologi"],
    formula: "$$\\rho_{\\text{panas}} < \\rho_{\\text{dingin}} \\Rightarrow \\text{fluida panas naik}$$",
    variables: [
      { symbol: "$\\rho_{\\text{panas}}$", meaning: "massa jenis fluida panas" },
      { symbol: "$\\rho_{\\text{dingin}}$", meaning: "massa jenis fluida dingin" }
    ],
    description: "Pada siang hari, daratan memanas lebih cepat daripada laut. Udara di atas daratan memuai, massa jenisnya menurun, lalu naik. Udara dingin dari laut mengalir masuk menggantikannya, membentuk angin laut. Pada malam hari, proses sebaliknya terjadi, menghasilkan angin darat.",
    example: "Angin laut bertiup dari laut ke darat pada siang hari dengan kecepatan 10–20 km/jam, dimanfaatkan nelayan tradisional untuk berlayar pulang tanpa mesin."
  },
  {
    name: "Keringat (Pendinginan Evaporatif)",
    tag: ["Termodinamika", "Biologi"],
    formula: "$$Q = m \\cdot L_v$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor yang diserap dari tubuh" },
      { symbol: "$m$", meaning: "massa keringat yang menguap" },
      { symbol: "$L_v$", meaning: "kalor laten penguapan air" }
    ],
    description: "Saat tubuh panas, kelenjar keringat mengeluarkan cairan ke permukaan kulit. Ketika cairan ini menguap, ia menyerap kalor laten dari tubuh, sehingga suhu tubuh menurun. Inilah pendinginan evaporatif alami yang sangat efektif, terutama di udara kering.",
    example: "Menguapkan 1 liter keringat menyerap sekitar 2.400 kJ kalor dari tubuh — setara dengan mendinginkan tubuh sekitar 0,5°C, meskipun cuaca sedang panas terik."
  },
  {
    name: "Rice Cooker (Termostat Bimetal)",
    tag: ["Termodinamika", "Rumah Tangga"],
    formula: "$$\\text{Bimetal membengkok jika } \\Delta T \\neq 0$$",
    variables: [
      { symbol: "$\\Delta T$", meaning: "perbedaan suhu dari suhu kalibrasi" }
    ],
    description: "Rice cooker menggunakan keping bimetal (dua logam berbeda dengan koefisien muai berbeda yang direkatkan). Ketika nasi matang, suhu naik melebihi titik didih air karena air sudah terserap. Bimetal membengkok dan memutus kontak listrik, menghentikan pemanasan secara otomatis.",
    example: "Rice cooker akan mematikan dirinya sendiri begitu air habis terserap nasi (suhu naik dari 100°C ke sekitar 103°C), mencegah nasi gosong tanpa campur tangan pengguna."
  },
  {
    name: "Pemanggang Roti (Radiasi Termal)",
    tag: ["Termodinamika", "Rumah Tangga"],
    formula: "$$P = \\sigma A T^4$$",
    variables: [
      { symbol: "$P$", meaning: "daya radiasi yang dipancarkan" },
      { symbol: "$\\sigma$", meaning: "konstanta Stefan-Boltzmann" },
      { symbol: "$A$", meaning: "luas permukaan pemancar" },
      { symbol: "$T$", meaning: "suhu absolut pemancar" }
    ],
    description: "Pemanggang roti menggunakan elemen pemanas kawat yang dialiri listrik hingga berpijar, memancarkan radiasi inframerah. Radiasi ini langsung diserap permukaan roti dan mengubahnya menjadi cokelat renyah. Proses ini tidak memerlukan media perantara karena radiasi elektromagnetik dapat merambat melalui udara.",
    example: "Elemen pemanas pada pemanggang roti mencapai suhu 500–800°C saat bekerja, memancarkan radiasi inframerah yang sanggup memanggang sepotong roti dalam 1–2 menit."
  },
  {
    name: "Kapal Laut (Hukum Archimedes)",
    tag: ["Fluida", "Transportasi"],
    formula: "$$F_a = \\rho_{\\text{air}} \\cdot g \\cdot V_{\\text{terendam}}$$",
    variables: [
      { symbol: "$F_a$", meaning: "gaya apung" },
      { symbol: "$\\rho_{\\text{air}}$", meaning: "massa jenis air" },
      { symbol: "$g$", meaning: "percepatan gravitasi" },
      { symbol: "$V_{\\text{terendam}}$", meaning: "volume bagian kapal yang tercelup" }
    ],
    description: "Kapal terbuat dari baja yang massa jenisnya jauh lebih besar daripada air, tetapi dapat mengapung karena bentuknya berongga. Rongga udara membuat massa jenis rata-rata kapal lebih kecil daripada air. Gaya apung yang bekerja setara dengan berat air yang dipindahkan oleh bagian kapal yang tercelup.",
    example: "Kapal tanker raksasa dengan massa 300.000 ton mengapung karena memindahkan volume air yang setara dengan beratnya — sekitar 300.000 m³ air laut."
  },
  {
    name: "Balon Udara (Hukum Archimedes di Gas)",
    tag: ["Fluida", "Transportasi"],
    formula: "$$\\rho_{\\text{gas dalam}} < \\rho_{\\text{udara luar}}$$",
    variables: [
      { symbol: "$\\rho_{\\text{gas dalam}}$", meaning: "massa jenis gas di dalam balon" },
      { symbol: "$\\rho_{\\text{udara luar}}$", meaning: "massa jenis udara lingkungan" }
    ],
    description: "Balon udara panas dapat mengudara karena udara di dalamnya dipanaskan, sehingga massa jenisnya lebih kecil daripada udara di luar. Perbedaan massa jenis ini menciptakan gaya apung neto ke atas (Archimedes). Balon helium memakai prinsip yang sama karena helium jauh lebih ringan daripada udara.",
    example: "Balon udara wisata dengan volume 2.800 m³ dapat mengangkat keranjang dan penumpang hingga 500 kg saat udara di dalamnya dipanaskan sampai sekitar 100°C."
  },
  {
    name: "Sedotan Minum (Tekanan Udara)",
    tag: ["Fluida", "Rumah Tangga"],
    formula: "$$P_{\\text{atm}} - P_{\\text{dalam}} = \\rho g h$$",
    variables: [
      { symbol: "$P_{\\text{atm}}$", meaning: "tekanan atmosfer di permukaan cairan" },
      { symbol: "$P_{\\text{dalam}}$", meaning: "tekanan di dalam sedotan" },
      { symbol: "$h$", meaning: "tinggi kolom cairan dalam sedotan" }
    ],
    description: "Saat menghisap sedotan, tekanan udara di dalam sedotan berkurang. Perbedaan antara tekanan atmosfer di permukaan minuman dan tekanan rendah di dalam sedotan mendorong cairan naik. Tanpa perbedaan tekanan ini, minuman tidak akan naik ke mulut meskipun dihisap sekuat apa pun.",
    example: "Pada ketinggian permukaan laut, tekanan atmosfer mampu mendorong air naik melalui sedotan hingga ketinggian maksimum sekitar 10 meter — di atas itu, sedotan biasa tidak akan bekerja."
  },
  {
    name: "Dongkrak Hidrolik (Hukum Pascal)",
    tag: ["Fluida", "Otomotif"],
    formula: "$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$$",
    variables: [
      { symbol: "$F_1$", meaning: "gaya pada penampang kecil" },
      { symbol: "$A_1$", meaning: "luas penampang kecil" },
      { symbol: "$F_2$", meaning: "gaya pada penampang besar" },
      { symbol: "$A_2$", meaning: "luas penampang besar" }
    ],
    description: "Dongkrak hidrolik memanfaatkan Hukum Pascal: tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah. Dengan membuat penampang keluaran jauh lebih besar daripada penampang masukan, gaya kecil pada pompa dapat menghasilkan gaya angkat yang sangat besar.",
    example: "Dengan rasio luas penampang 1:100, gaya 100 N pada pompa kecil dapat mengangkat beban hingga 10.000 N — cukup untuk mengangkat satu sudut mobil dengan mudah."
  },
  {
    name: "Rem Hidrolik (Hukum Pascal)",
    tag: ["Fluida", "Otomotif"],
    formula: "$$P = \\frac{F}{A} \\quad (\\text{sama di seluruh sistem})$$",
    variables: [
      { symbol: "$P$", meaning: "tekanan dalam sistem rem" },
      { symbol: "$F$", meaning: "gaya yang diberikan pedal" },
      { symbol: "$A$", meaning: "luas penampang piston" }
    ],
    description: "Saat pengemudi menginjak pedal rem, gaya diteruskan melalui minyak rem ke keempat roda. Karena tekanan dalam fluida tertutup sama di segala arah, gaya pengereman terdistribusi merata tanpa perlu sistem mekanis yang rumit. Inilah sebabnya rem hidrolik lebih responsif dan andal daripada rem kabel.",
    example: "Tekanan rem sekitar 5 juta Pa diteruskan ke setiap kaliper roda melalui selang hidrolik, menekan kampas rem ke cakram dengan gaya yang cukup untuk menghentikan kendaraan dari kecepatan tinggi."
  },
  {
    name: "Sayap Pesawat (Prinsip Bernoulli)",
    tag: ["Fluida", "Penerbangan"],
    formula: "$$P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan}$$",
    variables: [
      { symbol: "$P$", meaning: "tekanan fluida" },
      { symbol: "$\\rho$", meaning: "massa jenis fluida" },
      { symbol: "$v$", meaning: "kecepatan aliran fluida" },
      { symbol: "$h$", meaning: "ketinggian" }
    ],
    description: "Sayap pesawat dirancang dengan profil melengkung sehingga udara di atas sayap mengalir lebih cepat daripada udara di bawahnya. Menurut prinsip Bernoulli, di tempat yang kecepatan alirannya lebih tinggi, tekanannya lebih rendah. Perbedaan tekanan ini menghasilkan gaya angkat ke atas, ditambah efek pembelokan aliran udara ke bawah.",
    example: "Pesawat Boeing 747 dengan luas sayap sekitar 500 m² dapat menghasilkan gaya angkat ratusan ton saat lepas landas, cukup untuk mengangkat bobot pesawat dan bahan bakarnya."
  },
  {
    name: "Pompa Sepeda (Hukum Boyle)",
    tag: ["Fluida", "Rumah Tangga"],
    formula: "$$P_1 V_1 = P_2 V_2$$",
    variables: [
      { symbol: "$P_1$", meaning: "tekanan awal gas" },
      { symbol: "$V_1$", meaning: "volume awal gas" },
      { symbol: "$P_2$", meaning: "tekanan akhir gas" },
      { symbol: "$V_2$", meaning: "volume akhir gas" }
    ],
    description: "Pompa sepeda memanfaatkan sifat gas yang dapat dimampatkan. Ketika piston ditekan, volume udara dalam silinder mengecil sehingga tekanannya naik (Hukum Boyle, pada suhu tetap). Udara bertekanan tinggi ini kemudian masuk ke ban melalui katup, mengisi ban hingga tekanan yang diinginkan.",
    example: "Untuk mengisi ban sepeda hingga tekanan 60 psi, udara di dalam pompa perlu dimampatkan hingga sekitar 4 kali tekanan atmosfer — ini dicapai dengan menekan piston beberapa kali."
  },
  {
    name: "Gema (Pemantulan Bunyi)",
    tag: ["Gelombang", "Navigasi"],
    formula: "$$d = \\frac{v \\cdot t}{2}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak ke objek pemantul" },
      { symbol: "$v$", meaning: "cepat rambat bunyi di medium" },
      { symbol: "$t$", meaning: "waktu total bolak-balik bunyi" }
    ],
    description: "Gema terjadi ketika gelombang bunyi mengenai permukaan keras dan dipantulkan kembali ke pendengar. Jika waktu tunda antara bunyi asli dan pantulannya lebih dari sekitar 0,1 detik, otak memprosesnya sebagai dua bunyi terpisah, itulah yang kita dengar sebagai gema. Prinsip ini menjadi dasar sonar dan pengukuran jarak dengan bunyi.",
    example: "Jika gema dari tebing terdengar 2 detik setelah berteriak, dan cepat rambat bunyi di udara 340 m/s, maka tebing berada pada jarak $340 \\times 2 / 2 = 340$ meter."
  },
  {
    name: "USG (Ultrasonik Medis)",
    tag: ["Gelombang", "Medis"],
    formula: "$$v = f \\cdot \\lambda$$",
    variables: [
      { symbol: "$v$", meaning: "cepat rambat gelombang ultrasonik dalam jaringan" },
      { symbol: "$f$", meaning: "frekuensi gelombang (di atas 20 kHz)" },
      { symbol: "$\\lambda$", meaning: "panjang gelombang" }
    ],
    description: "USG (Ultrasonografi) menggunakan gelombang bunyi berfrekuensi tinggi yang tidak terdengar telinga manusia. Gelombang ini dipancarkan ke dalam tubuh, lalu pantulannya dari batas antar jaringan ditangkap kembali dan diolah menjadi gambar. Berbeda dengan sinar-X, USG tidak menggunakan radiasi pengion sehingga lebih aman untuk ibu hamil.",
    example: "Dokter kandungan menggunakan USG 3–10 MHz untuk memantau perkembangan janin, mengukur ukuran organ, dan mendeteksi kelainan tanpa membahayakan ibu maupun bayi."
  },
  {
    name: "Sonar (Navigasi Bawah Laut)",
    tag: ["Gelombang", "Kelautan"],
    formula: "$$d = \\frac{v \\cdot t}{2}$$",
    variables: [
      { symbol: "$d$", meaning: "kedalaman atau jarak objek" },
      { symbol: "$v$", meaning: "cepat rambat bunyi dalam air (sekitar 1.500 m/s)" },
      { symbol: "$t$", meaning: "waktu tempuh pulang-pergi gelombang" }
    ],
    description: "Sonar memancarkan pulsa bunyi ke dalam air dan mengukur waktu yang dibutuhkan pulsa untuk kembali setelah memantul dari objek. Karena bunyi merambat jauh lebih cepat dan lebih jauh di air daripada di udara, sonar dapat memetakan dasar laut, mendeteksi kapal selam, dan menemukan kawanan ikan.",
    example: "Kapal nelayan modern menggunakan sonar untuk mendeteksi kawanan ikan pada kedalaman 200 meter, memungkinkan penangkapan yang lebih efisien tanpa membuang waktu mencari secara acak."
  },
  {
    name: "Speaker (Gelombang Bunyi)",
    tag: ["Gelombang", "Audio"],
    formula: "$$v = f \\cdot \\lambda$$",
    variables: [
      { symbol: "$v$", meaning: "cepat rambat bunyi di udara" },
      { symbol: "$f$", meaning: "frekuensi bunyi yang dihasilkan" },
      { symbol: "$\\lambda$", meaning: "panjang gelombang bunyi" }
    ],
    description: "Speaker mengubah sinyal listrik audio menjadi getaran mekanis membran (diafragma). Getaran ini menekan dan meregangkan udara di sekitarnya, menciptakan gelombang bunyi dengan frekuensi sesuai sinyal aslinya. Frekuensi rendah (bass) menghasilkan getaran lambat, sedangkan frekuensi tinggi (treble) menghasilkan getaran cepat.",
    example: "Speaker yang menghasilkan nada 440 Hz (nada A standar) menggetarkan udara dengan panjang gelombang sekitar 0,78 meter di udara bersuhu kamar."
  },
  {
    name: "Oven Microwave (Gelombang Mikro)",
    tag: ["Gelombang", "Rumah Tangga"],
    formula: "$$E = h \\cdot f$$",
    variables: [
      { symbol: "$E$", meaning: "energi per foton" },
      { symbol: "$h$", meaning: "konstanta Planck" },
      { symbol: "$f$", meaning: "frekuensi gelombang mikro (sekitar 2,45 GHz)" }
    ],
    description: "Oven microwave memancarkan gelombang elektromagnetik berfrekuensi sekitar 2,45 GHz. Molekul air dalam makanan beresonansi dengan frekuensi ini, sehingga bergetar cepat dan menimbulkan panas melalui gesekan antar molekul. Karena pemanasan terjadi langsung dari dalam molekul air, makanan lebih cepat panas dibanding pemanasan konvensional.",
    example: "Segelas air dapat dipanaskan hingga mendidih dalam oven microwave 1.000 W dalam waktu sekitar 1–2 menit, dibandingkan 3–4 menit di atas kompor."
  },
  {
    name: "Antena Radio/TV (Gelombang Elektromagnetik)",
    tag: ["Gelombang", "Telekomunikasi"],
    formula: "$$\\lambda = \\frac{c}{f}$$",
    variables: [
      { symbol: "$\\lambda$", meaning: "panjang gelombang elektromagnetik" },
      { symbol: "$c$", meaning: "kecepatan cahaya ($3 \\times 10^8$ m/s)" },
      { symbol: "$f$", meaning: "frekuensi gelombang" }
    ],
    description: "Antena mengubah sinyal listrik berfrekuensi radio menjadi gelombang elektromagnetik yang dipancarkan ke udara, atau sebaliknya menangkap gelombang elektromagnetik dan mengubahnya menjadi sinyal listrik. Panjang antena biasanya dibuat setengah atau seperempat panjang gelombang agar efisien menyerap atau memancarkan sinyal.",
    example: "Stasiun radio FM pada frekuensi 100 MHz memakai panjang gelombang 3 meter; antena penerima yang efisien untuknya biasanya sekitar 75 cm (seperempat panjang gelombang)."
  },
  {
    name: "Kacamata (Lensa Korektif)",
    tag: ["Optik", "Kesehatan"],
    formula: "$$\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'}$$",
    variables: [
      { symbol: "$f$", meaning: "jarak fokus lensa kacamata" },
      { symbol: "$s$", meaning: "jarak objek ke lensa" },
      { symbol: "$s'$", meaning: "jarak bayangan ke lensa" }
    ],
    description: "Kacamata memakai lensa cekung (minus) untuk mengoreksi rabun jauh (miopi) dan lensa cembung (plus) untuk rabun dekat (hipermetropi). Lensa ini menggeser bayangan agar jatuh tepat di retina, sehingga penderita dapat melihat dengan jelas. Kekuatan lensa diukur dalam dioptri, yaitu kebalikan jarak fokus dalam meter.",
    example: "Penderita miopi dengan titik jauh 50 cm memerlukan lensa berkekuatan $-2$ dioptri (jarak fokus $-0{,}5$ m) agar dapat melihat objek jauh dengan jelas."
  },
  {
    name: "Kamera (Lensa Pemfokus)",
    tag: ["Optik", "Fotografi"],
    formula: "$$\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'}$$",
    variables: [
      { symbol: "$f$", meaning: "jarak fokus lensa kamera" },
      { symbol: "$s$", meaning: "jarak objek ke lensa" },
      { symbol: "$s'$", meaning: "jarak bayangan ke lensa (ke sensor)" }
    ],
    description: "Kamera memakai lensa cembung untuk membentuk bayangan nyata terbalik pada sensor atau film. Dengan mengubah jarak lensa ke sensor (memfokuskan), kamera dapat memproyeksikan objek pada berbagai jarak dengan tajam. Diafragma mengatur banyaknya cahaya yang masuk, dan waktu bukaan (shutter) mengatur lama pencahayaan.",
    example: "Lensa kamera dengan panjang fokus 50 mm saat memotret objek berjarak 2 meter memproyeksikan bayangan sekitar 51 mm di belakang lensa, tepat di posisi sensor untuk gambar tajam."
  },
  {
    name: "Serat Optik (Pemantulan Total Internal)",
    tag: ["Optik", "Telekomunikasi"],
    formula: "$$\\sin\\theta_c = \\frac{n_2}{n_1}$$",
    variables: [
      { symbol: "$\\theta_c$", meaning: "sudut kritis pemantulan total" },
      { symbol: "$n_1$", meaning: "indeks bias inti serat (core)" },
      { symbol: "$n_2$", meaning: "indeks bias lapisan luar (cladding)" }
    ],
    description: "Serat optik mentransmisikan cahaya melalui pantulan total internal di dalam serat kaca. Karena indeks bias inti lebih tinggi daripada lapisan luarnya, cahaya yang datang pada sudut cukup besar akan terpantul sempurna dan terus merambat sepanjang serat, bahkan saat serat dibengkokkan. Teknologi ini memungkinkan internet berkecepatan sangat tinggi.",
    example: "Satu helai serat optik sehalus rambut manusia dapat mentransmisikan data hingga beberapa terabit per detik, cukup untuk ratusan ribu panggilan video bersamaan."
  },
  {
    name: "Pelangi (Dispersi Cahaya)",
    tag: ["Optik", "Alam"],
    formula: "$$n = \\frac{c}{v}$$",
    variables: [
      { symbol: "$n$", meaning: "indeks bias air (berbeda untuk setiap warna)" },
      { symbol: "$c$", meaning: "kecepatan cahaya di ruang hampa" },
      { symbol: "$v$", meaning: "kecepatan cahaya dalam air" }
    ],
    description: "Pelangi terbentuk ketika cahaya Matahari memasuki tetesan air hujan, dibiaskan, dipantulkan di bagian belakang tetesan, lalu dibiaskan lagi saat keluar. Karena setiap warna memiliki indeks bias berbeda, setiap warna dibelokkan dengan sudut yang sedikit berbeda — merah paling sedikit, ungu paling banyak — sehingga terurai menjadi spektrum warna.",
    example: "Pelangi selalu muncul di langit yang berlawanan dengan posisi Matahari, dengan sudut sekitar 42° dari titik antipode Matahari, dan urutan warnanya selalu merah di luar, ungu di dalam."
  },
  {
    name: "Cermin Spion (Pemantulan)",
    tag: ["Optik", "Otomotif"],
    formula: "$$\\theta_i = \\theta_r$$",
    variables: [
      { symbol: "$\\theta_i$", meaning: "sudut datang cahaya" },
      { symbol: "$\\theta_r$", meaning: "sudut pantul cahaya" }
    ],
    description: "Spion kendaraan menggunakan cermin datar atau cermin cembung untuk memantulkan cahaya dari belakang ke mata pengemudi. Cermin cembung dipakai karena memberikan medan pandang yang lebih luas (meskipun bayangan tampak lebih kecil). Hukum pemantulan menyatakan sudut datang sama dengan sudut pantul.",
    example: "Spion tengah pada mobil memakai cermin datar yang memberikan bayangan ukuran sebenarnya, sedangkan spion samping sering memakai cermin cembung dengan tulisan 'objects in mirror are closer than they appear'."
  },
  {
    name: "Kacamata 3D (Polarisasi)",
    tag: ["Optik", "Hiburan"],
    formula: "$$I = I_0 \\cos^2\\theta$$",
    variables: [
      { symbol: "$I$", meaning: "intensitas cahaya setelah melewati filter" },
      { symbol: "$I_0$", meaning: "intensitas cahaya awal" },
      { symbol: "$\\theta$", meaning: "sudut antara arah polarisasi filter" }
    ],
    description: "Bioskop 3D memproyeksikan dua gambar (untuk mata kiri dan kanan) dengan polarisasi berbeda. Kacamata 3D memiliki dua lensa dengan filter polarisasi yang sesuai, sehingga masing-masing mata hanya menerima gambar yang dimaksud. Otak menggabungkan dua gambar ini menjadi kesan kedalaman tiga dimensi.",
    example: "Saat menonton film 3D, kacamata dengan polarisasi vertikal di lensa kiri dan horizontal di lensa kanan memastikan mata kiri dan kanan menerima gambar yang berbeda, menciptakan efek stereoskopis."
  },
  {
    name: "Setrika Listrik (Efek Joule)",
    tag: ["Listrik", "Rumah Tangga"],
    formula: "$$P = I^2 \\cdot R$$",
    variables: [
      { symbol: "$P$", meaning: "daya panas yang dihasilkan" },
      { symbol: "$I$", meaning: "arus listrik yang mengalir" },
      { symbol: "$R$", meaning: "hambatan elemen pemanas" }
    ],
    description: "Setrika listrik menggunakan elemen pemanas dari kawat nikelin atau bahan serupa yang hambatannya tinggi. Ketika arus listrik mengalir, energi listrik diubah menjadi panas melalui efek Joule. Thermostat bimetal menjaga suhu pada tingkat yang diinginkan dengan memutus dan menyambung arus secara otomatis.",
    example: "Setrika berdaya 350 W menghasilkan panas yang cukup untuk mengeluarkan kerutan pakaian dalam hitungan detik, dengan suhu pelat diatur sekitar 100–200°C tergantung jenis kain."
  },
  {
    name: "Lampu Pijar (Filamen Berpijar)",
    tag: ["Listrik", "Pencahayaan"],
    formula: "$$P = V \\cdot I$$",
    variables: [
      { symbol: "$P$", meaning: "daya lampu" },
      { symbol: "$V$", meaning: "tegangan listrik" },
      { symbol: "$I$", meaning: "arus listrik" }
    ],
    description: "Lampu pijar mengalirkan arus listrik melalui filamen tungsten tipis. Filamen memiliki hambatan tinggi sehingga menjadi sangat panas (sekitar 2.500°C) dan memancarkan cahaya tampak. Meskipun sederhana, lampu pijar mengubah sekitar 95% energinya menjadi panas dan hanya 5% menjadi cahaya, sehingga sekarang banyak digantikan lampu LED yang lebih efisien.",
    example: "Lampu pijar 60 W yang menyala 5 jam sehari mengonsumsi energi listrik 0,3 kWh, dengan biaya bulanan sekitar 10 kali lebih besar daripada lampu LED dengan tingkat terang yang setara."
  },
  {
    name: "Sekring (Pengaman Arus Berlebih)",
    tag: ["Listrik", "Keselamatan"],
    formula: "$$I = \\frac{V}{R}$$",
    variables: [
      { symbol: "$I$", meaning: "arus yang mengalir dalam rangkaian" },
      { symbol: "$V$", meaning: "tegangan sumber" },
      { symbol: "$R$", meaning: "hambatan total rangkaian" }
    ],
    description: "Sekring berisi kawat logam tipis dengan titik leleh rendah yang dirancang untuk melebur ketika arus listrik melebihi batas aman. Peleburan ini memutus rangkaian, mencegah kebakaran atau kerusakan perangkat akibat korsleting atau beban berlebih. MCB (Miniature Circuit Breaker) modern menggunakan prinsip serupa tetapi dapat direset.",
    example: "Sekring 10 A pada instalasi rumah 220 V akan melebur jika arus melebihi 10 A, melindungi kabel dan peralatan dari kerusakan akibat hubungan pendek atau pemakaian daya berlebihan."
  },
  {
    name: "Elektromagnet (Medan Magnet dari Arus)",
    tag: ["Listrik", "Magnet"],
    formula: "$$B = \\mu_0 \\cdot n \\cdot I$$",
    variables: [
      { symbol: "$B$", meaning: "kuat medan magnet di dalam kumparan" },
      { symbol: "$\\mu_0$", meaning: "permeabilitas magnetik ruang hampa" },
      { symbol: "$n$", meaning: "jumlah lilitan per satuan panjang" },
      { symbol: "$I$", meaning: "arus listrik yang mengalir" }
    ],
    description: "Elektromagnet memanfaatkan fakta bahwa arus listrik menghasilkan medan magnet. Dengan melilitkan kawat pada inti besi dan mengalirkan arus, dihasilkan medan magnet yang jauh lebih kuat daripada magnet permanen dengan ukuran serupa. Sifatnya dapat dinyalakan dan dimatikan dengan mengontrol arus, sehingga sangat serbaguna.",
    example: "Derek di tempat pengepul besi tua menggunakan elektromagnet raksasa untuk mengangkat mobil bekas — cukup memutus arus untuk menjatuhkan muatannya."
  },
  {
    name: "Dinamo Sepeda (Induksi Elektromagnetik)",
    tag: ["Listrik", "Magnet"],
    formula: "$$\\varepsilon = -N \\frac{d\\Phi}{dt}$$",
    variables: [
      { symbol: "$\\varepsilon$", meaning: "gaya gerak listrik (GGL) induksi" },
      { symbol: "$N$", meaning: "jumlah lilitan kumparan" },
      { symbol: "$\\Phi$", meaning: "fluks magnetik" },
      { symbol: "$t$", meaning: "waktu" }
    ],
    description: "Dinamo sepeda mengubah energi gerak menjadi energi listrik melalui induksi elektromagnetik. Ketika roda berputar, magnet di dalam dinamo juga berputar di dekat kumparan, menyebabkan fluks magnetik yang menembus kumparan berubah terhadap waktu. Perubahan ini menginduksi GGL yang menyalakan lampu sepeda.",
    example: "Dinamo sepeda standar menghasilkan tegangan sekitar 6 V pada kecepatan 15 km/jam, cukup untuk menyalakan lampu depan dan belakang tanpa baterai."
  },
  {
    name: "Motor Listrik (Gaya Lorentz)",
    tag: ["Listrik", "Magnet"],
    formula: "$$F = B \\cdot I \\cdot L$$",
    variables: [
      { symbol: "$F$", meaning: "gaya pada penghantar berarus" },
      { symbol: "$B$", meaning: "kuat medan magnet" },
      { symbol: "$I$", meaning: "arus listrik" },
      { symbol: "$L$", meaning: "panjang penghantar dalam medan magnet" }
    ],
    description: "Motor listrik memanfaatkan gaya Lorentz: kawat berarus listrik yang berada dalam medan magnet akan mengalami gaya tegak lurus terhadap arus dan medan magnet. Dengan mengalirkan arus bergantian melalui kumparan yang berputar, motor menghasilkan gerak rotasi kontinu yang menggerakkan berbagai peralatan.",
    example: "Motor listrik pada kipas angin, mesin cuci, dan kendaraan listrik semuanya mengandalkan prinsip yang sama — gaya Lorentz yang mengubah energi listrik menjadi energi mekanik."
  },
  {
    name: "Transformator (Induksi Elektromagnetik)",
    tag: ["Listrik", "Magnet"],
    formula: "$$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$$",
    variables: [
      { symbol: "$V_p$", meaning: "tegangan primer" },
      { symbol: "$V_s$", meaning: "tegangan sekunder" },
      { symbol: "$N_p$", meaning: "jumlah lilitan primer" },
      { symbol: "$N_s$", meaning: "jumlah lilitan sekunder" }
    ],
    description: "Transformator mengubah tegangan AC melalui induksi elektromagnetik antara dua kumparan yang dililitkan pada inti besi yang sama. Jika lilitan sekunder lebih banyak daripada primer, tegangan naik (step-up); jika lebih sedikit, tegangan turun (step-down). Transformator hanya bekerja pada arus bolak-balik (AC), bukan DC.",
    example: "Charger ponsel berisi transformator kecil yang menurunkan tegangan 220 V dari stopkontak menjadi 5 V untuk mengisi baterai ponsel secara aman."
  },
  {
    name: "Kompas (Medan Magnet Bumi)",
    tag: ["Magnet", "Navigasi"],
    formula: "$$\\text{Jarum kompas sejajar } \\mathbf{B}_{\\text{Bumi}}$$",
    variables: [
      { symbol: "$\\mathbf{B}_{\\text{Bumi}}$", meaning: "vektor medan magnet Bumi di lokasi" }
    ],
    description: "Kompas berisi jarum magnet ringan yang bebas berputar. Karena Bumi memiliki medan magnet yang mirip dengan magnet batang raksasa, jarum kompas selalu menunjuk ke arah kutub magnet utara Bumi. Selama berabad-abad, kompas menjadi alat navigasi utama pelaut dan penjelajah.",
    example: "Meskipun GPS modern sudah umum, kompas masih menjadi perangkat wajib di kapal dan pesawat sebagai cadangan navigasi, dan digunakan oleh pendaki gunung untuk orientasi saat sinyal GPS hilang."
  },
  {
    name: "Panel Surya (Efek Fotolistrik)",
    tag: ["Fisika Modern", "Energi"],
    formula: "$$E = h \\cdot f$$",
    variables: [
      { symbol: "$E$", meaning: "energi foton cahaya" },
      { symbol: "$h$", meaning: "konstanta Planck" },
      { symbol: "$f$", meaning: "frekuensi cahaya" }
    ],
    description: "Panel surya mengubah cahaya Matahari menjadi energi listrik melalui efek fotolistrik. Foton dengan energi cukup dapat melepaskan elektron dari atom semikonduktor (biasanya silikon), menciptakan arus listrik. Sel fotovoltaik modern dapat mencapai efisiensi konversi 20–25%.",
    example: "Panel surya atap rumah dengan luas 10 m² dan efisiensi 20% dapat menghasilkan sekitar 2 kW listrik pada siang hari cerah, cukup untuk menyalakan peralatan rumah tangga dan mengisi baterai."
  },
  {
    name: "GPS (Relativitas)",
    tag: ["Fisika Modern", "Navigasi"],
    formula: "$$\\Delta t' = \\frac{\\Delta t}{\\sqrt{1 - \\frac{v^2}{c^2}}}$$",
    variables: [
      { symbol: "$\\Delta t'$", meaning: "waktu yang teramati di Bumi" },
      { symbol: "$\\Delta t$", meaning: "waktu proper di satelit" },
      { symbol: "$v$", meaning: "kecepatan satelit" },
      { symbol: "$c$", meaning: "kecepatan cahaya" }
    ],
    description: "GPS bekerja dengan mengirimkan sinyal waktu dari satelit yang mengorbit Bumi. Karena satelit bergerak cepat dan berada di medan gravitasi lebih lemah, jam atom di satelit berjalan lebih cepat sekitar 38 mikrodetik per hari dibandingkan jam di Bumi. Tanpa koreksi relativitas ini, posisi yang ditunjukkan GPS akan meleset hingga 10 kilometer setiap harinya.",
    example: "Sistem navigasi di ponsel Anda menggunakan koreksi relativistik untuk menentukan posisi dengan akurasi meter, memungkinkan aplikasi peta memberikan rute yang tepat."
  },
  {
    name: "MRI (Resonansi Magnetik)",
    tag: ["Fisika Modern", "Medis"],
    formula: "$$\\omega = \\gamma \\cdot B_0$$",
    variables: [
      { symbol: "$\\omega$", meaning: "frekuensi resonansi (Larmor)" },
      { symbol: "$\\gamma$", meaning: "rasio gyromagnetik inti atom hidrogen" },
      { symbol: "$B_0$", meaning: "kekuatan medan magnet eksternal" }
    ],
    description: "MRI (Magnetic Resonance Imaging) menggunakan medan magnet superkonduktor yang sangat kuat untuk menyelaraskan spin inti atom hidrogen dalam tubuh. Gelombang radio kemudian diberikan pada frekuensi resonansi yang tepat, dan sinyal yang dipancarkan kembali diolah menjadi gambar detail organ dalam tanpa pembedahan.",
    example: "Dokter menggunakan MRI untuk mendeteksi tumor otak atau cedera ligamen dengan resolusi tinggi, memungkinkan diagnosis dini tanpa prosedur invasif."
  },
  {
    name: "PLTN (Fisi Nuklir)",
    tag: ["Fisika Modern", "Energi"],
    formula: "$$E = \\Delta m \\cdot c^2$$",
    variables: [
      { symbol: "$E$", meaning: "energi yang dihasilkan" },
      { symbol: "$\\Delta m$", meaning: "defek massa (selisih massa sebelum dan sesudah reaksi)" },
      { symbol: "$c$", meaning: "kecepatan cahaya" }
    ],
    description: "PLTN memanfaatkan reaksi fisi nuklir, di mana inti atom uranium-235 dipecah oleh neutron menjadi inti yang lebih ringan. Proses ini melepaskan energi yang sangat besar sesuai persamaan Einstein, yang kemudian digunakan untuk memanaskan air, menghasilkan uap, dan memutar turbin pembangkit listrik.",
    example: "Satu gram uranium-235 dapat menghasilkan energi setara dengan sekitar 3 ton batu bara, menjadikan PLTN sebagai sumber energi yang sangat padat dan rendah emisi karbon."
  },
  {
    name: "Sinar-X Medis (Radiografi)",
    tag: ["Fisika Modern", "Medis"],
    formula: "$$E = h \\cdot f$$",
    variables: [
      { symbol: "$E$", meaning: "energi foton sinar-X" },
      { symbol: "$h$", meaning: "konstanta Planck" },
      { symbol: "$f$", meaning: "frekuensi sinar-X" }
    ],
    description: "Sinar-X dihasilkan ketika elektron berenergi tinggi menabrak target logam dan kehilangan energinya sebagai foton berfrekuensi sangat tinggi. Karena jaringan tubuh memiliki kerapatan berbeda (tulang menyerap lebih banyak sinar-X daripada daging lunak), detektor di balik tubuh menangkap pola kontras yang membentuk gambar rontgen, memungkinkan diagnosis tanpa pembedahan.",
    example: "Rontgen dada hanya membutuhkan dosis radiasi sekitar 0,1 mSv — setara dengan paparan alami beberapa hari — dan dapat mendeteksi pneumonia, patah tulang rusuk, atau tumor paru dalam hitungan detik."
  }
];
