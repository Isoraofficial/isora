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
    description: "$D$ = titik potong garis bagi sudut $A$ dengan sisi $BC$.",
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
    name: "Teorema Ceva",
    tag: ["Geometri"],
    meta: "Giovanni Ceva (1678)",
    statement: "Tiga garis dari titik sudut segitiga ke sisi seberang berpotongan di satu titik jika dan hanya jika hasil kali rasio sisinya sama dengan satu.",
    formula: "$$\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1$$",
    description: "$D \\in BC$, $E \\in CA$, $F \\in AB$; $AD, BE, CF$ konkuren.",
    example: "Median segitiga: setiap rasio $= 1$ → perkalian $= 1$, terbukti konkuren."
  },
  {
    name: "Teorema Menelaus",
    tag: ["Geometri"],
    meta: "Menelaus (~100 M)",
    statement: "Tiga titik pada sisi (atau perpanjangannya) segitiga kolinear jika dan hanya jika hasil kali rasio bertanda sama dengan $-1$.",
    formula: "$$\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = -1$$",
    description: "$D, E, F$ pada garis sisi $BC, CA, AB$; rasio bertanda memperhatikan arah.",
    example: "Garis yang memotong ketiga perpanjangan sisi segitiga memenuhi perkalian $= -1$."
  },
  {
    name: "Teorema Stewart",
    tag: ["Geometri"],
    meta: "Matthew Stewart (1746)",
    statement: "Panjang cevian dari titik sudut ke sisi seberang memenuhi hubungan kuadrat dengan segmen-segmen sisi itu.",
    formula: "$$a^2 m + b^2 n = c(d^2 + mn)$$",
    description: "$d$ = cevian dari $C$ ke sisi $AB$; $m = AD$, $n = DB$, $c = AB$; $a, b$ = sisi lain.",
    example: "Jika $m = n$ (median), rumus menjadi Apollonius."
  },
  {
    name: "Teorema Apollonius",
    tag: ["Geometri"],
    meta: "Apollonius (~200 SM)",
    statement: "Jumlah kuadrat dua sisi segitiga sama dengan dua kali kuadrat median ditambah setengah kuadrat sisi ketiga.",
    formula: "$$a^2 + b^2 = 2m_c^2 + \\frac{c^2}{2}$$",
    description: "$m_c$ = panjang median ke sisi $c$.",
    example: "$a=b=5$, $c=6$: $m_c = \\sqrt{(25+25)/2 - 9} = 4$."
  },
  {
    name: "Formula Brahmagupta",
    tag: ["Geometri"],
    meta: "Brahmagupta (628 M)",
    statement: "Luas segiempat tali busur dihitung dari keempat sisinya melalui semiperimeter.",
    formula: "$$L = \\sqrt{(s-a)(s-b)(s-c)(s-d)}$$",
    description: "$a, b, c, d$ = sisi segiempat tali busur; $s = \\frac{a+b+c+d}{2}$.",
    example: "Persegi sisi $4$: $s=8$, $L = \\sqrt{4^4} = 16$."
  },
  {
    name: "Teorema Simson",
    tag: ["Geometri"],
    meta: "Robert Simson (1756)",
    statement: "Proyeksi sebuah titik pada lingkaran luar ke ketiga sisi segitiga selalu kolinear jika dan hanya jika titik itu berada pada lingkaran luar.",
    formula: "$$P \\in \\odot(ABC) \\iff P_a, P_b, P_c \\text{ kolinear}$$",
    description: "$P_a, P_b, P_c$ = proyeksi tegak lurus $P$ ke $BC, CA, AB$.",
    example: "Untuk titik pada lingkaran luar, garis Simson selalu terbentuk."
  },
  {
    name: "Teorema Napoleon",
    tag: ["Geometri"],
    meta: "Attribusi kepada Napoleon Bonaparte",
    statement: "Jika segitiga sama sisi dibangun di luar tiap sisi segitiga sebarang, titik pusat ketiganya membentuk segitiga sama sisi.",
    formula: "$$\\triangle(P_a, P_b, P_c) \\text{ sama sisi}$$",
    description: "$P_a, P_b, P_c$ = pusat segitiga sama sisi yang dibangun di tiap sisi.",
    example: "Segitiga $ABC$ sebarang → segitiga Napoleon-nya sama sisi."
  },
  {
    name: "Teorema Pascal",
    tag: ["Geometri"],
    meta: "Blaise Pascal (1639)",
    statement: "Untuk enam titik pada kerucut, perpotongan tiga pasang sisi berhadapan selalu kolinear.",
    formula: "$$X = AB \\cap DE,\\ Y = BC \\cap EF,\\ Z = CD \\cap FA \\Rightarrow X, Y, Z \\text{ kolinear}$$",
    description: "Berlaku untuk sebarang irisan kerucut; garisnya disebut garis Pascal.",
    example: "Untuk lingkaran, enam titik sebarang menghasilkan garis Pascal."
  },
  {
    name: "Teorema Desargues",
    tag: ["Geometri"],
    meta: "Girard Desargues (1639)",
    statement: "Dua segitiga perspektif dari satu titik jika dan hanya jika titik potong pasangan sisi bersesuaiannya kolinear.",
    formula: "$$AA', BB', CC' \\text{ konkuren} \\iff AB \\cap A'B',\\ BC \\cap B'C',\\ CA \\cap C'A' \\text{ kolinear}$$",
    description: "$\\triangle ABC$ dan $\\triangle A'B'C'$ di bidang projektif.",
    example: "Dua segitiga homotetik selalu memenuhi Teorema Desargues."
  },
  {
    name: "Teorema Pappus",
    tag: ["Geometri"],
    meta: "Pappus (~320 M)",
    statement: "Jika enam titik berada pada dua garis, perpotongan pasangan sisi bersilangan menghasilkan tiga titik kolinear.",
    formula: "$$A, B, C \\in \\ell_1;\\ A', B', C' \\in \\ell_2 \\Rightarrow X, Y, Z \\text{ kolinear}$$",
    description: "$X = AB' \\cap A'B$, $Y = AC' \\cap A'C$, $Z = BC' \\cap B'C$.",
    example: "Berlaku untuk dua garis sebarang di bidang projektif."
  },
  {
    name: "Formula Euler Poliedron",
    tag: ["Geometri"],
    meta: "Leonhard Euler (1758)",
    statement: "Untuk setiap polihedron konveks, jumlah titik sudut dikurangi sisi ditambah sisi bidang sama dengan dua.",
    formula: "$$V - E + F = 2$$",
    description: "$V$ = banyak titik sudut; $E$ = banyak sisi; $F$ = banyak sisi bidang.",
    example: "Kubus: $V=8$, $E=12$, $F=6$ → $8 - 12 + 6 = 2$."
  },
  {
    name: "Teorema Morley",
    tag: ["Geometri"],
    meta: "Frank Morley (1899)",
    statement: "Tiga titik potong garis-garis bagi sudut yang berdekatan pada segitiga sebarang selalu membentuk segitiga sama sisi.",
    formula: "$$\\triangle(P, Q, R) \\text{ sama sisi}$$",
    description: "$P, Q, R$ = titik potong garis bagi sudut bersebelahan.",
    example: "Setiap segitiga sebarang memiliki segitiga Morley sama sisi di dalamnya."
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
    name: "Ketidaksamaan Bernoulli",
    tag: ["Aljabar"],
    meta: "Jacob Bernoulli (1689)",
    statement: "Untuk $x \\ge -1$ dan $n$ bilangan bulat non-negatif, $(1+x)^n \\ge 1 + nx$.",
    formula: "$$(1+x)^n \\ge 1 + nx, \\quad x \\ge -1,\\ n \\in \\mathbb{N}$$",
    description: "Kesamaan hanya jika $x = 0$ atau $n \\in \\{0, 1\\}$.",
    example: "$x = 0{,}1$, $n = 3$: $(1{,}1)^3 = 1{,}331 \\ge 1{,}3$."
  },
  {
    name: "Ketidaksamaan Jensen",
    tag: ["Aljabar"],
    meta: "Johan Jensen (1906)",
    statement: "Untuk fungsi konveks, nilai fungsi pada rata-rata berbobot tidak melebihi rata-rata berbobot nilai fungsinya.",
    formula: "$$f\\!\\left(\\sum w_i x_i\\right) \\le \\sum w_i f(x_i), \\quad w_i \\ge 0,\\ \\sum w_i = 1$$",
    description: "$f$ konveks; $x_i$ di domain; $w_i$ bobot non-negatif berjumlah $1$.",
    example: "$f(x) = x^2$: $(\\tfrac{x+y}{2})^2 \\le \\tfrac{x^2+y^2}{2}$."
  },
  {
    name: "Ketidaksamaan Hölder",
    tag: ["Aljabar", "Analisis"],
    meta: "Otto Hölder (1889)",
    statement: "Untuk $p, q > 1$ dengan $1/p + 1/q = 1$, hasil kali dalam dibatasi oleh hasil kali norma-$p$ dan norma-$q$.",
    formula: "$$\\sum |a_i b_i| \\le \\left(\\sum |a_i|^p\\right)^{1/p} \\left(\\sum |b_i|^q\\right)^{1/q}$$",
    description: "$p, q$ = eksponen konjugat Hölder.",
    example: "$p = q = 2$: menjadi Cauchy-Schwarz."
  },
  {
    name: "Ketidaksamaan Minkowski",
    tag: ["Aljabar", "Analisis"],
    meta: "Hermann Minkowski (1896)",
    statement: "Norma-$p$ dari jumlah vektor tidak melebihi jumlah norma-$p$ masing-masing vektor.",
    formula: "$$\\left(\\sum |a_i + b_i|^p\\right)^{1/p} \\le \\left(\\sum |a_i|^p\\right)^{1/p} + \\left(\\sum |b_i|^p\\right)^{1/p}$$",
    description: "$p \\ge 1$; $a_i, b_i$ = komponen vektor.",
    example: "$p = 2$: ketidaksamaan segitiga untuk jarak Euclidean."
  },
  {
    name: "Formula Cardano",
    tag: ["Aljabar"],
    meta: "Gerolamo Cardano (1545)",
    statement: "Akar persamaan kubik $x^3 + px + q = 0$ dinyatakan dalam bentuk akar kubik dan akar kuadrat.",
    formula: "$$x = \\sqrt[3]{-\\tfrac{q}{2} + \\sqrt{\\Delta}} + \\sqrt[3]{-\\tfrac{q}{2} - \\sqrt{\\Delta}},\\quad \\Delta = \\tfrac{q^2}{4} + \\tfrac{p^3}{27}$$",
    description: "$p, q$ = koefisien; $\\Delta$ = diskriminan kubik.",
    example: "$x^3 - 6x + 4 = 0$ memiliki akar real $x = 2$, $x = -1 \\pm \\sqrt{3}$."
  },
  {
    name: "Formula Ferrari",
    tag: ["Aljabar"],
    meta: "Lodovico Ferrari (1545)",
    statement: "Persamaan kuartik dapat direduksi menjadi kubik resolven, lalu diselesaikan dengan rumus kuadrat.",
    formula: "$$x^4 + px^2 + qx + r = 0 \\to \\text{kubik resolven}$$",
    description: "Memakai substitusi yang mengubah kuartik menjadi bentuk selisih kuadrat.",
    example: "$x^4 - 1 = 0 \\to (x^2-1)(x^2+1) = 0$."
  },
  {
    name: "Identitas Newton untuk Polinomial",
    tag: ["Aljabar"],
    meta: "Isaac Newton (~1666)",
    statement: "Jumlah pangkat akar-akar polinomial terkait dengan koefisien dasar simetrinya.",
    formula: "$$p_k = e_1 p_{k-1} - e_2 p_{k-2} + \\cdots + (-1)^{k-1} k e_k$$",
    description: "$p_k = \\sum x_i^k$; $e_j$ = polinomial simetris dasar.",
    example: "$x_1 + x_2 = s$, $x_1 x_2 = p$ → $x_1^2 + x_2^2 = s^2 - 2p$."
  },
  {
    name: "Teorema Fundamental Polinomial Simetris",
    tag: ["Aljabar"],
    meta: "Aljabar klasik",
    statement: "Setiap polinomial simetris dapat dinyatakan secara unik sebagai polinomial dalam polinomial simetris dasar.",
    formula: "$$\\mathbb{R}[x_1,\\ldots,x_n]^{S_n} = \\mathbb{R}[e_1, \\ldots, e_n]$$",
    description: "$e_k$ = jumlah hasil kali $k$ variabel berbeda.",
    example: "$x_1 x_2 + x_1 x_3 + x_2 x_3 = e_2$."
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
    name: "Teorema Invertible Matrix",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Untuk matriks $A$ berukuran $n \\times n$, pernyataan-pernyataan berikut ekuivalen: $A$ invertibel, $\\det A \\neq 0$, kolom-kolomnya bebas linear, dan $\\ker A = \\{0\\}$.",
    formula: "$$A \\text{ invertibel} \\iff \\det A \\neq 0 \\iff \\ker A = \\{0\\}$$",
    description: "$A \\in M_n(\\mathbb{R})$.",
    example: "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $\\det = -2 \\neq 0$ → invertibel."
  },
  {
    name: "Multiplikativitas Determinan",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Determinan hasil kali dua matriks persegi sama dengan hasil kali determinannya.",
    formula: "$$\\det(AB) = \\det(A) \\det(B)$$",
    description: "$A, B \\in M_n(\\mathbb{R})$.",
    example: "$\\det(A) = 2$, $\\det(B) = 3$ → $\\det(AB) = 6$."
  },
  {
    name: "Dekomposisi Nilai Singular (SVD)",
    tag: ["Aljabar Linear"],
    meta: "Eugenio Beltrami (1873)",
    statement: "Setiap matriks real dapat difaktorkan menjadi hasil kali matriks ortogonal, diagonal non-negatif, dan matriks ortogonal.",
    formula: "$$A = U \\Sigma V^T$$",
    description: "$U, V$ = ortogonal; $\\Sigma$ = diagonal dengan nilai singular $\\sigma_i \\ge 0$.",
    example: "$A = \\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\end{pmatrix}$: $\\sigma_1 = 3$, $\\sigma_2 = 2$."
  },
  {
    name: "Dekomposisi Jordan",
    tag: ["Aljabar Linear"],
    meta: "Camille Jordan (1870)",
    statement: "Setiap matriks persegi atas $\\mathbb{C}$ serupa dengan bentuk Jordan, yaitu matriks blok diagonal dengan blok-blok Jordan.",
    formula: "$$A = P J P^{-1}$$",
    description: "$J$ = matriks blok Jordan dengan nilai eigen di diagonal.",
    example: "$A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ sudah berbentuk blok Jordan."
  },
  {
    name: "Ketidaksamaan Trace",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Untuk matriks semi-definit positif $A, B$, trace hasil kali $AB$ selalu non-negatif.",
    formula: "$$\\mathrm{tr}(AB) \\ge 0, \\quad A, B \\succeq 0$$",
    description: "$A, B$ = matriks simetris semi-definit positif.",
    example: "$A = \\mathrm{diag}(1, 2)$, $B = \\mathrm{diag}(3, 1)$: $\\mathrm{tr}(AB) = 5$."
  },
  {
    name: "Hukum Inersia Sylvester",
    tag: ["Aljabar Linear"],
    meta: "James Joseph Sylvester (1852)",
    statement: "Banyaknya nilai eigen positif, negatif, dan nol dari matriks simetris tidak berubah oleh kongruensi non-singular.",
    formula: "$$A \\mapsto P^T A P, \\quad \\det P \\neq 0$$",
    description: "Kongruensi non-singular mempertahankan inersia $(n_+, n_-, n_0)$.",
    example: "$A = \\mathrm{diag}(1, -1, 0)$ memiliki inersia $(1, 1, 1)$."
  },
  {
    name: "Produk Kronecker",
    tag: ["Aljabar Linear"],
    meta: "Leopold Kronecker (1883)",
    statement: "Produk Kronecker memiliki sifat pencampuran: nilai eigen hasil kali sama dengan hasil kali semua pasangan nilai eigen faktor.",
    formula: "$$\\lambda(A \\otimes B) = \\{\\lambda_i(A) \\lambda_j(B)\\}$$",
    description: "$A \\otimes B$ = produk Kronecker blok.",
    example: "$A = \\mathrm{diag}(1, 2)$, $B = \\mathrm{diag}(3, 5)$ → $\\lambda = \\{3, 5, 6, 10\\}$."
  },
  {
    name: "Lingkaran Gershgorin",
    tag: ["Aljabar Linear"],
    meta: "Semyon Gershgorin (1931)",
    statement: "Setiap nilai eigen matriks persegi berada di dalam minimal satu lingkaran Gershgorin.",
    formula: "$$\\lambda \\in \\bigcup_i \\left\\{ z : |z - a_{ii}| \\le \\sum_{j \\neq i} |a_{ij}| \\right\\}$$",
    description: "$a_{ii}$ = elemen diagonal; $\\sum_{j \\neq i} |a_{ij}|$ = jumlah elemen non-diagonal sebaris.",
    example: "$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$ → nilai eigen dalam gabungan dua cakram."
  },
  {
    name: "Teorema Perron-Frobenius",
    tag: ["Aljabar Linear"],
    meta: "Oskar Perron (1907), Georg Frobenius (1912)",
    statement: "Matriks non-negatif tak tereduksi memiliki nilai eigen real positif tunggal yang sama dengan radius spektralnya.",
    formula: "$$\\exists\\, \\lambda_{\\max} > 0: \\rho(A) = \\lambda_{\\max}$$",
    description: "$A$ = matriks non-negatif tak tereduksi.",
    example: "Matriks stokastik memiliki nilai eigen $1$ dengan vektor eigen non-negatif."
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
    name: "Teorema Nilai Rata-rata Cauchy",
    tag: ["Kalkulus"],
    meta: "Augustin-Louis Cauchy (1823)",
    statement: "Rasio pertambahan dua fungsi pada interval sama dengan rasio turunannya di suatu titik.",
    formula: "$$\\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f'(c)}{g'(c)}$$",
    description: "$f, g$ kontinu pada $[a,b]$, diferensiabel pada $(a,b)$; $g' \\neq 0$.",
    example: "Basis bukti Aturan L'Hôpital."
  },
  {
    name: "Aturan Rantai",
    tag: ["Kalkulus"],
    meta: "Gottfried Wilhelm Leibniz (1676)",
    statement: "Turunan komposisi fungsi adalah hasil kali turunan luar dan turunan dalam.",
    formula: "$$\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x)$$",
    description: "$f, g$ diferensiabel pada domain yang sesuai.",
    example: "$\\frac{d}{dx}\\sin(x^2) = 2x \\cos(x^2)$."
  },
  {
    name: "Aturan Perkalian (Product Rule)",
    tag: ["Kalkulus"],
    meta: "Gottfried Wilhelm Leibniz (1677)",
    statement: "Turunan hasil kali dua fungsi adalah turunan pertama dikali fungsi kedua ditambah fungsi pertama dikali turunan kedua.",
    formula: "$$(fg)' = f'g + fg'$$",
    description: "$f, g$ diferensiabel.",
    example: "$\\frac{d}{dx}(x \\sin x) = \\sin x + x \\cos x$."
  },
  {
    name: "Teorema Fubini",
    tag: ["Kalkulus"],
    meta: "Guido Fubini (1907)",
    statement: "Integral lipat dua dapat dihitung dengan mengintegralkan satu variabel lebih dahulu, lalu variabel lainnya.",
    formula: "$$\\iint_{A \\times B} f(x,y)\\, d(x,y) = \\int_A \\left(\\int_B f(x,y)\\, dy\\right) dx$$",
    description: "$f$ terintegralkan pada $A \\times B$.",
    example: "$\\int_0^1 \\int_0^1 xy\\, dx\\, dy = \\frac{1}{4}$."
  },
  {
    name: "Aturan Substitusi Integral",
    tag: ["Kalkulus"],
    meta: "Kalkulus integral",
    statement: "Integral fungsi komposisi dengan turunan dalam dapat diubah menjadi integral terhadap variabel baru.",
    formula: "$$\\int_a^b f(g(x)) g'(x)\\, dx = \\int_{g(a)}^{g(b)} f(u)\\, du$$",
    description: "$g$ diferensiabel dengan turunan kontinu.",
    example: "$\\int_0^1 2x e^{x^2}\\, dx = e - 1$."
  },
  {
    name: "Teorema Konvergensi Monoton",
    tag: ["Kalkulus"],
    meta: "Beppo Levi (1906)",
    statement: "Barisan fungsi terukur non-negatif yang naik monoton dapat ditukar limit dan integralnya.",
    formula: "$$0 \\le f_n \\nearrow f \\Rightarrow \\lim \\int f_n = \\int f$$",
    description: "$f_n$ terukur non-negatif, naik monoton menuju $f$.",
    example: "Fungsi indikator $\\mathbf{1}_{[0,n]}$ pada $[0,\\infty)$."
  },
  {
    name: "Teorema Konvergensi Terdominasi",
    tag: ["Kalkulus"],
    meta: "Pierre Fatou (1906), Henri Lebesgue (1908)",
    statement: "Jika barisan fungsi didominasi fungsi terintegralkan, limit dan integral dapat ditukar.",
    formula: "$$|f_n| \\le g,\\ g \\in L^1 \\Rightarrow \\lim \\int f_n = \\int \\lim f_n$$",
    description: "$g$ = fungsi dominan terintegralkan.",
    example: "$f_n = \\frac{\\sin(nx)}{n}$ didominasi oleh $g = 1$ pada $[0,1]$."
  },
  {
    name: "Teorema Clairaut",
    tag: ["Kalkulus"],
    meta: "Alexis Clairaut (1740)",
    statement: "Turunan parsial silang dari fungsi halus bersifat simetris terhadap urutan penurunan.",
    formula: "$$\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}$$",
    description: "Berlaku jika turunan parsial kedua kontinu.",
    example: "$f(x,y) = x^2 y^3$: kedua turunan silang sama dengan $6xy^2$."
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
    name: "Teorema Konvergensi Seragam",
    tag: ["Analisis"],
    meta: "Karl Weierstrass (1841)",
    statement: "Limit seragam fungsi kontinu tetap kontinu; integral dan limit dapat ditukar.",
    formula: "$$f_n \\rightrightarrows f \\Rightarrow \\lim \\int f_n = \\int f$$",
    description: "$f_n \\rightrightarrows f$ = konvergen seragam.",
    example: "$f_n(x) = x^n$ pada $[0, a]$, $a < 1$, konvergen seragam."
  },
  {
    name: "Uji-M Weierstrass",
    tag: ["Analisis"],
    meta: "Karl Weierstrass (1880)",
    statement: "Deret fungsi yang setiap sukunya dibatasi oleh suku deret konvergen non-negatif bersifat konvergen seragam.",
    formula: "$$|f_n(x)| \\le M_n,\\ \\sum M_n < \\infty \\Rightarrow \\sum f_n \\text{ konvergen seragam}$$",
    description: "$M_n$ = batas untuk setiap $x$ pada domain.",
    example: "$\\sum \\frac{\\sin(nx)}{n^2}$ konvergen seragam dengan $M_n = 1/n^2$."
  },
  {
    name: "Teorema Arzelà-Ascoli",
    tag: ["Analisis"],
    meta: "Cesare Arzelà (1883), Giulio Ascoli (1884)",
    statement: "Barisan fungsi kontinu yang terbatas seragam dan ekuikontinu memiliki subbarisan yang konvergen seragam.",
    formula: "$$\\sup_n \\|f_n\\|_\\infty < \\infty,\\ \\text{ekuikontinu} \\Rightarrow \\exists\\ f_{n_k} \\rightrightarrows f$$",
    description: "Ekuikontinu = untuk setiap $\\varepsilon$ ada $\\delta$ universal.",
    example: "Fungsi Lipschitz dengan konstanta terbatas membentuk himpunan relatif kompak."
  },
  {
    name: "Teorema Titik Tetap Banach",
    tag: ["Analisis"],
    meta: "Stefan Banach (1922)",
    statement: "Kontraksi pada ruang metrik lengkap memiliki tepat satu titik tetap.",
    formula: "$$d(f(x), f(y)) \\le k\\, d(x, y),\\ 0 \\le k < 1 \\Rightarrow \\exists! x^*: f(x^*) = x^*$$",
    description: "$f$ = kontraksi pada ruang metrik lengkap.",
    example: "$f(x) = \\frac{x}{2}$ pada $[0, 1]$: titik tetap $x^* = 0$."
  },
  {
    name: "Teorema Pemetaan Terbuka",
    tag: ["Analisis"],
    meta: "Juliusz Schauder (1930)",
    statement: "Operator linear kontinu surjektif antara ruang Banach selalu memetakan himpunan terbuka ke himpunan terbuka.",
    formula: "$$T: X \\to Y \\text{ surjektif kontinu} \\Rightarrow T(U) \\text{ terbuka}$$",
    description: "$T$ = operator linear kontinu antar ruang Banach.",
    example: "Digunakan untuk membuktikan Teorema Fungsi Invers pada ruang Banach."
  },
  {
    name: "Teorema Kategori Baire",
    tag: ["Analisis"],
    meta: "René Baire (1899)",
    statement: "Ruang metrik lengkap tidak dapat ditulis sebagai gabungan tercacah himpunan berhingga tertutup dengan interior kosong.",
    formula: "$$X = \\bigcup_{n} F_n,\\ F_n \\text{ tertutup tanpa interior} \\Rightarrow \\text{kontradiksi}$$",
    description: "$X$ = ruang metrik lengkap.",
    example: "$\\mathbb{R}$ tidak dapat ditulis sebagai gabungan tercacah himpunan tanpa interior."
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
    name: "Teorema Dirichlet Deret Aritmetika Prima",
    tag: ["Teori Bilangan"],
    meta: "Peter Gustav Lejeune Dirichlet (1837)",
    statement: "Setiap barisan aritmetika dengan beda dan suku awal saling prima memuat tak hingga banyak bilangan prima.",
    formula: "$$\\gcd(a, d) = 1 \\Rightarrow \\{a + nd : n \\ge 0\\} \\text{ memuat tak hingga prima}$$",
    description: "$a, d$ = suku awal dan beda barisan.",
    example: "$a = 3$, $d = 4$: prima $3, 7, 11, 19, 23, \\ldots$ tak hingga."
  },
  {
    name: "Teorema Bilangan Prima (PNT)",
    tag: ["Teori Bilangan"],
    meta: "Hadamard & de la Vallée Poussin (1896)",
    statement: "Banyaknya bilangan prima sampai $x$ asimtotik dengan $x / \\ln x$.",
    formula: "$$\\pi(x) \\sim \\frac{x}{\\ln x}$$",
    description: "$\\pi(x)$ = banyak bilangan prima $\\le x$.",
    example: "$\\pi(1000) = 168 \\approx 1000/\\ln 1000 \\approx 145$."
  },
  {
    name: "Lemma Euclid",
    tag: ["Teori Bilangan"],
    meta: "Euclid (~300 SM)",
    statement: "Jika bilangan prima membagi hasil kali dua bilangan bulat, maka ia membagi salah satu faktornya.",
    formula: "$$p \\mid ab \\Rightarrow p \\mid a \\text{ atau } p \\mid b$$",
    description: "$p$ = bilangan prima; $a, b \\in \\mathbb{Z}$.",
    example: "$7 \\mid 21 \\cdot 3$, dan $7 \\mid 21$."
  },
  {
    name: "Postulat Bertrand",
    tag: ["Teori Bilangan"],
    meta: "Joseph Bertrand (1845), Chebyshev (1852)",
    statement: "Untuk setiap $n > 1$, selalu ada bilangan prima di antara $n$ dan $2n$.",
    formula: "$$\\forall\\, n > 1,\\ \\exists\\, p \\text{ prima}: n < p < 2n$$",
    description: "Berlaku untuk semua bilangan bulat $n > 1$.",
    example: "$n = 10$: prima $11, 13, 17, 19$ ada di antara $10$ dan $20$."
  },
  {
    name: "Teorema Empat Kuadrat Lagrange",
    tag: ["Teori Bilangan"],
    meta: "Joseph-Louis Lagrange (1770)",
    statement: "Setiap bilangan bulat non-negatif dapat dinyatakan sebagai jumlah empat kuadrat bilangan bulat.",
    formula: "$$n = a^2 + b^2 + c^2 + d^2$$",
    description: "$a, b, c, d \\in \\mathbb{Z}$; $n \\ge 0$.",
    example: "$23 = 9 + 9 + 4 + 1 = 3^2 + 3^2 + 2^2 + 1^2$."
  },
  {
    name: "Hukum Resiproksitas Kuadrat",
    tag: ["Teori Bilangan"],
    meta: "Gauss (1796)",
    statement: "Keterbagian kuadratik antara dua bilangan prima ganjil bersifat simetris kecuali keduanya kongruen $3 \\bmod 4$.",
    formula: "$$\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{(p-1)(q-1)}{4}}$$",
    description: "$p, q$ = bilangan prima ganjil berbeda; $(\\cdot/\\cdot)$ = simbol Legendre.",
    example: "$p=3, q=7$: $(3/7) = -1$ dan $(7/3) = 1$, hasil kali $= -1$."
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
    name: "Hukum Probabilitas Total",
    tag: ["Probabilitas"],
    meta: "Probabilitas dasar",
    statement: "Probabilitas suatu kejadian sama dengan jumlah probabilitas bersyaratnya terhadap partisi ruang sampel.",
    formula: "$$P(A) = \\sum_i P(A \\mid B_i)\\, P(B_i)$$",
    description: "$\\{B_i\\}$ = partisi ruang sampel; $A$ = kejadian sebarang.",
    example: "$P(B_1) = 0{,}4$, $P(B_2) = 0{,}6$, $P(A|B_1) = 0{,}5$, $P(A|B_2) = 0{,}3$ → $P(A) = 0{,}38$."
  },
  {
    name: "Teorema De Moivre-Laplace",
    tag: ["Probabilitas"],
    meta: "Abraham de Moivre (1733), Pierre-Simon Laplace (1812)",
    statement: "Distribusi binomial dengan $n$ besar mendekati distribusi normal.",
    formula: "$$\\frac{X - np}{\\sqrt{np(1-p)}} \\xrightarrow{d} N(0,1)$$",
    description: "$X \\sim \\mathrm{Bin}(n, p)$; $n \\to \\infty$.",
    example: "$n = 100$, $p = 0{,}5$: $X$ mendekati $N(50, 25)$."
  },
  {
    name: "Hukum Bilangan Besar Kuat",
    tag: ["Probabilitas"],
    meta: "Émile Borel (1909), Andrey Kolmogorov (1933)",
    statement: "Rata-rata sampel konvergen hampir pasti ke rata-rata populasi.",
    formula: "$$\\bar{X}_n \\xrightarrow{a.s.} \\mu$$",
    description: "$\\bar{X}_n$ = rata-rata $n$ sampel i.i.d.; $\\mu = E[X_1]$.",
    example: "Lempar koin: proporsi gambar $\\to 0{,}5$ hampir pasti."
  },
  {
    name: "Teorema Ergodic",
    tag: ["Probabilitas"],
    meta: "George David Birkhoff (1931)",
    statement: "Rata-rata waktu dari sistem ergodik sama dengan rata-rata ruangnya.",
    formula: "$$\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=0}^{n-1} f(T^k x) = \\int f\\, d\\mu$$",
    description: "$T$ = transformasi ergodik; $\\mu$ = ukuran invarian.",
    example: "Rata-rata waktu orbit pada sistem dinamik ergodik sama dengan rata-rata ruang."
  },
  {
    name: "Teorema Rao-Blackwell",
    tag: ["Statistika"],
    meta: "C.R. Rao (1945), David Blackwell (1947)",
    statement: "Pengondisian estimator tak bias terhadap statistik cukup menghasilkan estimator tak bias dengan variansi lebih kecil atau sama.",
    formula: "$$\\mathrm{Var}(E[\\hat{\\theta} \\mid T]) \\le \\mathrm{Var}(\\hat{\\theta})$$",
    description: "$\\hat{\\theta}$ = estimator tak bias; $T$ = statistik cukup.",
    example: "Rata-rata sampel lebih efisien daripada satu observasi tunggal."
  },
  {
    name: "Ketidaksamaan Cramér-Rao",
    tag: ["Statistika"],
    meta: "Harald Cramér (1946), Calyampudi Radhakrishna Rao (1945)",
    statement: "Variansi estimator tak bias dibatasi dari bawah oleh kebalikan informasi Fisher.",
    formula: "$$\\mathrm{Var}(\\hat{\\theta}) \\ge \\frac{1}{I(\\theta)}$$",
    description: "$I(\\theta)$ = informasi Fisher; $\\hat{\\theta}$ = estimator tak bias.",
    example: "Untuk distribusi normal, batas Cramér-Rao dicapai oleh rata-rata sampel."
  },
  {
    name: "Teorema Glivenko-Cantelli",
    tag: ["Statistika"],
    meta: "Valery Glivenko (1933), Francesco Cantelli (1933)",
    statement: "Fungsi distribusi empirik konvergen seragam ke fungsi distribusi populasi.",
    formula: "$$\\sup_x |F_n(x) - F(x)| \\xrightarrow{a.s.} 0$$",
    description: "$F_n$ = fungsi distribusi empirik dari $n$ sampel; $F$ = distribusi populasi.",
    example: "Histogram dari sampel besar menyerupai distribusi aslinya."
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
    name: "Teorema Multinomial",
    tag: ["Kombinatorika"],
    meta: "Kombinatorika klasik",
    statement: "Ekspansi pangkat jumlah banyak suku menggunakan koefisien multinomial.",
    formula: "$$(x_1 + \\cdots + x_k)^n = \\sum_{n_1 + \\cdots + n_k = n} \\binom{n}{n_1, \\ldots, n_k} \\prod x_i^{n_i}$$",
    description: "$\\binom{n}{n_1, \\ldots, n_k} = \\frac{n!}{n_1! \\cdots n_k!}$.",
    example: "$(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$."
  },
  {
    name: "Prinsip Inklusi-Eksklusi",
    tag: ["Kombinatorika"],
    meta: "Abraham de Moivre (1718)",
    statement: "Kardinalitas gabungan himpunan dihitung dengan menambah dan mengurangi irisan secara bergantian.",
    formula: "$$\\left|\\bigcup A_i\\right| = \\sum |A_i| - \\sum |A_i \\cap A_j| + \\sum |A_i \\cap A_j \\cap A_k| - \\cdots$$",
    description: "$A_1, \\ldots, A_n$ = himpunan hingga.",
    example: "$|A \\cup B| = |A| + |B| - |A \\cap B|$."
  },
  {
    name: "Bilangan Catalan",
    tag: ["Kombinatorika"],
    meta: "Eugène Charles Catalan (1838)",
    statement: "Banyaknya struktur kombinatorial tertentu (kurung seimbang, pohon biner, triangulasi) diberikan oleh bilangan Catalan.",
    formula: "$$C_n = \\frac{1}{n+1}\\binom{2n}{n}$$",
    description: "$C_n$ = bilangan Catalan ke-$n$.",
    example: "$C_3 = 5$: banyak cara mengurung $4$ faktor."
  },
  {
    name: "Bilangan Stirling Jenis Kedua",
    tag: ["Kombinatorika"],
    meta: "James Stirling (1730)",
    statement: "Banyaknya cara membagi $n$ objek berbeda ke dalam $k$ blok tak kosong.",
    formula: "$$S(n, k) = \\frac{1}{k!} \\sum_{j=0}^{k} (-1)^{k-j} \\binom{k}{j} j^n$$",
    description: "$S(n,k)$ = bilangan Stirling jenis kedua.",
    example: "$S(3, 2) = 3$: tiga cara membagi $\\{a,b,c\\}$ menjadi dua blok."
  },
  {
    name: "Teorema Erdős–Szekeres",
    tag: ["Kombinatorika"],
    meta: "Paul Erdős & George Szekeres (1935)",
    statement: "Setiap barisan bilangan real dengan panjang minimal $(r-1)(s-1)+1$ memuat subbarisan naik panjang $r$ atau subbarisan turun panjang $s$.",
    formula: "$$n \\ge (r-1)(s-1)+1$$",
    description: "$n$ = panjang barisan; $r, s$ = target panjang subbarisan.",
    example: "$r = s = 3$: setiap barisan $5$ bilangan memuat subbarisan naik atau turun panjang $3$."
  },
  {
    name: "Teorema Van der Waerden",
    tag: ["Kombinatorika"],
    meta: "Bartel Leendert van der Waerden (1927)",
    statement: "Untuk setiap $k, r$, terdapat $N$ sehingga setiap pewarnaan $r$ warna pada $\\{1, \\ldots, N\\}$ memuat barisan aritmetika panjang $k$ monokrom.",
    formula: "$$\\forall k, r\\ \\exists N: W(k, r) \\le N$$",
    description: "$W(k, r)$ = bilangan van der Waerden.",
    example: "$W(3, 2) = 9$: setiap pewarnaan $2$ warna pada $\\{1,\\ldots,9\\}$ memuat AP panjang $3$."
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
    name: "Lemma Urysohn",
    tag: ["Topologi"],
    meta: "Pavel Urysohn (1925)",
    statement: "Pada ruang normal, dua himpunan tertutup terpisah dapat dipisahkan oleh fungsi kontinu bernilai $[0,1]$.",
    formula: "$$A, B \\text{ tertutup terpisah} \\Rightarrow \\exists f: X \\to [0,1],\\ f|_A = 0,\\ f|_B = 1$$",
    description: "$X$ = ruang topologi normal; $A, B \\subseteq X$ tertutup terpisah.",
    example: "Dipakai untuk membuktikan Teorema Perluasan Tietze."
  },
  {
    name: "Teorema Perluasan Tietze",
    tag: ["Topologi"],
    meta: "Heinrich Tietze (1915)",
    statement: "Fungsi kontinu pada subhimpunan tertutup ruang normal dapat diperluas menjadi fungsi kontinu pada seluruh ruang.",
    formula: "$$f: A \\to \\mathbb{R} \\text{ kontinu} \\Rightarrow \\exists F: X \\to \\mathbb{R},\\ F|_A = f$$",
    description: "$A \\subseteq X$ tertutup; $X$ normal.",
    example: "Fungsi kontinu pada lingkaran satuan dapat diperluas ke cakram tertutup."
  },
  {
    name: "Teorema Tychonoff",
    tag: ["Topologi"],
    meta: "Andrey Tychonoff (1930)",
    statement: "Produk sebarang dari ruang kompak (dengan topologi produk) tetap kompak.",
    formula: "$$\\{X_i\\}_{i \\in I} \\text{ kompak} \\Rightarrow \\prod_i X_i \\text{ kompak}$$",
    description: "$I$ = himpunan indeks sebarang.",
    example: "$[0,1]^{\\mathbb{N}}$ kompak menurut Tychonoff."
  },
  {
    name: "Teorema Borsuk-Ulam",
    tag: ["Topologi"],
    meta: "Karol Borsuk & Stanisław Ulam (1933)",
    statement: "Setiap fungsi kontinu dari bola $S^n$ ke $\\mathbb{R}^n$ memiliki pasangan titik antipodal dengan nilai sama.",
    formula: "$$f: S^n \\to \\mathbb{R}^n \\Rightarrow \\exists x: f(x) = f(-x)$$",
    description: "$S^n$ = bola satuan di $\\mathbb{R}^{n+1}$.",
    example: "Selalu ada dua titik antipodal di Bumi dengan suhu dan tekanan sama."
  },
  {
    name: "Teorema Kurva Jordan",
    tag: ["Topologi"],
    meta: "Camille Jordan (1887)",
    statement: "Kurva tertutup sederhana di bidang membagi bidang menjadi tepat dua daerah: dalam dan luar.",
    formula: "$$\\gamma \\text{ kurva Jordan} \\Rightarrow \\mathbb{R}^2 \\setminus \\gamma \\text{ punya 2 komponen}$$",
    description: "$\\gamma$ = kurva tertutup sederhana di $\\mathbb{R}^2$.",
    example: "Lingkaran membagi bidang menjadi dalam dan luar."
  },
  {
    name: "Teorema Poincaré Bidang",
    tag: ["Topologi"],
    meta: "Henri Poincaré (1885)",
    statement: "Setiap homeomorfisme bidang yang mempertahankan orientasi dan memiliki titik periodik pasti memiliki titik tetap.",
    formula: "$$f: \\mathbb{R}^2 \\to \\mathbb{R}^2 \\text{ homeo}^+,\\ \\exists\\ \\text{titik periodik} \\Rightarrow \\exists\\ \\text{titik tetap}$$",
    description: "$f$ = homeomorfisme bidang berorientasi positif.",
    example: "Rotasi kecil memiliki titik tetap di pusat rotasi."
  },
  {
    name: "Teorema Titik Tetap Lefschetz",
    tag: ["Topologi"],
    meta: "Solomon Lefschetz (1926)",
    statement: "Jika bilangan Lefschetz tidak nol, maka fungsi kontinu memiliki titik tetap.",
    formula: "$$L(f) = \\sum_k (-1)^k \\mathrm{tr}(f_*: H_k \\to H_k) \\neq 0 \\Rightarrow \\exists\\ \\text{titik tetap}$$",
    description: "$f_*$ = aksi pada homologi; $L(f)$ = bilangan Lefschetz.",
    example: "Peta identitas memiliki $L = \\chi$ (karakteristik Euler), pasti ada titik tetap."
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
    name: "Teorema Kelengkapan Gödel",
    tag: ["Logika"],
    meta: "Kurt Gödel (1929)",
    statement: "Setiap formula valid dalam logika orde pertama dapat dibuktikan dari aksioma.",
    formula: "$$\\models \\varphi \\Rightarrow \\vdash \\varphi$$",
    description: "Berlaku untuk logika orde pertama klasik.",
    example: "Semua tautologi orde pertama dapat dibuktikan secara formal."
  },
  {
    name: "Teorema Kompakness",
    tag: ["Logika"],
    meta: "Anatolii Mal'tsev (1936)",
    statement: "Himpunan formula orde pertama memiliki model jika dan hanya jika setiap subhimpunan hingga memilikinya.",
    formula: "$$\\Gamma \\text{ punya model} \\iff \\forall\\, \\Gamma_0 \\subseteq_{\\text{fin}} \\Gamma,\\ \\Gamma_0 \\text{ punya model}$$",
    description: "$\\Gamma$ = himpunan formula orde pertama.",
    example: "Aksioma medan berkarakteristik $p$ untuk semua $p$ konsisten hingga, tetapi tidak memiliki model hingga."
  },
  {
    name: "Teorema Löwenheim-Skolem",
    tag: ["Logika"],
    meta: "Leopold Löwenheim (1915), Thoralf Skolem (1920)",
    statement: "Teori orde pertama dengan model tak hingga memiliki model berhingga tercacah.",
    formula: "$$|\\mathcal{M}| = \\infty \\Rightarrow \\exists\\ \\mathcal{N} \\models T,\\ |N| = \\aleph_0$$",
    description: "$T$ = teori orde pertama dengan model tak hingga.",
    example: "Aritmetika Peano memiliki model tak tercacah (paradoks Skolem)."
  },
  {
    name: "Tesis Church-Turing",
    tag: ["Logika"],
    meta: "Alonzo Church & Alan Turing (1936)",
    statement: "Setiap fungsi yang dapat dihitung secara efektif dapat dihitung oleh mesin Turing.",
    formula: "$$\\text{fungsi efektif} \\equiv \\text{fungsi komputabel Turing}$$",
    description: "Tesis, bukan teorema—tidak dapat dibuktikan tetapi didukung semua model komputasi setara.",
    example: "Bahasa pemrograman apa pun setara dengan mesin Turing secara komputasi."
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
    name: "Teorema Schröder-Bernstein",
    tag: ["Himpunan"],
    meta: "Ernst Schröder (1898), Felix Bernstein (1898)",
    statement: "Jika ada injeksi dari $A$ ke $B$ dan dari $B$ ke $A$, maka $A$ dan $B$ berkardinalitas sama.",
    formula: "$$|A| \\le |B| \\wedge |B| \\le |A| \\Rightarrow |A| = |B|$$",
    description: "$A, B$ = himpunan sebarang.",
    example: "$|\\mathbb{N}| = |\\mathbb{Z}|$ karena ada injeksi dua arah."
  },
  {
    name: "Paradoks Russell",
    tag: ["Himpunan"],
    meta: "Bertrand Russell (1901)",
    statement: "Himpunan semua himpunan yang tidak memuat dirinya sendiri menimbulkan kontradiksi dalam teori himpunan naif.",
    formula: "$$R = \\{x : x \\notin x\\} \\Rightarrow R \\in R \\iff R \\notin R$$",
    description: "$R$ = himpunan yang didefinisikan—tidak dapat dibentuk dalam teori himpunan aksiomatik.",
    example: "Motivasi lahirnya aksiomatisasi Zermelo-Fraenkel."
  },
  {
    name: "Teorema Empat Warna",
    tag: ["Graf"],
    meta: "Appel & Haken (1976)",
    statement: "Setiap peta planar dapat diwarnai dengan paling banyak empat warna sehingga tidak ada dua wilayah berbatasan berwarna sama.",
    formula: "$$\\chi(G) \\le 4, \\quad G \\text{ planar}$$",
    description: "$\\chi(G)$ = bilangan kromatik graf planar $G$.",
    example: "Peta negara-negara dapat diwarnai dengan 4 warna tanpa dua negara bertetangga berwarna sama."
  },
  {
    name: "Teorema Euler untuk Graf",
    tag: ["Graf"],
    meta: "Leonhard Euler (1736)",
    statement: "Graf terhubung memiliki lintasan Euler jika dan hanya jika memiliki paling banyak dua simpul berderajat ganjil.",
    formula: "$$\\exists\\ \\text{jejak Euler} \\iff |\\{v : \\deg(v)\\ \\text{ganjil}\\}| \\le 2$$",
    description: "Graf terhubung; derajat = banyak sisi yang bersentuhan dengan simpul.",
    example: "Jembatan Königsberg tidak memiliki lintasan Euler."
  },
  {
    name: "Teorema Kuratowski",
    tag: ["Graf"],
    meta: "Kazimierz Kuratowski (1930)",
    statement: "Graf planar jika dan hanya jika tidak memuat subdivisi dari $K_5$ atau $K_{3,3}$.",
    formula: "$$G \\text{ planar} \\iff G \\not\\supseteq K_5,\\ K_{3,3}$$",
    description: "$K_5$ = graf lengkap $5$ simpul; $K_{3,3}$ = graf bipartit lengkap $3+3$.",
    example: "$K_5$ tidak planar karena melanggar karakterisasi Kuratowski."
  },
  {
    name: "Teorema Turán",
    tag: ["Graf"],
    meta: "Pál Turán (1941)",
    statement: "Graf dengan $n$ simpul tanpa $K_{r+1}$ memiliki paling banyak sisi sesuai graf Turán.",
    formula: "$$|E| \\le \\left(1 - \\frac{1}{r}\\right)\\frac{n^2}{2}$$",
    description: "$n$ = banyak simpul; graf bebas $K_{r+1}$.",
    example: "$r = 2$: graf bebas segitiga memiliki $\\le n^2/4$ sisi."
  },
  {
    name: "Formula Cayley untuk Pohon",
    tag: ["Graf"],
    meta: "Arthur Cayley (1889)",
    statement: "Banyaknya pohon berlabel pada $n$ simpul adalah $n^{n-2}$.",
    formula: "$$\\#\\text{pohon} = n^{n-2}$$",
    description: "$n$ = banyak simpul berlabel.",
    example: "$n = 4$: ada $4^2 = 16$ pohon berlabel berbeda."
  },
  {
    name: "Hukum Sinus",
    tag: ["Trigonometri"],
    meta: "Trigonometri klasik",
    statement: "Perbandingan panjang sisi dan sinus sudut di hadapannya selalu sama di setiap segitiga.",
    formula: "$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$",
    description: "$a, b, c$ = sisi; $A, B, C$ = sudut di hadapannya; $R$ = jari-jari lingkaran luar.",
    example: "$A = 30^\\circ$, $a = 5$ → $2R = 10$, $R = 5$."
  },
  {
    name: "Hukum Kosinus",
    tag: ["Trigonometri"],
    meta: "Trigonometri klasik",
    statement: "Kuadrat sisi segitiga dihitung dari dua sisi lain dan kosinus sudut di antaranya.",
    formula: "$$c^2 = a^2 + b^2 - 2ab\\cos C$$",
    description: "$a, b, c$ = sisi; $C$ = sudut antara sisi $a$ dan $b$.",
    example: "$a = 5$, $b = 7$, $C = 60^\\circ$: $c^2 = 25 + 49 - 35 = 39$."
  },
  {
    name: "Formula Heron Trigonometri",
    tag: ["Trigonometri"],
    meta: "Trigonometri klasik",
    statement: "Luas segitiga dapat dihitung dari dua sisi dan sudut apitnya.",
    formula: "$$L = \\tfrac{1}{2}ab \\sin C$$",
    description: "$a, b$ = dua sisi; $C$ = sudut apit.",
    example: "$a = 6$, $b = 8$, $C = 30^\\circ$: $L = 24 \\cdot 0{,}5 = 12$."
  },
  {
    name: "Identitas Sudut Ganda",
    tag: ["Trigonometri"],
    meta: "Trigonometri klasik",
    statement: "Sinus dan kosinus sudut ganda dinyatakan dalam sinus dan kosinus sudut tunggal.",
    formula: "$$\\sin 2x = 2\\sin x\\cos x, \\quad \\cos 2x = \\cos^2 x - \\sin^2 x$$",
    description: "$x$ = sudut sebarang.",
    example: "$x = 30^\\circ$: $\\sin 60^\\circ = 2 \\cdot \\tfrac{1}{2} \\cdot \\tfrac{\\sqrt{3}}{2} = \\tfrac{\\sqrt{3}}{2}$."
  },
  {
    name: "Formula Prosthaphaeresis",
    tag: ["Trigonometri"],
    meta: "Trigonometri klasik",
    statement: "Hasil kali sinus dan kosinus dapat diubah menjadi jumlah atau selisih sinus dan kosinus.",
    formula: "$$\\sin A \\cos B = \\tfrac{1}{2}[\\sin(A+B) + \\sin(A-B)]$$",
    description: "$A, B$ = sudut sebarang.",
    example: "$\\sin 40^\\circ \\cos 20^\\circ = \\tfrac{1}{2}(\\sin 60^\\circ + \\sin 20^\\circ)$."
  },
  {
    name: "Teorema Eksistensi-Unik Picard-Lindelöf",
    tag: ["Persamaan Diferensial"],
    meta: "Émile Picard (1890), Ernst Lindelöf (1894)",
    statement: "Persamaan diferensial biasa dengan fungsi Lipschitz memiliki solusi unik lokal.",
    formula: "$$y' = f(t, y),\\ y(t_0) = y_0 \\Rightarrow \\exists!\\ y(t) \\text{ lokal}$$",
    description: "$f$ kontinu dan Lipschitz terhadap $y$ di sekitar $(t_0, y_0)$.",
    example: "$y' = y$, $y(0) = 1$: solusi unik $y = e^t$."
  },
  {
    name: "Teorema Peano",
    tag: ["Persamaan Diferensial"],
    meta: "Giuseppe Peano (1886)",
    statement: "Persamaan diferensial biasa dengan fungsi kontinu memiliki setidaknya satu solusi lokal.",
    formula: "$$y' = f(t, y) \\text{ kontinu} \\Rightarrow \\exists\\ y(t) \\text{ lokal}$$",
    description: "$f$ kontinu; solusi belum tentu unik.",
    example: "$y' = \\sqrt{|y|}$, $y(0) = 0$ memiliki banyak solusi."
  },
  {
    name: "Persamaan Karakteristik PD Linear",
    tag: ["Persamaan Diferensial"],
    meta: "Leonhard Euler (1743)",
    statement: "Solusi PD linear homogen berkoefisien konstan ditentukan oleh akar polinomial karakteristiknya.",
    formula: "$$a_n y^{(n)} + \\cdots + a_0 y = 0 \\to a_n r^n + \\cdots + a_0 = 0$$",
    description: "$r$ = akar karakteristik; solusi berbentuk $e^{rt}$ (atau variasinya).",
    example: "$y'' - y = 0$: $r^2 - 1 = 0$ → $y = C_1 e^t + C_2 e^{-t}$."
  },
  {
    name: "Transformasi Laplace",
    tag: ["Persamaan Diferensial"],
    meta: "Pierre-Simon Laplace (1782)",
    statement: "Transformasi Laplace mengubah PD linear menjadi persamaan aljabar di domain-$s$.",
    formula: "$$\\mathcal{L}\\{f\\}(s) = \\int_0^\\infty f(t) e^{-st}\\, dt$$",
    description: "$s$ = variabel kompleks; $f$ = fungsi waktu.",
    example: "$\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s-a}$, $s > a$."
  },
  {
    name: "Teori Sturm-Liouville",
    tag: ["Persamaan Diferensial"],
    meta: "Jacques Charles François Sturm & Joseph Liouville (1836)",
    statement: "Masalah eigen Sturm-Liouville menghasilkan nilai eigen real dan fungsi eigen ortogonal.",
    formula: "$$-(p y')' + q y = \\lambda w y$$",
    description: "$p > 0$, $w > 0$ = bobot; $\\lambda$ = nilai eigen.",
    example: "$y'' + \\lambda y = 0$ pada $[0, \\pi]$ dengan $y(0) = y(\\pi) = 0$ → $\\lambda = n^2$."
  },
  {
    name: "Metode Frobenius",
    tag: ["Persamaan Diferensial"],
    meta: "Georg Frobenius (1873)",
    statement: "Solusi PD linear di sekitar titik singular reguler dapat dinyatakan sebagai deret pangkat tergeneralisasi.",
    formula: "$$y(x) = \\sum_{n=0}^{\\infty} a_n x^{n+r}$$",
    description: "$r$ = akar persamaan indicial; $x = 0$ titik singular reguler.",
    example: "Persamaan Bessel $x^2 y'' + x y' + (x^2 - \\nu^2)y = 0$ diselesaikan dengan metode ini."
  },
  {
    name: "Persamaan Panas",
    tag: ["Persamaan Diferensial"],
    meta: "Joseph Fourier (1822)",
    statement: "Laju perubahan suhu sebanding dengan Laplacian suhu (difusi kalor).",
    formula: "$$\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u$$",
    description: "$u$ = suhu; $\\alpha$ = difusivitas termal.",
    example: "Batang satu dimensi: $u_t = \\alpha u_{xx}$."
  },
  {
    name: "Persamaan Gelombang",
    tag: ["Persamaan Diferensial"],
    meta: "Jean le Rond d'Alembert (1747)",
    statement: "Perpindahan gelombang memenuhi persamaan diferensial parsial orde dua dengan kecepatan perambatan tetap.",
    formula: "$$u_{tt} = c^2 \\nabla^2 u$$",
    description: "$u$ = simpangan gelombang; $c$ = kecepatan rambat.",
    example: "Dawai: $u_{tt} = c^2 u_{xx}$ → solusi d'Alembert $u = f(x - ct) + g(x + ct)$."
  },
  {
    name: "Teorema Noether",
    tag: ["Fisika Matematika"],
    meta: "Emmy Noether (1918)",
    statement: "Setiap simetri kontinu dari aksi menghasilkan kuantitas yang kekal.",
    formula: "$$\\delta S = 0 \\text{ di bawah simetri} \\Rightarrow \\exists\\ \\text{besaran kekal}$$",
    description: "$S$ = aksi fungsional; simetri = grup Lie berdimensi hingga.",
    example: "Simetri translasi waktu → kekekalan energi; translasi ruang → kekekalan momentum."
  },
  {
    name: "Persamaan Navier-Stokes",
    tag: ["Fisika Matematika"],
    meta: "Claude-Louis Navier (1822), George Gabriel Stokes (1845)",
    statement: "Gerak fluida kental tak termampatkan memenuhi persamaan momentum dengan suku viskos.",
    formula: "$$\\rho\\left(\\frac{\\partial \\mathbf{u}}{\\partial t} + (\\mathbf{u}\\cdot\\nabla)\\mathbf{u}\\right) = -\\nabla p + \\mu \\nabla^2 \\mathbf{u} + \\mathbf{f}$$",
    description: "$\\mathbf{u}$ = kecepatan; $p$ = tekanan; $\\rho$ = densitas; $\\mu$ = viskositas.",
    example: "Aliran air dalam pipa diselesaikan dengan Navier-Stokes."
  },
  {
    name: "Persamaan Schrödinger",
    tag: ["Fisika Matematika"],
    meta: "Erwin Schrödinger (1926)",
    statement: "Evolusi fungsi gelombang kuantum memenuhi persamaan diferensial parsial linear.",
    formula: "$$i\\hbar\\frac{\\partial \\psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi$$",
    description: "$\\psi$ = fungsi gelombang; $\\hbar$ = konstanta Planck terreduksi; $V$ = potensial.",
    example: "Partikel bebas: solusi berbentuk gelombang bidang $e^{i(kx - \\omega t)}$."
  },
  {
    name: "Hukum Gauss (Elektrostatika)",
    tag: ["Fisika Matematika"],
    meta: "Carl Friedrich Gauss (1835)",
    statement: "Fluks medan listrik melalui permukaan tertutup sebanding dengan muatan total di dalamnya.",
    formula: "$$\\oiint_{\\partial V} \\mathbf{E}\\cdot d\\mathbf{S} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$$",
    description: "$\\mathbf{E}$ = medan listrik; $Q_{\\text{enc}}$ = muatan tertutup; $\\varepsilon_0$ = permitivitas vakum.",
    example: "Bola bermuatan $Q$: medan di luar $E = Q/(4\\pi\\varepsilon_0 r^2)$."
  },
  {
    name: "Hukum Ampère",
    tag: ["Fisika Matematika"],
    meta: "André-Marie Ampère (1826)",
    statement: "Integral medan magnet sekitar loop sebanding dengan arus yang dilingkupinya.",
    formula: "$$\\oint_{\\partial S} \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0 I_{\\text{enc}}$$",
    description: "$\\mathbf{B}$ = medan magnet; $I_{\\text{enc}}$ = arus tertutup; $\\mu_0$ = permeabilitas vakum.",
    example: "Kawat lurus berarus $I$: $B = \\mu_0 I / (2\\pi r)$."
  },
  {
    name: "Hukum Faraday",
    tag: ["Fisika Matematika"],
    meta: "Michael Faraday (1831)",
    statement: "GGL induksi sebanding dengan laju perubahan fluks magnetik.",
    formula: "$$\\mathcal{E} = -\\frac{d\\Phi_B}{dt}$$",
    description: "$\\mathcal{E}$ = GGL induksi; $\\Phi_B$ = fluks magnetik.",
    example: "Memutar loop dalam medan magnet menghasilkan arus induksi."
  },
  {
    name: "Teorema Poynting",
    tag: ["Fisika Matematika"],
    meta: "John Henry Poynting (1884)",
    statement: "Laju perpindahan energi elektromagnetik dinyatakan oleh vektor Poynting yang merupakan hasil silang $\\mathbf{E}$ dan $\\mathbf{H}$.",
    formula: "$$\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$$",
    description: "$\\mathbf{S}$ = vektor Poynting (daya per satuan luas); $\\mathbf{E}, \\mathbf{H}$ = medan listrik dan magnet.",
    example: "Gelombang bidang dalam vakum: $|\\mathbf{S}| = \\frac{|\\mathbf{E}|^2}{\\mu_0 c}$."
  },
  {
    name: "Teorema Helmholtz",
    tag: ["Fisika Matematika"],
    meta: "Hermann von Helmholtz (1858)",
    statement: "Medan vektor halus di $\\mathbb{R}^3$ dapat diuraikan menjadi komponen tak berotasi dan komponen solenoid.",
    formula: "$$\\mathbf{F} = -\\nabla \\phi + \\nabla \\times \\mathbf{A}$$",
    description: "$\\phi$ = potensial skalar; $\\mathbf{A}$ = potensial vektor.",
    example: "Medan listrik statis = gradien potensial; medan magnet = curl potensial vektor."
  },
  {
    name: "Teorema Newton Binomial Umum",
    tag: ["Aljabar"],
    meta: "Isaac Newton (1665)",
    statement: "Untuk eksponen real sebarang, $(1+x)^\\alpha$ dapat diekspansi menjadi deret tak hingga dengan koefisien binomial tergeneralisasi.",
    formula: "$$(1+x)^\\alpha = \\sum_{k=0}^{\\infty} \\binom{\\alpha}{k} x^k$$",
    description: "$\\binom{\\alpha}{k} = \\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-k+1)}{k!}$; berlaku untuk $|x| < 1$.",
    example: "$\\sqrt{1+x} = 1 + \\frac{1}{2}x - \\frac{1}{8}x^2 + \\cdots$"
  },
  {
    name: "Ketidaksamaan Weitzenböck",
    tag: ["Geometri"],
    meta: "Roland Weitzenböck (1919)",
    statement: "Untuk segitiga dengan luas $L$ dan sisi $a, b, c$, berlaku ketidaksamaan yang menghubungkan jumlah kuadrat sisi dengan luas.",
    formula: "$$a^2 + b^2 + c^2 \\ge 4\\sqrt{3}\\, L$$",
    description: "Kesamaan berlaku untuk segitiga sama sisi.",
    example: "Segitiga sama sisi sisi $1$: $3 \\ge 4\\sqrt{3} \\cdot \\sqrt{3}/4 = 3$."
  },
  {
    name: "Teorema Viviani",
    tag: ["Geometri"],
    meta: "Vincenzo Viviani (1659)",
    statement: "Jumlah jarak dari titik sebarang di dalam segitiga sama sisi ke ketiga sisinya sama dengan tinggi segitiga.",
    formula: "$$d_1 + d_2 + d_3 = h$$",
    description: "$d_i$ = jarak titik ke sisi-$i$; $h$ = tinggi segitiga sama sisi.",
    example: "Segitiga sama sisi tinggi $6$: jumlah jarak dari titik manapun $= 6$."
  },
  {
    name: "Teorema Empat Titik Siklik",
    tag: ["Geometri"],
    meta: "Geometri klasik",
    statement: "Empat titik berada pada satu lingkaran jika dan hanya jika sudut-sudut yang menghadap sisi yang sama sama besar atau berjumlah $180^\\circ$.",
    formula: "$$A, B, C, D \\text{ siklik} \\iff \\angle ACB = \\angle ADB \\text{ atau } \\angle A + \\angle C = 180^\\circ$$",
    description: "$A, B, C, D$ = empat titik di bidang.",
    example: "Persegi panjang selalu memiliki lingkaran luar."
  },
  {
    name: "Teorema Simetri Kubik",
    tag: ["Aljabar"],
    meta: "Aljabar klasik",
    statement: "Diskriminan kubik menentukan sifat akar: positif (tiga akar real berbeda), nol (akar ganda), negatif (satu akar real, dua kompleks).",
    formula: "$$\\Delta = 18abcd - 4b^3d + b^2c^2 - 4ac^3 - 27a^2d^2$$",
    description: "$a, b, c, d$ = koefisien $ax^3 + bx^2 + cx + d = 0$.",
    example: "$x^3 - 3x + 2 = 0$: $\\Delta = 0$, akar $x=1$ (ganda) dan $x=-2$."
  },
  {
    name: "Teorema Dasar Integral Garis",
    tag: ["Kalkulus"],
    meta: "Kalkulus vektor",
    statement: "Integral gradien medan skalar sepanjang kurva hanya bergantung pada nilai di ujung-ujungnya.",
    formula: "$$\\int_C \\nabla f \\cdot d\\mathbf{r} = f(\\mathbf{b}) - f(\\mathbf{a})$$",
    description: "$C$ = kurva dari $\\mathbf{a}$ ke $\\mathbf{b}$; $f$ = fungsi skalar halus.",
    example: "Untuk medan konservatif, integral lintasan tertutup $= 0$."
  },
  {
    name: "Teorema Nilai Rata-rata Integral",
    tag: ["Kalkulus"],
    meta: "Kalkulus integral",
    statement: "Nilai rata-rata fungsi kontinu pada interval dicapai oleh fungsi di suatu titik dalam interval.",
    formula: "$$\\frac{1}{b-a}\\int_a^b f(x)\\, dx = f(c)$$",
    description: "$f$ kontinu pada $[a, b]$; $c \\in (a, b)$.",
    example: "$f(x) = x$ pada $[0, 2]$: rata-rata $= 1 = f(1)$."
  },
  {
    name: "Teorema Perkalian Skalar Determinan",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Mengalikan satu baris atau kolom matriks dengan skalar mengalikan determinannya dengan skalar yang sama.",
    formula: "$$\\det(cA) = c^n \\det(A), \\quad A \\in M_n$$",
    description: "$c$ = skalar; $n$ = ukuran matriks.",
    example: "$A$ berukuran $3 \\times 3$: $\\det(2A) = 8\\det(A)$."
  },
  {
    name: "Teorema Ekspansi Kofaktor",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Determinan matriks dihitung sebagai jumlah hasil kali elemen satu baris dengan kofaktornya.",
    formula: "$$\\det(A) = \\sum_{j=1}^{n} a_{ij} (-1)^{i+j} M_{ij}$$",
    description: "$M_{ij}$ = minor setelah menghapus baris $i$ dan kolom $j$.",
    example: "$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $\\det = 1 \\cdot 4 - 2 \\cdot 3 = -2$."
  },
  {
    name: "Teorema Himpunan Bebas Maksimal",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Setiap ruang vektor berdimensi hingga memiliki basis, dan semua basis memiliki kardinalitas sama.",
    formula: "$$\\dim V = |\\mathcal{B}|, \\quad \\forall\\ \\mathcal{B} \\text{ basis } V$$",
    description: "$\\mathcal{B}$ = basis; $\\dim V$ = dimensi.",
    example: "$\\mathbb{R}^3$ memiliki basis standar $\\{e_1, e_2, e_3\\}$, $\\dim = 3$."
  },
  {
    name: "Teorema Proyeksi Ortogonal",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Setiap vektor di ruang hasil kali dalam dapat diuraikan menjadi komponen dalam subruang dan komponen ortogonal terhadapnya.",
    formula: "$$v = \\mathrm{proj}_W(v) + v^\\perp, \\quad v^\\perp \\perp W$$",
    description: "$W$ = subruang tertutup; $v \\in V$.",
    example: "$v = (1, 2)$, $W = $ sumbu-$x$: $\\mathrm{proj}_W(v) = (1, 0)$, $v^\\perp = (0, 2)$."
  },
  {
    name: "Teorema Gram-Schmidt",
    tag: ["Aljabar Linear"],
    meta: "Jørgen Pedersen Gram (1883), Erhard Schmidt (1907)",
    statement: "Setiap himpunan vektor bebas linear dapat diubah menjadi basis ortonormal melalui proses ortogonalisasi.",
    formula: "$$u_k = v_k - \\sum_{j=1}^{k-1} \\frac{\\langle v_k, u_j\\rangle}{\\langle u_j, u_j\\rangle} u_j$$",
    description: "$v_k$ = vektor asli; $u_k$ = vektor ortogonal hasil.",
    example: "$\\{(1,0), (1,1)\\}$ menjadi $\\{(1,0), (0,1)\\}$ setelah dinormalkan."
  },
  {
    name: "Teorema Matriks Ortogonal",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Matriks persegi ortogonal jika dan hanya jika kolom-kolomnya membentuk basis ortonormal.",
    formula: "$$Q^T Q = Q Q^T = I$$",
    description: "$Q$ = matriks ortogonal; $I$ = matriks identitas.",
    example: "$Q = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ adalah matriks rotasi ortogonal."
  },
  {
    name: "Teorema Titik Tetap Knaster-Tarski",
    tag: ["Analisis"],
    meta: "Bronisław Knaster & Alfred Tarski (1955)",
    statement: "Fungsi monoton pada lattice lengkap memiliki titik tetap terkecil dan terbesar.",
    formula: "$$f: L \\to L \\text{ monoton} \\Rightarrow \\exists\\ x^*: f(x^*) = x^*$$",
    description: "$L$ = lattice lengkap; monoton terhadap urutan lattice.",
    example: "Dipakai dalam semantik program dan teori himpunan."
  },
  {
    name: "Teorema Faktorisasi Unik Gaussian Integer",
    tag: ["Teori Bilangan"],
    meta: "Carl Friedrich Gauss (1832)",
    statement: "Gaussian integer $\\mathbb{Z}[i]$ memiliki faktorisasi prima unik hingga urutan dan unit.",
    formula: "$$\\mathbb{Z}[i] = \\{a + bi : a, b \\in \\mathbb{Z}\\}$$",
    description: "Merupakan gelanggang Euclidean terhadap norma $N(a+bi) = a^2 + b^2$.",
    example: "$5 = (2+i)(2-i)$ dalam $\\mathbb{Z}[i]$."
  },
  {
    name: "Teorema Sophie Germain",
    tag: ["Teori Bilangan"],
    meta: "Sophie Germain (1804)",
    statement: "Jika $p$ prima dan $2p+1$ juga prima, maka $x^p + y^p = z^p$ tidak memiliki solusi yang tidak habis dibagi $p$.",
    formula: "$$p, 2p+1 \\text{ prima} \\Rightarrow x^p + y^p = z^p \\text{ tanpa solusi } p \\nmid xyz$$",
    description: "$p$ = bilangan prima Sophie Germain.",
    example: "$p = 3$: $2p+1 = 7$ prima → bukti kasus khusus FLT."
  },
  {
    name: "Teorema Prima Kembar Brun",
    tag: ["Teori Bilangan"],
    meta: "Viggo Brun (1919)",
    statement: "Jumlah kebalikan semua pasangan prima kembar konvergen ke konstanta Brun.",
    formula: "$$\\sum_{p, p+2 \\text{ prima}} \\left(\\frac{1}{p} + \\frac{1}{p+2}\\right) = B_2 \\approx 1{,}902$$",
    description: "$B_2$ = konstanta Brun; konvergensi menyiratkan prima kembar jarang.",
    example: "$(3,5), (5,7), (11,13), \\ldots$ menghasilkan deret konvergen."
  },
  {
    name: "Teorema Konvergensi Mutlak Deret",
    tag: ["Analisis"],
    meta: "Kalkulus deret",
    statement: "Deret yang konvergen mutlak juga konvergen biasa; kebalikannya tidak selalu benar.",
    formula: "$$\\sum |a_n| < \\infty \\Rightarrow \\sum a_n \\text{ konvergen}$$",
    description: "$a_n$ = suku deret real atau kompleks.",
    example: "$\\sum (-1)^n / n^2$ konvergen mutlak; $\\sum (-1)^n / n$ hanya konvergen bersyarat."
  },
  {
    name: "Uji Rasio D'Alembert",
    tag: ["Analisis"],
    meta: "Jean le Rond d'Alembert (1768)",
    statement: "Deret konvergen mutlak jika rasio suku berurutan kurang dari satu dan divergen jika lebih dari satu.",
    formula: "$$\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = L \\Rightarrow \\begin{cases} L < 1 & \\text{konvergen} \\\\ L > 1 & \\text{divergen} \\end{cases}$$",
    description: "$L = 1$ = uji tidak konklusif.",
    example: "$\\sum 1/n!$ konvergen karena $L = 0$."
  },
  {
    name: "Uji Akar Cauchy",
    tag: ["Analisis"],
    meta: "Augustin-Louis Cauchy (1821)",
    statement: "Deret konvergen jika akar ke-$n$ dari suku mutlaknya kurang dari satu.",
    formula: "$$\\limsup_{n\\to\\infty} \\sqrt[n]{|a_n|} = L \\Rightarrow \\begin{cases} L < 1 & \\text{konvergen} \\\\ L > 1 & \\text{divergen} \\end{cases}$$",
    description: "$L$ = limit superior akar.",
    example: "$\\sum (1/2)^n$ konvergen karena $L = 1/2$."
  },
  {
    name: "Teorema Abel untuk Deret",
    tag: ["Analisis"],
    meta: "Niels Henrik Abel (1826)",
    statement: "Jika deret konvergen, maka jumlahnya sama dengan limit fungsi yang didefinisikan deret pangkat di titik batas.",
    formula: "$$\\sum_{n=0}^{\\infty} a_n = \\lim_{x \\to 1^-} \\sum_{n=0}^{\\infty} a_n x^n$$",
    description: "Berlaku jika $\\sum a_n$ konvergen.",
    example: "$\\sum (-1)^n/(n+1) = \\ln 2$."
  },
  {
    name: "Teorema Parseval",
    tag: ["Analisis"],
    meta: "Marc-Antoine Parseval (1799)",
    statement: "Jumlah kuadrat koefisien Fourier sama dengan rata-rata kuadrat fungsi pada satu periode.",
    formula: "$$\\frac{1}{2\\pi}\\int_0^{2\\pi} |f(x)|^2\\, dx = \\sum_{n \\in \\mathbb{Z}} |c_n|^2$$",
    description: "$c_n$ = koefisien Fourier kompleks dari $f$.",
    example: "Untuk $f(x) = \\sin x$, hanya $c_{\\pm 1} \\neq 0$."
  },
  {
    name: "Identitas Euler",
    tag: ["Analisis"],
    meta: "Leonhard Euler (1748)",
    statement: "Eksponensial kompleks menghubungkan bilangan $e$, unit imajiner, dan fungsi trigonometri.",
    formula: "$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$",
    description: "$\\theta$ = sudut real.",
    example: "$e^{i\\pi} + 1 = 0$ (identitas Euler yang terkenal)."
  },
  {
    name: "Rumus De Moivre",
    tag: ["Aljabar"],
    meta: "Abraham de Moivre (1707)",
    statement: "Pangkat bilangan kompleks dalam bentuk polar diperoleh dengan mengalikan argumen dan memangkatkan modulus.",
    formula: "$$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$$",
    description: "$\\theta$ = argumen; $n$ = bilangan bulat.",
    example: "$(\\cos 30^\\circ + i\\sin 30^\\circ)^6 = \\cos 180^\\circ = -1$."
  },
  {
    name: "Ketidaksamaan Segitiga Kompleks",
    tag: ["Aljabar"],
    meta: "Aljabar kompleks",
    statement: "Modulus jumlah dua bilangan kompleks tidak melebihi jumlah modulus keduanya.",
    formula: "$$|z + w| \\le |z| + |w|$$",
    description: "$z, w \\in \\mathbb{C}$.",
    example: "$z = 3 + 4i$, $w = 1$: $|z+w| = \\sqrt{32} \\approx 5{,}66 \\le 5 + 1 = 6$."
  },
  {
    name: "Teorema Dasar Aljabar Kompleks",
    tag: ["Aljabar"],
    meta: "Carl Friedrich Gauss (1799)",
    statement: "Lapangan bilangan kompleks tertutup secara aljabar.",
    formula: "$$\\forall\\ P \\in \\mathbb{C}[x],\\ \\deg P \\ge 1 \\Rightarrow \\exists\\ z \\in \\mathbb{C}: P(z) = 0$$",
    description: "$\\mathbb{C}$ = lapangan kompleks.",
    example: "$x^2 + 1 = 0$ punya akar $x = \\pm i$ di $\\mathbb{C}$."
  },
  {
    name: "Teorema Himpunan Terbuka-Tertutup",
    tag: ["Topologi"],
    meta: "Topologi umum",
    statement: "Ruang topologi terhubung jika dan hanya jika satu-satunya himpunan yang sekaligus terbuka dan tertutup adalah kosong dan seluruh ruang.",
    formula: "$$X \\text{ terhubung} \\iff \\text{himpunan klopen}(X) = \\{\\emptyset, X\\}$$",
    description: "$X$ = ruang topologi.",
    example: "$\\mathbb{R}$ terhubung; $\\mathbb{Q}$ tidak."
  },
  {
    name: "Teorema Kekompakan dalam Metrik",
    tag: ["Topologi"],
    meta: "Topologi metrik",
    statement: "Dalam ruang metrik, kompak setara dengan setiap barisan memiliki subbarisan konvergen (kompak berurutan).",
    formula: "$$K \\text{ kompak} \\iff \\forall (x_n) \\subseteq K,\\ \\exists (x_{n_k}) \\text{ konvergen}$$",
    description: "$K$ = subhimpunan ruang metrik.",
    example: "$[0, 1]$ kompak; $(0, 1)$ tidak karena $1/n$ tidak punya subbarisan konvergen di dalamnya."
  },
  {
    name: "Teorema Perluasan Fungsi Kontinu",
    tag: ["Topologi"],
    meta: "Topologi umum",
    statement: "Fungsi kontinu bernilai real pada subhimpunan padat dapat diperluas ke seluruh ruang jika dan hanya jika fungsi tersebut terbatas seragam.",
    formula: "$$f: D \\to \\mathbb{R},\\ D \\text{ padat} \\Rightarrow \\exists\\ \\bar{f}: X \\to \\mathbb{R}$$",
    description: "$D$ = subhimpunan padat; $X$ = ruang metrik lengkap.",
    example: "Fungsi pada bilangan rasional dengan nilai real yang kontinu dapat diperluas ke bilangan real."
  },
  {
    name: "Teorema Ergodik Birkhoff",
    tag: ["Analisis"],
    meta: "George David Birkhoff (1931)",
    statement: "Rata-rata waktu dari fungsi pada sistem dinamik ergodik sama dengan rata-rata ruangnya.",
    formula: "$$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=0}^{n-1} f(T^k x) = \\int_X f\\, d\\mu$$",
    description: "$T$ = transformasi ergodik pada $(X, \\mu)$; $f \\in L^1$.",
    example: "Rata-rata orbit pada transformasi Bernoulli sama dengan rata-rata ruang."
  },
  {
    name: "Teorema Perron",
    tag: ["Aljabar Linear"],
    meta: "Oskar Perron (1907)",
    statement: "Matriks positif memiliki nilai eigen real positif tunggal terbesar dengan vektor eigen positif.",
    formula: "$$A > 0 \\Rightarrow \\exists\\ \\lambda_1 > |\\lambda_i|,\\ \\mathbf{v}_1 > 0$$",
    description: "$A$ = matriks dengan semua elemen positif.",
    example: "Matriks stokastik positif memiliki distribusi stasioner unik."
  },
  {
    name: "Teorema Matriks Stokastik",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Setiap matriks stokastik (jumlah tiap baris = 1) memiliki nilai eigen $1$ dengan vektor eigen probabilitas.",
    formula: "$$\\sum_j a_{ij} = 1 \\Rightarrow \\exists\\ \\pi \\ge 0: \\pi A = \\pi$$",
    description: "$A$ = matriks stokastik; $\\pi$ = distribusi stasioner.",
    example: "$A = \\begin{pmatrix} 0{,}5 & 0{,}5 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix}$ memiliki $\\pi = (0{,}375, 0{,}625)$."
  },
  {
    name: "Formula Poisson untuk Permutasi",
    tag: ["Kombinatorika"],
    meta: "Siméon Denis Poisson (1837)",
    statement: "Peluang permutasi acak tidak memiliki titik tetap mendekati $1/e$ untuk $n$ besar.",
    formula: "$$P(\\text{tanpa titik tetap}) \\to \\frac{1}{e}$$",
    description: "Berlaku untuk permutasi acak seragam pada $n$ elemen.",
    example: "$n = 5$: peluang $\\approx 44/120 \\approx 0{,}367 \\approx 1/e$."
  },
  {
    name: "Formula Éuler untuk Fungsi Totient",
    tag: ["Teori Bilangan"],
    meta: "Leonhard Euler (1760)",
    statement: "Fungsi totient dihitung dari faktorisasi prima bilangan.",
    formula: "$$\\varphi(n) = n \\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)$$",
    description: "$p$ = faktor prima dari $n$.",
    example: "$\\varphi(12) = 12 (1 - 1/2)(1 - 1/3) = 4$."
  },
  {
    name: "Teorema Pollard Rho",
    tag: ["Teori Bilangan"],
    meta: "John Pollard (1975)",
    statement: "Algoritma probabilistik untuk faktorisasi bilangan bulat menggunakan siklus fungsi modulo.",
    formula: "$$\\text{faktor dari } \\gcd(|x_i - x_j|, n)$$",
    description: "Berjalan dalam waktu $O(n^{1/4})$ secara heuristik.",
    example: "Memfaktorkan $n = 8051$ menjadi $83 \\cdot 97$ dalam beberapa iterasi."
  },
  {
    name: "Algoritma Euclid",
    tag: ["Teori Bilangan"],
    meta: "Euclid (~300 SM)",
    statement: "FPB dua bilangan dihitung dengan pembagian berulang sampai sisa nol.",
    formula: "$$\\gcd(a, b) = \\gcd(b, a \\bmod b)$$",
    description: "$a, b$ = bilangan bulat positif, $a \\ge b$.",
    example: "$\\gcd(48, 18) = \\gcd(18, 12) = \\gcd(12, 6) = 6$."
  },
  {
    name: "Identitas Bézout",
    tag: ["Teori Bilangan"],
    meta: "Étienne Bézout (1779)",
    statement: "FPB dua bilangan dapat dinyatakan sebagai kombinasi linear bulat dari keduanya.",
    formula: "$$\\exists\\ x, y \\in \\mathbb{Z}: ax + by = \\gcd(a, b)$$",
    description: "$a, b$ = bilangan bulat tidak keduanya nol.",
    example: "$\\gcd(12, 8) = 4 = 12 \\cdot 1 + 8 \\cdot (-1)$."
  },
  {
    name: "Teorema Fungsi Hiperbolik",
    tag: ["Kalkulus"],
    meta: "Kalkulus klasik",
    statement: "Fungsi hiperbolik didefinisikan dari eksponensial dan memiliki identitas analog dengan fungsi trigonometri.",
    formula: "$$\\sinh x = \\frac{e^x - e^{-x}}{2}, \\quad \\cosh x = \\frac{e^x + e^{-x}}{2}$$",
    description: "$x$ = variabel real.",
    example: "$\\cosh^2 x - \\sinh^2 x = 1$."
  },
  {
    name: "Deret Taylor untuk e^x",
    tag: ["Kalkulus"],
    meta: "Brook Taylor (1715)",
    statement: "Fungsi eksponensial dapat dinyatakan sebagai deret pangkat tak hingga yang konvergen untuk semua bilangan real.",
    formula: "$$e^x = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!}$$",
    description: "$x$ = variabel real atau kompleks.",
    example: "$e^1 = 1 + 1 + 1/2 + 1/6 + \\cdots \\approx 2{,}718$."
  },
  {
    name: "Deret Geometri Tak Hingga",
    tag: ["Kalkulus"],
    meta: "Kalkulus deret",
    statement: "Jumlah deret geometri tak hingga konvergen jika rasionya kurang dari satu.",
    formula: "$$\\sum_{k=0}^{\\infty} r^k = \\frac{1}{1 - r}, \\quad |r| < 1$$",
    description: "$r$ = rasio deret geometri.",
    example: "$1 + 1/2 + 1/4 + \\cdots = 2$."
  },
  {
    name: "Deret Harmonik Divergen",
    tag: ["Kalkulus"],
    meta: "Nicole Oresme (1350)",
    statement: "Deret harmonik divergen meskipun sukunya menuju nol.",
    formula: "$$\\sum_{n=1}^{\\infty} \\frac{1}{n} = \\infty$$",
    description: "Berbeda dengan deret $\\sum 1/n^p$ yang konvergen untuk $p > 1$.",
    example: "$1 + 1/2 + 1/3 + \\cdots$ tumbuh tanpa batas."
  },
  {
    name: "Deret-p Konvergen",
    tag: ["Kalkulus"],
    meta: "Kalkulus deret",
    statement: "Deret $\\sum 1/n^p$ konvergen jika dan hanya jika $p > 1$.",
    formula: "$$\\sum_{n=1}^{\\infty} \\frac{1}{n^p} < \\infty \\iff p > 1$$",
    description: "$p$ = eksponen real.",
    example: "$\\sum 1/n^2 = \\pi^2/6 \\approx 1{,}645$."
  },
  {
    name: "Solusi Basel",
    tag: ["Analisis"],
    meta: "Leonhard Euler (1735)",
    statement: "Jumlah kebalikan kuadrat bilangan asli sama dengan $\\pi^2/6$.",
    formula: "$$\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}$$",
    description: "Masalah Basel yang diselesaikan Euler.",
    example: "$1 + 1/4 + 1/9 + 1/16 + \\cdots \\approx 1{,}6449$."
  },
  {
    name: "Formula Stirling",
    tag: ["Analisis"],
    meta: "James Stirling (1730)",
    statement: "Faktorial $n!$ berperilaku asimtotik seperti $(n/e)^n \\sqrt{2\\pi n}$.",
    formula: "$$n! \\sim \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n$$",
    description: "$n$ = bilangan asli besar.",
    example: "$10! = 3628800 \\approx \\sqrt{20\\pi}(10/e)^{10} \\approx 3{,}6 \\cdot 10^6$."
  },
  {
    name: "Batas Euler",
    tag: ["Analisis"],
    meta: "Leonhard Euler (1737)",
    statement: "Bilangan $e$ adalah limit dari $(1 + 1/n)^n$ saat $n$ menuju tak hingga.",
    formula: "$$e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n$$",
    description: "$e$ = basis logaritma natural.",
    example: "$n = 1000$: $(1 + 0{,}001)^{1000} \\approx 2{,}7169$."
  },
  {
    name: "Ketidaksamaan Logaritma",
    tag: ["Analisis"],
    meta: "Analisis klasik",
    statement: "Logaritma natural dibatasi oleh $x - 1$ untuk semua $x > 0$.",
    formula: "$$\\ln x \\le x - 1, \\quad x > 0$$",
    description: "Kesamaan hanya di $x = 1$.",
    example: "$x = 2$: $\\ln 2 \\approx 0{,}693 \\le 1$."
  },
  {
    name: "Teorema Gauge Integral",
    tag: ["Analisis"],
    meta: "Jaroslav Kurzweil (1957), Ralph Henstock (1961)",
    statement: "Integral Henstock-Kurzweil memperluas integral Riemann dan Lebesgue, mencakup fungsi turunan sebagai integran.",
    formula: "$$f \\text{ Riemann/Lebesgue terintegralkan} \\Rightarrow f \\text{ Henstock terintegralkan}$$",
    description: "Menggunakan partisi bertanda yang dikontrol fungsi gauge.",
    example: "Fungsi turunan dari fungsi terdiferensiasi selalu terintegralkan Henstock."
  },
  {
    name: "Teorema Kekonvergenan Weierstrass",
    tag: ["Analisis"],
    meta: "Karl Weierstrass (1872)",
    statement: "Terdapat fungsi kontinu di mana-mana tetapi tidak terdiferensiasi di mana pun.",
    formula: "$$f(x) = \\sum_{n=0}^{\\infty} a^n \\cos(b^n \\pi x)$$",
    description: "$0 < a < 1$, $ab > 1 + \\tfrac{3\\pi}{2}$.",
    example: "$f(x) = \\sum (1/2)^n \\cos(3^n \\pi x)$ kontinu tapi tak terdiferensiasi di semua titik."
  },
  {
    name: "Teorema Banach-Steinhaus",
    tag: ["Analisis"],
    meta: "Stefan Banach & Hugo Steinhaus (1927)",
    statement: "Keluarga terbatas titik dari operator linear kontinu pada ruang Banach terbatas seragam.",
    formula: "$$\\sup_\\alpha \\|T_\\alpha x\\| < \\infty\\ \\forall x \\Rightarrow \\sup_\\alpha \\|T_\\alpha\\| < \\infty$$",
    description: "Juga dikenal sebagai Prinsip Batas Seragam.",
    example: "Berlaku untuk barisan operator pada ruang Banach."
  },
  {
    name: "Teorema Hahn-Banach",
    tag: ["Analisis"],
    meta: "Hans Hahn (1927), Stefan Banach (1929)",
    statement: "Fungsional linear terbatas pada subruang dapat diperluas ke seluruh ruang tanpa menambah normanya.",
    formula: "$$f: M \\to \\mathbb{R} \\Rightarrow \\exists F: X \\to \\mathbb{R},\\ F|_M = f,\\ \\|F\\| = \\|f\\|$$",
    description: "$M \\subseteq X$ subruang; $X$ = ruang vektor.",
    example: "Dipakai untuk membuktikan keberadaan fungsional linear kontinu nontrivial."
  },
  {
    name: "Teorema Representasi Riesz",
    tag: ["Analisis"],
    meta: "Frigyes Riesz (1907)",
    statement: "Setiap fungsional linear kontinu pada ruang Hilbert dapat direpresentasikan sebagai hasil kali dalam dengan vektor unik.",
    formula: "$$\\forall\\ \\varphi \\in H^*, \\exists!\\ y \\in H: \\varphi(x) = \\langle x, y\\rangle$$",
    description: "$H$ = ruang Hilbert; $H^*$ = ruang dualnya.",
    example: "Setiap fungsional di $L^2$ direpresentasikan oleh fungsi $L^2$."
  },
  {
    name: "Teorema Proyeksi Hilbert",
    tag: ["Analisis"],
    meta: "John von Neumann (1929)",
    statement: "Setiap subruang tertutup dari ruang Hilbert memiliki proyeksi ortogonal yang tunggal.",
    formula: "$$\\forall\\ x \\in H,\\ \\exists!\\ y \\in M: \\|x - y\\| = \\inf_{m \\in M}\\|x - m\\|$$",
    description: "$M$ = subruang tertutup $H$.",
    example: "Proyeksi ke sumbu-$x$ dari $(1, 2)$ adalah $(1, 0)$."
  },
  {
    name: "Teorema Spektral Operator Kompak",
    tag: ["Analisis"],
    meta: "David Hilbert (1904)",
    statement: "Operator kompak self-adjoint pada ruang Hilbert memiliki basis ortonormal dari vektor eigen.",
    formula: "$$T = \\sum_n \\lambda_n \\langle \\cdot, e_n\\rangle e_n$$",
    description: "$T$ = operator kompak self-adjoint; $e_n$ = vektor eigen ortonormal.",
    example: "Operator integral dengan kernel simetris kontinu memiliki dekomposisi spektral."
  },
  {
    name: "Teorema Ruang Dual",
    tag: ["Analisis"],
    meta: "Stefan Banach (1932)",
    statement: "Ruang dual dari $L^p$ adalah $L^q$ dengan $1/p + 1/q = 1$.",
    formula: "$$(L^p)^* \\cong L^q, \\quad \\frac{1}{p} + \\frac{1}{q} = 1$$",
    description: "$1 < p < \\infty$; isomorfisme isometrik.",
    example: "$(L^2)^* = L^2$ (self-dual)."
  },
  {
    name: "Teorema Konvergensi Lemah",
    tag: ["Analisis"],
    meta: "Stefan Banach (1930)",
    statement: "Barisan terbatas di ruang refleksif memiliki subbarisan yang konvergen lemah.",
    formula: "$$X \\text{ refleksif},\\ \\sup_n \\|x_n\\| < \\infty \\Rightarrow \\exists x_{n_k} \\rightharpoonup x$$",
    description: "$X$ = ruang Banach refleksif.",
    example: "Setiap barisan terbatas di $L^2$ memiliki subbarisan konvergen lemah."
  },
  {
    name: "Teorema Fungsi Implisit",
    tag: ["Kalkulus"],
    meta: "Augustin-Louis Cauchy (1831)",
    statement: "Sistem persamaan halus mendefinisikan fungsi implisit di sekitar titik regular.",
    formula: "$$F(x, y) = 0,\\ \\det(\\partial F / \\partial y) \\neq 0 \\Rightarrow y = y(x)$$",
    description: "$F$ = fungsi vektor bernilai vektor halus.",
    example: "$x^2 + y^2 = 1$ mendefinisikan $y(x) = \\sqrt{1-x^2}$ di sekitar titik regular."
  },
  {
    name: "Teorema Fungsi Invers Multivariabel",
    tag: ["Kalkulus"],
    meta: "Augustin-Louis Cauchy (1831)",
    statement: "Fungsi dari $\\mathbb{R}^n$ ke $\\mathbb{R}^n$ dengan Jacobian nonsingular bersifat lokal inversibel.",
    formula: "$$\\det J_f(a) \\neq 0 \\Rightarrow f \\text{ lokal diffeomorfisme di sekitar } a$$",
    description: "$J_f$ = matriks Jacobian; $a$ = titik domain.",
    example: "Koordinat polar $(r, \\theta) \\mapsto (x, y)$ lokal inversibel pada $r > 0$."
  },
  {
    name: "Teorema Multipliers Lagrange",
    tag: ["Kalkulus"],
    meta: "Joseph-Louis Lagrange (1788)",
    statement: "Titik ekstrem bersyarat dicari dengan menyamakan gradien fungsi dengan kombinasi linear gradien kendala.",
    formula: "$$\\nabla f = \\sum_i \\lambda_i \\nabla g_i$$",
    description: "$f$ = fungsi objektif; $g_i = 0$ = kendala; $\\lambda_i$ = pengali Lagrange.",
    example: "Memaksimumkan $f(x,y) = x + y$ pada lingkaran $x^2 + y^2 = 1$ → $\\lambda = 1/\\sqrt{2}$."
  },
  {
    name: "Teorema Dasar Permukaan",
    tag: ["Geometri"],
    meta: "Carl Friedrich Gauss (1827)",
    statement: "Kelengkungan Gaussian adalah sifat intrinsik permukaan, tak berubah oleh pelengkungan isometrik.",
    formula: "$$K = \\frac{1}{R_1 R_2}$$",
    description: "$R_1, R_2$ = jari-jari kelengkungan utama.",
    example: "Bola berjari-jari $R$: $K = 1/R^2$ di semua titik."
  },
  {
    name: "Theorema Egregium Gauss",
    tag: ["Geometri"],
    meta: "Carl Friedrich Gauss (1827)",
    statement: "Kelengkungan Gaussian permukaan tidak berubah oleh isometri lokal.",
    formula: "$$K \\text{ invarian oleh isometri lokal}$$",
    description: "K = kelengkungan Gaussian permukaan.",
    example: "Lembaran datar tidak dapat dilipat menjadi bola tanpa perubahan metrik."
  },
  {
    name: "Ketidaksamaan Isoperimetrik",
    tag: ["Geometri"],
    meta: "Geometri klasik",
    statement: "Di antara semua kurva tertutup dengan keliling tetap, lingkaran memiliki luas terbesar.",
    formula: "$$L \\le \\frac{K^2}{4\\pi}$$",
    description: "$L$ = luas daerah; $K$ = keliling kurva tertutup.",
    example: "Lingkaran keliling $2\\pi$ memiliki luas $\\pi$, maksimum untuk keliling tersebut."
  },
  {
    name: "Ketidaksamaan Brunn-Minkowski",
    tag: ["Geometri"],
    meta: "Hermann Brunn (1887), Hermann Minkowski (1896)",
    statement: "Volume Minkowski-sum dari dua himpunan konveks memenuhi ketidaksamaan subaditif terhadap pangkat dimensi.",
    formula: "$$V(A+B)^{1/n} \\ge V(A)^{1/n} + V(B)^{1/n}$$",
    description: "$A, B$ = himpunan konveks di $\\mathbb{R}^n$.",
    example: "Untuk segmen garis, ketidaksamaan menjadi kesetaraan panjang."
  },
  {
    name: "Ketidaksamaan Alexandrov-Fenchel",
    tag: ["Geometri"],
    meta: "Aleksandr Aleksandrov (1937)",
    statement: "Volume campuran dari badan konveks bersifat konkaf dalam parameter terkait.",
    formula: "$$V(K_1, \\ldots, K_n) \\text{ monoton dan konkaf}$$",
    description: "$V$ = volume campuran; $K_i$ = badan konveks.",
    example: "Ketidaksamaan Brunn-Minkowski adalah kasus khusus."
  },
  {
    name: "Teorema Klasifikasi Permukaan",
    tag: ["Topologi"],
    meta: "August Ferdinand Möbius (1861), Camille Jordan (1866)",
    statement: "Setiap permukaan kompak terhubung adalah salah satu dari bola, torus, atau hasil penempelan tutup silang.",
    formula: "$$M \\cong \\Sigma_g \\text{ atau } N_k$$",
    description: "$\\Sigma_g$ = permukaan genus $g$ berorientasi; $N_k$ = non-orientable genus $k$.",
    example: "Torus ($g=1$) tidak homeomorfik ke bidang projektif."
  },
  {
    name: "Karakteristik Euler",
    tag: ["Topologi"],
    meta: "Leonhard Euler (1758)",
    statement: "Karakteristik Euler-Venn dari ruang topologi adalah jumlah bergantian Betti bilangan.",
    formula: "$$\\chi = \\sum_k (-1)^k b_k$$",
    description: "$b_k$ = Betti bilangan ke-$k$.",
    example: "Bola: $\\chi = 1$; torus: $\\chi = 0$."
  },
  {
    name: "Teorema Betti",
    tag: ["Topologi"],
    meta: "Enrico Betti (1871)",
    statement: "Betti bilangan ruang kompak adalah peringkat grup homologi terkait.",
    formula: "$$b_k = \\mathrm{rank}\\, H_k(X)$$",
    description: "$H_k(X)$ = grup homologi ke-$k$.",
    example: "Lingkaran: $b_0 = 1$, $b_1 = 1$, $b_k = 0$ untuk $k \\ge 2$."
  },
  {
    name: "Teorema De Rham",
    tag: ["Topologi"],
    meta: "Georges de Rham (1931)",
    statement: "Kohomologi de Rham isomorfik dengan kohomologi singular dengan koefisien real.",
    formula: "$$H^k_{dR}(M) \\cong H^k_{sing}(M; \\mathbb{R})$$",
    description: "$M$ = manifold halus; $H^k_{dR}$ = kohomologi bentuk diferensial.",
    example: "Kohomologi real lingkaran berdimensi $1$."
  },
  {
    name: "Teorema Sard",
    tag: ["Topologi"],
    meta: "Arthur Sard (1942)",
    statement: "Himpunan nilai kritis dari fungsi halus antar manifold memiliki ukuran Lebesgue nol.",
    formula: "$$f \\text{ halus} \\Rightarrow \\mu(f(\\text{Crit}(f))) = 0$$",
    description: "Berlaku untuk fungsi halus antar manifold.",
    example: "Untuk fungsi Morse, nilai kritisnya berhingga banyaknya."
  },
  {
    name: "Teorema Morse",
    tag: ["Topologi"],
    meta: "Marston Morse (1925)",
    statement: "Fungsi Morse pada manifold kompak mengungkapkan topologi manifold melalui indeks titik kritisnya.",
    formula: "$$\\sum_{x \\in \\text{Crit}(f)} (-1)^{\\mathrm{ind}(x)} = \\chi(M)$$",
    description: "$\\mathrm{ind}(x)$ = indeks Morse titik kritis $x$.",
    example: "Torus memiliki fungsi Morse dengan $4$ titik kritis: $1$ maksimum, $2$ sadel, $1$ minimum."
  },
  {
    name: "Teorema Eksistensi Peano Aritmetika",
    tag: ["Logika"],
    meta: "Giuseppe Peano (1889)",
    statement: "Aritmetika Peano mengaksiomatisasi bilangan asli secara formal.",
    formula: "$$0, S, +, \\cdot \\text{ dengan aksioma induksi}$$",
    description: "$S$ = fungsi penerus; aksioma induksi orde kedua.",
    example: "Setiap model PA memuat salinan $\\mathbb{N}$."
  },
  {
    name: "Teorema Kompakness Model Teori",
    tag: ["Logika"],
    meta: "Kurt Gödel (1930)",
    statement: "Teori orde pertama memiliki model jika setiap subteori hingga memiliki model.",
    formula: "$$\\Gamma \\text{ konsisten} \\iff \\forall\\ \\Gamma_0 \\subseteq_{\\text{fin}} \\Gamma:\\ \\Gamma_0 \\text{ punya model}$$",
    description: "$\\Gamma$ = himpunan formula orde pertama.",
    example: "Aritmetika non-standar ada karena kompakness."
  },
  {
    name: "Teorema Kompleteness Logika Proposisional",
    tag: ["Logika"],
    meta: "Emil Post (1921)",
    statement: "Tautologi logika proposisional tepatnya adalah formula yang dapat dibuktikan dengan tabel kebenaran.",
    formula: "$$\\models \\varphi \\iff \\vdash \\varphi$$",
    description: "Berlaku untuk logika proposisional klasik.",
    example: "$p \\lor \\neg p$ adalah tautologi dan dapat dibuktikan."
  },
  {
    name: "Teorema Dekomposisi Graf Lengkap",
    tag: ["Graf"],
    meta: "Teori graf",
    statement: "Graf lengkap $K_n$ memiliki $\\binom{n}{2}$ sisi dan $(n-1)!$ siklus Hamilton berbeda.",
    formula: "$$|E(K_n)| = \\binom{n}{2}, \\quad \\#\\text{Hamilton} = (n-1)!$$",
    description: "$n$ = banyak simpul.",
    example: "$K_5$: $10$ sisi dan $24$ siklus Hamilton."
  },
  {
    name: "Teorema Warna Kromatik Graf Bipartit",
    tag: ["Graf"],
    meta: "Dénes Kőnig (1916)",
    statement: "Graf bipartit jika dan hanya jika bilangan kromatiknya paling banyak $2$.",
    formula: "$$G \\text{ bipartit} \\iff \\chi(G) \\le 2$$",
    description: "$\\chi(G)$ = bilangan kromatik graf $G$.",
    example: "Pohon bipartit dengan $\\chi = 2$ (kecuali pohon trivial)."
  },
  {
    name: "Teorema Dilworth",
    tag: ["Kombinatorika"],
    meta: "Robert P. Dilworth (1950)",
    statement: "Lebar poset (ukuran rantai maksimum) sama dengan minimum banyaknya antichain yang menutupi poset.",
    formula: "$$w(P) = \\min\\{k : P = \\textstyle\\bigcup_{i=1}^k A_i,\\ A_i \\text{ antichain}\\}$$",
    description: "$P$ = poset hingga; $w(P)$ = lebar.",
    example: "Untuk poset dengan $w = 3$, dapat ditutup oleh $3$ antichain."
  },
  {
    name: "Teorema Menger",
    tag: ["Graf"],
    meta: "Karl Menger (1927)",
    statement: "Banyaknya lintasan saling lepas simpul antara dua simpul sama dengan minimum simpul pemisah.",
    formula: "$$\\kappa(u, v) = \\text{min pemisah } u-v$$",
    description: "$\\kappa(u,v)$ = konektivitas simpul antara $u$ dan $v$.",
    example: "Pada graf lengkap $K_n$, ada $n-2$ lintasan saling lepas internal."
  },
  {
    name: "Teorema Max-Flow Min-Cut",
    tag: ["Graf"],
    meta: "Ford & Fulkerson (1956)",
    statement: "Nilai aliran maksimum dalam jaringan sama dengan kapasitas potongan minimum.",
    formula: "$$\\max\\text{flow} = \\min\\text{cut}$$",
    description: "Berlaku untuk jaringan aliran hingga.",
    example: "Jaringan dengan kapasitas tertentu memiliki aliran maksimum $= $ kapasitas potongan minimum."
  },
  {
    name: "Teorema Unik Faktorisasi Matriks Rank Rendah",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Setiap matriks berperingkat $r$ dapat difaktorkan menjadi hasil kali matriks berukuran $m \\times r$ dan $r \\times n$.",
    formula: "$$A = BC, \\quad A \\in \\mathbb{R}^{m \\times n},\\ \\mathrm{rank}(A) = r$$",
    description: "$B$ berukuran $m \\times r$; $C$ berukuran $r \\times n$.",
    example: "Matriks peringkat $1$ = hasil kali vektor kolom dan baris."
  },
  {
    name: "Teorema Matriks Definit Positif",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Matriks simetris definit positif jika dan hanya jika semua nilai eigennya positif.",
    formula: "$$A \\succ 0 \\iff \\lambda_i(A) > 0\\ \\forall i$$",
    description: "$A$ = matriks simetris real.",
    example: "$A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ definit positif."
  },
  {
    name: "Teorema Matriks Ortogonal Diagonalisasi",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Matriks ortogonal selalu dapat didiagonalisasi secara kompleks dengan nilai eigen modulus $1$.",
    formula: "$$Q^T Q = I \\Rightarrow |\\lambda_i(Q)| = 1$$",
    description: "$Q$ = matriks ortogonal; $\\lambda_i$ = nilai eigen kompleks.",
    example: "Rotasi $2$D dengan sudut $\\theta$ memiliki nilai eigen $e^{\\pm i\\theta}$."
  },
  {
    name: "Teorema Diagonalisasi Matriks Normal",
    tag: ["Aljabar Linear"],
    meta: "Aljabar linear",
    statement: "Matriks dapat didiagonalisasi secara uniter jika dan hanya jika normal.",
    formula: "$$A^* A = AA^* \\iff A = U \\Lambda U^*$$",
    description: "$A^*$ = adjoin Hermitian; $U$ = uniter; $\\Lambda$ = diagonal.",
    example: "Matriks Hermitian, uniter, dan skew-Hermitian semuanya normal."
  }
];
