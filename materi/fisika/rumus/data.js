var data = [
  {
    name: "Kecepatan",
    tag: ["Mekanika"],
    formula: "$$v = \\frac{s}{t}$$",
    variables: [
      { symbol: "$v$", meaning: "kecepatan rata-rata (m/s)" },
      { symbol: "$s$", meaning: "perpindahan (m)" },
      { symbol: "$t$", meaning: "waktu tempuh (s)" }
    ],
    description: "Menghitung kecepatan rata-rata benda yang bergerak lurus dengan membagi perpindahan terhadap waktu. Kecepatan adalah besaran vektor yang menunjukkan seberapa cepat dan ke arah mana suatu benda berpindah posisi dari satu titik ke titik lain.",
    example: "Benda berpindah $120$ m ke timur dalam $8$ s: $v = \\frac{120}{8} = 15$ m/s ke timur."
  },
  {
    name: "Percepatan",
    tag: ["Mekanika"],
    formula: "$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v_t - v_0}{t}$$",
    variables: [
      { symbol: "$a$", meaning: "percepatan (m/s²)" },
      { symbol: "$v_t$", meaning: "kecepatan akhir (m/s)" },
      { symbol: "$v_0$", meaning: "kecepatan awal (m/s)" },
      { symbol: "$t$", meaning: "selang waktu (s)" }
    ],
    description: "Menyatakan laju perubahan kecepatan terhadap waktu. Nilai positif menunjukkan benda dipercepat (kecepatan bertambah), sedangkan nilai negatif menunjukkan perlambatan (kecepatan berkurang). Percepatan adalah besaran vektor yang penting dalam seluruh analisis kinematika.",
    example: "Mobil dari $0$ ke $20$ m/s dalam $5$ s: $a = \\frac{20 - 0}{5} = 4$ m/s²."
  },
  {
    name: "Gerak Lurus Berubah Beraturan (GLBB)",
    tag: ["Mekanika"],
    formula: "$$v_t = v_0 + a \\cdot t, \\quad s = v_0 t + \\tfrac{1}{2} a t^2$$",
    variables: [
      { symbol: "$v_t$", meaning: "kecepatan pada waktu $t$ (m/s)" },
      { symbol: "$v_0$", meaning: "kecepatan awal (m/s)" },
      { symbol: "$a$", meaning: "percepatan konstan (m/s²)" },
      { symbol: "$s$", meaning: "jarak tempuh (m)" },
      { symbol: "$t$", meaning: "waktu tempuh (s)" }
    ],
    description: "Menghitung kecepatan dan jarak benda yang bergerak dengan percepatan konstan. Rumus ini adalah fondasi dari banyak aplikasi fisika, mulai dari analisis gerak kendaraan hingga perhitungan lintasan roket.",
    example: "Mobil $v_0 = 5$ m/s, $a = 2$ m/s², $t = 4$ s: $v_t = 5 + 2(4) = 13$ m/s, $s = 5(4) + \\tfrac{1}{2}(2)(16) = 20 + 16 = 36$ m."
  },
  {
    name: "Gerak Jatuh Bebas",
    tag: ["Mekanika"],
    formula: "$$h = \\tfrac{1}{2} g t^2, \\quad v_t = g t$$",
    variables: [
      { symbol: "$h$", meaning: "ketinggian jatuh (m)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" },
      { symbol: "$t$", meaning: "waktu jatuh (s)" },
      { symbol: "$v_t$", meaning: "kecepatan saat $t$ (m/s)" }
    ],
    description: "Kasus khusus GLBB dengan kecepatan awal nol dan percepatan sama dengan gravitasi. Berlaku bila gesekan udara diabaikan, seperti pada percobaan tabung vakum atau benda jatuh dari ketinggian kecil.",
    example: "Benda jatuh $2$ s dari diam ($g = 10$ m/s²): $h = \\tfrac{1}{2}(10)(4) = 20$ m, $v_t = 10 \\cdot 2 = 20$ m/s."
  },
  {
    name: "Gerak Parabola (Posisi)",
    tag: ["Mekanika"],
    formula: "$$x = v_0 \\cos\\theta \\cdot t, \\quad y = v_0 \\sin\\theta \\cdot t - \\tfrac{1}{2} g t^2$$",
    variables: [
      { symbol: "$x$", meaning: "posisi horizontal (m)" },
      { symbol: "$y$", meaning: "posisi vertikal (m)" },
      { symbol: "$v_0$", meaning: "kecepatan awal (m/s)" },
      { symbol: "$\\theta$", meaning: "sudut elevasi terhadap horizontal" },
      { symbol: "$t$", meaning: "waktu (s)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" }
    ],
    description: "Menentukan posisi benda pada gerak parabola (gerak peluru) setiap saat. Gerak ini adalah superposisi gerak lurus beraturan pada arah horizontal dan gerak lurus berubah beraturan pada arah vertikal. Lintasannya berbentuk parabola.",
    example: "Bola ditendang $20$ m/s pada $45^\\circ$, $g = 9{,}8$ m/s², selama $1$ s: $x = 20\\cdot\\cos 45^\\circ \\cdot 1 \\approx 14{,}14$ m, $y = 20\\cdot\\sin 45^\\circ \\cdot 1 - \\tfrac{1}{2}(9{,}8)(1) \\approx 14{,}14 - 4{,}9 = 9{,}24$ m."
  },
  {
    name: "Hukum Newton I",
    tag: ["Dinamika"],
    formula: "$$\\sum F = 0 \\Rightarrow v = \\text{konstan}$$",
    variables: [
      { symbol: "$\\sum F$", meaning: "resultan gaya (N)" },
      { symbol: "$v$", meaning: "kecepatan benda (m/s)" }
    ],
    description: "Hukum kelembaman (inersia): benda akan tetap diam atau bergerak lurus dengan kecepatan konstan jika resultan gaya yang bekerja padanya nol. Hukum ini menjelaskan mengapa penumpang terdorong ke depan saat kendaraan mengerem mendadak.",
    example: "Buku di atas meja diam karena gaya normal dan gaya beratnya seimbang ($\\sum F = 0$)."
  },
  {
    name: "Hukum Newton II",
    tag: ["Dinamika"],
    formula: "$$\\sum F = m \\cdot a$$",
    variables: [
      { symbol: "$\\sum F$", meaning: "resultan gaya (N)" },
      { symbol: "$m$", meaning: "massa benda (kg)" },
      { symbol: "$a$", meaning: "percepatan benda (m/s²)" }
    ],
    description: "Hukum paling fundamental dalam dinamika: percepatan benda sebanding dengan resultan gaya dan berbanding terbalik dengan massanya. Hukum ini menjadi dasar bagi semua perhitungan gerak benda di bawah pengaruh gaya.",
    example: "Benda $4$ kg dikenai gaya $12$ N: $a = \\frac{12}{4} = 3$ m/s²."
  },
  {
    name: "Hukum Newton III",
    tag: ["Dinamika"],
    formula: "$$F_{aksi} = -F_{reaksi}$$",
    variables: [
      { symbol: "$F_{aksi}$", meaning: "gaya aksi (N)" },
      { symbol: "$F_{reaksi}$", meaning: "gaya reaksi (N)" }
    ],
    description: "Hukum aksi-reaksi: setiap gaya aksi menimbulkan gaya reaksi yang besarnya sama tetapi arahnya berlawanan. Kedua gaya bekerja pada dua benda yang berbeda, bukan pada benda yang sama.",
    example: "Peluncuran roket: gas didorong ke bawah (aksi), roket terdorong ke atas (reaksi)."
  },
  {
    name: "Gaya Gesek Kinetis",
    tag: ["Dinamika"],
    formula: "$$f_k = \\mu_k \\cdot N$$",
    variables: [
      { symbol: "$f_k$", meaning: "gaya gesek kinetis (N)" },
      { symbol: "$\\mu_k$", meaning: "koefisien gesek kinetis" },
      { symbol: "$N$", meaning: "gaya normal (N)" }
    ],
    description: "Gaya gesek yang bekerja saat benda sudah bergerak. Besarnya sebanding dengan gaya normal dan bergantung pada kekasaran kedua permukaan yang bersentuhan (koefisien gesek).",
    example: "Benda $10$ kg di lantai dengan $\\mu_k = 0{,}3$, $g = 10$: $f_k = 0{,}3 \\cdot 100 = 30$ N."
  },
  {
    name: "Gaya Sentripetal",
    tag: ["Dinamika"],
    formula: "$$F_s = \\frac{m \\cdot v^2}{r}$$",
    variables: [
      { symbol: "$F_s$", meaning: "gaya sentripetal (N)" },
      { symbol: "$m$", meaning: "massa benda (kg)" },
      { symbol: "$v$", meaning: "kecepatan linear (m/s)" },
      { symbol: "$r$", meaning: "jari-jari lintasan (m)" }
    ],
    description: "Gaya yang bekerja pada benda yang bergerak melingkar, selalu mengarah ke pusat lingkaran. Gaya ini tidak mengubah kelajuan benda, tetapi mengubah arah geraknya.",
    example: "Bola $0{,}5$ kg diikat tali $1$ m berputar $4$ m/s: $F_s = \\frac{0{,}5 \\cdot 16}{1} = 8$ N."
  },
  {
    name: "Gaya Gravitasi Universal",
    tag: ["Dinamika"],
    formula: "$$F = G \\frac{m_1 m_2}{r^2}$$",
    variables: [
      { symbol: "$F$", meaning: "gaya gravitasi (N)" },
      { symbol: "$G$", meaning: "konstanta gravitasi, $\\approx 6{,}674 \\times 10^{-11}$ N·m²/kg²" },
      { symbol: "$m_1, m_2$", meaning: "massa kedua benda (kg)" },
      { symbol: "$r$", meaning: "jarak antara pusat kedua benda (m)" }
    ],
    description: "Gaya tarik-menarik antara dua benda bermassa. Gaya ini berbanding lurus dengan hasil kali massa dan berbanding terbalik dengan kuadrat jarak, dan menjadi dasar bagi pemahaman gerak planet.",
    example: "Dua benda $10$ kg dan $20$ kg pada jarak $2$ m: $F = (6{,}674\\times10^{-11}) \\cdot \\frac{200}{4} \\approx 3{,}34 \\times 10^{-10}$ N."
  },
  {
    name: "Berat Benda",
    tag: ["Dinamika"],
    formula: "$$w = m \\cdot g$$",
    variables: [
      { symbol: "$w$", meaning: "berat benda (N)" },
      { symbol: "$m$", meaning: "massa benda (kg)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" }
    ],
    description: "Gaya gravitasi yang bekerja pada benda bermassa. Berat berbeda dengan massa: berat bergantung pada percepatan gravitasi di lokasi, sedangkan massa tetap di mana saja.",
    example: "Benda $60$ kg di Bumi ($g = 9{,}8$ m/s²): $w = 60 \\cdot 9{,}8 = 588$ N."
  },
  {
    name: "Momentum",
    tag: ["Momentum & Energi"],
    formula: "$$p = m \\cdot v$$",
    variables: [
      { symbol: "$p$", meaning: "momentum (kg·m/s)" },
      { symbol: "$m$", meaning: "massa benda (kg)" },
      { symbol: "$v$", meaning: "kecepatan benda (m/s)" }
    ],
    description: "Ukuran kesukaran menghentikan benda yang sedang bergerak. Momentum adalah besaran vektor yang arahnya sama dengan arah kecepatan benda.",
    example: "Bola $2$ kg bergerak $5$ m/s: $p = 2 \\cdot 5 = 10$ kg·m/s."
  },
  {
    name: "Impuls",
    tag: ["Momentum & Energi"],
    formula: "$$I = F \\cdot \\Delta t = \\Delta p$$",
    variables: [
      { symbol: "$I$", meaning: "impuls (N·s)" },
      { symbol: "$F$", meaning: "gaya (N)" },
      { symbol: "$\\Delta t$", meaning: "selang waktu (s)" },
      { symbol: "$\\Delta p$", meaning: "perubahan momentum (kg·m/s)" }
    ],
    description: "Perubahan momentum akibat gaya yang bekerja dalam selang waktu tertentu. Konsep ini menjelaskan mengapa airbag dan helm mengurangi cedera: memperpanjang waktu kontak sehingga gaya yang dialami lebih kecil.",
    example: "Bola menerima gaya $20$ N selama $0{,}5$ s: $I = 20 \\cdot 0{,}5 = 10$ N·s."
  },
  {
    name: "Hukum Kekekalan Momentum",
    tag: ["Momentum & Energi"],
    formula: "$$m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'$$",
    variables: [
      { symbol: "$m_1, m_2$", meaning: "massa benda 1 dan 2 (kg)" },
      { symbol: "$v_1, v_2$", meaning: "kecepatan sebelum tumbukan (m/s)" },
      { symbol: "$v_1', v_2'$", meaning: "kecepatan setelah tumbukan (m/s)" }
    ],
    description: "Berlaku pada sistem terisolasi (tidak ada gaya luar): total momentum sebelum dan sesudah tumbukan selalu sama. Hukum ini menjadi dasar analisis semua jenis tumbukan dan ledakan.",
    example: "Bola $2$ kg (5 m/s) menumbuk bola $3$ kg diam, setelah tumbukan keduanya bergerak bersama: $v' = \\frac{2 \\cdot 5}{2+3} = 2$ m/s."
  },
  {
    name: "Tumbukan Lenting Sempurna",
    tag: ["Momentum & Energi"],
    formula: "$$v_1' = \\frac{m_1 - m_2}{m_1 + m_2} v_1 + \\frac{2 m_2}{m_1 + m_2} v_2$$",
    variables: [
      { symbol: "$m_1, m_2$", meaning: "massa benda 1 dan 2 (kg)" },
      { symbol: "$v_1, v_2$", meaning: "kecepatan awal (m/s)" },
      { symbol: "$v_1'$", meaning: "kecepatan benda 1 setelah tumbukan (m/s)" }
    ],
    description: "Tumbukan di mana energi kinetik total kekal (tidak ada energi yang hilang menjadi panas atau deformasi). Koefisien restitusi $e = 1$. Contoh: tumbukan antar bola biliar.",
    example: "Bola $2$ kg (4 m/s) menumbuk bola $2$ kg diam secara lenting sempurna: $v_1' = 0$, $v_2' = 4$ m/s (kecepatan berpindah)."
  },
  {
    name: "Usaha",
    tag: ["Momentum & Energi"],
    formula: "$$W = F \\cdot s \\cdot \\cos\\theta$$",
    variables: [
      { symbol: "$W$", meaning: "usaha (J)" },
      { symbol: "$F$", meaning: "gaya (N)" },
      { symbol: "$s$", meaning: "perpindahan (m)" },
      { symbol: "$\\theta$", meaning: "sudut antara gaya dan perpindahan" }
    ],
    description: "Usaha terjadi ketika gaya menyebabkan perpindahan benda. Usaha maksimum saat gaya sejajar perpindahan ($\\theta = 0^\\circ$), dan nol saat gaya tegak lurus perpindahan ($\\theta = 90^\\circ$).",
    example: "Gaya $50$ N menarik benda sejauh $4$ m searah: $W = 50 \\cdot 4 \\cdot \\cos 0^\\circ = 200$ J."
  },
  {
    name: "Energi Kinetik",
    tag: ["Momentum & Energi"],
    formula: "$$E_k = \\tfrac{1}{2} m v^2$$",
    variables: [
      { symbol: "$E_k$", meaning: "energi kinetik (J)" },
      { symbol: "$m$", meaning: "massa benda (kg)" },
      { symbol: "$v$", meaning: "kecepatan benda (m/s)" }
    ],
    description: "Energi yang dimiliki benda karena geraknya. Energi kinetik sebanding dengan massa dan kuadrat kecepatan, sehingga kecepatan dua kali lipat menghasilkan energi kinetik empat kali lipat.",
    example: "Mobil $1000$ kg bergerak $20$ m/s: $E_k = \\tfrac{1}{2}(1000)(400) = 200.000$ J = $200$ kJ."
  },
  {
    name: "Energi Potensial Gravitasi",
    tag: ["Momentum & Energi"],
    formula: "$$E_p = m \\cdot g \\cdot h$$",
    variables: [
      { symbol: "$E_p$", meaning: "energi potensial (J)" },
      { symbol: "$m$", meaning: "massa benda (kg)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" },
      { symbol: "$h$", meaning: "ketinggian dari acuan (m)" }
    ],
    description: "Energi yang dimiliki benda karena posisinya dalam medan gravitasi. Semakin tinggi dan semakin berat benda, semakin besar energi potensialnya.",
    example: "Buku $2$ kg di ketinggian $5$ m ($g = 10$): $E_p = 2 \\cdot 10 \\cdot 5 = 100$ J."
  },
  {
    name: "Hukum Kekekalan Energi Mekanik",
    tag: ["Momentum & Energi"],
    formula: "$$E_{k1} + E_{p1} = E_{k2} + E_{p2}$$",
    variables: [
      { symbol: "$E_{k1}, E_{p1}$", meaning: "energi kinetik dan potensial awal (J)" },
      { symbol: "$E_{k2}, E_{p2}$", meaning: "energi kinetik dan potensial akhir (J)" }
    ],
    description: "Pada sistem tanpa gesekan atau gaya non-konservatif lainnya, total energi mekanik (kinetik + potensial) selalu kekal. Energi kinetik dapat berubah menjadi potensial dan sebaliknya, tetapi jumlahnya tetap.",
    example: "Bola jatuh dari $5$ m: di ketinggian $5$ m semua $E_p$, di tanah semua $E_k$, dengan total selalu sama."
  },
  {
    name: "Daya",
    tag: ["Momentum & Energi"],
    formula: "$$P = \\frac{W}{t}$$",
    variables: [
      { symbol: "$P$", meaning: "daya (W)" },
      { symbol: "$W$", meaning: "usaha atau energi (J)" },
      { symbol: "$t$", meaning: "waktu (s)" }
    ],
    description: "Laju dilakukannya usaha atau transfer energi. Daya menunjukkan seberapa cepat energi diubah dari satu bentuk ke bentuk lain. Satuan watt (W) sama dengan joule per detik.",
    example: "Mesin melakukan usaha $1000$ J dalam $4$ s: $P = \\frac{1000}{4} = 250$ W."
  },
  {
    name: "Kecepatan Sudut",
    tag: ["Rotasi"],
    formula: "$$\\omega = \\frac{2\\pi}{T} = 2\\pi f$$",
    variables: [
      { symbol: "$\\omega$", meaning: "kecepatan sudut (rad/s)" },
      { symbol: "$T$", meaning: "periode rotasi (s)" },
      { symbol: "$f$", meaning: "frekuensi rotasi (Hz)" }
    ],
    description: "Besar sudut yang ditempuh benda per satuan waktu pada gerak melingkar. Satu putaran penuh setara dengan $2\\pi$ radian.",
    example: "Roda berputar $2$ kali per detik: $\\omega = 2\\pi \\cdot 2 = 4\\pi \\approx 12{,}57$ rad/s."
  },
  {
    name: "Percepatan Sudut",
    tag: ["Rotasi"],
    formula: "$$\\alpha = \\frac{\\Delta\\omega}{\\Delta t}$$",
    variables: [
      { symbol: "$\\alpha$", meaning: "percepatan sudut (rad/s²)" },
      { symbol: "$\\Delta\\omega$", meaning: "perubahan kecepatan sudut (rad/s)" },
      { symbol: "$\\Delta t$", meaning: "selang waktu (s)" }
    ],
    description: "Laju perubahan kecepatan sudut terhadap waktu. Analog dengan percepatan linear, tetapi untuk gerak rotasi.",
    example: "Roda dipercepat dari diam ke $10$ rad/s dalam $2$ s: $\\alpha = \\frac{10}{2} = 5$ rad/s²."
  },
  {
    name: "Momen Inersia (Bola Pejal)",
    tag: ["Rotasi"],
    formula: "$$I = \\tfrac{2}{5} m r^2$$",
    variables: [
      { symbol: "$I$", meaning: "momen inersia (kg·m²)" },
      { symbol: "$m$", meaning: "massa bola (kg)" },
      { symbol: "$r$", meaning: "jari-jari bola (m)" }
    ],
    description: "Ukuran kelembaman benda terhadap perubahan gerak rotasi. Nilai momen inersia bergantung pada bentuk dan distribusi massa benda terhadap sumbu rotasi. Untuk bola pejal, koefisiennya $\\tfrac{2}{5}$.",
    example: "Bola pejal $2$ kg berjari-jari $0{,}5$ m: $I = \\tfrac{2}{5}(2)(0{,}25) = 0{,}2$ kg·m²."
  },
  {
    name: "Torsi",
    tag: ["Rotasi"],
    formula: "$$\\tau = r \\cdot F \\cdot \\sin\\theta$$",
    variables: [
      { symbol: "$\\tau$", meaning: "torsi (N·m)" },
      { symbol: "$r$", meaning: "jarak dari sumbu putar (m)" },
      { symbol: "$F$", meaning: "gaya (N)" },
      { symbol: "$\\theta$", meaning: "sudut antara gaya dan lengan" }
    ],
    description: "Ukuran kecenderungan gaya untuk memutar benda terhadap sumbu. Torsi maksimum saat gaya tegak lurus lengan ($\\theta = 90^\\circ$), dan nol saat gaya sejajar lengan.",
    example: "Kunci sepanjang $0{,}3$ m diberi gaya $100$ N tegak lurus: $\\tau = 0{,}3 \\cdot 100 = 30$ N·m."
  },
  {
    name: "Momentum Sudut",
    tag: ["Rotasi"],
    formula: "$$L = I \\cdot \\omega$$",
    variables: [
      { symbol: "$L$", meaning: "momentum sudut (kg·m²/s)" },
      { symbol: "$I$", meaning: "momen inersia (kg·m²)" },
      { symbol: "$\\omega$", meaning: "kecepatan sudut (rad/s)" }
    ],
    description: "Padanan rotasi dari momentum linear. Momentum sudut kekal pada sistem tanpa torsi eksternal, itulah sebabnya penari balet dapat mempercepat putarannya dengan merapatkan tangan.",
    example: "Cakram $I = 0{,}5$ kg·m² berputar $10$ rad/s: $L = 0{,}5 \\cdot 10 = 5$ kg·m²/s."
  },
  {
    name: "Tekanan Hidrostatis",
    tag: ["Fluida"],
    formula: "$$P_h = \\rho \\cdot g \\cdot h$$",
    variables: [
      { symbol: "$P_h$", meaning: "tekanan hidrostatis (Pa)" },
      { symbol: "$\\rho$", meaning: "massa jenis fluida (kg/m³)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" },
      { symbol: "$h$", meaning: "kedalaman dari permukaan (m)" }
    ],
    description: "Tekanan yang dihasilkan oleh berat kolom fluida pada kedalaman tertentu. Semakin dalam posisi dalam fluida, semakin besar tekanan yang dialami. Tekanan ini tidak bergantung pada bentuk wadah.",
    example: "Kedalaman $10$ m di air ($\\rho = 1000$, $g = 10$): $P_h = 1000 \\cdot 10 \\cdot 10 = 100.000$ Pa = $100$ kPa."
  },
  {
    name: "Hukum Pascal",
    tag: ["Fluida"],
    formula: "$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$$",
    variables: [
      { symbol: "$F_1, F_2$", meaning: "gaya pada penampang 1 dan 2 (N)" },
      { symbol: "$A_1, A_2$", meaning: "luas penampang 1 dan 2 (m²)" }
    ],
    description: "Tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah. Prinsip ini menjadi dasar sistem hidrolik seperti dongkrak dan rem kendaraan.",
    example: "Dongkrak hidrolik dengan $A_1 = 0{,}01$ m² dan $A_2 = 1$ m², diberi $F_1 = 100$ N: $F_2 = 100 \\cdot \\frac{1}{0{,}01} = 10.000$ N."
  },
  {
    name: "Hukum Archimedes",
    tag: ["Fluida"],
    formula: "$$F_a = \\rho \\cdot g \\cdot V_{tercelup}$$",
    variables: [
      { symbol: "$F_a$", meaning: "gaya apung (N)" },
      { symbol: "$\\rho$", meaning: "massa jenis fluida (kg/m³)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" },
      { symbol: "$V_{tercelup}$", meaning: "volume benda yang tercelup (m³)" }
    ],
    description: "Benda yang dicelupkan ke dalam fluida akan mengalami gaya apung ke atas sebesar berat fluida yang dipindahkannya. Menjadi dasar prinsip kapal laut dan kapal selam.",
    example: "Balok $0{,}002$ m³ tercelup seluruhnya di air ($\\rho = 1000$, $g = 10$): $F_a = 1000 \\cdot 10 \\cdot 0{,}002 = 20$ N."
  },
  {
    name: "Persamaan Kontinuitas",
    tag: ["Fluida"],
    formula: "$$A_1 v_1 = A_2 v_2$$",
    variables: [
      { symbol: "$A_1, A_2$", meaning: "luas penampang 1 dan 2 (m²)" },
      { symbol: "$v_1, v_2$", meaning: "kecepatan aliran di 1 dan 2 (m/s)" }
    ],
    description: "Menyatakan bahwa laju aliran massa fluida tak termampatkan selalu konstan: jika penampang menyempit, kecepatan aliran bertambah, dan sebaliknya. Menjelaskan mengapa air dari selang yang dipencet keluar lebih deras.",
    example: "Pipa $A_1 = 0{,}1$ m² dengan $v_1 = 2$ m/s menyempit ke $A_2 = 0{,}05$ m²: $v_2 = 2 \\cdot \\frac{0{,}1}{0{,}05} = 4$ m/s."
  },
  {
    name: "Persamaan Bernoulli",
    tag: ["Fluida"],
    formula: "$$P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan}$$",
    variables: [
      { symbol: "$P$", meaning: "tekanan fluida (Pa)" },
      { symbol: "$\\rho$", meaning: "massa jenis fluida (kg/m³)" },
      { symbol: "$v$", meaning: "kecepatan aliran (m/s)" },
      { symbol: "$g$", meaning: "percepatan gravitasi (m/s²)" },
      { symbol: "$h$", meaning: "ketinggian (m)" }
    ],
    description: "Prinsip kekekalan energi pada fluida bergerak: di tempat yang kecepatan alirannya tinggi, tekanannya lebih rendah. Menjadi dasar prinsip gaya angkat sayap pesawat dan penyemprot parfum.",
    example: "Sayap pesawat: udara di atas mengalir lebih cepat, sehingga tekanan di atas lebih rendah dan menghasilkan gaya angkat ke atas."
  },
  {
    name: "Kalor",
    tag: ["Termodinamika"],
    formula: "$$Q = m \\cdot c \\cdot \\Delta T$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor (J)" },
      { symbol: "$m$", meaning: "massa zat (kg)" },
      { symbol: "$c$", meaning: "kalor jenis zat (J/(kg·K))" },
      { symbol: "$\\Delta T$", meaning: "perubahan suhu (K)" }
    ],
    description: "Banyaknya kalor yang dibutuhkan atau dilepaskan untuk mengubah suhu suatu zat. Setiap zat memiliki kalor jenis khas; air memiliki kalor jenis tinggi sehingga sukar dipanaskan dan sukar didinginkan.",
    example: "Memanaskan $2$ kg air ($c = 4200$ J/(kg·K)) dari $20$ ke $70$°C: $Q = 2 \\cdot 4200 \\cdot 50 = 420.000$ J = $420$ kJ."
  },
  {
    name: "Kalor Lebur",
    tag: ["Termodinamika"],
    formula: "$$Q = m \\cdot L_f$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor lebur (J)" },
      { symbol: "$m$", meaning: "massa zat (kg)" },
      { symbol: "$L_f$", meaning: "kalor lebur spesifik (J/kg)" }
    ],
    description: "Kalor yang dibutuhkan untuk mengubah wujud zat dari padat menjadi cair pada titik leburnya, tanpa perubahan suhu. Untuk es, $L_f \\approx 334.000$ J/kg.",
    example: "Meleburkan $0{,}5$ kg es pada $0$°C: $Q = 0{,}5 \\cdot 334.000 = 167.000$ J = $167$ kJ."
  },
  {
    name: "Kalor Uap",
    tag: ["Termodinamika"],
    formula: "$$Q = m \\cdot L_v$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor uap (J)" },
      { symbol: "$m$", meaning: "massa zat (kg)" },
      { symbol: "$L_v$", meaning: "kalor uap spesifik (J/kg)" }
    ],
    description: "Kalor yang dibutuhkan untuk mengubah wujud zat dari cair menjadi gas pada titik didihnya, tanpa perubahan suhu. Untuk air, $L_v \\approx 2.260.000$ J/kg.",
    example: "Menguapkan $0{,}2$ kg air pada $100$°C: $Q = 0{,}2 \\cdot 2.260.000 = 452.000$ J = $452$ kJ."
  },
  {
    name: "Hukum Boyle",
    tag: ["Termodinamika"],
    formula: "$$P_1 V_1 = P_2 V_2$$",
    variables: [
      { symbol: "$P_1, P_2$", meaning: "tekanan awal dan akhir (Pa)" },
      { symbol: "$V_1, V_2$", meaning: "volume awal dan akhir (m³)" }
    ],
    description: "Pada suhu konstan, tekanan gas berbanding terbalik dengan volumenya. Jika volume diperkecil, tekanan bertambah, dan sebaliknya. Menjelaskan prinsip kerja pompa dan kompresor.",
    example: "Gas $2$ L pada $1$ atm dimampatkan ke $0{,}5$ L (suhu tetap): $P_2 = \\frac{1 \\cdot 2}{0{,}5} = 4$ atm."
  },
  {
    name: "Hukum Charles",
    tag: ["Termodinamika"],
    formula: "$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$$",
    variables: [
      { symbol: "$V_1, V_2$", meaning: "volume awal dan akhir (m³)" },
      { symbol: "$T_1, T_2$", meaning: "suhu absolut awal dan akhir (K)" }
    ],
    description: "Pada tekanan konstan, volume gas berbanding lurus dengan suhu absolutnya. Jika gas dipanaskan, volumenya bertambah. Suhu harus dalam Kelvin.",
    example: "Gas $300$ K bervolume $2$ L dipanaskan ke $600$ K: $V_2 = 2 \\cdot \\frac{600}{300} = 4$ L."
  },
  {
    name: "Hukum I Termodinamika",
    tag: ["Termodinamika"],
    formula: "$$\\Delta U = Q - W$$",
    variables: [
      { symbol: "$\\Delta U$", meaning: "perubahan energi dalam (J)" },
      { symbol: "$Q$", meaning: "kalor yang diserap sistem (J)" },
      { symbol: "$W$", meaning: "kerja yang dilakukan sistem (J)" }
    ],
    description: "Hukum kekekalan energi untuk sistem termodinamika: perubahan energi dalam sistem sama dengan kalor yang masuk dikurangi kerja yang dilakukan sistem. Menjadi dasar analisis mesin kalor dan sistem energi.",
    example: "Gas menyerap $500$ J kalor dan melakukan kerja $200$ J: $\\Delta U = 500 - 200 = 300$ J."
  },
  {
    name: "Efisiensi Mesin Carnot",
    tag: ["Termodinamika"],
    formula: "$$\\eta = 1 - \\frac{T_c}{T_h}$$",
    variables: [
      { symbol: "$\\eta$", meaning: "efisiensi mesin (tanpa satuan)" },
      { symbol: "$T_c$", meaning: "suhu reservoir dingin (K)" },
      { symbol: "$T_h$", meaning: "suhu reservoir panas (K)" }
    ],
    description: "Efisiensi maksimum teoretis mesin kalor yang bekerja antara dua reservoir suhu. Tidak ada mesin nyata yang dapat melebihi efisiensi Carnot. Suhu harus dalam Kelvin.",
    example: "Mesin bekerja antara $500$ K dan $300$ K: $\\eta = 1 - \\frac{300}{500} = 0{,}4 = 40\\%$."
  },
  {
    name: "Frekuensi dan Periode",
    tag: ["Gelombang & Bunyi"],
    formula: "$$f = \\frac{1}{T}$$",
    variables: [
      { symbol: "$f$", meaning: "frekuensi (Hz)" },
      { symbol: "$T$", meaning: "periode (s)" }
    ],
    description: "Frekuensi adalah jumlah getaran per detik, sedangkan periode adalah waktu untuk satu getaran penuh. Keduanya berbanding terbalik.",
    example: "Getaran dengan periode $0{,}25$ s: $f = \\frac{1}{0{,}25} = 4$ Hz."
  },
  {
    name: "Cepat Rambat Gelombang",
    tag: ["Gelombang & Bunyi"],
    formula: "$$v = f \\cdot \\lambda$$",
    variables: [
      { symbol: "$v$", meaning: "cepat rambat gelombang (m/s)" },
      { symbol: "$f$", meaning: "frekuensi (Hz)" },
      { symbol: "$\\lambda$", meaning: "panjang gelombang (m)" }
    ],
    description: "Kecepatan perambatan gelombang melalui medium. Bergantung pada sifat medium (bukan frekuensi). Bunyi merambat lebih cepat di air daripada di udara.",
    example: "Gelombang $50$ Hz dengan panjang gelombang $4$ m: $v = 50 \\cdot 4 = 200$ m/s."
  },
  {
    name: "Efek Doppler (Bunyi)",
    tag: ["Gelombang & Bunyi"],
    formula: "$$f' = f \\cdot \\frac{v \\pm v_p}{v \\mp v_s}$$",
    variables: [
      { symbol: "$f'$", meaning: "frekuensi yang didengar pengamat (Hz)" },
      { symbol: "$f$", meaning: "frekuensi sumber (Hz)" },
      { symbol: "$v$", meaning: "cepat rambat bunyi di udara (m/s)" },
      { symbol: "$v_p$", meaning: "kecepatan pengamat (m/s)" },
      { symbol: "$v_s$", meaning: "kecepatan sumber (m/s)" }
    ],
    description: "Perubahan frekuensi bunyi yang diterima pengamat karena gerak relatif antara sumber dan pengamat. Frekuensi terdengar lebih tinggi saat saling mendekat dan lebih rendah saat saling menjauh. Tanda atas dipakai saat saling mendekat.",
    example: "Ambulans $340$ Hz mendekat $34$ m/s (bunyi $340$ m/s, pengamat diam): $f' = 340 \\cdot \\frac{340}{340 - 34} \\approx 378$ Hz."
  },
  {
    name: "Hukum Snellius",
    tag: ["Optik"],
    formula: "$$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$$",
    variables: [
      { symbol: "$n_1, n_2$", meaning: "indeks bias medium 1 dan 2" },
      { symbol: "$\\theta_1$", meaning: "sudut datang" },
      { symbol: "$\\theta_2$", meaning: "sudut bias" }
    ],
    description: "Hukum pembiasan cahaya ketika melewati dua medium berbeda indeks bias. Jika cahaya dari medium kurang rapat ke lebih rapat, sinar dibelokkan mendekati garis normal, dan sebaliknya.",
    example: "Cahaya dari udara ($n = 1$) ke air ($n = 1{,}33$) dengan sudut $30^\\circ$: $\\sin\\theta_2 = \\frac{1 \\cdot 0{,}5}{1{,}33} \\approx 0{,}376$, sehingga $\\theta_2 \\approx 22^\\circ$."
  },
  {
    name: "Persamaan Lensa Tipis",
    tag: ["Optik"],
    formula: "$$\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'}$$",
    variables: [
      { symbol: "$f$", meaning: "jarak fokus lensa (m)" },
      { symbol: "$s$", meaning: "jarak benda ke lensa (m)" },
      { symbol: "$s'$", meaning: "jarak bayangan ke lensa (m)" }
    ],
    description: "Menghubungkan jarak benda, jarak bayangan, dan jarak fokus lensa tipis. Berlaku untuk lensa cembung (f positif) dan lensa cekung (f negatif). Bayangan nyata jika $s' > 0$, maya jika $s' < 0$.",
    example: "Benda $30$ cm di depan lensa cembung $f = 10$ cm: $\\frac{1}{s'} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}$, sehingga $s' = 15$ cm."
  },
  {
    name: "Kekuatan Lensa",
    tag: ["Optik"],
    formula: "$$P = \\frac{1}{f}$$",
    variables: [
      { symbol: "$P$", meaning: "kekuatan lensa (dioptri)" },
      { symbol: "$f$", meaning: "jarak fokus lensa (m)" }
    ],
    description: "Ukuran kemampuan lensa membelokkan cahaya. Lensa cembung memiliki kekuatan positif, lensa cekung negatif. Satuan dioptri sama dengan kebalikan meter.",
    example: "Lensa dengan jarak fokus $0{,}5$ m: $P = \\frac{1}{0{,}5} = 2$ dioptri."
  },
  {
    name: "Hukum Ohm",
    tag: ["Listrik & Magnet"],
    formula: "$$V = I \\cdot R$$",
    variables: [
      { symbol: "$V$", meaning: "tegangan listrik (V)" },
      { symbol: "$I$", meaning: "arus listrik (A)" },
      { symbol: "$R$", meaning: "hambatan listrik (Ω)" }
    ],
    description: "Arus listrik yang mengalir melalui konduktor berbanding lurus dengan tegangan dan berbanding terbalik dengan hambatannya. Menjadi dasar seluruh analisis rangkaian listrik.",
    example: "Resistor $10$ Ω diberi tegangan $20$ V: $I = \\frac{20}{10} = 2$ A."
  },
  {
    name: "Hukum Coulomb",
    tag: ["Listrik & Magnet"],
    formula: "$$F = k \\frac{|q_1 q_2|}{r^2}$$",
    variables: [
      { symbol: "$F$", meaning: "gaya Coulomb (N)" },
      { symbol: "$k$", meaning: "konstanta Coulomb, $\\approx 9 \\times 10^9$ N·m²/C²" },
      { symbol: "$q_1, q_2$", meaning: "besar muatan (C)" },
      { symbol: "$r$", meaning: "jarak antara kedua muatan (m)" }
    ],
    description: "Gaya tarik atau tolak antara dua muatan listrik. Sebanding dengan hasil kali muatan dan berbanding terbalik dengan kuadrat jarak, mirip dengan Hukum Gravitasi Newton.",
    example: "Dua muatan $2\\ \\mu\\text{C}$ dan $3\\ \\mu\\text{C}$ pada jarak $0{,}1$ m: $F = 9\\times10^9 \\cdot \\frac{6 \\times 10^{-12}}{0{,}01} = 5{,}4$ N."
  },
  {
    name: "Daya Listrik",
    tag: ["Listrik & Magnet"],
    formula: "$$P = V \\cdot I = I^2 R = \\frac{V^2}{R}$$",
    variables: [
      { symbol: "$P$", meaning: "daya listrik (W)" },
      { symbol: "$V$", meaning: "tegangan listrik (V)" },
      { symbol: "$I$", meaning: "arus listrik (A)" },
      { symbol: "$R$", meaning: "hambatan listrik (Ω)" }
    ],
    description: "Laju energi listrik yang diubah menjadi bentuk lain (panas, cahaya, gerak). Ketiga bentuk rumus setara dan dapat dipilih sesuai besaran yang diketahui.",
    example: "Lampu $220$ V dialiri arus $0{,}5$ A: $P = 220 \\cdot 0{,}5 = 110$ W."
  },
  {
    name: "Hukum Faraday",
    tag: ["Listrik & Magnet"],
    formula: "$$\\varepsilon = -N \\frac{\\Delta \\Phi}{\\Delta t}$$",
    variables: [
      { symbol: "$\\varepsilon$", meaning: "gaya gerak listrik induksi (V)" },
      { symbol: "$N$", meaning: "jumlah lilitan kumparan" },
      { symbol: "$\\Delta \\Phi$", meaning: "perubahan fluks magnetik (Wb)" },
      { symbol: "$\\Delta t$", meaning: "selang waktu (s)" }
    ],
    description: "Perubahan fluks magnetik yang menembus kumparan menghasilkan gaya gerak listrik induksi. Menjadi dasar kerja generator, transformator, dan dinamo sepeda.",
    example: "Kumparan $100$ lilitan mengalami perubahan fluks $0{,}02$ Wb dalam $0{,}1$ s: $|\\varepsilon| = 100 \\cdot \\frac{0{,}02}{0{,}1} = 20$ V."
  },
  {
    name: "Energi Kapasitor",
    tag: ["Listrik & Magnet"],
    formula: "$$E = \\tfrac{1}{2} C V^2$$",
    variables: [
      { symbol: "$E$", meaning: "energi tersimpan (J)" },
      { symbol: "$C$", meaning: "kapasitansi (F)" },
      { symbol: "$V$", meaning: "tegangan (V)" }
    ],
    description: "Energi yang tersimpan dalam medan listrik antara dua pelat kapasitor. Kapasitor menyimpan energi dan dapat melepaskannya dengan cepat, seperti pada lampu kilat kamera.",
    example: "Kapasitor $1000\\ \\mu\\text{F}$ bermuatan $12$ V: $E = \\tfrac{1}{2}(10^{-3})(144) = 0{,}072$ J."
  },
  {
    name: "Kesetaraan Massa-Energi",
    tag: ["Fisika Modern"],
    formula: "$$E = m c^2$$",
    variables: [
      { symbol: "$E$", meaning: "energi (J)" },
      { symbol: "$m$", meaning: "massa (kg)" },
      { symbol: "$c$", meaning: "kecepatan cahaya, $\\approx 3 \\times 10^8$ m/s" }
    ],
    description: "Massa dan energi adalah dua bentuk yang setara: massa dapat diubah menjadi energi dan sebaliknya. Menjadi dasar teknologi nuklir dan pemahaman reaksi inti atom.",
    example: "Massa $1$ gram diubah seluruhnya menjadi energi: $E = 0{,}001 \\cdot (3\\times 10^8)^2 = 9 \\times 10^{13}$ J — setara energi 21 kiloton TNT."
  }
];
