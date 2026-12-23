var data = [
  {
    name: "Rumus Kuadratik (Rumus ABC)",
    tag: ["Aljabar"],
    formula: "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
    variables: [
      { symbol: "$x$", meaning: "akar-akar (solusi) persamaan kuadrat" },
      { symbol: "$a$", meaning: "koefisien dari $x^2$, dengan $a \\neq 0$" },
      { symbol: "$b$", meaning: "koefisien dari $x$" },
      { symbol: "$c$", meaning: "konstanta (suku tetap)" },
      { symbol: "$b^2 - 4ac$", meaning: "diskriminan, menentukan sifat akar" },
      { symbol: "$\\pm$", meaning: "menghasilkan dua nilai, satu dengan $+$ dan satu dengan $-$" }
    ],
    description: "Menentukan akar-akar persamaan kuadrat $ax^2 + bx + c = 0$ dengan syarat $a \\neq 0$. Nilai $b^2 - 4ac$ disebut diskriminan: positif (dua akar real berbeda), nol (akar real kembar), atau negatif (akar kompleks konjugat).",
    example: "Untuk $2x^2 - 4x - 6 = 0$ dengan $a=2$, $b=-4$, $c=-6$: diskriminan $= (-4)^2 - 4(2)(-6) = 64$, sehingga $x = \\frac{4 \\pm 8}{4}$, diperoleh $x = 3$ atau $x = -1$."
  },
  {
    name: "Selisih Kuadrat",
    tag: ["Aljabar"],
    formula: "$$a^2 - b^2 = (a - b)(a + b)$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Selisih dua bilangan yang dikuadratkan selalu dapat difaktorkan menjadi hasil kali antara selisih dan jumlah kedua bilangan tersebut.",
    example: "$x^2 - 9 = (x - 3)(x + 3)$. Begitu juga $4y^2 - 25 = (2y - 5)(2y + 5)$."
  },
  {
    name: "Ekspansi Kuadrat Binomial",
    tag: ["Aljabar"],
    formula: "$$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$$",
    variables: [
      { symbol: "$a$", meaning: "suku pertama binomial" },
      { symbol: "$b$", meaning: "suku kedua binomial" },
      { symbol: "$\\pm$", meaning: "tanda atas dan bawah konsisten dengan tanda di ruas kiri" }
    ],
    description: "Menjabarkan kuadrat penjumlahan atau selisih dua suku. Hasilnya selalu tiga suku: kuadrat suku pertama, dua kali hasil kali kedua suku, dan kuadrat suku kedua.",
    example: "$(x + 3)^2 = x^2 + 6x + 9$. Untuk selisih: $(x - 5)^2 = x^2 - 10x + 25$."
  },
  {
    name: "Ekspansi Kubus Jumlah",
    tag: ["Aljabar"],
    formula: "$$(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Menjabarkan pangkat tiga dari penjumlahan dua suku. Koefisien yang muncul adalah 1, 3, 3, 1—sesuai dengan baris keempat segitiga Pascal.",
    example: "$(x + 2)^3 = x^3 + 6x^2 + 12x + 8$."
  },
  {
    name: "Ekspansi Kubus Selisih",
    tag: ["Aljabar"],
    formula: "$$(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Menjabarkan pangkat tiga dari selisih dua suku. Tanda-tanda suku berselang-seling: positif, negatif, positif, negatif.",
    example: "$(x - 2)^3 = x^3 - 6x^2 + 12x - 8$."
  },
  {
    name: "Jumlah Kubus",
    tag: ["Aljabar"],
    formula: "$$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Memfaktorkan penjumlahan dua kubus menjadi hasil kali binomial dan trinomial. Faktor trinomial $a^2 - ab + b^2$ tidak dapat difaktorkan lebih lanjut atas bilangan real.",
    example: "$8x^3 + 27 = (2x + 3)(4x^2 - 6x + 9)$."
  },
  {
    name: "Selisih Kubus",
    tag: ["Aljabar"],
    formula: "$$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Memfaktorkan selisih dua kubus menjadi hasil kali binomial dan trinomial. Faktor trinomial $a^2 + ab + b^2$ tidak memiliki faktor linear atas bilangan real.",
    example: "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$."
  },
  {
    name: "Teorema Pythagoras",
    tag: ["Geometri"],
    formula: "$$a^2 + b^2 = c^2$$",
    variables: [
      { symbol: "$a, b$", meaning: "panjang kedua sisi tegak (kaki) segitiga siku-siku" },
      { symbol: "$c$", meaning: "panjang sisi miring (hipotenusa)" }
    ],
    description: "Pada segitiga siku-siku, kuadrat panjang sisi miring sama dengan jumlah kuadrat panjang kedua sisi tegaknya. Teorema ini hanya berlaku untuk segitiga siku-siku (sudut 90°).",
    example: "Segitiga dengan kaki $3$ dan $4$: $c^2 = 3^2 + 4^2 = 25$, sehingga $c = 5$."
  },
  {
    name: "Rumus Jarak",
    tag: ["Geometri Analitik"],
    formula: "$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak antara dua titik pada bidang koordinat" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua" }
    ],
    description: "Jarak antara dua titik pada bidang Kartesius dihitung menggunakan teorema Pythagoras, dengan selisih koordinat sebagai kaki segitiga siku-siku.",
    example: "Jarak antara $(1, 2)$ dan $(4, 6)$: $d = \\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{9 + 16} = 5$."
  },
  {
    name: "Rumus Titik Tengah",
    tag: ["Geometri Analitik"],
    formula: "$$\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$$",
    variables: [
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua" }
    ],
    description: "Koordinat titik tengah segmen garis yang menghubungkan dua titik adalah rata-rata koordinat kedua ujungnya.",
    example: "Titik tengah antara $(1, 2)$ dan $(5, 8)$ adalah $\\left(\\frac{1+5}{2}, \\frac{2+8}{2}\\right) = (3, 5)$."
  },
  {
    name: "Kemiringan Garis (Gradien)",
    tag: ["Geometri Analitik"],
    formula: "$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$",
    variables: [
      { symbol: "$m$", meaning: "kemiringan (gradien) garis" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama pada garis" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua pada garis, dengan $x_2 \\neq x_1$" }
    ],
    description: "Kemiringan garis menyatakan perubahan vertikal dibagi perubahan horizontal antara dua titik. Garis vertikal memiliki kemiringan tak terdefinisi; garis horizontal memiliki kemiringan nol.",
    example: "Garis melalui $(2, 3)$ dan $(5, 9)$: $m = \\frac{9 - 3}{5 - 2} = \\frac{6}{3} = 2$."
  },
  {
    name: "Persamaan Garis Bentuk Titik-Kemiringan",
    tag: ["Geometri Analitik"],
    formula: "$$y - y_1 = m(x - x_1)$$",
    variables: [
      { symbol: "$x, y$", meaning: "variabel koordinat titik pada garis" },
      { symbol: "$(x_1, y_1)$", meaning: "titik yang diketahui pada garis" },
      { symbol: "$m$", meaning: "kemiringan garis" }
    ],
    description: "Bentuk persamaan garis lurus yang menggunakan satu titik pada garis dan kemiringannya. Bentuk ini dapat diubah menjadi bentuk $y = mx + c$ atau $Ax + By + C = 0$.",
    example: "Garis melalui $(2, 3)$ dengan kemiringan $4$: $y - 3 = 4(x - 2)$, yang disederhanakan menjadi $y = 4x - 5$."
  },
  {
    name: "Luas Segitiga (Rumus Heron)",
    tag: ["Geometri"],
    formula: "$$A = \\sqrt{s(s-a)(s-b)(s-c)}$$",
    variables: [
      { symbol: "$A$", meaning: "luas segitiga" },
      { symbol: "$a, b, c$", meaning: "panjang ketiga sisi segitiga" },
      { symbol: "$s$", meaning: "setengah keliling, yaitu $s = \\frac{a+b+c}{2}$" }
    ],
    description: "Menghitung luas segitiga tanpa perlu mengetahui tinggi, cukup dari panjang ketiga sisinya. Rumus ini berlaku untuk semua segitiga yang valid (memenuhi pertidaksamaan segitiga).",
    example: "Segitiga dengan sisi $3, 4, 5$: $s = 6$, sehingga $A = \\sqrt{6 \\cdot 3 \\cdot 2 \\cdot 1} = \\sqrt{36} = 6$."
  },
  {
    name: "Luas Lingkaran",
    tag: ["Geometri"],
    formula: "$$A = \\pi r^2$$",
    variables: [
      { symbol: "$A$", meaning: "luas lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" },
      { symbol: "$\\pi$", meaning: "konstanta pi ($\\approx 3{,}14159$)" }
    ],
    description: "Luas lingkaran sebanding dengan kuadrat jari-jarinya. Jika diketahui diameter $d$, gunakan $r = d/2$ sehingga $A = \\frac{\\pi d^2}{4}$.",
    example: "Lingkaran berjari-jari $5$: $A = \\pi \\cdot 25 = 25\\pi \\approx 78{,}54$ satuan luas."
  },
  {
    name: "Keliling Lingkaran",
    tag: ["Geometri"],
    formula: "$$C = 2\\pi r$$",
    variables: [
      { symbol: "$C$", meaning: "keliling lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" },
      { symbol: "$\\pi$", meaning: "konstanta pi" }
    ],
    description: "Keliling lingkaran sebanding dengan jari-jarinya. Bentuk alternatif: $C = \\pi d$ dengan $d = 2r$ adalah diameter.",
    example: "Lingkaran berjari-jari $7$: $C = 2\\pi \\cdot 7 = 14\\pi \\approx 43{,}98$ satuan panjang."
  },
  {
    name: "Volume Bola",
    tag: ["Geometri Ruang"],
    formula: "$$V = \\frac{4}{3}\\pi r^3$$",
    variables: [
      { symbol: "$V$", meaning: "volume bola" },
      { symbol: "$r$", meaning: "jari-jari bola" }
    ],
    description: "Volume bola sebanding dengan pangkat tiga jari-jarinya. Archimedes membuktikan bahwa volume bola adalah dua pertiga dari volume silinder yang menyelimutinya.",
    example: "Bola berjari-jari $3$: $V = \\frac{4}{3}\\pi \\cdot 27 = 36\\pi \\approx 113{,}1$ satuan volume."
  },
  {
    name: "Luas Permukaan Bola",
    tag: ["Geometri Ruang"],
    formula: "$$A = 4\\pi r^2$$",
    variables: [
      { symbol: "$A$", meaning: "luas permukaan bola" },
      { symbol: "$r$", meaning: "jari-jari bola" }
    ],
    description: "Luas permukaan bola sama dengan empat kali luas lingkaran besar (lingkaran dengan jari-jari yang sama). Menariknya, luas ini sama dengan luas selimut silinder yang menyelimuti bola.",
    example: "Bola berjari-jari $3$: $A = 4\\pi \\cdot 9 = 36\\pi \\approx 113{,}1$ satuan luas."
  },
  {
    name: "Volume Silinder",
    tag: ["Geometri Ruang"],
    formula: "$$V = \\pi r^2 h$$",
    variables: [
      { symbol: "$V$", meaning: "volume silinder" },
      { symbol: "$r$", meaning: "jari-jari alas silinder" },
      { symbol: "$h$", meaning: "tinggi silinder" }
    ],
    description: "Volume silinder adalah luas alas (lingkaran) dikalikan tinggi. Prinsip yang sama berlaku untuk semua prisma: volume = luas alas × tinggi.",
    example: "Silinder berjari-jari $2$ dan tinggi $5$: $V = \\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62{,}83$ satuan volume."
  },
  {
    name: "Volume Kerucut",
    tag: ["Geometri Ruang"],
    formula: "$$V = \\frac{1}{3}\\pi r^2 h$$",
    variables: [
      { symbol: "$V$", meaning: "volume kerucut" },
      { symbol: "$r$", meaning: "jari-jari alas kerucut" },
      { symbol: "$h$", meaning: "tinggi kerucut (jarak dari alas ke puncak)" }
    ],
    description: "Volume kerucut adalah sepertiga volume silinder dengan alas dan tinggi yang sama. Prinsip yang sama berlaku untuk semua limas: volume = $\\frac{1}{3}$ × luas alas × tinggi.",
    example: "Kerucut berjari-jari $3$ dan tinggi $4$: $V = \\frac{1}{3}\\pi \\cdot 9 \\cdot 4 = 12\\pi \\approx 37{,}7$ satuan volume."
  },
  {
    name: "Volume Limas",
    tag: ["Geometri Ruang"],
    formula: "$$V = \\frac{1}{3} B h$$",
    variables: [
      { symbol: "$V$", meaning: "volume limas" },
      { symbol: "$B$", meaning: "luas alas limas" },
      { symbol: "$h$", meaning: "tinggi limas" }
    ],
    description: "Volume limas adalah sepertiga dari hasil kali luas alas dan tinggi. Berlaku untuk semua limas, termasuk limas segitiga, segi empat, dan limas beraturan.",
    example: "Limas dengan alas persegi bersisi $3$ (luas $B = 9$) dan tinggi $4$: $V = \\frac{1}{3} \\cdot 9 \\cdot 4 = 12$ satuan volume."
  },
  {
    name: "Luas Trapesium",
    tag: ["Geometri"],
    formula: "$$A = \\frac{1}{2}(a + b)h$$",
    variables: [
      { symbol: "$A$", meaning: "luas trapesium" },
      { symbol: "$a, b$", meaning: "panjang dua sisi sejajar" },
      { symbol: "$h$", meaning: "tinggi trapesium (jarak tegak lurus antara dua sisi sejajar)" }
    ],
    description: "Luas trapesium adalah setengah dari hasil kali jumlah dua sisi sejajar dan tingginya. Secara intuitif, trapesium dapat dipandang sebagai rata-rata panjang sisi sejajar dikalikan tinggi.",
    example: "Trapesium dengan sisi sejajar $4$ dan $6$ serta tinggi $3$: $A = \\frac{1}{2}(4+6)(3) = 15$ satuan luas."
  },
  {
    name: "Luas Jajar Genjang",
    tag: ["Geometri"],
    formula: "$$A = b h$$",
    variables: [
      { symbol: "$A$", meaning: "luas jajar genjang" },
      { symbol: "$b$", meaning: "panjang alas" },
      { symbol: "$h$", meaning: "tinggi (jarak tegak lurus dari alas ke sisi sejajar)" }
    ],
    description: "Luas jajar genjang sama dengan hasil kali panjang alas dan tingginya. Jika jajar genjang memiliki sisi miring $s$, maka $h = s \\sin \\theta$ dengan $\\theta$ adalah sudut antara alas dan sisi miring.",
    example: "Jajar genjang dengan alas $5$ dan tinggi $3$: $A = 5 \\cdot 3 = 15$ satuan luas."
  },
  {
    name: "Luas Belah Ketupat",
    tag: ["Geometri"],
    formula: "$$A = \\frac{1}{2} d_1 d_2$$",
    variables: [
      { symbol: "$A$", meaning: "luas belah ketupat" },
      { symbol: "$d_1$", meaning: "panjang diagonal pertama" },
      { symbol: "$d_2$", meaning: "panjang diagonal kedua" }
    ],
    description: "Luas belah ketupat adalah setengah dari hasil kali panjang kedua diagonalnya. Rumus yang sama juga berlaku untuk semua layang-layang (kite), karena diagonal-diagonalnya saling tegak lurus.",
    example: "Belah ketupat dengan diagonal $6$ dan $8$: $A = \\frac{1}{2} \\cdot 6 \\cdot 8 = 24$ satuan luas."
  },
  {
    name: "Hukum Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "panjang sisi-sisi segitiga yang berhadapan dengan sudut A, B, C" },
      { symbol: "$A, B, C$", meaning: "besar sudut-sudut segitiga" }
    ],
    description: "Perbandingan panjang sisi dengan sinus sudut di hadapannya bernilai sama untuk ketiga sisi dalam segitiga apa pun. Hukum ini berguna untuk menyelesaikan segitiga jika diketahui dua sudut dan satu sisi, atau dua sisi dan sudut di hadapan salah satunya.",
    example: "Segitiga dengan $A = 30°$, $a = 5$, dan $B = 45°$: $b = \\frac{5 \\sin 45°}{\\sin 30°} = \\frac{5 \\cdot \\sqrt{2}/2}{1/2} = 5\\sqrt{2} \\approx 7{,}07$."
  },
  {
    name: "Hukum Kosinus",
    tag: ["Trigonometri"],
    formula: "$$c^2 = a^2 + b^2 - 2ab \\cos C$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "panjang sisi-sisi segitiga" },
      { symbol: "$C$", meaning: "sudut yang berhadapan dengan sisi $c$" }
    ],
    description: "Hukum Kosinus memperumum teorema Pythagoras untuk semua segitiga. Jika $C = 90°$, maka $\\cos C = 0$ sehingga rumus tereduksi menjadi $c^2 = a^2 + b^2$ (teorema Pythagoras).",
    example: "Segitiga dengan $a = 5$, $b = 7$, $C = 60°$: $c^2 = 25 + 49 - 2(5)(7)\\cos 60° = 74 - 35 = 39$, sehingga $c = \\sqrt{39} \\approx 6{,}24$."
  },
  {
    name: "Identitas Pythagoras Trigonometri",
    tag: ["Trigonometri"],
    formula: "$$\\sin^2\\theta + \\cos^2\\theta = 1$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang (dalam radian atau derajat)" }
    ],
    description: "Identitas fundamental trigonometri yang diturunkan dari teorema Pythagoras pada lingkaran satuan. Identitas ini menjadi dasar bagi banyak identitas trigonometri lainnya, seperti $1 + \\tan^2\\theta = \\sec^2\\theta$ dan $1 + \\cot^2\\theta = \\csc^2\\theta$.",
    example: "Jika $\\sin\\theta = \\frac{3}{5}$ (sudut lancip), maka $\\cos\\theta = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$."
  },
  {
    name: "Rumus Sudut Ganda Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" }
    ],
    description: "Sinus dari dua kali sudut dapat dinyatakan sebagai dua kali hasil kali sinus dan kosinus sudut asal. Rumus ini merupakan kasus khusus dari rumus jumlah sudut $\\sin(\\alpha + \\beta)$ dengan $\\alpha = \\beta = \\theta$.",
    example: "Dengan $\\theta = 30°$: $\\sin 60° = 2\\sin 30°\\cos 30° = 2 \\cdot \\frac{1}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{2}$."
  },
  {
    name: "Rumus Sudut Ganda Kosinus",
    tag: ["Trigonometri"],
    formula: "$$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" }
    ],
    description: "Kosinus dari dua kali sudut dapat dinyatakan dalam tiga bentuk ekuivalen, bergantung pada informasi yang diketahui. Bentuk $2\\cos^2\\theta - 1$ dan $1 - 2\\sin^2\\theta$ diperoleh dengan menggunakan identitas $\\sin^2\\theta + \\cos^2\\theta = 1$.",
    example: "Dengan $\\theta = 30°$: $\\cos 60° = 2\\cos^2 30° - 1 = 2\\left(\\frac{3}{4}\\right) - 1 = \\frac{1}{2}$."
  },
  {
    name: "Rumus Jumlah Sudut Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$$",
    variables: [
      { symbol: "$\\alpha, \\beta$", meaning: "dua sudut sembarang" }
    ],
    description: "Sinus dari jumlah dua sudut dapat dinyatakan sebagai jumlah dari dua hasil kali sinus-kosinus silang. Rumus ini merupakan dasar bagi banyak identitas trigonometri lainnya.",
    example: "Dengan $\\alpha = 30°$, $\\beta = 60°$: $\\sin 90° = \\sin 30°\\cos 60° + \\cos 30°\\sin 60° = \\frac{1}{2} \\cdot \\frac{1}{2} + \\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{1}{4} + \\frac{3}{4} = 1$."
  },
  {
    name: "Rumus Jumlah Sudut Kosinus",
    tag: ["Trigonometri"],
    formula: "$$\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$$",
    variables: [
      { symbol: "$\\alpha, \\beta$", meaning: "dua sudut sembarang" }
    ],
    description: "Kosinus dari jumlah dua sudut dapat dinyatakan sebagai selisih antara hasil kali kosinus-kosinus dan hasil kali sinus-sinus. Perhatikan tanda minus yang membedakannya dari rumus sinus.",
    example: "Dengan $\\alpha = 30°$, $\\beta = 60°$: $\\cos 90° = \\cos 30°\\cos 60° - \\sin 30°\\sin 60° = \\frac{\\sqrt{3}}{2} \\cdot \\frac{1}{2} - \\frac{1}{2} \\cdot \\frac{\\sqrt{3}}{2} = 0$."
  },
  {
    name: "Rumus Jumlah Sudut Tangen",
    tag: ["Trigonometri"],
    formula: "$$\\tan(\\alpha + \\beta) = \\frac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}$$",
    variables: [
      { symbol: "$\\alpha, \\beta$", meaning: "dua sudut sembarang, dengan syarat penyebut tidak nol" }
    ],
    description: "Tangen dari jumlah dua sudut dinyatakan sebagai hasil bagi antara jumlah tangen dan satu dikurangi hasil kali tangen. Rumus ini hanya valid jika $\\tan\\alpha$, $\\tan\\beta$, dan $\\tan(\\alpha+\\beta)$ terdefinisi dan penyebut tidak nol.",
    example: "Dengan $\\alpha = 30°$, $\\beta = 30°$: $\\tan 60° = \\frac{\\frac{1}{\\sqrt{3}} + \\frac{1}{\\sqrt{3}}}{1 - \\frac{1}{3}} = \\frac{2/\\sqrt{3}}{2/3} = \\sqrt{3}$."
  },
  {
    name: "Definisi Turunan",
    tag: ["Kalkulus"],
    formula: "$$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$",
    variables: [
      { symbol: "$f'(x)$", meaning: "turunan fungsi $f$ terhadap $x$" },
      { symbol: "$h$", meaning: "pertambahan variabel yang menuju nol" }
    ],
    description: "Turunan fungsi di titik $x$ didefinisikan sebagai limit dari hasil bagi perbedaan (difference quotient) ketika pertambahan $h$ menuju nol. Definisi ini merupakan fondasi seluruh kalkulus diferensial.",
    example: "Untuk $f(x) = x^2$: $f'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h} = \\lim_{h \\to 0} \\frac{2xh + h^2}{h} = \\lim_{h \\to 0}(2x + h) = 2x$."
  },
  {
    name: "Aturan Pangkat (Power Rule)",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} x^n = n x^{n-1}$$",
    variables: [
      { symbol: "$n$", meaning: "sembarang bilangan real (bilangan bulat, rasional, atau irasional)" },
      { symbol: "$x$", meaning: "variabel" }
    ],
    description: "Turunan dari $x^n$ adalah $n$ dikali $x$ pangkat $n-1$. Aturan ini berlaku untuk semua bilangan real $n$, termasuk bilangan negatif dan pecahan, asalkan $x^n$ dan $x^{n-1}$ terdefinisi.",
    example: "$\\frac{d}{dx} x^3 = 3x^2$; $\\frac{d}{dx} x^{-2} = -2x^{-3}$; $\\frac{d}{dx} \\sqrt{x} = \\frac{d}{dx} x^{1/2} = \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$."
  },
  {
    name: "Aturan Perkalian (Product Rule)",
    tag: ["Kalkulus"],
    formula: "$$(fg)' = f'g + fg'$$",
    variables: [
      { symbol: "$f, g$", meaning: "dua fungsi yang terdiferensialkan" },
      { symbol: "$f', g'$", meaning: "turunan dari masing-masing fungsi" }
    ],
    description: "Turunan dari hasil kali dua fungsi sama dengan turunan fungsi pertama dikali fungsi kedua, ditambah fungsi pertama dikali turunan fungsi kedua. Aturan ini tidak boleh disederhanakan menjadi $f'g'$—kesalahan umum dalam kalkulus.",
    example: "$\\frac{d}{dx}(x^2 \\sin x) = (2x)(\\sin x) + (x^2)(\\cos x) = 2x\\sin x + x^2\\cos x$."
  },
  {
    name: "Aturan Pembagian (Quotient Rule)",
    tag: ["Kalkulus"],
    formula: "$$\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$$",
    variables: [
      { symbol: "$f, g$", meaning: "dua fungsi yang terdiferensialkan, dengan $g \\neq 0$" }
    ],
    description: "Turunan dari hasil bagi dua fungsi adalah (turunan pembilang dikali penyebut) dikurangi (pembilang dikali turunan penyebut), dibagi kuadrat penyebut. Urutan suku pada pembilang penting dan tidak boleh dibalik.",
    example: "$\\frac{d}{dx}\\left(\\frac{x^2 + 1}{x + 1}\\right) = \\frac{2x(x+1) - (x^2+1)(1)}{(x+1)^2} = \\frac{2x^2 + 2x - x^2 - 1}{(x+1)^2} = \\frac{x^2 + 2x - 1}{(x+1)^2}$."
  },
  {
    name: "Aturan Rantai (Chain Rule)",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x)$$",
    variables: [
      { symbol: "$f$", meaning: "fungsi luar yang terdiferensialkan" },
      { symbol: "$g$", meaning: "fungsi dalam yang terdiferensialkan" }
    ],
    description: "Turunan fungsi komposisi sama dengan turunan fungsi luar (dievaluasi pada fungsi dalam) dikali turunan fungsi dalam. Aturan ini adalah salah satu aturan paling penting dalam kalkulus dan menjadi dasar teknik substitusi dalam integral.",
    example: "$\\frac{d}{dx}(x^2 + 1)^3 = 3(x^2 + 1)^2 \\cdot \\frac{d}{dx}(x^2 + 1) = 3(x^2 + 1)^2 \\cdot 2x = 6x(x^2 + 1)^2$."
  },
  {
    name: "Integral Tak Tentu $x^n$",
    tag: ["Kalkulus"],
    formula: "$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\neq -1$$",
    variables: [
      { symbol: "$n$", meaning: "sembarang bilangan real kecuali $-1$" },
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Antiturunan dari $x^n$ adalah $\\frac{x^{n+1}}{n+1}$ ditambah konstanta integrasi. Kondisi $n \\neq -1$ penting karena untuk $n = -1$, antiturunannya melibatkan logaritma natural, bukan bentuk pangkat.",
    example: "$\\int x^3\\,dx = \\frac{x^4}{4} + C$; $\\int \\sqrt{x}\\,dx = \\int x^{1/2}\\,dx = \\frac{x^{3/2}}{3/2} + C = \\frac{2}{3}x^{3/2} + C$."
  },
  {
    name: "Integral Tak Tentu $e^x$",
    tag: ["Kalkulus"],
    formula: "$$\\int e^x\\,dx = e^x + C$$",
    variables: [
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Fungsi eksponensial $e^x$ adalah fungsi yang menjadi antiturunannya sendiri. Sifat ini menjadikannya unik di antara semua fungsi elementer.",
    example: "$\\int 3e^x\\,dx = 3e^x + C$."
  },
  {
    name: "Integral Tak Tentu $1/x$",
    tag: ["Kalkulus"],
    formula: "$$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$$",
    variables: [
      { symbol: "$C$", meaning: "konstanta integrasi" },
      { symbol: "$|x|$", meaning: "nilai mutlak dari $x$" }
    ],
    description: "Antiturunan dari $1/x$ adalah logaritma natural dari nilai mutlak $x$. Tanda nilai mutlak penting karena domain $1/x$ mencakup bilangan negatif, sementara logaritma hanya terdefinisi untuk argumen positif.",
    example: "$\\int \\frac{2}{x}\\,dx = 2\\ln|x| + C$."
  },
  {
    name: "Teorema Dasar Kalkulus (Bagian 2)",
    tag: ["Kalkulus"],
    formula: "$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$",
    variables: [
      { symbol: "$f(x)$", meaning: "fungsi yang kontinu pada interval $[a, b]$" },
      { symbol: "$F(x)$", meaning: "antiturunan dari $f(x)$, yaitu $F'(x) = f(x)$" },
      { symbol: "$a, b$", meaning: "batas bawah dan batas atas integral" }
    ],
    description: "Teorema Dasar Kalkulus menghubungkan turunan dan integral: integral tentu suatu fungsi pada interval sama dengan selisih nilai antiturunannya di kedua ujung interval. Teorema ini menjadi jembatan antara kalkulus diferensial dan integral.",
    example: "$\\int_0^2 x\\,dx = \\left[\\frac{x^2}{2}\\right]_0^2 = \\frac{4}{2} - \\frac{0}{2} = 2$."
  },
  {
    name: "Suku ke-n Barisan Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$U_n = a + (n-1)d$$",
    variables: [
      { symbol: "$U_n$", meaning: "suku ke-n barisan aritmetika" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$d$", meaning: "beda (selisih tetap) antara dua suku berurutan" },
      { symbol: "$n$", meaning: "nomor suku (bilangan asli)" }
    ],
    description: "Barisan aritmetika adalah barisan yang selisih antara dua suku berurutan selalu tetap. Rumus suku ke-n memungkinkan penentuan nilai suku mana pun tanpa harus menghitung semua suku sebelumnya.",
    example: "Barisan dengan $a = 2$ dan $d = 3$: $U_5 = 2 + (5-1)(3) = 2 + 12 = 14$."
  },
  {
    name: "Jumlah n Suku Barisan Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$S_n = \\frac{n}{2}(2a + (n-1)d) = \\frac{n}{2}(a + U_n)$$",
    variables: [
      { symbol: "$S_n$", meaning: "jumlah $n$ suku pertama barisan aritmetika" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$d$", meaning: "beda" },
      { symbol: "$U_n$", meaning: "suku ke-n" },
      { symbol: "$n$", meaning: "banyak suku" }
    ],
    description: "Jumlah $n$ suku pertama barisan aritmetika sama dengan rata-rata suku pertama dan suku ke-n dikali banyak suku. Rumus ini ditemukan oleh Carl Friedrich Gauss yang terkenal.",
    example: "Barisan $2, 5, 8, 11, 14$ ($a=2$, $d=3$, $n=5$): $S_5 = \\frac{5}{2}(2 \\cdot 2 + 4 \\cdot 3) = \\frac{5}{2}(4 + 12) = 40$. Periksa: $2+5+8+11+14 = 40$."
  },
  {
    name: "Suku ke-n Barisan Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$U_n = a \\cdot r^{n-1}$$",
    variables: [
      { symbol: "$U_n$", meaning: "suku ke-n barisan geometri" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$r$", meaning: "rasio (perbandingan tetap) antara dua suku berurutan" },
      { symbol: "$n$", meaning: "nomor suku (bilangan asli)" }
    ],
    description: "Barisan geometri adalah barisan yang perbandingan antara dua suku berurutan selalu tetap. Rumus suku ke-n memungkinkan penentuan nilai suku mana pun secara langsung melalui perpangkatan rasio.",
    example: "Barisan dengan $a = 2$ dan $r = 3$: $U_4 = 2 \\cdot 3^3 = 54$."
  },
  {
    name: "Jumlah n Suku Deret Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$S_n = \\frac{a(r^n - 1)}{r - 1}, \\quad r \\neq 1$$",
    variables: [
      { symbol: "$S_n$", meaning: "jumlah $n$ suku pertama deret geometri" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$r$", meaning: "rasio" },
      { symbol: "$n$", meaning: "banyak suku" }
    ],
    description: "Jumlah $n$ suku pertama deret geometri dihitung dengan rumus pecahan yang melibatkan rasio. Jika $r = 1$, rumus ini tidak berlaku karena penyebutnya nol; dalam kasus $r = 1$, $S_n = na$.",
    example: "Deret $2 + 6 + 18 + 54$ ($a=2$, $r=3$, $n=4$): $S_4 = \\frac{2(3^4 - 1)}{3 - 1} = \\frac{2 \\cdot 80}{2} = 80$. Periksa: $2+6+18+54 = 80$."
  },
  {
    name: "Deret Geometri Tak Hingga",
    tag: ["Barisan dan Deret"],
    formula: "$$S_{\\infty} = \\frac{a}{1 - r}, \\quad |r| < 1$$",
    variables: [
      { symbol: "$S_{\\infty}$", meaning: "jumlah tak hingga deret geometri" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$r$", meaning: "rasio" }
    ],
    description: "Deret geometri tak hingga konvergen (memiliki jumlah terbatas) jika dan hanya jika nilai mutlak rasionya kurang dari 1. Jika $|r| \\geq 1$, deretnya divergen dan tidak memiliki jumlah.",
    example: "Deret $1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots$ ($a=1$, $r=\\frac{1}{2}$): $S_{\\infty} = \\frac{1}{1 - 1/2} = 2$."
  },
  {
    name: "Faktorial",
    tag: ["Kombinatorika"],
    formula: "$$n! = n \\cdot (n-1) \\cdot (n-2) \\cdots 2 \\cdot 1$$",
    variables: [
      { symbol: "$n$", meaning: "bilangan bulat tidak negatif" },
      { symbol: "$n!$", meaning: "faktorial dari $n$" }
    ],
    description: "Faktorial adalah hasil kali semua bilangan bulat positif dari 1 sampai $n$. Berdasarkan konvensi, $0! = 1$. Faktorial menjadi fondasi bagi permutasi, kombinasi, dan teorema binomial.",
    example: "$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$; $0! = 1$; $1! = 1$."
  },
  {
    name: "Permutasi",
    tag: ["Kombinatorika"],
    formula: "$$P(n, r) = \\frac{n!}{(n - r)!}$$",
    variables: [
      { symbol: "$n$", meaning: "jumlah total objek" },
      { symbol: "$r$", meaning: "jumlah objek yang dipilih dan disusun" },
      { symbol: "$P(n, r)$", meaning: "banyak permutasi $r$ objek dari $n$ objek" }
    ],
    description: "Permutasi menghitung banyak cara memilih dan menyusun $r$ objek dari $n$ objek dengan urutan yang diperhatikan. Berbeda dari kombinasi, permutasi membedakan susunan $AB$ dan $BA$.",
    example: "$P(5, 3) = \\frac{5!}{(5-3)!} = \\frac{120}{2} = 60$ cara menyusun 3 objek dari 5 objek."
  },
  {
    name: "Kombinasi",
    tag: ["Kombinatorika"],
    formula: "$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}$$",
    variables: [
      { symbol: "$n$", meaning: "jumlah total objek" },
      { symbol: "$r$", meaning: "jumlah objek yang dipilih" },
      { symbol: "$\\binom{n}{r}$", meaning: "banyak kombinasi $r$ objek dari $n$ objek" }
    ],
    description: "Kombinasi menghitung banyak cara memilih $r$ objek dari $n$ objek tanpa memperhatikan urutan. Nilai kombinasi selalu sama dengan $\\binom{n}{n-r}$ karena memilih $r$ objek setara dengan memilih $n-r$ objek untuk tidak dipilih.",
    example: "$C(5, 3) = \\frac{5!}{3! \\cdot 2!} = \\frac{120}{6 \\cdot 2} = 10$ cara memilih 3 objek dari 5 objek."
  },
  {
    name: "Teorema Binomial",
    tag: ["Aljabar", "Kombinatorika"],
    formula: "$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" },
      { symbol: "$n$", meaning: "bilangan bulat tidak negatif" },
      { symbol: "$\\binom{n}{k}$", meaning: "koefisien binomial, yaitu banyak cara memilih $k$ objek dari $n$ objek" }
    ],
    description: "Teorema Binomial menjabarkan pangkat dari penjumlahan dua suku ke dalam bentuk jumlah suku-suku yang koefisiennya adalah bilangan binomial. Koefisien ini membentuk baris ke-$n$ pada segitiga Pascal.",
    example: "$(x + 2)^3 = \\binom{3}{0}x^3 + \\binom{3}{1}x^2(2) + \\binom{3}{2}x(2^2) + \\binom{3}{3}(2^3) = x^3 + 6x^2 + 12x + 8$."
  },
  {
    name: "Identitas Euler",
    tag: ["Bilangan Kompleks", "Analisis"],
    formula: "$$e^{i\\pi} + 1 = 0$$",
    variables: [
      { symbol: "$e$", meaning: "bilangan Euler ($\\approx 2{,}71828$), basis logaritma natural" },
      { symbol: "$i$", meaning: "satuan imajiner, dengan $i^2 = -1$" },
      { symbol: "$\\pi$", meaning: "konstanta pi ($\\approx 3{,}14159$)" }
    ],
    description: "Identitas Euler adalah kasus khusus dari rumus Euler $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ dengan $\\theta = \\pi$. Identitas ini menyatukan lima konstanta fundamental matematika—$e$, $i$, $\\pi$, $1$, dan $0$—dalam satu persamaan sederhana, dan sering disebut sebagai persamaan paling indah dalam matematika.",
    example: "Substitusi $\\theta = \\pi$ ke rumus Euler: $e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1 + 0i = -1$, sehingga $e^{i\\pi} + 1 = 0$."
  }
];
