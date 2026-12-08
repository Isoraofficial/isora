var data = [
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
    formula: "$$\\angle ACB = 90^\\circ \\quad \\text{jika } AB \\text{ diameter}$$",
    description: "$A, B$ = titik ujung diameter; $C$ = titik pada lingkaran.",
    example: "$AB = 10$, $C$ di lingkaran → $\\angle ACB = 90^\\circ$."
  },
  {
    name: "Teorema Heron",
    tag: ["Geometri"],
    meta: "Heron dari Alexandria (~10–75 M)",
    statement: "Luas segitiga dapat dihitung dari ketiga sisinya melalui semiperimeter.",
    formula: "$$L = \\sqrt{s(s-a)(s-b)(s-c)}$$",
    description: "$a, b, c$ = panjang sisi; $s = \\frac{a+b+c}{2}$ = semiperimeter.",
    example: "$a=3, b=4, c=5$ → $s=6$, $L = \\sqrt{6 \\cdot 3 \\cdot 2 \\cdot 1} = 6$."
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
    formula: "$$\\angle ACB = \\tfrac{1}{2}\\angle AOB$$",
    description: "$A, B$ = ujung busur; $C$ = titik pada lingkaran; $O$ = pusat.",
    example: "Jika $\\angle AOB = 100^\\circ$, maka $\\angle ACB = 50^\\circ$."
  },
  {
    name: "Teorema Garis Bagi Sudut",
    tag: ["Geometri"],
    meta: "Euclid (~300 SM)",
    statement: "Garis bagi sudut dalam segitiga membagi sisi di seberangnya sebanding dengan sisi-sisi yang mengapit sudut itu.",
    formula: "$$\\frac{BD}{DC} = \\frac{AB}{AC}$$",
    description: "$D$ = titik potong garis bagi sudut A dengan sisi $BC$.",
    example: "$AB = 6$, $AC = 8$, $BC = 7$ → $BD = 3$, $DC = 4$."
  },
  {
    name: "Ketidaksamaan Segitiga",
    tag: ["Geometri"],
    meta: "Euclid (~300 SM)",
    statement: "Jumlah panjang dua sisi segitiga selalu lebih besar daripada panjang sisi ketiga.",
    formula: "$$a + b > c, \\quad b + c > a, \\quad c + a > b$$",
    description: "$a, b, c$ = panjang sisi-sisi segitiga (semuanya positif).",
    example: "$3, 4, 5$ membentuk segitiga; $1, 2, 4$ tidak karena $1 + 2 < 4$."
  },
  {
    name: "Teorema Euler (Geometri)",
    tag: ["Geometri"],
    meta: "Leonhard Euler (1765)",
    statement: "Jarak antara pusat lingkaran luar dan pusat lingkaran dalam segitiga memenuhi hubungan kuadrat dengan jari-jarinya.",
    formula: "$$OI^2 = R^2 - 2Rr$$",
    description: "$O$ = pusat lingkaran luar; $I$ = pusat lingkaran dalam; $R, r$ = jari-jarinya.",
    example: "$R = 3$, $r = 1$ → $OI = \\sqrt{9 - 6} = \\sqrt{3}$."
  },
  {
    name: "Teorema Binomial",
    tag: ["Aljabar", "Kombinatorika"],
    meta: "Isaac Newton (1665)",
    statement: "Ekspansi $(x+y)^n$ adalah jumlah suku dengan koefisien binomial.",
    formula: "$$(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^k$$",
    description: "$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ = koefisien binomial.",
    example: "$(x+y)^3 = x^3 + 3x^2 y + 3xy^2 + y^3$."
  },
  {
    name: "Teorema Fundamental Aljabar",
    tag: ["Aljabar"],
    meta: "Carl Friedrich Gauss (1799)",
    statement: "Setiap polinomial berderajat $n \\ge 1$ punya tepat $n$ akar kompleks, dihitung dengan multiplisitas.",
    formula: "$$P(z) = a_n \\prod_{k=1}^{n} (z - z_k)$$",
    description: "$a_n \\neq 0$; $z_1, \\ldots, z_n$ = akar-akar kompleks.",
    example: "$z^2 + 1 = (z-i)(z+i)$."
  },
  {
    name: "Teorema Sisa Polinomial",
    tag: ["Aljabar"],
    meta: "Aljabar klasik",
    statement: "Sisa pembagian $P(x)$ oleh $(x-k)$ adalah $P(k)$.",
    formula: "$$P(x) = (x-k)Q(x) + P(k)$$",
    description: "$Q(x)$ = hasil bagi; $P(k)$ = sisa (konstanta).",
    example: "$P(x) = x^3 - 2x + 1$ dibagi $(x-1)$ → sisa $P(1) = 0$."
  },
  {
    name: "Teorema Vieta",
    tag: ["Aljabar"],
    meta: "François Viète (1591)",
    statement: "Jumlah dan hasil kali akar persamaan kuadrat terkait langsung dengan koefisiennya.",
    formula: "$$x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}$$",
    description: "$x_1, x_2$ = akar $ax^2 + bx + c = 0$, $a \\neq 0$.",
    example: "$2x^2 - 6x + 4 = 0$ → $x_1 + x_2 = 3$, $x_1 x_2 = 2$."
  },
  {
    name: "Ketidaksamaan Cauchy-Schwarz",
    tag: ["Aljabar", "Analisis"],
    meta: "Cauchy (1821), Schwarz (1888)",
    statement: "Nilai absolut hasil kali dalam dua vektor tidak melebihi hasil kali normanya.",
    formula: "$$|\\langle \\mathbf{u}, \\mathbf{v} \\rangle| \\le \\|\\mathbf{u}\\| \\, \\|\\mathbf{v}\\|$$",
    description: "$\\mathbf{u}, \\mathbf{v}$ = vektor dalam ruang hasil kali dalam.",
    example: "$\\mathbf{u}=(1,2)$, $\\mathbf{v}=(3,4)$: $11 \\le \\sqrt{5}\\sqrt{25} \\approx 11{,}18$."
  },
  {
    name: "Ketidaksamaan AM-GM",
    tag: ["Aljabar", "Analisis"],
    meta: "Augustin-Louis Cauchy (1821)",
    statement: "Rata-rata aritmetika bilangan non-negatif selalu lebih besar atau sama dengan rata-rata geometriknya.",
    formula: "$$\\frac{x_1 + \\cdots + x_n}{n} \\ge \\sqrt[n]{x_1 \\cdots x_n}$$",
    description: "$x_i \\ge 0$; kesamaan berlaku jika semua $x_i$ sama.",
    example: "$x_1 = 2, x_2 = 8$: $5 \\ge 4$."
  },
  {
    name: "Determinan Vandermonde",
    tag: ["Aljabar"],
    meta: "Alexandre-Théophile Vandermonde (1772)",
    statement: "Determinan matriks Vandermonde sama dengan hasil kali selisih semua pasangan variabel.",
    formula: "$$\\det V = \\prod_{1 \\le i < j \\le n} (x_j - x_i)$$",
    description: "$V_{ij} = x_i^{j-1}$; matriks dibentuk dari $x_1, \\ldots, x_n$.",
    example: "$n=3$, $x=(1,2,3)$: $\\det = (2-1)(3-1)(3-2) = 2$."
  },
  {
    name: "Teorema Rank-Nullity",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Untuk transformasi linear, jumlah rank dan nullity sama dengan dimensi domain.",
    formula: "$$\\text{rank}(T) + \\text{nullity}(T) = \\dim(V)$$",
    description: "$T: V \\to W$ transformasi linear; rank = $\\dim(\\text{Im}\\,T)$, nullity = $\\dim(\\ker T)$.",
    example: "$T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ dengan rank $2$ → nullity $= 1$."
  },
  {
    name: "Teorema Cayley-Hamilton",
    tag: ["Aljabar Linear"],
    meta: "Cayley (1858), Hamilton (1853)",
    statement: "Setiap matriks persegi memenuhi polinomial karakteristiknya sendiri.",
    formula: "$$p_A(A) = 0, \\quad p_A(\\lambda) = \\det(\\lambda I - A)$$",
    description: "$A$ = matriks persegi; $p_A$ = polinomial karakteristik.",
    example: "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $A^2 - 5A - 2I = 0$."
  },
  {
    name: "Teorema Spektral",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Setiap matriks simetris real dapat didiagonalisasi secara ortogonal.",
    formula: "$$A = Q \\Lambda Q^T$$",
    description: "$Q$ = matriks ortogonal (kolomnya vektor eigen ortonormal); $\\Lambda$ = matriks diagonal nilai eigen.",
    example: "Setiap matriks simetris $2\\times 2$ memiliki dua nilai eigen real dan vektor eigen yang saling tegak lurus."
  },
  {
    name: "Teorema Dasar Kalkulus",
    tag: ["Kalkulus"],
    meta: "Newton & Leibniz (abad ke-17)",
    statement: "Diferensiasi dan integrasi adalah operasi yang saling invers.",
    formula: "$$\\frac{d}{dx} \\int_a^x f(t)\\, dt = f(x)$$",
    description: "$f$ kontinu pada $[a, b]$; $x \\in (a, b)$.",
    example: "$f(t) = t^2$ → $\\frac{d}{dx}\\left(\\frac{x^3}{3}\\right) = x^2$."
  },
  {
    name: "Teorema Rolle",
    tag: ["Kalkulus"],
    meta: "Michel Rolle (1691)",
    statement: "Jika $f(a) = f(b)$ dan $f$ diferensiabel pada $(a,b)$, ada $c \\in (a,b)$ dengan $f'(c) = 0$.",
    formula: "$$f'(c) = 0$$",
    description: "$f$ kontinu pada $[a,b]$, diferensiabel pada $(a,b)$.",
    example: "$f(x) = x^2$ pada $[-1,1]$: $f'(0) = 0$."
  },
  {
    name: "Teorema Nilai Rata-rata",
    tag: ["Kalkulus"],
    meta: "Joseph-Louis Lagrange (1797)",
    statement: "Ada titik $c$ di mana turunan sesaat sama dengan laju perubahan rata-rata pada interval.",
    formula: "$$f'(c) = \\frac{f(b) - f(a)}{b - a}$$",
    description: "$f$ kontinu pada $[a,b]$, diferensiabel pada $(a,b)$.",
    example: "$f(x) = x^2$ pada $[0,2]$: $2c = 2 \\Rightarrow c = 1$."
  },
  {
    name: "Teorema Taylor",
    tag: ["Kalkulus"],
    meta: "Brook Taylor (1715)",
    statement: "Fungsi yang cukup halus dapat didekati oleh polinomial Taylor di sekitar titik $a$.",
    formula: "$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x-a)^k + R_n(x)$$",
    description: "$R_n(x)$ = suku sisa (galat).",
    example: "$e^x \\approx 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$ di $a = 0$."
  },
  {
    name: "Teorema Nilai Antara",
    tag: ["Kalkulus"],
    meta: "Bernard Bolzano (1817)",
    statement: "Fungsi kontinu mengambil setiap nilai di antara $f(a)$ dan $f(b)$ pada interval $[a,b]$.",
    formula: "$$\\forall\\, y \\in [f(a), f(b)],\\ \\exists\\, c \\in [a,b] : f(c) = y$$",
    description: "$f$ kontinu pada $[a, b]$.",
    example: "$f(x) = x^3$ pada $[1,2]$ mengambil nilai $4$ di suatu $c \\in [1,2]$."
  },
  {
    name: "Aturan L'Hôpital",
    tag: ["Kalkulus"],
    meta: "Guillaume de l'Hôpital (1696)",
    statement: "Limit bentuk tak tentu $0/0$ atau $\\infty/\\infty$ dapat dihitung dari limit rasio turunannya.",
    formula: "$$\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f'(x)}{g'(x)}$$",
    description: "Berlaku jika limit kanan ada (hingga atau tak hingga).",
    example: "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = \\lim_{x \\to 0} \\frac{\\cos x}{1} = 1$."
  },
  {
    name: "Teorema Fungsi Invers",
    tag: ["Kalkulus"],
    meta: "Kalkulus diferensial",
    statement: "Turunan fungsi invers adalah kebalikan turunan fungsi asli di titik yang bersesuaian.",
    formula: "$$(f^{-1})'(y) = \\frac{1}{f'(x)}, \\quad y = f(x)$$",
    description: "$f$ diferensiabel dengan $f'(x) \\neq 0$.",
    example: "$y = x^2$ ($x>0$): $(f^{-1})'(y) = \\frac{1}{2\\sqrt{y}}$."
  },
  {
    name: "Teorema Bolzano-Weierstrass",
    tag: ["Analisis"],
    meta: "Bolzano (1817), Weierstrass (1862)",
    statement: "Setiap barisan terbatas di $\\mathbb{R}$ memiliki subbarisan yang konvergen.",
    formula: "$$(x_n) \\text{ terbatas} \\Rightarrow \\exists (x_{n_k}) \\text{ konvergen}$$",
    description: "$(x_n)$ = barisan real yang terbatas.",
    example: "$x_n = (-1)^n$ memiliki subbarisan konvergen ke $1$ dan ke $-1$."
  },
  {
    name: "Teorema Heine-Borel",
    tag: ["Analisis"],
    meta: "Heine (1872), Borel (1895)",
    statement: "Subhimpunan $\\mathbb{R}^n$ kompak jika dan hanya jika tertutup dan terbatas.",
    formula: "$$K \\text{ kompak} \\iff K \\text{ tertutup dan terbatas}$$",
    description: "$K \\subseteq \\mathbb{R}^n$.",
    example: "$[0, 1]$ kompak; $(0, 1)$ tidak kompak."
  },
  {
    name: "Teorema Nilai Ekstrem",
    tag: ["Analisis"],
    meta: "Karl Weierstrass (1861)",
    statement: "Fungsi kontinu pada interval tertutup mencapai nilai maksimum dan minimum.",
    formula: "$$f \\text{ kontinu pada } [a,b] \\Rightarrow \\exists c, d: f(c) \\le f(x) \\le f(d)$$",
    description: "$f: [a, b] \\to \\mathbb{R}$ kontinu.",
    example: "$f(x) = x^2$ pada $[-1, 2]$: maksimum $4$ di $x=2$, minimum $0$ di $x=0$."
  },
  {
    name: "Teorema Green",
    tag: ["Analisis"],
    meta: "George Green (1828)",
    statement: "Integral garis sekitar kurva tertutup sama dengan integral lipat dua dari curl medan.",
    formula: "$$\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dx\\,dy$$",
    description: "$D$ = daerah di bidang dengan batas $\\partial D$ berorientasi positif.",
    example: "$P = -y, Q = x$: integral garis $= 2 \\times$ luas daerah."
  },
  {
    name: "Teorema Stokes",
    tag: ["Analisis"],
    meta: "George Gabriel Stokes (1850)",
    statement: "Integral garis medan vektor sekitar kurva tertutup sama dengan integral permukaan dari curl.",
    formula: "$$\\oint_{\\partial S} \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}$$",
    description: "$S$ = permukaan berorientasi; $\\partial S$ = batasnya.",
    example: "Untuk medan rotasi seragam, integral garis sebanding dengan luas permukaan yang dibatasi."
  },
  {
    name: "Teorema Divergensi (Gauss)",
    tag: ["Analisis"],
    meta: "Carl Friedrich Gauss (1813)",
    statement: "Integral lipat tiga divergensi medan sama dengan fluks melalui permukaan tertutup.",
    formula: "$$\\iiint_V \\nabla \\cdot \\mathbf{F}\\, dV = \\oiint_{\\partial V} \\mathbf{F} \\cdot d\\mathbf{S}$$",
    description: "$V$ = volume dengan batas $\\partial V$ berupa permukaan tertutup.",
    example: "$\\mathbf{F} = (x, y, z)$ → divergensi $= 3$, fluks $= 3V$."
  },
  {
    name: "Teorema Fermat Kecil",
    tag: ["Teori Bilangan"],
    meta: "Pierre de Fermat (1640)",
    statement: "Untuk $p$ prima dan $p \\nmid a$, berlaku $a^{p-1} \\equiv 1 \\pmod{p}$.",
    formula: "$$a^{p-1} \\equiv 1 \\pmod{p}$$",
    description: "$p$ = bilangan prima; $\\gcd(a, p) = 1$.",
    example: "$p = 5$, $a = 2$: $2^4 = 16 \\equiv 1 \\pmod{5}$."
  },
  {
    name: "Teorema Euler (Teori Bilangan)",
    tag: ["Teori Bilangan"],
    meta: "Leonhard Euler (1760)",
    statement: "Untuk $\\gcd(a, n) = 1$, berlaku $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.",
    formula: "$$a^{\\varphi(n)} \\equiv 1 \\pmod{n}$$",
    description: "$\\varphi(n)$ = fungsi totient Euler.",
    example: "$n = 9$: $\\varphi(9) = 6$, $a = 2$, $2^6 = 64 \\equiv 1 \\pmod{9}$."
  },
  {
    name: "Teorema Wilson",
    tag: ["Teori Bilangan"],
    meta: "John Wilson (1770)",
    statement: "$n > 1$ prima jika dan hanya jika $(n-1)! \\equiv -1 \\pmod{n}$.",
    formula: "$$(n-1)! \\equiv -1 \\pmod{n} \\iff n \\text{ prima}$$",
    description: "$n!$ = faktorial $n$.",
    example: "$n = 5$: $4! = 24 \\equiv -1 \\pmod{5}$."
  },
  {
    name: "Teorema Sisa Tiongkok",
    tag: ["Teori Bilangan"],
    meta: "Sun Tzu (~3 M)",
    statement: "Sistem kongruensi dengan modulus saling prima punya solusi unik modulo hasil kali modulus.",
    formula: "$$x \\equiv a_i \\pmod{m_i}, \\quad i = 1, \\ldots, k$$",
    description: "$\\gcd(m_i, m_j) = 1$; solusi unik modulo $M = \\prod m_i$.",
    example: "$x \\equiv 2\\,(3)$, $x \\equiv 3\\,(5)$, $x \\equiv 2\\,(7)$ → $x \\equiv 23 \\pmod{105}$."
  },
  {
    name: "Teorema Fundamental Aritmatika",
    tag: ["Teori Bilangan"],
    meta: "Carl Friedrich Gauss (1798)",
    statement: "Setiap bilangan bulat $n > 1$ punya faktorisasi prima yang unik hingga urutan faktor.",
    formula: "$$n = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$$",
    description: "$p_i$ = prima berbeda; $e_i \\ge 1$.",
    example: "$360 = 2^3 \\cdot 3^2 \\cdot 5$."
  },
  {
    name: "Teorema Terakhir Fermat",
    tag: ["Teori Bilangan"],
    meta: "Fermat (1637), Wiles (1994)",
    statement: "Persamaan $x^n + y^n = z^n$ tidak memiliki solusi bilangan bulat positif untuk $n > 2$.",
    formula: "$$x^n + y^n = z^n \\text{ tidak punya solusi } x, y, z \\in \\mathbb{Z}^+,\\ n > 2$$",
    description: "Dinyatakan Fermat pada 1637; dibuktikan Andrew Wiles pada 1994.",
    example: "$n=3$: $x^3 + y^3 = z^3$ tidak punya solusi bulat positif."
  },
  {
    name: "Teorema Limit Pusat",
    tag: ["Probabilitas", "Statistika"],
    meta: "Pierre-Simon Laplace (1810)",
    statement: "Rata-rata sampel mendekati distribusi normal saat $n$ membesar, apa pun distribusi asalnya.",
    formula: "$$\\frac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0,1)$$",
    description: "$\\bar{X}$ = rata-rata sampel; $\\mu, \\sigma$ = parameter populasi; $n$ = ukuran sampel.",
    example: "Lempar dadu $30\\times$ → rata-rata sampel mendekati normal."
  },
  {
    name: "Hukum Bilangan Besar",
    tag: ["Probabilitas", "Statistika"],
    meta: "Jacob Bernoulli (1713)",
    statement: "Rata-rata sampel konvergen ke rata-rata populasi saat ukuran sampel menuju tak hingga.",
    formula: "$$\\bar{X}_n \\xrightarrow{P} \\mu \\quad (n \\to \\infty)$$",
    description: "$\\bar{X}_n$ = rata-rata $n$ sampel; $\\mu = E[X]$.",
    example: "Lempar koin berkali-kali → proporsi gambar $\\to 0{,}5$."
  },
  {
    name: "Teorema Bayes",
    tag: ["Probabilitas"],
    meta: "Thomas Bayes (1763)",
    statement: "Probabilitas bersyarat diperbarui menggunakan prior dan likelihood.",
    formula: "$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$",
    description: "$P(A)$ = prior; $P(B \\mid A)$ = likelihood; $P(B)$ = evidence.",
    example: "$P(A)=0{,}3$, $P(B|A)=0{,}8$, $P(B)=0{,}5$ → $P(A|B) = 0{,}48$."
  },
  {
    name: "Ketidaksamaan Markov",
    tag: ["Probabilitas"],
    meta: "Andrey Markov (1889)",
    statement: "Untuk variabel acak non-negatif, peluang melebihi batas atas dibatasi oleh rata-ratanya.",
    formula: "$$P(X \\ge a) \\le \\frac{E[X]}{a}, \\quad a > 0$$",
    description: "$X$ = variabel acak non-negatif; $a$ = batas positif.",
    example: "$E[X] = 2$, $a = 10$: $P(X \\ge 10) \\le 0{,}2$."
  },
  {
    name: "Ketidaksamaan Chebyshev",
    tag: ["Probabilitas"],
    meta: "Pafnuty Chebyshev (1867)",
    statement: "Peluang menyimpang dari rata-rata lebih dari $k$ simpangan baku dibatasi oleh $1/k^2$.",
    formula: "$$P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$$",
    description: "$X$ = variabel acak; $\\mu, \\sigma$ = rata-rata dan simpangan baku.",
    example: "$k = 2$: peluang menyimpang $\\ge 2\\sigma$ tidak melebihi $1/4$."
  },
  {
    name: "Prinsip Pigeonhole (Dirichlet)",
    tag: ["Kombinatorika"],
    meta: "Dirichlet (1834)",
    statement: "Jika $n+1$ objek ditempatkan ke $n$ kotak, minimal satu kotak berisi lebih dari satu objek.",
    formula: "$$n + 1 \\text{ objek} \\to n \\text{ kotak} \\Rightarrow \\exists \\text{ kotak berisi } \\ge 2$$",
    description: "Prinsip dasar kombinatorika.",
    example: "Di antara $13$ orang, minimal $2$ lahir di bulan yang sama."
  },
  {
    name: "Teorema Hall (Pernikahan)",
    tag: ["Kombinatorika"],
    meta: "Philip Hall (1935)",
    statement: "Sistem perwakilan berbeda ada jika dan hanya jika setiap subhimpunan memiliki cukup banyak tetangga.",
    formula: "$$\\forall S \\subseteq X: |N(S)| \\ge |S| \\iff \\text{ada matching penuh}$$",
    description: "$X$ = himpunan kiri graf bipartit; $N(S)$ = himpunan tetangga $S$.",
    example: "$3$ pria dan $3$ wanita dengan setiap pasangan cocok → ada matching penuh."
  },
  {
    name: "Teorema Ramsey",
    tag: ["Kombinatorika"],
    meta: "Frank Ramsey (1930)",
    statement: "Untuk setiap $r$, terdapat $N$ sehingga graf lengkap $K_N$ dengan $2$ warna memuat $K_r$ monokrom.",
    formula: "$$\\forall r\\ \\exists N: K_N \\to (K_r, K_r)$$",
    description: "$N$ = bilangan Ramsey $R(r, r)$.",
    example: "$R(3, 3) = 6$: setiap pewarnaan $2$ warna $K_6$ memuat segitiga monokrom."
  },
  {
    name: "Lemma Burnside",
    tag: ["Kombinatorika"],
    meta: "William Burnside (1897)",
    statement: "Banyaknya orbit di bawah aksi grup sama dengan rata-rata banyaknya titik tetap setiap elemen.",
    formula: "$$|X/G| = \\frac{1}{|G|} \\sum_{g \\in G} |X^g|$$",
    description: "$G$ = grup hingga beraksi pada himpunan $X$; $X^g$ = himpunan titik tetap $g$.",
    example: "Pewarnaan kubus dengan $2$ warna: pakai Burnside → $10$ cara berbeda."
  },
  {
    name: "Teorema Titik Tetap Brouwer",
    tag: ["Topologi"],
    meta: "L.E.J. Brouwer (1911)",
    statement: "Setiap fungsi kontinu dari bola tertutup ke dirinya sendiri memiliki titik tetap.",
    formula: "$$f: B^n \\to B^n \\text{ kontinu} \\Rightarrow \\exists x: f(x) = x$$",
    description: "$B^n$ = bola unit tertutup di $\\mathbb{R}^n$.",
    example: "$f(x) = \\frac{x+1}{2}$ pada $[0, 1]$ memiliki titik tetap $1$."
  },
  {
    name: "Teorema Ketidaklengkapan Gödel",
    tag: ["Logika"],
    meta: "Kurt Gödel (1931)",
    statement: "Sistem formal yang cukup kuat tidak dapat lengkap dan konsisten sekaligus.",
    formula: "$$\\text{konsisten} \\Rightarrow \\exists \\text{ pernyataan tak terbukti}$$",
    description: "Berlaku untuk sistem formal yang memuat aritmetika dasar.",
    example: "Pernyataan 'sistem ini konsisten' tidak dapat dibuktikan dari dalam sistem itu sendiri."
  },
  {
    name: "Teorema Cantor (Ketakcacahan)",
    tag: ["Himpunan"],
    meta: "Georg Cantor (1891)",
    statement: "Himpunan kuasa selalu memiliki kardinalitas lebih besar daripada himpunan aslinya.",
    formula: "$$|A| < |\\mathcal{P}(A)|$$",
    description: "$\\mathcal{P}(A)$ = himpunan kuasa $A$.",
    example: "$\\mathbb{N}$ tercacah, tetapi $\\mathcal{P}(\\mathbb{N})$ tidak tercacah."
  },
  {
    name: "Teorema Empat Warna",
    tag: ["Graf"],
    meta: "Appel & Haken (1976)",
    statement: "Setiap peta planar dapat diwarnai dengan paling banyak empat warna sehingga tidak ada dua wilayah berbatasan berwarna sama.",
    formula: "$$\\chi(G) \\le 4, \\quad G \\text{ planar}$$",
    description: "$\\chi(G)$ = bilangan kromatik graf planar $G$.",
    example: "Peta negara-negara dapat diwarnai dengan 4 warna tanpa dua negara bertetangga berwarna sama."
  }
];