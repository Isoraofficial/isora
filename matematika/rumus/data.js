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
    description: "Menentukan akar-akar persamaan kuadrat $ax^2 + bx + c = 0$ dengan syarat $a \\neq 0$. Nilai $b^2 - 4ac$ disebut diskriminan: positif (dua akar real berbeda), nol (akar real kembar), atau negatif (akar kompleks).",
    example: "Untuk $2x^2 - 4x - 6 = 0$ dengan $a=2$, $b=-4$, $c=-6$: diskriminan $= (-4)^2 - 4(2)(-6) = 64$, sehingga $x = \\frac{4 \\pm 8}{4}$, diperoleh $x = 3$ atau $x = -1$."
  },
  {
    name: "Selisih Kuadrat",
    tag: ["Aljabar"],
    formula: "$$a^2 - b^2 = (a - b)(a + b)$$",
    variables: [
      { symbol: "$a$", meaning: "suku pertama (sembarang bilangan)" },
      { symbol: "$b$", meaning: "suku kedua (sembarang bilangan)" }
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
    description: "Menjabarkan kuadrat dari penjumlahan atau selisih dua suku. Hasilnya selalu terdiri dari tiga suku: kuadrat suku pertama, dua kali hasil kali kedua suku, dan kuadrat suku kedua.",
    example: "$(x + 3)^2 = x^2 + 6x + 9$. Untuk selisih: $(x - 5)^2 = x^2 - 10x + 25$."
  },
  {
    name: "Sifat-Sifat Logaritma",
    tag: ["Aljabar"],
    formula: "$$\\log_b(xy) = \\log_b x + \\log_b y, \\quad \\log_b\\!\\left(\\tfrac{x}{y}\\right) = \\log_b x - \\log_b y, \\quad \\log_b(x^n) = n \\log_b x$$",
    variables: [
      { symbol: "$b$", meaning: "basis logaritma, dengan $b > 0$ dan $b \\neq 1$" },
      { symbol: "$x, y$", meaning: "argumen logaritma, dengan $x > 0$ dan $y > 0$" },
      { symbol: "$n$", meaning: "pangkat (eksponen), sembarang bilangan real" }
    ],
    description: "Tiga sifat utama logaritma: perkalian menjadi penjumlahan, pembagian menjadi pengurangan, dan pangkat dapat dipindah ke depan sebagai koefisien. Sifat-sifat ini mempermudah perhitungan ekspresi yang melibatkan logaritma.",
    example: "$\\log_2 8 = \\log_2 2 + \\log_2 4 = 1 + 2 = 3$. Begitu juga $\\log_3 81 = 4 \\log_3 3 = 4$."
  },
  {
    name: "Jumlah dan Hasil Kali Akar Kuadrat",
    tag: ["Aljabar"],
    formula: "$$x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 \\cdot x_2 = \\frac{c}{a}$$",
    variables: [
      { symbol: "$x_1, x_2$", meaning: "akar-akar persamaan kuadrat $ax^2 + bx + c = 0$" },
      { symbol: "$a$", meaning: "koefisien dari $x^2$" },
      { symbol: "$b$", meaning: "koefisien dari $x$" },
      { symbol: "$c$", meaning: "konstanta" }
    ],
    description: "Menghubungkan jumlah dan hasil kali akar persamaan kuadrat dengan koefisiennya tanpa harus mencari akar terlebih dahulu. Sering dipakai untuk menyusun persamaan kuadrat baru atau memeriksa akar.",
    example: "Persamaan $2x^2 - 5x + 3 = 0$: $x_1 + x_2 = \\frac{5}{2}$ dan $x_1 \\cdot x_2 = \\frac{3}{2}$."
  },
  {
    name: "Sifat-Sifat Eksponen",
    tag: ["Aljabar"],
    formula: "$$a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}, \\quad a^0 = 1 \\ (a \\neq 0)$$",
    variables: [
      { symbol: "$a$", meaning: "basis, dengan $a > 0$" },
      { symbol: "$m, n$", meaning: "pangkat (eksponen), sembarang bilangan real" }
    ],
    description: "Aturan dasar manipulasi eksponen: perkalian menjumlahkan pangkat, pembagian mengurangi pangkat, dan pangkat berlapis dikalikan. Aturan ini menjadi fondasi penyelesaian persamaan eksponensial.",
    example: "$2^3 \\cdot 2^4 = 2^7 = 128$, dan $\\frac{5^6}{5^4} = 5^2 = 25$."
  },
  {
    name: "Persamaan Eksponensial Sederhana",
    tag: ["Aljabar"],
    formula: "$$a^{f(x)} = a^{g(x)} \\Rightarrow f(x) = g(x), \\quad a > 0, \\ a \\neq 1$$",
    variables: [
      { symbol: "$a$", meaning: "basis yang sama pada kedua ruas, dengan $a > 0$ dan $a \\neq 1$" },
      { symbol: "$f(x), g(x)$", meaning: "ekspresi yang menjadi pangkat" }
    ],
    description: "Menyelesaikan persamaan eksponensial dengan menyamakan basis kedua ruas. Jika basisnya sudah sama, maka pangkatnya dapat disamakan langsung. Syarat $a \\neq 1$ perlu karena $1^{f(x)} = 1^{g(x)}$ selalu benar untuk semua $f, g$.",
    example: "$2^{x+1} = 2^5 \\Rightarrow x + 1 = 5 \\Rightarrow x = 4$."
  },
  {
    name: "Luas Segitiga",
    tag: ["Geometri"],
    formula: "$$L = \\tfrac{1}{2} a \\, t$$",
    variables: [
      { symbol: "$L$", meaning: "luas segitiga" },
      { symbol: "$a$", meaning: "panjang alas segitiga" },
      { symbol: "$t$", meaning: "tinggi segitiga yang tegak lurus terhadap alas" }
    ],
    description: "Menghitung luas segitiga dari panjang alas dan tinggi yang tegak lurus terhadap alas tersebut. Faktor $\\tfrac{1}{2}$ muncul karena segitiga adalah setengah dari jajar genjang dengan alas dan tinggi yang sama.",
    example: "Segitiga dengan $a = 6$ dan $t = 4$ memiliki luas $L = \\tfrac{1}{2} \\cdot 6 \\cdot 4 = 12$."
  },
  {
    name: "Luas Lingkaran",
    tag: ["Geometri"],
    formula: "$$L = \\pi r^2$$",
    variables: [
      { symbol: "$L$", meaning: "luas daerah lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung luas daerah yang dibatasi lingkaran dengan jari-jari $r$. Konstanta $\\pi$ adalah rasio keliling terhadap diameter untuk setiap lingkaran.",
    example: "Lingkaran dengan $r = 3$ memiliki luas $L = \\pi \\cdot 3^2 = 9\\pi \\approx 28{,}27$."
  },
  {
    name: "Keliling Lingkaran",
    tag: ["Geometri"],
    formula: "$$K = 2 \\pi r$$",
    variables: [
      { symbol: "$K$", meaning: "keliling lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung panjang busur penuh (keliling) lingkaran dengan jari-jari $r$. Bentuk lain yang setara: $K = \\pi d$, dengan $d = 2r$ adalah diameter.",
    example: "Lingkaran dengan $r = 7$ memiliki keliling $K = 2\\pi \\cdot 7 = 14\\pi \\approx 43{,}98$."
  },
  {
    name: "Volume Kubus",
    tag: ["Geometri"],
    formula: "$$V = s^3$$",
    variables: [
      { symbol: "$V$", meaning: "volume kubus" },
      { symbol: "$s$", meaning: "panjang rusuk (sisi) kubus" }
    ],
    description: "Menghitung volume kubus, yaitu bangun ruang dengan enam sisi persegi yang kongruen. Rumus ini berasal dari perkalian panjang, lebar, dan tinggi yang semuanya sama dengan $s$.",
    example: "Kubus dengan $s = 4$ memiliki volume $V = 4^3 = 64$."
  },
  {
    name: "Volume Balok",
    tag: ["Geometri"],
    formula: "$$V = p \\cdot l \\cdot t$$",
    variables: [
      { symbol: "$V$", meaning: "volume balok" },
      { symbol: "$p$", meaning: "panjang balok" },
      { symbol: "$l$", meaning: "lebar balok" },
      { symbol: "$t$", meaning: "tinggi balok" }
    ],
    description: "Menghitung volume balok dengan mengalikan panjang, lebar, dan tingginya. Kubus adalah kasus khusus balok dengan $p = l = t = s$.",
    example: "Balok dengan $p = 5$, $l = 3$, $t = 4$ memiliki volume $V = 60$."
  },
  {
    name: "Volume Tabung",
    tag: ["Geometri"],
    formula: "$$V = \\pi r^2 t$$",
    variables: [
      { symbol: "$V$", meaning: "volume tabung" },
      { symbol: "$r$", meaning: "jari-jari alas tabung" },
      { symbol: "$t$", meaning: "tinggi tabung" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung volume tabung dengan jari-jari alas $r$ dan tinggi $t$. Rumus ini diperoleh dari luas alas lingkaran dikalikan tinggi tabung.",
    example: "Tabung dengan $r = 2$ dan $t = 5$ memiliki volume $V = \\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62{,}83$."
  },
  {
    name: "Volume Bola",
    tag: ["Geometri"],
    formula: "$$V = \\tfrac{4}{3} \\pi r^3$$",
    variables: [
      { symbol: "$V$", meaning: "volume bola" },
      { symbol: "$r$", meaning: "jari-jari bola" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung volume bangun ruang bola dengan jari-jari $r$. Faktor $\\tfrac{4}{3}$ berasal dari perbandingan volume bola terhadap kubus yang memuatnya, pertama kali diturunkan oleh Archimedes.",
    example: "Bola dengan $r = 3$ memiliki volume $V = \\tfrac{4}{3} \\pi \\cdot 27 = 36\\pi \\approx 113{,}10$."
  },
  {
    name: "Volume Kerucut",
    tag: ["Geometri"],
    formula: "$$V = \\tfrac{1}{3} \\pi r^2 t$$",
    variables: [
      { symbol: "$V$", meaning: "volume kerucut" },
      { symbol: "$r$", meaning: "jari-jari alas kerucut" },
      { symbol: "$t$", meaning: "tinggi kerucut (jarak puncak ke pusat alas)" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung volume kerucut dengan jari-jari alas $r$ dan tinggi $t$. Volumenya tepat sepertiga dari volume tabung dengan alas dan tinggi yang sama.",
    example: "Kerucut dengan $r = 3$ dan $t = 4$ memiliki volume $V = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 4 = 12\\pi \\approx 37{,}70$."
  },
  {
    name: "Luas Permukaan Kubus",
    tag: ["Geometri"],
    formula: "$$L = 6 s^2$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan kubus" },
      { symbol: "$s$", meaning: "panjang rusuk kubus" }
    ],
    description: "Menghitung total luas keenam sisi kubus yang kongruen. Karena setiap sisi berbentuk persegi berluas $s^2$, totalnya adalah $6s^2$.",
    example: "Kubus dengan $s = 5$ memiliki luas permukaan $L = 6 \\cdot 25 = 150$."
  },
  {
    name: "Luas Permukaan Tabung",
    tag: ["Geometri"],
    formula: "$$L = 2\\pi r (r + t)$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan tabung (termasuk tutup dan alas)" },
      { symbol: "$r$", meaning: "jari-jari alas tabung" },
      { symbol: "$t$", meaning: "tinggi tabung" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung total luas permukaan tabung, yaitu dua kali luas lingkaran alas ditambah luas selimut tabung. Jika tabung tanpa tutup, hilangkan satu suku $\\pi r^2$.",
    example: "Tabung dengan $r = 3$ dan $t = 7$: $L = 2\\pi \\cdot 3 \\cdot 10 = 60\\pi \\approx 188{,}50$."
  },
  {
    name: "Luas Permukaan Bola",
    tag: ["Geometri"],
    formula: "$$L = 4 \\pi r^2$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan bola" },
      { symbol: "$r$", meaning: "jari-jari bola" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung luas permukaan bola, yang setara dengan empat kali luas lingkaran besar bola tersebut. Uniknya, luas permukaan bola sama dengan luas selimut tabung yang mengapitnya.",
    example: "Bola dengan $r = 3$ memiliki luas permukaan $L = 4\\pi \\cdot 9 = 36\\pi \\approx 113{,}10$."
  },
  {
    name: "Identitas Trigonometri Pythagoras",
    tag: ["Trigonometri"],
    formula: "$$\\sin^2 \\theta + \\cos^2 \\theta = 1$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang (radian atau derajat)" },
      { symbol: "$\\sin \\theta$", meaning: "nilai sinus dari sudut $\\theta$" },
      { symbol: "$\\cos \\theta$", meaning: "nilai kosinus dari sudut $\\theta$" }
    ],
    description: "Identitas dasar trigonometri yang menghubungkan sinus dan kosinus dari sudut yang sama. Berlaku untuk setiap sudut $\\theta$ dan menjadi dasar penurunan banyak identitas trigonometri lainnya.",
    example: "Jika $\\sin \\theta = \\tfrac{3}{5}$, maka $\\cos^2 \\theta = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}$, sehingga $\\cos \\theta = \\pm \\tfrac{4}{5}$."
  },
  {
    name: "Identitas Tangen",
    tag: ["Trigonometri"],
    formula: "$$\\tan \\theta = \\frac{\\sin \\theta}{\\cos \\theta}, \\quad \\theta \\neq \\frac{\\pi}{2} + k\\pi$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut, dengan $\\cos \\theta \\neq 0$" },
      { symbol: "$\\sin \\theta$", meaning: "nilai sinus sudut $\\theta$" },
      { symbol: "$\\cos \\theta$", meaning: "nilai kosinus sudut $\\theta$" },
      { symbol: "$k$", meaning: "bilangan bulat" }
    ],
    description: "Mendefinisikan tangen sebagai perbandingan sinus terhadap kosinus. Tangen tidak terdefinisi ketika kosinus bernilai nol, yaitu pada sudut $90^\\circ$, $270^\\circ$, dan seterusnya.",
    example: "Jika $\\sin \\theta = \\tfrac{3}{5}$ dan $\\cos \\theta = \\tfrac{4}{5}$, maka $\\tan \\theta = \\tfrac{3}{4}$."
  },
  {
    name: "Rumus Sinus Sudut Ganda",
    tag: ["Trigonometri"],
    formula: "$$\\sin(2\\theta) = 2 \\sin \\theta \\cos \\theta$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang (radian atau derajat)" }
    ],
    description: "Menyatakan sinus dari sudut yang besarnya dua kali sudut $\\theta$ dalam bentuk sinus dan kosinus sudut $\\theta$ itu sendiri.",
    example: "Untuk $\\theta = 30^\\circ$: $\\sin 60^\\circ = 2 \\sin 30^\\circ \\cos 30^\\circ = \\tfrac{\\sqrt{3}}{2}$."
  },
  {
    name: "Rumus Cosinus Sudut Ganda",
    tag: ["Trigonometri"],
    formula: "$$\\cos(2\\theta) = \\cos^2 \\theta - \\sin^2 \\theta = 1 - 2\\sin^2\\theta = 2\\cos^2\\theta - 1$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang (radian atau derajat)" }
    ],
    description: "Menyatakan kosinus dari sudut dua kali $\\theta$. Memiliki tiga bentuk ekuivalen; pilih yang paling sesuai dengan data yang diketahui.",
    example: "Untuk $\\theta = 45^\\circ$: $\\cos 90^\\circ = 1 - 2\\sin^2 45^\\circ = 0$."
  },
  {
    name: "Aturan Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "panjang sisi-sisi segitiga" },
      { symbol: "$A, B, C$", meaning: "besar sudut di hadapan sisi $a, b, c$" },
      { symbol: "$R$", meaning: "jari-jari lingkaran luar segitiga" }
    ],
    description: "Menghubungkan panjang sisi segitiga dengan sinus sudut di hadapannya. Berguna untuk menyelesaikan segitiga jika diketahui dua sudut dan satu sisi, atau dua sisi dan satu sudut di hadapan salah satunya.",
    example: "Jika $A = 30^\\circ$, $B = 60^\\circ$, dan $a = 1$, maka $b = \\frac{a \\sin B}{\\sin A} = \\sqrt{3}$."
  },
  {
    name: "Aturan Cosinus",
    tag: ["Trigonometri"],
    formula: "$$c^2 = a^2 + b^2 - 2ab \\cos C$$",
    variables: [
      { symbol: "$a, b$", meaning: "panjang dua sisi yang mengapit sudut $C$" },
      { symbol: "$c$", meaning: "panjang sisi di hadapan sudut $C$" },
      { symbol: "$C$", meaning: "besar sudut yang diapit sisi $a$ dan $b$" }
    ],
    description: "Generalisasi Teorema Pythagoras untuk segitiga sembarang. Jika $C = 90^\\circ$, maka $\\cos C = 0$ dan rumus kembali menjadi $c^2 = a^2 + b^2$.",
    example: "Jika $a = 3$, $b = 4$, dan $C = 60^\\circ$: $c^2 = 9 + 16 - 2 \\cdot 3 \\cdot 4 \\cdot \\tfrac{1}{2} = 13$, jadi $c = \\sqrt{13}$."
  },
  {
    name: "Jarak Dua Titik",
    tag: ["Geometri Analitik"],
    formula: "$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak antara dua titik" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua" }
    ],
    description: "Menghitung jarak lurus (Euclidean) antara dua titik pada bidang koordinat. Rumus ini merupakan penerapan langsung Teorema Pythagoras pada selisih koordinat horizontal dan vertikal.",
    example: "Jarak antara $(1, 2)$ dan $(4, 6)$ adalah $\\sqrt{9 + 16} = 5$."
  },
  {
    name: "Persamaan Garis Lurus",
    tag: ["Geometri Analitik"],
    formula: "$$y - y_1 = m(x - x_1), \\quad m = \\frac{y_2 - y_1}{x_2 - x_1}$$",
    variables: [
      { symbol: "$(x, y)$", meaning: "koordinat titik sembarang pada garis" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik yang diketahui pada garis" },
      { symbol: "$m$", meaning: "gradien (kemiringan) garis" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua untuk menghitung gradien" }
    ],
    description: "Menyatakan garis lurus yang melalui titik $(x_1, y_1)$ dengan gradien $m$. Gradien menyatakan besar perubahan $y$ untuk setiap satuan perubahan $x$.",
    example: "Garis melalui $(1, 2)$ dengan gradien $3$: $y - 2 = 3(x - 1)$, atau $y = 3x - 1$."
  },
  {
    name: "Persamaan Lingkaran",
    tag: ["Geometri Analitik"],
    formula: "$$(x - a)^2 + (y - b)^2 = r^2$$",
    variables: [
      { symbol: "$(x, y)$", meaning: "koordinat titik sembarang pada lingkaran" },
      { symbol: "$(a, b)$", meaning: "koordinat titik pusat lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" }
    ],
    description: "Menyatakan himpunan semua titik $(x, y)$ yang berjarak tepat $r$ dari titik pusat $(a, b)$. Diturunkan dari rumus jarak dua titik dengan jarak tetap sebesar $r$.",
    example: "Lingkaran berpusat di $(2, -1)$ dengan $r = 3$: $(x - 2)^2 + (y + 1)^2 = 9$."
  },
  {
    name: "Persamaan Parabola (Bentuk Puncak)",
    tag: ["Geometri Analitik"],
    formula: "$$y = a(x - h)^2 + k$$",
    variables: [
      { symbol: "$(h, k)$", meaning: "koordinat titik puncak parabola" },
      { symbol: "$a$", meaning: "faktor yang menentukan arah dan lebar bukaan" },
      { symbol: "$(x, y)$", meaning: "koordinat titik sembarang pada parabola" }
    ],
    description: "Menyatakan parabola dengan titik puncak di $(h, k)$. Jika $a > 0$, parabola membuka ke atas; jika $a < 0$, membuka ke bawah. Semakin besar $|a|$, semakin sempit parabola.",
    example: "Parabola $y = (x - 2)^2 + 3$ memiliki puncak $(2, 3)$ dan membuka ke atas."
  },
  {
    name: "Suku ke-n Barisan Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$U_n = a + (n - 1)b$$",
    variables: [
      { symbol: "$U_n$", meaning: "suku ke-$n$ barisan aritmetika" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$b$", meaning: "beda (selisih tetap) antara dua suku berurutan" },
      { symbol: "$n$", meaning: "nomor suku (bilangan bulat positif)" }
    ],
    description: "Menentukan suku ke-$n$ barisan aritmetika, yaitu barisan yang selisih antara dua suku berurutan selalu tetap. Faktor $(n-1)$ muncul karena suku pertama belum ditambah beda.",
    example: "Barisan $2, 5, 8, 11, \\ldots$ memiliki $a = 2$ dan $b = 3$, sehingga $U_{10} = 2 + 9 \\cdot 3 = 29$."
  },
  {
    name: "Jumlah n Suku Deret Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$S_n = \\frac{n}{2}\\bigl(2a + (n-1)b\\bigr) = \\frac{n}{2}(a + U_n)$$",
    variables: [
      { symbol: "$S_n$", meaning: "jumlah $n$ suku pertama barisan aritmetika" },
      { symbol: "$n$", meaning: "banyaknya suku yang dijumlahkan" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$b$", meaning: "beda antara dua suku berurutan" },
      { symbol: "$U_n$", meaning: "suku ke-$n$ barisan" }
    ],
    description: "Menghitung jumlah $n$ suku pertama barisan aritmetika. Kedua bentuk ekuivalen: bentuk pertama menggunakan $a$ dan $b$, bentuk kedua menggunakan $a$ dan $U_n$.",
    example: "Jumlah $10$ suku pertama barisan $2, 5, 8, \\ldots$: $S_{10} = \\frac{10}{2}(2 + 29) = 155$."
  },
  {
    name: "Suku ke-n Barisan Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$U_n = a \\, r^{\\,n-1}$$",
    variables: [
      { symbol: "$U_n$", meaning: "suku ke-$n$ barisan geometri" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$r$", meaning: "rasio (faktor pengali tetap) antara dua suku berurutan" },
      { symbol: "$n$", meaning: "nomor suku (bilangan bulat positif)" }
    ],
    description: "Menentukan suku ke-$n$ barisan geometri, yaitu barisan yang rasio antara dua suku berurutan selalu tetap. Eksponen $(n-1)$ muncul karena suku pertama belum dikalikan rasio.",
    example: "Barisan $3, 6, 12, 24, \\ldots$ memiliki $a = 3$ dan $r = 2$, sehingga $U_6 = 3 \\cdot 2^5 = 96$."
  },
  {
    name: "Jumlah n Suku Deret Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$S_n = a \\cdot \\frac{r^n - 1}{r - 1}, \\quad r \\neq 1$$",
    variables: [
      { symbol: "$S_n$", meaning: "jumlah $n$ suku pertama barisan geometri" },
      { symbol: "$n$", meaning: "banyaknya suku yang dijumlahkan" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$r$", meaning: "rasio antara dua suku berurutan, dengan $r \\neq 1$" }
    ],
    description: "Menghitung jumlah $n$ suku pertama barisan geometri dengan rasio $r \\neq 1$. Jika $r = 1$, semua suku sama dengan $a$, sehingga $S_n = n \\cdot a$.",
    example: "Jumlah $4$ suku pertama barisan $3, 6, 12, 24$: $S_4 = 3 \\cdot \\frac{2^4 - 1}{2 - 1} = 45$."
  },
  {
    name: "Deret Geometri Tak Hingga",
    tag: ["Barisan dan Deret"],
    formula: "$$S_\\infty = \\frac{a}{1 - r}, \\quad |r| < 1$$",
    variables: [
      { symbol: "$S_\\infty$", meaning: "jumlah tak hingga suku deret geometri" },
      { symbol: "$a$", meaning: "suku pertama barisan" },
      { symbol: "$r$", meaning: "rasio, dengan $|r| < 1$ agar konvergen" }
    ],
    description: "Menghitung jumlah tak hingga deret geometri yang konvergen. Syarat $|r| < 1$ penting agar suku-suku mengecil menuju nol dan jumlahnya terbatas.",
    example: "Deret $1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\cdots$ memiliki $a = 1$ dan $r = \\tfrac{1}{2}$, sehingga $S_\\infty = \\frac{1}{1 - 1/2} = 2$."
  },
  {
    name: "Definisi Turunan",
    tag: ["Kalkulus"],
    formula: "$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$",
    variables: [
      { symbol: "$f'(x)$", meaning: "turunan fungsi $f$ di titik $x$" },
      { symbol: "$f(x)$", meaning: "nilai fungsi $f$ di titik $x$" },
      { symbol: "$h$", meaning: "pertambahan kecil pada variabel $x$, mendekati nol" }
    ],
    description: "Mendefinisikan turunan sebagai limit laju perubahan rata-rata ketika selang $h$ menuju nol. Secara geometris, turunan adalah gradien garis singgung kurva di titik tersebut.",
    example: "Untuk $f(x) = x^2$: $f'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h} = \\lim_{h \\to 0} (2x + h) = 2x$."
  },
  {
    name: "Turunan Fungsi Pangkat",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} x^n = n x^{n-1}$$",
    variables: [
      { symbol: "$x$", meaning: "variabel bebas, dengan $x > 0$ jika $n$ bukan bilangan bulat" },
      { symbol: "$n$", meaning: "pangkat (eksponen), sembarang bilangan real" }
    ],
    description: "Turunan fungsi pangkat $x^n$ diperoleh dengan menurunkan pangkat menjadi koefisien, lalu mengurangi pangkat dengan satu.",
    example: "$\\frac{d}{dx} x^5 = 5x^4$. Begitu juga $\\frac{d}{dx} x^{1/2} = \\frac{1}{2\\sqrt{x}}$."
  },
  {
    name: "Aturan Hasil Kali Turunan",
    tag: ["Kalkulus"],
    formula: "$$(uv)' = u'v + uv'$$",
    variables: [
      { symbol: "$u, v$", meaning: "dua fungsi yang dapat diturunkan" },
      { symbol: "$u', v'$", meaning: "turunan dari $u$ dan $v$" }
    ],
    description: "Menurunkan hasil kali dua fungsi. Turunan hasil kali bukan sekadar hasil kali turunan, melainkan jumlah dua suku: turunan $u$ dikali $v$ ditambah $u$ dikali turunan $v$.",
    example: "$\\frac{d}{dx}(x \\sin x) = 1 \\cdot \\sin x + x \\cdot \\cos x = \\sin x + x\\cos x$."
  },
  {
    name: "Aturan Hasil Bagi Turunan",
    tag: ["Kalkulus"],
    formula: "$$\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$",
    variables: [
      { symbol: "$u, v$", meaning: "dua fungsi dengan $v \\neq 0$" },
      { symbol: "$u', v'$", meaning: "turunan dari $u$ dan $v$" }
    ],
    description: "Menurunkan hasil bagi dua fungsi. Pembilangnya mengikuti pola 'turunkan atas kali bawah dikurangi atas kali turunkan bawah', sedangkan penyebutnya kuadrat fungsi bawah.",
    example: "$\\frac{d}{dx}\\left(\\frac{\\sin x}{x}\\right) = \\frac{x\\cos x - \\sin x}{x^2}$."
  },
  {
    name: "Turunan Fungsi Eksponensial",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} e^x = e^x, \\quad \\frac{d}{dx} a^x = a^x \\ln a$$",
    variables: [
      { symbol: "$e$", meaning: "bilangan Euler, $e \\approx 2{,}71828$" },
      { symbol: "$a$", meaning: "basis positif, dengan $a \\neq 1$" },
      { symbol: "$x$", meaning: "variabel bebas" }
    ],
    description: "Fungsi eksponensial dengan basis $e$ adalah satu-satunya fungsi (selain fungsi nol) yang turunannya sama dengan dirinya sendiri. Untuk basis lain, muncul faktor $\\ln a$.",
    example: "$\\frac{d}{dx} e^x = e^x$, dan $\\frac{d}{dx}(2^x) = 2^x \\ln 2$."
  },
  {
    name: "Integral Tak Tentu Pangkat",
    tag: ["Kalkulus"],
    formula: "$$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\neq -1$$",
    variables: [
      { symbol: "$x$", meaning: "variabel integrasi" },
      { symbol: "$n$", meaning: "pangkat (eksponen), dengan $n \\neq -1$" },
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Menentukan antiturunan fungsi pangkat $x^n$. Pangkat ditambah satu lalu dibagi dengan pangkat baru. Kasus $n = -1$ menghasilkan $\\ln|x| + C$.",
    example: "$\\int x^3 \\, dx = \\frac{x^4}{4} + C$. Untuk $n = -1$: $\\int x^{-1} \\, dx = \\ln|x| + C$."
  },
  {
    name: "Integral Tentu",
    tag: ["Kalkulus"],
    formula: "$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$",
    variables: [
      { symbol: "$f(x)$", meaning: "fungsi yang diintegralkan" },
      { symbol: "$F(x)$", meaning: "antiturunan dari $f(x)$, yaitu $F'(x) = f(x)$" },
      { symbol: "$a$", meaning: "batas bawah integrasi" },
      { symbol: "$b$", meaning: "batas atas integrasi" }
    ],
    description: "Menghitung nilai integral tentu dengan menggunakan antiturunan dan mengevaluasinya pada batas atas dan bawah. Nilai integral tentu adalah suatu bilangan yang menyatakan akumulasi bersih fungsi pada interval $[a, b]$.",
    example: "$\\int_0^2 x^2 \\, dx = \\left[\\frac{x^3}{3}\\right]_0^2 = \\frac{8}{3} - 0 = \\frac{8}{3}$."
  },
  {
    name: "Integral Parsial",
    tag: ["Kalkulus"],
    formula: "$$\\int u \\, dv = uv - \\int v \\, du$$",
    variables: [
      { symbol: "$u$", meaning: "bagian integran yang dipilih untuk diturunkan menjadi $du$" },
      { symbol: "$dv$", meaning: "bagian integran yang dipilih untuk diintegralkan menjadi $v$" },
      { symbol: "$du$", meaning: "turunan dari $u$" },
      { symbol: "$v$", meaning: "antiturunan dari $dv$" }
    ],
    description: "Teknik integrasi dari aturan turunan hasil kali. Digunakan ketika integran dapat dipecah menjadi hasil kali dua bagian, sehingga bentuk $\\int v\\,du$ lebih mudah dihitung daripada integran awal.",
    example: "Untuk $\\int x e^x \\, dx$, pilih $u = x$ dan $dv = e^x\\,dx$, maka $du = dx$ dan $v = e^x$. Hasilnya $x e^x - e^x + C$."
  },
  {
    name: "Permutasi",
    tag: ["Kombinatorika"],
    formula: "$$P(n, r) = \\frac{n!}{(n - r)!}$$",
    variables: [
      { symbol: "$P(n, r)$", meaning: "banyak permutasi $r$ objek dari $n$ objek" },
      { symbol: "$n$", meaning: "jumlah seluruh objek yang tersedia" },
      { symbol: "$r$", meaning: "jumlah objek yang dipilih dan disusun, dengan $r \\le n$" },
      { symbol: "$!$", meaning: "notasi faktorial, misal $n! = n \\cdot (n-1) \\cdots 2 \\cdot 1$" }
    ],
    description: "Menghitung banyaknya cara menyusun $r$ objek dari $n$ objek berbeda dengan memperhatikan urutan. Dua susunan dengan objek sama tetapi urutan berbeda dihitung sebagai hasil yang berbeda.",
    example: "$P(5, 2) = \\frac{5!}{3!} = 20$, yaitu banyak cara memilih dan mengurutkan $2$ objek dari $5$ objek."
  },
  {
    name: "Kombinasi",
    tag: ["Kombinatorika"],
    formula: "$$\\binom{n}{r} = \\frac{n!}{r! \\, (n - r)!}$$",
    variables: [
      { symbol: "$\\binom{n}{r}$", meaning: "banyak kombinasi $r$ objek dari $n$ objek" },
      { symbol: "$n$", meaning: "jumlah seluruh objek yang tersedia" },
      { symbol: "$r$", meaning: "jumlah objek yang dipilih, dengan $r \\le n$" },
      { symbol: "$!$", meaning: "notasi faktorial" }
    ],
    description: "Menghitung banyaknya cara memilih $r$ objek dari $n$ objek berbeda tanpa memperhatikan urutan. Faktor $r!$ pada penyebut menghilangkan pengaruh urutan.",
    example: "$\\binom{5}{2} = \\frac{5!}{2! \\cdot 3!} = 10$."
  },
  {
    name: "Peluang Suatu Kejadian",
    tag: ["Probabilitas"],
    formula: "$$P(A) = \\frac{n(A)}{n(S)}$$",
    variables: [
      { symbol: "$P(A)$", meaning: "peluang terjadinya kejadian $A$" },
      { symbol: "$n(A)$", meaning: "banyaknya hasil yang termasuk kejadian $A$" },
      { symbol: "$n(S)$", meaning: "banyaknya seluruh hasil yang mungkin (ruang sampel $S$)" }
    ],
    description: "Menghitung peluang kejadian $A$ dalam ruang sampel $S$, dengan asumsi setiap hasil berpeluang sama. Nilai $P(A)$ selalu berada di antara $0$ dan $1$.",
    example: "Peluang muncul mata dadu genap: $A = \\{2, 4, 6\\}$, $n(A) = 3$, $n(S) = 6$, sehingga $P(A) = \\tfrac{1}{2}$."
  },
  {
    name: "Peluang Bersyarat",
    tag: ["Probabilitas"],
    formula: "$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) > 0$$",
    variables: [
      { symbol: "$P(A \\mid B)$", meaning: "peluang $A$ terjadi dengan syarat $B$ sudah terjadi" },
      { symbol: "$P(A \\cap B)$", meaning: "peluang $A$ dan $B$ terjadi bersamaan" },
      { symbol: "$P(B)$", meaning: "peluang kejadian $B$" }
    ],
    description: "Menghitung peluang suatu kejadian setelah informasi tambahan diketahui. Jika $A$ dan $B$ saling bebas, maka $P(A \\mid B) = P(A)$.",
    example: "Pada pelemparan dadu, peluang muncul angka $2$ dengan syarat muncul angka genap: $P = \\frac{1/6}{3/6} = \\tfrac{1}{3}$."
  },
  {
    name: "Aturan Bayes",
    tag: ["Probabilitas"],
    formula: "$$P(A \\mid B) = \\frac{P(B \\mid A) \\, P(A)}{P(B)}$$",
    variables: [
      { symbol: "$P(A \\mid B)$", meaning: "peluang $A$ setelah $B$ diketahui (posterior)" },
      { symbol: "$P(B \\mid A)$", meaning: "peluang $B$ jika $A$ terjadi (likelihood)" },
      { symbol: "$P(A)$", meaning: "peluang awal $A$ (prior)" },
      { symbol: "$P(B)$", meaning: "peluang total $B$" }
    ],
    description: "Memperbarui peluang suatu hipotesis setelah data baru diamati. Aturan Bayes menjadi dasar statistika Bayesian dan machine learning probabilistik.",
    example: "Penyakit menyerang $1\\%$ populasi. Tes mendeteksi $99\\%$ penderita dan salah positif $5\\%$ pada orang sehat. Jika hasil tes positif, peluang benar-benar sakit: $P(\\text{sakit}) = 0{,}01$, $P(+ \\mid \\text{sakit}) = 0{,}99$, $P(+ \\mid \\text{sehat}) = 0{,}05$. Maka $P(+) = 0{,}99 \\cdot 0{,}01 + 0{,}05 \\cdot 0{,}99 = 0{,}0594$ dan $P(\\text{sakit} \\mid +) = \\frac{0{,}0099}{0{,}0594} \\approx 0{,}167$ (≈ $16{,}7\\%$)."
  },
  {
    name: "Determinan Matriks 2×2",
    tag: ["Matriks"],
    formula: "$$\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$$",
    variables: [
      { symbol: "$a, d$", meaning: "elemen-elemen pada diagonal utama" },
      { symbol: "$b, c$", meaning: "elemen-elemen pada diagonal lainnya (anti-diagonal)" }
    ],
    description: "Menghitung determinan matriks $2 \\times 2$, yaitu hasil kali diagonal utama dikurangi hasil kali diagonal lainnya. Determinan menentukan apakah matriks memiliki invers ($\\det \\neq 0$) atau tidak.",
    example: "$\\det \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = 1 \\cdot 4 - 2 \\cdot 3 = -2$."
  },
  {
    name: "Invers Matriks 2×2",
    tag: ["Matriks"],
    formula: "$$A^{-1} = \\frac{1}{\\det A} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}, \\quad \\det A \\neq 0$$",
    variables: [
      { symbol: "$A$", meaning: "matriks $2 \\times 2$ dengan $\\det A \\neq 0$" },
      { symbol: "$a, b, c, d$", meaning: "elemen-elemen matriks $A$" }
    ],
    description: "Menghitung invers matriks $2 \\times 2$. Langkahnya: tukar posisi elemen diagonal utama, ubah tanda elemen anti-diagonal, lalu bagi dengan determinan. Invers hanya ada jika determinan tidak nol.",
    example: "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ memiliki $\\det = -2$, sehingga $A^{-1} = -\\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -3 & 1 \\end{pmatrix} = \\begin{pmatrix} -2 & 1 \\\\ 1{,}5 & -0{,}5 \\end{pmatrix}$."
  },
  {
    name: "Panjang Vektor",
    tag: ["Vektor"],
    formula: "$$|\\mathbf{v}| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}$$",
    variables: [
      { symbol: "$\\mathbf{v}$", meaning: "vektor di ruang berdimensi $n$" },
      { symbol: "$v_i$", meaning: "komponen ke-$i$ dari vektor" }
    ],
    description: "Menghitung panjang (norm) vektor, yaitu jarak dari titik asal ke titik ujungnya. Rumus ini memperumum Teorema Pythagoras ke dimensi sembarang.",
    example: "Vektor $(3, 4)$ memiliki panjang $\\sqrt{9 + 16} = 5$."
  },
  {
    name: "Hasil Kali Titik (Dot Product)",
    tag: ["Vektor"],
    formula: "$$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + \\cdots + a_n b_n$$",
    variables: [
      { symbol: "$\\mathbf{a}, \\mathbf{b}$", meaning: "dua vektor" },
      { symbol: "$\\theta$", meaning: "sudut antara kedua vektor" },
      { symbol: "$a_i, b_i$", meaning: "komponen ke-$i$ dari masing-masing vektor" }
    ],
    description: "Menghitung hasil kali titik dua vektor yang menghasilkan skalar. Bernilai nol jika kedua vektor tegak lurus, positif jika sudutnya lancip, dan negatif jika sudutnya tumpul.",
    example: "$(1, 2) \\cdot (3, 4) = 1 \\cdot 3 + 2 \\cdot 4 = 11$."
  }
];