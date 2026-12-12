var data = [
  {
    name: "Hukum I Newton (Inersia)",
    tag: ["Mekanika Klasik"],
    meta: "Isaac Newton (1643–1727)",
    statement: "Sebuah benda akan tetap diam atau bergerak lurus dengan kecepatan konstan, kecuali jika ada gaya total yang bekerja padanya.",
    formula: "$$\\sum F = 0$$",
    description: "$\\sum F$ = resultan gaya yang bekerja pada benda (N).",
    example: "Penumpang mobil terdorong ke depan saat mobil mengerem mendadak karena tubuh cenderung mempertahankan kecepatannya."
  },
  {
    name: "Hukum II Newton",
    tag: ["Mekanika Klasik"],
    meta: "Isaac Newton (1643–1727)",
    statement: "Percepatan suatu benda berbanding lurus dengan gaya total yang bekerja padanya dan berbanding terbalik dengan massanya.",
    formula: "$$\\sum F = m \\cdot a$$",
    description: "$\\sum F$ = gaya total (N); $m$ = massa benda (kg); $a$ = percepatan (m/s²).",
    example: "Mendorong kereta belanja kosong terasa lebih ringan (percepatan lebih besar) dibandingkan mendorong kereta yang penuh barang."
  },
  {
    name: "Hukum III Newton (Aksi-Reaksi)",
    tag: ["Mekanika Klasik"],
    meta: "Isaac Newton (1643–1727)",
    statement: "Setiap gaya aksi selalu menimbulkan gaya reaksi yang besarnya sama tetapi arahnya berlawanan, dan bekerja pada dua benda yang berbeda.",
    formula: "$$F_{aksi} = -F_{reaksi}$$",
    description: "$F_{aksi}$ = gaya yang diberikan benda pertama; $F_{reaksi}$ = gaya balasan dari benda kedua.",
    example: "Saat roket menyemburkan gas ke bawah (aksi), gas tersebut mendorong roket ke atas (reaksi)."
  },
  {
    name: "Hukum Gravitasi Universal Newton",
    tag: ["Gravitasi", "Mekanika Langit"],
    meta: "Isaac Newton (1687)",
    statement: "Setiap partikel di alam semesta menarik partikel lain dengan gaya yang sebanding dengan hasil kali massa keduanya dan berbanding terbalik dengan kuadrat jarak antar pusat massanya.",
    formula: "$$F = G \\frac{m_1 m_2}{r^2}$$",
    description: "$F$ = gaya gravitasi (N); $G \\approx 6{,}674 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$ = konstanta gravitasi universal; $m_1, m_2$ = massa benda (kg); $r$ = jarak antar pusat massa (m).",
    example: "Gaya tarik Bumi pada apel bermassa $0{,}1$ kg di permukaan sekitar $1$ N, cukup untuk membuatnya jatuh."
  },
  {
    name: "Hukum Pendinginan Newton",
    tag: ["Termodinamika", "Kalor"],
    meta: "Isaac Newton (1701)",
    statement: "Laju kehilangan panas suatu benda sebanding dengan selisih antara suhu benda dan suhu lingkungan sekitarnya.",
    formula: "$$\\frac{dT}{dt} = -k(T - T_{lingkungan})$$",
    description: "$T$ = suhu benda; $T_{lingkungan}$ = suhu lingkungan; $k$ = konstanta pendinginan; $t$ = waktu.",
    example: "Kopi panas mendingin lebih cepat saat suhu awalnya tinggi; laju pendinginan melambat ketika suhu kopi mendekati suhu ruangan."
  },
  {
    name: "Hukum Hooke",
    tag: ["Elastisitas", "Mekanika"],
    meta: "Robert Hooke (1660)",
    statement: "Gaya pemulih yang diberikan pegas sebanding dengan besar perpanjangan atau pemampatan pegas, dengan arah berlawanan terhadap simpangan.",
    formula: "$$F = -k \\cdot \\Delta x$$",
    description: "$F$ = gaya pemulih (N); $k$ = konstanta pegas (N/m); $\\Delta x$ = perubahan panjang dari posisi setimbang (m).",
    example: "Pegas dengan $k = 200$ N/m yang ditarik $0{,}05$ m menghasilkan gaya pemulih sebesar $10$ N."
  },
  {
    name: "Hukum Kekekalan Momentum",
    tag: ["Mekanika Klasik"],
    meta: "Prinsip dasar mekanika",
    statement: "Total momentum suatu sistem tertutup (tanpa gaya luar) selalu kekal sebelum dan sesudah tumbukan.",
    formula: "$$m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'$$",
    description: "$m_1, m_2$ = massa benda (kg); $v_1, v_2$ = kecepatan sebelum tumbukan (m/s); $v_1', v_2'$ = kecepatan setelah tumbukan (m/s).",
    example: "Bola biliar yang menumbuk bola lain diam akan meneruskan sebagian besar momentumnya, sementara bola yang ditumbuk mulai bergerak."
  },
  {
    name: "Hukum Kekekalan Energi Mekanik",
    tag: ["Mekanika Klasik"],
    meta: "Prinsip dasar mekanika",
    statement: "Pada sistem yang hanya dipengaruhi gaya konservatif (tanpa gesekan), total energi mekanik (kinetik + potensial) selalu konstan.",
    formula: "$$E_{k1} + E_{p1} = E_{k2} + E_{p2}$$",
    description: "$E_k = \\tfrac{1}{2}mv^2$ = energi kinetik (J); $E_p = mgh$ = energi potensial gravitasi (J).",
    example: "Bola yang jatuh dari ketinggian $h$: energi potensial berkurang, energi kinetik bertambah, tetapi jumlahnya tetap."
  },
  {
    name: "Hukum Kekekalan Energi",
    tag: ["Termodinamika"],
    meta: "Julius von Mayer & James Joule (1840-an)",
    statement: "Energi tidak dapat diciptakan atau dimusnahkan, hanya dapat diubah dari satu bentuk ke bentuk lain. Total energi alam semesta selalu tetap.",
    formula: "$$\\Delta E_{total} = 0$$",
    description: "$\\Delta E_{total}$ = perubahan energi total sistem tertutup.",
    example: "Pada roller coaster, energi potensial di puncak berubah menjadi energi kinetik di dasar, dan sebaliknya, dengan total tetap (jika gesekan diabaikan)."
  },
  {
    name: "Hukum Kekekalan Massa",
    tag: ["Kimia", "Fisika"],
    meta: "Antoine Lavoisier (1789)",
    statement: "Dalam reaksi kimia tertutup, massa total zat sebelum reaksi sama dengan massa total zat setelah reaksi.",
    formula: "$$\\sum m_{reaktan} = \\sum m_{produk}$$",
    description: "$m_{reaktan}$ = massa zat sebelum reaksi; $m_{produk}$ = massa zat hasil reaksi (semua dalam kg atau gram).",
    example: "$4$ gram hidrogen bereaksi dengan $32$ gram oksigen menghasilkan $36$ gram air."
  },
  {
    name: "Hukum Kekekalan Muatan Listrik",
    tag: ["Listrik"],
    meta: "Benjamin Franklin (1747), Charles du Fay",
    statement: "Total muatan listrik dalam sistem tertutup selalu konstan. Muatan tidak dapat diciptakan atau dimusnahkan, hanya dipindahkan dari satu benda ke benda lain.",
    formula: "$$\\sum q_{awal} = \\sum q_{akhir}$$",
    description: "$q$ = muatan listrik (C).",
    example: "Menggosok balon dengan kain memindahkan elektron dari kain ke balon: balon bermuatan negatif, kain bermuatan positif dengan besar muatan yang sama."
  },
  {
    name: "Hukum I Termodinamika",
    tag: ["Termodinamika"],
    meta: "Rudolf Clausius (1850)",
    statement: "Perubahan energi dalam suatu sistem tertutup sama dengan kalor yang ditambahkan ke sistem dikurangi kerja yang dilakukan sistem terhadap lingkungannya.",
    formula: "$$\\Delta U = Q - W$$",
    description: "$\\Delta U$ = perubahan energi dalam (J); $Q$ = kalor yang masuk ke sistem (J); $W$ = kerja yang dilakukan sistem (J).",
    example: "Gas menyerap $500$ J kalor dan melakukan kerja $200$ J, sehingga energi dalamnya bertambah $300$ J."
  },
  {
    name: "Hukum II Termodinamika",
    tag: ["Termodinamika", "Entropi"],
    meta: "Rudolf Clausius & Lord Kelvin (1850-an)",
    statement: "Total entropi sistem terisolasi tidak pernah menurun; proses spontan selalu meningkatkan entropi alam semesta, dan tidak ada mesin kalor yang dapat mencapai efisiensi 100%.",
    formula: "$$\\Delta S_{semesta} \\geq 0$$",
    description: "$\\Delta S_{semesta}$ = perubahan entropi total alam semesta (J/K).",
    example: "Panas mengalir spontan dari benda panas ke benda dingin, tidak pernah sebaliknya tanpa bantuan luar."
  },
  {
    name: "Hukum III Termodinamika",
    tag: ["Termodinamika"],
    meta: "Walther Nernst (1906)",
    statement: "Entropi suatu kristal sempurna pada suhu nol absolut adalah nol; tidak mungkin mendinginkan sistem hingga tepat 0 K dalam jumlah langkah berhingga.",
    formula: "$$\\lim_{T \\to 0} S = 0$$",
    description: "$S$ = entropi (J/K); $T$ = suhu absolut (K).",
    example: "Pendinginan menuju 0 K membutuhkan langkah tak hingga, sehingga nol absolut tidak dapat dicapai secara eksperimental."
  },
  {
    name: "Hukum Boyle",
    tag: ["Termodinamika", "Gas"],
    meta: "Robert Boyle (1662)",
    statement: "Pada suhu tetap, tekanan gas berbanding terbalik dengan volumenya.",
    formula: "$$P_1 V_1 = P_2 V_2$$",
    description: "$P$ = tekanan (Pa); $V$ = volume (m³); $T$ = konstan.",
    example: "Gas $2$ L pada $1$ atm dimampatkan menjadi $0{,}5$ L (suhu tetap) → tekanan menjadi $4$ atm."
  },
  {
    name: "Hukum Charles",
    tag: ["Termodinamika", "Gas"],
    meta: "Jacques Charles (1787) & Joseph Louis Gay-Lussac (1802)",
    statement: "Pada tekanan tetap, volume gas berbanding lurus dengan suhu absolutnya.",
    formula: "$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$$",
    description: "$V$ = volume (m³); $T$ = suhu absolut (K); $P$ = konstan.",
    example: "Gas pada $300$ K dengan volume $2$ L dipanaskan ke $600$ K → volume menjadi $4$ L."
  },
  {
    name: "Hukum Gay-Lussac",
    tag: ["Termodinamika", "Gas"],
    meta: "Joseph Louis Gay-Lussac (1809)",
    statement: "Pada volume tetap, tekanan gas berbanding lurus dengan suhu absolutnya.",
    formula: "$$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$$",
    description: "$P$ = tekanan (Pa); $T$ = suhu absolut (K); $V$ = konstan.",
    example: "Ban mobil yang dipanaskan dari $300$ K ke $350$ K (volume tetap) mengalami kenaikan tekanan sekitar $17\\%$."
  },
  {
    name: "Hukum Avogadro",
    tag: ["Termodinamika", "Gas"],
    meta: "Amedeo Avogadro (1811)",
    statement: "Pada suhu dan tekanan yang sama, gas-gas dengan volume sama mengandung jumlah molekul yang sama.",
    formula: "$$\\frac{V_1}{n_1} = \\frac{V_2}{n_2}$$",
    description: "$V$ = volume (m³); $n$ = jumlah mol gas.",
    example: "$22{,}4$ L gas apa pun pada STP ($0°$C, $1$ atm) mengandung $1$ mol molekul ($6{,}022 \\times 10^{23}$)."
  },
  {
    name: "Hukum Gas Ideal",
    tag: ["Termodinamika", "Gas"],
    meta: "Émile Clapeyron (1834)",
    statement: "Persamaan yang menggabungkan Hukum Boyle, Charles, dan Avogadro: tekanan × volume = jumlah mol × konstanta gas × suhu absolut.",
    formula: "$$PV = nRT$$",
    description: "$P$ = tekanan (Pa); $V$ = volume (m³); $n$ = jumlah mol; $R \\approx 8{,}314\\ \\text{J/(mol}\\cdot\\text{K)}$; $T$ = suhu absolut (K).",
    example: "$1$ mol gas ideal pada $273$ K dan $1$ atm menempati volume sekitar $22{,}4$ L."
  },
  {
    name: "Hukum Pascal",
    tag: ["Mekanika Fluida"],
    meta: "Blaise Pascal (1653)",
    statement: "Tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah di dalam fluida.",
    formula: "$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$$",
    description: "$F$ = gaya (N); $A$ = luas penampang (m²).",
    example: "Dongkrak hidrolik dengan rasio luas penampang $1{:}100$ dapat mengangkat beban $100$ kali lebih besar daripada gaya yang diberikan."
  },
  {
    name: "Hukum Archimedes",
    tag: ["Mekanika Fluida"],
    meta: "Archimedes (c. 250 SM)",
    statement: "Benda yang dicelupkan sebagian atau seluruhnya ke dalam fluida akan mengalami gaya apung sebesar berat fluida yang dipindahkannya.",
    formula: "$$F_a = \\rho \\cdot g \\cdot V_{tercelup}$$",
    description: "$F_a$ = gaya apung (N); $\\rho$ = massa jenis fluida (kg/m³); $g$ = percepatan gravitasi (m/s²); $V_{tercelup}$ = volume benda tercelup (m³).",
    example: "Balok kayu dengan volume $0{,}001$ m³ yang tercelup sebagian di air mengalami gaya apung sebesar berat air yang dipindahkannya."
  },
  {
    name: "Hukum Stokes",
    tag: ["Mekanika Fluida"],
    meta: "George Gabriel Stokes (1851)",
    statement: "Gaya hambat yang dialami bola kecil yang bergerak lambat dalam fluida kental sebanding dengan kecepatan, jari-jari bola, dan viskositas fluida.",
    formula: "$$F_s = 6\\pi \\eta r v$$",
    description: "$F_s$ = gaya hambat Stokes (N); $\\eta$ = viskositas fluida (Pa·s); $r$ = jari-jari bola (m); $v$ = kecepatan bola (m/s).",
    example: "Butir debu halus yang jatuh di udara mengalami gaya Stokes kecil, sehingga mengendap dengan kecepatan sangat lambat."
  },
  {
    name: "Persamaan Kontinuitas",
    tag: ["Mekanika Fluida"],
    meta: "Prinsip dasar fluida",
    statement: "Laju aliran massa fluida tak termampatkan melalui pipa selalu konstan: hasil kali luas penampang dan kecepatan aliran bernilai sama di setiap titik.",
    formula: "$$A_1 v_1 = A_2 v_2$$",
    description: "$A$ = luas penampang pipa (m²); $v$ = kecepatan aliran fluida (m/s).",
    example: "Air yang mengalir dari pipa lebar ke pipa sempit akan bertambah kecepatannya, agar laju alirannya tetap sama."
  },
  {
    name: "Hukum Bernoulli",
    tag: ["Mekanika Fluida"],
    meta: "Daniel Bernoulli (1738)",
    statement: "Pada aliran fluida ideal (tak termampatkan dan tanpa gesekan), jumlah tekanan, energi kinetik per satuan volume, dan energi potensial per satuan volume selalu konstan.",
    formula: "$$P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan}$$",
    description: "$P$ = tekanan fluida (Pa); $\\rho$ = massa jenis fluida (kg/m³); $v$ = kecepatan aliran (m/s); $g$ = percepatan gravitasi (m/s²); $h$ = ketinggian (m).",
    example: "Sayap pesawat: udara di atas sayap mengalir lebih cepat sehingga tekanannya lebih rendah, menghasilkan gaya angkat ke atas."
  },
  {
    name: "Hukum Fourier (Konduksi Kalor)",
    tag: ["Termodinamika", "Kalor"],
    meta: "Joseph Fourier (1822)",
    statement: "Laju perpindahan kalor melalui bahan sebanding dengan luas penampang, gradien suhu, dan konduktivitas termal bahan, serta berbanding terbalik dengan ketebalan bahan.",
    formula: "$$\\frac{Q}{t} = \\frac{k A \\Delta T}{d}$$",
    description: "$Q/t$ = laju kalor (W); $k$ = konduktivitas termal bahan (W/(m·K)); $A$ = luas penampang (m²); $\\Delta T$ = perbedaan suhu (K); $d$ = ketebalan bahan (m).",
    example: "Panci logam ($k$ tinggi) lebih cepat panas daripada panci keramik ($k$ rendah) saat dipanaskan di atas kompor."
  },
  {
    name: "Hukum Stefan-Boltzmann",
    tag: ["Termodinamika", "Radiasi"],
    meta: "Josef Stefan (1879) & Ludwig Boltzmann (1884)",
    statement: "Total energi yang dipancarkan benda hitam per satuan luas per satuan waktu sebanding dengan pangkat empat suhu absolutnya.",
    formula: "$$P = \\sigma A T^4$$",
    description: "$P$ = daya radiasi (W); $\\sigma \\approx 5{,}67 \\times 10^{-8}\\ \\text{W/(m}^2\\cdot\\text{K}^4\\text{)}$; $A$ = luas permukaan (m²); $T$ = suhu absolut (K).",
    example: "Bintang dengan suhu dua kali suhu Matahari memancarkan energi $16$ kali lebih besar ($2^4 = 16$)."
  },
  {
    name: "Hukum Wien (Pergeseran Wien)",
    tag: ["Termodinamika", "Radiasi"],
    meta: "Wilhelm Wien (1893)",
    statement: "Panjang gelombang radiasi maksimum yang dipancarkan benda hitam berbanding terbalik dengan suhu absolutnya.",
    formula: "$$\\lambda_{maks} T = b$$",
    description: "$\\lambda_{maks}$ = panjang gelombang radiasi maksimum (m); $T$ = suhu absolut (K); $b \\approx 2{,}898 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}$ = konstanta Wien.",
    example: "Matahari dengan suhu permukaan sekitar $5.800$ K memancarkan radiasi maksimum pada panjang gelombang sekitar $500$ nm (cahaya hijau-kuning)."
  },
  {
    name: "Hipotesis Kuantum Planck",
    tag: ["Fisika Kuantum"],
    meta: "Max Planck (1900)",
    statement: "Energi radiasi elektromagnetik dipancarkan dalam paket-paket diskret (kuanta) yang besarnya sebanding dengan frekuensi radiasi.",
    formula: "$$E = hf$$",
    description: "$E$ = energi foton (J); $h \\approx 6{,}626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ = konstanta Planck; $f$ = frekuensi (Hz).",
    example: "Foton cahaya hijau dengan frekuensi $6 \\times 10^{14}$ Hz memiliki energi sekitar $4 \\times 10^{-19}$ J."
  },
  {
    name: "Hukum Snellius (Pembiasan)",
    tag: ["Optik"],
    meta: "Willebrord Snellius (1621)",
    statement: "Perbandingan sinus sudut datang dan sinus sudut bias sama dengan perbandingan indeks bias kedua medium.",
    formula: "$$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$$",
    description: "$n_1, n_2$ = indeks bias medium 1 dan 2; $\\theta_1$ = sudut datang; $\\theta_2$ = sudut bias.",
    example: "Cahaya yang masuk dari udara ke air dibiaskan mendekati garis normal, karena indeks bias air lebih besar daripada udara."
  },
  {
    name: "Hukum Pemantulan Cahaya",
    tag: ["Optik"],
    meta: "Euklides (c. 300 SM)",
    statement: "Sudut datang sama dengan sudut pantul, dan sinar datang, sinar pantul, serta garis normal terletak pada satu bidang datar.",
    formula: "$$\\theta_i = \\theta_r$$",
    description: "$\\theta_i$ = sudut datang; $\\theta_r$ = sudut pantul (keduanya diukur terhadap garis normal).",
    example: "Cermin datar memantulkan cahaya pada sudut yang sama dengan sudut datangnya, membentuk bayangan yang simetris."
  },
  {
    name: "Hukum Coulomb",
    tag: ["Elektromagnetisme"],
    meta: "Charles-Augustin de Coulomb (1785)",
    statement: "Gaya tarik atau tolak antara dua muatan listrik sebanding dengan hasil kali muatannya dan berbanding terbalik dengan kuadrat jarak antar keduanya.",
    formula: "$$F = k \\frac{|q_1 q_2|}{r^2}$$",
    description: "$F$ = gaya Coulomb (N); $k \\approx 9 \\times 10^9\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2$; $q_1, q_2$ = besar muatan (C); $r$ = jarak antar muatan (m).",
    example: "Dua muatan $+1\\ \\mu\\text{C}$ dan $+1\\ \\mu\\text{C}$ pada jarak $0{,}1$ m mengalami gaya tolak sebesar $0{,}9$ N."
  },
  {
    name: "Hukum Gauss (Medan Listrik)",
    tag: ["Elektromagnetisme"],
    meta: "Carl Friedrich Gauss (1835)",
    statement: "Fluks medan listrik melalui suatu permukaan tertutup sebanding dengan muatan total yang dilingkupi permukaan tersebut.",
    formula: "$$\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{dalam}}{\\varepsilon_0}$$",
    description: "$\\vec{E}$ = medan listrik (N/C); $d\\vec{A}$ = elemen luas permukaan (m²); $q_{dalam}$ = muatan yang dilingkupi (C); $\\varepsilon_0 \\approx 8{,}854 \\times 10^{-12}\\ \\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$.",
    example: "Medan listrik di luar bola bermuatan homogen setara dengan medan dari muatan titik yang terkonsentrasi di pusatnya."
  },
  {
    name: "Hukum Gauss untuk Medan Magnet",
    tag: ["Elektromagnetisme"],
    meta: "Carl Friedrich Gauss (1835)",
    statement: "Fluks medan magnet melalui permukaan tertutup mana pun selalu nol, karena tidak ada monopole magnetik (kutub magnet selalu berpasangan).",
    formula: "$$\\oint \\vec{B} \\cdot d\\vec{A} = 0$$",
    description: "$\\vec{B}$ = medan magnet (T); $d\\vec{A}$ = elemen luas permukaan tertutup (m²).",
    example: "Garis medan magnet selalu membentuk loop tertutup: keluar dari kutub utara, masuk ke kutub selatan, dan berlanjut di dalam magnet."
  },
  {
    name: "Hukum Ohm",
    tag: ["Listrik"],
    meta: "Georg Simon Ohm (1827)",
    statement: "Arus listrik yang mengalir melalui konduktor sebanding dengan tegangan antara kedua ujungnya dan berbanding terbalik dengan hambatannya.",
    formula: "$$V = I \\cdot R$$",
    description: "$V$ = tegangan (V); $I$ = arus (A); $R$ = hambatan (Ω).",
    example: "Resistor $10\\ \\Omega$ diberi tegangan $20$ V → arus yang mengalir sebesar $2$ A."
  },
  {
    name: "Hukum Kirchhoff I (KCL)",
    tag: ["Listrik"],
    meta: "Gustav Kirchhoff (1845)",
    statement: "Jumlah arus listrik yang masuk ke suatu titik simpul dalam rangkaian sama dengan jumlah arus yang keluar dari titik tersebut, sesuai prinsip kekekalan muatan.",
    formula: "$$\\sum I_{masuk} = \\sum I_{keluar}$$",
    description: "$I$ = arus listrik (A) pada simpul rangkaian.",
    example: "Pada titik percabangan, arus $3$ A yang masuk terbagi menjadi $1$ A dan $2$ A yang keluar melalui dua cabang."
  },
  {
    name: "Hukum Kirchhoff II (KVL)",
    tag: ["Listrik"],
    meta: "Gustav Kirchhoff (1845)",
    statement: "Jumlah aljabar tegangan (beda potensial) dalam suatu loop tertutup rangkaian listrik sama dengan nol, sesuai prinsip kekekalan energi.",
    formula: "$$\\sum V = 0$$",
    description: "$V$ = tegangan pada setiap komponen dalam loop tertutup (V).",
    example: "Rangkaian dengan baterai $12$ V dan dua resistor yang memiliki drop $5$ V dan $7$ V memenuhi $12 - 5 - 7 = 0$."
  },
  {
    name: "Hukum Faraday (Induksi Elektromagnetik)",
    tag: ["Elektromagnetisme"],
    meta: "Michael Faraday (1831)",
    statement: "Perubahan fluks magnetik yang menembus kumparan menginduksi gaya gerak listrik yang sebanding dengan laju perubahan fluks dan jumlah lilitan.",
    formula: "$$\\varepsilon = -N \\frac{d\\Phi}{dt}$$",
    description: "$\\varepsilon$ = gaya gerak listrik induksi (V); $N$ = jumlah lilitan; $\\Phi$ = fluks magnetik (Wb); $t$ = waktu (s).",
    example: "Memutar magnet di dalam kumparan secara terus-menerus menghasilkan arus listrik AC, prinsip dasar generator."
  },
  {
    name: "Hukum Lenz",
    tag: ["Elektromagnetisme"],
    meta: "Heinrich Lenz (1834)",
    statement: "Arah arus induksi selalu sedemikian rupa sehingga menentang perubahan fluks magnetik yang menghasilkannya; tanda negatif pada Hukum Faraday mencerminkan prinsip ini.",
    formula: "$$\\varepsilon = -N \\frac{d\\Phi}{dt}$$",
    description: "$\\varepsilon$ = GGL induksi (V); tanda negatif menunjukkan arah induksi yang menentang perubahan fluks; $N$ = jumlah lilitan; $\\Phi$ = fluks magnetik (Wb).",
    example: "Saat magnet didorong ke dalam kumparan, arus induksi menciptakan medan magnet yang menolak magnet tersebut (menentang perubahan)."
  },
  {
    name: "Hukum Biot-Savart",
    tag: ["Elektromagnetisme"],
    meta: "Jean-Baptiste Biot & Félix Savart (1820)",
    statement: "Medan magnet yang dihasilkan oleh elemen kawat berarus sebanding dengan arus dan panjang elemen, serta berbanding terbalik dengan kuadrat jarak, dengan arah tegak lurus terhadap elemen kawat dan vektor posisi.",
    formula: "$$d\\vec{B} = \\frac{\\mu_0 I}{4\\pi} \\frac{d\\vec{l} \\times \\hat{r}}{r^2}$$",
    description: "$d\\vec{B}$ = elemen medan magnet (T); $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T}\\cdot\\text{m/A}$; $I$ = arus (A); $d\\vec{l}$ = elemen kawat (m); $\\hat{r}$ = vektor satuan arah; $r$ = jarak (m).",
    example: "Kawat lurus panjang berarus menghasilkan medan magnet berbentuk lingkaran konsentris di sekitarnya."
  },
  {
    name: "Hukum Ampère",
    tag: ["Elektromagnetisme"],
    meta: "André-Marie Ampère (1826)",
    statement: "Integral medan magnet di sepanjang loop tertutup sebanding dengan arus total yang dilingkupi oleh loop tersebut.",
    formula: "$$\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{tertutup}$$",
    description: "$\\vec{B}$ = medan magnet (T); $d\\vec{l}$ = elemen loop (m); $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T}\\cdot\\text{m/A}$; $I_{tertutup}$ = arus total yang dilingkupi (A).",
    example: "Medan magnet di dalam solenoida panjang seragam dan sebanding dengan arus yang mengalir melalui lilitannya."
  },
  {
    name: "Gaya Lorentz",
    tag: ["Elektromagnetisme"],
    meta: "Hendrik Lorentz (1895)",
    statement: "Muatan listrik yang bergerak dalam medan listrik dan medan magnet mengalami gaya total yang merupakan gabungan gaya listrik dan gaya magnet.",
    formula: "$$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$$",
    description: "$\\vec{F}$ = gaya Lorentz (N); $q$ = muatan (C); $\\vec{E}$ = medan listrik (N/C); $\\vec{v}$ = kecepatan muatan (m/s); $\\vec{B}$ = medan magnet (T).",
    example: "Elektron yang bergerak dalam medan magnet mengalami gaya tegak lurus terhadap arah geraknya, sehingga lintasannya melengkung membentuk lingkaran."
  },
  {
    name: "Hukum Fotolistrik (Einstein)",
    tag: ["Fisika Kuantum"],
    meta: "Albert Einstein (1905)",
    statement: "Elektron terlepas dari permukaan logam ketika disinari cahaya dengan frekuensi di atas frekuensi ambang, dengan energi kinetik maksimum sebesar selisih energi foton dan fungsi kerja logam.",
    formula: "$$E_k = hf - W_0$$",
    description: "$E_k$ = energi kinetik maksimum elektron (J); $h \\approx 6{,}626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$; $f$ = frekuensi cahaya (Hz); $W_0$ = fungsi kerja logam (J).",
    example: "Sinar ultraviolet (frekuensi tinggi) memicu arus listrik pada logam, sedangkan cahaya merah (frekuensi rendah) tidak, meskipun intensitasnya besar."
  },
  {
    name: "Hipotesis de Broglie",
    tag: ["Fisika Kuantum"],
    meta: "Louis de Broglie (1924)",
    statement: "Setiap partikel yang bergerak memiliki sifat gelombang dengan panjang gelombang sebanding dengan konstanta Planck dibagi momentumnya.",
    formula: "$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$$",
    description: "$\\lambda$ = panjang gelombang de Broglie (m); $h \\approx 6{,}626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$; $p$ = momentum (kg·m/s); $m$ = massa (kg); $v$ = kecepatan (m/s).",
    example: "Elektron yang dipercepat dapat mengalami difraksi seperti gelombang, membuktikan dualisme gelombang-partikel."
  },
  {
    name: "Prinsip Ketidakpastian Heisenberg",
    tag: ["Fisika Kuantum"],
    meta: "Werner Heisenberg (1927)",
    statement: "Tidak mungkin mengukur posisi dan momentum suatu partikel secara bersamaan dengan presisi sempurna; hasil kali ketidakpastian keduanya selalu lebih besar atau sama dengan setengah konstanta Planck tereduksi.",
    formula: "$$\\Delta x \\cdot \\Delta p \\geq \\frac{\\hbar}{2}$$",
    description: "$\\Delta x$ = ketidakpastian posisi (m); $\\Delta p$ = ketidakpastian momentum (kg·m/s); $\\hbar = h/(2\\pi) \\approx 1{,}055 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$.",
    example: "Elektron yang posisinya diukur sangat presisi akan mengalami ketidakpastian momentum yang besar, dan sebaliknya."
  },
  {
    name: "Hukum Kesetaraan Massa-Energi",
    tag: ["Fisika Modern", "Relativitas"],
    meta: "Albert Einstein (1905)",
    statement: "Massa dan energi adalah dua bentuk yang setara; massa dapat diubah menjadi energi dan sebaliknya, dengan faktor konversi kuadrat kecepatan cahaya.",
    formula: "$$E = mc^2$$",
    description: "$E$ = energi (J); $m$ = massa (kg); $c \\approx 3 \\times 10^8\\ \\text{m/s}$ = kecepatan cahaya.",
    example: "Fisi $1$ gram uranium-235 melepaskan energi sekitar $8 \\times 10^{10}$ J (setara $19$ ton TNT), meskipun hanya sekitar $0{,}09\\%$ massanya berubah menjadi energi."
  },
  {
    name: "Hukum I Kepler (Orbit Elips)",
    tag: ["Astronomi", "Mekanika Langit"],
    meta: "Johannes Kepler (1609)",
    statement: "Setiap planet bergerak mengelilingi Matahari dalam orbit berbentuk elips, dengan Matahari berada di salah satu titik fokusnya.",
    formula: "$$r = \\frac{a(1-e^2)}{1+e\\cos\\theta}$$",
    description: "$r$ = jarak planet-Matahari (m); $a$ = sumbu semi-mayor (m); $e$ = eksentrisitas orbit; $\\theta$ = sudut posisi planet.",
    example: "Bumi memiliki orbit elips dengan eksentrisitas kecil ($e \\approx 0{,}0167$), sehingga jarak Bumi-Matahari bervariasi sepanjang tahun."
  },
  {
    name: "Hukum II Kepler (Luas Sama)",
    tag: ["Astronomi", "Mekanika Langit"],
    meta: "Johannes Kepler (1609)",
    statement: "Garis yang menghubungkan planet dengan Matahari menyapu luas daerah yang sama dalam selang waktu yang sama.",
    formula: "$$\\frac{dA}{dt} = \\text{konstan}$$",
    description: "$dA/dt$ = laju sapuan luas oleh garis planet-Matahari (m²/s).",
    example: "Bumi bergerak lebih cepat saat berada di perihelion (dekat Matahari) dan lebih lambat di aphelion (jauh dari Matahari)."
  },
  {
    name: "Hukum III Kepler (Harmoni)",
    tag: ["Astronomi", "Mekanika Langit"],
    meta: "Johannes Kepler (1619)",
    statement: "Kuadrat periode orbit planet sebanding dengan pangkat tiga sumbu semi-mayor orbitnya.",
    formula: "$$\\frac{T^2}{a^3} = \\text{konstan}$$",
    description: "$T$ = periode orbit (s); $a$ = sumbu semi-mayor orbit (m).",
    example: "Planet yang jaraknya $4$ kali jarak Bumi-Matahari memiliki periode orbit $8$ kali periode Bumi ($4^{3/2} = 8$)."
  },
  {
    name: "Hukum Jatuh Bebas Galileo",
    tag: ["Mekanika Klasik"],
    meta: "Galileo Galilei (c. 1600)",
    statement: "Tanpa hambatan udara, semua benda jatuh dengan percepatan yang sama, terlepas dari massa dan bentuknya.",
    formula: "$$h = \\tfrac{1}{2} g t^2, \\quad v = g t$$",
    description: "$h$ = ketinggian jatuh (m); $g$ = percepatan gravitasi (m/s²); $t$ = waktu jatuh (s); $v$ = kecepatan jatuh (m/s).",
    example: "Bulu ayam dan palu yang dijatuhkan bersamaan di ruang vakum (seperti di Bulan) mencapai tanah pada waktu yang sama."
  },
  {
    name: "Hukum Dalton (Tekanan Parsial)",
    tag: ["Termodinamika", "Gas"],
    meta: "John Dalton (1801)",
    statement: "Tekanan total campuran gas ideal sama dengan jumlah tekanan parsial masing-masing gas penyusunnya.",
    formula: "$$P_{total} = P_1 + P_2 + \\cdots + P_n$$",
    description: "$P_{total}$ = tekanan total campuran (Pa); $P_i$ = tekanan parsial gas ke-$i$ (Pa).",
    example: "Udara kering pada tekanan $1$ atm tersusun dari $N_2$ ($78\\%$), $O_2$ ($21\\%$), dan gas lain ($1\\%$); tekanan totalnya adalah jumlah tekanan parsial masing-masing."
  }
];
