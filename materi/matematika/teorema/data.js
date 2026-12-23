var data = [
  // ─────────────────────────── GEOMETRI ───────────────────────────
  {
    name: "Teorema Pythagoras",
    tag: ["Geometri"],
    meta: "Pythagoras (~570–495 SM)",
    statement: "Kuadrat sisi miring segitiga siku-siku sama dengan jumlah kuadrat kedua sisi tegaknya.",
    formula: "$$c^2 = a^2 + b^2$$",
    description: "$c$ = sisi miring (hipotenusa); $a, b$ = sisi tegak lurus.",
    example: "$a = 3$, $b = 4$ → $c = \\sqrt{3^2 + 4^2} = 5$."
  },
  {
    name: "Teorema Thales",
    tag: ["Geometri"],
    meta: "Thales dari Miletus (~625–545 SM)",
    statement: "Sudut pada keliling lingkaran yang menghadap diameter selalu siku-siku.",
    formula: "$$\\angle ACB = 90^\\circ \\quad \\text{jika } AB \\text{ adalah diameter}$$",
    description: "$A, B$ = titik ujung diameter; $C$ = titik pada lingkaran.",
    example: "$AB = 10$, $C$ pada lingkaran → $\\angle ACB = 90^\\circ$."
  },
  {
    name: "Teorema Heron",
    tag: ["Geometri"],
    meta: "Heron dari Alexandria (~10–75 M)",
    statement: "Luas segitiga dapat dihitung dari ketiga sisinya melalui semiperimeter.",
    formula: "$$L = \\sqrt{s(s-a)(s-b)(s-c)}$$",
    description: "$a, b, c$ = panjang sisi; $s = \\frac{a+b+c}{2}$ = semiperimeter.",
    example: "$a = 3$, $b = 4$, $c = 5$ → $s = 6$, $L = \\sqrt{6 \\cdot 3 \\cdot 2 \\cdot 1} = 6$."
  },
  {
    name: "Teorema Ptolemy",
    tag: ["Geometri"],
    meta: "Claudius Ptolemy (~85–165 M)",
    statement: "Pada segiempat tali busur, hasil kali diagonal sama dengan jumlah hasil kali sisi-sisi berhadapan.",
    formula: "$$AC \\cdot BD = AB \\cdot CD + BC \\cdot AD$$",
    description: "$ABCD$ = segiempat tali busur; $AC, BD$ = diagonal.",
    example: "Persegi panjang sisi $p, l$: $d^2 = p^2 + l^2$ (sesuai Pythagoras)."
  },
  {
    name: "Teorema Sudut Keliling",
    tag: ["Geometri"],
    meta: "Geometri klasik Yunani",
    statement: "Sudut keliling yang menghadap busur sama besarnya setengah sudut pusat yang menghadap busur yang sama.",
    formula: "$$\\angle ACB = \\tfrac{1}{2}\\,\\angle AOB$$",
    description: "$A, B$ = ujung busur; $C$ = titik pada lingkaran; $O$ = pusat.",
    example: "Jika $\\angle AOB = 100^\\circ$, maka $\\angle ACB = 50^\\circ$."
  },
  {
    name: "Teorema Garis Bagi Sudut",
    tag: ["Geometri"],
    meta: "Euclid (~300 SM)",
    statement: "Garis bagi sudut dalam segitiga membagi sisi di seberangnya sebanding dengan sisi-sisi yang berdekatan.",
    formula: "$$\\frac{BD}{DC} = \\frac{AB}{AC}$$",
    description: "$AD$ = garis bagi sudut $A$; $D$ = titik potong pada $BC$.",
    example: "$AB = 6$, $AC = 4$, $BC = 5$ → $BD/DC = 3/2$ → $BD = 3$, $DC = 2$."
  },
  {
    name: "Teorema Ceva",
    tag: ["Geometri"],
    meta: "Giovanni Ceva (1647)",
    statement: "Tiga cevian dalam segitiga berpotongan di satu titik jika dan hanya jika hasil kali rasio-rasio sisinya sama dengan 1.",
    formula: "$$\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1$$",
    description: "$D$ pada $BC$, $E$ pada $CA$, $F$ pada $AB$; cevian $AD, BE, CF$.",
    example: "Ketiga median: $BD/DC = CE/EA = AF/FB = 1$ → hasil kali $= 1$ (berpotongan di centroid)."
  },
  {
    name: "Teorema Stewart",
    tag: ["Geometri"],
    meta: "Matthew Stewart (1746)",
    statement: "Panjang cevian dalam segitiga dapat dihitung dari panjang sisi-sisi segitiga dan segmen yang dibentuknya.",
    formula: "$$b^2 m + c^2 n = a(d^2 + mn)$$",
    description: "$a = BC$; cevian $AD$ dengan $BD = m$, $DC = n$; $d = AD$; $b = CA$, $c = AB$.",
    example: "Segitiga $a = 6$, $b = c = 5$, median $d$: $m = n = 3$ → $25 \\cdot 3 + 25 \\cdot 3 = 6(d^2 + 9)$ → $d = 4$."
  },
  {
    name: "Teorema Apollonius",
    tag: ["Geometri"],
    meta: "Apollonius dari Perga (~240 SM)",
    statement: "Jumlah kuadrat dua sisi segitiga sama dengan dua kali kuadrat median ditambah setengah kuadrat sisi ketiga.",
    formula: "$$b^2 + c^2 = 2m_a^2 + \\frac{a^2}{2}$$",
    description: "$a = BC$; $m_a$ = median dari $A$ ke $BC$; $b = CA$, $c = AB$.",
    example: "$a = 6$, $b = c = 5$ → $m_a = 4$; cek: $25 + 25 = 2(16) + 18 = 50$."
  },
  {
    name: "Teorema Euler untuk Polihedron",
    tag: ["Geometri"],
    meta: "Leonhard Euler (1758)",
    statement: "Pada setiap polihedron konveks, jumlah titik sudut dikurangi jumlah rusuk ditambah jumlah sisi sama dengan 2.",
    formula: "$$V - E + F = 2$$",
    description: "$V$ = banyak titik sudut; $E$ = banyak rusuk; $F$ = banyak sisi.",
    example: "Kubus: $V = 8$, $E = 12$, $F = 6$ → $8 - 12 + 6 = 2$."
  },
  {
    name: "Teorema Jumlah Sudut Segitiga",
    tag: ["Geometri"],
    meta: "Euclid (~300 SM)",
    statement: "Jumlah besar sudut dalam segitiga pada bidang datar selalu 180 derajat.",
    formula: "$$\\angle A + \\angle B + \\angle C = 180^\\circ$$",
    description: "$A, B, C$ = titik sudut segitiga.",
    example: "$\\angle A = 60^\\circ$, $\\angle B = 70^\\circ$ → $\\angle C = 50^\\circ$."
  },

  // ─────────────────────────── TEORI BILANGAN ───────────────────────────
  {
    name: "Teorema Kecil Fermat",
    tag: ["Teori Bilangan"],
    meta: "Pierre de Fermat (1640)",
    statement: "Jika $p$ prima dan $a$ bilangan bulat yang tidak habis dibagi $p$, maka $a^{p-1}$ kongruen dengan 1 modulo $p$.",
    formula: "$$a^{p-1} \\equiv 1 \\pmod{p}$$",
    description: "$p$ = bilangan prima; $a \\in \\mathbb{Z}$ dengan $p \\nmid a$.",
    example: "$a = 2$, $p = 7$ → $2^6 = 64 \\equiv 1 \\pmod 7$."
  },
  {
    name: "Teorema Euler",
    tag: ["Teori Bilangan"],
    meta: "Leonhard Euler (1736)",
    statement: "Jika $a$ dan $n$ saling prima, maka $a$ pangkat fungsi totient Euler dari $n$ kongruen dengan 1 modulo $n$.",
    formula: "$$a^{\\varphi(n)} \\equiv 1 \\pmod{n}$$",
    description: "$\\varphi$ = fungsi totient Euler; $\\gcd(a, n) = 1$.",
    example: "$a = 3$, $n = 10$ → $\\varphi(10) = 4$, $3^4 = 81 \\equiv 1 \\pmod{10}$."
  },
  {
    name: "Teorema Sisa Tiongkok",
    tag: ["Teori Bilangan"],
    meta: "Sunzi (~3 M)",
    statement: "Sistem kongruensi dengan modulus yang saling prima selalu memiliki solusi unik modulo hasil kali seluruh modulus.",
    formula: "$$x \\equiv a_i \\pmod{m_i}, \\quad i = 1, \\dots, k$$",
    description: "$m_i$ saling prima; solusi unik modulo $M = \\prod_{i=1}^{k} m_i$.",
    example: "$x \\equiv 2 \\pmod 3$ dan $x \\equiv 3 \\pmod 5$ → $x \\equiv 8 \\pmod{15}$."
  },
  {
    name: "Teorema Dasar Aritmetika",
    tag: ["Teori Bilangan"],
    meta: "Euclid (~300 SM)",
    statement: "Setiap bilangan bulat lebih dari 1 dapat ditulis sebagai hasil kali bilangan prima secara unik, hingga urutan faktornya.",
    formula: "$$n = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$$",
    description: "$p_i$ = bilangan prima berbeda; $e_i \\geq 1$; representasi unik.",
    example: "$60 = 2^2 \\cdot 3 \\cdot 5$; tidak ada faktorisasi prima lain."
  },
  {
    name: "Identitas Bézout",
    tag: ["Teori Bilangan"],
    meta: "Étienne Bézout (1779)",
    statement: "Untuk setiap bilangan bulat $a, b$ yang tidak keduanya nol, terdapat bilangan bulat $x, y$ sehingga $ax + by$ sama dengan faktor persekutuan terbesar $a$ dan $b$.",
    formula: "$$ax + by = \\gcd(a, b)$$",
    description: "$x, y$ = koefisien Bézout; $\\gcd$ = faktor persekutuan terbesar.",
    example: "$\\gcd(12, 18) = 6 = 12(-1) + 18(1)$."
  },
  {
    name: "Teorema Euclid tentang Bilangan Prima",
    tag: ["Teori Bilangan"],
    meta: "Euclid (~300 SM)",
    statement: "Terdapat tak hingga banyak bilangan prima.",
    formula: "$$N = p_1 p_2 \\cdots p_n + 1$$",
    description: "Andaikan $p_1, \\dots, p_n$ semua prima, maka $N$ tidak habis dibagi prima mana pun yang terdaftar, sehingga ada prima baru.",
    example: "$2 \\cdot 3 \\cdot 5 \\cdot 7 + 1 = 211$ (prima), kontradiksi asumsi."
  },
  {
    name: "Teorema Wilson",
    tag: ["Teori Bilangan"],
    meta: "John Wilson (1770)",
    statement: "Bilangan $p > 1$ prima jika dan hanya jika $(p-1)!$ kongruen dengan $-1$ modulo $p$.",
    formula: "$$(p-1)! \\equiv -1 \\pmod{p}$$",
    description: "$p$ = bilangan prima.",
    example: "$p = 5$ → $4! = 24 \\equiv -1 \\equiv 4 \\pmod 5$."
  },

  // ─────────────────────────── ALJABAR ───────────────────────────
  {
    name: "Teorema Binomial",
    tag: ["Aljabar"],
    meta: "Isaac Newton (1665)",
    statement: "Pangkat dari penjumlahan dua suku dapat dijabarkan sebagai jumlah suku-suku berbentuk koefisien binomial.",
    formula: "$$(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^k$$",
    description: "$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ = koefisien binomial.",
    example: "$(x+y)^3 = x^3 + 3x^2 y + 3xy^2 + y^3$."
  },
  {
    name: "Teorema Dasar Aljabar",
    tag: ["Aljabar"],
    meta: "Carl Friedrich Gauss (1799)",
    statement: "Setiap polinomial berderajat $n \\geq 1$ dengan koefisien kompleks memiliki setidaknya satu akar kompleks.",
    formula: "$$P(z) = a_n z^n + \\cdots + a_1 z + a_0 = 0$$",
    description: "$a_n \\neq 0$; $P$ memiliki tepat $n$ akar kompleks dihitung dengan multiplisitas.",
    example: "$z^2 + 1 = 0$ → akar $z = i$ dan $z = -i$."
  },
  {
    name: "Rumus Vieta",
    tag: ["Aljabar"],
    meta: "François Viète (1591)",
    statement: "Koefisien polinomial berhubungan langsung dengan jumlah dan hasil kali akar-akarnya.",
    formula: "$$x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}$$",
    description: "Untuk $ax^2 + bx + c = 0$; $x_1, x_2$ = akar-akar.",
    example: "$x^2 - 5x + 6 = 0$ → $x_1 + x_2 = 5$, $x_1 x_2 = 6$ → akar $2$ dan $3$."
  },
  {
    name: "Teorema Cayley–Hamilton",
    tag: ["Aljabar Linear"],
    meta: "Arthur Cayley & William Hamilton (1858)",
    statement: "Setiap matriks persegi memenuhi polinomial karakteristiknya sendiri.",
    formula: "$$p(\\lambda) = \\det(\\lambda I - A), \\quad p(A) = 0$$",
    description: "$A$ = matriks persegi; $p$ = polinomial karakteristik; $I$ = matriks identitas.",
    example: "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ → $p(\\lambda) = \\lambda^2 - 5\\lambda - 2$; $A^2 - 5A - 2I = 0$."
  },

  // ─────────────────────────── KALKULUS ───────────────────────────
  {
    name: "Teorema Dasar Kalkulus",
    tag: ["Kalkulus"],
    meta: "Isaac Newton & Gottfried Leibniz (abad ke-17)",
    statement: "Turunan dan integral adalah operasi kebalikan: turunan dari integral fungsi terhadap batas atasnya adalah fungsi itu sendiri.",
    formula: "$$\\frac{d}{dx} \\int_a^x f(t)\\,dt = f(x)$$",
    description: "$f$ kontinu pada $[a, b]$; $x \\in [a, b]$.",
    example: "$f(t) = 2t$ → $\\frac{d}{dx} \\int_0^x 2t\\,dt = \\frac{d}{dx}[x^2] = 2x$."
  },
  {
    name: "Teorema Rolle",
    tag: ["Kalkulus"],
    meta: "Michel Rolle (1691)",
    statement: "Jika fungsi kontinu pada $[a,b]$, terdiferensial pada $(a,b)$, dan bernilai sama di kedua ujung, maka ada titik di dalam dengan turunan nol.",
    formula: "$$f(a) = f(b) \\Rightarrow \\exists c \\in (a,b):\\ f'(c) = 0$$",
    description: "$f$ kontinu pada $[a,b]$; terdiferensial pada $(a,b)$.",
    example: "$f(x) = x^2 - 4x + 3$ pada $[0, 4]$ → $f(0) = f(4) = 3$, $f'(x) = 2x - 4 = 0$ → $c = 2$."
  },
  {
    name: "Teorema Nilai Rata-rata Lagrange",
    tag: ["Kalkulus"],
    meta: "Joseph-Louis Lagrange (1797)",
    statement: "Terdapat titik di mana kemiringan garis singgung sama dengan kemiringan garis potong dua titik ujung.",
    formula: "$$f'(c) = \\frac{f(b) - f(a)}{b - a}$$",
    description: "$f$ kontinu pada $[a,b]$; terdiferensial pada $(a,b)$; $c \\in (a,b)$.",
    example: "$f(x) = x^2$ pada $[0, 2]$ → $2c = \\frac{4 - 0}{2} = 2$ → $c = 1$."
  },
  {
    name: "Deret Taylor",
    tag: ["Kalkulus"],
    meta: "Brook Taylor (1715)",
    statement: "Fungsi yang terdiferensial tak hingga kali dapat dinyatakan sebagai deret pangkat di sekitar suatu titik.",
    formula: "$$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x-a)^n$$",
    description: "$a$ = titik pusat ekspansi; $f^{(n)}$ = turunan ke-$n$ dari $f$.",
    example: "$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$ di $a = 0$."
  },
  {
    name: "Aturan L'Hôpital",
    tag: ["Kalkulus"],
    meta: "Guillaume de L'Hôpital (1696)",
    statement: "Limit bentuk tak tentu nol per nol atau tak hingga per tak hingga dapat dihitung dengan limit rasio turunannya.",
    formula: "$$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$$",
    description: "Berlaku bila limit ruas kanan ada dan syarat bentuk tak tentu terpenuhi.",
    example: "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = \\lim_{x \\to 0} \\frac{\\cos x}{1} = 1$."
  },
  {
    name: "Teorema Green",
    tag: ["Kalkulus"],
    meta: "George Green (1828)",
    statement: "Integral garis sepanjang kurva tertutup sama dengan integral lipat dua dari curl medan di daerah yang dibatasi.",
    formula: "$$\\oint_C (P\\,dx + Q\\,dy) = \\iint_D \\left( \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\right) dA$$",
    description: "$C$ = kurva tertutup berorientasi positif; $D$ = daerah yang dibatasi.",
    example: "$P = -y$, $Q = x$ → $\\oint_C (x\\,dy - y\\,dx) = 2 \\cdot \\text{Luas}(D)$."
  },
  {
    name: "Teorema Stokes",
    tag: ["Kalkulus"],
    meta: "George Gabriel Stokes (1854)",
    statement: "Integral garis medan vektor sepanjang kurva tertutup sama dengan integral permukaan curl medan pada permukaan yang dibatasi.",
    formula: "$$\\oint_{\\partial S} \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}$$",
    description: "$S$ = permukaan berbatas $\\partial S$; $\\mathbf{F}$ = medan vektor.",
    example: "$\\mathbf{F} = (-y, x, 0)$ pada cakram satuan → sirkulasi $= 2\\pi$."
  },
  {
    name: "Teorema Divergensi Gauss",
    tag: ["Kalkulus"],
    meta: "Carl Friedrich Gauss (1813)",
    statement: "Fluks medan vektor melalui permukaan tertutup sama dengan integral volume divergensi medan di dalamnya.",
    formula: "$$\\iint_{\\partial V} \\mathbf{F} \\cdot d\\mathbf{S} = \\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV$$",
    description: "$V$ = volume; $\\partial V$ = permukaan tertutup yang membatasi; $\\mathbf{F}$ = medan vektor.",
    example: "$\\mathbf{F} = (x, y, z)$ pada bola satuan → fluks $= 3 \\cdot \\frac{4}{3}\\pi = 4\\pi$."
  },

  // ─────────────────────────── LOGIKA ───────────────────────────
  {
    name: "Hukum De Morgan",
    tag: ["Logika"],
    meta: "Augustus De Morgan (1847)",
    statement: "Negasi konjungsi sama dengan disjungsi negasi, dan negasi disjungsi sama dengan konjungsi negasi.",
    formula: "$$\\neg(p \\land q) \\equiv (\\neg p) \\lor (\\neg q)$$",
    description: "$p, q$ = pernyataan; $\\neg$ = negasi; $\\land$ = konjungsi; $\\lor$ = disjungsi.",
    example: "$\\neg(p \\land q)$ dan $(\\neg p) \\lor (\\neg q)$ memiliki tabel kebenaran identik."
  },
  {
    name: "Hukum Kontraposisi",
    tag: ["Logika"],
    meta: "Logika klasik",
    statement: "Implikasi $p \\Rightarrow q$ setara dengan kontraposisinya $\\neg q \\Rightarrow \\neg p$.",
    formula: "$$(p \\Rightarrow q) \\equiv (\\neg q \\Rightarrow \\neg p)$$",
    description: "Kontraposisi selalu ekuivalen dengan implikasi asal.",
    example: "Jika $n^2$ genap maka $n$ genap ⇔ jika $n$ ganjil maka $n^2$ ganjil."
  },
  {
    name: "Prinsip Sangkar Merpati",
    tag: ["Logika"],
    meta: "Dirichlet (1834)",
    statement: "Jika $n$ objek ditempatkan ke dalam $m$ kotak dengan $n > m$, maka setidaknya satu kotak berisi lebih dari satu objek.",
    formula: "$$n > m \\Rightarrow \\exists\\ \\text{kotak berisi} \\geq 2\\ \\text{objek}$$",
    description: "$n$ = banyak objek; $m$ = banyak kotak.",
    example: "13 orang dan 12 bulan → ada 2 orang dengan bulan lahir sama."
  },

  // ─────────────────────────── STATISTIKA ───────────────────────────
  {
    name: "Teorema Bayes",
    tag: ["Statistika"],
    meta: "Thomas Bayes (1763)",
    statement: "Probabilitas bersyarat $A$ diberikan $B$ dihitung dari probabilitas $B$ diberikan $A$ dan probabilitas prior.",
    formula: "$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$",
    description: "$P(B) > 0$; $P(A), P(B)$ = probabilitas prior.",
    example: "$P(A) = 0{,}01$, $P(B \\mid A) = 0{,}9$, $P(B) = 0{,}1$ → $P(A \\mid B) = 0{,}09$."
  },
  {
    name: "Teorema Limit Pusat",
    tag: ["Statistika"],
    meta: "Pierre-Simon Laplace (1810)",
    statement: "Distribusi rata-rata banyak variabel acak independen mendekati distribusi normal saat jumlahnya besar.",
    formula: "$$\\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$$",
    description: "$\\bar{X}$ = rata-rata sampel; $\\mu$ = rata-rata populasi; $\\sigma$ = simpangan baku; $n$ = ukuran sampel.",
    example: "Lempar koin $n = 100$ → proporsi kepala mendekati $\\mathcal{N}(0{,}5,\\ 0{,}05^2)$."
  },
  {
    name: "Hukum Bilangan Besar",
    tag: ["Statistika"],
    meta: "Jacob Bernoulli (1713)",
    statement: "Rata-rata sampel konvergen ke rata-rata populasi saat ukuran sampel menuju tak hingga.",
    formula: "$$\\bar{X}_n \\xrightarrow{P} \\mu$$",
    description: "$\\bar{X}_n$ = rata-rata sampel berukuran $n$; $\\mu$ = rata-rata populasi.",
    example: "Melempar koin $n \\to \\infty$ → proporsi kepala konvergen ke $0{,}5$."
  },
  {
    name: "Ketidaksamaan Chebyshev",
    tag: ["Statistika"],
    meta: "Pafnuty Chebyshev (1867)",
    statement: "Probabilitas variabel acak menyimpang lebih dari $k$ simpangan baku dari rata-ratanya dibatasi oleh $1/k^2$.",
    formula: "$$P(|X - \\mu| \\geq k\\sigma) \\leq \\frac{1}{k^2}$$",
    description: "$\\mu$ = rata-rata; $\\sigma$ = simpangan baku; $k > 0$.",
    example: "$k = 2$ → setidaknya 75% data berada dalam rentang $2\\sigma$ dari $\\mu$."
  },

  // ─────────────────────────── ALJABAR LINEAR ───────────────────────────
  {
    name: "Teorema Rank–Nullity",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear dasar",
    statement: "Dimensi domain transformasi linear sama dengan jumlah dimensi kernel dan dimensi ruang hasil (image).",
    formula: "$$\\dim(V) = \\dim(\\ker T) + \\dim(\\operatorname{im} T)$$",
    description: "$T: V \\to W$ = transformasi linear; $\\ker T$ = kernel; $\\operatorname{im} T$ = image.",
    example: "$T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ proyeksi → $\\dim \\ker T = 1$, $\\dim \\operatorname{im} T = 2$, $3 = 1 + 2$."
  },
  {
    name: "Teorema Spektral",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Matriks simetris real dapat didiagonalisasi oleh matriks ortogonal, dengan seluruh nilai eigen real.",
    formula: "$$A = Q \\Lambda Q^{T}$$",
    description: "$A$ = matriks simetris real; $Q$ = matriks ortogonal; $\\Lambda$ = matriks diagonal nilai eigen.",
    example: "$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ → $\\lambda_1 = 3$, $\\lambda_2 = 1$."
  },
  {
    name: "Ketidaksamaan Cauchy–Schwarz",
    tag: ["Aljabar Linear"],
    meta: "Augustin-Louis Cauchy (1821); Hermann Schwarz (1888)",
    statement: "Nilai mutlak hasil kali dalam dua vektor tidak melebihi hasil kali norma keduanya.",
    formula: "$$|\\langle u, v \\rangle| \\leq \\|u\\| \\cdot \\|v\\|$$",
    description: "$u, v$ = vektor; $\\langle \\cdot, \\cdot \\rangle$ = hasil kali dalam; $\\| \\cdot \\|$ = norma.",
    example: "$u = (1, 2)$, $v = (3, 4)$ → $|11| \\leq \\sqrt{5} \\cdot 5 \\approx 11{,}18$."
  }
];
