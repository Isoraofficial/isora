var data = [
  {
    name: "Perkalian Cepat dengan 11 (Dua Digit)",
    tag: ["Perkalian"],
    description: "Untuk mengalikan bilangan dua digit $AB$ dengan $11$, tulis digit pertama, jumlahkan kedua digitnya, lalu tulis digit terakhir. Jika jumlahnya lebih dari $9$, simpan sebagai carry ke digit depan.",
    example: "$23 \\times 11$: tulis $2$, lalu $2+3=5$, lalu $3$ → hasil $253$. Untuk $87 \\times 11$: $8$, lalu $8+7=15$ (tulis $5$, simpan $1$), lalu $7$ → hasil $957$."
  },
  {
    name: "Perkalian Cepat dengan 11 (Tiga Digit)",
    tag: ["Perkalian"],
    description: "Untuk bilangan tiga digit $ABC \\times 11$, tulis digit pertama $A$, lalu $A+B$, lalu $B+C$, lalu digit terakhir $C$. Jika ada suku yang lebih dari $9$, lakukan carry dari kanan ke kiri.",
    example: "$123 \\times 11$: $1$, $1+2=3$, $2+3=5$, $3$ → hasil $1353$. Untuk $486 \\times 11$: $4$, $4+8=12$, $8+6=14$, $6$ → carry kanan-ke-kiri menghasilkan $5346$."
  },
  {
    name: "Perkalian Cepat dengan 5",
    tag: ["Perkalian"],
    description: "Kalikan bilangan dengan $10$ lalu bagi $2$. Lebih mudah karena mengalikan/membagi dengan $10$ hanya menggeser koma.",
    example: "$48 \\times 5 = \\frac{48 \\times 10}{2} = \\frac{480}{2} = 240$."
  },
  {
    name: "Perkalian Cepat dengan 25",
    tag: ["Perkalian"],
    description: "Karena $25 = \\frac{100}{4}$, bagi bilangan dengan $4$ lalu kalikan $100$ (geser koma dua digit ke kanan).",
    example: "$32 \\times 25 = \\frac{32}{4} \\times 100 = 8 \\times 100 = 800$. Untuk $36 \\times 25 = 9 \\times 100 = 900$."
  },
  {
    name: "Perkalian Cepat dengan 9",
    tag: ["Perkalian"],
    description: "Karena $9 = 10 - 1$, kalikan bilangan dengan $10$ lalu kurangi bilangan aslinya. Sering lebih mudah dihitung mental.",
    example: "$47 \\times 9 = 470 - 47 = 423$. Begitu juga $68 \\times 9 = 680 - 68 = 612$."
  },
  {
    name: "Perkalian Cepat dengan 99 atau 999",
    tag: ["Perkalian"],
    description: "Karena $99 = 100 - 1$ dan $999 = 1000 - 1$, kalikan dengan $100$ (atau $1000$) lalu kurangi bilangan aslinya.",
    example: "$47 \\times 99 = 4700 - 47 = 4653$. Untuk $123 \\times 999 = 123.000 - 123 = 122.877$."
  },
  {
    name: "Perkalian Cepat dengan 15",
    tag: ["Perkalian"],
    description: "Karena $15 = 10 + 5$ dan $5$ adalah setengah dari $10$, kalikan bilangan dengan $10$ lalu tambahkan setengah dari hasil tersebut.",
    example: "$28 \\times 15 = 280 + 140 = 420$. Begitu juga $44 \\times 15 = 440 + 220 = 660$."
  },
  {
    name: "Perkalian dengan 4 atau 8 (Dobel Berulang)",
    tag: ["Perkalian"],
    description: "Mengalikan dengan $4$ sama dengan mendobel dua kali, dan mengalikan dengan $8$ sama dengan mendobel tiga kali. Mendobel bilangan biasanya lebih mudah dilakukan mental.",
    example: "$37 \\times 4 = 37 \\to 74 \\to 148$. Untuk $37 \\times 8$: $37 \\to 74 \\to 148 \\to 296$."
  },
  {
    name: "Perkalian Dua Bilangan Dekat 100 (di Bawah)",
    tag: ["Perkalian"],
    description: "Untuk $(100-a)(100-b)$ dengan $a, b$ kecil, hasilnya adalah $(100 - a - b)$ diikuti hasil kali $a \\cdot b$ yang ditulis dua digit (tambahkan $0$ di depan jika $a \\cdot b < 10$).",
    example: "$97 \\times 96$: $a=3$, $b=4$, $100 - 3 - 4 = 93$, lalu $3 \\times 4 = 12$ → hasil $9312$."
  },
  {
    name: "Perkalian Dua Bilangan Dekat 100 (di Atas)",
    tag: ["Perkalian"],
    description: "Untuk $(100+a)(100+b)$ dengan $a, b$ kecil, hasilnya adalah $(100 + a + b)$ diikuti hasil kali $a \\cdot b$ yang ditulis dua digit (tambahkan $0$ di depan jika $a \\cdot b < 10$).",
    example: "$103 \\times 104$: $a=3$, $b=4$, $100 + 3 + 4 = 107$, lalu $3 \\times 4 = 12$ → hasil $10712$."
  },
  {
    name: "Selisih Kuadrat untuk Perkalian",
    tag: ["Perkalian"],
    description: "Untuk dua bilangan yang titik tengahnya bulat dan mudah dikuadratkan, gunakan $(a-b)(a+b) = a^2 - b^2$. Pilih $a$ sebagai titik tengah kedua bilangan dan $b$ sebagai setengah selisihnya.",
    example: "$47 \\times 53 = (50-3)(50+3) = 2500 - 9 = 2491$. Untuk $18 \\times 22 = (20-2)(20+2) = 400 - 4 = 396$."
  },
  {
    name: "Perkalian Dua Digit dengan Metode Vertikal-Silang",
    tag: ["Perkalian"],
    description: "Untuk $AB \\times CD$: kalikan satuan ($B \\times D$), lalu silang ($A \\times D + B \\times C$), lalu puluhan ($A \\times C$). Jumlahkan dengan carry dari kanan ke kiri.",
    example: "$23 \\times 14$: $3 \\times 4 = 12$ (tulis $2$, simpan $1$); $2 \\times 4 + 3 \\times 1 + 1 = 12$ (tulis $2$, simpan $1$); $2 \\times 1 + 1 = 3$ → hasil $322$."
  },
  {
    name: "Perkalian dengan 12",
    tag: ["Perkalian"],
    description: "Karena $12 = 10 + 2$, kalikan bilangan dengan $10$ lalu tambahkan dua kali bilangan aslinya.",
    example: "$34 \\times 12 = 340 + 68 = 408$. Begitu juga $57 \\times 12 = 570 + 114 = 684$."
  },
  {
    name: "Perkalian dengan 125",
    tag: ["Perkalian"],
    description: "Karena $125 = \\frac{1000}{8}$, bagi bilangan dengan $8$ lalu kalikan $1000$ (geser koma tiga digit). Cocok jika bilangan habis dibagi $8$.",
    example: "$64 \\times 125 = \\frac{64}{8} \\times 1000 = 8 \\times 1000 = 8000$."
  },
  {
    name: "Perkalian dengan 101 atau 1001",
    tag: ["Perkalian"],
    description: "Karena $101 = 100 + 1$ dan $1001 = 1000 + 1$, kalikan dengan $100$ (atau $1000$) lalu tambahkan bilangan aslinya. Untuk bilangan dua digit, hasilnya adalah bilangan yang ditulis dua kali.",
    example: "$47 \\times 101 = 4700 + 47 = 4747$. Untuk $38 \\times 1001 = 38.000 + 38 = 38.038$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 5",
    tag: ["Kuadrat"],
    description: "Untuk bilangan dua digit berakhiran $5$, tulis $25$ di akhir, lalu kalikan digit di depannya dengan angka berikutnya (digit $+ 1$).",
    example: "$35^2$: digit depan $3$, kalikan $3 \\times 4 = 12$, tulis $25$ → hasil $1225$. $65^2$: $6 \\times 7 = 42$ → $4225$."
  },
  {
    name: "Kuadrat Bilangan Dekat 100 (di Bawah)",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $100 - a$ dengan $1 \\le a \\le 9$, hasil kuadratnya adalah $(100 - 2a)$ diikuti kuadrat $a$ yang ditulis dua digit (tambahkan $0$ di depan jika $a^2 < 10$).",
    example: "$97^2$: $a = 3$, $100 - 6 = 94$, lalu $3^2 = 09$ → hasil $9409$. Untuk $96^2$: $a = 4$, $92$, lalu $16$ → $9216$."
  },
  {
    name: "Kuadrat Bilangan Dekat 100 (di Atas)",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $100 + a$ dengan $1 \\le a \\le 9$, hasil kuadratnya adalah $(100 + 2a)$ diikuti kuadrat $a$ yang ditulis dua digit (tambahkan $0$ di depan jika $a^2 < 10$).",
    example: "$104^2$: $a = 4$, $100 + 8 = 108$, lalu $4^2 = 16$ → hasil $10816$. Untuk $103^2$: $a = 3$, $106$, lalu $09$ → $10609$."
  },
  {
    name: "Kuadrat Bilangan Dekat 50",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $50 \\pm a$, kuadratnya adalah $2500 \\pm 100a + a^2$. Gunakan tanda sesuai arah bilangan dari $50$.",
    example: "$53^2 = 2500 + 300 + 9 = 2809$. Untuk $47^2 = 2500 - 300 + 9 = 2209$."
  },
  {
    name: "Kuadrat Cepat dengan $(a+b)^2$",
    tag: ["Kuadrat"],
    description: "Pecah bilangan menjadi puluhan dan satuan, lalu gunakan $(a+b)^2 = a^2 + 2ab + b^2$. Sering lebih cepat daripada perkalian bersusun.",
    example: "$47^2 = (40+7)^2 = 40^2 + 2 \\cdot 40 \\cdot 7 + 7^2 = 1600 + 560 + 49 = 2209$."
  },
  {
    name: "Kuadrat dengan Selisih 1 dari Bilangan Bulat",
    tag: ["Kuadrat"],
    description: "Untuk $n^2$ ketika $n$ berdekatan dengan bilangan yang mudah dikuadratkan, gunakan $n^2 = (n-1)(n+1) + 1$.",
    example: "$19^2 = 18 \\times 20 + 1 = 361$. Untuk $29^2 = 28 \\times 30 + 1 = 841$."
  },
  {
    name: "Pembagian Cepat dengan 5",
    tag: ["Pembagian"],
    description: "Kalikan bilangan dengan $2$ lalu bagi $10$ (geser koma satu digit ke kiri).",
    example: "$235 / 5 = \\frac{235 \\times 2}{10} = \\frac{470}{10} = 47$."
  },
  {
    name: "Pembagian Cepat dengan 4 atau 8",
    tag: ["Pembagian"],
    description: "Membagi dengan $4$ sama dengan membagi dua kali, dan membagi dengan $8$ sama dengan membagi tiga kali.",
    example: "$224 / 4 = 112 / 2 = 56$. Untuk $224 / 8 = 112 / 2 / 2 = 28$."
  },
  {
    name: "Persentase Cepat (10%, 5%, 15%, 20%)",
    tag: ["Persentase"],
    description: "Bangun persentase lain dari $10\\%$ yang sangat mudah dihitung (geser koma satu digit). $5\\%$ = setengah dari $10\\%$; $15\\%$ = $10\\% + 5\\%$; $20\\%$ = $2 \\times 10\\%$.",
    example: "Dari $240$: $10\\% = 24$, $5\\% = 12$, $15\\% = 36$, $20\\% = 48$."
  },
  {
    name: "Persentase Dibalik",
    tag: ["Persentase"],
    description: "Nilai $a\\%$ dari $b$ selalu sama dengan $b\\%$ dari $a$. Terkadang membaliknya membuat perhitungan jauh lebih mudah.",
    example: "$8\\%$ dari $25$ sama dengan $25\\%$ dari $8$, yaitu $2$. Begitu juga $4\\%$ dari $75 = 75\\%$ dari $4 = 3$."
  },
  {
    name: "Menghitung Persentase Diskon Berlapis",
    tag: ["Persentase"],
    description: "Untuk diskon berlapis $d_1$ lalu $d_2$, total potongan bukan $d_1 + d_2$, melainkan $1 - (1-d_1)(1-d_2)$.",
    example: "Diskon $20\\%$ lalu $10\\%$: total potongan $= 1 - 0{,}8 \\times 0{,}9 = 28\\%$, bukan $30\\%$."
  },
  {
    name: "Konversi Persen ke Pecahan Cepat",
    tag: ["Persentase"],
    description: "Persen dapat langsung diubah menjadi pecahan dengan menempatkan angka persen di atas $100$ lalu menyederhanakan. Hafalkan beberapa konversi umum untuk kecepatan.",
    example: "$25\\% = \\frac{1}{4}$, $12{,}5\\% = \\frac{1}{8}$, $33{,}3\\% \\approx \\frac{1}{3}$, $75\\% = \\frac{3}{4}$."
  },
  {
    name: "Menghitung Persentase Kenaikan atau Penurunan Cepat",
    tag: ["Persentase"],
    description: "Bagi selisih dengan nilai awal, lalu kalikan $100\\%$. Untuk estimasi, bulatkan dulu ke angka yang mudah dibagi.",
    example: "Dari $80$ ke $100$: selisih $= 20$, $\\% = \\frac{20}{80} \\times 100\\% = 25\\%$."
  },
  {
    name: "Cek Habis Dibagi 3 atau 9",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $3$ (atau $9$) jika jumlah semua digitnya habis dibagi $3$ (atau $9$).",
    example: "$5.682$: jumlah digit $= 5+6+8+2 = 21$. Karena $21$ habis dibagi $3$, maka $5.682$ habis dibagi $3$ ($5.682 = 3 \\times 1.894$)."
  },
  {
    name: "Cek Habis Dibagi 4",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $4$ jika dua digit terakhirnya habis dibagi $4$.",
    example: "$7.316$: dua digit terakhir $16$ habis dibagi $4$, jadi $7.316$ habis dibagi $4$ ($7.316 = 4 \\times 1.829$)."
  },
  {
    name: "Cek Habis Dibagi 11",
    tag: ["Pengecekan"],
    description: "Jumlahkan digit pada posisi ganjil, jumlahkan digit pada posisi genap, lalu kurangkan. Jika hasilnya kelipatan $11$ (termasuk $0$), bilangan habis dibagi $11$.",
    example: "$2.728$: $(2+2) - (7+8) = 4 - 15 = -11$. Karena $-11$ kelipatan $11$, maka $2.728$ habis dibagi $11$ ($2.728 = 11 \\times 248$)."
  },
  {
    name: "Cek Hasil Perkalian dengan Modulo 9",
    tag: ["Pengecekan"],
    description: "Jumlahkan digit setiap faktor hingga satu digit, kalikan hasilnya, lalu jumlahkan digit hingga satu digit. Hasilnya harus sama dengan jumlah digit hasil perkalian yang juga direduksi ke satu digit.",
    example: "$47 \\times 23 = 1081$: $47 \\to 4+7 = 11 \\to 2$; $23 \\to 2+3 = 5$; $2 \\times 5 = 10 \\to 1$. Cek hasil: $1081 \\to 1+0+8+1 = 10 \\to 1$. Cocok."
  },
  {
    name: "Jumlah Deret Aritmetika Cepat (Trik Gauss)",
    tag: ["Deret"],
    description: "Jumlahkan suku pertama dan suku terakhir, kalikan dengan banyaknya suku, lalu bagi $2$. Trik ini awalnya dipakai Gauss kecil untuk menjumlahkan $1$ sampai $100$ dalam hitungan detik.",
    example: "$1 + 2 + \\cdots + 100 = \\frac{(1+100) \\times 100}{2} = 5.050$. Untuk $3+5+7+\\cdots+41$ (20 suku): $\\frac{(3+41) \\times 20}{2} = 440$."
  },
  {
    name: "Jumlah Deret Bilangan Ganjil Berturut-turut",
    tag: ["Deret"],
    description: "Jumlah $n$ bilangan ganjil pertama ($1 + 3 + 5 + \\cdots + (2n-1)$) selalu sama dengan $n^2$.",
    example: "$1 + 3 + 5 + 7 + 9 = 5^2 = 25$. Untuk $1 + 3 + \\cdots + 19$ (10 suku): $10^2 = 100$."
  },
  {
    name: "Jumlah Deret Bilangan Genap Berturut-turut",
    tag: ["Deret"],
    description: "Jumlah $n$ bilangan genap pertama ($2 + 4 + 6 + \\cdots + 2n$) sama dengan $n(n+1)$.",
    example: "$2 + 4 + 6 + 8 = 4 \\times 5 = 20$. Untuk $2 + 4 + \\cdots + 20$ (10 suku): $10 \\times 11 = 110$."
  },
  {
    name: "Jumlah Deret Kuadrat",
    tag: ["Deret"],
    description: "Jumlah kuadrat $n$ bilangan asli pertama diberikan oleh $\\frac{n(n+1)(2n+1)}{6}$.",
    example: "$1^2 + 2^2 + 3^2 + 4^2 = \\frac{4 \\cdot 5 \\cdot 9}{6} = 30$."
  },
  {
    name: "Jumlah Deret Kubik",
    tag: ["Deret"],
    description: "Jumlah kubik $n$ bilangan asli pertama sama dengan kuadrat dari jumlah bilangan aslinya, yaitu $\\left(\\frac{n(n+1)}{2}\\right)^2$.",
    example: "$1^3 + 2^3 + 3^3 = 36 = (1+2+3)^2 = 6^2$."
  },
  {
    name: "Perkalian Pecahan dengan Penyederhanaan Silang",
    tag: ["Pecahan"],
    description: "Sebelum mengalikan pembilang dan penyebut, sederhanakan silang: pembilang pecahan pertama dengan penyebut pecahan kedua, dan sebaliknya. Ini memperkecil angka sebelum dikalikan.",
    example: "$\\frac{6}{35} \\times \\frac{14}{9}$: sederhanakan $14$ dan $35$ (bagi $7$), serta $6$ dan $9$ (bagi $3$), menjadi $\\frac{2}{5} \\times \\frac{2}{3} = \\frac{4}{15}$."
  },
  {
    name: "Membandingkan Pecahan dengan Perkalian Silang",
    tag: ["Pecahan"],
    description: "Untuk membandingkan $\\frac{a}{b}$ dan $\\frac{c}{d}$, bandingkan $a \\times d$ dengan $b \\times c$ tanpa mengubah ke desimal.",
    example: "$\\frac{3}{7}$ vs $\\frac{4}{9}$: $3 \\times 9 = 27$ vs $7 \\times 4 = 28$. Karena $27 < 28$, maka $\\frac{3}{7} < \\frac{4}{9}$."
  },
  {
    name: "Penjumlahan Pecahan dengan Metode Kupu-kupu",
    tag: ["Pecahan"],
    description: "Untuk $\\frac{a}{b} + \\frac{c}{d}$, gunakan $\\frac{a \\times d + b \\times c}{b \\times d}$. Pola silang seperti sayap kupu-kupu membuat perhitungan lebih cepat diingat.",
    example: "$\\frac{2}{3} + \\frac{3}{5} = \\frac{2 \\times 5 + 3 \\times 3}{15} = \\frac{19}{15}$."
  },
  {
    name: "Konversi Pecahan ke Desimal Cepat",
    tag: ["Pecahan"],
    description: "Untuk pecahan dengan penyebut yang membagi $10$, $100$, atau $1000$, ubah pembilang dan penyebut agar penyebut menjadi pangkat $10$. Jika tidak, lakukan pembagian panjang.",
    example: "$\\frac{3}{8} = \\frac{3 \\times 125}{8 \\times 125} = \\frac{375}{1000} = 0{,}375$."
  },
  {
    name: "Mencari Akar Persamaan Kuadrat dengan Pemfaktoran",
    tag: ["Aljabar"],
    description: "Cari dua bilangan yang hasil kalinya $a \\cdot c$ dan jumlahnya $b$, lalu faktorkan. Lebih cepat daripada rumus ABC untuk kasus sederhana.",
    example: "$x^2 - 5x + 6 = 0$: cari dua bilangan dengan hasil $6$ dan jumlah $-5$, yaitu $-2$ dan $-3$, sehingga $(x-2)(x-3) = 0$, akar $x = 2$ atau $x = 3$."
  },
  {
    name: "Mencari Diskriminan Cepat",
    tag: ["Aljabar"],
    description: "Diskriminan $D = b^2 - 4ac$ menunjukkan sifat akar: $D > 0$ (dua akar real berbeda), $D = 0$ (akar kembar), $D < 0$ (akar kompleks).",
    example: "$x^2 - 4x + 4 = 0$: $D = 16 - 16 = 0$ → akar kembar $x = 2$."
  },
  {
    name: "Menyusun Persamaan Garis dari Dua Titik",
    tag: ["Aljabar"],
    description: "Hitung gradien $m = \\frac{y_2-y_1}{x_2-x_1}$, lalu gunakan $y - y_1 = m(x - x_1)$ untuk menyusun persamaan garis.",
    example: "Titik $(1, 2)$ dan $(3, 8)$: $m = \\frac{6}{2} = 3$; $y - 2 = 3(x - 1)$, sehingga $y = 3x - 1$."
  },
  {
    name: "Menghitung Diagonal Persegi Panjang Cepat",
    tag: ["Geometri"],
    description: "Gunakan Teorema Pythagoras $d = \\sqrt{p^2 + l^2}$. Untuk persegi dengan sisi $s$, diagonal $= s\\sqrt{2}$.",
    example: "Persegi panjang $6 \\times 8$: $d = \\sqrt{36 + 64} = 10$."
  },
  {
    name: "Menghitung Luas Belah Ketupat dari Diagonal",
    tag: ["Geometri"],
    description: "Luas belah ketupat adalah setengah hasil kali kedua diagonalnya, yaitu $L = \\frac{1}{2} d_1 d_2$.",
    example: "Diagonal $8$ dan $12$: $L = \\frac{1}{2} \\times 8 \\times 12 = 48$."
  },
  {
    name: "Mengingat Nilai Trigonometri Sudut Istimewa",
    tag: ["Trigonometri"],
    description: "Pola akar untuk sinus $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$ adalah $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$. Kosinus adalah kebalikan urutannya.",
    example: "$\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$."
  },
  {
    name: "Konversi Cepat Celsius ke Fahrenheit (Estimasi)",
    tag: ["Konversi"],
    description: "Untuk perkiraan cepat, kalikan suhu Celsius dengan $2$ lalu tambahkan $30$. Hasilnya tidak tepat, tetapi cukup akurat untuk keperluan sehari-hari.",
    example: "$20^\\circ$C: $2 \\times 20 + 30 = 70^\\circ$F (nilai tepat $68^\\circ$F). $30^\\circ$C: $90^\\circ$F (nilai tepat $86^\\circ$F)."
  },
  {
    name: "Konversi Cepat Kilometer ke Mil",
    tag: ["Konversi"],
    description: "Kalikan jarak dalam kilometer dengan $0{,}6$ (atau kalikan $6$ lalu bagi $10$) untuk mendapatkan perkiraan dalam mil. Nilai ini sedikit di bawah nilai tepat, jadi wajar jika hasilnya agak kecil.",
    example: "$100$ km $\\approx 100 \\times 0{,}6 = 60$ mil (nilai tepat sekitar $62{,}1$ mil)."
  },
  {
    name: "Estimasi Fermi (Perkiraan Orde Besaran)",
    tag: ["Estimasi"],
    description: "Bulatkan setiap angka ke orde besarnya (puluhan, ratusan, ribuan) lalu hitung kasar. Berguna untuk mengecek apakah hasil kalkulator masuk akal sebelum dipakai.",
    example: "$4.837 \\times 21 \\approx 5.000 \\times 20 = 100.000$ (nilai tepat $101.577$), jadi hasil harus berada di kisaran ratusan ribu."
  }
];