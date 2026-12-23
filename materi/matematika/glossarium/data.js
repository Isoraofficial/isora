const data = [
  {
    "name": "Himpunan",
    "definition": "Kumpulan objek yang terdefinisi dengan jelas, sehingga setiap objek dapat ditentukan apakah termasuk anggota himpunan itu atau tidak.",
    "description": "Himpunan adalah salah satu konsep paling dasar dalam matematika modern; hampir semua objek matematika dapat dinyatakan sebagai himpunan dengan struktur tambahan. Contoh: himpunan bilangan asli $\\{1, 2, 3, \\ldots\\}$, himpunan bilangan prima kurang dari 10 yaitu $\\{2, 3, 5, 7\\}$, dan himpunan kosong $\\emptyset$ yang tidak memiliki anggota."
  },
  {
    "name": "Fungsi",
    "definition": "Relasi khusus antara dua himpunan yang memasangkan setiap anggota himpunan pertama (domain) ke tepat satu anggota himpunan kedua (kodomain).",
    "description": "Fungsi menyatakan hubungan deterministik antara dua kuantitas. Contoh: fungsi $f(x) = x^2$ memasangkan setiap bilangan real $x$ ke kuadratnya, sehingga $f(3) = 9$ dan $f(-2) = 4$. Setiap input selalu mempunyai tepat satu output."
  },
  {
    "name": "Limit",
    "definition": "Nilai yang didekati oleh suatu fungsi ketika inputnya mendekati suatu titik tertentu, meskipun fungsi itu mungkin tidak terdefinisi di titik tersebut.",
    "description": "Limit adalah fondasi analisis matematika: turunan, integral, dan kontinuitas didefinisikan melalui limit. Contoh: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4$, meskipun fungsi $\\frac{x^2 - 4}{x - 2}$ tidak terdefinisi di $x = 2$, nilainya mendekati $4$ ketika $x$ mendekati $2$."
  },
  {
    "name": "Bilangan Prima",
    "definition": "Bilangan bulat $p > 1$ yang hanya habis dibagi oleh $1$ dan $p$ itu sendiri.",
    "description": "Bilangan prima adalah atom dari bilangan bulat: setiap bilangan bulat lebih besar dari 1 dapat difaktorkan menjadi bilangan prima secara unik. Contoh: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\ldots$; sedangkan $1$ bukan prima dan $4 = 2 \\times 2$ juga bukan prima karena dapat difaktorkan."
  },
  {
    "name": "Grup",
    "definition": "Himpunan $G$ bersama operasi biner $\\cdot$ yang memenuhi aksioma asosiatif, memiliki elemen identitas, dan setiap elemen memiliki invers.",
    "description": "Grup menangkap gagasan abstrak tentang simetri. Contoh: himpunan bilangan bulat $\\mathbb{Z}$ bersama operasi penjumlahan membentuk grup karena $(a + b) + c = a + (b + c)$, identitasnya $0$, dan invers dari $a$ adalah $-a$. Tetapi $\\mathbb{Z}$ bersama operasi perkalian bukan grup karena tidak setiap bilangan bulat mempunyai invers perkalian di $\\mathbb{Z}$."
  },
  {
    "name": "Variabel",
    "definition": "Simbol, biasanya berupa huruf, yang mewakili bilangan atau objek matematika yang belum ditentukan atau dapat berubah.",
    "description": "Variabel memungkinkan matematika menyatakan pola dan relasi secara umum, bukan hanya untuk kasus tertentu. Contoh: dalam persamaan $3x + 2 = 11$, huruf $x$ adalah variabel yang mewakili nilai yang harus dicari, yaitu $x = 3$. Dalam fungsi $f(x) = x^2$, variabel $x$ mewakili sebarang bilangan yang dimasukkan ke fungsi."
  },
  {
    "name": "Persamaan",
    "definition": "Pernyataan matematika yang menyatakan bahwa dua ekspresi memiliki nilai yang sama, ditandai dengan tanda sama dengan ($=$).",
    "description": "Persamaan adalah alat utama untuk menyatakan relasi antar besaran dan mencari nilai yang belum diketahui. Contoh: $2x + 5 = 13$ adalah persamaan linear dengan solusi $x = 4$; $x^2 - 4 = 0$ adalah persamaan kuadrat dengan dua solusi $x = 2$ dan $x = -2$. Menyelesaikan persamaan berarti mencari semua nilai variabel yang membuat pernyataan itu benar."
  },
  {
    "name": "Pertidaksamaan",
    "definition": "Pernyataan matematika yang menyatakan bahwa satu ekspresi lebih besar, lebih kecil, atau tidak sama dengan ekspresi lain, menggunakan tanda $<$, $>$, $\\leq$, $\\geq$, atau $\\neq$.",
    "description": "Berbeda dengan persamaan yang solusinya biasanya berupa nilai tunggal, pertidaksamaan sering memiliki solusi berupa rentang atau gabungan interval. Contoh: $2x + 3 < 11$ memiliki solusi $x < 4$, yaitu semua bilangan real yang kurang dari $4$. Pertidaksamaan banyak dipakai dalam optimisasi dan analisis kendala."
  },
  {
    "name": "Barisan",
    "definition": "Urutan objek matematika yang tersusun menurut aturan tertentu, biasanya diindeks oleh bilangan asli atau bilangan bulat tak negatif.",
    "description": "Barisan adalah cara formal untuk menyatakan daftar tak hingga yang tersusun. Contoh: barisan bilangan asli $1, 2, 3, 4, \\ldots$; barisan bilangan genap $2, 4, 6, 8, \\ldots$; barisan Fibonacci $1, 1, 2, 3, 5, 8, 13, \\ldots$ yang setiap sukunya adalah jumlah dua suku sebelumnya. Barisan menjadi fondasi bagi konsep deret dan limit."
  },
  {
    "name": "Deret",
    "definition": "Jumlah dari suku-suku suatu barisan, biasanya dinyatakan dalam bentuk $\\sum_{n=1}^{\\infty} a_n$.",
    "description": "Deret adalah cara matematika menjumlahkan tak hingga banyak suku, dan pertanyaan utamanya adalah apakah jumlah itu konvergen atau divergen. Contoh: deret geometri $1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots$ konvergen ke $2$, sedangkan deret harmonik $1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\cdots$ divergen; jumlahnya tumbuh tanpa batas meskipun setiap sukunya mengecil menuju nol."
  },
  {
    "name": "Turunan",
    "definition": "Laju perubahan sesaat suatu fungsi terhadap variabelnya, didefinisikan sebagai limit dari perbandingan perubahan fungsi terhadap perubahan variabel ketika perubahan itu menuju nol, jika limit tersebut ada.",
    "description": "Turunan mengukur seberapa cepat suatu kuantitas berubah pada titik tertentu; secara geometris, ia menyatakan kemiringan garis singgung pada grafik fungsi. Contoh: jika $f(x) = x^2$, maka $f'(x) = 2x$, sehingga di titik $x = 3$ laju perubahannya adalah $6$. Turunan dipakai luas dalam fisika dan optimisasi."
  },
  {
    "name": "Integral",
    "definition": "Akumulasi perubahan sepanjang suatu interval, didefinisikan sebagai limit jumlah Riemann ketika lebar partisi menuju nol untuk fungsi yang terintegralkan.",
    "description": "Integral adalah operasi kebalikan dari turunan: jika turunan memecah sesuatu menjadi perubahan kecil, integral menggabungkan perubahan kecil itu kembali menjadi total. Contoh: $\\int_0^2 x\\,dx = 2$ menyatakan luas daerah di bawah garis $y = x$ dari $x = 0$ sampai $x = 2$. Integral dipakai untuk menghitung luas, volume, panjang kurva, dan total akumulasi."
  },
  {
    "name": "Kontinuitas",
    "definition": "Sifat fungsi yang tidak memiliki lompatan atau lubang pada suatu titik; secara formal, $\\lim_{x \\to a} f(x) = f(a)$.",
    "description": "Fungsi kontinu adalah fungsi yang grafiknya dapat digambar tanpa mengangkat pena. Contoh: $f(x) = x^2$ kontinu di semua titik, sedangkan $f(x) = \\frac{1}{x}$ tidak kontinu di $x = 0$ karena nilainya melonjak menuju tak hingga. Kontinuitas adalah syarat penting bagi banyak teorema analisis, termasuk Teorema Nilai Antara."
  },
  {
    "name": "Vektor",
    "definition": "Objek matematika yang memiliki besar dan arah, biasanya dinyatakan sebagai pasangan atau tupel bilangan dan dapat dijumlahkan serta dikalikan dengan skalar.",
    "description": "Vektor adalah cara matematika menyatakan kuantitas yang tidak cukup dijelaskan oleh satu angka saja. Contoh: dalam fisika, kecepatan adalah vektor karena memiliki besar, misalnya $50$ km/jam, sekaligus arah, misalnya ke utara. Dalam ruang dua dimensi, vektor $(3, 4)$ menyatakan perpindahan $3$ satuan ke kanan dan $4$ satuan ke atas, dengan panjang $\\sqrt{3^2 + 4^2} = 5$."
  },
  {
    "name": "Matriks",
    "definition": "Susunan bilangan berbentuk persegi panjang yang disusun dalam baris dan kolom, yang dapat dijumlahkan dan dikalikan menurut aturan tertentu.",
    "description": "Matriks adalah alat utama aljabar linear untuk menyatakan transformasi dan sistem persamaan secara kompak. Contoh: matriks $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ memiliki dua baris dan dua kolom. Perkalian matriks dapat menyatakan rotasi, penskalaan, dan pencerminan dalam grafik komputer serta menyelesaikan sistem persamaan linear."
  },
  {
    "name": "Ruang Vektor",
    "definition": "Himpunan objek, disebut vektor, yang dilengkapi dua operasi, yaitu penjumlahan vektor dan perkalian skalar, serta memenuhi delapan aksioma ruang vektor.",
    "description": "Ruang vektor adalah generalisasi dari gagasan vektor di ruang dua atau tiga dimensi ke konteks yang lebih umum. Contoh: himpunan semua pasangan bilangan real $\\mathbb{R}^2$ membentuk ruang vektor; himpunan semua polinomial berderajat paling tinggi 3 juga membentuk ruang vektor. Konsep ini menjadi fondasi aljabar linear, analisis fungsional, dan mekanika kuantum."
  },
  {
    "name": "Probabilitas",
    "definition": "Ukuran numerik antara 0 dan 1 yang menyatakan seberapa besar kemungkinan suatu kejadian terjadi, dengan 0 berarti mustahil dan 1 berarti pasti.",
    "description": "Probabilitas adalah cara formal untuk menangani ketidakpastian dan menjadi fondasi statistika serta machine learning. Contoh: peluang munculnya angka 4 pada dadu adil adalah $\\frac{1}{6}$, peluang munculnya angka genap adalah $\\frac{3}{6} = \\frac{1}{2}$, dan peluang munculnya angka lebih dari 6 adalah $0$. Untuk kejadian saling lepas $A$ dan $B$, berlaku $P(A \\cup B) = P(A) + P(B)$."
  },
  {
    "name": "Distribusi Normal",
    "definition": "Distribusi probabilitas kontinu berbentuk lonceng simetris yang sepenuhnya ditentukan oleh rata-rata $\\mu$ dan simpangan baku $\\sigma$.",
    "description": "Distribusi normal, atau distribusi Gauss, adalah distribusi paling penting dalam statistika karena muncul di mana-mana melalui Teorema Limit Pusat. Contoh: tinggi badan orang dewasa, nilai ujian, dan galat pengukuran sering kali mendekati distribusi normal. Sekitar 68% data berada dalam satu simpangan baku dari rata-rata, 95% dalam dua simpangan baku, dan 99,7% dalam tiga simpangan baku."
  },
  {
    "name": "Graf",
    "definition": "Struktur matematika yang terdiri dari himpunan titik (vertex) dan himpunan sisi (edge) yang menghubungkan pasangan titik-titik tersebut.",
    "description": "Graf adalah alat utama untuk memodelkan jaringan dan relasi, dari pertemanan di media sosial sampai rute penerbangan. Contoh: peta kota dapat dimodelkan sebagai graf, dengan persimpangan sebagai vertex dan jalan sebagai edge. Algoritma pencarian jalur terpendek, seperti Dijkstra, berjalan di atas graf dan menjadi fondasi GPS modern."
  },
  {
    "name": "Kongruensi",
    "definition": "Dua bilangan bulat $a$ dan $b$ dikatakan kongruen modulo $n$ jika selisihnya $a - b$ habis dibagi $n$, ditulis $a \\equiv b \\pmod{n}$.",
    "description": "Kongruensi memungkinkan kita berhitung dalam lingkaran, yaitu hanya memperhatikan sisa pembagian, bukan nilai absolutnya. Contoh: $17 \\equiv 5 \\pmod{12}$ karena $17 - 5 = 12$ habis dibagi $12$; pada jam dinding, pukul 17 sama dengan pukul 5 sore. Konsep ini menjadi fondasi kriptografi RSA yang mengamankan komunikasi internet."
  },
  {
    "name": "Bilangan Asli",
    "definition": "Bilangan yang digunakan untuk mencacah anggota himpunan tidak kosong, biasanya dinyatakan sebagai $\\mathbb{N} = \\{1, 2, 3, \\ldots\\}$ atau $\\mathbb{N} = \\{0, 1, 2, 3, \\ldots\\}$ bergantung pada konvensi.",
    "description": "Bilangan asli adalah fondasi pertama aritmetika: dari bilangan asli dibangun bilangan bulat, rasional, real, dan kompleks. Contoh: $1, 2, 3, 4, 5$ adalah bilangan asli; $0$ kadang dimasukkan dan kadang tidak. Pada bilangan asli berlaku operasi penjumlahan dan perkalian yang tertutup, tetapi pengurangan $2 - 5$ tidak selalu menghasilkan bilangan asli."
  },
  {
    "name": "Bilangan Bulat",
    "definition": "Himpunan bilangan yang terdiri dari bilangan bulat negatif, nol, dan bilangan bulat positif, dinyatakan sebagai $\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$.",
    "description": "Bilangan bulat memperluas bilangan asli agar pengurangan selalu terdefinisi. Contoh: $7 - 10 = -3$ adalah bilangan bulat, sedangkan pada bilangan asli hasil itu tidak tersedia. Himpunan bilangan bulat tertutup terhadap penjumlahan, pengurangan, dan perkalian, tetapi tidak tertutup terhadap pembagian karena $1 \\div 2$ bukan bilangan bulat."
  },
  {
    "name": "Bilangan Rasional",
    "definition": "Bilangan yang dapat dinyatakan sebagai hasil bagi dua bilangan bulat, yaitu $\\mathbb{Q} = \\{\\frac{a}{b} \\mid a, b \\in \\mathbb{Z}, b \\neq 0\\}$.",
    "description": "Bilangan rasional mencakup bilangan bulat dan pecahan. Contoh: $\\frac{3}{4}$, $-\\frac{7}{2}$, $5 = \\frac{5}{1}$, dan $0{,}25 = \\frac{1}{4}$ adalah bilangan rasional. Dalam bentuk desimal, bilangan rasional selalu berhenti atau berulang, misalnya $\\frac{1}{3} = 0{,}333\\ldots$ yang berulang tanpa akhir."
  },
  {
    "name": "Bilangan Irasional",
    "definition": "Bilangan real yang tidak dapat dinyatakan sebagai hasil bagi dua bilangan bulat.",
    "description": "Bilangan irasional memiliki desimal yang tidak berhenti dan tidak berulang. Contoh: $\\sqrt{2} = 1{,}414213\\ldots$, $\\pi = 3{,}141592\\ldots$, dan $e = 2{,}718281\\ldots$ adalah bilangan irasional. Keberadaan bilangan irasional menunjukkan bahwa bilangan rasional tidak cukup untuk mengisi seluruh garis bilangan real."
  },
  {
    "name": "Bilangan Real",
    "definition": "Himpunan semua bilangan yang berkorespondensi satu-satu dengan titik-titik pada garis bilangan, mencakup bilangan rasional dan irasional, dinyatakan sebagai $\\mathbb{R}$.",
    "description": "Bilangan real adalah semesta utama dalam kalkulus dan analisis. Contoh: $-3$, $0$, $\\frac{5}{7}$, $\\sqrt{2}$, dan $\\pi$ semuanya bilangan real. Setiap bilangan real dapat diurutkan pada garis bilangan, sehingga konsep pertidaksamaan, interval, jarak, dan limit dapat didefinisikan secara formal."
  },
  {
    "name": "Bilangan Kompleks",
    "definition": "Bilangan berbentuk $a + bi$ dengan $a, b \\in \\mathbb{R}$ dan $i^2 = -1$, dinyatakan sebagai $\\mathbb{C}$.",
    "description": "Bilangan kompleks memperluas bilangan real dengan menambahkan satuan imajiner $i$. Contoh: $3 + 4i$ memiliki bagian real $3$ dan bagian imajiner $4$; bilangan $i$ sendiri memenuhi $i^2 = -1$, sesuatu yang tidak mungkin pada bilangan real. Bilangan kompleks menjadi alat penting dalam persamaan diferensial, sinyal, dan mekanika kuantum."
  },
  {
    "name": "Operasi Biner",
    "definition": "Fungsi yang memetakan setiap pasangan terurut anggota suatu himpunan ke satu anggota himpunan yang sama, yaitu $* : S \\times S \\to S$.",
    "description": "Operasi biner memformalkan gagasan operasi seperti penjumlahan dan perkalian. Contoh: penjumlahan $+ : \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z}$ adalah operasi biner pada bilangan bulat karena $a + b$ selalu bilangan bulat. Sebaliknya, pembagian bukan operasi biner pada $\\mathbb{Z}$ karena $1 \\div 2$ tidak berada di $\\mathbb{Z}$."
  },
  {
    "name": "Relasi",
    "definition": "Himpunan pasangan terurut yang menyatakan hubungan antara anggota dua himpunan, biasanya $R \\subseteq A \\times B$.",
    "description": "Relasi adalah generalisasi dari fungsi: satu anggota boleh berpasangan dengan beberapa anggota lain. Contoh: relasi kurang dari pada bilangan asli dinyatakan oleh $\\{(1,2), (1,3), (2,3), \\ldots\\}$; relasi orang tua dari pada himpunan manusia juga merupakan relasi. Fungsi adalah relasi khusus yang setiap anggota domainnya muncul tepat satu kali."
  },
  {
    "name": "Relasi Ekuivalensi",
    "definition": "Relasi pada suatu himpunan yang bersifat refleksif, simetris, dan transitif.",
    "description": "Relasi ekuivalensi mengelompokkan anggota himpunan menjadi kelas-kelas ekuivalensi yang saling lepas. Contoh: pada bilangan bulat, relasi $a \\equiv b \\pmod{n}$ adalah relasi ekuivalensi karena refleksif, simetris, dan transitif. Relasi ini mempartisi $\\mathbb{Z}$ menjadi kelas-kelas ekuivalensi $[0], [1], [2]$ modulo $3$."
  },
  {
    "name": "Fungsi Injektif",
    "definition": "Fungsi $f : A \\to B$ yang memenuhi sifat: jika $f(a) = f(b)$, maka $a = b$.",
    "description": "Fungsi injektif memastikan tidak ada dua input berbeda yang menghasilkan output sama. Contoh: $f(x) = 2x$ pada bilangan real adalah injektif karena $2a = 2b$ hanya mungkin jika $a = b$. Sebaliknya, $f(x) = x^2$ pada $\\mathbb{R}$ tidak injektif karena $f(2) = f(-2) = 4$."
  },
  {
    "name": "Fungsi Surjektif",
    "definition": "Fungsi $f : A \\to B$ yang memenuhi sifat: untuk setiap $b \\in B$, terdapat $a \\in A$ sehingga $f(a) = b$.",
    "description": "Fungsi surjektif memastikan seluruh kodomain terpakai sebagai output. Contoh: $f : \\mathbb{R} \\to \\mathbb{R}$ dengan $f(x) = x^3$ adalah surjektif karena setiap bilangan real memiliki akar kubik real. Sebaliknya, $f : \\mathbb{R} \\to \\mathbb{R}$ dengan $f(x) = x^2$ tidak surjektif karena tidak ada $x$ yang memenuhi $x^2 = -1$."
  },
  {
    "name": "Fungsi Bijektif",
    "definition": "Fungsi yang sekaligus injektif dan surjektif, sehingga setiap anggota domain berpasangan tepat satu dengan setiap anggota kodomain.",
    "description": "Fungsi bijektif memungkinkan pembentukan fungsi invers. Contoh: $f : \\mathbb{R} \\to \\mathbb{R}$ dengan $f(x) = 3x + 1$ adalah bijektif; setiap $y$ memiliki tepat satu prapeta $x = \\frac{y - 1}{3}$. Karena bijektif, fungsi ini memiliki invers $f^{-1}(y) = \\frac{y - 1}{3}$."
  },
  {
    "name": "Fungsi Invers",
    "definition": "Fungsi $f^{-1} : B \\to A$ yang membalik pemetaan fungsi bijektif $f : A \\to B$, sehingga $f^{-1}(f(x)) = x$ dan $f(f^{-1}(y)) = y$.",
    "description": "Fungsi invers hanya terdefinisi jika fungsi asalnya bijektif. Contoh: jika $f(x) = 2x + 3$, maka $f^{-1}(x) = \\frac{x - 3}{2}$. Invers fungsi bukan kebalikan nilai, melainkan kebalikan pemetaan: jika $f$ memetakan $2$ ke $7$, maka $f^{-1}$ memetakan $7$ kembali ke $2$."
  },
  {
    "name": "Komposisi Fungsi",
    "definition": "Operasi menggabungkan dua fungsi dengan menerapkan satu fungsi terlebih dahulu, lalu hasilnya diterapkan pada fungsi kedua, ditulis $(g \\circ f)(x) = g(f(x))$.",
    "description": "Komposisi fungsi menyatakan rantai pemrosesan. Contoh: jika $f(x) = x + 1$ dan $g(x) = x^2$, maka $(g \\circ f)(x) = g(f(x)) = (x + 1)^2$. Sebaliknya, $(f \\circ g)(x) = f(g(x)) = x^2 + 1$. Secara umum $g \\circ f \\neq f \\circ g$, sehingga komposisi fungsi tidak komutatif."
  },
  {
    "name": "Domain",
    "definition": "Himpunan semua nilai input yang diperbolehkan untuk suatu fungsi.",
    "description": "Domain menentukan batas nilai yang dapat dimasukkan ke fungsi. Contoh: fungsi $f(x) = \\frac{1}{x}$ memiliki domain $\\mathbb{R} \\setminus \\{0\\}$ karena pembagian dengan nol tidak terdefinisi. Fungsi $g(x) = \\sqrt{x}$ dengan nilai real memiliki domain $x \\geq 0$ karena akar kuadrat bilangan negatif tidak real."
  },
  {
    "name": "Kodomain",
    "definition": "Himpunan tujuan tempat nilai fungsi dipetakan, sebelum dibatasi oleh nilai yang benar-benar tercapai.",
    "description": "Kodomain adalah himpunan yang dideklarasikan sebagai tujuan fungsi, sedangkan range adalah himpunan nilai yang benar-benar muncul. Contoh: fungsi $f : \\mathbb{R} \\to \\mathbb{R}$ dengan $f(x) = x^2$ memiliki kodomain $\\mathbb{R}$, tetapi range-nya hanya $[0, \\infty)$. Kodomain boleh lebih besar daripada range."
  },
  {
    "name": "Range",
    "definition": "Himpunan semua nilai output yang benar-benar dihasilkan oleh suatu fungsi, disebut juga daerah hasil.",
    "description": "Range adalah bayangan dari domain di bawah fungsi. Contoh: untuk $f(x) = x^2$ dengan domain $\\mathbb{R}$, range-nya adalah $[0, \\infty)$ karena kuadrat selalu tidak negatif. Untuk $f(x) = \\sin x$ dengan domain $\\mathbb{R}$, range-nya adalah $[-1, 1]$."
  },
  {
    "name": "Asimtot",
    "definition": "Garis yang didekati oleh grafik suatu fungsi ketika variabel bebas menuju tak hingga atau menuju suatu titik tertentu.",
    "description": "Asimtot menjelaskan perilaku grafik di jauh tak hingga atau di dekat titik singular. Contoh: grafik $f(x) = \\frac{1}{x}$ memiliki asimtot vertikal $x = 0$ dan asimtot horizontal $y = 0$. Grafik $f(x) = \\frac{x^2 + 1}{x}$ memiliki asimtot miring $y = x$ karena $\\frac{x^2 + 1}{x} = x + \\frac{1}{x}$."
  },
  {
    "name": "Kekontinuan Seragam",
    "definition": "Sifat fungsi $f : A \\to \\mathbb{R}$ yang memenuhi: untuk setiap $\\epsilon > 0$ terdapat $\\delta > 0$ sehingga untuk semua $x, y \\in A$ dengan $|x - y| < \\delta$ berlaku $|f(x) - f(y)| < \\epsilon$.",
    "description": "Kekontinuan seragam lebih kuat daripada kekontinuan biasa karena satu $\\delta$ berlaku untuk seluruh domain, bukan bergantung pada titik. Contoh: $f(x) = x^2$ kontinu pada $\\mathbb{R}$ tetapi tidak kontinu seragam pada $\\mathbb{R}$; namun $f(x) = x^2$ kontinu seragam pada interval tertutup $[0, 1]$."
  },
  {
    "name": "Turunan Parsial",
    "definition": "Turunan fungsi multivariabel terhadap satu variabel dengan menganggap variabel lain konstan, ditulis $\\frac{\\partial f}{\\partial x}$.",
    "description": "Turunan parsial mengukur laju perubahan fungsi terhadap satu arah saja. Contoh: jika $f(x, y) = x^2 y + 3y$, maka $\\frac{\\partial f}{\\partial x} = 2xy$ dan $\\frac{\\partial f}{\\partial y} = x^2 + 3$. Turunan parsial menjadi dasar gradien, diferensial total, dan optimisasi multivariabel."
  },
  {
    "name": "Gradien",
    "definition": "Vektor yang komponen-komponennya adalah turunan parsial suatu fungsi skalar, ditulis $\\nabla f = (\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\ldots)$.",
    "description": "Gradien menunjukkan arah kenaikan tercepat suatu fungsi. Contoh: jika $f(x, y) = x^2 + y^2$, maka $\\nabla f = (2x, 2y)$. Di titik $(1, 2)$, gradiennya adalah $(2, 4)$, yang menunjuk ke arah kenaikan fungsi paling cepat. Gradien juga tegak lurus terhadap kurva level."
  },
  {
    "name": "Turunan Berarah",
    "definition": "Laju perubahan fungsi pada suatu titik dalam arah vektor satuan $\\mathbf{u}$, didefinisikan sebagai $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$ untuk fungsi yang terdiferensialkan.",
    "description": "Turunan berarah memperumum turunan parsial ke arah sembarang. Contoh: jika $f(x, y) = x^2 + y^2$ dan $\\mathbf{u} = (\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}})$, maka di titik $(1, 1)$ turunan berarahnya adalah $(2, 2) \\cdot (\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}) = 2\\sqrt{2}$. Nilai ini menyatakan laju perubahan fungsi sepanjang arah diagonal."
  },
  {
    "name": "Aturan Rantai",
    "definition": "Aturan untuk menurunkan fungsi komposisi: jika $y = f(u)$ dan $u = g(x)$, maka $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$.",
    "description": "Aturan rantai memungkinkan penurunan fungsi bertingkat. Contoh: jika $y = (3x + 1)^5$, misalkan $u = 3x + 1$, maka $\\frac{dy}{dx} = 5u^4 \\cdot 3 = 15(3x + 1)^4$. Aturan ini menjadi alat utama dalam kalkulus, fisika, dan backpropagation pada jaringan saraf."
  },
  {
    "name": "Teorema Rolle",
    "definition": "Jika $f$ kontinu pada $[a, b]$, terdiferensialkan pada $(a, b)$, dan $f(a) = f(b)$, maka terdapat $c \\in (a, b)$ sehingga $f'(c) = 0$.",
    "description": "Teorema Rolle menjamin adanya titik dengan garis singgung horizontal jika nilai di kedua ujung interval sama. Contoh: $f(x) = x^2 - 4x + 3$ pada $[1, 3]$ memenuhi $f(1) = f(3) = 0$, sehingga terdapat $c = 2$ dengan $f'(2) = 0$. Teorema ini menjadi dasar Teorema Nilai Rata-rata."
  },
  {
    "name": "Teorema Nilai Rata-rata",
    "definition": "Jika $f$ kontinu pada $[a, b]$ dan terdiferensialkan pada $(a, b)$, maka terdapat $c \\in (a, b)$ sehingga $f'(c) = \\frac{f(b) - f(a)}{b - a}$.",
    "description": "Teorema Nilai Rata-rata menyatakan bahwa suatu fungsi pasti memiliki titik yang kemiringan garis singgungnya sama dengan kemiringan garis secan antara dua titik ujung. Contoh: untuk $f(x) = x^2$ pada $[0, 2]$, kemiringan secan adalah $\\frac{4 - 0}{2 - 0} = 2$, dan $f'(c) = 2c = 2$ dipenuhi oleh $c = 1$."
  },
  {
    "name": "Teorema Nilai Antara",
    "definition": "Jika $f$ kontinu pada interval tertutup $[a, b]$ dan $k$ berada di antara $f(a)$ dan $f(b)$, maka terdapat $c \\in [a, b]$ sehingga $f(c) = k$.",
    "description": "Teorema Nilai Antara menjamin bahwa fungsi kontinu tidak melompati nilai tertentu. Contoh: jika $f(x) = x^3 - x - 1$ memenuhi $f(1) = -1$ dan $f(2) = 5$, maka terdapat $c \\in (1, 2)$ dengan $f(c) = 0$. Teorema ini sering dipakai untuk membuktikan keberadaan akar persamaan."
  },
  {
    "name": "Maksimum dan Minimum Lokal",
    "definition": "Nilai fungsi di titik $c$ yang lebih besar atau lebih kecil daripada nilai fungsi di semua titik dalam suatu lingkungan terbuka di sekitar $c$, kecuali mungkin di $c$ sendiri.",
    "description": "Maksimum lokal adalah puncak kecil pada grafik, sedangkan minimum lokal adalah lembah kecil. Contoh: $f(x) = x^3 - 3x$ memiliki maksimum lokal di $x = -1$ dengan nilai $2$ dan minimum lokal di $x = 1$ dengan nilai $-2$. Titik kritis terjadi ketika $f'(x) = 0$ atau $f'(x)$ tidak ada."
  },
  {
    "name": "Optimisasi",
    "definition": "Proses mencari nilai maksimum atau minimum suatu fungsi, sering kali dengan kendala tertentu.",
    "description": "Optimisasi adalah penerapan turunan untuk mengambil keputusan terbaik. Contoh: mencari ukuran persegi panjang dengan keliling tetap yang luasnya maksimum menghasilkan persegi. Dalam optimisasi berkendala, metode pengali Lagrange digunakan untuk memaksimumkan $f(x, y)$ dengan syarat $g(x, y) = 0$."
  },
  {
    "name": "Integral Tentu",
    "definition": "Integral yang dihitung pada interval $[a, b]$, didefinisikan sebagai limit jumlah Riemann, ditulis $\\int_a^b f(x)\\,dx$.",
    "description": "Integral tentu menghasilkan suatu bilangan yang menyatakan akumulasi atau luas bertanda. Contoh: $\\int_0^1 2x\\,dx = 1$ menyatakan luas daerah di bawah garis $y = 2x$ dari $x = 0$ sampai $x = 1$. Jika fungsi berada di bawah sumbu-$x$, nilai integralnya negatif karena luas dihitung bertanda."
  },
  {
    "name": "Integral Tak Tentu",
    "definition": "Himpunan semua antiturunan dari suatu fungsi, ditulis $\\int f(x)\\,dx = F(x) + C$ dengan $F'(x) = f(x)$.",
    "description": "Integral tak tentu menghasilkan keluarga fungsi yang berbeda oleh konstanta. Contoh: $\\int 2x\\,dx = x^2 + C$ karena turunan $x^2 + C$ adalah $2x$. Konstanta $C$ penting karena turunan konstanta adalah nol, sehingga banyak fungsi memiliki turunan yang sama."
  },
  {
    "name": "Teorema Dasar Kalkulus",
    "definition": "Teorema yang menghubungkan turunan dan integral: jika $f$ kontinu pada $[a, b]$ dan $F(x) = \\int_a^x f(t)\\,dt$, maka $F'(x) = f(x)$.",
    "description": "Teorema Dasar Kalkulus menyatakan bahwa turunan dan integral adalah operasi kebalikan. Contoh: jika $F(x) = \\int_0^x t^2\\,dt$, maka $F'(x) = x^2$. Teorema ini juga memberikan cara menghitung integral tentu melalui antiturunan: $\\int_a^b f(x)\\,dx = F(b) - F(a)$."
  },
  {
    "name": "Deret Taylor",
    "definition": "Representasi fungsi yang cukup halus sebagai deret tak hingga di sekitar titik $a$, yaitu $f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x - a)^n$.",
    "description": "Deret Taylor menghampiri fungsi rumit dengan polinomial. Contoh: $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$ di sekitar $a = 0$. Dengan memotong deret pada suku tertentu, diperoleh hampiran polinomial yang semakin akurat ketika jumlah suku diperbesar."
  },
  {
    "name": "Deret Maclaurin",
    "definition": "Deret Taylor yang dipusatkan di $a = 0$, yaitu $f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!}x^n$.",
    "description": "Deret Maclaurin adalah kasus khusus deret Taylor yang paling sering dipakai. Contoh: $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ dan $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$. Deret ini memungkinkan perhitungan nilai fungsi menggunakan operasi dasar."
  },
  {
    "name": "Deret Fourier",
    "definition": "Representasi fungsi periodik sebagai jumlah tak hingga fungsi sinus dan kosinus, yaitu $f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} (a_n \\cos nx + b_n \\sin nx)$.",
    "description": "Deret Fourier menguraikan sinyal menjadi komponen frekuensi. Contoh: gelombang persegi dapat dinyatakan sebagai jumlah sinus dengan frekuensi ganjil. Konsep ini menjadi dasar analisis sinyal, pemrosesan audio, dan persamaan diferensial parsial."
  },
  {
    "name": "Konvergensi Mutlak",
    "definition": "Sifat deret $\\sum a_n$ yang deret nilai mutlaknya $\\sum |a_n|$ konvergen.",
    "description": "Konvergensi mutlak lebih kuat daripada konvergensi biasa. Contoh: deret $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}$ konvergen mutlak karena $\\sum \\frac{1}{n^2}$ konvergen. Jika suatu deret konvergen mutlak, maka deret itu juga konvergen biasa, dan suku-sukunya boleh diatur ulang tanpa mengubah jumlah."
  },
  {
    "name": "Konvergensi Bersyarat",
    "definition": "Sifat deret yang konvergen tetapi tidak konvergen mutlak.",
    "description": "Konvergensi bersyarat bergantung pada urutan suku. Contoh: deret harmonik berganti tanda $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n}$ konvergen, tetapi $\\sum \\frac{1}{n}$ divergen, sehingga konvergensinya bersyarat. Deret seperti ini dapat diatur ulang untuk menuju nilai lain."
  },
  {
    "name": "Uji Rasio",
    "definition": "Uji konvergensi deret dengan menghitung $L = \\lim_{n \\to \\infty} |\\frac{a_{n+1}}{a_n}|$; deret konvergen mutlak jika $L < 1$ dan divergen jika $L > 1$.",
    "description": "Uji rasio membandingkan besar suku berikutnya terhadap suku sekarang. Contoh: untuk $\\sum \\frac{1}{n!}$, $L = \\lim_{n \\to \\infty} \\frac{1}{n+1} = 0 < 1$, sehingga deret konvergen. Jika $L = 1$, uji rasio tidak memberikan kesimpulan."
  },
  {
    "name": "Uji Banding",
    "definition": "Uji konvergensi untuk deret dengan suku nonnegatif dengan membandingkan suku-suku deret yang diselidiki dengan deret lain yang konvergensinya sudah diketahui.",
    "description": "Uji banding memanfaatkan pertidaksamaan antar suku. Contoh: karena $0 \\leq \\frac{1}{n^2 + n} \\leq \\frac{1}{n^2}$ dan $\\sum \\frac{1}{n^2}$ konvergen, maka $\\sum \\frac{1}{n^2 + n}$ juga konvergen. Jika deret pembanding divergen dan suku yang diselidiki lebih besar, maka deret itu divergen."
  },
  {
    "name": "Deret Geometri",
    "definition": "Deret berbentuk $\\sum_{n=0}^{\\infty} ar^n$ dengan rasio tetap $r$; konvergen ke $\\frac{a}{1-r}$ jika $|r| < 1$.",
    "description": "Deret geometri adalah deret paling dasar yang konvergensinya mudah ditentukan. Contoh: $1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots$ memiliki $a = 1$ dan $r = \\frac{1}{2}$, sehingga jumlahnya $\\frac{1}{1 - 1/2} = 2$. Jika $|r| \\geq 1$, deret geometri divergen."
  },
  {
    "name": "Deret Harmonik",
    "definition": "Deret berbentuk $\\sum_{n=1}^{\\infty} \\frac{1}{n}$, yang divergen meskipun suku-sukunya menuju nol.",
    "description": "Deret harmonik adalah contoh penting bahwa suku menuju nol tidak menjamin deret konvergen. Contoh: $1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\cdots$ tumbuh tanpa batas, hanya sangat lambat. Sebaliknya, deret harmonik berganti tanda $\\sum \\frac{(-1)^{n+1}}{n}$ konvergen."
  },
  {
    "name": "Suku Banyak",
    "definition": "Fungsi berbentuk $P(x) = a_n x^n + a_{n-1} x^{n-1} + \\cdots + a_1 x + a_0$ dengan $a_n \\neq 0$ dan $n$ bilangan bulat tidak negatif.",
    "description": "Suku banyak atau polinomial adalah fungsi paling sederhana setelah fungsi linear. Contoh: $P(x) = 2x^3 - 5x^2 + x - 7$ adalah polinomial berderajat 3. Polinomial tertutup terhadap penjumlahan, pengurangan, dan perkalian, serta memiliki perilaku yang mudah dianalisis melalui akar dan derajatnya."
  },
  {
    "name": "Akar Suku Banyak",
    "definition": "Nilai $r$ yang memenuhi $P(r) = 0$ untuk suatu suku banyak $P(x)$.",
    "description": "Akar polinomial adalah titik potong grafik dengan sumbu-$x$. Contoh: $P(x) = x^2 - 5x + 6$ memiliki akar $x = 2$ dan $x = 3$ karena $P(2) = P(3) = 0$. Menurut Teorema Dasar Aljabar, polinomial berderajat $n$ memiliki tepat $n$ akar kompleks jika dihitung dengan multiplisitas."
  },
  {
    "name": "Faktorisasi",
    "definition": "Proses menyatakan suatu ekspresi matematika sebagai hasil kali faktor-faktor yang lebih sederhana.",
    "description": "Faktorisasi mempermudah penyelesaian persamaan dan penyederhanaan pecahan. Contoh: $x^2 - 9 = (x - 3)(x + 3)$ dan $x^2 + 5x + 6 = (x + 2)(x + 3)$. Pada bilangan bulat, faktorisasi prima menyatakan setiap bilangan bulat lebih dari 1 sebagai hasil kali bilangan prima secara unik."
  },
  {
    "name": "Aljabar Boolean",
    "definition": "Struktur aljabar yang memodelkan logika proposisional dengan dua nilai, biasanya $0$ dan $1$, serta operasi AND, OR, dan NOT.",
    "description": "Aljabar Boolean menjadi dasar rangkaian digital dan ilmu komputer. Contoh: $1 \\land 0 = 0$, $1 \\lor 0 = 1$, dan $\\neg 0 = 1$. Hukum distributif $a \\land (b \\lor c) = (a \\land b) \\lor (a \\land c)$ berlaku dalam aljabar Boolean dan dipakai untuk menyederhanakan rangkaian logika."
  },
  {
    "name": "Logika Proposisional",
    "definition": "Cabang logika yang mempelajari pernyataan yang memiliki nilai benar atau salah, serta cara menggabungkannya dengan operator logika.",
    "description": "Logika proposisional memformalkan penalaran dengan simbol seperti $p$, $q$, dan operator $\\neg$, $\\land$, $\\lor$, $\\Rightarrow$, $\\Leftrightarrow$. Contoh: jika $p$ menyatakan hujan turun dan $q$ menyatakan jalan basah, maka $p \\Rightarrow q$ menyatakan jika hujan turun maka jalan basah. Tabel kebenaran digunakan untuk menentukan nilai kebenaran pernyataan majemuk."
  },
  {
    "name": "Implikasi",
    "definition": "Pernyataan logika berbentuk jika $p$ maka $q$, ditulis $p \\Rightarrow q$, yang bernilai salah hanya ketika $p$ benar dan $q$ salah.",
    "description": "Implikasi menyatakan hubungan syarat cukup dan syarat perlu. Contoh: untuk semua bilangan real $x$, pernyataan $x > 2 \\Rightarrow x^2 > 4$ bernilai benar. Kontraposisinya $\\neg q \\Rightarrow \\neg p$ ekuivalen dengan implikasi asal, sedangkan konversnya $q \\Rightarrow p$ belum tentu benar."
  },
  {
    "name": "Kontraposisi",
    "definition": "Pernyataan $\\neg q \\Rightarrow \\neg p$ yang ekuivalen secara logika dengan implikasi $p \\Rightarrow q$.",
    "description": "Kontraposisi sering dipakai untuk membuktikan implikasi secara tidak langsung. Contoh: pernyataan jika $n^2$ genap maka $n$ genap memiliki kontraposisi jika $n$ ganjil maka $n^2$ ganjil. Membuktikan kontraposisi sama sahnya dengan membuktikan pernyataan asal."
  },
  {
    "name": "Kuantor Universal",
    "definition": "Simbol $\\forall$ yang menyatakan bahwa suatu pernyataan berlaku untuk semua anggota himpunan tertentu.",
    "description": "Kuantor universal menyatakan pernyataan menyeluruh. Contoh: $\\forall x \\in \\mathbb{R}, x^2 \\geq 0$ berarti setiap bilangan real memiliki kuadrat tidak negatif. Untuk membuktikan pernyataan universal, diperlukan argumen umum; untuk menyangkalnya, cukup satu contoh penyangkal."
  },
  {
    "name": "Kuantor Eksistensial",
    "definition": "Simbol $\\exists$ yang menyatakan bahwa terdapat paling sedikit satu anggota himpunan yang memenuhi suatu pernyataan.",
    "description": "Kuantor eksistensial menyatakan keberadaan. Contoh: $\\exists x \\in \\mathbb{R}, x^2 = 4$ benar karena $x = 2$ atau $x = -2$ memenuhi. Untuk membuktikan pernyataan eksistensial, cukup menemukan satu contoh; untuk menyangkalnya, perlu menunjukkan tidak ada satu pun yang memenuhi."
  },
  {
    "name": "Induksi Matematika",
    "definition": "Metode pembuktian pernyataan untuk semua bilangan asli dengan dua langkah: basis induksi dan langkah induksi.",
    "description": "Induksi matematika bekerja seperti deret domino. Contoh: untuk membuktikan $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$, pertama buktikan untuk $n = 1$, lalu asumsikan benar untuk $n = k$ dan buktikan untuk $n = k + 1$. Jika kedua langkah berhasil, pernyataan benar untuk semua bilangan asli."
  },
  {
    "name": "Kombinatorika",
    "definition": "Cabang matematika yang mempelajari cara menghitung, menyusun, dan mengatur objek-objek diskret.",
    "description": "Kombinatorika menjadi dasar peluang, algoritma, dan optimisasi diskret. Contoh: menghitung banyak cara memilih 3 anggota dari 10 orang, banyak susunan huruf, atau banyak lintasan pada graf. Prinsip dasar yang sering dipakai adalah aturan penjumlahan, aturan perkalian, permutasi, dan kombinasi."
  },
  {
    "name": "Permutasi",
    "definition": "Susunan berurutan dari sebagian atau seluruh anggota suatu himpunan, dengan urutan diperhatikan.",
    "description": "Permutasi menghitung banyak cara menyusun objek ketika urutan penting. Contoh: banyak permutasi 3 huruf dari $A, B, C$ adalah $3! = 6$, yaitu $ABC$, $ACB$, $BAC$, $BCA$, $CAB$, dan $CBA$. Secara umum, banyak permutasi $r$ objek dari $n$ objek adalah $P(n, r) = \\frac{n!}{(n-r)!}$."
  },
  {
    "name": "Kombinasi",
    "definition": "Pemilihan sebagian atau seluruh anggota suatu himpunan tanpa memperhatikan urutan.",
    "description": "Kombinasi menghitung banyak cara memilih objek ketika urutan tidak penting. Contoh: banyak cara memilih 2 orang dari 4 orang adalah $\\binom{4}{2} = 6$. Secara umum, $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$. Kombinasi sering muncul dalam peluang, statistika, dan teorema binomial."
  },
  {
    "name": "Peluang Bersyarat",
    "definition": "Peluang kejadian $A$ terjadi dengan syarat kejadian $B$ telah terjadi, ditulis $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ dengan $P(B) > 0$.",
    "description": "Peluang bersyarat memperbarui peluang setelah informasi tambahan diketahui. Contoh: pada pelemparan dadu, peluang muncul angka 2 dengan syarat muncul angka genap adalah $\\frac{1/6}{3/6} = \\frac{1}{3}$. Konsep ini menjadi dasar Teorema Bayes dan pembelajaran mesin probabilistik."
  },
  {
    "name": "Kejadian Saling Bebas",
    "definition": "Dua kejadian $A$ dan $B$ yang memenuhi $P(A \\cap B) = P(A)P(B)$.",
    "description": "Kejadian saling bebas berarti terjadinya satu kejadian tidak mengubah peluang kejadian lain. Contoh: hasil pelemparan dua dadu berbeda adalah saling bebas; peluang dadu pertama 6 dan dadu kedua 6 adalah $\\frac{1}{6} \\cdot \\frac{1}{6} = \\frac{1}{36}$. Saling bebas berbeda dari saling lepas."
  },
  {
    "name": "Variabel Acak",
    "definition": "Fungsi yang memetakan setiap hasil dalam ruang sampel ke suatu bilangan real.",
    "description": "Variabel acak mengubah hasil percobaan menjadi angka agar dapat dianalisis. Contoh: pada pelemparan dua koin, variabel acak $X$ menyatakan banyak sisi angka yang muncul, sehingga $X$ bernilai $0, 1$, atau $2$. Variabel acak dapat diskret atau kontinu, dan memiliki distribusi peluang."
  },
  {
    "name": "Nilai Harapan",
    "definition": "Rata-rata tertimbang nilai variabel acak menurut peluangnya, ditulis $E[X] = \\sum x P(X = x)$ untuk variabel diskret.",
    "description": "Nilai harapan menyatakan pusat distribusi dalam jangka panjang. Contoh: pada pelemparan dadu adil, $E[X] = 1 \\cdot \\frac{1}{6} + 2 \\cdot \\frac{1}{6} + \\cdots + 6 \\cdot \\frac{1}{6} = 3{,}5$. Nilai harapan tidak harus merupakan nilai yang mungkin muncul, tetapi menunjukkan kecenderungan rata-rata."
  },
  {
    "name": "Variansi",
    "definition": "Ukuran sebaran nilai variabel acak terhadap nilai harapannya, ditulis $\\operatorname{Var}(X) = E[(X - \\mu)^2]$ dengan $\\mu = E[X]$.",
    "description": "Variansi mengukur seberapa jauh nilai-nilai tersebar dari rata-rata. Contoh: data $\\{2, 4, 6\\}$ memiliki rata-rata $4$ dan variansi populasi $\\frac{(2-4)^2 + (4-4)^2 + (6-4)^2}{3} = \\frac{8}{3}$. Akar kuadrat variansi disebut simpangan baku, yang memiliki satuan sama dengan data asal."
  },
  {
    "name": "Distribusi Binomial",
    "definition": "Distribusi peluang banyak keberhasilan dalam $n$ percobaan Bernoulli independen dengan peluang keberhasilan $p$, ditulis $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.",
    "description": "Distribusi binomial memodelkan percobaan berulang dengan dua hasil. Contoh: peluang muncul tepat 3 angka dalam 5 pelemparan koin adil adalah $\\binom{5}{3} (\\frac{1}{2})^3 (\\frac{1}{2})^2 = \\frac{10}{32}$. Nilai harapannya $np$ dan variansinya $np(1-p)$."
  },
  {
    "name": "Distribusi Poisson",
    "definition": "Distribusi peluang banyak kejadian langka dalam interval waktu atau ruang tertentu, ditulis $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$ dengan $\\lambda$ rata-rata kejadian.",
    "description": "Distribusi Poisson memodelkan kejadian diskret yang terjadi secara acak dan independen. Contoh: banyak panggilan telepon per menit di call center, banyak kecelakaan per hari, atau banyak partikel radioaktif yang terdeteksi per detik. Nilai harapan dan variansinya keduanya sama dengan $\\lambda$."
  },
  {
    "name": "Ruang Sampel",
    "definition": "Himpunan semua hasil yang mungkin dari suatu percobaan acak, biasanya dilambangkan dengan $S$ atau $\\Omega$.",
    "description": "Ruang sampel mendefinisikan semesta hasil sebelum peluang dihitung. Contoh: pada pelemparan satu dadu, $S = \\{1, 2, 3, 4, 5, 6\\}$; pada pelemparan dua koin, $S = \\{AA, AG, GA, GG\\}$. Kejadian adalah himpunan bagian dari ruang sampel."
  },
  {
    "name": "Aksioma",
    "definition": "Pernyataan dasar yang diterima benar tanpa pembuktian dan menjadi titik awal bagi pengembangan teori matematika.",
    "description": "Aksioma membentuk fondasi sistem deduktif. Contoh: aksioma Peano mendefinisikan bilangan asli melalui elemen awal dan fungsi penerus; aksioma grup mendefinisikan sifat-sifat dasar operasi grup. Dari aksioma, semua teorema diturunkan secara logis."
  },
  {
    "name": "Teorema",
    "definition": "Pernyataan matematika yang telah dibuktikan kebenarannya secara logis berdasarkan aksioma, definisi, dan hasil sebelumnya.",
    "description": "Teorema adalah hasil utama dalam bangunan matematika. Contoh: Teorema Pythagoras menyatakan bahwa pada segitiga siku-siku berlaku $a^2 + b^2 = c^2$. Sebuah pernyataan baru disebut teorema setelah memiliki bukti yang valid, bukan sekadar tampak benar dari contoh."
  },
  {
    "name": "Lemma",
    "definition": "Teorema bantu yang digunakan untuk membuktikan teorema lain yang lebih besar.",
    "description": "Lemma biasanya bukan tujuan akhir, tetapi batu loncatan dalam pembuktian. Contoh: Lemma Zorn digunakan untuk membuktikan keberadaan basis pada ruang vektor berdimensi tak hingga. Meskipun disebut bantu, lemma dapat memiliki kegunaan penting dan sering dinamai menurut penemunya."
  },
  {
    "name": "Korolari",
    "definition": "Pernyataan yang merupakan konsekuensi langsung dan mudah dari suatu teorema yang telah dibuktikan.",
    "description": "Korolari tidak memerlukan bukti panjang karena dapat diturunkan segera dari teorema induknya. Contoh: dari Teorema Nilai Rata-rata dapat diturunkan korolari bahwa jika $f'(x) = 0$ pada suatu interval, maka $f$ konstan pada interval itu. Korolari membantu memperluas dampak suatu teorema."
  },
  {
    "name": "Konjektur",
    "definition": "Pernyataan matematika yang diyakini benar berdasarkan bukti empiris atau pola, tetapi belum terbukti secara formal.",
    "description": "Konjektur adalah tebakan terdidik yang menunggu pembuktian atau penyangkalan. Contoh: Konjektur Goldbach menyatakan bahwa setiap bilangan genap lebih besar dari 2 dapat dinyatakan sebagai jumlah dua bilangan prima. Konjektur dapat berubah menjadi teorema jika berhasil dibuktikan, atau gugur jika ditemukan contoh penyangkal."
  },
  {
    "name": "Bukti Langsung",
    "definition": "Metode pembuktian yang dimulai dari hipotesis dan melalui langkah logis menuju kesimpulan yang ingin dibuktikan.",
    "description": "Bukti langsung adalah bentuk pembuktian paling umum. Contoh: untuk membuktikan jika $n$ genap maka $n^2$ genap, misalkan $n = 2k$, maka $n^2 = 4k^2 = 2(2k^2)$, sehingga $n^2$ genap. Setiap langkah mengikuti definisi dan aturan inferensi yang sah."
  },
  {
    "name": "Bukti Kontradiksi",
    "definition": "Metode pembuktian dengan mengasumsikan negasi dari pernyataan yang ingin dibuktikan, lalu menunjukkan bahwa asumsi itu menghasilkan kontradiksi.",
    "description": "Bukti kontradiksi sering dipakai ketika bukti langsung sulit. Contoh: untuk membuktikan $\\sqrt{2}$ irasional, asumsikan $\\sqrt{2} = \\frac{a}{b}$ dengan $a, b$ bulat dan saling prima; manipulasi aljabar menghasilkan $a$ dan $b$ keduanya genap, bertentangan dengan asumsi saling prima. Karena itu, asumsi harus salah."
  },
  {
    "name": "Himpunan Bagian",
    "definition": "Himpunan $A$ disebut himpunan bagian dari $B$, ditulis $A \\subseteq B$, jika setiap anggota $A$ juga merupakan anggota $B$.",
    "description": "Himpunan bagian menyatakan pengurungan antar himpunan. Contoh: $\\{1, 2\\} \\subseteq \\{1, 2, 3\\}$ dan $\\mathbb{N} \\subseteq \\mathbb{Z} \\subseteq \\mathbb{Q} \\subseteq \\mathbb{R} \\subseteq \\mathbb{C}$. Himpunan kosong adalah himpunan bagian dari setiap himpunan, dan setiap himpunan adalah himpunan bagian dari dirinya sendiri."
  },
  {
    "name": "Himpunan Kuasa",
    "definition": "Himpunan semua himpunan bagian dari suatu himpunan $A$, ditulis $\\mathcal{P}(A)$ atau $2^A$.",
    "description": "Himpunan kuasa mengumpulkan semua kombinasi anggota. Contoh: jika $A = \\{1, 2\\}$, maka $\\mathcal{P}(A) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$. Jika $A$ memiliki $n$ anggota, maka himpunan kuasanya memiliki $2^n$ anggota."
  },
  {
    "name": "Gabungan",
    "definition": "Operasi himpunan yang menggabungkan semua anggota dari dua himpunan atau lebih, ditulis $A \\cup B = \\{x \\mid x \\in A \\text{ atau } x \\in B\\}$.",
    "description": "Gabungan menggabungkan anggota tanpa pengulangan. Contoh: jika $A = \\{1, 2, 3\\}$ dan $B = \\{3, 4, 5\\}$, maka $A \\cup B = \\{1, 2, 3, 4, 5\\}$. Gabungan bersifat komutatif dan asosiatif, serta memenuhi hukum distributif terhadap irisan."
  },
  {
    "name": "Irisan",
    "definition": "Operasi himpunan yang mengambil anggota yang dimiliki bersama oleh dua himpunan atau lebih, ditulis $A \\cap B = \\{x \\mid x \\in A \\text{ dan } x \\in B\\}$.",
    "description": "Irisan mengambil bagian yang sama dari beberapa himpunan. Contoh: jika $A = \\{1, 2, 3\\}$ dan $B = \\{3, 4, 5\\}$, maka $A \\cap B = \\{3\\}$. Jika $A \\cap B = \\emptyset$, maka $A$ dan $B$ disebut saling lepas atau disjoint."
  },
  {
    "name": "Komplemen",
    "definition": "Himpunan semua anggota semesta $U$ yang tidak termasuk dalam himpunan $A$, ditulis $A^c = \\{x \\in U \\mid x \\notin A\\}$.",
    "description": "Komplemen menyatakan negasi keanggotaan dalam semesta. Contoh: jika $U = \\{1, 2, 3, 4, 5\\}$ dan $A = \\{2, 4\\}$, maka $A^c = \\{1, 3, 5\\}$. Berlaku hukum De Morgan: $(A \\cup B)^c = A^c \\cap B^c$ dan $(A \\cap B)^c = A^c \\cup B^c$."
  },
  {
    "name": "Produk Kartesius",
    "definition": "Himpunan semua pasangan terurut dari dua himpunan, ditulis $A \\times B = \\{(a, b) \\mid a \\in A, b \\in B\\}$.",
    "description": "Produk Kartesius membentuk ruang pasangan atau tupel. Contoh: jika $A = \\{1, 2\\}$ dan $B = \\{x, y\\}$, maka $A \\times B = \\{(1, x), (1, y), (2, x), (2, y)\\}$. Himpunan $\\mathbb{R} \\times \\mathbb{R} = \\mathbb{R}^2$ adalah bidang kartesius yang menjadi tempat grafik fungsi dua variabel."
  },
  {
    "name": "Pemetaan",
    "definition": "Istilah lain untuk fungsi, yaitu aturan yang memasangkan setiap anggota domain ke tepat satu anggota kodomain.",
    "description": "Pemetaan menekankan proses memasangkan anggota antar himpunan. Contoh: pemetaan $f : \\mathbb{R} \\to \\mathbb{R}$ dengan $f(x) = x + 1$ menggeser setiap bilangan satu satuan ke kanan. Dalam aljabar, pemetaan juga digunakan untuk menyatakan homomorfisma, isomorfisma, dan transformasi linear."
  },
  {
    "name": "Isomorfisma",
    "definition": "Pemetaan bijektif yang mempertahankan struktur operasi antara dua struktur aljabar.",
    "description": "Isomorfisma menyatakan bahwa dua struktur secara esensial sama meskipun elemennya berbeda. Contoh: grup $(\\mathbb{Z}, +)$ dan grup bilangan genap $(2\\mathbb{Z}, +)$ isomorfik melalui pemetaan $n \\mapsto 2n$. Jika dua struktur isomorfik, semua sifat aljabar yang berlaku pada satu struktur juga berlaku pada struktur lainnya."
  },
  {
    "name": "Gelanggang",
    "definition": "Struktur aljabar $(R, +, \\cdot)$ dengan $(R, +)$ grup abelian, perkalian asosiatif, dan perkalian distributif terhadap penjumlahan; identitas perkalian tidak selalu disyaratkan.",
    "description": "Gelanggang atau ring memperumum bilangan bulat. Contoh: $(\\mathbb{Z}, +, \\cdot)$ adalah gelanggang komutatif dengan identitas perkalian $1$. Himpunan matriks $2 \\times 2$ atas bilangan real juga membentuk gelanggang, tetapi perkalian matriks tidak komutatif. Gelanggang menjadi fondasi aljabar abstrak."
  },
  {
    "name": "Lapangan",
    "definition": "Gelanggang komutatif dengan identitas perkalian $1 \\neq 0$ yang setiap elemen tak nolnya memiliki invers perkalian.",
    "description": "Lapangan atau field memungkinkan pembagian oleh semua elemen tak nol. Contoh: $\\mathbb{Q}$, $\\mathbb{R}$, dan $\\mathbb{C}$ adalah lapangan, sedangkan $\\mathbb{Z}$ bukan lapangan karena $2$ tidak memiliki invers perkalian di $\\mathbb{Z}$. Lapangan hingga seperti $\\mathbb{F}_p$ untuk $p$ prima menjadi dasar kriptografi dan teori kode."
  },
  {
    "name": "Modul",
    "definition": "Struktur aljabar yang memperumum ruang vektor dengan mengganti lapangan skalar menjadi gelanggang.",
    "description": "Modul adalah ruang vektor atas gelanggang, bukan atas lapangan. Contoh: himpunan bilangan bulat $\\mathbb{Z}$ dapat dipandang sebagai modul atas dirinya sendiri; setiap grup abelian juga merupakan modul atas $\\mathbb{Z}$. Karena skalar tidak selalu memiliki invers, modul memiliki perilaku yang lebih kaya dan rumit daripada ruang vektor."
  },
  {
    "name": "Ideal",
    "definition": "Subhimpunan tak kosong $I$ dari gelanggang $R$ yang merupakan subgrup aditif dan memenuhi $rI \\subseteq I$ untuk semua $r \\in R$.",
    "description": "Ideal adalah analog subgrup normal pada grup. Contoh: himpunan bilangan bulat kelipatan $n$, yaitu $n\\mathbb{Z}$, adalah ideal dari $\\mathbb{Z}$. Ideal digunakan untuk membentuk gelanggang faktor $R/I$, yang menjadi alat penting dalam aljabar abstrak dan geometri aljabar."
  }
]
