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
    description: "Menjabarkan pangkat tiga dari penjumlahan dua suku. Koefisien $1, 3, 3, 1$ berasal dari baris keempat segitiga Pascal.",
    example: "$(x + 2)^3 = x^3 + 6x^2 + 12x + 8$."
  },
  {
    name: "Ekspansi Kubus Selisih",
    tag: ["Aljabar"],
    formula: "$$(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Menjabarkan pangkat tiga dari selisih dua suku. Tandanya bergantian: positif, negatif, positif, negatif.",
    example: "$(x - 1)^3 = x^3 - 3x^2 + 3x - 1$."
  },
  {
    name: "Faktorisasi Jumlah Kubik",
    tag: ["Aljabar"],
    formula: "$$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Memfaktorkan jumlah dua bilangan yang dipangkatkan tiga. Perhatikan tanda pada faktor kuadrat: tanda tengah selalu berlawanan dengan tanda di faktor linear.",
    example: "$x^3 + 27 = (x + 3)(x^2 - 3x + 9)$."
  },
  {
    name: "Faktorisasi Selisih Kubik",
    tag: ["Aljabar"],
    formula: "$$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Memfaktorkan selisih dua bilangan yang dipangkatkan tiga. Berbeda dengan jumlah kubik, di sini semua tanda dalam faktor kuadrat bernilai positif.",
    example: "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$."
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
    description: "Tiga sifat utama logaritma: perkalian menjadi penjumlahan, pembagian menjadi pengurangan, dan pangkat dapat dipindah ke depan sebagai koefisien.",
    example: "$\\log_2 8 = \\log_2 2 + \\log_2 4 = 1 + 2 = 3$. Begitu juga $\\log_3 81 = 4 \\log_3 3 = 4$."
  },
  {
    name: "Rumus Perubahan Basis Logaritma",
    tag: ["Aljabar"],
    formula: "$$\\log_b x = \\frac{\\log_c x}{\\log_c b}$$",
    variables: [
      { symbol: "$b$", meaning: "basis logaritma awal, $b > 0, b \\neq 1$" },
      { symbol: "$c$", meaning: "basis logaritma baru, $c > 0, c \\neq 1$" },
      { symbol: "$x$", meaning: "argumen, $x > 0$" }
    ],
    description: "Mengubah basis logaritma tanpa mengubah nilainya. Berguna saat kalkulator hanya menyediakan logaritma basis 10 atau basis $e$.",
    example: "$\\log_2 7 = \\frac{\\log_{10} 7}{\\log_{10} 2} \\approx 2{,}807$."
  },
  {
    name: "Sifat-Sifat Eksponen",
    tag: ["Aljabar"],
    formula: "$$a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}, \\quad a^0 = 1 \\ (a \\neq 0)$$",
    variables: [
      { symbol: "$a$", meaning: "basis, dengan $a > 0$" },
      { symbol: "$m, n$", meaning: "pangkat (eksponen), sembarang bilangan real" }
    ],
    description: "Aturan dasar manipulasi eksponen: perkalian menjumlahkan pangkat, pembagian mengurangi pangkat, dan pangkat berlapis dikalikan.",
    example: "$2^3 \\cdot 2^4 = 2^7 = 128$, dan $\\frac{5^6}{5^4} = 5^2 = 25$."
  },
  {
    name: "Persamaan Eksponensial Sederhana",
    tag: ["Aljabar"],
    formula: "$$a^{f(x)} = a^{g(x)} \\Rightarrow f(x) = g(x), \\quad a > 0, \\ a \\neq 1$$",
    variables: [
      { symbol: "$a$", meaning: "basis sama pada kedua ruas, $a > 0$, $a \\neq 1$" },
      { symbol: "$f(x), g(x)$", meaning: "ekspresi yang menjadi pangkat" }
    ],
    description: "Menyelesaikan persamaan eksponensial dengan menyamakan basis kedua ruas. Jika basis sudah sama, pangkat dapat disamakan langsung.",
    example: "$2^{x+1} = 2^5 \\Rightarrow x + 1 = 5 \\Rightarrow x = 4$."
  },
  {
    name: "Persamaan Logaritma Sederhana",
    tag: ["Aljabar"],
    formula: "$$\\log_b f(x) = \\log_b g(x) \\Rightarrow f(x) = g(x)$$",
    variables: [
      { symbol: "$b$", meaning: "basis logaritma, $b > 0$, $b \\neq 1$" },
      { symbol: "$f(x), g(x)$", meaning: "argumen logaritma, keduanya harus positif" }
    ],
    description: "Menyelesaikan persamaan logaritma dengan basis sama. Setelah argumen disamakan, periksa kembali syarat domain: argumen logaritma harus positif.",
    example: "$\\log_3(x - 1) = \\log_3 5 \\Rightarrow x - 1 = 5 \\Rightarrow x = 6$."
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
    description: "Menghubungkan jumlah dan hasil kali akar persamaan kuadrat dengan koefisiennya tanpa harus mencari akar terlebih dahulu.",
    example: "Persamaan $2x^2 - 5x + 3 = 0$: $x_1 + x_2 = \\frac{5}{2}$ dan $x_1 \\cdot x_2 = \\frac{3}{2}$."
  },
  {
    name: "Diskriminan Persamaan Kuadrat",
    tag: ["Aljabar"],
    formula: "$$D = b^2 - 4ac$$",
    variables: [
      { symbol: "$D$", meaning: "diskriminan" },
      { symbol: "$a$", meaning: "koefisien $x^2$, $a \\neq 0$" },
      { symbol: "$b$", meaning: "koefisien $x$" },
      { symbol: "$c$", meaning: "konstanta" }
    ],
    description: "Menentukan sifat akar persamaan kuadrat tanpa menyelesaikannya: $D > 0$ dua akar real berbeda, $D = 0$ akar kembar, $D < 0$ akar kompleks.",
    example: "$x^2 - 4x + 4 = 0$: $D = 16 - 16 = 0$ → akar kembar $x = 2$."
  },
  {
    name: "Sifat-Sifat Nilai Mutlak",
    tag: ["Aljabar"],
    formula: "$$|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}, \\quad |xy| = |x||y|, \\quad \\left|\\frac{x}{y}\\right| = \\frac{|x|}{|y|}$$",
    variables: [
      { symbol: "$x, y$", meaning: "bilangan real, dengan $y \\neq 0$ pada pembagian" }
    ],
    description: "Nilai mutlak menyatakan jarak bilangan dari nol. Selalu non-negatif, dan bersifat multiplikatif terhadap perkalian dan pembagian.",
    example: "$|-5| = 5$, $|3 \\cdot (-4)| = 12 = |3| \\cdot |-4|$."
  },
  {
    name: "Pertidaksamaan Nilai Mutlak",
    tag: ["Aljabar"],
    formula: "$$|x| < a \\iff -a < x < a, \\quad |x| > a \\iff x < -a \\text{ atau } x > a$$",
    variables: [
      { symbol: "$x$", meaning: "variabel atau ekspresi aljabar" },
      { symbol: "$a$", meaning: "batas positif, $a > 0$" }
    ],
    description: "Mengubah pertidaksamaan nilai mutlak menjadi pertidaksamaan biasa. Tanda $<$ menghasilkan interval terbatas, sedangkan tanda $>$ menghasilkan dua interval terpisah.",
    example: "$|x - 1| < 3 \\iff -3 < x - 1 < 3 \\iff -2 < x < 4$."
  },
  {
    name: "Ketidaksamaan Segitiga (Nilai Mutlak)",
    tag: ["Aljabar"],
    formula: "$$|x + y| \\le |x| + |y|$$",
    variables: [
      { symbol: "$x, y$", meaning: "bilangan real atau vektor" }
    ],
    description: "Nilai mutlak jumlah dua bilangan tidak pernah melebihi jumlah nilai mutlak masing-masing. Kesamaan terjadi jika keduanya bertanda sama atau salah satunya nol.",
    example: "$|3 + (-5)| = 2 \\le |3| + |-5| = 8$."
  },
  {
    name: "Ekspansi Kuadrat Trinomial",
    tag: ["Aljabar"],
    formula: "$$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Menjabarkan kuadrat dari tiga suku. Hasilnya adalah jumlah kuadrat tiap suku ditambah dua kali hasil kali setiap pasangan suku.",
    example: "$(x + y + 1)^2 = x^2 + y^2 + 1 + 2xy + 2x + 2y$."
  },
  {
    name: "Identitas Sophie Germain",
    tag: ["Aljabar"],
    formula: "$$a^4 + 4b^4 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)$$",
    variables: [
      { symbol: "$a, b$", meaning: "sembarang bilangan atau ekspresi aljabar" }
    ],
    description: "Memfaktorkan bentuk khusus $a^4 + 4b^4$ menjadi dua trinomial kuadrat. Berguna untuk menyederhanakan ekspresi yang tampaknya tidak dapat difaktorkan.",
    example: "$x^4 + 4 = (x^2 + 2x + 2)(x^2 - 2x + 2)$."
  },
  {
    name: "Teorema Sisa Polinomial",
    tag: ["Aljabar"],
    formula: "$$P(x) \\div (x - k) \\Rightarrow \\text{sisa} = P(k)$$",
    variables: [
      { symbol: "$P(x)$", meaning: "polinomial yang dibagi" },
      { symbol: "$k$", meaning: "nilai pembuat nol dari pembagi $(x - k)$" }
    ],
    description: "Sisa pembagian polinomial $P(x)$ oleh $(x - k)$ sama dengan nilai $P$ di $x = k$. Jika $P(k) = 0$, maka $(x - k)$ adalah faktor dari $P(x)$.",
    example: "$P(x) = x^3 - 2x + 4$ dibagi $(x - 1)$ → sisa $P(1) = 1 - 2 + 4 = 3$."
  },
  {
    name: "Teorema Vieta untuk Kubik",
    tag: ["Aljabar"],
    formula: "$$x_1 + x_2 + x_3 = -\\frac{b}{a}, \\quad x_1 x_2 + x_2 x_3 + x_3 x_1 = \\frac{c}{a}, \\quad x_1 x_2 x_3 = -\\frac{d}{a}$$",
    variables: [
      { symbol: "$x_1, x_2, x_3$", meaning: "akar-akar $ax^3 + bx^2 + cx + d = 0$" },
      { symbol: "$a, b, c, d$", meaning: "koefisien polinomial, $a \\neq 0$" }
    ],
    description: "Menghubungkan akar-akar polinomial kubik dengan koefisiennya. Pola ini memperumum hubungan Vieta pada persamaan kuadrat.",
    example: "$x^3 - 6x^2 + 11x - 6 = 0$ memiliki akar $1, 2, 3$, jumlah $= 6$, pasangan jumlah $= 11$, hasil kali $= 6$."
  },
  {
    name: "Pertidaksamaan Kuadrat",
    tag: ["Aljabar"],
    formula: "$$ax^2 + bx + c > 0 \\text{ atau } < 0, \\quad a \\neq 0$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "koefisien kuadrat, $a \\neq 0$" },
      { symbol: "$x$", meaning: "variabel yang dicari" }
    ],
    description: "Menentukan himpunan nilai $x$ yang memenuhi pertidaksamaan kuadrat. Cari akar pembuat nol terlebih dahulu, lalu uji tanda pada garis bilangan.",
    example: "$x^2 - x - 6 > 0 \\iff (x-3)(x+2) > 0 \\iff x < -2$ atau $x > 3$."
  },
  {
    name: "Sifat Akar Rasional",
    tag: ["Aljabar"],
    formula: "$$x = \\frac{p}{q}, \\quad p \\mid a_0,\\ q \\mid a_n$$",
    variables: [
      { symbol: "$p$", meaning: "faktor bulat dari konstanta $a_0$" },
      { symbol: "$q$", meaning: "faktor bulat dari koefisien utama $a_n$" },
      { symbol: "$a_n, a_0$", meaning: "koefisien tertinggi dan konstanta polinomial" }
    ],
    description: "Jika polinomial berkoefisien bulat memiliki akar rasional $p/q$ dalam bentuk paling sederhana, maka $p$ membagi konstanta dan $q$ membagi koefisien utama.",
    example: "$2x^3 - 3x^2 - 3x + 2 = 0$ memiliki akar rasional yang mungkin $\\pm 1, \\pm 2, \\pm \\tfrac{1}{2}$."
  },
  {
    name: "Rumus Persamaan dengan Akar Diketahui",
    tag: ["Aljabar"],
    formula: "$$x^2 - (x_1 + x_2)x + x_1 x_2 = 0$$",
    variables: [
      { symbol: "$x_1, x_2$", meaning: "akar-akar yang diketahui" },
      { symbol: "$x$", meaning: "variabel persamaan" }
    ],
    description: "Menyusun persamaan kuadrat baru jika diketahui akar-akarnya. Cukup menggunakan jumlah dan hasil kali akar sebagai koefisien.",
    example: "Akar $2$ dan $5$: $x^2 - 7x + 10 = 0$."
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
    description: "Menghitung luas segitiga dari panjang alas dan tinggi yang tegak lurus terhadap alas. Faktor $\\tfrac{1}{2}$ muncul karena segitiga adalah setengah dari jajar genjang dengan alas dan tinggi yang sama.",
    example: "Segitiga dengan $a = 6$ dan $t = 4$ memiliki luas $L = \\tfrac{1}{2} \\cdot 6 \\cdot 4 = 12$."
  },
  {
    name: "Rumus Heron",
    tag: ["Geometri"],
    formula: "$$L = \\sqrt{s(s - a)(s - b)(s - c)}, \\quad s = \\frac{a + b + c}{2}$$",
    variables: [
      { symbol: "$L$", meaning: "luas segitiga" },
      { symbol: "$a, b, c$", meaning: "panjang ketiga sisi segitiga" },
      { symbol: "$s$", meaning: "semiperimeter (setengah keliling)" }
    ],
    description: "Menghitung luas segitiga hanya dari panjang ketiga sisinya, tanpa perlu mengetahui tingginya.",
    example: "Segitiga dengan sisi $3, 4, 5$: $s = 6$, $L = \\sqrt{6 \\cdot 3 \\cdot 2 \\cdot 1} = 6$."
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
    description: "Menghitung luas daerah yang dibatasi lingkaran dengan jari-jari $r$.",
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
    description: "Menghitung panjang busur penuh (keliling) lingkaran dengan jari-jari $r$.",
    example: "Lingkaran dengan $r = 7$ memiliki keliling $K = 14\\pi \\approx 43{,}98$."
  },
  {
    name: "Luas Persegi",
    tag: ["Geometri"],
    formula: "$$L = s^2$$",
    variables: [
      { symbol: "$L$", meaning: "luas persegi" },
      { symbol: "$s$", meaning: "panjang sisi persegi" }
    ],
    description: "Menghitung luas persegi dengan mengalikan panjang sisi dengan dirinya sendiri.",
    example: "Persegi dengan $s = 5$ memiliki luas $L = 25$."
  },
  {
    name: "Keliling Persegi",
    tag: ["Geometri"],
    formula: "$$K = 4s$$",
    variables: [
      { symbol: "$K$", meaning: "keliling persegi" },
      { symbol: "$s$", meaning: "panjang sisi persegi" }
    ],
    description: "Menghitung keliling persegi dengan menjumlahkan keempat sisinya yang sama panjang.",
    example: "Persegi dengan $s = 5$ memiliki keliling $K = 20$."
  },
  {
    name: "Luas Persegi Panjang",
    tag: ["Geometri"],
    formula: "$$L = p \\cdot l$$",
    variables: [
      { symbol: "$L$", meaning: "luas persegi panjang" },
      { symbol: "$p$", meaning: "panjang" },
      { symbol: "$l$", meaning: "lebar" }
    ],
    description: "Menghitung luas persegi panjang dengan mengalikan panjang dan lebarnya.",
    example: "Persegi panjang $p = 7$, $l = 4$ memiliki luas $L = 28$."
  },
  {
    name: "Keliling Persegi Panjang",
    tag: ["Geometri"],
    formula: "$$K = 2(p + l)$$",
    variables: [
      { symbol: "$K$", meaning: "keliling persegi panjang" },
      { symbol: "$p$", meaning: "panjang" },
      { symbol: "$l$", meaning: "lebar" }
    ],
    description: "Menghitung keliling persegi panjang, yaitu dua kali jumlah panjang dan lebar.",
    example: "Persegi panjang $p = 7$, $l = 4$ memiliki keliling $K = 22$."
  },
  {
    name: "Luas Jajar Genjang",
    tag: ["Geometri"],
    formula: "$$L = a \\cdot t$$",
    variables: [
      { symbol: "$L$", meaning: "luas jajar genjang" },
      { symbol: "$a$", meaning: "panjang alas" },
      { symbol: "$t$", meaning: "tinggi tegak lurus terhadap alas" }
    ],
    description: "Menghitung luas jajar genjang dengan mengalikan alas dan tinggi. Rumus ini setara dengan luas persegi panjang, karena jajar genjang dapat dipotong dan disusun menjadi persegi panjang.",
    example: "Jajar genjang dengan $a = 8$, $t = 5$ memiliki luas $L = 40$."
  },
  {
    name: "Luas Trapesium",
    tag: ["Geometri"],
    formula: "$$L = \\tfrac{1}{2}(a + b) \\cdot t$$",
    variables: [
      { symbol: "$L$", meaning: "luas trapesium" },
      { symbol: "$a, b$", meaning: "panjang dua sisi sejajar" },
      { symbol: "$t$", meaning: "tinggi (jarak tegak lurus antara dua sisi sejajar)" }
    ],
    description: "Menghitung luas trapesium dengan merata-ratakan panjang dua sisi sejajar, lalu dikalikan tinggi.",
    example: "Trapesium $a = 6$, $b = 10$, $t = 4$ memiliki luas $L = \\tfrac{1}{2}(16)(4) = 32$."
  },
  {
    name: "Luas Belah Ketupat",
    tag: ["Geometri"],
    formula: "$$L = \\tfrac{1}{2} d_1 d_2$$",
    variables: [
      { symbol: "$L$", meaning: "luas belah ketupat" },
      { symbol: "$d_1, d_2$", meaning: "panjang kedua diagonal belah ketupat" }
    ],
    description: "Menghitung luas belah ketupat dari panjang kedua diagonalnya, yaitu setengah hasil kali kedua diagonal.",
    example: "Belah ketupat dengan $d_1 = 8$, $d_2 = 6$ memiliki luas $L = 24$."
  },
  {
    name: "Luas Layang-Layang",
    tag: ["Geometri"],
    formula: "$$L = \\tfrac{1}{2} d_1 d_2$$",
    variables: [
      { symbol: "$L$", meaning: "luas layang-layang" },
      { symbol: "$d_1, d_2$", meaning: "panjang kedua diagonal layang-layang" }
    ],
    description: "Menghitung luas layang-layang dari panjang kedua diagonalnya. Rumusnya sama dengan belah ketupat karena keduanya memiliki diagonal yang saling tegak lurus.",
    example: "Layang-layang dengan $d_1 = 10$, $d_2 = 6$ memiliki luas $L = 30$."
  },
  {
    name: "Volume Kubus",
    tag: ["Geometri"],
    formula: "$$V = s^3$$",
    variables: [
      { symbol: "$V$", meaning: "volume kubus" },
      { symbol: "$s$", meaning: "panjang rusuk (sisi) kubus" }
    ],
    description: "Menghitung volume kubus, yaitu bangun ruang dengan enam sisi persegi yang kongruen.",
    example: "Kubus dengan $s = 4$ memiliki volume $V = 64$."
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
    description: "Menghitung volume balok dengan mengalikan panjang, lebar, dan tingginya.",
    example: "Balok $p = 5$, $l = 3$, $t = 4$ memiliki volume $V = 60$."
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
    description: "Menghitung volume tabung dari luas alas lingkaran dikalikan tinggi tabung.",
    example: "Tabung $r = 2$, $t = 5$ memiliki volume $V = 20\\pi \\approx 62{,}83$."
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
    description: "Menghitung volume bangun ruang bola dengan jari-jari $r$.",
    example: "Bola dengan $r = 3$ memiliki volume $V = 36\\pi \\approx 113{,}10$."
  },
  {
    name: "Volume Kerucut",
    tag: ["Geometri"],
    formula: "$$V = \\tfrac{1}{3} \\pi r^2 t$$",
    variables: [
      { symbol: "$V$", meaning: "volume kerucut" },
      { symbol: "$r$", meaning: "jari-jari alas kerucut" },
      { symbol: "$t$", meaning: "tinggi kerucut" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung volume kerucut, yaitu sepertiga dari volume tabung dengan alas dan tinggi yang sama.",
    example: "Kerucut $r = 3$, $t = 4$ memiliki volume $V = 12\\pi \\approx 37{,}70$."
  },
  {
    name: "Volume Limas",
    tag: ["Geometri"],
    formula: "$$V = \\tfrac{1}{3} L_{\\text{alas}} \\cdot t$$",
    variables: [
      { symbol: "$V$", meaning: "volume limas" },
      { symbol: "$L_{\\text{alas}}$", meaning: "luas alas limas" },
      { symbol: "$t$", meaning: "tinggi limas (jarak puncak ke alas)" }
    ],
    description: "Menghitung volume limas dari luas alas dikalikan tinggi, dibagi tiga. Berlaku untuk limas dengan alas berbentuk apa pun.",
    example: "Limas dengan alas persegi sisi $6$ dan tinggi $4$: $L_{\\text{alas}} = 36$, $V = \\tfrac{1}{3} \\cdot 36 \\cdot 4 = 48$."
  },
  {
    name: "Volume Prisma",
    tag: ["Geometri"],
    formula: "$$V = L_{\\text{alas}} \\cdot t$$",
    variables: [
      { symbol: "$V$", meaning: "volume prisma" },
      { symbol: "$L_{\\text{alas}}$", meaning: "luas alas prisma" },
      { symbol: "$t$", meaning: "tinggi prisma (jarak antara dua sisi sejajar)" }
    ],
    description: "Menghitung volume prisma dari luas alas dikalikan tinggi. Berlaku untuk prisma dengan alas berbentuk apa pun.",
    example: "Prisma segitiga dengan alas $6$, tinggi segitiga $4$, dan tinggi prisma $10$: $L_{\\text{alas}} = 12$, $V = 120$."
  },
  {
    name: "Luas Permukaan Kubus",
    tag: ["Geometri"],
    formula: "$$L = 6 s^2$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan kubus" },
      { symbol: "$s$", meaning: "panjang rusuk kubus" }
    ],
    description: "Menghitung total luas keenam sisi kubus yang kongruen.",
    example: "Kubus dengan $s = 5$ memiliki luas permukaan $L = 150$."
  },
  {
    name: "Luas Permukaan Balok",
    tag: ["Geometri"],
    formula: "$$L = 2(pl + pt + lt)$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan balok" },
      { symbol: "$p$", meaning: "panjang balok" },
      { symbol: "$l$", meaning: "lebar balok" },
      { symbol: "$t$", meaning: "tinggi balok" }
    ],
    description: "Menghitung total luas permukaan balok. Tiap pasang sisi yang berhadapan memiliki luas yang sama.",
    example: "Balok $p = 5$, $l = 3$, $t = 4$: $L = 2(15 + 20 + 12) = 94$."
  },
  {
    name: "Luas Permukaan Tabung",
    tag: ["Geometri"],
    formula: "$$L = 2\\pi r (r + t)$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan tabung" },
      { symbol: "$r$", meaning: "jari-jari alas tabung" },
      { symbol: "$t$", meaning: "tinggi tabung" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Menghitung total luas permukaan tabung, yaitu dua kali luas lingkaran alas ditambah luas selimut tabung.",
    example: "Tabung $r = 3$, $t = 7$: $L = 60\\pi \\approx 188{,}50$."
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
    description: "Menghitung luas permukaan bola, yang setara dengan empat kali luas lingkaran besarnya.",
    example: "Bola dengan $r = 3$ memiliki luas permukaan $L = 36\\pi \\approx 113{,}10$."
  },
  {
    name: "Luas Permukaan Kerucut",
    tag: ["Geometri"],
    formula: "$$L = \\pi r (r + s), \\quad s = \\sqrt{r^2 + t^2}$$",
    variables: [
      { symbol: "$L$", meaning: "luas permukaan kerucut (dengan alas)" },
      { symbol: "$r$", meaning: "jari-jari alas kerucut" },
      { symbol: "$t$", meaning: "tinggi kerucut" },
      { symbol: "$s$", meaning: "garis pelukis (apotema)" }
    ],
    description: "Menghitung total luas permukaan kerucut dari luas alas lingkaran ditambah luas selimut kerucut.",
    example: "Kerucut $r = 3$, $t = 4$, maka $s = 5$: $L = \\pi \\cdot 3 \\cdot 8 = 24\\pi \\approx 75{,}40$."
  },
  {
    name: "Panjang Diagonal Persegi Panjang",
    tag: ["Geometri"],
    formula: "$$d = \\sqrt{p^2 + l^2}$$",
    variables: [
      { symbol: "$d$", meaning: "panjang diagonal persegi panjang" },
      { symbol: "$p$", meaning: "panjang" },
      { symbol: "$l$", meaning: "lebar" }
    ],
    description: "Menghitung panjang diagonal persegi panjang dengan Teorema Pythagoras.",
    example: "Persegi panjang $p = 6$, $l = 8$: $d = \\sqrt{36 + 64} = 10$."
  },
  {
    name: "Jarak Dua Titik (Bidang)",
    tag: ["Geometri Analitik"],
    formula: "$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak antara dua titik" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua" }
    ],
    description: "Menghitung jarak lurus (Euclidean) antara dua titik pada bidang koordinat.",
    example: "Jarak antara $(1, 2)$ dan $(4, 6)$ adalah $\\sqrt{9 + 16} = 5$."
  },
  {
    name: "Rumus Titik Tengah",
    tag: ["Geometri Analitik"],
    formula: "$$M = \\left(\\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2}\\right)$$",
    variables: [
      { symbol: "$M$", meaning: "titik tengah antara dua titik" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua" }
    ],
    description: "Menentukan koordinat titik tengah segmen garis yang menghubungkan dua titik.",
    example: "Titik tengah antara $(2, 4)$ dan $(8, 10)$ adalah $(5, 7)$."
  },
  {
    name: "Gradien Garis Melalui Dua Titik",
    tag: ["Geometri Analitik"],
    formula: "$$m = \\frac{y_2 - y_1}{x_2 - x_1}, \\quad x_1 \\neq x_2$$",
    variables: [
      { symbol: "$m$", meaning: "gradien garis" },
      { symbol: "$(x_1, y_1)$", meaning: "koordinat titik pertama" },
      { symbol: "$(x_2, y_2)$", meaning: "koordinat titik kedua" }
    ],
    description: "Menghitung kemiringan garis yang melalui dua titik. Tidak terdefinisi untuk garis vertikal ($x_1 = x_2$).",
    example: "Garis melalui $(2, 3)$ dan $(6, 11)$: $m = \\frac{8}{4} = 2$."
  },
  {
    name: "Persamaan Garis Bentuk Umum",
    tag: ["Geometri Analitik"],
    formula: "$$Ax + By + C = 0, \\quad A, B \\text{ tidak keduanya nol}$$",
    variables: [
      { symbol: "$A, B$", meaning: "koefisien, tidak keduanya nol" },
      { symbol: "$C$", meaning: "konstanta" },
      { symbol: "$(x, y)$", meaning: "koordinat titik pada garis" }
    ],
    description: "Bentuk umum persamaan garis lurus di bidang. Jika $B \\neq 0$, gradien garis adalah $-A/B$.",
    example: "$2x - 3y + 6 = 0$ memiliki gradien $m = 2/3$."
  },
  {
    name: "Persamaan Garis Melalui Dua Titik",
    tag: ["Geometri Analitik"],
    formula: "$$\\frac{y - y_1}{y_2 - y_1} = \\frac{x - x_1}{x_2 - x_1}$$",
    variables: [
      { symbol: "$(x_1, y_1), (x_2, y_2)$", meaning: "dua titik yang dilalui garis" },
      { symbol: "$(x, y)$", meaning: "titik sembarang pada garis" }
    ],
    description: "Menyusun persamaan garis lurus jika diketahui dua titik yang dilaluinya.",
    example: "Garis melalui $(1, 2)$ dan $(3, 8)$: $\\frac{y-2}{6} = \\frac{x-1}{2}$, sehingga $y = 3x - 1$."
  },
  {
    name: "Garis Tegak Lurus",
    tag: ["Geometri Analitik"],
    formula: "$$m_1 \\cdot m_2 = -1$$",
    variables: [
      { symbol: "$m_1$", meaning: "gradien garis pertama" },
      { symbol: "$m_2$", meaning: "gradien garis kedua" }
    ],
    description: "Dua garis saling tegak lurus jika dan hanya jika hasil kali gradiennya $-1$. Berlaku selama kedua gradien ada dan tidak nol.",
    example: "Garis $y = 2x$ dan $y = -\\tfrac{1}{2}x$ saling tegak lurus karena $2 \\cdot (-\\tfrac{1}{2}) = -1$."
  },
  {
    name: "Jarak Titik ke Garis",
    tag: ["Geometri Analitik"],
    formula: "$$d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak titik ke garis" },
      { symbol: "$(x_0, y_0)$", meaning: "koordinat titik" },
      { symbol: "$Ax + By + C = 0$", meaning: "persamaan garis" }
    ],
    description: "Menghitung jarak terpendek (tegak lurus) dari suatu titik ke garis lurus.",
    example: "Jarak titik $(1, 2)$ ke garis $3x + 4y - 1 = 0$: $d = \\frac{|3 + 8 - 1|}{5} = 2$."
  },
  {
    name: "Persamaan Lingkaran",
    tag: ["Geometri Analitik"],
    formula: "$$(x - a)^2 + (y - b)^2 = r^2$$",
    variables: [
      { symbol: "$(x, y)$", meaning: "koordinat titik pada lingkaran" },
      { symbol: "$(a, b)$", meaning: "koordinat titik pusat lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" }
    ],
    description: "Menyatakan himpunan titik yang berjarak tepat $r$ dari titik pusat $(a, b)$.",
    example: "Lingkaran berpusat di $(2, -1)$ dengan $r = 3$: $(x - 2)^2 + (y + 1)^2 = 9$."
  },
  {
    name: "Persamaan Parabola Bentuk Puncak",
    tag: ["Geometri Analitik"],
    formula: "$$y = a(x - h)^2 + k$$",
    variables: [
      { symbol: "$(h, k)$", meaning: "koordinat titik puncak parabola" },
      { symbol: "$a$", meaning: "faktor arah dan lebar bukaan" },
      { symbol: "$(x, y)$", meaning: "koordinat titik pada parabola" }
    ],
    description: "Menyatakan parabola dengan titik puncak di $(h, k)$. Jika $a > 0$ membuka ke atas; jika $a < 0$ membuka ke bawah.",
    example: "Parabola $y = (x - 2)^2 + 3$ memiliki puncak $(2, 3)$ dan membuka ke atas."
  },
  {
    name: "Persamaan Elips",
    tag: ["Geometri Analitik"],
    formula: "$$\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1$$",
    variables: [
      { symbol: "$(h, k)$", meaning: "koordinat pusat elips" },
      { symbol: "$a$", meaning: "setengah panjang sumbu mayor (horizontal)" },
      { symbol: "$b$", meaning: "setengah panjang sumbu minor (vertikal)" }
    ],
    description: "Menyatakan elips berpusat di $(h, k)$ dengan sumbu mayor horizontal $2a$ dan sumbu minor vertikal $2b$, dengan $a > b$.",
    example: "Elips berpusat di $(0, 0)$ dengan $a = 5$, $b = 3$: $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$."
  },
  {
    name: "Persamaan Hiperbola",
    tag: ["Geometri Analitik"],
    formula: "$$\\frac{(x - h)^2}{a^2} - \\frac{(y - k)^2}{b^2} = 1$$",
    variables: [
      { symbol: "$(h, k)$", meaning: "koordinat pusat hiperbola" },
      { symbol: "$a$", meaning: "jarak pusat ke titik puncak (horizontal)" },
      { symbol: "$b$", meaning: "parameter yang menentukan kemiringan asimtot" }
    ],
    description: "Menyatakan hiperbola yang membuka ke kiri dan ke kanan, dengan asimtot $y - k = \\pm \\frac{b}{a}(x - h)$.",
    example: "Hiperbola berpusat di $(0, 0)$ dengan $a = 3$, $b = 4$: $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$."
  },
  {
    name: "Identitas Trigonometri Pythagoras",
    tag: ["Trigonometri"],
    formula: "$$\\sin^2 \\theta + \\cos^2 \\theta = 1$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" },
      { symbol: "$\\sin \\theta$", meaning: "nilai sinus sudut $\\theta$" },
      { symbol: "$\\cos \\theta$", meaning: "nilai kosinus sudut $\\theta$" }
    ],
    description: "Identitas dasar trigonometri yang menghubungkan sinus dan kosinus dari sudut yang sama. Berlaku untuk setiap sudut $\\theta$.",
    example: "Jika $\\sin \\theta = \\tfrac{3}{5}$, maka $\\cos^2 \\theta = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}$."
  },
  {
    name: "Identitas Tangen",
    tag: ["Trigonometri"],
    formula: "$$\\tan \\theta = \\frac{\\sin \\theta}{\\cos \\theta}, \\quad \\cos \\theta \\neq 0$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut dengan $\\cos \\theta \\neq 0$" },
      { symbol: "$\\sin \\theta$", meaning: "nilai sinus sudut $\\theta$" },
      { symbol: "$\\cos \\theta$", meaning: "nilai kosinus sudut $\\theta$" }
    ],
    description: "Mendefinisikan tangen sebagai perbandingan sinus terhadap kosinus. Tidak terdefinisi saat kosinus bernilai nol.",
    example: "Jika $\\sin \\theta = \\tfrac{3}{5}$ dan $\\cos \\theta = \\tfrac{4}{5}$, maka $\\tan \\theta = \\tfrac{3}{4}$."
  },
  {
    name: "Rumus Sinus Sudut Ganda",
    tag: ["Trigonometri"],
    formula: "$$\\sin(2\\theta) = 2 \\sin \\theta \\cos \\theta$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" }
    ],
    description: "Menyatakan sinus dari sudut dua kali $\\theta$ dalam bentuk sinus dan kosinus sudut $\\theta$.",
    example: "Untuk $\\theta = 30^\\circ$: $\\sin 60^\\circ = 2 \\sin 30^\\circ \\cos 30^\\circ = \\tfrac{\\sqrt{3}}{2}$."
  },
  {
    name: "Rumus Cosinus Sudut Ganda",
    tag: ["Trigonometri"],
    formula: "$$\\cos(2\\theta) = \\cos^2 \\theta - \\sin^2 \\theta = 1 - 2\\sin^2 \\theta = 2\\cos^2 \\theta - 1$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" }
    ],
    description: "Menyatakan kosinus dari sudut dua kali $\\theta$. Memiliki tiga bentuk ekuivalen; pilih yang paling sesuai dengan data.",
    example: "Untuk $\\theta = 45^\\circ$: $\\cos 90^\\circ = 1 - 2\\sin^2 45^\\circ = 0$."
  },
  {
    name: "Rumus Tangen Sudut Ganda",
    tag: ["Trigonometri"],
    formula: "$$\\tan(2\\theta) = \\frac{2 \\tan \\theta}{1 - \\tan^2 \\theta}$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut dengan $1 - \\tan^2\\theta \\neq 0$" }
    ],
    description: "Menyatakan tangen dari sudut dua kali $\\theta$ dalam bentuk tangen sudut $\\theta$.",
    example: "Untuk $\\theta = 22{,}5^\\circ$: $\\tan 45^\\circ = 1 = \\frac{2\\tan 22{,}5^\\circ}{1 - \\tan^2 22{,}5^\\circ}$."
  },
  {
    name: "Aturan Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "panjang sisi segitiga" },
      { symbol: "$A, B, C$", meaning: "sudut di hadapan sisi $a, b, c$" },
      { symbol: "$R$", meaning: "jari-jari lingkaran luar segitiga" }
    ],
    description: "Menghubungkan panjang sisi segitiga dengan sinus sudut di hadapannya.",
    example: "Jika $A = 30^\\circ$, $B = 60^\\circ$, dan $a = 1$, maka $b = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\sqrt{3}$."
  },
  {
    name: "Aturan Cosinus",
    tag: ["Trigonometri"],
    formula: "$$c^2 = a^2 + b^2 - 2ab \\cos C$$",
    variables: [
      { symbol: "$a, b$", meaning: "dua sisi yang mengapit sudut $C$" },
      { symbol: "$c$", meaning: "sisi di hadapan sudut $C$" },
      { symbol: "$C$", meaning: "sudut apit antara sisi $a$ dan $b$" }
    ],
    description: "Generalisasi Teorema Pythagoras untuk segitiga sembarang. Untuk $C = 90^\\circ$, rumus kembali menjadi $c^2 = a^2 + b^2$.",
    example: "Jika $a = 3$, $b = 4$, dan $C = 60^\\circ$: $c^2 = 9 + 16 - 12 = 13$, jadi $c = \\sqrt{13}$."
  },
  {
    name: "Rumus Jumlah Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\sin A + \\sin B = 2 \\sin\\!\\left(\\frac{A+B}{2}\\right) \\cos\\!\\left(\\frac{A-B}{2}\\right)$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Mengubah jumlah dua sinus menjadi hasil kali sinus dan kosinus dari setengah jumlah dan setengah selisih sudut.",
    example: "$\\sin 50^\\circ + \\sin 10^\\circ = 2 \\sin 30^\\circ \\cos 20^\\circ = \\cos 20^\\circ$."
  },
  {
    name: "Rumus Selisih Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\sin A - \\sin B = 2 \\cos\\!\\left(\\frac{A+B}{2}\\right) \\sin\\!\\left(\\frac{A-B}{2}\\right)$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Mengubah selisih dua sinus menjadi hasil kali kosinus dan sinus dari setengah jumlah dan setengah selisih sudut.",
    example: "$\\sin 70^\\circ - \\sin 10^\\circ = 2 \\cos 40^\\circ \\sin 30^\\circ = \\cos 40^\\circ$."
  },
  {
    name: "Rumus Jumlah Kosinus",
    tag: ["Trigonometri"],
    formula: "$$\\cos A + \\cos B = 2 \\cos\\!\\left(\\frac{A+B}{2}\\right) \\cos\\!\\left(\\frac{A-B}{2}\\right)$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Mengubah jumlah dua kosinus menjadi hasil kali dua kosinus dari setengah jumlah dan setengah selisih sudut.",
    example: "$\\cos 40^\\circ + \\cos 20^\\circ = 2 \\cos 30^\\circ \\cos 10^\\circ = \\sqrt{3} \\cos 10^\\circ$."
  },
  {
    name: "Rumus Selisih Kosinus",
    tag: ["Trigonometri"],
    formula: "$$\\cos A - \\cos B = -2 \\sin\\!\\left(\\frac{A+B}{2}\\right) \\sin\\!\\left(\\frac{A-B}{2}\\right)$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Mengubah selisih dua kosinus menjadi hasil kali negatif dua sinus dari setengah jumlah dan setengah selisih sudut.",
    example: "$\\cos 60^\\circ - \\cos 0^\\circ = -2 \\sin 30^\\circ \\sin 30^\\circ = -\\tfrac{1}{2}$."
  },
  {
    name: "Rumus Perkalian ke Penjumlahan",
    tag: ["Trigonometri"],
    formula: "$$\\sin A \\cos B = \\tfrac{1}{2}[\\sin(A+B) + \\sin(A-B)]$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Mengubah hasil kali sinus dan kosinus menjadi jumlah dua sinus. Sering dipakai untuk menyederhanakan integran trigonometri.",
    example: "$\\sin 5x \\cos 3x = \\tfrac{1}{2}(\\sin 8x + \\sin 2x)$."
  },
  {
    name: "Suku ke-n Barisan Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$U_n = a + (n - 1)b$$",
    variables: [
      { symbol: "$U_n$", meaning: "suku ke-$n$ barisan aritmetika" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$b$", meaning: "beda antar suku berurutan" },
      { symbol: "$n$", meaning: "nomor suku (bilangan bulat positif)" }
    ],
    description: "Menentukan suku ke-$n$ barisan aritmetika, yaitu barisan yang selisih antara dua suku berurutan selalu tetap.",
    example: "Barisan $2, 5, 8, 11, \\ldots$ memiliki $a = 2$ dan $b = 3$, sehingga $U_{10} = 2 + 9 \\cdot 3 = 29$."
  },
  {
    name: "Jumlah n Suku Deret Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$S_n = \\frac{n}{2}(2a + (n-1)b) = \\frac{n}{2}(a + U_n)$$",
    variables: [
      { symbol: "$S_n$", meaning: "jumlah $n$ suku pertama barisan aritmetika" },
      { symbol: "$n$", meaning: "banyaknya suku" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$b$", meaning: "beda antar suku" },
      { symbol: "$U_n$", meaning: "suku ke-$n$" }
    ],
    description: "Menghitung jumlah $n$ suku pertama barisan aritmetika. Kedua bentuk ekuivalen: menggunakan $b$ atau menggunakan $U_n$.",
    example: "Jumlah $10$ suku pertama barisan $2, 5, 8, \\ldots$: $S_{10} = 5(2 + 29) = 155$."
  },
  {
    name: "Suku ke-n Barisan Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$U_n = a \\, r^{\\,n-1}$$",
    variables: [
      { symbol: "$U_n$", meaning: "suku ke-$n$ barisan geometri" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$r$", meaning: "rasio antar suku berurutan" },
      { symbol: "$n$", meaning: "nomor suku" }
    ],
    description: "Menentukan suku ke-$n$ barisan geometri, yaitu barisan yang rasio antara dua suku berurutan selalu tetap.",
    example: "Barisan $3, 6, 12, 24, \\ldots$ memiliki $a = 3$, $r = 2$, sehingga $U_6 = 3 \\cdot 2^5 = 96$."
  },
  {
    name: "Jumlah n Suku Deret Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$S_n = a \\cdot \\frac{r^n - 1}{r - 1}, \\quad r \\neq 1$$",
    variables: [
      { symbol: "$S_n$", meaning: "jumlah $n$ suku pertama barisan geometri" },
      { symbol: "$n$", meaning: "banyaknya suku" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$r$", meaning: "rasio, dengan $r \\neq 1$" }
    ],
    description: "Menghitung jumlah $n$ suku pertama barisan geometri. Jika $r = 1$, maka $S_n = n \\cdot a$.",
    example: "Jumlah $4$ suku pertama barisan $3, 6, 12, 24$: $S_4 = 3 \\cdot \\frac{16 - 1}{1} = 45$."
  },
  {
    name: "Deret Geometri Tak Hingga",
    tag: ["Barisan dan Deret"],
    formula: "$$S_\\infty = \\frac{a}{1 - r}, \\quad |r| < 1$$",
    variables: [
      { symbol: "$S_\\infty$", meaning: "jumlah tak hingga deret geometri" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$r$", meaning: "rasio, dengan $|r| < 1$" }
    ],
    description: "Menghitung jumlah tak hingga deret geometri konvergen. Syarat $|r| < 1$ penting agar sukunya mengecil menuju nol.",
    example: "$1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\cdots = \\frac{1}{1 - 1/2} = 2$."
  },
  {
    name: "Suku Tengah Barisan Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$U_t = \\frac{a + U_n}{2}, \\quad n \\text{ ganjil}$$",
    variables: [
      { symbol: "$U_t$", meaning: "suku tengah barisan aritmetika" },
      { symbol: "$a$", meaning: "suku pertama" },
      { symbol: "$U_n$", meaning: "suku terakhir" },
      { symbol: "$n$", meaning: "banyak suku (harus ganjil)" }
    ],
    description: "Menentukan suku tengah barisan aritmetika dengan banyak suku ganjil. Nilainya adalah rata-rata suku pertama dan suku terakhir.",
    example: "Barisan $1, 4, 7, 10, 13$ dengan $n = 5$: $U_t = \\frac{1 + 13}{2} = 7$."
  },
  {
    name: "Sisipan Barisan Aritmetika",
    tag: ["Barisan dan Deret"],
    formula: "$$b' = \\frac{b}{k + 1}$$",
    variables: [
      { symbol: "$b'$", meaning: "beda baru setelah disisipkan" },
      { symbol: "$b$", meaning: "beda lama" },
      { symbol: "$k$", meaning: "banyak bilangan yang disisipkan di antara dua suku" }
    ],
    description: "Menghitung beda baru barisan aritmetika setelah disisipkan $k$ bilangan di antara setiap dua suku berurutan.",
    example: "Di antara $2$ dan $10$ disisipkan $3$ bilangan: $b' = \\frac{8}{4} = 2$, sehingga barisannya $2, 4, 6, 8, 10$."
  },
  {
    name: "Sisipan Barisan Geometri",
    tag: ["Barisan dan Deret"],
    formula: "$$r' = \\sqrt[k+1]{\\frac{U_n}{a}}$$",
    variables: [
      { symbol: "$r'$", meaning: "rasio baru setelah disisipkan" },
      { symbol: "$a$", meaning: "suku awal" },
      { symbol: "$U_n$", meaning: "suku akhir" },
      { symbol: "$k$", meaning: "banyak bilangan yang disisipkan di antara dua suku" }
    ],
    description: "Menghitung rasio baru barisan geometri setelah disisipkan $k$ bilangan di antara setiap dua suku berurutan.",
    example: "Di antara $1$ dan $16$ disisipkan $2$ bilangan: $r' = \\sqrt[3]{16} = 2\\sqrt[3]{2}$."
  },
  {
    name: "Definisi Turunan",
    tag: ["Kalkulus"],
    formula: "$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$",
    variables: [
      { symbol: "$f'(x)$", meaning: "turunan fungsi $f$ di titik $x$" },
      { symbol: "$f(x)$", meaning: "nilai fungsi di titik $x$" },
      { symbol: "$h$", meaning: "pertambahan kecil, menuju nol" }
    ],
    description: "Mendefinisikan turunan sebagai limit laju perubahan rata-rata ketika selang $h$ menuju nol.",
    example: "Untuk $f(x) = x^2$: $f'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h} = 2x$."
  },
  {
    name: "Turunan Konstanta",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} c = 0$$",
    variables: [
      { symbol: "$c$", meaning: "konstanta real" }
    ],
    description: "Turunan fungsi konstan selalu nol karena grafiknya berupa garis horizontal dengan kemiringan nol.",
    example: "$\\frac{d}{dx} 5 = 0$."
  },
  {
    name: "Turunan Fungsi Pangkat",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} x^n = n x^{n-1}$$",
    variables: [
      { symbol: "$x$", meaning: "variabel bebas" },
      { symbol: "$n$", meaning: "pangkat (eksponen), bilangan real" }
    ],
    description: "Turunan fungsi pangkat diperoleh dengan menurunkan pangkat menjadi koefisien, lalu mengurangi pangkat dengan satu.",
    example: "$\\frac{d}{dx} x^5 = 5x^4$."
  },
  {
    name: "Turunan Fungsi Eksponensial",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} e^x = e^x, \\quad \\frac{d}{dx} a^x = a^x \\ln a$$",
    variables: [
      { symbol: "$e$", meaning: "bilangan Euler, $e \\approx 2{,}71828$" },
      { symbol: "$a$", meaning: "basis positif, $a \\neq 1$" },
      { symbol: "$x$", meaning: "variabel bebas" }
    ],
    description: "Fungsi eksponensial basis $e$ adalah satu-satunya fungsi (selain nol) yang turunannya sama dengan dirinya sendiri.",
    example: "$\\frac{d}{dx} e^x = e^x$; $\\frac{d}{dx} 2^x = 2^x \\ln 2$."
  },
  {
    name: "Turunan Fungsi Logaritma",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} \\ln x = \\frac{1}{x}, \\quad \\frac{d}{dx} \\log_a x = \\frac{1}{x \\ln a}$$",
    variables: [
      { symbol: "$x$", meaning: "variabel, $x > 0$" },
      { symbol: "$a$", meaning: "basis logaritma, $a > 0$, $a \\neq 1$" }
    ],
    description: "Turunan logaritma natural adalah kebalikan variabelnya. Untuk basis lain, muncul faktor pembagi $\\ln a$.",
    example: "$\\frac{d}{dx} \\ln(3x) = \\frac{1}{x}$ (aturan rantai dengan faktor 3 membatalkan konstanta)."
  },
  {
    name: "Turunan Sinus dan Kosinus",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} \\sin x = \\cos x, \\quad \\frac{d}{dx} \\cos x = -\\sin x$$",
    variables: [
      { symbol: "$x$", meaning: "sudut dalam radian" }
    ],
    description: "Turunan sinus adalah kosinus, dan turunan kosinus adalah negatif sinus. Penting: sudut harus dalam radian.",
    example: "$\\frac{d}{dx} \\sin(2x) = 2\\cos(2x)$ (aturan rantai)."
  },
  {
    name: "Turunan Tangen",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} \\tan x = \\sec^2 x = \\frac{1}{\\cos^2 x}$$",
    variables: [
      { symbol: "$x$", meaning: "sudut dalam radian, $\\cos x \\neq 0$" }
    ],
    description: "Turunan tangen sama dengan kuadrat sekan, yaitu kebalikan kuadrat kosinus.",
    example: "$\\frac{d}{dx} \\tan x = \\sec^2 x$."
  },
  {
    name: "Aturan Rantai",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x)$$",
    variables: [
      { symbol: "$f, g$", meaning: "fungsi yang dapat diturunkan" },
      { symbol: "$f'$", meaning: "turunan fungsi luar" },
      { symbol: "$g'$", meaning: "turunan fungsi dalam" }
    ],
    description: "Menurunkan komposisi fungsi: turunkan fungsi luar terhadap fungsi dalam, lalu kalikan dengan turunan fungsi dalam.",
    example: "$\\frac{d}{dx} \\sin(x^2) = \\cos(x^2) \\cdot 2x = 2x \\cos(x^2)$."
  },
  {
    name: "Aturan Hasil Kali Turunan",
    tag: ["Kalkulus"],
    formula: "$$(uv)' = u'v + uv'$$",
    variables: [
      { symbol: "$u, v$", meaning: "dua fungsi yang dapat diturunkan" },
      { symbol: "$u', v'$", meaning: "turunan $u$ dan $v$" }
    ],
    description: "Menurunkan hasil kali dua fungsi: turunan $u$ kali $v$ ditambah $u$ kali turunan $v$.",
    example: "$\\frac{d}{dx}(x \\sin x) = \\sin x + x\\cos x$."
  },
  {
    name: "Aturan Hasil Bagi Turunan",
    tag: ["Kalkulus"],
    formula: "$$\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$",
    variables: [
      { symbol: "$u, v$", meaning: "dua fungsi dengan $v \\neq 0$" },
      { symbol: "$u', v'$", meaning: "turunan $u$ dan $v$" }
    ],
    description: "Menurunkan hasil bagi dua fungsi dengan pola 'turunkan atas kali bawah dikurangi atas kali turunkan bawah', dibagi kuadrat fungsi bawah.",
    example: "$\\frac{d}{dx}\\left(\\frac{\\sin x}{x}\\right) = \\frac{x\\cos x - \\sin x}{x^2}$."
  },
  {
    name: "Turunan Fungsi Implisit",
    tag: ["Kalkulus"],
    formula: "$$\\frac{dy}{dx} = -\\frac{F_x}{F_y}, \\quad F(x, y) = 0$$",
    variables: [
      { symbol: "$F(x, y)$", meaning: "persamaan implisit" },
      { symbol: "$F_x$", meaning: "turunan parsial $F$ terhadap $x$" },
      { symbol: "$F_y$", meaning: "turunan parsial $F$ terhadap $y$, dengan $F_y \\neq 0$" }
    ],
    description: "Menentukan turunan $dy/dx$ ketika $y$ didefinisikan secara implisit oleh $F(x, y) = 0$.",
    example: "$x^2 + y^2 = 1$: $F_x = 2x$, $F_y = 2y$, sehingga $\\frac{dy}{dx} = -\\frac{x}{y}$."
  },
  {
    name: "Integral Tak Tentu Pangkat",
    tag: ["Kalkulus"],
    formula: "$$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\neq -1$$",
    variables: [
      { symbol: "$x$", meaning: "variabel integrasi" },
      { symbol: "$n$", meaning: "pangkat, $n \\neq -1$" },
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Menentukan antiturunan fungsi pangkat: pangkat ditambah satu lalu dibagi dengan pangkat baru.",
    example: "$\\int x^3 \\, dx = \\frac{x^4}{4} + C$."
  },
  {
    name: "Integral 1/x",
    tag: ["Kalkulus"],
    formula: "$$\\int \\frac{1}{x} \\, dx = \\ln|x| + C$$",
    variables: [
      { symbol: "$x$", meaning: "variabel integrasi, $x \\neq 0$" },
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Antiturunan dari $1/x$ adalah logaritma natural dari nilai mutlak $x$. Kasus khusus karena rumus pangkat tidak berlaku untuk $n = -1$.",
    example: "$\\int \\frac{1}{2x} \\, dx = \\tfrac{1}{2} \\ln|2x| + C$."
  },
  {
    name: "Integral Fungsi Eksponensial",
    tag: ["Kalkulus"],
    formula: "$$\\int e^x \\, dx = e^x + C, \\quad \\int a^x \\, dx = \\frac{a^x}{\\ln a} + C$$",
    variables: [
      { symbol: "$e$", meaning: "bilangan Euler, $e \\approx 2{,}71828$" },
      { symbol: "$a$", meaning: "basis positif, $a \\neq 1$" },
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Antiturunan eksponensial basis $e$ adalah dirinya sendiri; untuk basis lain, hasilnya dibagi $\\ln a$.",
    example: "$\\int 2^x \\, dx = \\frac{2^x}{\\ln 2} + C$."
  },
  {
    name: "Integral Fungsi Trigonometri",
    tag: ["Kalkulus"],
    formula: "$$\\int \\sin x \\, dx = -\\cos x + C, \\quad \\int \\cos x \\, dx = \\sin x + C$$",
    variables: [
      { symbol: "$x$", meaning: "sudut dalam radian" },
      { symbol: "$C$", meaning: "konstanta integrasi" }
    ],
    description: "Antiturunan sinus adalah negatif kosinus, dan antiturunan kosinus adalah sinus.",
    example: "$\\int \\sin(2x) \\, dx = -\\tfrac{1}{2}\\cos(2x) + C$."
  },
  {
    name: "Integral Substitusi",
    tag: ["Kalkulus"],
    formula: "$$\\int f(g(x)) g'(x)\\, dx = \\int f(u)\\, du, \\quad u = g(x)$$",
    variables: [
      { symbol: "$u$", meaning: "variabel baru, $u = g(x)$" },
      { symbol: "$du$", meaning: "$g'(x)\\,dx$" }
    ],
    description: "Teknik integrasi dengan mengubah variabel, kebalikan dari aturan rantai. Digunakan ketika integran memuat fungsi dan turunannya.",
    example: "$\\int 2x e^{x^2}\\, dx$: substitusi $u = x^2$, $du = 2x\\,dx$, hasilnya $e^{x^2} + C$."
  },
  {
    name: "Integral Parsial",
    tag: ["Kalkulus"],
    formula: "$$\\int u \\, dv = uv - \\int v \\, du$$",
    variables: [
      { symbol: "$u$", meaning: "bagian integran yang diturunkan menjadi $du$" },
      { symbol: "$dv$", meaning: "bagian integran yang diintegralkan menjadi $v$" },
      { symbol: "$du$", meaning: "turunan $u$" },
      { symbol: "$v$", meaning: "antiturunan $dv$" }
    ],
    description: "Teknik integrasi dari aturan turunan hasil kali. Digunakan ketika integran dapat dipecah menjadi dua bagian, dengan $\\int v\\,du$ lebih mudah dihitung.",
    example: "$\\int x e^x \\, dx$: pilih $u = x$, $dv = e^x\\,dx$, maka $\\int x e^x \\, dx = x e^x - e^x + C$."
  },
  {
    name: "Integral Tentu",
    tag: ["Kalkulus"],
    formula: "$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$",
    variables: [
      { symbol: "$f(x)$", meaning: "fungsi yang diintegralkan" },
      { symbol: "$F(x)$", meaning: "antiturunan $f$" },
      { symbol: "$a$", meaning: "batas bawah integrasi" },
      { symbol: "$b$", meaning: "batas atas integrasi" }
    ],
    description: "Menghitung nilai integral tentu menggunakan antiturunan, dievaluasi pada batas atas dikurangi batas bawah.",
    example: "$\\int_0^2 x^2 \\, dx = \\frac{8}{3} - 0 = \\frac{8}{3}$."
  },
  {
    name: "Teorema Dasar Kalkulus I",
    tag: ["Kalkulus"],
    formula: "$$\\frac{d}{dx} \\int_a^x f(t)\\, dt = f(x)$$",
    variables: [
      { symbol: "$f$", meaning: "fungsi kontinu pada interval yang memuat $a$ dan $x$" },
      { symbol: "$a$", meaning: "batas bawah tetap" },
      { symbol: "$x$", meaning: "variabel atas integrasi" }
    ],
    description: "Menyatakan bahwa turunan dari integral tentu dengan batas atas variabel sama dengan fungsi yang diintegralkan. Menghubungkan diferensiasi dan integrasi.",
    example: "$\\frac{d}{dx} \\int_0^x \\sin t\\, dt = \\sin x$."
  },
  {
    name: "Teorema Dasar Kalkulus II",
    tag: ["Kalkulus"],
    formula: "$$\\int_a^b f(x)\\,dx = F(b) - F(a), \\quad F'(x) = f(x)$$",
    variables: [
      { symbol: "$f(x)$", meaning: "fungsi kontinu pada $[a, b]$" },
      { symbol: "$F(x)$", meaning: "antiturunan $f$" }
    ],
    description: "Menyatakan bahwa integral tentu dapat dihitung dari antiturunan fungsi pada batas integrasi.",
    example: "$\\int_1^3 x^2 \\, dx = \\frac{27}{3} - \\frac{1}{3} = \\frac{26}{3}$."
  },
  {
    name: "Deret Taylor",
    tag: ["Kalkulus"],
    formula: "$$f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(a)}{k!}(x-a)^k$$",
    variables: [
      { symbol: "$f$", meaning: "fungsi yang cukup halus" },
      { symbol: "$a$", meaning: "titik pusat ekspansi" },
      { symbol: "$f^{(k)}$", meaning: "turunan ke-$k$ dari $f$" }
    ],
    description: "Menyatakan fungsi halus sebagai deret pangkat tak hingga di sekitar titik $a$. Jika $a = 0$, deret disebut deret Maclaurin.",
    example: "$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$ (pusat $a = 0$)."
  },
  {
    name: "Deret Maclaurin e^x",
    tag: ["Kalkulus"],
    formula: "$$e^x = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!}$$",
    variables: [
      { symbol: "$x$", meaning: "bilangan real atau kompleks" }
    ],
    description: "Ekspansi deret pangkat fungsi eksponensial di sekitar nol. Konvergen untuk semua bilangan real dan kompleks.",
    example: "$e^1 = 1 + 1 + \\tfrac{1}{2} + \\tfrac{1}{6} + \\cdots \\approx 2{,}718$."
  },
  {
    name: "Deret Maclaurin sin x",
    tag: ["Kalkulus"],
    formula: "$$\\sin x = \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k+1}}{(2k+1)!}$$",
    variables: [
      { symbol: "$x$", meaning: "sudut dalam radian" }
    ],
    description: "Ekspansi deret pangkat sinus. Hanya memuat pangkat ganjil dengan tanda bergantian.",
    example: "$\\sin x \\approx x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
  },
  {
    name: "Deret Maclaurin cos x",
    tag: ["Kalkulus"],
    formula: "$$\\cos x = \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k}}{(2k)!}$$",
    variables: [
      { symbol: "$x$", meaning: "sudut dalam radian" }
    ],
    description: "Ekspansi deret pangkat kosinus. Hanya memuat pangkat genap dengan tanda bergantian.",
    example: "$\\cos x \\approx 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$."
  },
  {
    name: "Permutasi",
    tag: ["Kombinatorika"],
    formula: "$$P(n, r) = \\frac{n!}{(n - r)!}$$",
    variables: [
      { symbol: "$P(n, r)$", meaning: "banyak permutasi $r$ objek dari $n$ objek" },
      { symbol: "$n$", meaning: "jumlah seluruh objek" },
      { symbol: "$r$", meaning: "jumlah objek yang dipilih dan disusun, $r \\le n$" },
      { symbol: "$!$", meaning: "notasi faktorial" }
    ],
    description: "Menghitung banyak cara menyusun $r$ objek dari $n$ objek berbeda dengan memperhatikan urutan.",
    example: "$P(5, 2) = \\frac{5!}{3!} = 20$."
  },
  {
    name: "Kombinasi",
    tag: ["Kombinatorika"],
    formula: "$$\\binom{n}{r} = \\frac{n!}{r! \\, (n - r)!}$$",
    variables: [
      { symbol: "$\\binom{n}{r}$", meaning: "banyak kombinasi $r$ objek dari $n$ objek" },
      { symbol: "$n$", meaning: "jumlah seluruh objek" },
      { symbol: "$r$", meaning: "jumlah objek yang dipilih, $r \\le n$" }
    ],
    description: "Menghitung banyak cara memilih $r$ objek dari $n$ objek berbeda tanpa memperhatikan urutan.",
    example: "$\\binom{5}{2} = \\frac{5!}{2! \\cdot 3!} = 10$."
  },
  {
    name: "Permutasi dengan Pengulangan",
    tag: ["Kombinatorika"],
    formula: "$$P = \\frac{n!}{n_1! \\, n_2! \\cdots n_k!}$$",
    variables: [
      { symbol: "$n$", meaning: "total objek" },
      { symbol: "$n_i$", meaning: "banyak objek yang identik dari jenis ke-$i$" }
    ],
    description: "Menghitung banyak susunan objek ketika beberapa objek identik (misalnya menyusun huruf dalam kata).",
    example: "Banyak susunan huruf 'BALON': $\\frac{5!}{1!1!1!1!1!} = 120$. Kata 'MAMMA': $\\frac{5!}{3! \\cdot 2!} = 10$."
  },
  {
    name: "Kombinasi dengan Pengulangan",
    tag: ["Kombinatorika"],
    formula: "$$C'(n, r) = \\binom{n + r - 1}{r}$$",
    variables: [
      { symbol: "$C'(n, r)$", meaning: "banyak kombinasi $r$ objek dari $n$ jenis dengan pengulangan" },
      { symbol: "$n$", meaning: "banyak jenis objek" },
      { symbol: "$r$", meaning: "banyak objek yang dipilih" }
    ],
    description: "Menghitung banyak cara memilih $r$ objek dari $n$ jenis ketika setiap jenis boleh dipilih lebih dari sekali, tanpa memperhatikan urutan.",
    example: "Membeli $3$ bola dari $2$ jenis warna: $\\binom{2+3-1}{3} = \\binom{4}{3} = 4$."
  },
  {
    name: "Notasi Faktorial",
    tag: ["Kombinatorika"],
    formula: "$$n! = n \\cdot (n-1) \\cdot (n-2) \\cdots 2 \\cdot 1, \\quad 0! = 1$$",
    variables: [
      { symbol: "$n$", meaning: "bilangan bulat non-negatif" }
    ],
    description: "Faktorial $n$ adalah hasil kali semua bilangan bulat positif sampai $n$. Nilai $0! = 1$ didefinisikan agar konsisten dengan rumus permutasi dan kombinasi.",
    example: "$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$."
  },
  {
    name: "Aturan Penjumlahan",
    tag: ["Kombinatorika"],
    formula: "$$|A \\cup B| = |A| + |B|, \\quad A \\cap B = \\emptyset$$",
    variables: [
      { symbol: "$A, B$", meaning: "dua himpunan yang saling lepas" }
    ],
    description: "Jika dua kejadian tidak dapat terjadi bersamaan, banyak cara totalnya adalah jumlah cara masing-masing.",
    example: "Memilih satu buku dari rak: $5$ novel atau $3$ komik, total $8$ pilihan."
  },
  {
    name: "Aturan Perkalian",
    tag: ["Kombinatorika"],
    formula: "$$|A \\times B| = |A| \\cdot |B|$$",
    variables: [
      { symbol: "$A, B$", meaning: "dua himpunan kejadian" }
    ],
    description: "Jika suatu kejadian dapat terjadi dalam $|A|$ cara dan diikuti kejadian lain dalam $|B|$ cara, total cara berpasangan adalah $|A| \\cdot |B|$.",
    example: "Memilih $1$ kemeja dari $4$ pilihan dan $1$ celana dari $3$ pilihan: $12$ kombinasi pakaian."
  },
  {
    name: "Permutasi Siklik",
    tag: ["Kombinatorika"],
    formula: "$$P_{\\text{siklik}}(n) = (n-1)!$$",
    variables: [
      { symbol: "$n$", meaning: "banyak objek yang disusun dalam lingkaran" }
    ],
    description: "Menghitung banyak cara menyusun $n$ objek berbeda dalam lingkaran, di mana susunan yang merupakan rotasi dianggap sama.",
    example: "Menyusun $4$ orang mengelilingi meja bundar: $(4-1)! = 6$ cara."
  },
  {
    name: "Koefisien Binomial",
    tag: ["Kombinatorika"],
    formula: "$$[x^k]\\,(1+x)^n = \\binom{n}{k}$$",
    variables: [
      { symbol: "$n$", meaning: "pangkat binomial" },
      { symbol: "$k$", meaning: "pangkat suku yang dicari koefisiennya" }
    ],
    description: "Koefisien suku $x^k$ pada ekspansi $(1+x)^n$ adalah bilangan binomial $\\binom{n}{k}$.",
    example: "Koefisien $x^3$ pada $(1+x)^5$ adalah $\\binom{5}{3} = 10$."
  },
  {
    name: "Identitas Pascal",
    tag: ["Kombinatorika"],
    formula: "$$\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$$",
    variables: [
      { symbol: "$n, k$", meaning: "bilangan bulat dengan $1 \\le k \\le n-1$" }
    ],
    description: "Setiap entri dalam segitiga Pascal adalah jumlah dua entri di atasnya. Identitas ini mendasari konstruksi segitiga Pascal.",
    example: "$\\binom{5}{2} = \\binom{4}{1} + \\binom{4}{2} = 4 + 6 = 10$."
  },
  {
    name: "Peluang Suatu Kejadian",
    tag: ["Probabilitas"],
    formula: "$$P(A) = \\frac{n(A)}{n(S)}$$",
    variables: [
      { symbol: "$P(A)$", meaning: "peluang kejadian $A$" },
      { symbol: "$n(A)$", meaning: "banyak hasil yang termasuk $A$" },
      { symbol: "$n(S)$", meaning: "banyak seluruh hasil yang mungkin" }
    ],
    description: "Menghitung peluang kejadian $A$ dengan asumsi setiap hasil berpeluang sama. Nilai $P(A)$ selalu antara $0$ dan $1$.",
    example: "Peluang muncul mata dadu genap: $P(A) = \\frac{3}{6} = \\tfrac{1}{2}$."
  },
  {
    name: "Peluang Komplemen",
    tag: ["Probabilitas"],
    formula: "$$P(A^c) = 1 - P(A)$$",
    variables: [
      { symbol: "$A^c$", meaning: "komplemen kejadian $A$ (bukan $A$)" },
      { symbol: "$P(A)$", meaning: "peluang kejadian $A$" }
    ],
    description: "Peluang suatu kejadian tidak terjadi sama dengan satu dikurangi peluang kejadian itu terjadi.",
    example: "Peluang tidak muncul angka 6 pada dadu: $1 - \\tfrac{1}{6} = \\tfrac{5}{6}$."
  },
  {
    name: "Peluang Gabungan Dua Kejadian",
    tag: ["Probabilitas"],
    formula: "$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$",
    variables: [
      { symbol: "$P(A \\cup B)$", meaning: "peluang $A$ atau $B$ terjadi" },
      { symbol: "$P(A \\cap B)$", meaning: "peluang $A$ dan $B$ terjadi bersamaan" }
    ],
    description: "Peluang gabungan dua kejadian. Jika $A$ dan $B$ saling lepas, suku $P(A \\cap B) = 0$.",
    example: "Peluang dadu menunjukkan angka genap atau prima: $P(\\text{genap}) = \\tfrac{1}{2}$, $P(\\text{prima}) = \\tfrac{1}{2}$, $P(\\text{genap} \\cap \\text{prima}) = \\tfrac{1}{6}$, sehingga $P = \\tfrac{1}{2} + \\tfrac{1}{2} - \\tfrac{1}{6} = \\tfrac{5}{6}$."
  },
  {
    name: "Peluang Bersyarat",
    tag: ["Probabilitas"],
    formula: "$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) > 0$$",
    variables: [
      { symbol: "$P(A \\mid B)$", meaning: "peluang $A$ terjadi jika $B$ sudah terjadi" },
      { symbol: "$P(A \\cap B)$", meaning: "peluang $A$ dan $B$ terjadi bersamaan" },
      { symbol: "$P(B)$", meaning: "peluang kejadian $B$" }
    ],
    description: "Menghitung peluang suatu kejadian setelah informasi tambahan (kejadian lain) diketahui.",
    example: "Pada pelemparan dadu, peluang angka $2$ dengan syarat muncul angka genap: $P = \\frac{1/6}{3/6} = \\tfrac{1}{3}$."
  },
  {
    name: "Aturan Bayes",
    tag: ["Probabilitas"],
    formula: "$$P(A \\mid B) = \\frac{P(B \\mid A) \\, P(A)}{P(B)}$$",
    variables: [
      { symbol: "$P(A \\mid B)$", meaning: "peluang posterior $A$ setelah $B$ diketahui" },
      { symbol: "$P(B \\mid A)$", meaning: "likelihood $B$ jika $A$ terjadi" },
      { symbol: "$P(A)$", meaning: "prior $A$" },
      { symbol: "$P(B)$", meaning: "peluang total $B$" }
    ],
    description: "Memperbarui peluang suatu hipotesis setelah data baru diamati. Dasar statistika Bayesian.",
    example: "Penyakit menyerang $1\\%$ populasi; tes mendeteksi $99\\%$ penderita dan $5\\%$ salah positif. Jika hasil positif, $P(\\text{sakit}) \\approx 16{,}7\\%$."
  },
  {
    name: "Peluang Kejadian Saling Bebas",
    tag: ["Probabilitas"],
    formula: "$$P(A \\cap B) = P(A) \\cdot P(B)$$",
    variables: [
      { symbol: "$P(A \\cap B)$", meaning: "peluang $A$ dan $B$ terjadi bersamaan" },
      { symbol: "$P(A), P(B)$", meaning: "peluang masing-masing kejadian" }
    ],
    description: "Dua kejadian saling bebas jika terjadinya yang satu tidak memengaruhi yang lain.",
    example: "Melempar dua koin: peluang keduanya gambar $= \\tfrac{1}{2} \\cdot \\tfrac{1}{2} = \\tfrac{1}{4}$."
  },
  {
    name: "Rata-Rata (Mean)",
    tag: ["Statistika"],
    formula: "$$\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i$$",
    variables: [
      { symbol: "$\\bar{x}$", meaning: "rata-rata data" },
      { symbol: "$x_i$", meaning: "nilai data ke-$i$" },
      { symbol: "$n$", meaning: "banyak data" }
    ],
    description: "Menghitung rata-rata aritmetika dengan menjumlahkan semua data lalu membaginya dengan banyak data.",
    example: "Data $2, 4, 6, 8$: $\\bar{x} = \\frac{20}{4} = 5$."
  },
  {
    name: "Varians",
    tag: ["Statistika"],
    formula: "$$\\sigma^2 = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2$$",
    variables: [
      { symbol: "$\\sigma^2$", meaning: "varians populasi" },
      { symbol: "$x_i$", meaning: "nilai data ke-$i$" },
      { symbol: "$\\bar{x}$", meaning: "rata-rata data" },
      { symbol: "$n$", meaning: "banyak data" }
    ],
    description: "Ukuran sebaran data terhadap rata-ratanya. Untuk varians sampel, pembaginya $n - 1$ bukan $n$.",
    example: "Data $2, 4, 6$ dengan $\\bar{x} = 4$: $\\sigma^2 = \\frac{4 + 0 + 4}{3} = \\tfrac{8}{3}$."
  },
  {
    name: "Simpangan Baku",
    tag: ["Statistika"],
    formula: "$$\\sigma = \\sqrt{\\sigma^2}$$",
    variables: [
      { symbol: "$\\sigma$", meaning: "simpangan baku (standar deviasi)" },
      { symbol: "$\\sigma^2$", meaning: "varians" }
    ],
    description: "Akar kuadrat dari varians, mengukur sebaran data dalam satuan yang sama dengan data aslinya.",
    example: "Jika $\\sigma^2 = 9$, maka $\\sigma = 3$."
  },
  {
    name: "Median",
    tag: ["Statistika"],
    formula: "$$\\tilde{x} = \\begin{cases} x_{(k)}, & n = 2k-1 \\\\ \\frac{x_{(k)} + x_{(k+1)}}{2}, & n = 2k \\end{cases}$$",
    variables: [
      { symbol: "$\\tilde{x}$", meaning: "median" },
      { symbol: "$x_{(k)}$", meaning: "data ke-$k$ setelah diurutkan" },
      { symbol: "$n$", meaning: "banyak data" }
    ],
    description: "Nilai tengah data setelah diurutkan. Untuk $n$ ganjil, median adalah data tengah; untuk $n$ genap, median adalah rata-rata dua data tengah.",
    example: "Data $3, 5, 7, 9, 11$: median $= 7$. Data $2, 4, 6, 8$: median $= \\frac{4 + 6}{2} = 5$."
  },
  {
    name: "Modus",
    tag: ["Statistika"],
    formula: "$$\\text{Modus} = \\text{nilai yang paling sering muncul}$$",
    variables: [
      { symbol: "$\\text{Modus}$", meaning: "nilai data dengan frekuensi tertinggi" }
    ],
    description: "Modus adalah nilai yang paling sering muncul dalam kumpulan data. Data dapat memiliki lebih dari satu modus atau tidak memiliki modus.",
    example: "Data $1, 2, 2, 3, 4, 2$: modus $= 2$."
  },
  {
    name: "Kuartil",
    tag: ["Statistika"],
    formula: "$$Q_k = x_{\\lfloor k(n+1)/4 \\rfloor}$$",
    variables: [
      { symbol: "$Q_k$", meaning: "kuartil ke-$k$, $k = 1, 2, 3$" },
      { symbol: "$n$", meaning: "banyak data" }
    ],
    description: "Kuartil membagi data terurut menjadi empat bagian sama besar. $Q_2$ sama dengan median.",
    example: "Data $1, 2, 3, 4, 5, 6, 7, 8$: $Q_1 = 2{,}5$, $Q_2 = 4{,}5$, $Q_3 = 6{,}5$."
  },
  {
    name: "Jangkauan Data",
    tag: ["Statistika"],
    formula: "$$J = x_{\\max} - x_{\\min}$$",
    variables: [
      { symbol: "$J$", meaning: "jangkauan" },
      { symbol: "$x_{\\max}$", meaning: "nilai data terbesar" },
      { symbol: "$x_{\\min}$", meaning: "nilai data terkecil" }
    ],
    description: "Selisih antara nilai data terbesar dan terkecil. Ukuran sebaran paling sederhana.",
    example: "Data $4, 8, 2, 10$: $J = 10 - 2 = 8$."
  },
  {
    name: "Rata-Rata Gabungan",
    tag: ["Statistika"],
    formula: "$$\\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$",
    variables: [
      { symbol: "$\\bar{x}_{\\text{gab}}$", meaning: "rata-rata gabungan" },
      { symbol: "$n_1, n_2$", meaning: "banyak data masing-masing kelompok" },
      { symbol: "$\\bar{x}_1, \\bar{x}_2$", meaning: "rata-rata masing-masing kelompok" }
    ],
    description: "Menghitung rata-rata dua kelompok data yang digabung, dengan mempertimbangkan banyak data tiap kelompok.",
    example: "$10$ siswa rata-rata $80$, $20$ siswa rata-rata $70$: rata-rata gabungan $= \\frac{10(80) + 20(70)}{30} = \\frac{2200}{30} \\approx 73{,}33$."
  },
  {
    name: "Korelasi Pearson",
    tag: ["Statistika"],
    formula: "$$r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}$$",
    variables: [
      { symbol: "$r$", meaning: "koefisien korelasi Pearson, $-1 \\le r \\le 1$" },
      { symbol: "$x_i, y_i$", meaning: "pasangan data ke-$i$" },
      { symbol: "$\\bar{x}, \\bar{y}$", meaning: "rata-rata masing-masing variabel" }
    ],
    description: "Mengukur kekuatan dan arah hubungan linear antara dua variabel. Nilai $r$ mendekati $\\pm 1$ berarti korelasi kuat.",
    example: "Jika $r = 0{,}9$, kedua variabel berkorelasi positif kuat."
  },
  {
    name: "Determinan Matriks 2×2",
    tag: ["Matriks"],
    formula: "$$\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$$",
    variables: [
      { symbol: "$a, d$", meaning: "elemen diagonal utama" },
      { symbol: "$b, c$", meaning: "elemen diagonal lainnya" }
    ],
    description: "Determinan matriks $2 \\times 2$ adalah hasil kali diagonal utama dikurangi hasil kali diagonal lainnya.",
    example: "$\\det \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = -2$."
  },
  {
    name: "Determinan Matriks 3×3 (Sarrus)",
    tag: ["Matriks"],
    formula: "$$\\det A = a_{11} a_{22} a_{33} + a_{12} a_{23} a_{31} + a_{13} a_{21} a_{32} - a_{13} a_{22} a_{31} - a_{11} a_{23} a_{32} - a_{12} a_{21} a_{33}$$",
    variables: [
      { symbol: "$a_{ij}$", meaning: "elemen baris $i$, kolom $j$ matriks $3 \\times 3$" }
    ],
    description: "Aturan Sarrus menghitung determinan $3 \\times 3$ dengan menjumlahkan hasil kali diagonal turun dan mengurangkan hasil kali diagonal naik.",
    example: "Untuk $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix}$: $\\det A = 0$."
  },
  {
    name: "Invers Matriks 2×2",
    tag: ["Matriks"],
    formula: "$$A^{-1} = \\frac{1}{\\det A} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$",
    variables: [
      { symbol: "$A$", meaning: "matriks $2 \\times 2$ dengan $\\det A \\neq 0$" },
      { symbol: "$a, b, c, d$", meaning: "elemen matriks $A$" }
    ],
    description: "Menghitung invers matriks $2 \\times 2$. Tukar posisi diagonal utama, ubah tanda anti-diagonal, lalu bagi dengan determinan.",
    example: "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^{-1} = -\\tfrac{1}{2} \\begin{pmatrix} 4 & -2 \\\\ -3 & 1 \\end{pmatrix}$."
  },
  {
    name: "Invers Matriks melalui Adjoin",
    tag: ["Matriks"],
    formula: "$$A^{-1} = \\frac{1}{\\det A} \\operatorname{adj}(A)$$",
    variables: [
      { symbol: "$A$", meaning: "matriks persegi dengan $\\det A \\neq 0$" },
      { symbol: "$\\operatorname{adj}(A)$", meaning: "matriks adjoin (transpose matriks kofaktor)" }
    ],
    description: "Menghitung invers matriks persegi berukuran apa pun melalui matriks adjoin, yaitu transpose dari matriks kofaktor.",
    example: "Untuk $A$ berukuran $3 \\times 3$ dengan $\\det A = 2$: $A^{-1} = \\tfrac{1}{2} \\operatorname{adj}(A)$."
  },
  {
    name: "Perkalian Matriks",
    tag: ["Matriks"],
    formula: "$$(AB)_{ij} = \\sum_{k=1}^{p} a_{ik} b_{kj}$$",
    variables: [
      { symbol: "$A$", meaning: "matriks $m \\times p$" },
      { symbol: "$B$", meaning: "matriks $p \\times n$" },
      { symbol: "$(AB)_{ij}$", meaning: "elemen baris $i$, kolom $j$ dari hasil kali" }
    ],
    description: "Elemen hasil kali matriks adalah jumlah hasil kali elemen baris $i$ matriks $A$ dengan elemen kolom $j$ matriks $B$.",
    example: "$\\begin{pmatrix} 1 & 2 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} = 11$."
  },
  {
    name: "Transpose Matriks",
    tag: ["Matriks"],
    formula: "$$(A^T)_{ij} = a_{ji}$$",
    variables: [
      { symbol: "$A^T$", meaning: "transpose matriks $A$" },
      { symbol: "$a_{ji}$", meaning: "elemen baris $j$, kolom $i$ dari $A$" }
    ],
    description: "Transpose matriks diperoleh dengan menukar baris dan kolom. Matriks $m \\times n$ berubah menjadi $n \\times m$.",
    example: "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^T = \\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$."
  },
  {
    name: "Trace Matriks",
    tag: ["Matriks"],
    formula: "$$\\operatorname{tr}(A) = \\sum_{i=1}^{n} a_{ii}$$",
    variables: [
      { symbol: "$\\operatorname{tr}(A)$", meaning: "trace matriks $A$" },
      { symbol: "$a_{ii}$", meaning: "elemen diagonal utama ke-$i$" }
    ],
    description: "Trace matriks adalah jumlah elemen diagonal utamanya. Trace sama dengan jumlah semua nilai eigen matriks.",
    example: "$\\operatorname{tr}\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = 1 + 4 = 5$."
  },
  {
    name: "Teorema Cayley-Hamilton",
    tag: ["Matriks"],
    formula: "$$p_A(A) = 0, \\quad p_A(\\lambda) = \\det(\\lambda I - A)$$",
    variables: [
      { symbol: "$A$", meaning: "matriks persegi" },
      { symbol: "$p_A$", meaning: "polinomial karakteristik $A$" },
      { symbol: "$I$", meaning: "matriks identitas" }
    ],
    description: "Setiap matriks persegi memenuhi polinomial karakteristiknya sendiri. Menyatakan bahwa $A$ dapat dinyatakan sebagai kombinasi linear pangkat-pangkat rendah dirinya.",
    example: "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $p_A(\\lambda) = \\lambda^2 - 5\\lambda - 2$, sehingga $A^2 - 5A - 2I = 0$."
  },
  {
    name: "Rank Matriks",
    tag: ["Matriks"],
    formula: "$$\\operatorname{rank}(A) = \\dim(\\operatorname{Col}(A)) = \\dim(\\operatorname{Row}(A))$$",
    variables: [
      { symbol: "$\\operatorname{rank}(A)$", meaning: "rank matriks $A$" },
      { symbol: "$\\operatorname{Col}(A)$", meaning: "ruang kolom $A$" },
      { symbol: "$\\operatorname{Row}(A)$", meaning: "ruang baris $A$" }
    ],
    description: "Rank matriks adalah dimensi ruang kolom (sama dengan dimensi ruang baris). Menyatakan banyaknya baris atau kolom yang bebas linear.",
    example: "Matriks $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ memiliki rank $1$ karena baris keduanya kelipatan baris pertama."
  },
  {
    name: "Sifat-Sifat Determinan",
    tag: ["Matriks"],
    formula: "$$\\det(AB) = \\det(A)\\det(B), \\quad \\det(A^T) = \\det(A), \\quad \\det(A^{-1}) = \\frac{1}{\\det A}$$",
    variables: [
      { symbol: "$A, B$", meaning: "matriks persegi berukuran sama" }
    ],
    description: "Sifat-sifat penting determinan: multiplikatif terhadap perkalian matriks, invarian terhadap transpose, dan kebalikan terhadap invers.",
    example: "Jika $\\det A = 2$ dan $\\det B = 3$, maka $\\det(AB) = 6$."
  },
  {
    name: "Panjang Vektor",
    tag: ["Vektor"],
    formula: "$$|\\mathbf{v}| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}$$",
    variables: [
      { symbol: "$\\mathbf{v}$", meaning: "vektor di ruang berdimensi $n$" },
      { symbol: "$v_i$", meaning: "komponen ke-$i$ vektor" }
    ],
    description: "Panjang (norm) vektor adalah jarak dari titik asal ke titik ujungnya. Memperumum Teorema Pythagoras ke dimensi sembarang.",
    example: "Vektor $(3, 4)$ memiliki panjang $\\sqrt{9 + 16} = 5$."
  },
  {
    name: "Hasil Kali Titik (Dot Product)",
    tag: ["Vektor"],
    formula: "$$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + \\cdots + a_n b_n$$",
    variables: [
      { symbol: "$\\mathbf{a}, \\mathbf{b}$", meaning: "dua vektor" },
      { symbol: "$\\theta$", meaning: "sudut antara kedua vektor" },
      { symbol: "$a_i, b_i$", meaning: "komponen ke-$i$ masing-masing vektor" }
    ],
    description: "Hasil kali titik dua vektor menghasilkan skalar. Bernilai nol jika kedua vektor tegak lurus, positif jika sudutnya lancip, negatif jika sudutnya tumpul.",
    example: "$(1, 2) \\cdot (3, 4) = 3 + 8 = 11$."
  },
  {
    name: "Hasil Kali Silang (Cross Product)",
    tag: ["Vektor"],
    formula: "$$|\\mathbf{a} \\times \\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta$$",
    variables: [
      { symbol: "$\\mathbf{a}, \\mathbf{b}$", meaning: "dua vektor di ruang $\\mathbb{R}^3$" },
      { symbol: "$\\theta$", meaning: "sudut antara kedua vektor" }
    ],
    description: "Panjang hasil kali silang dua vektor sama dengan luas jajar genjang yang dibentuk keduanya. Arahnya tegak lurus terhadap kedua vektor.",
    example: "$(1,0,0) \\times (0,1,0) = (0,0,1)$ dengan panjang $1$."
  },
  {
    name: "Proyeksi Vektor",
    tag: ["Vektor"],
    formula: "$$\\operatorname{proj}_{\\mathbf{b}} \\mathbf{a} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{b} \\cdot \\mathbf{b}} \\mathbf{b}$$",
    variables: [
      { symbol: "$\\mathbf{a}$", meaning: "vektor yang diproyeksikan" },
      { symbol: "$\\mathbf{b}$", meaning: "vektor arah proyeksi, $\\mathbf{b} \\neq \\mathbf{0}$" }
    ],
    description: "Proyeksi ortogonal vektor $\\mathbf{a}$ pada vektor $\\mathbf{b}$, yaitu komponen $\\mathbf{a}$ yang searah dengan $\\mathbf{b}$.",
    example: "Proyeksi $(3, 4)$ pada sumbu-$x$ $(1, 0)$ adalah $(3, 0)$."
  },
  {
    name: "Sudut Antara Dua Vektor",
    tag: ["Vektor"],
    formula: "$$\\cos\\theta = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut antara kedua vektor" },
      { symbol: "$\\mathbf{a}, \\mathbf{b}$", meaning: "dua vektor tak nol" }
    ],
    description: "Menghitung sudut antara dua vektor melalui hasil kali titik dan panjang masing-masing vektor.",
    example: "$\\mathbf{a} = (1, 0)$, $\\mathbf{b} = (1, 1)$: $\\cos\\theta = \\frac{1}{\\sqrt{2}}$, sehingga $\\theta = 45^\\circ$."
  },
  {
    name: "Syarat Ortogonal Vektor",
    tag: ["Vektor"],
    formula: "$$\\mathbf{a} \\perp \\mathbf{b} \\iff \\mathbf{a} \\cdot \\mathbf{b} = 0$$",
    variables: [
      { symbol: "$\\mathbf{a}, \\mathbf{b}$", meaning: "dua vektor tak nol" }
    ],
    description: "Dua vektor saling tegak lurus (ortogonal) jika dan hanya jika hasil kali titiknya nol.",
    example: "$(1, 2) \\cdot (2, -1) = 2 - 2 = 0$, jadi kedua vektor ortogonal."
  },
  {
    name: "Vektor Satuan",
    tag: ["Vektor"],
    formula: "$$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{|\\mathbf{v}|}$$",
    variables: [
      { symbol: "$\\hat{\\mathbf{v}}$", meaning: "vektor satuan searah $\\mathbf{v}$" },
      { symbol: "$\\mathbf{v}$", meaning: "vektor tak nol" }
    ],
    description: "Vektor satuan adalah vektor dengan panjang satu yang searah dengan vektor asalnya.",
    example: "Vektor $(3, 4)$ memiliki panjang $5$, sehingga vektor satuannya $\\left(\\tfrac{3}{5}, \\tfrac{4}{5}\\right)$."
  },
  {
    name: "Jarak Titik ke Bidang (Vektor)",
    tag: ["Vektor"],
    formula: "$$d = \\frac{|\\mathbf{n} \\cdot (\\mathbf{p} - \\mathbf{p}_0)|}{|\\mathbf{n}|}$$",
    variables: [
      { symbol: "$d$", meaning: "jarak titik ke bidang" },
      { symbol: "$\\mathbf{n}$", meaning: "vektor normal bidang" },
      { symbol: "$\\mathbf{p}$", meaning: "titik yang diukur jaraknya" },
      { symbol: "$\\mathbf{p}_0$", meaning: "titik sebarang pada bidang" }
    ],
    description: "Menghitung jarak terpendek titik ke bidang menggunakan proyeksi vektor pada arah normal bidang.",
    example: "Bidang $z = 0$ (normal $(0,0,1)$), titik $(1, 2, 5)$: jarak $= 5$."
  },
  {
    name: "Rumus Euler (Bilangan Kompleks)",
    tag: ["Analisis"],
    formula: "$$e^{i\\theta} = \\cos \\theta + i \\sin \\theta$$",
    variables: [
      { symbol: "$e$", meaning: "bilangan Euler, $e \\approx 2{,}71828$" },
      { symbol: "$i$", meaning: "unit imajiner, $i^2 = -1$" },
      { symbol: "$\\theta$", meaning: "sudut dalam radian" }
    ],
    description: "Menghubungkan eksponensial kompleks dengan fungsi trigonometri. Untuk $\\theta = \\pi$, menghasilkan identitas Euler $e^{i\\pi} + 1 = 0$.",
    example: "$e^{i\\pi} = \\cos \\pi + i\\sin \\pi = -1$."
  },
  {
    name: "Ketidaksamaan AM-GM",
    tag: ["Aljabar"],
    formula: "$$\\frac{x_1 + x_2 + \\cdots + x_n}{n} \\ge \\sqrt[n]{x_1 x_2 \\cdots x_n}$$",
    variables: [
      { symbol: "$x_i$", meaning: "bilangan real non-negatif" },
      { symbol: "$n$", meaning: "banyak bilangan" }
    ],
    description: "Rata-rata aritmetika selalu lebih besar atau sama dengan rata-rata geometri untuk bilangan non-negatif. Kesamaan tercapai jika semua $x_i$ sama.",
    example: "$x_1 = 2$, $x_2 = 8$: $\\frac{2+8}{2} = 5 \\ge \\sqrt{16} = 4$."
  },
  {
    name: "Konversi Sudut Derajat ke Radian",
    tag: ["Trigonometri"],
    formula: "$$\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\cdot \\frac{\\pi}{180^\\circ}$$",
    variables: [
      { symbol: "$\\theta_{\\text{rad}}$", meaning: "sudut dalam radian" },
      { symbol: "$\\theta_{\\text{deg}}$", meaning: "sudut dalam derajat" }
    ],
    description: "Mengubah ukuran sudut dari derajat ke radian. Satu putaran penuh $360^\\circ = 2\\pi$ radian.",
    example: "$180^\\circ = \\pi$ radian; $90^\\circ = \\frac{\\pi}{2}$ radian."
  },
  {
    name: "Luas Sektor Lingkaran",
    tag: ["Trigonometri"],
    formula: "$$L = \\tfrac{1}{2} r^2 \\theta$$",
    variables: [
      { symbol: "$L$", meaning: "luas sektor lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" },
      { symbol: "$\\theta$", meaning: "sudut pusat dalam radian" }
    ],
    description: "Menghitung luas sektor (potongan pizza) lingkaran berdasarkan sudut pusat dalam radian.",
    example: "$r = 4$, $\\theta = \\tfrac{\\pi}{3}$: $L = \\tfrac{1}{2} \\cdot 16 \\cdot \\tfrac{\\pi}{3} = \\tfrac{8\\pi}{3}$."
  },
  {
    name: "Panjang Busur Lingkaran",
    tag: ["Trigonometri"],
    formula: "$$s = r\\theta$$",
    variables: [
      { symbol: "$s$", meaning: "panjang busur lingkaran" },
      { symbol: "$r$", meaning: "jari-jari lingkaran" },
      { symbol: "$\\theta$", meaning: "sudut pusat dalam radian" }
    ],
    description: "Menghitung panjang busur lingkaran jika jari-jari dan sudut pusat (dalam radian) diketahui.",
    example: "$r = 5$, $\\theta = \\tfrac{\\pi}{4}$: $s = \\tfrac{5\\pi}{4}$."
  },
  {
    name: "Nilai Trigonometri Sudut Istimewa",
    tag: ["Trigonometri"],
    formula: "$$\\sin 0^\\circ = 0,\\ \\sin 30^\\circ = \\tfrac{1}{2},\\ \\sin 45^\\circ = \\tfrac{\\sqrt{2}}{2},\\ \\sin 60^\\circ = \\tfrac{\\sqrt{3}}{2},\\ \\sin 90^\\circ = 1$$",
    variables: [
      { symbol: "$\\sin \\theta$", meaning: "nilai sinus sudut istimewa $\\theta$" }
    ],
    description: "Nilai sinus untuk sudut-sudut istimewa mengikuti pola $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$. Nilai kosinus adalah kebalikan urutannya.",
    example: "$\\cos 60^\\circ = \\tfrac{1}{2}$; $\\cos 45^\\circ = \\tfrac{\\sqrt{2}}{2}$."
  },
  {
    name: "Volume Setengah Bola",
    tag: ["Geometri"],
    formula: "$$V = \\tfrac{2}{3} \\pi r^3$$",
    variables: [
      { symbol: "$V$", meaning: "volume setengah bola" },
      { symbol: "$r$", meaning: "jari-jari bola" },
      { symbol: "$\\pi$", meaning: "konstanta pi, $\\pi \\approx 3{,}14159$" }
    ],
    description: "Volume setengah bola adalah separuh dari volume bola penuh, sehingga rumusnya $\\tfrac{1}{2} \\cdot \\tfrac{4}{3}\\pi r^3 = \\tfrac{2}{3}\\pi r^3$.",
    example: "$r = 3$: $V = \\tfrac{2}{3}\\pi \\cdot 27 = 18\\pi \\approx 56{,}55$."
  },
  {
    name: "Jumlah Sudut dalam Poligon",
    tag: ["Geometri"],
    formula: "$$S = (n - 2) \\cdot 180^\\circ$$",
    variables: [
      { symbol: "$S$", meaning: "jumlah sudut dalam poligon" },
      { symbol: "$n$", meaning: "banyak sisi poligon, $n \\ge 3$" }
    ],
    description: "Jumlah semua sudut dalam poligon dengan $n$ sisi. Setiap poligon dapat dipecah menjadi $n - 2$ segitiga, masing-masing berjumlah sudut $180^\\circ$.",
    example: "Segi lima ($n = 5$): $S = 3 \\cdot 180^\\circ = 540^\\circ$."
  },
  {
    name: "Besar Sudut Dalam Poligon Beraturan",
    tag: ["Geometri"],
    formula: "$$\\alpha = \\frac{(n - 2) \\cdot 180^\\circ}{n}$$",
    variables: [
      { symbol: "$\\alpha$", meaning: "besar setiap sudut dalam poligon beraturan" },
      { symbol: "$n$", meaning: "banyak sisi poligon" }
    ],
    description: "Menghitung besar tiap sudut dalam poligon beraturan, di mana semua sudutnya sama besar.",
    example: "Segi enam beraturan ($n = 6$): $\\alpha = \\frac{4 \\cdot 180^\\circ}{6} = 120^\\circ$."
  },
  {
    name: "Luas Poligon Beraturan",
    tag: ["Geometri"],
    formula: "$$L = \\tfrac{1}{2} n s \\cdot a$$",
    variables: [
      { symbol: "$L$", meaning: "luas poligon beraturan" },
      { symbol: "$n$", meaning: "banyak sisi" },
      { symbol: "$s$", meaning: "panjang setiap sisi" },
      { symbol: "$a$", meaning: "apotema (jarak pusat ke sisi)" }
    ],
    description: "Menghitung luas poligon beraturan dari keliling ($n \\cdot s$) dikalikan apotema dibagi dua.",
    example: "Segi enam beraturan $s = 2$, $a = \\sqrt{3}$: $L = \\tfrac{1}{2} \\cdot 12 \\cdot \\sqrt{3} = 6\\sqrt{3}$."
  },
  {
    name: "Rumus Bunga Tunggal",
    tag: ["Aritmetika Sosial"],
    formula: "$$B = M \\cdot i \\cdot t$$",
    variables: [
      { symbol: "$B$", meaning: "besar bunga" },
      { symbol: "$M$", meaning: "modal awal" },
      { symbol: "$i$", meaning: "suku bunga per periode (desimal)" },
      { symbol: "$t$", meaning: "jangka waktu (dalam periode yang sama)" }
    ],
    description: "Menghitung bunga tunggal, yaitu bunga yang selalu dihitung dari modal awal, bukan dari saldo terkini.",
    example: "Modal $1.000.000$, bunga $5\\%$ per tahun, $2$ tahun: $B = 1.000.000 \\cdot 0{,}05 \\cdot 2 = 100.000$."
  },
  {
    name: "Rumus Bunga Majemuk",
    tag: ["Aritmetika Sosial"],
    formula: "$$M_n = M_0 (1 + i)^n$$",
    variables: [
      { symbol: "$M_n$", meaning: "modal akhir setelah $n$ periode" },
      { symbol: "$M_0$", meaning: "modal awal" },
      { symbol: "$i$", meaning: "suku bunga per periode (desimal)" },
      { symbol: "$n$", meaning: "banyak periode" }
    ],
    description: "Menghitung modal akhir dengan bunga majemuk, di mana bunga setiap periode ikut menghasilkan bunga pada periode berikutnya.",
    example: "Modal $1.000.000$, bunga $5\\%$ per tahun, $2$ tahun: $M_2 = 1.000.000 \\cdot (1{,}05)^2 = 1.102.500$."
  },
  {
    name: "Rumus Anuitas",
    tag: ["Aritmetika Sosial"],
    formula: "$$A = M \\cdot \\frac{i(1 + i)^n}{(1 + i)^n - 1}$$",
    variables: [
      { symbol: "$A$", meaning: "anuitas (angsuran per periode)" },
      { symbol: "$M$", meaning: "pokok pinjaman" },
      { symbol: "$i$", meaning: "suku bunga per periode" },
      { symbol: "$n$", meaning: "banyak periode angsuran" }
    ],
    description: "Menghitung besar angsuran tetap per periode untuk melunasi pinjaman beserta bunganya dalam $n$ periode.",
    example: "Pinjaman $10.000.000$, bunga $1\\%$ per bulan, $12$ bulan: $A \\approx 888.488$ per bulan."
  },
  {
    name: "Rumus Diskon Berlapis",
    tag: ["Aritmetika Sosial"],
    formula: "$$H_{\\text{akhir}} = H_0 (1 - d_1)(1 - d_2) \\cdots (1 - d_k)$$",
    variables: [
      { symbol: "$H_{\\text{akhir}}$", meaning: "harga akhir setelah semua diskon" },
      { symbol: "$H_0$", meaning: "harga awal" },
      { symbol: "$d_i$", meaning: "diskon ke-$i$ dalam desimal" }
    ],
    description: "Menghitung harga setelah beberapa diskon berlapis. Setiap diskon dihitung dari harga setelah diskon sebelumnya, bukan dari harga awal.",
    example: "Harga $200.000$ dengan diskon $20\\%$ lalu $10\\%$: $200.000 \\cdot 0{,}8 \\cdot 0{,}9 = 144.000$."
  },
  {
    name: "Rumus Kecepatan, Jarak, Waktu",
    tag: ["Aritmetika"],
    formula: "$$v = \\frac{s}{t}, \\quad s = v \\cdot t, \\quad t = \\frac{s}{v}$$",
    variables: [
      { symbol: "$v$", meaning: "kecepatan rata-rata" },
      { symbol: "$s$", meaning: "jarak tempuh" },
      { symbol: "$t$", meaning: "waktu tempuh" }
    ],
    description: "Hubungan dasar antara kecepatan, jarak, dan waktu. Saling berguna untuk mencari salah satu besaran jika dua lainnya diketahui.",
    example: "Jarak $120$ km ditempuh dalam $2$ jam: $v = \\frac{120}{2} = 60$ km/jam."
  },
  {
    name: "Perbandingan Senilai",
    tag: ["Aritmetika"],
    formula: "$$\\frac{a_1}{b_1} = \\frac{a_2}{b_2}$$",
    variables: [
      { symbol: "$a_1, b_1$", meaning: "pasangan nilai pertama" },
      { symbol: "$a_2, b_2$", meaning: "pasangan nilai kedua" }
    ],
    description: "Dua besaran berbanding senilai jika saat satu besaran naik, besaran lain ikut naik dengan perbandingan tetap.",
    example: "$3$ buku $15.000$, maka $5$ buku $= \\frac{5}{3} \\cdot 15.000 = 25.000$."
  },
  {
    name: "Perbandingan Berbalik Nilai",
    tag: ["Aritmetika"],
    formula: "$$a_1 \\cdot b_1 = a_2 \\cdot b_2$$",
    variables: [
      { symbol: "$a_1, b_1$", meaning: "pasangan nilai pertama" },
      { symbol: "$a_2, b_2$", meaning: "pasangan nilai kedua" }
    ],
    description: "Dua besaran berbanding berbalik nilai jika saat satu besaran naik, besaran lain justru turun, dengan hasil kali tetap.",
    example: "$4$ pekerja selesai dalam $6$ hari, maka $3$ pekerja selesai dalam $\\frac{4 \\cdot 6}{3} = 8$ hari."
  },
  {
    name: "Skala Peta",
    tag: ["Aritmetika"],
    formula: "$$\\text{Skala} = \\frac{\\text{Jarak pada peta}}{\\text{Jarak sebenarnya}}$$",
    variables: [
      { symbol: "$\\text{Skala}$", meaning: "perbandingan jarak peta terhadap jarak sebenarnya" }
    ],
    description: "Menyatakan perbandingan antara jarak pada gambar/peta dengan jarak sebenarnya. Skala $1 : 100.000$ berarti $1$ cm pada peta sama dengan $100.000$ cm ($1$ km) sesungguhnya.",
    example: "Skala $1 : 200.000$, jarak peta $3$ cm: jarak sebenarnya $= 3 \\cdot 200.000 = 600.000$ cm $= 6$ km."
  },
  {
    name: "Rumus Volume Limas Terpancung",
    tag: ["Geometri"],
    formula: "$$V = \\tfrac{1}{3} t \\left(L_1 + L_2 + \\sqrt{L_1 L_2}\\right)$$",
    variables: [
      { symbol: "$V$", meaning: "volume limas terpancung" },
      { symbol: "$t$", meaning: "tinggi limas terpancung" },
      { symbol: "$L_1$", meaning: "luas bidang alas" },
      { symbol: "$L_2$", meaning: "luas bidang atas" }
    ],
    description: "Menghitung volume limas terpancung (frustum), yaitu limas yang bagian puncaknya dipotong sejajar dengan alas.",
    example: "Jika $L_1 = 4$, $L_2 = 1$, $t = 3$: $V = 1 \\cdot (4 + 1 + 2) = 7$."
  },
  {
    name: "Sifat Sudut pada Garis Sejajar",
    tag: ["Geometri"],
    formula: "$$\\angle a = \\angle c = \\angle e = \\angle g, \\quad \\angle b = \\angle d = \\angle f = \\angle h$$",
    variables: [
      { symbol: "$\\angle a, \\ldots, \\angle h$", meaning: "delapan sudut yang terbentuk saat dua garis sejajar dipotong transversal" }
    ],
    description: "Dua garis sejajar yang dipotong garis transversal membentuk pasangan sudut sehadap, berseberangan, dan dalam berseberangan yang sama besar.",
    example: "Jika $\\angle a = 70^\\circ$, maka $\\angle c = \\angle e = \\angle g = 70^\\circ$."
  },
  {
    name: "Sudut Pusat dan Sudut Keliling",
    tag: ["Geometri"],
    formula: "$$\\angle \\text{pusat} = 2 \\cdot \\angle \\text{keliling}$$",
    variables: [
      { symbol: "$\\angle \\text{pusat}$", meaning: "sudut pusat lingkaran" },
      { symbol: "$\\angle \\text{keliling}$", meaning: "sudut keliling yang menghadap busur sama" }
    ],
    description: "Sudut pusat yang menghadap suatu busur selalu dua kali sudut keliling yang menghadap busur yang sama.",
    example: "Jika $\\angle \\text{keliling} = 30^\\circ$, maka $\\angle \\text{pusat} = 60^\\circ$."
  },
  {
    name: "Panjang Garis Singgung Persekutuan Luar",
    tag: ["Geometri"],
    formula: "$$d = \\sqrt{p^2 - (R - r)^2}$$",
    variables: [
      { symbol: "$d$", meaning: "panjang garis singgung persekutuan luar" },
      { symbol: "$p$", meaning: "jarak antara dua pusat lingkaran" },
      { symbol: "$R, r$", meaning: "jari-jari kedua lingkaran, $R > r$" }
    ],
    description: "Menghitung panjang garis singgung persekutuan luar dua lingkaran dengan Teorema Pythagoras.",
    example: "$p = 13$, $R = 5$, $r = 1$: $d = \\sqrt{169 - 16} = \\sqrt{153}$."
  },
  {
    name: "Panjang Garis Singgung Persekutuan Dalam",
    tag: ["Geometri"],
    formula: "$$d = \\sqrt{p^2 - (R + r)^2}$$",
    variables: [
      { symbol: "$d$", meaning: "panjang garis singgung persekutuan dalam" },
      { symbol: "$p$", meaning: "jarak antara dua pusat lingkaran" },
      { symbol: "$R, r$", meaning: "jari-jari kedua lingkaran" }
    ],
    description: "Menghitung panjang garis singgung persekutuan dalam dua lingkaran. Syarat: $p > R + r$ agar kedua lingkaran tidak saling berpotongan.",
    example: "$p = 13$, $R = 5$, $r = 1$: $d = \\sqrt{169 - 36} = \\sqrt{133}$."
  },
  {
    name: "Titik Berat Segitiga",
    tag: ["Geometri Analitik"],
    formula: "$$G = \\left(\\frac{x_1 + x_2 + x_3}{3},\\ \\frac{y_1 + y_2 + y_3}{3}\\right)$$",
    variables: [
      { symbol: "$G$", meaning: "titik berat (centroid) segitiga" },
      { symbol: "$(x_i, y_i)$", meaning: "koordinat titik sudut segitiga" }
    ],
    description: "Titik berat segitiga adalah rata-rata koordinat ketiga titik sudutnya. Titik berat terletak di perpotongan ketiga garis berat.",
    example: "Segitiga dengan titik $(0,0)$, $(6,0)$, $(3,6)$: $G = (3, 2)$."
  },
  {
    name: "Volume Tetrahedron",
    tag: ["Geometri"],
    formula: "$$V = \\frac{1}{6} \\left| \\det \\begin{pmatrix} x_1 & y_1 & z_1 \\\\ x_2 & y_2 & z_2 \\\\ x_3 & y_3 & z_3 \\end{pmatrix} \\right|$$",
    variables: [
      { symbol: "$V$", meaning: "volume tetrahedron dengan satu titik di titik asal" },
      { symbol: "$(x_i, y_i, z_i)$", meaning: "koordinat tiga titik lain" }
    ],
    description: "Menghitung volume tetrahedron (limas segitiga) dari koordinat titik-titik sudutnya menggunakan determinan.",
    example: "Tetrahedron dengan titik asal, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$: $V = \\frac{1}{6}$."
  },
  {
    name: "Rumus Sudut Antara Dua Garis",
    tag: ["Geometri Analitik"],
    formula: "$$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut antara dua garis" },
      { symbol: "$m_1, m_2$", meaning: "gradien garis pertama dan kedua" }
    ],
    description: "Menghitung sudut lancip antara dua garis yang tidak saling tegak lurus. Nilai mutlak memastikan sudut yang dihasilkan selalu lancip.",
    example: "$m_1 = 1$, $m_2 = -1$: $\\tan\\theta = \\left|\\frac{2}{0}\\right| \\to \\theta = 90^\\circ$ (tegak lurus)."
  },
  {
    name: "Volume Benda Putar (Metode Cakram)",
    tag: ["Kalkulus"],
    formula: "$$V = \\pi \\int_a^b [f(x)]^2 \\, dx$$",
    variables: [
      { symbol: "$V$", meaning: "volume benda putar" },
      { symbol: "$f(x)$", meaning: "fungsi yang membentuk penampang" },
      { symbol: "$a, b$", meaning: "batas integrasi" }
    ],
    description: "Menghitung volume benda yang dibentuk dengan memutar kurva $y = f(x)$ mengelilingi sumbu-$x$. Setiap potongan melintang berbentuk cakram dengan jari-jari $f(x)$.",
    example: "$y = x$ diputar dari $x = 0$ ke $x = 1$: $V = \\pi \\int_0^1 x^2\\,dx = \\frac{\\pi}{3}$."
  },
  {
    name: "Panjang Kurva",
    tag: ["Kalkulus"],
    formula: "$$L = \\int_a^b \\sqrt{1 + [f'(x)]^2} \\, dx$$",
    variables: [
      { symbol: "$L$", meaning: "panjang busur kurva" },
      { symbol: "$f'(x)$", meaning: "turunan fungsi $f$" },
      { symbol: "$a, b$", meaning: "batas integrasi" }
    ],
    description: "Menghitung panjang busur kurva $y = f(x)$ dari $x = a$ sampai $x = b$ menggunakan integral.",
    example: "$y = x$ dari $0$ ke $1$: $L = \\int_0^1 \\sqrt{2}\\,dx = \\sqrt{2}$."
  },
  {
    name: "Luas Permukaan Benda Putar",
    tag: ["Kalkulus"],
    formula: "$$S = 2\\pi \\int_a^b f(x) \\sqrt{1 + [f'(x)]^2} \\, dx$$",
    variables: [
      { symbol: "$S$", meaning: "luas permukaan benda putar" },
      { symbol: "$f(x)$", meaning: "fungsi yang diputar" },
      { symbol: "$a, b$", meaning: "batas integrasi" }
    ],
    description: "Menghitung luas permukaan benda yang terbentuk dengan memutar kurva $y = f(x)$ mengelilingi sumbu-$x$.",
    example: "$y = r$ (garis horizontal) dari $0$ ke $h$ diputar: $S = 2\\pi r h$ (selimut tabung)."
  },
  {
    name: "Rata-Rata Nilai Fungsi",
    tag: ["Kalkulus"],
    formula: "$$\\bar{f} = \\frac{1}{b - a} \\int_a^b f(x)\\, dx$$",
    variables: [
      { symbol: "$\\bar{f}$", meaning: "rata-rata nilai fungsi pada interval" },
      { symbol: "$f(x)$", meaning: "fungsi kontinu pada $[a, b]$" },
      { symbol: "$a, b$", meaning: "batas interval" }
    ],
    description: "Menghitung rata-rata nilai fungsi kontinu pada suatu interval, yaitu integral fungsi dibagi panjang interval.",
    example: "$f(x) = x$ pada $[0, 2]$: $\\bar{f} = \\frac{1}{2} \\int_0^2 x\\,dx = 1$."
  },
  {
    name: "Turunan Fungsi Invers",
    tag: ["Kalkulus"],
    formula: "$$(f^{-1})'(y) = \\frac{1}{f'(x)}, \\quad y = f(x)$$",
    variables: [
      { symbol: "$f^{-1}$", meaning: "fungsi invers dari $f$" },
      { symbol: "$y$", meaning: "nilai $f(x)$" },
      { symbol: "$f'(x)$", meaning: "turunan $f$ di titik $x$, $f'(x) \\neq 0$" }
    ],
    description: "Turunan fungsi invers adalah kebalikan turunan fungsi asli di titik yang bersesuaian.",
    example: "$y = x^2$ untuk $x > 0$: $(f^{-1})'(y) = \\frac{1}{2\\sqrt{y}}$."
  },
  {
    name: "Aturan L'Hôpital",
    tag: ["Kalkulus"],
    formula: "$$\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f'(x)}{g'(x)}$$",
    variables: [
      { symbol: "$f, g$", meaning: "fungsi yang dapat diturunkan di sekitar $c$" },
      { symbol: "$c$", meaning: "titik limit, bisa hingga atau tak hingga" }
    ],
    description: "Menghitung limit bentuk tak tentu $0/0$ atau $\\infty/\\infty$ dengan menurunkan pembilang dan penyebut secara terpisah, selama limit hasilnya ada.",
    example: "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = \\lim_{x \\to 0} \\frac{\\cos x}{1} = 1$."
  },
  {
    name: "Rumus Vieta untuk Polinomial Umum",
    tag: ["Aljabar"],
    formula: "$$\\sum x_i = -\\frac{a_{n-1}}{a_n}, \\quad \\prod x_i = (-1)^n \\frac{a_0}{a_n}$$",
    variables: [
      { symbol: "$x_i$", meaning: "akar-akar polinomial $a_n x^n + \\cdots + a_0 = 0$" },
      { symbol: "$a_n, a_{n-1}, a_0$", meaning: "koefisien tertinggi, kedua tertinggi, dan konstanta" }
    ],
    description: "Generalisasi Vieta untuk polinomial berderajat $n$: jumlah semua akar dan hasil kali semua akar terkait dengan koefisien.",
    example: "$x^3 - 6x^2 + 11x - 6 = 0$: jumlah akar $= 6$, hasil kali $= 6$."
  },
  {
    name: "Barisan Fibonacci",
    tag: ["Barisan dan Deret"],
    formula: "$$F_n = F_{n-1} + F_{n-2}, \\quad F_1 = F_2 = 1$$",
    variables: [
      { symbol: "$F_n$", meaning: "suku ke-$n$ barisan Fibonacci" },
      { symbol: "$n$", meaning: "nomor suku, $n \\ge 3$" }
    ],
    description: "Barisan yang setiap sukunya adalah jumlah dua suku sebelumnya. Sering muncul pada pola alami seperti susunan biji bunga matahari dan cangkang keong.",
    example: "$1, 1, 2, 3, 5, 8, 13, 21, 34, \\ldots$"
  },
  {
    name: "Jumlah Deret Fibonacci",
    tag: ["Barisan dan Deret"],
    formula: "$$\\sum_{i=1}^{n} F_i = F_{n+2} - 1$$",
    variables: [
      { symbol: "$F_i$", meaning: "suku ke-$i$ barisan Fibonacci" },
      { symbol: "$n$", meaning: "banyak suku yang dijumlahkan" }
    ],
    description: "Jumlah $n$ suku pertama barisan Fibonacci sama dengan suku ke-$(n+2)$ dikurangi satu.",
    example: "$1 + 1 + 2 + 3 + 5 = 12 = 13 - 1$, dengan $F_7 = 13$."
  },
  {
    name: "Rasio Emas",
    tag: ["Barisan dan Deret"],
    formula: "$$\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1{,}618$$",
    variables: [
      { symbol: "$\\varphi$", meaning: "rasio emas (golden ratio)" }
    ],
    description: "Limit rasio dua suku Fibonacci berurutan saat $n \\to \\infty$. Muncul pada banyak pola estetika, arsitektur, dan alam.",
    example: "$F_{10} / F_9 = 55/34 \\approx 1{,}6176 \\approx \\varphi$."
  },
  {
    name: "Rumus Binet",
    tag: ["Barisan dan Deret"],
    formula: "$$F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}, \\quad \\psi = \\frac{1 - \\sqrt{5}}{2}$$",
    variables: [
      { symbol: "$F_n$", meaning: "suku ke-$n$ barisan Fibonacci" },
      { symbol: "$\\varphi$", meaning: "rasio emas, $\\varphi = \\frac{1 + \\sqrt{5}}{2}$" },
      { symbol: "$\\psi$", meaning: "konjugat, $\\psi = \\frac{1 - \\sqrt{5}}{2}$" }
    ],
    description: "Rumus tertutup untuk suku ke-$n$ barisan Fibonacci tanpa harus menghitung suku sebelumnya.",
    example: "$F_{10} = \\frac{\\varphi^{10} - \\psi^{10}}{\\sqrt{5}} = 55$."
  },
  {
    name: "Rumus Logaritma Natural sebagai Limit",
    tag: ["Kalkulus"],
    formula: "$$e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n$$",
    variables: [
      { symbol: "$e$", meaning: "bilangan Euler, $e \\approx 2{,}71828$" },
      { symbol: "$n$", meaning: "bilangan asli yang menuju tak hingga" }
    ],
    description: "Bilangan $e$ dapat didefinisikan sebagai limit dari $(1 + 1/n)^n$ saat $n$ menuju tak hingga. Definisi ini muncul dari perhitungan bunga majemuk berkelanjutan.",
    example: "$n = 1.000.000$: $(1 + 10^{-6})^{10^6} \\approx 2{,}71828$."
  },
  {
    name: "Rumus Selisih Cosinus Sudut",
    tag: ["Trigonometri"],
    formula: "$$\\cos(A - B) = \\cos A \\cos B + \\sin A \\sin B$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Rumus kosinus selisih dua sudut. Menjadi dasar penurunan rumus jumlah dan selisih sudut lainnya.",
    example: "$\\cos(60^\\circ - 30^\\circ) = \\cos 60^\\circ \\cos 30^\\circ + \\sin 60^\\circ \\sin 30^\\circ = \\tfrac{\\sqrt{3}}{4} + \\tfrac{\\sqrt{3}}{4} = \\tfrac{\\sqrt{3}}{2}$."
  },
  {
    name: "Rumus Jumlah Sinus Sudut",
    tag: ["Trigonometri"],
    formula: "$$\\sin(A + B) = \\sin A \\cos B + \\cos A \\sin B$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut sembarang" }
    ],
    description: "Rumus sinus jumlah dua sudut. Untuk selisih, ganti tanda $+$ menjadi $-$.",
    example: "$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\tfrac{\\sqrt{6} + \\sqrt{2}}{4}$."
  },
  {
    name: "Rumus Jumlah Tangen Sudut",
    tag: ["Trigonometri"],
    formula: "$$\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}$$",
    variables: [
      { symbol: "$A, B$", meaning: "sudut dengan $\\tan A \\tan B \\neq 1$" }
    ],
    description: "Rumus tangen jumlah dua sudut. Untuk selisih, ganti tanda $+$ menjadi $-$ pada pembilang dan $-$ menjadi $+$ pada penyebut.",
    example: "$\\tan 75^\\circ = \\frac{\\tan 45^\\circ + \\tan 30^\\circ}{1 - \\tan 45^\\circ \\tan 30^\\circ} = 2 + \\sqrt{3}$."
  },
  {
    name: "Rumus Setengah Sudut Sinus",
    tag: ["Trigonometri"],
    formula: "$$\\sin\\!\\left(\\frac{\\theta}{2}\\right) = \\pm \\sqrt{\\frac{1 - \\cos \\theta}{2}}$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" },
      { symbol: "$\\pm$", meaning: "tanda ditentukan oleh kuadran $\\theta/2$" }
    ],
    description: "Menyatakan sinus setengah sudut dalam bentuk kosinus sudut penuh. Tanda $\\pm$ bergantung pada kuadran sudut setengahnya.",
    example: "$\\sin 15^\\circ = \\sqrt{\\frac{1 - \\cos 30^\\circ}{2}} = \\sqrt{\\frac{2 - \\sqrt{3}}{4}}$."
  },
  {
    name: "Rumus Setengah Sudut Kosinus",
    tag: ["Trigonometri"],
    formula: "$$\\cos\\!\\left(\\frac{\\theta}{2}\\right) = \\pm \\sqrt{\\frac{1 + \\cos \\theta}{2}}$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut sembarang" },
      { symbol: "$\\pm$", meaning: "tanda ditentukan oleh kuadran $\\theta/2$" }
    ],
    description: "Menyatakan kosinus setengah sudut dalam bentuk kosinus sudut penuh.",
    example: "$\\cos 15^\\circ = \\sqrt{\\frac{1 + \\cos 30^\\circ}{2}} = \\sqrt{\\frac{2 + \\sqrt{3}}{4}}$."
  },
  {
    name: "Identitas Secan, Cosecan, Cotangen",
    tag: ["Trigonometri"],
    formula: "$$\\sec\\theta = \\frac{1}{\\cos \\theta}, \\quad \\csc\\theta = \\frac{1}{\\sin \\theta}, \\quad \\cot\\theta = \\frac{\\cos \\theta}{\\sin \\theta}$$",
    variables: [
      { symbol: "$\\theta$", meaning: "sudut dengan penyebut tidak nol" }
    ],
    description: "Ketiga fungsi trigonometri turunan: sekon kebalikan kosinus, kosekan kebalikan sinus, dan kotangen kebalikan tangen.",
    example: "$\\sec 60^\\circ = 2$ karena $\\cos 60^\\circ = \\tfrac{1}{2}$."
  },
  {
    name: "Persamaan Linear Dua Variabel",
    tag: ["Aljabar"],
    formula: "$$ax + by = c, \\quad a, b \\text{ tidak keduanya nol}$$",
    variables: [
      { symbol: "$a, b$", meaning: "koefisien variabel, tidak keduanya nol" },
      { symbol: "$c$", meaning: "konstanta" },
      { symbol: "$x, y$", meaning: "variabel yang dicari" }
    ],
    description: "Bentuk umum persamaan linear dengan dua variabel. Solusinya berupa pasangan $(x, y)$ yang membentuk garis lurus jika digambarkan.",
    example: "$2x + 3y = 6$ memiliki solusi $(0, 2)$ dan $(3, 0)$ di antara tak hingga solusi lainnya."
  },
  {
    name: "Rumus Eliminasi SPLDV",
    tag: ["Aljabar"],
    formula: "$$x = \\frac{ce - bf}{ae - bd}, \\quad y = \\frac{af - cd}{ae - bd}$$",
    variables: [
      { symbol: "$a, b, c$", meaning: "koefisien dan konstanta persamaan pertama $ax + by = c$" },
      { symbol: "$d, e, f$", meaning: "koefisien dan konstanta persamaan kedua $dx + ey = f$" }
    ],
    description: "Solusi umum sistem persamaan linear dua variabel dengan metode eliminasi, selama determinan $ae - bd \\neq 0$.",
    example: "$x + y = 5$ dan $x - y = 1$: $x = \\frac{5 \\cdot (-1) - 1 \\cdot (-1)}{1 \\cdot (-1) - 1 \\cdot 1} = 3$, $y = 2$."
  }
];
