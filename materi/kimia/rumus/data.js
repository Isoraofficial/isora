var data = [
  {
    name: "Konsep Mol",
    tag: ["Stoikiometri"],
    formula: "$$n = \\frac{m}{M_r} = \\frac{N}{N_A} = \\frac{V}{V_m}$$",
    variables: [
      { symbol: "$n$", meaning: "jumlah mol zat (mol)" },
      { symbol: "$m$", meaning: "massa zat (g)" },
      { symbol: "$M_r$", meaning: "massa molar relatif (g/mol)" },
      { symbol: "$N$", meaning: "jumlah partikel (atom/molekul/ion)" },
      { symbol: "$N_A$", meaning: "bilangan Avogadro, $6{,}022 \\times 10^{23}$ partikel/mol" },
      { symbol: "$V$", meaning: "volume gas pada kondisi tertentu (L)" },
      { symbol: "$V_m$", meaning: "volume molar gas (22,4 L/mol pada STP)" }
    ],
    description: "Mol adalah satuan jumlah zat yang menghubungkan massa, jumlah partikel, dan volume gas. Satu mol zat mengandung $6{,}022 \\times 10^{23}$ partikel.",
    example: "Air 36 gram ($M_r = 18$ g/mol) memiliki $n = 36/18 = 2$ mol, mengandung $2 \\times 6{,}022 \\times 10^{23} = 1{,}2044 \\times 10^{24}$ molekul."
  },
  {
    name: "Molaritas Larutan",
    tag: ["Larutan"],
    formula: "$$M = \\frac{n}{V} = \\frac{m}{M_r \\times V}$$",
    variables: [
      { symbol: "$M$", meaning: "molaritas larutan (mol/L)" },
      { symbol: "$n$", meaning: "jumlah mol zat terlarut (mol)" },
      { symbol: "$V$", meaning: "volume larutan (L)" },
      { symbol: "$m$", meaning: "massa zat terlarut (g)" },
      { symbol: "$M_r$", meaning: "massa molar relatif (g/mol)" }
    ],
    description: "Molaritas menyatakan banyaknya mol zat terlarut dalam satu liter larutan. Digunakan luas dalam titrasi dan stoikiometri larutan.",
    example: "NaOH 4 gram ($M_r = 40$) dilarutkan dalam air hingga 500 mL: $M = 4/(40 \\times 0{,}5) = 0{,}2$ M."
  },
  {
    name: "Pengenceran Larutan",
    tag: ["Larutan"],
    formula: "$$V_1 \\cdot M_1 = V_2 \\cdot M_2$$",
    variables: [
      { symbol: "$V_1$", meaning: "volume larutan sebelum pengenceran (L atau mL)" },
      { symbol: "$M_1$", meaning: "molaritas sebelum pengenceran (M)" },
      { symbol: "$V_2$", meaning: "volume larutan setelah pengenceran (L atau mL)" },
      { symbol: "$M_2$", meaning: "molaritas setelah pengenceran (M)" }
    ],
    description: "Menambahkan pelarut ke dalam larutan menurunkan konsentrasi tetapi jumlah mol zat terlarut tetap. Rumus ini berlaku untuk satuan volume apa pun (L atau mL).",
    example: "10 mL HCl 12 M diencerkan hingga 120 mL: $M_2 = (10 \\times 12)/120 = 1$ M."
  },
  {
    name: "Molalitas",
    tag: ["Larutan"],
    formula: "$$m = \\frac{n}{p}$$",
    variables: [
      { symbol: "$m$", meaning: "molalitas (mol/kg)" },
      { symbol: "$n$", meaning: "jumlah mol zat terlarut (mol)" },
      { symbol: "$p$", meaning: "massa pelarut (kg)" }
    ],
    description: "Molalitas menyatakan jumlah mol zat terlarut per kilogram pelarut, bukan per liter larutan. Tidak bergantung pada suhu karena massa tidak berubah.",
    example: "0,5 mol gula dilarutkan dalam 250 g air: $m = 0{,}5/0{,}25 = 2$ mol/kg."
  },
  {
    name: "Fraksi Mol",
    tag: ["Larutan"],
    formula: "$$X_A = \\frac{n_A}{n_A + n_B}, \\quad X_A + X_B = 1$$",
    variables: [
      { symbol: "$X_A$", meaning: "fraksi mol zat A" },
      { symbol: "$n_A$", meaning: "jumlah mol zat A (mol)" },
      { symbol: "$n_B$", meaning: "jumlah mol zat B (mol)" }
    ],
    description: "Fraksi mol menyatakan perbandingan mol suatu komponen terhadap jumlah mol seluruh komponen larutan. Total fraksi mol semua komponen selalu 1.",
    example: "2 mol etanol + 3 mol air: $X_{etanol} = 2/5 = 0{,}4$; $X_{air} = 0{,}6$."
  },
  {
    name: "Persen Massa (% b/b)",
    tag: ["Larutan"],
    formula: "$$\\%m/m = \\frac{m_{zat\\ terlarut}}{m_{larutan}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\%m/m$", meaning: "persen massa zat terlarut dalam larutan" },
      { symbol: "$m_{zat\\ terlarut}$", meaning: "massa zat terlarut (g)" },
      { symbol: "$m_{larutan}$", meaning: "massa total larutan (g)" }
    ],
    description: "Menyatakan massa zat terlarut per 100 gram larutan. Sering digunakan pada larutan komersial seperti HCl pekat, NaOH pekat, dan H₂SO₄ pekat.",
    example: "Larutan gula 20% dibuat dengan melarutkan 20 g gula dalam 80 g air (total 100 g larutan)."
  },
  {
    name: "Persen Volume (% v/v)",
    tag: ["Larutan"],
    formula: "$$\\%v/v = \\frac{V_{zat\\ terlarut}}{V_{larutan}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\%v/v$", meaning: "persen volume zat terlarut dalam larutan" },
      { symbol: "$V_{zat\\ terlarut}$", meaning: "volume zat terlarut (mL)" },
      { symbol: "$V_{larutan}$", meaning: "volume total larutan (mL)" }
    ],
    description: "Menyatakan volume zat terlarut per 100 mL larutan. Digunakan pada campuran cair-cair seperti alkohol dalam air, cuka, dan minuman.",
    example: "Alkohol 70% dibuat dengan mencampurkan 70 mL etanol murni dengan air hingga volume total 100 mL."
  },
  {
    name: "Molaritas dari Persen Massa",
    tag: ["Larutan"],
    formula: "$$M = \\frac{10 \\cdot \\rho \\cdot \\%}{M_r}$$",
    variables: [
      { symbol: "$M$", meaning: "molaritas (mol/L)" },
      { symbol: "$\\rho$", meaning: "massa jenis larutan (g/mL)" },
      { symbol: "$\\%$", meaning: "persen massa zat terlarut (%)" },
      { symbol: "$M_r$", meaning: "massa molar relatif zat terlarut (g/mol)" }
    ],
    description: "Mengubah konsentrasi persen massa menjadi molaritas dengan bantuan massa jenis larutan. Angka 10 berasal dari konversi 1000 mL/L dibagi 100%.",
    example: "HCl pekat 37% dengan $\\rho = 1{,}19$ g/mL, $M_r = 36{,}5$: $M = (10 \\times 1{,}19 \\times 37)/36{,}5 \\approx 12{,}06$ M."
  },
  {
    name: "Normalitas",
    tag: ["Larutan"],
    formula: "$$N = M \\times n_{ek}$$",
    variables: [
      { symbol: "$N$", meaning: "normalitas larutan (ek/L atau N)" },
      { symbol: "$M$", meaning: "molaritas larutan (M)" },
      { symbol: "$n_{ek}$", meaning: "jumlah ekivalen per mol (jumlah H⁺, OH⁻, atau elektron yang terlibat)" }
    ],
    description: "Normalitas menyatakan jumlah ekivalen zat terlarut per liter larutan. Berguna untuk reaksi asam-basa dan redoks karena memperhitungkan valensi zat.",
    example: "H₂SO₄ 0,5 M memiliki $n_{ek} = 2$ (dua H⁺): $N = 0{,}5 \\times 2 = 1$ N."
  },
  {
    name: "pH Larutan",
    tag: ["Asam-Basa"],
    formula: "$$pH = -\\log[H^+]$$",
    variables: [
      { symbol: "$pH$", meaning: "derajat keasaman larutan (0–14)" },
      { symbol: "$[H^+]$", meaning: "konsentrasi ion hidrogen (M)" }
    ],
    description: "pH menyatakan tingkat keasaman larutan sebagai negatif logaritma konsentrasi ion hidrogen. pH < 7 asam, pH = 7 netral, pH > 7 basa (pada 25°C).",
    example: "Larutan dengan $[H^+] = 10^{-3}$ M memiliki $pH = -\\log(10^{-3}) = 3$ (asam)."
  },
  {
    name: "pOH Larutan",
    tag: ["Asam-Basa"],
    formula: "$$pOH = -\\log[OH^-]$$",
    variables: [
      { symbol: "$pOH$", meaning: "derajat kebasaan larutan" },
      { symbol: "$[OH^-]$", meaning: "konsentrasi ion hidroksida (M)" }
    ],
    description: "pOH menyatakan tingkat kebasaan larutan sebagai negatif logaritma konsentrasi ion hidroksida. Berkaitan langsung dengan pH.",
    example: "Larutan dengan $[OH^-] = 10^{-2}$ M memiliki $pOH = 2$ dan pH = 12 (basa)."
  },
  {
    name: "Hubungan pH dan pOH",
    tag: ["Asam-Basa"],
    formula: "$$pH + pOH = pK_w = 14 \\quad (25^\\circ C)$$",
    variables: [
      { symbol: "$pH$", meaning: "derajat keasaman" },
      { symbol: "$pOH$", meaning: "derajat kebasaan" },
      { symbol: "$pK_w$", meaning: "negatif logaritma tetapan air ($10^{-14}$), bernilai 14 pada 25°C" }
    ],
    description: "Pada suhu 25°C, hasil kali konsentrasi H⁺ dan OH⁻ dalam air adalah $10^{-14}$, sehingga pH + pOH selalu 14. Nilai ini berubah pada suhu berbeda.",
    example: "Jika $pH = 5$, maka $pOH = 9$ dan $[OH^-] = 10^{-9}$ M."
  },
  {
    name: "pH Asam Kuat",
    tag: ["Asam-Basa"],
    formula: "$$[H^+] = a \\cdot M, \\quad pH = -\\log(a \\cdot M)$$",
    variables: [
      { symbol: "$a$", meaning: "jumlah ion H⁺ yang dilepas per molekul asam (valensi asam)" },
      { symbol: "$M$", meaning: "molaritas asam (M)" }
    ],
    description: "Asam kuat terionisasi sempurna dalam air, sehingga konsentrasi H⁺ sama dengan molaritas dikali jumlah H⁺ yang dilepas.",
    example: "HCl 0,01 M ($a = 1$): $[H^+] = 0{,}01$ M, pH = 2. H₂SO₄ 0,01 M ($a = 2$): $[H^+] = 0{,}02$ M, pH ≈ 1,7."
  },
  {
    name: "pH Asam Lemah",
    tag: ["Asam-Basa"],
    formula: "$$[H^+] = \\sqrt{K_a \\cdot M}, \\quad pH = -\\tfrac{1}{2}\\log(K_a \\cdot M)$$",
    variables: [
      { symbol: "$K_a$", meaning: "konstanta ionisasi asam" },
      { symbol: "$M$", meaning: "molaritas asam (M)" }
    ],
    description: "Asam lemah hanya terionisasi sebagian. Konsentrasi H⁺ bergantung pada konstanta ionisasi ($K_a$) dan konsentrasi awal. Rumus ini berlaku bila derajat ionisasi kecil.",
    example: "CH₃COOH 0,1 M dengan $K_a = 1{,}8 \\times 10^{-5}$: $[H^+] = \\sqrt{1{,}8 \\times 10^{-6}} \\approx 1{,}34 \\times 10^{-3}$ M, pH ≈ 2,87."
  },
  {
    name: "pH Basa Kuat",
    tag: ["Asam-Basa"],
    formula: "$$[OH^-] = b \\cdot M, \\quad pOH = -\\log(b \\cdot M), \\quad pH = 14 - pOH$$",
    variables: [
      { symbol: "$b$", meaning: "jumlah ion OH⁻ yang dilepas per molekul basa (valensi basa)" },
      { symbol: "$M$", meaning: "molaritas basa (M)" }
    ],
    description: "Basa kuat terionisasi sempurna dalam air. Konsentrasi OH⁻ sama dengan molaritas dikali jumlah OH⁻ yang dilepas.",
    example: "NaOH 0,01 M ($b = 1$): $[OH^-] = 0{,}01$ M, pOH = 2, pH = 12. Ca(OH)₂ 0,01 M ($b = 2$): $[OH^-] = 0{,}02$ M, pOH ≈ 1,7, pH ≈ 12,3."
  },
  {
    name: "pH Basa Lemah",
    tag: ["Asam-Basa"],
    formula: "$$[OH^-] = \\sqrt{K_b \\cdot M}, \\quad pOH = -\\tfrac{1}{2}\\log(K_b \\cdot M), \\quad pH = 14 - pOH$$",
    variables: [
      { symbol: "$K_b$", meaning: "konstanta ionisasi basa" },
      { symbol: "$M$", meaning: "molaritas basa (M)" }
    ],
    description: "Basa lemah hanya terionisasi sebagian. Konsentrasi OH⁻ bergantung pada konstanta ionisasi ($K_b$) dan konsentrasi awal.",
    example: "NH₃ 0,1 M dengan $K_b = 1{,}8 \\times 10^{-5}$: $[OH^-] = \\sqrt{1{,}8 \\times 10^{-6}} \\approx 1{,}34 \\times 10^{-3}$ M, pOH ≈ 2,87, pH ≈ 11,13."
  },
  {
    name: "Derajat Ionisasi",
    tag: ["Asam-Basa"],
    formula: "$$\\alpha = \\frac{n_{terionisasi}}{n_{mula-mula}} = \\sqrt{\\frac{K_a}{M}}$$",
    variables: [
      { symbol: "$\\alpha$", meaning: "derajat ionisasi (0 sampai 1)" },
      { symbol: "$n_{terionisasi}$", meaning: "mol zat yang terionisasi" },
      { symbol: "$n_{mula-mula}$", meaning: "mol zat mula-mula" },
      { symbol: "$K_a$", meaning: "konstanta ionisasi asam" },
      { symbol: "$M$", meaning: "molaritas zat (M)" }
    ],
    description: "Derajat ionisasi menyatakan fraksi molekul yang terionisasi. Untuk asam/basa kuat $\\alpha = 1$; untuk asam/basa lemah $\\alpha < 1$.",
    example: "CH₃COOH 0,1 M dengan $K_a = 1{,}8 \\times 10^{-5}$: $\\alpha = \\sqrt{1{,}8 \\times 10^{-4}} \\approx 0{,}0134$ atau 1,34%."
  },
  {
    name: "Hubungan Ka dan Kb (Pasangan Konjugasi)",
    tag: ["Asam-Basa"],
    formula: "$$K_a \\cdot K_b = K_w = 10^{-14} \\quad (25^\\circ C)$$",
    variables: [
      { symbol: "$K_a$", meaning: "konstanta ionisasi asam konjugasi" },
      { symbol: "$K_b$", meaning: "konstanta ionisasi basa konjugasi" },
      { symbol: "$K_w$", meaning: "tetapan ionisasi air ($10^{-14}$ pada 25°C)" }
    ],
    description: "Asam yang kuat memiliki basa konjugasi yang lemah, dan sebaliknya. Hasil kali $K_a$ dan $K_b$ pasangan konjugasi selalu sama dengan $K_w$ pada suhu tertentu.",
    example: "Jika $K_a$ CH₃COOH = $1{,}8 \\times 10^{-5}$, maka $K_b$ CH₃COO⁻ = $10^{-14}/(1{,}8 \\times 10^{-5}) \\approx 5{,}6 \\times 10^{-10}$."
  },
  {
    name: "Larutan Penyangga Asam",
    tag: ["Asam-Basa"],
    formula: "$$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$$",
    variables: [
      { symbol: "$pH$", meaning: "pH larutan penyangga" },
      { symbol: "$pK_a$", meaning: "$-\\log K_a$ asam lemah" },
      { symbol: "$[A^-]$", meaning: "konsentrasi basa konjugasi (M)" },
      { symbol: "$[HA]$", meaning: "konsentrasi asam lemah (M)" }
    ],
    description: "Persamaan Henderson-Hasselbalch untuk penyangga asam (campuran asam lemah dengan basa konjugasinya). pH relatif stabil terhadap penambahan sedikit asam atau basa.",
    example: "Penyangga CH₃COOH 0,1 M + CH₃COONa 0,1 M ($pK_a = 4{,}74$): pH = $4{,}74 + \\log(0{,}1/0{,}1) = 4{,}74$."
  },
  {
    name: "Larutan Penyangga Basa",
    tag: ["Asam-Basa"],
    formula: "$$pOH = pK_b + \\log\\frac{[BH^+]}{[B]}$$",
    variables: [
      { symbol: "$pOH$", meaning: "pOH larutan penyangga" },
      { symbol: "$pK_b$", meaning: "$-\\log K_b$ basa lemah" },
      { symbol: "$[BH^+]$", meaning: "konsentrasi asam konjugasi (M)" },
      { symbol: "$[B]$", meaning: "konsentrasi basa lemah (M)" }
    ],
    description: "Persamaan Henderson-Hasselbalch untuk penyangga basa (campuran basa lemah dengan asam konjugasinya). Menghitung pOH terlebih dahulu, lalu pH = 14 − pOH.",
    example: "Penyangga NH₃ 0,1 M + NH₄Cl 0,1 M ($pK_b = 4{,}74$): pOH = $4{,}74 + \\log(0{,}1/0{,}1) = 4{,}74$, pH = 9,26."
  },
  {
    name: "Hasil Kali Kelarutan (Ksp)",
    tag: ["Kelarutan"],
    formula: "$$A_xB_y(s) \\rightleftharpoons xA^{y+} + yB^{x-}, \\quad K_{sp} = [A^{y+}]^x \\cdot [B^{x-}]^y$$",
    variables: [
      { symbol: "$K_{sp}$", meaning: "hasil kali kelarutan" },
      { symbol: "$[A^{y+}]$", meaning: "konsentrasi ion A dalam larutan jenuh (M)" },
      { symbol: "$[B^{x-}]$", meaning: "konsentrasi ion B dalam larutan jenuh (M)" }
    ],
    description: "Ksp menyatakan hasil kali konsentrasi ion-ion dalam larutan jenuh garam sukar larut. Semakin besar Ksp, semakin mudah larut garam tersebut.",
    example: "AgCl ($Ag^+ + Cl^-$): $K_{sp} = [Ag^+][Cl^-]$. Jika $[Ag^+] = [Cl^-] = 1{,}3 \\times 10^{-5}$ M, maka $K_{sp} = 1{,}7 \\times 10^{-10}$."
  },
  {
    name: "Kelarutan dari Ksp",
    tag: ["Kelarutan"],
    formula: "$$K_{sp} = x^x \\cdot y^y \\cdot s^{(x+y)}$$",
    variables: [
      { symbol: "$s$", meaning: "kelarutan molar garam (mol/L)" },
      { symbol: "$x, y$", meaning: "koefisien ion A dan ion B dalam rumus garam" },
      { symbol: "$K_{sp}$", meaning: "hasil kali kelarutan" }
    ],
    description: "Menghitung kelarutan molar garam sukar larut dari nilai Ksp. Hubungan bergantung pada stoikiometri disosiasi garam.",
    example: "AgCl ($x=1, y=1$): $K_{sp} = s^2$, sehingga $s = \\sqrt{K_{sp}} = \\sqrt{1{,}7 \\times 10^{-10}} \\approx 1{,}3 \\times 10^{-5}$ M. $Ag_2CrO_4$ ($x=2, y=1$): $K_{sp} = 4s^3$."
  },
  {
    name: "Persamaan Gas Ideal",
    tag: ["Gas"],
    formula: "$$PV = nRT$$",
    variables: [
      { symbol: "$P$", meaning: "tekanan gas (atm)" },
      { symbol: "$V$", meaning: "volume gas (L)" },
      { symbol: "$n$", meaning: "jumlah mol gas (mol)" },
      { symbol: "$R$", meaning: "konstanta gas, $0{,}0821\\ \\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$" },
      { symbol: "$T$", meaning: "suhu absolut (K)" }
    ],
    description: "Persamaan gas ideal menghubungkan tekanan, volume, jumlah mol, dan suhu gas. Berlaku untuk gas ideal pada tekanan rendah dan suhu tinggi.",
    example: "2 mol gas pada 300 K dalam volume 24,6 L: $P = nRT/V = (2 \\times 0{,}0821 \\times 300)/24{,}6 = 2$ atm."
  },
  {
    name: "Hukum Boyle",
    tag: ["Gas"],
    formula: "$$P_1 V_1 = P_2 V_2 \\quad (T\\ \\text{konstan})$$",
    variables: [
      { symbol: "$P_1, P_2$", meaning: "tekanan awal dan akhir gas (atm)" },
      { symbol: "$V_1, V_2$", meaning: "volume awal dan akhir gas (L)" }
    ],
    description: "Pada suhu tetap, tekanan gas berbanding terbalik dengan volumenya. Jika volume diperkecil, tekanan bertambah, dan sebaliknya.",
    example: "Gas 2 L pada 1 atm dimampatkan menjadi 0,5 L (suhu tetap): $P_2 = (1 \\times 2)/0{,}5 = 4$ atm."
  },
  {
    name: "Hukum Charles",
    tag: ["Gas"],
    formula: "$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\quad (P\\ \\text{konstan})$$",
    variables: [
      { symbol: "$V_1, V_2$", meaning: "volume awal dan akhir (L)" },
      { symbol: "$T_1, T_2$", meaning: "suhu absolut awal dan akhir (K)" }
    ],
    description: "Pada tekanan tetap, volume gas berbanding lurus dengan suhu absolutnya. Jika suhu gas dinaikkan, volumenya bertambah.",
    example: "Gas 2 L pada 300 K dipanaskan ke 600 K (tekanan tetap): $V_2 = (2 \\times 600)/300 = 4$ L."
  },
  {
    name: "Hukum Gay-Lussac",
    tag: ["Gas"],
    formula: "$$\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\quad (V\\ \\text{konstan})$$",
    variables: [
      { symbol: "$P_1, P_2$", meaning: "tekanan awal dan akhir (atm)" },
      { symbol: "$T_1, T_2$", meaning: "suhu absolut awal dan akhir (K)" }
    ],
    description: "Pada volume tetap, tekanan gas berbanding lurus dengan suhu absolutnya. Jika suhu dinaikkan, tekanan bertambah.",
    example: "Ban mobil pada 300 K dengan 2 atm dipanaskan ke 350 K (volume tetap): $P_2 = (2 \\times 350)/300 \\approx 2{,}33$ atm."
  },
  {
    name: "Hukum Avogadro",
    tag: ["Gas"],
    formula: "$$\\frac{V_1}{n_1} = \\frac{V_2}{n_2} \\quad (P, T\\ \\text{konstan})$$",
    variables: [
      { symbol: "$V_1, V_2$", meaning: "volume gas (L)" },
      { symbol: "$n_1, n_2$", meaning: "jumlah mol gas (mol)" }
    ],
    description: "Pada suhu dan tekanan yang sama, volume gas berbanding lurus dengan jumlah molnya. Gas dengan volume sama mengandung jumlah molekul yang sama.",
    example: "1 mol gas $O_2$ (22,4 L) dan 1 mol gas $N_2$ (22,4 L) pada STP mengandung jumlah molekul yang sama, $6{,}022 \\times 10^{23}$."
  },
  {
    name: "Hukum Dalton (Tekanan Parsial)",
    tag: ["Gas"],
    formula: "$$P_{total} = P_1 + P_2 + \\cdots + P_n$$",
    variables: [
      { symbol: "$P_{total}$", meaning: "tekanan total campuran gas (atm)" },
      { symbol: "$P_i$", meaning: "tekanan parsial gas ke-$i$ (atm)" }
    ],
    description: "Tekanan total campuran gas ideal sama dengan jumlah tekanan parsial masing-masing gas penyusunnya. Tekanan parsial adalah tekanan yang akan diberikan gas tersebut jika menempati volume itu sendirian.",
    example: "Udara kering 1 atm tersusun dari $N_2$ 0,78 atm, $O_2$ 0,21 atm, dan gas lain 0,01 atm."
  },
  {
    name: "Persamaan Van der Waals",
    tag: ["Gas"],
    formula: "$$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$$",
    variables: [
      { symbol: "$P$", meaning: "tekanan gas (atm)" },
      { symbol: "$V$", meaning: "volume gas (L)" },
      { symbol: "$n$", meaning: "jumlah mol gas (mol)" },
      { symbol: "$a$", meaning: "konstanta tarik-menarik antarmolekul ($\\text{L}^2\\cdot\\text{atm/mol}^2$)" },
      { symbol: "$b$", meaning: "volume efektif per mol molekul ($\\text{L/mol}$)" }
    ],
    description: "Persamaan gas nyata yang memperhitungkan volume molekul ($b$) dan gaya tarik antarmolekul ($a$). Lebih akurat daripada gas ideal pada tekanan tinggi.",
    example: "Gas $CO_2$ dengan $a = 3{,}59$ dan $b = 0{,}0427$ menyimpang dari gas ideal pada tekanan tinggi karena gaya tarik antarmolekul signifikan."
  },
  {
    name: "Massa Jenis Gas",
    tag: ["Gas"],
    formula: "$$\\rho = \\frac{P \\cdot M_r}{R \\cdot T}$$",
    variables: [
      { symbol: "$\\rho$", meaning: "massa jenis gas (g/L)" },
      { symbol: "$P$", meaning: "tekanan gas (atm)" },
      { symbol: "$M_r$", meaning: "massa molar relatif gas (g/mol)" },
      { symbol: "$R$", meaning: "konstanta gas, $0{,}0821\\ \\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$" },
      { symbol: "$T$", meaning: "suhu absolut (K)" }
    ],
    description: "Menghitung massa jenis gas dari tekanan, massa molar, dan suhunya. Gas dengan massa molar besar lebih rapat pada kondisi yang sama.",
    example: "$CO_2$ ($M_r = 44$) pada 1 atm dan 273 K: $\\rho = (1 \\times 44)/(0{,}0821 \\times 273) \\approx 1{,}96$ g/L."
  },
  {
    name: "Hukum Graham (Difusi Gas)",
    tag: ["Gas"],
    formula: "$$\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}$$",
    variables: [
      { symbol: "$r_1, r_2$", meaning: "laju difusi/efusi gas 1 dan 2" },
      { symbol: "$M_1, M_2$", meaning: "massa molar gas 1 dan 2 (g/mol)" }
    ],
    description: "Laju difusi atau efusi gas berbanding terbalik dengan akar kuadrat massa molarnya. Gas yang lebih ringan berdifusi lebih cepat.",
    example: "Gas $H_2$ ($M_r = 2$) berdifusi $\\sqrt{32/2} = 4$ kali lebih cepat daripada $O_2$ ($M_r = 32$)."
  },
  {
    name: "Kalor (Perubahan Suhu)",
    tag: ["Termokimia"],
    formula: "$$Q = m \\cdot c \\cdot \\Delta T$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor yang diserap/dilepas (J)" },
      { symbol: "$m$", meaning: "massa zat (g)" },
      { symbol: "$c$", meaning: "kalor jenis zat (J/(g·°C))" },
      { symbol: "$\\Delta T$", meaning: "perubahan suhu (°C atau K)" }
    ],
    description: "Menghitung kalor yang diperlukan atau dilepaskan ketika suhu suatu zat berubah. Kalor jenis air adalah $4{,}18$ J/(g·°C).",
    example: "Memanaskan 200 g air ($c = 4{,}18$) dari 25°C ke 75°C: $Q = 200 \\times 4{,}18 \\times 50 = 41.800$ J = 41,8 kJ."
  },
  {
    name: "Kalor Lebur",
    tag: ["Termokimia"],
    formula: "$$Q = m \\cdot L_f$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor lebur yang dibutuhkan (J)" },
      { symbol: "$m$", meaning: "massa zat (g)" },
      { symbol: "$L_f$", meaning: "kalor lebur spesifik zat (J/g), untuk es ≈ 334 J/g" }
    ],
    description: "Kalor yang dibutuhkan untuk mengubah wujud zat dari padat menjadi cair pada titik leburnya, tanpa perubahan suhu.",
    example: "Meleburkan 100 g es pada 0°C: $Q = 100 \\times 334 = 33.400$ J = 33,4 kJ."
  },
  {
    name: "Kalor Uap",
    tag: ["Termokimia"],
    formula: "$$Q = m \\cdot L_v$$",
    variables: [
      { symbol: "$Q$", meaning: "kalor uap yang dibutuhkan (J)" },
      { symbol: "$m$", meaning: "massa zat (g)" },
      { symbol: "$L_v$", meaning: "kalor uap spesifik zat (J/g), untuk air ≈ 2.260 J/g" }
    ],
    description: "Kalor yang dibutuhkan untuk mengubah wujud zat dari cair menjadi gas pada titik didihnya, tanpa perubahan suhu.",
    example: "Menguapkan 50 g air pada 100°C: $Q = 50 \\times 2.260 = 113.000$ J = 113 kJ."
  },
  {
    name: "Hukum Hess",
    tag: ["Termokimia"],
    formula: "$$\\Delta H_{reaksi} = \\sum \\Delta H_{langkah}$$",
    variables: [
      { symbol: "$\\Delta H_{reaksi}$", meaning: "perubahan entalpi reaksi total (kJ)" },
      { symbol: "$\\Delta H_{langkah}$", meaning: "perubahan entalpi tiap langkah reaksi (kJ)" }
    ],
    description: "Perubahan entalpi total reaksi sama dengan jumlah perubahan entalpi setiap langkahnya, terlepas dari jalur yang ditempuh. Hukum ini memungkinkan perhitungan entalpi reaksi yang sulit diukur langsung.",
    example: "$C + O_2 \\to CO_2$ dapat dihitung dari $C + \\tfrac{1}{2}O_2 \\to CO$ ($-110{,}5$ kJ) + $CO + \\tfrac{1}{2}O_2 \\to CO_2$ ($-283$ kJ) = $-393{,}5$ kJ."
  },
  {
    name: "Entalpi Pembentukan Standar",
    tag: ["Termokimia"],
    formula: "$$\\Delta H_{reaksi}^\\circ = \\sum \\Delta H_f^\\circ(\\text{produk}) - \\sum \\Delta H_f^\\circ(\\text{reaktan})$$",
    variables: [
      { symbol: "$\\Delta H_{reaksi}^\\circ$", meaning: "perubahan entalpi standar reaksi (kJ)" },
      { symbol: "$\\Delta H_f^\\circ$", meaning: "entalpi pembentukan standar (kJ/mol)" }
    ],
    description: "Entalpi reaksi dapat dihitung dari selisih entalpi pembentukan standar produk dan reaktan. Entalpi pembentukan unsur murni dalam keadaan standar adalah nol.",
    example: "Pembakaran CH₄: $CH_4 + 2O_2 \\to CO_2 + 2H_2O$. $\\Delta H^\\circ = [(-393{,}5) + 2(-285{,}8)] - [(-74{,}8) + 0] = -890{,}3$ kJ/mol."
  },
  {
    name: "Energi Ikatan",
    tag: ["Termokimia"],
    formula: "$$\\Delta H_{reaksi} = \\sum E_{ikatan\\ putus} - \\sum E_{ikatan\\ terbentuk}$$",
    variables: [
      { symbol: "$\\Delta H_{reaksi}$", meaning: "perubahan entalpi reaksi (kJ)" },
      { symbol: "$E_{ikatan\\ putus}$", meaning: "total energi ikatan pada reaktan yang diputus (kJ)" },
      { symbol: "$E_{ikatan\\ terbentuk}$", meaning: "total energi ikatan pada produk yang terbentuk (kJ)" }
    ],
    description: "Entalpi reaksi dapat dihitung dari selisih energi ikatan yang diputus pada reaktan dan energi ikatan yang terbentuk pada produk. Memutus ikatan memerlukan energi, membentuk ikatan melepas energi.",
    example: "Untuk $H_2 + Cl_2 \\to 2HCl$: $\\Delta H = (436 + 243) - (2 \\times 431) = -183$ kJ."
  },
  {
    name: "Energi Bebas Gibbs",
    tag: ["Termodinamika"],
    formula: "$$\\Delta G = \\Delta H - T\\Delta S$$",
    variables: [
      { symbol: "$\\Delta G$", meaning: "perubahan energi bebas Gibbs (kJ)" },
      { symbol: "$\\Delta H$", meaning: "perubahan entalpi (kJ)" },
      { symbol: "$T$", meaning: "suhu absolut (K)" },
      { symbol: "$\\Delta S$", meaning: "perubahan entropi (kJ/K)" }
    ],
    description: "Menentukan spontanitas reaksi: $\\Delta G < 0$ spontan (eksergonik), $\\Delta G > 0$ tidak spontan (endergonik), $\\Delta G = 0$ kesetimbangan.",
    example: "Reaksi dengan $\\Delta H = -100$ kJ dan $\\Delta S = 0{,}2$ kJ/K pada 300 K: $\\Delta G = -100 - (300 \\times 0{,}2) = -160$ kJ → spontan."
  },
  {
    name: "Entalpi dari Kalorimeter",
    tag: ["Termokimia"],
    formula: "$$q_{reaksi} = -q_{kalorimeter} = -(m \\cdot c \\cdot \\Delta T)$$",
    variables: [
      { symbol: "$q_{reaksi}$", meaning: "kalor reaksi (J)" },
      { symbol: "$q_{kalorimeter}$", meaning: "kalor yang diserap larutan/kalorimeter (J)" },
      { symbol: "$m$", meaning: "massa larutan (g)" },
      { symbol: "$c$", meaning: "kalor jenis larutan (J/(g·°C)), ≈ 4,18 untuk larutan encer" },
      { symbol: "$\\Delta T$", meaning: "perubahan suhu (°C)" }
    ],
    description: "Menghitung kalor reaksi dari kenaikan suhu larutan dalam kalorimeter. Kalor yang dilepas reaksi sama dengan kalor yang diserap larutan tetapi berlawanan tanda.",
    example: "Reaksi dalam 100 g larutan menaikkan suhu 5°C: $q = -(100 \\times 4{,}18 \\times 5) = -2.090$ J = $-2{,}09$ kJ (eksotermik)."
  },
  {
    name: "Konstanta Kesetimbangan Kc",
    tag: ["Kesetimbangan"],
    formula: "$$K_c = \\frac{[C]^c \\cdot [D]^d}{[A]^a \\cdot [B]^b}$$",
    variables: [
      { symbol: "$K_c$", meaning: "konstanta kesetimbangan berdasarkan konsentrasi" },
      { symbol: "$[A], [B]$", meaning: "konsentrasi reaktan (M)" },
      { symbol: "$[C], [D]$", meaning: "konsentrasi produk (M)" },
      { symbol: "$a, b, c, d$", meaning: "koefisien stoikiometri" }
    ],
    description: "Kc menyatakan perbandingan konsentrasi produk dan reaktan pada kesetimbangan, masing-masing dipangkatkan koefisiennya. Nilai Kc hanya bergantung pada suhu.",
    example: "$N_2 + 3H_2 \\rightleftharpoons 2NH_3$: $K_c = [NH_3]^2/([N_2][H_2]^3)$."
  },
  {
    name: "Konstanta Kesetimbangan Kp",
    tag: ["Kesetimbangan"],
    formula: "$$K_p = \\frac{(P_C)^c \\cdot (P_D)^d}{(P_A)^a \\cdot (P_B)^b}$$",
    variables: [
      { symbol: "$K_p$", meaning: "konstanta kesetimbangan berdasarkan tekanan parsial" },
      { symbol: "$P_A, P_B$", meaning: "tekanan parsial reaktan (atm)" },
      { symbol: "$P_C, P_D$", meaning: "tekanan parsial produk (atm)" },
      { symbol: "$a, b, c, d$", meaning: "koefisien stoikiometri" }
    ],
    description: "Kp menyatakan konstanta kesetimbangan untuk reaksi gas, dinyatakan dalam tekanan parsial. Digunakan ketika reaksi melibatkan gas.",
    example: "$N_2 + 3H_2 \\rightleftharpoons 2NH_3$: $K_p = (P_{NH_3})^2/(P_{N_2} \\cdot (P_{H_2})^3)$."
  },
  {
    name: "Hubungan Kc dan Kp",
    tag: ["Kesetimbangan"],
    formula: "$$K_p = K_c \\cdot (RT)^{\\Delta n}$$",
    variables: [
      { symbol: "$K_p$", meaning: "konstanta kesetimbangan tekanan" },
      { symbol: "$K_c$", meaning: "konstanta kesetimbangan konsentrasi" },
      { symbol: "$R$", meaning: "konstanta gas, $0{,}0821\\ \\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$" },
      { symbol: "$T$", meaning: "suhu absolut (K)" },
      { symbol: "$\\Delta n$", meaning: "selisih jumlah mol gas produk dan reaktan" }
    ],
    description: "Menghubungkan Kp dan Kc untuk reaksi gas. Jika $\\Delta n = 0$, maka $K_p = K_c$.",
    example: "Untuk $N_2 + 3H_2 \\rightleftharpoons 2NH_3$, $\\Delta n = 2 - 4 = -2$. Pada 298 K: $K_p = K_c (0{,}0821 \\times 298)^{-2} \\approx K_c/597$."
  },
  {
    name: "Derajat Disosiasi",
    tag: ["Kesetimbangan"],
    formula: "$$\\alpha = \\frac{n_{terurai}}{n_{mula-mula}}$$",
    variables: [
      { symbol: "$\\alpha$", meaning: "derajat disosiasi (0 sampai 1)" },
      { symbol: "$n_{terurai}$", meaning: "jumlah mol zat yang terurai (mol)" },
      { symbol: "$n_{mula-mula}$", meaning: "jumlah mol zat mula-mula (mol)" }
    ],
    description: "Derajat disosiasi menyatakan fraksi mol zat yang terurai pada kesetimbangan. Digunakan untuk menghitung konsentrasi kesetimbangan dari konsentrasi awal.",
    example: "2 mol $PCl_5$ terurai dengan $\\alpha = 0{,}4$: $n_{terurai} = 0{,}8$ mol, sisa $PCl_5$ = 1,2 mol; terbentuk 0,8 mol $PCl_3$ dan 0,8 mol $Cl_2$."
  },
  {
    name: "Persamaan Arrhenius",
    tag: ["Kinetika"],
    formula: "$$k = A \\cdot e^{-E_a/(RT)}$$",
    variables: [
      { symbol: "$k$", meaning: "konstanta laju reaksi ($\\text{s}^{-1}$ atau $\\text{M}^{-1}\\text{s}^{-1}$)" },
      { symbol: "$A$", meaning: "faktor pra-eksponensial (faktor frekuensi)" },
      { symbol: "$E_a$", meaning: "energi aktivasi (J/mol)" },
      { symbol: "$R$", meaning: "konstanta gas, $8{,}314\\ \\text{J/(mol}\\cdot\\text{K)}$" },
      { symbol: "$T$", meaning: "suhu absolut (K)" }
    ],
    description: "Menyatakan ketergantungan konstanta laju reaksi terhadap suhu. Semakin tinggi suhu atau semakin rendah energi aktivasi, semakin cepat reaksi berlangsung.",
    example: "Reaksi dengan $E_a = 50$ kJ/mol dan $A = 10^{10}\\ \\text{s}^{-1}$ pada 300 K: $k \\approx 2 \\times 10^{1}\\ \\text{s}^{-1}$."
  },
  {
    name: "Hukum Laju Reaksi",
    tag: ["Kinetika"],
    formula: "$$v = k \\cdot [A]^m \\cdot [B]^n$$",
    variables: [
      { symbol: "$v$", meaning: "laju reaksi (M/s)" },
      { symbol: "$k$", meaning: "konstanta laju reaksi" },
      { symbol: "$[A], [B]$", meaning: "konsentrasi reaktan (M)" },
      { symbol: "$m, n$", meaning: "orde reaksi terhadap A dan B (ditentukan eksperimen)" }
    ],
    description: "Laju reaksi bergantung pada konstanta laju dan konsentrasi reaktan dipangkatkan orde reaksinya. Orde total = m + n, ditentukan secara eksperimen bukan dari koefisien stoikiometri.",
    example: "Reaksi $v = k[A]^2[B]$ memiliki orde total 3. Jika $[A]$ digandakan, laju menjadi 4 kali; jika $[B]$ digandakan, laju menjadi 2 kali."
  },
  {
    name: "Waktu Paruh Orde Satu",
    tag: ["Kinetika"],
    formula: "$$t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0{,}693}{k}$$",
    variables: [
      { symbol: "$t_{1/2}$", meaning: "waktu paruh reaksi (s)" },
      { symbol: "$k$", meaning: "konstanta laju orde satu ($\\text{s}^{-1}$)" }
    ],
    description: "Waktu paruh reaksi orde satu adalah waktu yang diperlukan agar konsentrasi reaktan berkurang menjadi setengahnya. Nilai ini konstan, tidak bergantung pada konsentrasi awal.",
    example: "Reaksi peluruhan radioaktif dengan $k = 0{,}01\\ \\text{tahun}^{-1}$: $t_{1/2} = 0{,}693/0{,}01 = 69{,}3$ tahun."
  },
  {
    name: "Hukum Faraday I",
    tag: ["Elektrokimia"],
    formula: "$$m = \\frac{A_r \\cdot I \\cdot t}{n \\cdot F}$$",
    variables: [
      { symbol: "$m$", meaning: "massa zat yang diendapkan/dilarutkan (g)" },
      { symbol: "$A_r$", meaning: "massa atom relatif zat (g/mol)" },
      { symbol: "$I$", meaning: "arus listrik (A)" },
      { symbol: "$t$", meaning: "waktu elektrolisis (s)" },
      { symbol: "$n$", meaning: "jumlah elektron yang ditransfer per ion" },
      { symbol: "$F$", meaning: "konstanta Faraday, 96.485 C/mol" }
    ],
    description: "Massa zat yang diendapkan atau dilarutkan pada elektroda sebanding dengan jumlah muatan listrik yang mengalir selama elektrolisis.",
    example: "Elektrolisis $AgNO_3$ dengan 2 A selama 965 s ($A_r$ Ag = 108, $n = 1$): $m = (108 \\times 2 \\times 965)/(1 \\times 96.485) = 2{,}16$ g."
  },
  {
    name: "Persamaan Nernst",
    tag: ["Elektrokimia"],
    formula: "$$E = E^\\circ - \\frac{0{,}0592}{n} \\log Q \\quad (25^\\circ C)$$",
    variables: [
      { symbol: "$E$", meaning: "potensial sel aktual (V)" },
      { symbol: "$E^\\circ$", meaning: "potensial sel standar (V)" },
      { symbol: "$n$", meaning: "jumlah elektron yang ditransfer" },
      { symbol: "$Q$", meaning: "hasil bagi reaksi" }
    ],
    description: "Menghitung potensial sel elektrokimia ketika konsentrasi tidak standar. Konstanta 0,0592 berasal dari RT/F pada 25°C.",
    example: "Sel Daniell ($E^\\circ = 1{,}10$ V, $n=2$) dengan $[Zn^{2+}] = 1$ M dan $[Cu^{2+}] = 0{,}1$ M: $E = 1{,}10 - (0{,}0592/2)\\log(10) \\approx 1{,}07$ V."
  },
  {
    name: "Potensial Sel Standar",
    tag: ["Elektrokimia"],
    formula: "$$E^\\circ_{sel} = E^\\circ_{katoda} - E^\\circ_{anoda}$$",
    variables: [
      { symbol: "$E^\\circ_{sel}$", meaning: "potensial sel standar (V)" },
      { symbol: "$E^\\circ_{katoda}$", meaning: "potensial reduksi standar katoda (V)" },
      { symbol: "$E^\\circ_{anoda}$", meaning: "potensial reduksi standar anoda (V)" }
    ],
    description: "Potensial sel standar dihitung dari selisih potensial reduksi standar katoda dan anoda. Nilai positif menunjukkan reaksi sel spontan.",
    example: "Sel dengan katoda Cu ($E^\\circ = +0{,}34$ V) dan anoda Zn ($E^\\circ = -0{,}76$ V): $E^\\circ_{sel} = 0{,}34 - (-0{,}76) = 1{,}10$ V."
  }
];
