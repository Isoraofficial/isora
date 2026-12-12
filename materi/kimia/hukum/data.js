var data = [
  {
    name: "Hukum Kekekalan Massa (Lavoisier)",
    tag: ["Stoikiometri", "Kimia Dasar"],
    meta: "Antoine Lavoisier (1789)",
    statement: "Dalam suatu reaksi kimia tertutup, massa zat sebelum reaksi sama dengan massa zat setelah reaksi. Materi tidak dapat diciptakan atau dimusnahkan.",
    formula: "$$\\sum m_{reaktan} = \\sum m_{produk}$$",
    description: "$\\sum m_{reaktan}$ = total massa zat sebelum reaksi (g); $\\sum m_{produk}$ = total massa zat setelah reaksi (g).",
    example: "10 g kalsium karbonat ($CaCO_3$) dipanaskan terurai menjadi 5,6 g $CaO$ dan 4,4 g $CO_2$, sehingga total massa tetap 10 g."
  },
  {
    name: "Hukum Perbandingan Tetap (Proust)",
    tag: ["Stoikiometri", "Kimia Dasar"],
    meta: "Joseph Proust (1799)",
    statement: "Suatu senyawa kimia selalu tersusun dari unsur-unsur dengan perbandingan massa yang tetap dan tertentu, tidak peduli dari mana senyawa tersebut berasal.",
    formula: "$$\\frac{m_A}{m_B} = \\text{konstan}$$",
    description: "$m_A, m_B$ = massa unsur A dan unsur B dalam senyawa (g).",
    example: "Air ($H_2O$) selalu memiliki perbandingan massa H : O = 1 : 8, baik air sungai maupun air hasil sintesis di laboratorium."
  },
  {
    name: "Hukum Perbandingan Berganda (Dalton)",
    tag: ["Stoikiometri", "Kimia Dasar"],
    meta: "John Dalton (1803)",
    statement: "Jika dua unsur dapat membentuk lebih dari satu senyawa, maka perbandingan massa unsur yang satu dengan massa unsur yang lain dalam senyawa-senyawa tersebut merupakan bilangan bulat sederhana.",
    formula: "$$\\text{Rasio massa} = \\text{bilangan bulat kecil}$$",
    description: "Perbandingan massa unsur yang bergabung dalam berbagai senyawa membentuk rasio bilangan bulat sederhana (misal 1:2, 2:3).",
    example: "CO (C:O = 3:4) dan $CO_2$ (C:O = 3:8). Perbandingan massa oksigennya 4:8 = 1:2, bilangan bulat sederhana."
  },
  {
    name: "Hukum Perbandingan Volume (Gay-Lussac)",
    tag: ["Stoikiometri", "Gas"],
    meta: "Joseph Louis Gay-Lussac (1808)",
    statement: "Pada suhu dan tekanan yang sama, perbandingan volume gas-gas yang bereaksi dan gas hasil reaksi merupakan bilangan bulat sederhana.",
    formula: "$$V_{reaktan} : V_{produk} = \\text{bilangan bulat kecil}$$",
    description: "$V$ = volume gas pada suhu dan tekanan konstan (L).",
    example: "2 L gas hidrogen bereaksi dengan 1 L gas oksigen menghasilkan 2 L uap air. Perbandingan volume 2:1:2."
  },
  {
    name: "Hukum Avogadro",
    tag: ["Stoikiometri", "Gas"],
    meta: "Amedeo Avogadro (1811)",
    statement: "Pada suhu dan tekanan yang sama, gas-gas dengan volume sama mengandung jumlah molekul yang sama.",
    formula: "$$\\frac{V_1}{n_1} = \\frac{V_2}{n_2}$$",
    description: "$V$ = volume gas (L); $n$ = jumlah mol gas (mol).",
    example: "22,4 L gas apa pun pada STP ($0\\ ^\\circ C$, 1 atm) mengandung 1 mol molekul ($6{,}022 \\times 10^{23}$ molekul)."
  },
  {
    name: "Hukum Proporsi Timbal Balik (Richter)",
    tag: ["Stoikiometri", "Kimia Dasar"],
    meta: "Jeremias Benjamin Richter (1792)",
    statement: "Jika dua unsur bereaksi dengan massa tetap unsur ketiga, maka perbandingan massa keduanya sama dengan perbandingan massa ketika keduanya bereaksi langsung.",
    formula: "$$\\frac{m_A}{m_B} = \\frac{m_A/m_C}{m_B/m_C}$$",
    description: "$m_A, m_B, m_C$ = massa unsur A, B, dan C yang bereaksi (g).",
    example: "C:O = 3:8 (dalam $CO_2$), C:H = 3:1 (dalam $CH_4$), maka H:O = 1:8 — sesuai dengan komposisi $H_2O$."
  },
  {
    name: "Hukum Boyle",
    tag: ["Gas", "Termodinamika"],
    meta: "Robert Boyle (1662)",
    statement: "Pada suhu tetap, tekanan gas berbanding terbalik dengan volumenya.",
    formula: "$$P_1 V_1 = P_2 V_2$$",
    description: "$P$ = tekanan gas (atm atau Pa); $V$ = volume gas (L atau $\\text{m}^3$).",
    example: "Gas 2 L pada 1 atm dimampatkan menjadi 0,5 L (suhu tetap) → tekanan menjadi $P_2 = 1 \\cdot 2 / 0{,}5 = 4$ atm."
  },
  {
    name: "Hukum Charles",
    tag: ["Gas", "Termodinamika"],
    meta: "Jacques Charles (1787) & Joseph Louis Gay-Lussac (1802)",
    statement: "Pada tekanan tetap, volume gas berbanding lurus dengan suhu absolutnya.",
    formula: "$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$$",
    description: "$V$ = volume gas (L); $T$ = suhu absolut (K).",
    example: "Gas pada 300 K dengan volume 2 L dipanaskan ke 600 K (tekanan tetap) → volume menjadi $V_2 = 2 \\cdot 600/300 = 4$ L."
  },
  {
    name: "Hukum Gay-Lussac (Tekanan-Suhu)",
    tag: ["Gas", "Termodinamika"],
    meta: "Joseph Louis Gay-Lussac (1809)",
    statement: "Pada volume tetap, tekanan gas berbanding lurus dengan suhu absolutnya.",
    formula: "$$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$$",
    description: "$P$ = tekanan gas (atm); $T$ = suhu absolut (K).",
    example: "Ban mobil pada 300 K dengan 2 atm dipanaskan ke 350 K (volume tetap) → tekanan menjadi $P_2 = 2 \\cdot 350/300 \\approx 2{,}33$ atm."
  },
  {
    name: "Hukum Gas Ideal",
    tag: ["Gas", "Termodinamika"],
    meta: "Émile Clapeyron (1834)",
    statement: "Persamaan yang menggabungkan Hukum Boyle, Charles, dan Avogadro: tekanan × volume = jumlah mol × konstanta gas × suhu absolut.",
    formula: "$$PV = nRT$$",
    description: "$P$ = tekanan (atm); $V$ = volume (L); $n$ = jumlah mol; $R \\approx 0{,}0821\\ \\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$; $T$ = suhu absolut (K).",
    example: "1 mol gas ideal pada 273 K dan 1 atm menempati $V = nRT/P = 1 \\cdot 0{,}0821 \\cdot 273 / 1 \\approx 22{,}4$ L."
  },
  {
    name: "Hukum Dalton (Tekanan Parsial)",
    tag: ["Gas", "Termodinamika"],
    meta: "John Dalton (1801)",
    statement: "Tekanan total campuran gas ideal sama dengan jumlah tekanan parsial masing-masing gas penyusunnya.",
    formula: "$$P_{total} = P_1 + P_2 + \\cdots + P_n = \\sum P_i$$",
    description: "$P_{total}$ = tekanan total campuran (atm); $P_i$ = tekanan parsial gas ke-$i$ (atm).",
    example: "Udara kering 1 atm tersusun dari $N_2$ 0,78 atm, $O_2$ 0,21 atm, dan gas lain 0,01 atm — totalnya 1 atm."
  },
  {
    name: "Hukum Graham (Difusi Gas)",
    tag: ["Gas", "Kinetika"],
    meta: "Thomas Graham (1848)",
    statement: "Laju difusi gas berbanding terbalik dengan akar kuadrat massa molarnya.",
    formula: "$$\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}$$",
    description: "$r$ = laju difusi gas; $M$ = massa molar gas (g/mol).",
    example: "Gas $H_2$ ($M = 2$) berdifusi $\\sqrt{32/2} = 4$ kali lebih cepat daripada gas $O_2$ ($M = 32$)."
  },
  {
    name: "Hukum Henry (Kelarutan Gas)",
    tag: ["Larutan", "Gas"],
    meta: "William Henry (1803)",
    statement: "Pada suhu tetap, kelarutan gas dalam cairan berbanding lurus dengan tekanan parsial gas di atas larutan.",
    formula: "$$C = k_H \\cdot P$$",
    description: "$C$ = konsentrasi gas terlarut (mol/L); $k_H$ = konstanta Henry; $P$ = tekanan parsial gas (atm).",
    example: "Minuman bersoda dikemas pada tekanan $CO_2$ tinggi agar $CO_2$ terlarut banyak; saat tutup dibuka, tekanan turun dan $CO_2$ keluar sebagai gelembung."
  },
  {
    name: "Hukum Amagat (Volume Parsial)",
    tag: ["Gas", "Termodinamika"],
    meta: "Émile Amagat (1880)",
    statement: "Volume total campuran gas ideal sama dengan jumlah volume parsial masing-masing gas penyusunnya pada suhu dan tekanan yang sama.",
    formula: "$$V_{total} = V_1 + V_2 + \\cdots + V_n = \\sum V_i$$",
    description: "$V_{total}$ = volume total campuran (L); $V_i$ = volume parsial gas ke-$i$ (L).",
    example: "Campuran 2 L $N_2$ dan 3 L $O_2$ pada suhu dan tekanan yang sama menghasilkan 5 L campuran gas."
  },
  {
    name: "Persamaan Van der Waals",
    tag: ["Gas", "Termodinamika"],
    meta: "Johannes Diderik van der Waals (1873)",
    statement: "Persamaan gas yang memperhitungkan volume molekul gas dan gaya tarik antarmolekul, sebagai koreksi terhadap persamaan gas ideal.",
    formula: "$$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$$",
    description: "$a$ = konstanta tarik-menarik antarmolekul; $b$ = volume efektif per mol molekul gas; $P, V, n, R, T$ seperti pada gas ideal.",
    example: "Gas $CO_2$ dengan $a = 3{,}59\\ \\text{L}^2\\cdot\\text{atm/mol}^2$ dan $b = 0{,}0427\\ \\text{L/mol}$ menyimpang dari gas ideal pada tekanan tinggi karena gaya tarik antarmolekul signifikan."
  },
  {
    name: "Hukum I Termodinamika",
    tag: ["Termodinamika", "Kimia Fisika"],
    meta: "Julius von Mayer & James Joule (1840-an)",
    statement: "Perubahan energi dalam suatu sistem tertutup sama dengan kalor yang ditambahkan ke sistem dikurangi kerja yang dilakukan sistem terhadap lingkungannya.",
    formula: "$$\\Delta U = Q - W$$",
    description: "$\\Delta U$ = perubahan energi dalam (J); $Q$ = kalor yang masuk ke sistem (J); $W$ = kerja yang dilakukan sistem (J).",
    example: "Gas menyerap 500 J kalor dan melakukan kerja 200 J → energi dalamnya bertambah $\\Delta U = 500 - 200 = 300$ J."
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
    tag: ["Termodinamika", "Entropi"],
    meta: "Walther Nernst (1906)",
    statement: "Entropi suatu kristal sempurna pada suhu nol absolut adalah nol; tidak mungkin mendinginkan sistem hingga tepat 0 K dalam jumlah langkah berhingga.",
    formula: "$$\\lim_{T \\to 0} S = 0$$",
    description: "$S$ = entropi (J/K); $T$ = suhu absolut (K).",
    example: "Pendinginan menuju 0 K membutuhkan langkah tak hingga, sehingga nol absolut tidak dapat dicapai secara eksperimental."
  },
  {
    name: "Hukum Hess",
    tag: ["Termokimia", "Termodinamika"],
    meta: "Germain Henri Hess (1840)",
    statement: "Perubahan entalpi suatu reaksi total sama dengan jumlah perubahan entalpi dari setiap langkah reaksi, terlepas dari jalur yang dilalui.",
    formula: "$$\\Delta H_{total} = \\sum \\Delta H_{langkah}$$",
    description: "$\\Delta H_{total}$ = perubahan entalpi reaksi total (kJ); $\\Delta H_{langkah}$ = perubahan entalpi tiap langkah (kJ).",
    example: "$C + O_2 \\to CO_2$ ($\\Delta H = -393{,}5$ kJ) dapat dihitung dari $C + \\tfrac{1}{2}O_2 \\to CO$ ($-110{,}5$ kJ) dan $CO + \\tfrac{1}{2}O_2 \\to CO_2$ ($-283$ kJ), karena $(-110{,}5) + (-283) = -393{,}5$ kJ."
  },
  {
    name: "Hukum Kirchhoff (Termokimia)",
    tag: ["Termokimia", "Termodinamika"],
    meta: "Gustav Kirchhoff (1858)",
    statement: "Perubahan entalpi reaksi bergantung pada suhu sesuai dengan selisih kapasitas kalor antara produk dan reaktan.",
    formula: "$$\\frac{d(\\Delta H)}{dT} = \\Delta C_p$$",
    description: "$\\Delta H$ = perubahan entalpi reaksi (kJ); $\\Delta C_p$ = selisih kapasitas kalor produk dan reaktan (kJ/K).",
    example: "Reaksi yang menghasilkan $\\Delta C_p$ positif akan memiliki $\\Delta H$ yang makin besar (kurang negatif) saat suhu naik."
  },
  {
    name: "Hukum Laplace (Termokimia)",
    tag: ["Termokimia", "Termodinamika"],
    meta: "Pierre-Simon Laplace (1782)",
    statement: "Kalor yang dilepaskan pada pembentukan suatu senyawa dari unsur-unsurnya sama dengan kalor yang diserap ketika senyawa tersebut terurai menjadi unsur-unsurnya.",
    formula: "$$\\Delta H_{maju} = -\\Delta H_{balik}$$",
    description: "$\\Delta H_{maju}$ = entalpi reaksi pembentukan (kJ); $\\Delta H_{balik}$ = entalpi reaksi penguraian (kJ).",
    example: "Pembentukan 1 mol $H_2O$ melepaskan 286 kJ; penguraian 1 mol $H_2O$ menjadi $H_2$ dan $O_2$ menyerap 286 kJ."
  },
  {
    name: "Hukum Dulong-Petit",
    tag: ["Termokimia", "Kalor"],
    meta: "Pierre Louis Dulong & Alexis Petit (1819)",
    statement: "Kapasitas kalor molar zat padat unsur pada suhu kamar kira-kira sama dengan 3R atau sekitar 25 J/(mol·K) per mol atom.",
    formula: "$$C_m \\approx 3R \\approx 25\\ \\text{J/(mol}\\cdot\\text{K)}$$",
    description: "$C_m$ = kapasitas kalor molar (J/(mol·K)); $R \\approx 8{,}314\\ \\text{J/(mol}\\cdot\\text{K)}$ = konstanta gas.",
    example: "Tembaga ($Cu$) memiliki $C_m \\approx 24{,}4$ J/(mol·K), sangat dekat dengan nilai teoretis 25 J/(mol·K)."
  },
  {
    name: "Hukum Neumann-Kopp",
    tag: ["Termokimia", "Kalor"],
    meta: "Franz Neumann & Hermann Kopp (1860-an)",
    statement: "Kapasitas kalor molar senyawa padat kira-kira sama dengan jumlah kapasitas kalor atom-atom penyusunnya.",
    formula: "$$C_{p,\\text{senyawa}} \\approx \\sum C_{p,\\text{unsur}}$$",
    description: "$C_p$ = kapasitas kalor molar pada tekanan konstan (J/(mol·K)).",
    example: "$C_p(CaCO_3) \\approx C_p(Ca) + C_p(C) + 3C_p(O) \\approx 25 + 8{,}5 + 3(16) \\approx 82$ J/(mol·K)."
  },
  {
    name: "Hukum Trouton",
    tag: ["Termokimia", "Fasa"],
    meta: "Frederick Thomas Trouton (1884)",
    statement: "Entalpi penguapan dibagi suhu didih absolut cairan pada tekanan 1 atm kira-kira bernilai konstan 88 J/(mol·K) untuk banyak cairan non-asosiasi.",
    formula: "$$\\frac{\\Delta H_{vap}}{T_b} \\approx 88\\ \\text{J/(mol}\\cdot\\text{K)}$$",
    description: "$\\Delta H_{vap}$ = entalpi penguapan (J/mol); $T_b$ = titik didih absolut (K).",
    example: "Benzena ($T_b = 353$ K, $\\Delta H_{vap} = 30{,}8$ kJ/mol): $30800/353 \\approx 87{,}2$ J/(mol·K) — mendekati 88."
  },
  {
    name: "Hukum Aksi Massa (Guldberg-Waage)",
    tag: ["Kesetimbangan", "Kinetika"],
    meta: "Cato Maximilian Guldberg & Peter Waage (1864)",
    statement: "Pada kesetimbangan kimia, hasil kali konsentrasi produk dipangkatkan koefisiennya dibagi hasil kali konsentrasi reaktan dipangkatkan koefisiennya bernilai konstan pada suhu tertentu.",
    formula: "$$K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}$$",
    description: "$K_c$ = konstanta kesetimbangan; $[X]$ = konsentrasi molar zat X (M); $a, b, c, d$ = koefisien stoikiometri.",
    example: "Untuk reaksi $N_2 + 3H_2 \\rightleftharpoons 2NH_3$: $K_c = [NH_3]^2 / ([N_2][H_2]^3)$."
  },
  {
    name: "Prinsip Le Chatelier",
    tag: ["Kesetimbangan", "Termodinamika"],
    meta: "Henri Louis Le Chatelier (1884)",
    statement: "Jika suatu sistem kesetimbangan mengalami gangguan (perubahan konsentrasi, suhu, atau tekanan), sistem akan bergeser untuk mengurangi pengaruh gangguan tersebut.",
    formula: "$$\\text{Sistem bergeser melawan gangguan}$$",
    description: "Perubahan konsentrasi, suhu, tekanan, atau volume memicu pergeseran kesetimbangan ke arah yang meminimalkan efeknya.",
    example: "Pada reaksi eksotermik, kenaikan suhu menggeser kesetimbangan ke arah reaktan (endotermik) untuk menyerap kalor tambahan."
  },
  {
    name: "Hukum Raoult",
    tag: ["Larutan", "Kesetimbangan"],
    meta: "François-Marie Raoult (1887)",
    statement: "Tekanan uap parsial pelarut dalam larutan ideal sama dengan tekanan uap pelarut murni dikalikan fraksi mol pelarut dalam larutan.",
    formula: "$$P_{larutan} = X_{pelarut} \\cdot P^\\circ_{pelarut}$$",
    description: "$P_{larutan}$ = tekanan uap larutan (atm); $X_{pelarut}$ = fraksi mol pelarut; $P^\\circ_{pelarut}$ = tekanan uap pelarut murni (atm).",
    example: "Jika $X_{air} = 0{,}9$ dan $P^\\circ_{air} = 23{,}8$ mmHg pada $25\\ ^\\circ C$, maka $P_{larutan} = 0{,}9 \\cdot 23{,}8 = 21{,}4$ mmHg."
  },
  {
    name: "Hukum Van't Hoff (Tekanan Osmosis)",
    tag: ["Larutan", "Sifat Koligatif"],
    meta: "Jacobus Henricus van 't Hoff (1884)",
    statement: "Tekanan osmosis larutan encer sama dengan tekanan yang akan diberikan zat terlarut jika berada dalam bentuk gas pada volume dan suhu yang sama; untuk elektrolit perlu dikalikan faktor van't Hoff.",
    formula: "$$\\pi = i \\cdot M \\cdot R \\cdot T$$",
    description: "$\\pi$ = tekanan osmosis (atm); $i$ = faktor van't Hoff (jumlah partikel per rumus satuan); $M$ = molaritas (mol/L); $R \\approx 0{,}0821\\ \\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$; $T$ = suhu (K).",
    example: "Larutan NaCl 0,1 M pada 300 K ($i = 2$): $\\pi = 2 \\cdot 0{,}1 \\cdot 0{,}0821 \\cdot 300 \\approx 4{,}93$ atm."
  },
  {
    name: "Hukum Pengenceran Ostwald",
    tag: ["Kesetimbangan", "Larutan"],
    meta: "Wilhelm Ostwald (1888)",
    statement: "Untuk elektrolit lemah, konstanta disosiasi dapat dinyatakan dalam konsentrasi dan derajat ionisasi, memungkinkan penentuan derajat ionisasi pada berbagai konsentrasi.",
    formula: "$$K_a = \\frac{C \\cdot \\alpha^2}{1 - \\alpha}$$",
    description: "$K_a$ = konstanta disosiasi asam; $C$ = konsentrasi awal (M); $\\alpha$ = derajat ionisasi (0 sampai 1).",
    example: "Asam asetat 0,1 M dengan $\\alpha = 0{,}013$: $K_a = (0{,}1 \\cdot 0{,}013^2)/(1 - 0{,}013) \\approx 1{,}7 \\times 10^{-5}$."
  },
  {
    name: "Hukum Distribusi Nernst",
    tag: ["Larutan", "Kesetimbangan"],
    meta: "Walther Nernst (1891)",
    statement: "Zat terlarut akan terdistribusi antara dua pelarut yang tidak saling bercampur dengan perbandingan konsentrasi yang konstan pada suhu tertentu.",
    formula: "$$K_D = \\frac{[X]_{pelarut\\ 1}}{[X]_{pelarut\\ 2}}$$",
    description: "$K_D$ = koefisien distribusi; $[X]$ = konsentrasi zat X dalam masing-masing pelarut pada kesetimbangan (M).",
    example: "Iodin terdistribusi antara air dan $CCl_4$ dengan $K_D \\approx 85$; sebagian besar iodin berada di lapisan $CCl_4$."
  },
  {
    name: "Hukum Faraday I (Elektrolisis)",
    tag: ["Elektrokimia", "Stoikiometri"],
    meta: "Michael Faraday (1834)",
    statement: "Massa zat yang diendapkan atau dilarutkan pada elektroda selama elektrolisis berbanding lurus dengan jumlah muatan listrik yang mengalir.",
    formula: "$$m = \\frac{I \\cdot t \\cdot M}{z \\cdot F}$$",
    description: "$m$ = massa zat (g); $I$ = arus (A); $t$ = waktu (s); $M$ = massa molar (g/mol); $z$ = jumlah elektron per ion; $F \\approx 96.485\\ \\text{C/mol}$ = konstanta Faraday.",
    example: "Elektrolisis larutan $AgNO_3$ dengan arus 2 A selama 965 s mengendapkan $m = (2 \\cdot 965 \\cdot 108)/(1 \\cdot 96500) = 2{,}16$ g perak."
  },
  {
    name: "Hukum Faraday II (Elektrolisis)",
    tag: ["Elektrokimia", "Stoikiometri"],
    meta: "Michael Faraday (1834)",
    statement: "Massa zat berbeda yang diendapkan oleh jumlah muatan listrik yang sama berbanding lurus dengan massa ekivalen masing-masing zat.",
    formula: "$$\\frac{m_1}{m_2} = \\frac{M_{ek,1}}{M_{ek,2}}$$",
    description: "$m$ = massa zat yang diendapkan (g); $M_{ek} = M/z$ = massa ekivalen zat (g/mol ekuivalen).",
    example: "Dengan muatan listrik yang sama, perbandingan massa Ag ($M_{ek} = 108$) dan Cu ($M_{ek} = 63{,}5/2 = 31{,}75$) yang diendapkan adalah $108 : 31{,}75 \\approx 3{,}4 : 1$."
  },
  {
    name: "Hukum Kohlrausch",
    tag: ["Elektrokimia", "Larutan"],
    meta: "Friedrich Kohlrausch (1874)",
    statement: "Pada pengenceran tak hingga, konduktivitas molar elektrolit sama dengan jumlah konduktivitas molar ion-ion penyusunnya, masing-masing bergerak secara independen.",
    formula: "$$\\Lambda^\\circ_m = \\nu_+ \\lambda^\\circ_+ + \\nu_- \\lambda^\\circ_-$$",
    description: "$\\Lambda^\\circ_m$ = konduktivitas molar pada pengenceran tak hingga; $\\nu_+, \\nu_-$ = jumlah ion; $\\lambda^\\circ$ = konduktivitas molar ion pada pengenceran tak hingga.",
    example: "Untuk NaCl: $\\Lambda^\\circ_m(NaCl) = \\lambda^\\circ(Na^+) + \\lambda^\\circ(Cl^-) \\approx 50{,}1 + 76{,}3 = 126{,}4\\ \\text{S}\\cdot\\text{cm}^2\\text{/mol}$."
  },
  {
    name: "Hukum Debye-Hückel",
    tag: ["Elektrokimia", "Larutan"],
    statement: "Koefisien aktivitas ion dalam larutan encer bergantung pada kekuatan ionik larutan dan valensi ion, sesuai persamaan logaritmik yang diturunkan dari teori atmosfer ion.",
    formula: "$$\\log \\gamma = -A \\cdot z^2 \\cdot \\sqrt{I}$$",
    meta: "Peter Debye & Erich Hückel (1923)",
    description: "$\\gamma$ = koefisien aktivitas ion; $A \\approx 0{,}51$ untuk air pada $25\\ ^\\circ C$; $z$ = muatan ion; $I$ = kekuatan ionik larutan (M).",
    example: "Ion $Na^+$ ($z = 1$) dalam larutan dengan $I = 0{,}01$ M: $\\log \\gamma \\approx -0{,}51 \\cdot 1 \\cdot 0{,}1 = -0{,}051$, sehingga $\\gamma \\approx 0{,}89$."
  },
  {
    name: "Persamaan Arrhenius",
    tag: ["Kinetika", "Termodinamika"],
    meta: "Svante Arrhenius (1889)",
    statement: "Konstanta laju reaksi bergantung secara eksponensial pada suhu, dengan hubungan yang ditentukan oleh energi aktivasi reaksi.",
    formula: "$$k = A \\cdot e^{-E_a/(RT)}$$",
    description: "$k$ = konstanta laju reaksi; $A$ = faktor pra-eksponensial; $E_a$ = energi aktivasi (J/mol); $R \\approx 8{,}314\\ \\text{J/(mol}\\cdot\\text{K)}$; $T$ = suhu absolut (K).",
    example: "Jika $E_a = 50$ kJ/mol dan $A = 10^{10}\\ \\text{s}^{-1}$ pada 300 K: $k = 10^{10} \\cdot e^{-50000/(8{,}314 \\cdot 300)} \\approx 2 \\times 10^{1}\\ \\text{s}^{-1}$."
  },
  {
    name: "Persamaan Nernst (Elektrokimia)",
    tag: ["Elektrokimia", "Kesetimbangan"],
    meta: "Walther Nernst (1889)",
    statement: "Potensial sel elektrokimia bergantung pada potensial standar dan konsentrasi (atau tekanan parsial) zat-zat yang terlibat dalam reaksi sel.",
    formula: "$$E = E^\\circ - \\frac{RT}{nF} \\ln Q$$",
    description: "$E$ = potensial sel (V); $E^\\circ$ = potensial sel standar (V); $n$ = jumlah elektron yang ditransfer; $F \\approx 96.485\\ \\text{C/mol}$; $Q$ = hasil bagi reaksi.",
    example: "Sel Daniell ($Zn + Cu^{2+} \\to Zn^{2+} + Cu$, $E^\\circ = 1{,}10$ V) dengan $[Zn^{2+}] = 1$ M dan $[Cu^{2+}] = 0{,}1$ M pada 298 K: $E = 1{,}10 - (0{,}0592/2)\\log(10) \\approx 1{,}07$ V."
  },
  {
    name: "Hukum Beer-Lambert",
    tag: ["Spektroskopi", "Analitik"],
    meta: "August Beer (1852) & Johann Lambert",
    statement: "Absorbansi cahaya oleh suatu larutan berbanding lurus dengan konsentrasi zat penyerap dan panjang lintasan cahaya melalui larutan.",
    formula: "$$A = \\varepsilon \\cdot b \\cdot c$$",
    description: "$A$ = absorbansi (tanpa satuan); $\\varepsilon$ = koefisien absorpsi molar ($\\text{M}^{-1}\\text{cm}^{-1}$); $b$ = panjang lintasan (cm); $c$ = konsentrasi (M).",
    example: "Larutan dengan $\\varepsilon = 15.000\\ \\text{M}^{-1}\\text{cm}^{-1}$ pada $b = 1$ cm dan $c = 2 \\times 10^{-5}$ M memiliki $A = 15.000 \\cdot 1 \\cdot 2\\times10^{-5} = 0{,}3$."
  },
  {
    name: "Hukum Lambert (Absorpsi Cahaya)",
    tag: ["Spektroskopi", "Optik"],
    meta: "Johann Heinrich Lambert (1760)",
    statement: "Intensitas cahaya yang melewati medium menurun secara eksponensial terhadap ketebalan medium dan koefisien absorpsinya.",
    formula: "$$I = I_0 \\cdot e^{-kx}$$",
    description: "$I$ = intensitas cahaya setelah melewati medium; $I_0$ = intensitas awal; $k$ = koefisien absorpsi; $x$ = ketebalan medium (cm).",
    example: "Cahaya dengan $I_0 = 100$ melewati medium 2 cm dengan $k = 0{,}5\\ \\text{cm}^{-1}$: $I = 100 \\cdot e^{-1} \\approx 36{,}8$."
  },
  {
    name: "Hukum Bragg (Difraksi Sinar-X)",
    tag: ["Kristalografi", "Spektroskopi"],
    meta: "William Henry Bragg & William Lawrence Bragg (1913)",
    statement: "Difraksi sinar-X oleh bidang-bidang kristal terjadi ketika selisih lintasan sinar yang dipantulkan oleh dua bidang berurutan sama dengan kelipatan bulat panjang gelombang.",
    formula: "$$n \\lambda = 2d \\sin\\theta$$",
    description: "$n$ = orde difraksi (bilangan bulat); $\\lambda$ = panjang gelombang sinar-X (m); $d$ = jarak antar bidang kristal (m); $\\theta$ = sudut difraksi.",
    example: "Kristal dengan $d = 2{,}82\\ \\text{\\AA}$ dan sinar-X $\\lambda = 1{,}54\\ \\text{\\AA}$ menghasilkan puncak orde pertama pada $\\sin\\theta = \\lambda/(2d) \\approx 0{,}273$, sehingga $\\theta \\approx 15{,}9^\\circ$."
  },
  {
    name: "Hukum Moseley",
    tag: ["Spektroskopi", "Struktur Atom"],
    meta: "Henry Moseley (1913)",
    statement: "Akar kuadrat frekuensi sinar-X karakteristik suatu unsur berbanding lurus dengan nomor atomnya, memungkinkan penentuan nomor atom secara eksperimental.",
    formula: "$$\\sqrt{\\nu} = a(Z - b)$$",
    description: "$\\nu$ = frekuensi sinar-X (Hz); $Z$ = nomor atom; $a, b$ = konstanta yang bergantung pada deret sinar-X (untuk deret K: $b \\approx 1$).",
    example: "Moseley menggunakan hubungan ini untuk memprediksi nomor atom unsur yang belum ditemukan dan mengoreksi posisi beberapa unsur di tabel periodik."
  },
  {
    name: "Hukum Adsorpsi Gibbs",
    tag: ["Adsorpsi", "Permukaan"],
    meta: "Josiah Willard Gibbs (1878)",
    statement: "Kelebihan konsentrasi surfaktan pada permukaan larutan berhubungan dengan penurunan tegangan permukaan terhadap konsentrasi; surfaktan menurunkan tegangan permukaan dengan terakumulasi di antarmuka.",
    formula: "$$\\Gamma = -\\frac{c}{RT} \\cdot \\frac{d\\gamma}{dc}$$",
    description: "$\\Gamma$ = adsorpsi permukaan (mol/$\\text{m}^2$); $c$ = konsentrasi surfaktan (M); $\\gamma$ = tegangan permukaan (N/m); $R$ = konstanta gas; $T$ = suhu (K).",
    example: "Sabun menurunkan tegangan permukaan air karena molekulnya teradsorpsi di antarmuka udara-air dengan $\\Gamma$ yang signifikan."
  },
  {
    name: "Isoterm Adsorpsi Langmuir",
    tag: ["Adsorpsi", "Permukaan"],
    meta: "Irving Langmuir (1918)",
    statement: "Adsorpsi membentuk lapisan monolayer pada permukaan adsorben, dan fraksi permukaan yang tertutup bergantung pada tekanan (atau konsentrasi) adsorptif.",
    formula: "$$\\theta = \\frac{KP}{1 + KP}$$",
    description: "$\\theta$ = fraksi permukaan yang tertutup; $K$ = konstanta kesetimbangan adsorpsi; $P$ = tekanan parsial adsorptif.",
    example: "Pada tekanan rendah ($KP \\ll 1$), $\\theta \\approx KP$ (linear); pada tekanan tinggi ($KP \\gg 1$), $\\theta \\to 1$ (permukaan jenuh, monolayer penuh)."
  },
  {
    name: "Isoterm Adsorpsi Freundlich",
    tag: ["Adsorpsi", "Permukaan"],
    meta: "Herbert Freundlich (1909)",
    statement: "Adsorpsi pada permukaan heterogen mengikuti hubungan empiris antara jumlah zat teradsorpsi dan tekanan (atau konsentrasi) adsorptif.",
    formula: "$$\\frac{x}{m} = k \\cdot P^{1/n}$$",
    description: "$x/m$ = massa adsorptif per massa adsorben (mg/g); $P$ = tekanan (atau konsentrasi) adsorptif; $k, n$ = konstanta empiris ($n > 1$).",
    example: "Adsorpsi asam asetat pada arang aktif: $x/m = 0{,}5 \\cdot P^{0{,}4}$ menunjukkan adsorpsi yang meningkat namun melambat pada konsentrasi tinggi."
  },
  {
    name: "Hukum Eötvös (Tegangan Permukaan)",
    tag: ["Permukaan", "Kimia Fisika"],
    meta: "Roland Eötvös (1886)",
    statement: "Tegangan permukaan cairan menurun secara linear terhadap suhu, dan menjadi nol pada suhu kritis; hubungannya dengan volume molar bersifat universal untuk banyak cairan.",
    formula: "$$\\gamma \\cdot V^{2/3} = k \\cdot (T_c - T)$$",
    description: "$\\gamma$ = tegangan permukaan (N/m); $V$ = volume molar cairan ($\\text{m}^3$/mol); $T_c$ = suhu kritis (K); $T$ = suhu (K); $k$ = konstanta (≈ $2{,}1 \\times 10^{-7}$ J/(mol$^{2/3}$·K)).",
    example: "Tegangan permukaan air turun dari 72 mN/m ($25\\ ^\\circ C$) mendekati nol saat suhu mendekati suhu kritisnya (647 K)."
  },
  {
    name: "Hukum Stokes (Sedimentasi)",
    tag: ["Permukaan", "Kimia Fisika"],
    meta: "George Gabriel Stokes (1851)",
    statement: "Gaya hambat yang dialami partikel bola kecil yang bergerak lambat dalam fluida kental berbanding lurus dengan kecepatan, jari-jari partikel, dan viskositas fluida.",
    formula: "$$F = 6\\pi \\eta r v$$",
    description: "$F$ = gaya hambat (N); $\\eta$ = viskositas fluida (Pa·s); $r$ = jari-jari partikel (m); $v$ = kecepatan partikel (m/s).",
    example: "Butir debu berjari-jari $10\\ \\mu\\text{m}$ yang jatuh di udara ($\\eta = 1{,}8\\times10^{-5}$ Pa·s) dengan kecepatan 0,01 m/s mengalami gaya hambat $F = 6\\pi(1{,}8\\times10^{-5})(10^{-5})(0{,}01) \\approx 3{,}4\\times10^{-11}$ N."
  },
  {
    name: "Hukum Grotthuss-Draper (Fotokimia)",
    tag: ["Fotokimia", "Kinetika"],
    meta: "Theodor Grotthuss (1817) & John William Draper (1843)",
    statement: "Hanya cahaya yang diserap oleh suatu zat yang dapat menyebabkan perubahan kimia pada zat tersebut.",
    formula: "$$\\text{Reaksi fotokimia hanya terjadi jika cahaya diserap}$$",
    description: "Absorpsi cahaya adalah syarat perlu untuk reaksi fotokimia; cahaya yang ditransmisikan atau dipantulkan tidak menyebabkan reaksi.",
    example: "Kacamata hitam yang menyerap sinar UV melindungi mata, sedangkan kacamata biasa (transparan UV) tidak melindungi karena UV lolos tanpa diserap."
  },
  {
    name: "Hukum Stark-Einstein (Fotokimia)",
    tag: ["Fotokimia", "Fisika Kuantum"],
    meta: "Johannes Stark (1908) & Albert Einstein (1912)",
    statement: "Setiap molekul yang mengalami reaksi fotokimia menyerap satu kuantum cahaya (foton) yang mengaktifkannya.",
    formula: "$$\\text{Satu molekul teraktivasi per satu foton diserap}$$",
    description: "Untuk setiap molekul yang bereaksi secara fotokimia, diperlukan tepat satu foton yang diserap.",
    example: "Pada fotosintesis, setiap molekul $CO_2$ yang direduksi membutuhkan beberapa foton (bukan hanya satu) karena reaksi kompleks, tetapi prinsip dasar satu foton per peristiwa penyerapan tetap berlaku."
  },
  {
    name: "Hukum Bunsen-Roscoe (Resiprositas)",
    tag: ["Fotokimia", "Kinetika"],
    meta: "Robert Bunsen & Henry Roscoe (1860-an)",
    statement: "Efek total dari reaksi fotokimia sebanding dengan hasil kali intensitas cahaya dan waktu paparan (dosis cahaya), selama intensitas tidak terlalu ekstrem.",
    formula: "$$\\text{Efek fotokimia} \\propto I \\cdot t$$",
    description: "$I$ = intensitas cahaya; $t$ = waktu paparan. Kombinasi $I \\cdot t$ yang sama menghasilkan efek yang sama.",
    example: "Paparan cahaya intensitas 2× selama 1 detik memberi efek sama dengan intensitas 1× selama 2 detik (total dosis 2)."
  },
  {
    name: "Hukum Fick (Difusi)",
    tag: ["Difusi", "Kimia Fisika"],
    meta: "Adolf Fick (1855)",
    statement: "Fluks difusi zat sebanding dengan gradien konsentrasi dan berlawanan arah dengannya, dengan konstanta kesebandingan berupa koefisien difusi zat.",
    formula: "$$J = -D \\cdot \\frac{dc}{dx}$$",
    description: "$J$ = fluks difusi (mol/($\\text{m}^2$·s)); $D$ = koefisien difusi ($\\text{m}^2$/s); $dc/dx$ = gradien konsentrasi (mol/$\\text{m}^4$).",
    example: "Oksigen berdifusi dari alveolus (konsentrasi tinggi) ke darah (konsentrasi rendah) dengan laju yang ditentukan oleh gradien konsentrasi dan koefisien difusi $O_2$."
  },
  {
    name: "Hukum Van't Hoff (Kesetimbangan)",
    tag: ["Kesetimbangan", "Termodinamika"],
    meta: "Jacobus Henricus van 't Hoff (1884)",
    statement: "Konstanta kesetimbangan reaksi bergantung pada suhu sesuai dengan entalpi reaksi; reaksi eksotermik menurunkan $K$ saat suhu naik, dan reaksi endotermik menaikkan $K$.",
    formula: "$$\\ln\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R} \\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$",
    description: "$K_1, K_2$ = konstanta kesetimbangan pada $T_1$ dan $T_2$; $\\Delta H^\\circ$ = entalpi reaksi standar (J/mol); $R \\approx 8{,}314\\ \\text{J/(mol}\\cdot\\text{K)}$; $T$ = suhu absolut (K).",
    example: "Reaksi eksotermik dengan $\\Delta H^\\circ = -50$ kJ/mol memiliki $K$ yang turun saat suhu dinaikkan dari 300 K ke 350 K sesuai hubungan ini."
  }
];
