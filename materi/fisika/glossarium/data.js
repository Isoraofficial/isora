const data = [
  {
    name: "Massa",
    definition: "Ukuran kelembaman (inersia) suatu benda atau jumlah materi yang terkandung dalam benda tersebut.",
    description: "Massa adalah sifat intrinsik benda yang tidak berubah di mana pun benda itu berada. Satuan SI untuk massa adalah kilogram (kg). Massa berbeda dengan berat: massa tetap sama di Bumi dan di Bulan, sedangkan berat bergantung pada percepatan gravitasi setempat. Massa diukur menggunakan neraca, bukan dinamometer. Dalam hukum II Newton, massa menjadi konstanta proporsionalitas antara gaya dan percepatan: $F = m \\cdot a$."
  },
  {
    name: "Berat",
    definition: "Gaya gravitasi yang bekerja pada suatu benda bermassa oleh benda langit (misalnya Bumi).",
    description: "Berat adalah besaran vektor yang bergantung pada massa benda dan percepatan gravitasi di tempat benda itu berada. Rumusnya adalah $w = m \\cdot g$, dengan $g$ adalah percepatan gravitasi (sekitar $9,8 \\text{ m/s}^2$ di permukaan Bumi). Satuan SI untuk berat adalah Newton (N). Berat berbeda dengan massa; berat astronot di Bulan lebih kecil karena $g$ Bulan sekitar seperenam $g$ Bumi, meskipun massanya tetap."
  },
  {
    name: "Kecepatan",
    definition: "Besaran vektor yang menyatakan perpindahan posisi benda per satuan waktu, beserta arahnya.",
    description: "Kecepatan ($v$) adalah laju perubahan posisi terhadap waktu. Berbeda dengan kelajuan yang hanya memiliki besar, kecepatan memiliki arah (vektor). Rumus kecepatan rata-rata adalah $\\bar{v} = \\frac{\\Delta s}{\\Delta t}$, dengan $\\Delta s$ adalah perpindahan dan $\\Delta t$ adalah selang waktu. Satuan SI untuk kecepatan adalah meter per detik (m/s)."
  },
  {
    name: "Percepatan",
    definition: "Laju perubahan kecepatan terhadap waktu, baik perubahan besarnya maupun arahnya.",
    description: "Percepatan ($a$) adalah besaran vektor yang menunjukkan seberapa cepat kecepatan berubah. Jika kecepatan bertambah, percepatan bernilai positif (dipercepat); jika kecepatan berkurang, percepatan bernilai negatif (diperlambat). Rumusnya adalah $a = \\frac{\\Delta v}{\\Delta t}$. Satuan SI untuk percepatan adalah meter per detik kuadrat ($\\text{m/s}^2$)."
  },
  {
    name: "Inersia (Kelembaman)",
    definition: "Kecenderungan suatu benda untuk mempertahankan keadaan geraknya (diam atau bergerak lurus beraturan) jika tidak ada gaya luar yang bekerja.",
    description: "Inersia adalah konsep yang dijelaskan oleh Hukum I Newton. Semakin besar massa suatu benda, semakin besar inersianya, sehingga semakin sulit untuk mengubah keadaan geraknya. Contoh: penumpang bus yang terdorong ke depan saat bus mengerem mendadak karena tubuh masih mempertahankan kecepatan geraknya."
  },
  {
    name: "Momentum",
    definition: "Besaran vektor yang merupakan hasil kali antara massa dan kecepatan suatu benda.",
    description: "Momentum ($p$) menyatakan ukuran kesukaran untuk menghentikan benda yang sedang bergerak. Rumusnya adalah $p = m \\cdot v$. Satuan SI-nya adalah $\\text{kg} \\cdot \\text{m/s}$. Konsep momentum sangat penting dalam analisis tumbukan, di mana total momentum sistem yang terisolasi selalu kekal (Hukum Kekekalan Momentum)."
  },
  {
    name: "Impuls",
    definition: "Perubahan momentum suatu benda yang diakibatkan oleh gaya yang bekerja dalam selang waktu tertentu.",
    description: "Impuls ($I$) adalah hasil kali gaya dengan selang waktu gaya tersebut bekerja, dan nilainya sama dengan perubahan momentum benda. Rumusnya adalah $I = F \\cdot \\Delta t = \\Delta p$. Contoh: airbag pada mobil memperpanjang waktu tumbukan ($\\Delta t$ lebih besar), sehingga gaya yang dialami penumpang ($F$) menjadi lebih kecil meskipun perubahan momentumnya sama."
  },
  {
    name: "Gaya",
    definition: "Interaksi yang dapat mengubah keadaan gerak suatu benda atau menyebabkan benda mengalami deformasi.",
    description: "Gaya ($F$) adalah besaran vektor yang memiliki besar dan arah. Satuan SI-nya adalah Newton (N). Menurut Hukum II Newton, resultan gaya pada suatu benda sama dengan massa benda dikali percepatannya ($\\sum F = m \\cdot a$). Gaya dapat berupa gaya sentuh (seperti gesekan atau gaya otot) maupun gaya tak sentuh (seperti gravitasi atau gaya magnet)."
  },
  {
    name: "Energi",
    definition: "Kemampuan untuk melakukan usaha atau menghasilkan perubahan.",
    description: "Energi adalah besaran skalar dengan satuan SI Joule (J). Energi tidak dapat diciptakan atau dimusnahkan, hanya dapat diubah dari satu bentuk ke bentuk lain (Hukum Kekekalan Energi). Bentuk-bentuk energi meliputi energi kinetik (energi gerak), energi potensial (energi posisi), energi kimia, energi listrik, dan energi nuklir."
  },
  {
    name: "Usaha",
    definition: "Besaran yang menyatakan transfer energi ketika gaya bekerja pada suatu benda sepanjang perpindahan tertentu.",
    description: "Usaha ($W$) didefinisikan sebagai hasil kali komponen gaya yang sejajar dengan perpindahan dan besar perpindahan itu sendiri. Rumusnya adalah $W = F \\cdot s \\cdot \\cos\\theta$, dengan $\\theta$ adalah sudut antara gaya dan perpindahan. Satuan SI-nya adalah Joule (J). Usaha bernilai nol jika gaya tegak lurus terhadap perpindahan atau jika tidak ada perpindahan."
  },
  {
    name: "Daya",
    definition: "Laju dilakukannya usaha atau laju transfer energi terhadap waktu.",
    description: "Daya ($P$) menyatakan seberapa cepat energi digunakan atau dihasilkan. Rumusnya adalah $P = \\frac{W}{t}$, dengan $W$ adalah usaha dan $t$ adalah waktu. Satuan SI-nya adalah Watt (W), yang setara dengan Joule per detik (J/s). Contoh: lampu 20 W menggunakan energi 20 Joule setiap detiknya."
  },
  {
    name: "Gravitasi",
    definition: "Gaya tarik-menarik yang bekerja antara semua benda bermassa di alam semesta.",
    description: "Gravitasi adalah salah satu dari empat gaya fundamental alam. Menurut Hukum Gravitasi Universal Newton, gaya tarik antara dua benda berbanding lurus dengan hasil kali massanya dan berbanding terbalik dengan kuadrat jaraknya: $F = G \\frac{m_1 m_2}{r^2}$. Konstanta $G$ bernilai sekitar $6,674 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$."
  },
  {
    name: "Gesekan",
    definition: "Gaya yang menentang gerak relatif atau kecenderungan gerak antara dua permukaan yang bersentuhan.",
    description: "Gaya gesek ($f$) bekerja sejajar dengan permukaan kontak dan berlawanan arah dengan gerak benda. Ada dua jenis utama: gesekan statis (mencegah benda mulai bergerak) dan gesekan kinetis (bekerja saat benda bergerak). Besarnya gesekan kinetis bergantung pada koefisien gesek ($\\mu$) dan gaya normal ($N$): $f_k = \\mu_k \\cdot N$."
  },
  {
    name: "Torsi",
    definition: "Besaran yang menyatakan kecenderungan suatu gaya untuk memutar benda terhadap suatu sumbu putar.",
    description: "Torsi ($\\tau$) sering disebut momen gaya. Rumusnya adalah $\\tau = r \\cdot F \\cdot \\sin\\theta$, dengan $r$ adalah jarak dari sumbu putar ke titik kerja gaya, $F$ adalah gaya, dan $\\theta$ adalah sudut antara vektor $r$ dan $F$. Satuan SI-nya adalah Newton meter (N·m). Semakin jauh titik kerja gaya dari sumbu putar, semakin besar torsi yang dihasilkan."
  },
  {
    name: "Momen Inersia",
    definition: "Ukuran kelembaman suatu benda terhadap perubahan gerak rotasinya, yang bergantung pada distribusi massa terhadap sumbu putar.",
    description: "Momen inersia ($I$) adalah analog rotasi dari massa dalam gerak lurus. Semakin besar momen inersia suatu benda, semakin sulit benda tersebut untuk diputar atau dihentikan putarannya. Nilainya bergantung pada massa dan bagaimana massa itu terdistribusi terhadap sumbu rotasi. Contoh: roda gila dengan massa terkonsentrasi di tepi memiliki momen inersia lebih besar daripada silinder pejal bermassa sama."
  },
  {
    name: "Tekanan",
    definition: "Besaran yang menyatakan gaya yang bekerja per satuan luas permukaan.",
    description: "Tekanan ($P$) didefinisikan sebagai gaya ($F$) yang bekerja tegak lurus pada suatu luas area ($A$). Rumusnya adalah $P = \\frac{F}{A}$. Satuan SI-nya adalah Pascal (Pa), yang setara dengan $1 \\text{ N/m}^2$. Tekanan berbanding lurus dengan gaya dan berbanding terbalik dengan luas area. Contoh: pisau yang tajam (luas kecil) menghasilkan tekanan lebih besar sehingga mudah memotong."
  },
  {
    name: "Massa Jenis",
    definition: "Besaran yang menyatakan massa suatu zat per satuan volumenya.",
    description: "Massa jenis atau densitas ($\\rho$) menunjukkan seberapa padat materi dalam suatu zat. Rumusnya adalah $\\rho = \\frac{m}{V}$, dengan $m$ adalah massa dan $V$ adalah volume. Satuan SI-nya adalah $\\text{kg/m}^3$. Massa jenis air sekitar $1000 \\text{ kg/m}^3$. Benda yang massa jenisnya lebih kecil dari air akan terapung, sedangkan yang lebih besar akan tenggelam."
  },
  {
    name: "Viskositas",
    definition: "Ukuran kekentalan fluida atau hambatan internal fluida terhadap aliran.",
    description: "Viskositas ($\\eta$) menggambarkan seberapa sulit suatu fluida mengalir. Fluida dengan viskositas tinggi seperti madu mengalir lambat, sedangkan fluida dengan viskositas rendah seperti air mengalir cepat. Satuan SI-nya adalah Pascal sekon (Pa·s). Viskositas cairan menurun saat suhu naik, sedangkan viskositas gas meningkat saat suhu naik."
  },
  {
    name: "Tegangan Permukaan",
    definition: "Kecenderungan permukaan zat cair untuk menyusut dan berperilaku seperti selaput elastis karena gaya kohesi antar molekul.",
    description: "Tegangan permukaan ($\\gamma$) terjadi karena molekul di permukaan cairan hanya ditarik oleh molekul di bawahnya, menciptakan gaya netto ke dalam. Satuan SI-nya adalah N/m. Fenomena ini menjelaskan mengapa serangga dapat berjalan di atas air dan mengapa tetesan air berbentuk bulat. Sabun menurunkan tegangan permukaan air sehingga air dapat meresap ke dalam serat kain."
  },
  {
    name: "Suhu",
    definition: "Besaran yang menyatakan derajat panas atau dingin suatu benda, yang secara mikroskopis terkait dengan energi kinetik rata-rata partikel penyusunnya.",
    description: "Suhu ($T$) adalah besaran skalar yang diukur menggunakan termometer. Satuan SI-nya adalah Kelvin (K). Dalam fisika, suhu absolut (Kelvin) selalu digunakan karena 0 K adalah suhu terendah yang mungkin (nol absolut, sekitar -273,15°C), di mana partikel berhenti bergerak secara termal. Skala lain yang umum adalah Celsius (°C) dan Fahrenheit (°F)."
  },
  {
    name: "Kalor",
    definition: "Energi panas yang ditransfer antara dua sistem atau benda karena adanya perbedaan suhu.",
    description: "Kalor ($Q$) adalah energi yang berpindah, bukan energi yang dimiliki benda. Kalor selalu mengalir secara spontan dari benda bersuhu tinggi ke benda bersuhu rendah. Banyaknya kalor yang dibutuhkan untuk mengubah suhu benda dirumuskan sebagai $Q = m \\cdot c \\cdot \\Delta T$, dengan $c$ adalah kalor jenis. Satuan SI-nya adalah Joule (J)."
  },
  {
    name: "Kalor Jenis",
    definition: "Jumlah kalor yang dibutuhkan untuk menaikkan suhu 1 kg suatu zat sebesar 1 Kelvin.",
    description: "Kalor jenis ($c$) adalah sifat karakteristik setiap zat. Satuan SI-nya adalah $\\text{J/(kg}\\cdot\\text{K)}$. Air memiliki kalor jenis yang sangat tinggi (sekitar $4184 \\text{ J/(kg}\\cdot\\text{K)}$), yang berarti air membutuhkan banyak kalor untuk dipanaskan dan melepaskan banyak kalor saat mendingin. Ini sebabnya air digunakan sebagai pendingin mesin."
  },
  {
    name: "Entropi",
    definition: "Besaran termodinamika yang menyatakan tingkat ketidakteraturan atau keacakan suatu sistem.",
    description: "Entropi ($S$) adalah ukuran dari berapa banyak cara mikroskopis partikel dapat disusun untuk menghasilkan keadaan makroskopis yang sama. Hukum II Termodinamika menyatakan bahwa entropi total alam semesta selalu meningkat dalam proses spontan ($\\Delta S_{universe} \\geq 0$). Satuan SI-nya adalah J/K. Entropi menjelaskan 'panah waktu' dalam proses fisika."
  },
  {
    name: "Konduksi",
    definition: "Perpindahan kalor melalui suatu medium tanpa disertai perpindahan partikel medium tersebut.",
    description: "Konduksi terjadi ketika atom atau molekul yang bergetar (lebih panas) menumbuk atom tetangganya, mentransfer energi kinetik. Logam adalah konduktor yang sangat baik karena elektron bebasnya dapat mentransfer energi dengan cepat. Laju konduksi bergantung pada konduktivitas termal material, luas penampang, ketebalan, dan perbedaan suhu."
  },
  {
    name: "Konveksi",
    definition: "Perpindahan kalor melalui fluida (cair atau gas) yang disertai dengan perpindahan partikel fluida itu sendiri.",
    description: "Konveksi terjadi karena perbedaan massa jenis fluida akibat perbedaan suhu. Fluida panas memuai, menjadi kurang padat, sehingga naik. Fluida dingin yang lebih padat turun mengisi ruang tersebut, membentuk siklus konveksi. Contoh: air yang mendidih, angin laut dan angin darat, serta sistem pemanas ruangan."
  },
  {
    name: "Radiasi",
    definition: "Perpindahan kalor dalam bentuk gelombang elektromagnetik tanpa memerlukan medium perantara.",
    description: "Radiasi termal dipancarkan oleh semua benda yang suhunya di atas nol absolut. Berbeda dengan konduksi dan konveksi, radiasi dapat merambat melalui ruang hampa, itulah sebabnya kita merasakan panas Matahari di Bumi. Laju radiasi dijelaskan oleh Hukum Stefan-Boltzmann: $P = \\sigma A T^4$."
  },
  {
    name: "Frekuensi",
    definition: "Jumlah getaran atau siklus gelombang yang terjadi dalam satu detik.",
    description: "Frekuensi ($f$) menyatakan seberapa sering suatu peristiwa berulang per satuan waktu. Satuan SI-nya adalah Hertz (Hz), yang setara dengan satu siklus per detik. Frekuensi berbanding terbalik dengan periode ($f = 1/T$). Pada gelombang bunyi, frekuensi menentukan nada (tinggi-rendah bunyi); pada cahaya, frekuensi menentukan warna."
  },
  {
    name: "Periode",
    definition: "Waktu yang dibutuhkan untuk menyelesaikan satu siklus lengkap getaran atau gelombang.",
    description: "Periode ($T$) adalah kebalikan dari frekuensi ($T = 1/f$). Satuan SI-nya adalah detik (s). Contoh: jika suatu bandul berayun bolak-balik sebanyak 2 kali per detik, maka frekuensinya 2 Hz dan periodenya 0,5 detik. Periode gelombang juga bergantung pada panjang gelombang dan cepat rambatnya."
  },
  {
    name: "Panjang Gelombang",
    definition: "Jarak antara dua titik yang berurutan dan sefase pada suatu gelombang, misalnya dari puncak ke puncak.",
    description: "Panjang gelombang ($\\lambda$) dilambangkan dengan huruf Yunani lambda. Satuan SI-nya adalah meter (m). Panjang gelombang berhubungan dengan frekuensi dan cepat rambat gelombang melalui persamaan $v = f \\cdot \\lambda$. Pada spektrum cahaya tampak, panjang gelombang menentukan warna: cahaya merah memiliki panjang gelombang paling panjang (sekitar 700 nm), sedangkan ungu paling pendek (sekitar 400 nm)."
  },
  {
    name: "Amplitudo",
    definition: "Simpangan maksimum dari titik seimbang pada suatu getaran atau gelombang.",
    description: "Amplitudo menggambarkan seberapa 'besar' getaran atau gelombang tersebut. Pada gelombang bunyi, amplitudo menentukan kekuatan atau volume suara (semakin besar amplitudo, semakin keras bunyinya). Pada gelombang cahaya, amplitudo menentukan intensitas atau kecerahan. Satuan amplitudo bergantung pada jenis gelombangnya (bisa meter, tekanan, atau medan listrik)."
  },
  {
    name: "Cepat Rambat Gelombang",
    definition: "Kecepatan perambatan gelombang melalui suatu medium.",
    description: "Cepat rambat gelombang ($v$) menyatakan seberapa cepat energi gelombang berpindah dari satu titik ke titik lain. Rumusnya adalah $v = f \\cdot \\lambda$ atau $v = \\frac{\\lambda}{T}$. Cepat rambat gelombang bergantung pada sifat medium. Bunyi merambat lebih cepat di air daripada di udara, dan lebih cepat lagi di baja."
  },
  {
    name: "Indeks Bias",
    definition: "Perbandingan antara cepat rambat cahaya di ruang hampa dengan cepat rambat cahaya di dalam suatu medium.",
    description: "Indeks bias ($n$) adalah besaran tanpa satuan yang menunjukkan seberapa besar cahaya dibelokkan ketika masuk ke suatu medium. Rumusnya adalah $n = \\frac{c}{v}$, dengan $c$ adalah kecepatan cahaya di ruang hampa dan $v$ adalah kecepatan cahaya di medium. Indeks bias udara sekitar 1,00, air 1,33, dan kaca sekitar 1,5. Semakin besar indeks bias, semakin lambat cahaya merambat di medium tersebut."
  },
  {
    name: "Pemantulan",
    definition: "Peristiwa terpantulnya gelombang ketika mengenai suatu permukaan penghalang.",
    description: "Pemantulan cahaya mengikuti Hukum Snellius tentang pemantulan: sudut datang sama dengan sudut pantul ($\\theta_i = \\theta_r$), dan sinar datang, sinar pantul, serta garis normal terletak pada satu bidang. Pemantulan dapat bersifat teratur (pada permukaan rata seperti cermin) atau difus (pada permukaan kasar, menyebarkan cahaya ke segala arah)."
  },
  {
    name: "Pembiasan",
    definition: "Pembelokan arah rambat gelombang ketika melewati medium dengan kerapatan optik yang berbeda.",
    description: "Pembiasan cahaya terjadi karena perubahan kecepatan cahaya saat masuk ke medium baru. Jika cahaya bergerak dari medium kurang rapat ke lebih rapat (misalnya udara ke air), cahaya akan dibelokkan mendekati garis normal. Hubungan sudut datang dan sudut bias dinyatakan oleh Hukum Snellius: $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$."
  },
  {
    name: "Difraksi",
    definition: "Penyebaran atau pelenturan gelombang ketika melewati celah sempit atau tepi penghalang.",
    description: "Difraksi adalah fenomena khas gelombang yang menunjukkan bahwa gelombang dapat membelok di sekitar rintangan. Difraksi paling jelas teramati ketika ukuran celah sebanding dengan panjang gelombang. Contoh: bunyi dapat terdengar di tikungan meskipun sumber bunyi tidak terlihat, karena bunyi mengalami difraksi di sekitar sudut."
  },
  {
    name: "Interferensi",
    definition: "Penggabungan dua gelombang atau lebih yang bertemu di suatu titik, menghasilkan gelombang baru dengan amplitudo yang lebih besar atau lebih kecil.",
    description: "Interferensi dapat bersifat konstruktif (saling menguatkan) jika gelombang bertemu sefase, atau destruktif (saling melemahkan) jika bertemu berlawanan fase. Interferensi adalah bukti kuat bahwa cahaya adalah gelombang. Contoh: warna-warni pada gelembung sabun dan lapisan tipis minyak disebabkan oleh interferensi cahaya."
  },
  {
    name: "Polarisasi",
    definition: "Proses pembatasan arah getar gelombang transversal menjadi satu bidang tertentu.",
    description: "Polarisasi hanya terjadi pada gelombang transversal seperti cahaya. Cahaya alami memiliki getaran medan listrik ke segala arah tegak lurus arah rambat. Setelah melewati filter polarisasi, cahaya hanya memiliki getaran pada satu bidang saja. Contoh penerapan: kacamata 3D di bioskop dan filter pada kamera untuk mengurangi pantulan."
  },
  {
    name: "Muatan Listrik",
    definition: "Sifat dasar materi yang menyebabkan timbulnya gaya elektromagnetik, dapat bernilai positif atau negatif.",
    description: "Muatan listrik ($q$) adalah besaran skalar dengan satuan SI Coulomb (C). Muatan yang sejenis tolak-menolak, sedangkan muatan yang berbeda jenis tarik-menarik. Muatan elementer, yaitu muatan satu elektron atau proton, besarnya sekitar $1,602 \\times 10^{-19}$ C. Prinsip kekekalan muatan menyatakan bahwa total muatan dalam sistem tertutup selalu tetap."
  },
  {
    name: "Arus Listrik",
    definition: "Laju aliran muatan listrik melalui suatu penampang konduktor per satuan waktu.",
    description: "Arus listrik ($I$) didefinisikan sebagai jumlah muatan yang mengalir per detik: $I = \\frac{q}{t}$. Satuan SI-nya adalah Ampere (A). Secara konvensional, arah arus listrik dianggap searah aliran muatan positif, yaitu berlawanan dengan arah aliran elektron sebenarnya. Arus listrik dapat berupa arus searah (DC) atau arus bolak-balik (AC)."
  },
  {
    name: "Tegangan (Beda Potensial)",
    definition: "Perbedaan energi potensial listrik per satuan muatan antara dua titik dalam suatu rangkaian listrik.",
    description: "Tegangan ($V$) adalah 'dorongan' yang menyebabkan muatan listrik mengalir. Satuan SI-nya adalah Volt (V), yang setara dengan Joule per Coulomb (J/C). Tegangan diukur menggunakan voltmeter yang dipasang secara paralel dengan komponen yang diukur. Dalam Hukum Ohm, tegangan berbanding lurus dengan arus dan hambatan: $V = I \\cdot R$."
  },
  {
    name: "Hambatan Listrik",
    definition: "Ukuran seberapa besar suatu bahan atau komponen menolak aliran arus listrik.",
    description: "Hambatan ($R$) bergantung pada jenis bahan, panjang, dan luas penampang konduktor. Rumusnya adalah $R = \\rho \\frac{L}{A}$, dengan $\\rho$ adalah hambatan jenis bahan. Satuan SI-nya adalah Ohm ($\\Omega$). Komponen yang dirancang khusus untuk memiliki hambatan tertentu disebut resistor."
  },
  {
    name: "Medan Listrik",
    definition: "Ruang di sekitar muatan listrik di mana muatan lain akan mengalami gaya listrik.",
    description: "Medan listrik ($E$) adalah besaran vektor yang menyatakan gaya per satuan muatan uji: $E = \\frac{F}{q}$. Satuan SI-nya adalah Newton per Coulomb (N/C) atau Volt per meter (V/m). Arah medan listrik adalah arah gaya yang dialami oleh muatan uji positif. Garis-garis medan listrik selalu keluar dari muatan positif dan masuk ke muatan negatif."
  },
  {
    name: "Medan Magnet",
    definition: "Ruang di sekitar magnet atau arus listrik di mana gaya magnetik dapat dirasakan.",
    description: "Medan magnet ($B$) adalah besaran vektor dengan satuan SI Tesla (T). Medan magnet dihasilkan oleh magnet permanen atau oleh muatan listrik yang bergerak (arus listrik). Arah medan magnet di sekitar kawat berarus dapat ditentukan dengan kaidah tangan kanan. Benda yang bergerak dalam medan magnet akan mengalami gaya Lorentz: $F = q(\\mathbf{v} \\times \\mathbf{B})$."
  },
  {
    name: "Fluks Magnetik",
    definition: "Ukuran jumlah garis medan magnet yang menembus suatu luasan permukaan tertentu.",
    description: "Fluks magnetik ($\\Phi$) bergantung pada kekuatan medan magnet, luas area yang ditembus, dan sudut antara medan magnet dengan garis normal permukaan: $\\Phi = B \\cdot A \\cdot \\cos\\theta$. Satuan SI-nya adalah Weber (Wb). Perubahan fluks magnetik terhadap waktu menghasilkan gaya gerak listrik (GGL) induksi, sesuai Hukum Faraday."
  },
  {
    name: "Kapasitansi",
    definition: "Kemampuan suatu komponen (kapasitor) untuk menyimpan muatan listrik per satuan tegangan.",
    description: "Kapasitansi ($C$) didefinisikan sebagai perbandingan muatan yang tersimpan dengan tegangan: $C = \\frac{q}{V}$. Satuan SI-nya adalah Farad (F). Kapasitor menyimpan energi dalam medan listrik di antara dua pelat konduktor yang dipisahkan oleh bahan dielektrik. Energi yang tersimpan dirumuskan sebagai $E = \\frac{1}{2} C V^2$."
  },
  {
    name: "Induktansi",
    definition: "Kemampuan suatu komponen (induktor) untuk menyimpan energi dalam bentuk medan magnet ketika dialiri arus listrik.",
    description: "Induktansi ($L$) menyatakan seberapa besar GGL induksi yang dihasilkan oleh perubahan arus listrik. Satuan SI-nya adalah Henry (H). Induktor biasanya berupa kumparan kawat. Ketika arus listrik berubah, induktor melawan perubahan tersebut dengan menghasilkan GGL induksi diri. Energi yang tersimpan dirumuskan sebagai $E = \\frac{1}{2} L I^2$."
  },
  {
    name: "Foton",
    definition: "Partikel elementer yang menjadi kuantum dari cahaya dan semua bentuk radiasi elektromagnetik lainnya.",
    description: "Foton adalah paket energi diskrit yang tidak memiliki massa diam dan selalu bergerak dengan kecepatan cahaya ($c$). Energi foton berbanding lurus dengan frekuensinya: $E = hf$, di mana $h$ adalah konstanta Planck. Konsep foton diperkenalkan oleh Einstein untuk menjelaskan efek fotolistrik, dan menjadi dasar dalam fisika kuantum."
  },
  {
    name: "Kuantum",
    definition: "Jumlah energi minimum yang terlibat dalam interaksi mikroskopis, atau paket energi diskrit terkecil.",
    description: "Kata 'kuantum' (jamak: kuanta) berarti jumlah tertentu yang tidak dapat dibagi lagi. Dalam fisika kuantum, besaran seperti energi, momentum, dan momentum sudut sering kali terkuantisasi, artinya hanya dapat memiliki nilai-nilai diskrit tertentu, bukan kontinu. Konsep ini diperkenalkan oleh Max Planck pada tahun 1900 untuk menjelaskan radiasi benda hitam."
  },
  {
    name: "Relativitas",
    definition: "Teori fisika yang dikembangkan oleh Albert Einstein, menyatakan bahwa hukum fisika sama untuk semua pengamat yang bergerak dengan kecepatan konstan, dan bahwa ruang serta waktu bersifat relatif, bukan absolut.",
    description: "Ada dua teori relativitas: Relativitas Khusus (1905) yang berlaku untuk kerangka acuan inersia dan mencakup fenomena seperti dilasi waktu, kontraksi panjang, dan kesetaraan massa-energi ($E=mc^2$); dan Relativitas Umum (1915) yang menjelaskan gravitasi sebagai kelengkungan ruang-waktu oleh massa dan energi. Relativitas telah dikonfirmasi oleh banyak eksperimen dan menjadi dasar bagi teknologi seperti GPS."
  },
  {
    name: "Radioaktivitas",
    definition: "Fenomena pemancaran radiasi secara spontan oleh inti atom yang tidak stabil.",
    description: "Radioaktivitas ditemukan oleh Henri Becquerel pada tahun 1896. Inti atom yang tidak stabil akan meluruh dan memancarkan partikel atau energi dalam bentuk sinar alfa ($\\alpha$), beta ($\\beta$), atau gamma ($\\gamma$). Peluruhan ini bersifat acak dan tidak dipengaruhi oleh faktor eksternal seperti suhu atau tekanan. Laju peluruhan dinyatakan oleh waktu paruh ($T_{1/2}$)."
  },
  {
    name: "Waktu Paruh",
    definition: "Waktu yang dibutuhkan oleh sejumlah zat radioaktif untuk meluruh menjadi setengah dari jumlah semula.",
    description: "Waktu paruh ($T_{1/2}$) adalah konsep kunci dalam radioaktivitas. Setelah satu waktu paruh, jumlah inti atom yang belum meluruh tinggal 50% dari jumlah awal; setelah dua waktu paruh, tinggal 25%; dan seterusnya. Setiap isotop radioaktif memiliki waktu paruh yang khas, mulai dari fraksi detik hingga miliaran tahun. Konsep ini digunakan dalam penanggalan radiometrik, misalnya penanggalan karbon-14."
  }
];
