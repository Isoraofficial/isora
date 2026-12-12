var data = [
  // ===== PERKALIAN (40) =====
  {
    name: "Perkalian Dua Digit dengan 11",
    tag: ["Perkalian"],
    description: "Untuk mengalikan bilangan dua digit $AB$ dengan $11$, tulis digit pertama $A$, lalu jumlahkan kedua digit $A+B$, lalu tulis digit terakhir $B$. Jika $A+B > 9$, tulis satuan hasil penjumlahan dan simpan carry $1$ untuk ditambahkan ke digit pertama.",
    example: "$23 \\times 11$: tulis $2$, lalu $2+3=5$, lalu $3$ → hasil $253$. Untuk $87 \\times 11$: tulis $8$, lalu $8+7=15$ (tulis $5$, simpan $1$), lalu $7$, tambahkan carry ke $8$ menjadi $9$ → hasil $957$."
  },
  {
    name: "Perkalian Tiga Digit dengan 11",
    tag: ["Perkalian"],
    description: "Untuk bilangan tiga digit $ABC$ dikalikan $11$, tulis $A$, lalu $A+B$, lalu $B+C$, lalu $C$. Jika ada suku yang lebih dari $9$, lakukan carry dari kanan ke kiri seperti penjumlahan biasa.",
    example: "$123 \\times 11$: tulis $1$, $1+2=3$, $2+3=5$, $3$ → hasil $1353$. Untuk $486 \\times 11$: $4$, $4+8=12$, $8+6=14$, $6$; carry dari kanan menghasilkan $5346$."
  },
  {
    name: "Perkalian Cepat dengan 5",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $5$ sama dengan mengalikan bilangan dengan $10$ lalu membaginya dengan $2$. Karena mengalikan atau membagi dengan $10$ hanya menggeser koma, langkah ini sering lebih mudah dilakukan secara mental.",
    example: "$48 \\times 5 = (48 \\times 10) \\div 2 = 480 \\div 2 = 240$. Untuk $235 \\times 5 = 2350 \\div 2 = 1175$."
  },
  {
    name: "Perkalian Cepat dengan 25",
    tag: ["Perkalian"],
    description: "Karena $25 = 100 \\div 4$, untuk mengalikan bilangan dengan $25$, bagi bilangan tersebut dengan $4$ lalu kalikan hasilnya dengan $100$. Jika bilangan tidak habis dibagi $4$, hasil bagi boleh berupa desimal.",
    example: "$32 \\times 25 = (32 \\div 4) \\times 100 = 8 \\times 100 = 800$. Untuk $37 \\times 25 = (37 \\div 4) \\times 100 = 9{,}25 \\times 100 = 925$."
  },
  {
    name: "Perkalian Cepat dengan 9",
    tag: ["Perkalian"],
    description: "Karena $9 = 10 - 1$, kalikan bilangan dengan $10$ lalu kurangi dengan bilangan aslinya. Cara ini sering lebih cepat daripada perkalian bersusun, terutama untuk bilangan dua digit.",
    example: "$47 \\times 9 = 470 - 47 = 423$. Untuk $68 \\times 9 = 680 - 68 = 612$."
  },
  {
    name: "Perkalian Cepat dengan 99",
    tag: ["Perkalian"],
    description: "Karena $99 = 100 - 1$, kalikan bilangan dengan $100$ lalu kurangi bilangan aslinya. Hasilnya akan memiliki pola digit yang mudah dicek.",
    example: "$47 \\times 99 = 4700 - 47 = 4653$. Untuk $82 \\times 99 = 8200 - 82 = 8118$."
  },
  {
    name: "Perkalian Cepat dengan 999",
    tag: ["Perkalian"],
    description: "Karena $999 = 1000 - 1$, kalikan bilangan dengan $1000$ lalu kurangi bilangan aslinya. Teknik ini berguna untuk bilangan yang tidak terlalu besar.",
    example: "$123 \\times 999 = 123000 - 123 = 122877$. Untuk $45 \\times 999 = 45000 - 45 = 44955$."
  },
  {
    name: "Perkalian Cepat dengan 15",
    tag: ["Perkalian"],
    description: "Karena $15 = 10 + 5$ dan $5$ adalah setengah dari $10$, kalikan bilangan dengan $10$ lalu tambahkan setengah dari hasil perkalian $10$ tersebut. Hasilnya sama dengan $10$ kali bilangan ditambah $5$ kali bilangan.",
    example: "$28 \\times 15 = 280 + 140 = 420$. Untuk $44 \\times 15 = 440 + 220 = 660$."
  },
  {
    name: "Perkalian dengan 4 Menggunakan Dobel Dua Kali",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $4$ sama dengan mendobel bilangan tersebut dua kali berturut-turut. Mendobel biasanya lebih mudah dilakukan secara mental daripada perkalian langsung.",
    example: "$37 \\times 4$: dobel $37$ menjadi $74$, lalu dobel lagi menjadi $148$. Jadi $37 \\times 4 = 148$."
  },
  {
    name: "Perkalian dengan 8 Menggunakan Dobel Tiga Kali",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $8$ sama dengan mendobel bilangan tersebut tiga kali berturut-turut. Teknik ini sangat efektif untuk bilangan kecil dan sedang.",
    example: "$37 \\times 8$: dobel $37$ menjadi $74$, dobel lagi menjadi $148$, dobel lagi menjadi $296$. Jadi $37 \\times 8 = 296$."
  },
  {
    name: "Perkalian Dua Bilangan Dekat 100 di Bawah",
    tag: ["Perkalian"],
    description: "Untuk mengalikan dua bilangan yang keduanya sedikit di bawah $100$, misalnya $(100-a)$ dan $(100-b)$, tulis hasil $100-a-b$ sebagai digit depan, lalu tulis hasil kali $a \\times b$ sebagai dua digit belakang. Jika $a \\times b < 10$, tambahkan nol di depan.",
    example: "$97 \\times 96$: $a=3$, $b=4$. $100-3-4=93$, lalu $3 \\times 4=12$. Hasilnya $9312$. Untuk $98 \\times 97$: $a=2$, $b=3$. $100-2-3=95$, lalu $2 \\times 3=06$. Hasilnya $9506$."
  },
  {
    name: "Perkalian Dua Bilangan Dekat 100 di Atas",
    tag: ["Perkalian"],
    description: "Untuk mengalikan dua bilangan yang keduanya sedikit di atas $100$, misalnya $(100+a)$ dan $(100+b)$, tulis hasil $100+a+b$ sebagai digit depan, lalu tulis hasil kali $a \\times b$ sebagai dua digit belakang. Jika $a \\times b < 10$, tambahkan nol di depan.",
    example: "$103 \\times 104$: $a=3$, $b=4$. $100+3+4=107$, lalu $3 \\times 4=12$. Hasilnya $10712$. Untuk $102 \\times 105$: $a=2$, $b=5$. $100+2+5=107$, lalu $2 \\times 5=10$. Hasilnya $10710$."
  },
  {
    name: "Perkalian Menggunakan Selisih Kuadrat",
    tag: ["Perkalian"],
    description: "Untuk dua bilangan yang titik tengahnya bulat dan mudah dikuadratkan, gunakan identitas $(a-b)(a+b) = a^2 - b^2$. Pilih $a$ sebagai titik tengah kedua bilangan dan $b$ sebagai setengah selisihnya.",
    example: "$47 \\times 53 = (50-3)(50+3) = 50^2 - 3^2 = 2500 - 9 = 2491$. Untuk $18 \\times 22 = (20-2)(20+2) = 400 - 4 = 396$."
  },
  {
    name: "Perkalian Dua Digit dengan Metode Vertikal-Silang",
    tag: ["Perkalian"],
    description: "Untuk mengalikan $AB$ dengan $CD$, hitung hasil kali satuan $B \\times D$, lalu jumlah silang $A \\times D + B \\times C$, lalu hasil kali puluhan $A \\times C$. Jumlahkan dari kanan ke kiri dengan carry seperti penjumlahan biasa.",
    example: "$23 \\times 14$: $3 \\times 4=12$ (tulis $2$, simpan $1$); $2 \\times 4 + 3 \\times 1 + 1 = 12$ (tulis $2$, simpan $1$); $2 \\times 1 + 1 = 3$. Hasilnya $322$."
  },
  {
    name: "Perkalian Cepat dengan 12",
    tag: ["Perkalian"],
    description: "Karena $12 = 10 + 2$, kalikan bilangan dengan $10$ lalu tambahkan dua kali bilangan aslinya. Cara ini lebih mudah daripada perkalian bersusun.",
    example: "$34 \\times 12 = 340 + 68 = 408$. Untuk $57 \\times 12 = 570 + 114 = 684$."
  },
  {
    name: "Perkalian Cepat dengan 125",
    tag: ["Perkalian"],
    description: "Karena $125 = 1000 \\div 8$, jika bilangan habis dibagi $8$, bagi bilangan dengan $8$ lalu kalikan hasilnya dengan $1000$. Jika tidak habis dibagi $8$, hasilnya boleh berupa desimal.",
    example: "$64 \\times 125 = (64 \\div 8) \\times 1000 = 8 \\times 1000 = 8000$. Untuk $24 \\times 125 = (24 \\div 8) \\times 1000 = 3 \\times 1000 = 3000$."
  },
  {
    name: "Perkalian Cepat dengan 101",
    tag: ["Perkalian"],
    description: "Karena $101 = 100 + 1$, kalikan bilangan dengan $100$ lalu tambahkan bilangan aslinya. Untuk bilangan dua digit, hasilnya akan tampak seperti bilangan yang ditulis dua kali.",
    example: "$47 \\times 101 = 4700 + 47 = 4747$. Untuk $38 \\times 101 = 3800 + 38 = 3838$."
  },
  {
    name: "Perkalian Cepat dengan 1001",
    tag: ["Perkalian"],
    description: "Karena $1001 = 1000 + 1$, kalikan bilangan dengan $1000$ lalu tambahkan bilangan aslinya. Untuk bilangan dua digit, hasilnya juga memiliki pola berulang.",
    example: "$38 \\times 1001 = 38000 + 38 = 38038$. Untuk $47 \\times 1001 = 47000 + 47 = 47047$."
  },
  {
    name: "Perkalian Cepat dengan 50",
    tag: ["Perkalian"],
    description: "Karena $50$ adalah setengah dari $100$, kalikan bilangan dengan $100$ lalu bagi hasilnya dengan $2$.",
    example: "$36 \\times 50 = (36 \\times 100) \\div 2 = 3600 \\div 2 = 1800$. Untuk $47 \\times 50 = 4700 \\div 2 = 2350$."
  },
  {
    name: "Perkalian Cepat dengan 75",
    tag: ["Perkalian"],
    description: "Karena $75 = \\frac{3}{4} \\times 100$, jika bilangan habis dibagi $4$, bagi bilangan dengan $4$ lalu kalikan hasilnya dengan $300$.",
    example: "$48 \\times 75 = (48 \\div 4) \\times 300 = 12 \\times 300 = 3600$. Untuk $32 \\times 75 = (32 \\div 4) \\times 300 = 8 \\times 300 = 2400$."
  },
  {
    name: "Perkalian dengan 6 Menggunakan Kalikan 3 lalu Dobel",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $6$ sama dengan mengalikan bilangan dengan $3$ lalu mendobel hasilnya. Langkah ini memecah perkalian menjadi operasi yang lebih sederhana.",
    example: "$27 \\times 6 = (27 \\times 3) \\times 2 = 81 \\times 2 = 162$. Untuk $34 \\times 6 = 102 \\times 2 = 204$."
  },
  {
    name: "Perkalian dengan 7 Menggunakan 5 Kali ditambah 2 Kali",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $7$ dapat dilakukan dengan menghitung $5$ kali bilangan lalu menambahkan $2$ kali bilangan. Kedua hasil ini biasanya mudah dihitung secara mental.",
    example: "$34 \\times 7 = (34 \\times 5) + (34 \\times 2) = 170 + 68 = 238$. Untuk $23 \\times 7 = 115 + 46 = 161$."
  },
  {
    name: "Perkalian dengan 3 Menggunakan Dobel ditambah Asli",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $3$ sama dengan mendobel bilangan lalu menambahkan bilangan aslinya.",
    example: "$47 \\times 3 = (47 \\times 2) + 47 = 94 + 47 = 141$. Untuk $38 \\times 3 = 76 + 38 = 114$."
  },
  {
    name: "Perkalian dengan 2 Menggunakan Dobel",
    tag: ["Perkalian"],
    description: "Mengalikan bilangan dengan $2$ sama dengan mendobel bilangan tersebut. Ini adalah operasi dasar yang sering digunakan sebagai langkah antara dalam trik perkalian lain.",
    example: "$86 \\times 2 = 172$. Untuk $47 \\times 2 = 94$."
  },
  {
    name: "Perkalian dengan 20",
    tag: ["Perkalian"],
    description: "Karena $20 = 2 \\times 10$, kalikan bilangan dengan $2$ lalu tambahkan nol di belakang hasilnya.",
    example: "$43 \\times 20 = (43 \\times 2) \\times 10 = 86 \\times 10 = 860$. Untuk $27 \\times 20 = 54 \\times 10 = 540$."
  },
  {
    name: "Perkalian dengan 30",
    tag: ["Perkalian"],
    description: "Karena $30 = 3 \\times 10$, kalikan bilangan dengan $3$ lalu tambahkan nol di belakang hasilnya.",
    example: "$24 \\times 30 = (24 \\times 3) \\times 10 = 72 \\times 10 = 720$. Untuk $35 \\times 30 = 105 \\times 10 = 1050$."
  },
  {
    name: "Perkalian dengan 40",
    tag: ["Perkalian"],
    description: "Karena $40 = 4 \\times 10$, kalikan bilangan dengan $4$ lalu tambahkan nol di belakang hasilnya.",
    example: "$18 \\times 40 = (18 \\times 4) \\times 10 = 72 \\times 10 = 720$. Untuk $25 \\times 40 = 100 \\times 10 = 1000$."
  },
  {
    name: "Perkalian dengan 90",
    tag: ["Perkalian"],
    description: "Karena $90 = 9 \\times 10$, kalikan bilangan dengan $9$ lalu tambahkan nol di belakang hasilnya.",
    example: "$26 \\times 90 = (26 \\times 9) \\times 10 = 234 \\times 10 = 2340$. Untuk $47 \\times 90 = 423 \\times 10 = 4230$."
  },
  {
    name: "Perkalian dengan 45 Menggunakan 5 Kali lalu 9 Kali",
    tag: ["Perkalian"],
    description: "Karena $45 = 5 \\times 9$, kalikan bilangan dengan $5$ terlebih dahulu, lalu kalikan hasilnya dengan $9$.",
    example: "$24 \\times 45 = (24 \\times 5) \\times 9 = 120 \\times 9 = 1080$. Untuk $36 \\times 45 = 180 \\times 9 = 1620$."
  },
  {
    name: "Perkalian dengan 55 Menggunakan 5 Kali lalu 11 Kali",
    tag: ["Perkalian"],
    description: "Karena $55 = 5 \\times 11$, kalikan bilangan dengan $5$ terlebih dahulu, lalu kalikan hasilnya dengan $11$ menggunakan aturan perkalian $11$.",
    example: "$24 \\times 55 = (24 \\times 5) \\times 11 = 120 \\times 11 = 1320$. Untuk $36 \\times 55 = 180 \\times 11 = 1980$."
  },
  {
    name: "Perkalian dengan 35 Menggunakan 5 Kali lalu 7 Kali",
    tag: ["Perkalian"],
    description: "Karena $35 = 5 \\times 7$, kalikan bilangan dengan $5$ terlebih dahulu, lalu kalikan hasilnya dengan $7$.",
    example: "$24 \\times 35 = (24 \\times 5) \\times 7 = 120 \\times 7 = 840$. Untuk $36 \\times 35 = 180 \\times 7 = 1260$."
  },
  {
    name: "Perkalian dengan 65 Menggunakan 5 Kali lalu 13 Kali",
    tag: ["Perkalian"],
    description: "Karena $65 = 5 \\times 13$, kalikan bilangan dengan $5$ terlebih dahulu, lalu kalikan hasilnya dengan $13$.",
    example: "$24 \\times 65 = (24 \\times 5) \\times 13 = 120 \\times 13 = 1560$. Untuk $36 \\times 65 = 180 \\times 13 = 2340$."
  },
  {
    name: "Perkalian dengan 85 Menggunakan 5 Kali lalu 17 Kali",
    tag: ["Perkalian"],
    description: "Karena $85 = 5 \\times 17$, kalikan bilangan dengan $5$ terlebih dahulu, lalu kalikan hasilnya dengan $17$.",
    example: "$24 \\times 85 = (24 \\times 5) \\times 17 = 120 \\times 17 = 2040$. Untuk $36 \\times 85 = 180 \\times 17 = 3060$."
  },
  {
    name: "Perkalian dengan 19 Menggunakan 20 Kali dikurangi Asli",
    tag: ["Perkalian"],
    description: "Karena $19 = 20 - 1$, kalikan bilangan dengan $20$ lalu kurangi bilangan aslinya.",
    example: "$47 \\times 19 = (47 \\times 20) - 47 = 940 - 47 = 893$. Untuk $36 \\times 19 = 720 - 36 = 684$."
  },
  {
    name: "Perkalian dengan 21 Menggunakan 20 Kali ditambah Asli",
    tag: ["Perkalian"],
    description: "Karena $21 = 20 + 1$, kalikan bilangan dengan $20$ lalu tambahkan bilangan aslinya.",
    example: "$47 \\times 21 = (47 \\times 20) + 47 = 940 + 47 = 987$. Untuk $36 \\times 21 = 720 + 36 = 756$."
  },
  {
    name: "Perkalian dengan 29 Menggunakan 30 Kali dikurangi Asli",
    tag: ["Perkalian"],
    description: "Karena $29 = 30 - 1$, kalikan bilangan dengan $30$ lalu kurangi bilangan aslinya.",
    example: "$47 \\times 29 = (47 \\times 30) - 47 = 1410 - 47 = 1363$. Untuk $36 \\times 29 = 1080 - 36 = 1044$."
  },
  {
    name: "Perkalian dengan 31 Menggunakan 30 Kali ditambah Asli",
    tag: ["Perkalian"],
    description: "Karena $31 = 30 + 1$, kalikan bilangan dengan $30$ lalu tambahkan bilangan aslinya.",
    example: "$47 \\times 31 = (47 \\times 30) + 47 = 1410 + 47 = 1457$. Untuk $36 \\times 31 = 1080 + 36 = 1116$."
  },
  {
    name: "Perkalian dengan 49 Menggunakan 50 Kali dikurangi Asli",
    tag: ["Perkalian"],
    description: "Karena $49 = 50 - 1$, kalikan bilangan dengan $50$ lalu kurangi bilangan aslinya.",
    example: "$47 \\times 49 = (47 \\times 50) - 47 = 2350 - 47 = 2303$. Untuk $36 \\times 49 = 1800 - 36 = 1764$."
  },
  {
    name: "Perkalian dengan 51 Menggunakan 50 Kali ditambah Asli",
    tag: ["Perkalian"],
    description: "Karena $51 = 50 + 1$, kalikan bilangan dengan $50$ lalu tambahkan bilangan aslinya.",
    example: "$47 \\times 51 = (47 \\times 50) + 47 = 2350 + 47 = 2397$. Untuk $36 \\times 51 = 1800 + 36 = 1836$."
  },
  {
    name: "Perkalian dengan 13 Menggunakan 10 Kali ditambah 3 Kali",
    tag: ["Perkalian"],
    description: "Karena $13 = 10 + 3$, kalikan bilangan dengan $10$ lalu tambahkan hasil kali bilangan dengan $3$.",
    example: "$47 \\times 13 = (47 \\times 10) + (47 \\times 3) = 470 + 141 = 611$. Untuk $36 \\times 13 = 360 + 108 = 468$."
  },

  // ===== KUADRAT (25) =====
  {
    name: "Kuadrat Bilangan Berakhiran 5",
    tag: ["Kuadrat"],
    description: "Untuk bilangan yang berakhiran $5$, tulis $25$ di akhir hasil. Digit di depan dikalikan dengan angka berikutnya (digit tersebut ditambah $1$) untuk mendapatkan digit depan hasil kuadrat.",
    example: "$35^2$: digit depan $3$, kalikan $3 \\times 4=12$, tulis $25$ → hasil $1225$. Untuk $65^2$: $6 \\times 7=42$ → hasil $4225$."
  },
  {
    name: "Kuadrat Bilangan Dekat 100 di Bawah",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(100-a)$ dengan $1 \\le a \\le 9$, hasil kuadratnya adalah $(100-2a)$ diikuti oleh $a^2$ yang ditulis dua digit. Jika $a^2 < 10$, tambahkan nol di depan.",
    example: "$97^2$: $a=3$, $100-6=94$, lalu $3^2=09$ → hasil $9409$. Untuk $96^2$: $a=4$, $100-8=92$, lalu $4^2=16$ → hasil $9216$."
  },
  {
    name: "Kuadrat Bilangan Dekat 100 di Atas",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(100+a)$ dengan $1 \\le a \\le 9$, hasil kuadratnya adalah $(100+2a)$ diikuti oleh $a^2$ yang ditulis dua digit. Jika $a^2 < 10$, tambahkan nol di depan.",
    example: "$104^2$: $a=4$, $100+8=108$, lalu $4^2=16$ → hasil $10816$. Untuk $103^2$: $a=3$, $100+6=106$, lalu $3^2=09$ → hasil $10609$."
  },
  {
    name: "Kuadrat Bilangan Dekat 50",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $50 \\pm a$, kuadratnya adalah $2500 \\pm 100a + a^2$. Gunakan tanda plus jika bilangan di atas $50$ dan tanda minus jika di bawah $50$.",
    example: "$53^2 = 2500 + 300 + 9 = 2809$. Untuk $47^2 = 2500 - 300 + 9 = 2209$."
  },
  {
    name: "Kuadrat Cepat dengan (a+b)²",
    tag: ["Kuadrat"],
    description: "Pecah bilangan menjadi puluhan dan satuan, lalu gunakan rumus $(a+b)^2 = a^2 + 2ab + b^2$. Cara ini sering lebih cepat daripada perkalian bersusun untuk bilangan dua digit.",
    example: "$47^2 = (40+7)^2 = 40^2 + 2 \\cdot 40 \\cdot 7 + 7^2 = 1600 + 560 + 49 = 2209$."
  },
  {
    name: "Kuadrat dengan (a−b)²",
    tag: ["Kuadrat"],
    description: "Jika bilangan dekat dengan bilangan bulat yang mudah dikuadratkan, gunakan $(a-b)^2 = a^2 - 2ab + b^2$. Pilih $a$ sebagai bilangan bulat terdekat yang mudah dikuadratkan.",
    example: "$47^2 = (50-3)^2 = 2500 - 300 + 9 = 2209$. Untuk $38^2 = (40-2)^2 = 1600 - 160 + 4 = 1444$."
  },
  {
    name: "Kuadrat dengan Selisih 1 dari Bilangan Bulat",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $n$ yang berdekatan dengan bilangan yang mudah dikuadratkan, gunakan identitas $n^2 = (n-1)(n+1) + 1$. Ini sangat berguna untuk bilangan seperti $19$, $29$, $39$, dan seterusnya.",
    example: "$19^2 = 18 \\times 20 + 1 = 360 + 1 = 361$. Untuk $29^2 = 28 \\times 30 + 1 = 840 + 1 = 841$."
  },
  {
    name: "Kuadrat Bilangan Dekat 20",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(20+a)$ dengan $a$ kecil, gunakan $(20+a)^2 = 400 + 40a + a^2$.",
    example: "$23^2 = 400 + 120 + 9 = 529$. Untuk $26^2 = 400 + 240 + 36 = 676$."
  },
  {
    name: "Kuadrat Bilangan Dekat 30",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(30 \\pm a)$, gunakan $(30 \\pm a)^2 = 900 \\pm 60a + a^2$.",
    example: "$28^2 = 900 - 120 + 4 = 784$. Untuk $33^2 = 900 + 180 + 9 = 1089$."
  },
  {
    name: "Kuadrat Bilangan Dekat 40",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(40+a)$ dengan $a$ kecil, gunakan $(40+a)^2 = 1600 + 80a + a^2$.",
    example: "$42^2 = 1600 + 160 + 4 = 1764$. Untuk $47^2 = 1600 + 560 + 49 = 2209$."
  },
  {
    name: "Kuadrat Bilangan Dekat 60",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(60-a)$ dengan $a$ kecil, gunakan $(60-a)^2 = 3600 - 120a + a^2$.",
    example: "$58^2 = 3600 - 240 + 4 = 3364$. Untuk $57^2 = 3600 - 360 + 9 = 3249$."
  },
  {
    name: "Kuadrat Bilangan Dekat 70",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(70+a)$ dengan $a$ kecil, gunakan $(70+a)^2 = 4900 + 140a + a^2$.",
    example: "$72^2 = 4900 + 280 + 4 = 5184$. Untuk $77^2 = 4900 + 980 + 49 = 5929$."
  },
  {
    name: "Kuadrat Bilangan Dekat 80",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(80-a)$ dengan $a$ kecil, gunakan $(80-a)^2 = 6400 - 160a + a^2$.",
    example: "$79^2 = 6400 - 160 + 1 = 6241$. Untuk $78^2 = 6400 - 320 + 4 = 6084$."
  },
  {
    name: "Kuadrat Bilangan Dekat 90",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $(90+a)$ dengan $a$ kecil, gunakan $(90+a)^2 = 8100 + 180a + a^2$.",
    example: "$93^2 = 8100 + 540 + 9 = 8649$. Untuk $97^2 = 8100 + 1260 + 49 = 9409$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 0",
    tag: ["Kuadrat"],
    description: "Untuk bilangan yang berakhiran $0$, kuadratkan digit di depan nol lalu tulis dua nol di belakang hasilnya.",
    example: "$70^2 = 7^2 \\times 100 = 49 \\times 100 = 4900$. Untuk $120^2 = 12^2 \\times 100 = 144 \\times 100 = 14400$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 1",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $1$, gunakan $(10a+1)^2 = 100a^2 + 20a + 1$. Hasil kuadrat selalu berakhiran $1$.",
    example: "$31^2 = (30+1)^2 = 900 + 60 + 1 = 961$. Untuk $41^2 = 1600 + 80 + 1 = 1681$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 9",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $9$, gunakan $(10a-1)^2 = 100a^2 - 20a + 1$. Hasil kuadrat selalu berakhiran $1$.",
    example: "$29^2 = (30-1)^2 = 900 - 60 + 1 = 841$. Untuk $39^2 = 1600 - 80 + 1 = 1521$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 2",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $2$, gunakan $(10a+2)^2 = 100a^2 + 40a + 4$. Hasil kuadrat selalu berakhiran $4$.",
    example: "$32^2 = (30+2)^2 = 900 + 120 + 4 = 1024$. Untuk $42^2 = 1600 + 160 + 4 = 1764$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 3",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $3$, gunakan $(10a+3)^2 = 100a^2 + 60a + 9$. Hasil kuadrat selalu berakhiran $9$.",
    example: "$33^2 = (30+3)^2 = 900 + 180 + 9 = 1089$. Untuk $43^2 = 1600 + 240 + 9 = 1849$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 4",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $4$, gunakan $(10a+4)^2 = 100a^2 + 80a + 16$. Hasil kuadrat selalu berakhiran $6$.",
    example: "$34^2 = (30+4)^2 = 900 + 240 + 16 = 1156$. Untuk $44^2 = 1600 + 320 + 16 = 1936$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 6",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $6$, gunakan $(10a+6)^2 = 100a^2 + 120a + 36$. Hasil kuadrat selalu berakhiran $6$.",
    example: "$36^2 = (30+6)^2 = 900 + 360 + 36 = 1296$. Untuk $46^2 = 1600 + 480 + 36 = 2116$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 7",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $7$, gunakan $(10a+7)^2 = 100a^2 + 140a + 49$. Hasil kuadrat selalu berakhiran $9$.",
    example: "$37^2 = (30+7)^2 = 900 + 420 + 49 = 1369$. Untuk $47^2 = 1600 + 560 + 49 = 2209$."
  },
  {
    name: "Kuadrat Bilangan Berakhiran 8",
    tag: ["Kuadrat"],
    description: "Untuk bilangan berakhiran $8$, gunakan $(10a+8)^2 = 100a^2 + 160a + 64$. Hasil kuadrat selalu berakhiran $4$.",
    example: "$38^2 = (30+8)^2 = 900 + 480 + 64 = 1444$. Untuk $48^2 = 1600 + 640 + 64 = 2304$."
  },
  {
    name: "Kuadrat Bilangan 11 sampai 19 dengan Pola (10+a)²",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $11$ sampai $19$, gunakan $(10+a)^2 = 100 + 20a + a^2$. Pola ini menghasilkan kuadrat dengan cepat tanpa perkalian bersusun.",
    example: "$17^2 = 100 + 140 + 49 = 289$. Untuk $19^2 = 100 + 180 + 81 = 361$."
  },
  {
    name: "Kuadrat Bilangan 21 sampai 29 dengan Pola (20+a)²",
    tag: ["Kuadrat"],
    description: "Untuk bilangan $21$ sampai $29$, gunakan $(20+a)^2 = 400 + 40a + a^2$.",
    example: "$26^2 = 400 + 240 + 36 = 676$. Untuk $29^2 = 400 + 360 + 81 = 841$."
  },

  // ===== PEMBAGIAN (15) =====
  {
    name: "Pembagian Cepat dengan 5",
    tag: ["Pembagian"],
    description: "Untuk membagi bilangan dengan $5$, kalikan bilangan tersebut dengan $2$ lalu bagi hasilnya dengan $10$. Ini sama dengan menggeser koma satu digit ke kiri setelah dikali $2$.",
    example: "$235 \\div 5 = (235 \\times 2) \\div 10 = 470 \\div 10 = 47$. Untuk $480 \\div 5 = 960 \\div 10 = 96$."
  },
  {
    name: "Pembagian Cepat dengan 4",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $4$ sama dengan membagi bilangan tersebut dengan $2$ sebanyak dua kali berturut-turut.",
    example: "$224 \\div 4 = (224 \\div 2) \\div 2 = 112 \\div 2 = 56$. Untuk $360 \\div 4 = 180 \\div 2 = 90$."
  },
  {
    name: "Pembagian Cepat dengan 8",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $8$ sama dengan membagi bilangan tersebut dengan $2$ sebanyak tiga kali berturut-turut.",
    example: "$224 \\div 8 = (224 \\div 2) \\div 2 \\div 2 = 112 \\div 2 \\div 2 = 28$. Untuk $480 \\div 8 = 240 \\div 2 \\div 2 = 60$."
  },
  {
    name: "Pembagian Cepat dengan 2",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $2$ sama dengan mengambil setengah dari bilangan tersebut. Ini adalah operasi dasar yang sering digunakan dalam trik pembagian lain.",
    example: "$86 \\div 2 = 43$. Untuk $470 \\div 2 = 235$."
  },
  {
    name: "Pembagian Cepat dengan 10",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $10$ sama dengan menggeser koma satu digit ke kiri. Untuk bilangan bulat, hilangkan satu nol di belakang.",
    example: "$470 \\div 10 = 47$. Untuk $2500 \\div 10 = 250$."
  },
  {
    name: "Pembagian Cepat dengan 25",
    tag: ["Pembagian"],
    description: "Untuk membagi bilangan dengan $25$, kalikan bilangan tersebut dengan $4$ lalu bagi hasilnya dengan $100$. Ini karena $25 = 100 \\div 4$.",
    example: "$800 \\div 25 = (800 \\times 4) \\div 100 = 3200 \\div 100 = 32$. Untuk $1200 \\div 25 = 4800 \\div 100 = 48$."
  },
  {
    name: "Pembagian Cepat dengan 125",
    tag: ["Pembagian"],
    description: "Untuk membagi bilangan dengan $125$, kalikan bilangan tersebut dengan $8$ lalu bagi hasilnya dengan $1000$. Ini karena $125 = 1000 \\div 8$.",
    example: "$8000 \\div 125 = (8000 \\times 8) \\div 1000 = 64000 \\div 1000 = 64$. Untuk $3000 \\div 125 = 24000 \\div 1000 = 24$."
  },
  {
    name: "Pembagian Cepat dengan 20",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $20$ sama dengan membagi bilangan dengan $2$ lalu membaginya lagi dengan $10$.",
    example: "$860 \\div 20 = (860 \\div 2) \\div 10 = 430 \\div 10 = 43$. Untuk $1200 \\div 20 = 600 \\div 10 = 60$."
  },
  {
    name: "Pembagian Cepat dengan 50",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $50$ sama dengan membagi bilangan dengan $100$ lalu mengalikannya dengan $2$.",
    example: "$1800 \\div 50 = (1800 \\div 100) \\times 2 = 18 \\times 2 = 36$. Untuk $2500 \\div 50 = 25 \\times 2 = 50$."
  },
  {
    name: "Pembagian Cepat dengan 100",
    tag: ["Pembagian"],
    description: "Membagi bilangan dengan $100$ sama dengan menggeser koma dua digit ke kiri. Untuk bilangan bulat, hilangkan dua nol di belakang.",
    example: "$4700 \\div 100 = 47$. Untuk $25000 \\div 100 = 250$."
  },
  {
    name: "Pembagian dengan 3 Jika Habis Dibagi 3",
    tag: ["Pembagian"],
    description: "Setelah memastikan bilangan habis dibagi $3$ (jumlah digitnya habis dibagi $3$), bagi bilangan tersebut dengan $3$ secara langsung.",
    example: "$141 \\div 3 = 47$. Untuk $423 \\div 3 = 141$."
  },
  {
    name: "Pembagian dengan 6 Jika Habis Dibagi 6",
    tag: ["Pembagian"],
    description: "Bilangan habis dibagi $6$ jika habis dibagi $2$ dan $3$. Untuk membaginya dengan $6$, bagi bilangan dengan $2$ terlebih dahulu, lalu bagi hasilnya dengan $3$.",
    example: "$162 \\div 6 = (162 \\div 2) \\div 3 = 81 \\div 3 = 27$. Untuk $408 \\div 6 = 204 \\div 3 = 68$."
  },
  {
    name: "Pembagian dengan 9 Jika Habis Dibagi 9",
    tag: ["Pembagian"],
    description: "Setelah memastikan bilangan habis dibagi $9$ (jumlah digitnya habis dibagi $9$), bagi bilangan tersebut dengan $9$ secara langsung.",
    example: "$423 \\div 9 = 47$. Untuk $567 \\div 9 = 63$."
  },
  {
    name: "Pembagian dengan 15 Jika Habis Dibagi 15",
    tag: ["Pembagian"],
    description: "Bilangan habis dibagi $15$ jika habis dibagi $3$ dan $5$. Untuk membaginya dengan $15$, bagi bilangan dengan $3$ terlebih dahulu, lalu bagi hasilnya dengan $5$.",
    example: "$420 \\div 15 = (420 \\div 3) \\div 5 = 140 \\div 5 = 28$. Untuk $600 \\div 15 = 200 \\div 5 = 40$."
  },
  {
    name: "Pembagian dengan 12 Jika Habis Dibagi 12",
    tag: ["Pembagian"],
    description: "Bilangan habis dibagi $12$ jika habis dibagi $3$ dan $4$. Untuk membaginya dengan $12$, bagi bilangan dengan $3$ terlebih dahulu, lalu bagi hasilnya dengan $4$.",
    example: "$408 \\div 12 = (408 \\div 3) \\div 4 = 136 \\div 4 = 34$. Untuk $240 \\div 12 = 80 \\div 4 = 20$."
  },

  // ===== PERSENTASE (25) =====
  {
    name: "Menghitung 10% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $10\\%$ dari suatu bilangan, geser koma satu digit ke kiri. Untuk bilangan bulat, hilangkan satu nol di belakang.",
    example: "$10\\%$ dari $240 = 24$. Untuk $10\\%$ dari $3500 = 350$."
  },
  {
    name: "Menghitung 5% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $5\\%$ dari suatu bilangan, hitung terlebih dahulu $10\\%$ dari bilangan tersebut, lalu bagi hasilnya dengan $2$.",
    example: "$5\\%$ dari $240 = (10\\%$ dari $240) \\div 2 = 24 \\div 2 = 12$. Untuk $5\\%$ dari $800 = 80 \\div 2 = 40$."
  },
  {
    name: "Menghitung 15% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $15\\%$ dari suatu bilangan, hitung $10\\%$ lalu tambahkan dengan $5\\%$ (yang merupakan setengah dari $10\\%$).",
    example: "$15\\%$ dari $240 = 24 + 12 = 36$. Untuk $15\\%$ dari $200 = 20 + 10 = 30$."
  },
  {
    name: "Menghitung 20% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $20\\%$ dari suatu bilangan, hitung $10\\%$ lalu kalikan hasilnya dengan $2$.",
    example: "$20\\%$ dari $240 = 24 \\times 2 = 48$. Untuk $20\\%$ dari $150 = 15 \\times 2 = 30$."
  },
  {
    name: "Menghitung 25% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $25\\%$ dari suatu bilangan, bagi bilangan tersebut dengan $4$. Ini karena $25\\% = \\frac{1}{4}$.",
    example: "$25\\%$ dari $80 = 80 \\div 4 = 20$. Untuk $25\\%$ dari $240 = 240 \\div 4 = 60$."
  },
  {
    name: "Menghitung 50% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $50\\%$ dari suatu bilangan, bagi bilangan tersebut dengan $2$. Ini karena $50\\%$ sama dengan setengah.",
    example: "$50\\%$ dari $86 = 86 \\div 2 = 43$. Untuk $50\\%$ dari $240 = 240 \\div 2 = 120$."
  },
  {
    name: "Menghitung 75% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $75\\%$ dari suatu bilangan, hitung $50\\%$ lalu tambahkan dengan $25\\%$. Bisa juga dengan mengalikan bilangan dengan $3$ lalu membaginya dengan $4$.",
    example: "$75\\%$ dari $80 = 40 + 20 = 60$. Untuk $75\\%$ dari $240 = 120 + 60 = 180$."
  },
  {
    name: "Menghitung 1% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $1\\%$ dari suatu bilangan, geser koma dua digit ke kiri. Untuk bilangan bulat, bagi dengan $100$.",
    example: "$1\\%$ dari $350 = 3{,}5$. Untuk $1\\%$ dari $2400 = 24$."
  },
  {
    name: "Menghitung 2% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $2\\%$ dari suatu bilangan, hitung terlebih dahulu $1\\%$ dari bilangan tersebut, lalu kalikan hasilnya dengan $2$.",
    example: "$2\\%$ dari $150 = (1\\%$ dari $150) \\times 2 = 1{,}5 \\times 2 = 3$. Untuk $2\\%$ dari $2400 = 24 \\times 2 = 48$."
  },
  {
    name: "Menghitung 12,5% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $12{,}5\\%$ dari suatu bilangan, bagi bilangan tersebut dengan $8$. Ini karena $12{,}5\\% = \\frac{1}{8}$.",
    example: "$12{,}5\\%$ dari $64 = 64 \\div 8 = 8$. Untuk $12{,}5\\%$ dari $240 = 240 \\div 8 = 30$."
  },
  {
    name: "Menghitung 33⅓% dari Suatu Bilangan",
    tag: ["Persentase"],
    description: "Untuk menghitung $33\\frac{1}{3}\\%$ dari suatu bilangan, bagi bilangan tersebut dengan $3$. Ini karena $33\\frac{1}{3}\\% = \\frac{1}{3}$.",
    example: "$33\\frac{1}{3}\\%$ dari $90 = 90 \\div 3 = 30$. Untuk $33\\frac{1}{3}\\%$ dari $240 = 240 \\div 3 = 80$."
  },
  {
    name: "Persentase Dibalik",
    tag: ["Persentase"],
    description: "Nilai $a\\%$ dari $b$ selalu sama dengan $b\\%$ dari $a$. Jika perhitungan persentase terasa sulit, cobalah membalik posisi bilangan dan persentasenya.",
    example: "$8\\%$ dari $25$ sama dengan $25\\%$ dari $8$, yaitu $2$. Untuk $4\\%$ dari $75$ sama dengan $75\\%$ dari $4$, yaitu $3$."
  },
  {
    name: "Menghitung Diskon Berlapis",
    tag: ["Persentase"],
    description: "Untuk diskon berlapis $d_1$ lalu $d_2$, total potongan bukan $d_1 + d_2$, melainkan $1 - (1-d_1)(1-d_2)$. Ini karena diskon kedua dihitung dari harga setelah diskon pertama.",
    example: "Diskon $20\\%$ lalu $10\\%$: total potongan $= 1 - 0{,}8 \\times 0{,}9 = 28\\%$, bukan $30\\%$."
  },
  {
    name: "Menghitung Persentase Kenaikan",
    tag: ["Persentase"],
    description: "Untuk menghitung persentase kenaikan dari nilai awal ke nilai akhir, bagi selisih kedua nilai dengan nilai awal, lalu kalikan hasilnya dengan $100\\%$.",
    example: "Dari $80$ ke $100$: selisih $= 20$, persentase kenaikan $= (20 \\div 80) \\times 100\\% = 25\\%$."
  },
  {
    name: "Menghitung Persentase Penurunan",
    tag: ["Persentase"],
    description: "Untuk menghitung persentase penurunan dari nilai awal ke nilai akhir, bagi selisih kedua nilai dengan nilai awal, lalu kalikan hasilnya dengan $100\\%$.",
    example: "Dari $100$ ke $80$: selisih $= 20$, persentase penurunan $= (20 \\div 100) \\times 100\\% = 20\\%$."
  },
  {
    name: "Menghitung Pajak 10%",
    tag: ["Persentase"],
    description: "Untuk menghitung pajak $10\\%$ dari suatu harga, geser koma satu digit ke kiri dari harga tersebut.",
    example: "Pajak $10\\%$ dari $250 = 25$. Untuk pajak $10\\%$ dari $1200 = 120$."
  },
  {
    name: "Menghitung Tip 15%",
    tag: ["Persentase"],
    description: "Untuk menghitung tip $15\\%$ dari suatu tagihan, hitung $10\\%$ dari tagihan lalu tambahkan setengah dari nilai $10\\%$ tersebut.",
    example: "Tip $15\\%$ dari $200 = 20 + 10 = 30$. Untuk tip $15\\%$ dari $80 = 8 + 4 = 12$."
  },
  {
    name: "Menghitung Diskon 20%",
    tag: ["Persentase"],
    description: "Untuk menghitung diskon $20\\%$ dari suatu harga, hitung $10\\%$ dari harga lalu kalikan hasilnya dengan $2$. Harga setelah diskon adalah harga awal dikurangi nilai diskon.",
    example: "Diskon $20\\%$ dari $150 = 15 \\times 2 = 30$. Harga setelah diskon $= 150 - 30 = 120$."
  },
  {
    name: "Menghitung Persentase dari Bilangan Bulat",
    tag: ["Persentase"],
    description: "Untuk menghitung persentase dari bilangan bulat, ubah persen menjadi pecahan lalu kalikan dengan bilangan tersebut. Sederhanakan pecahan jika memungkinkan.",
    example: "$30\\%$ dari $90 = \\frac{30}{100} \\times 90 = \\frac{3}{10} \\times 90 = 27$. Untuk $40\\%$ dari $150 = \\frac{4}{10} \\times 150 = 60$."
  },
  {
    name: "Konversi Persen ke Pecahan Cepat",
    tag: ["Persentase"],
    description: "Persen dapat langsung diubah menjadi pecahan dengan menempatkan angka persen di atas $100$, lalu menyederhanakan pecahan tersebut. Hafalkan beberapa konversi umum untuk kecepatan.",
    example: "$25\\% = \\frac{25}{100} = \\frac{1}{4}$. Untuk $12{,}5\\% = \\frac{12{,}5}{100} = \\frac{1}{8}$."
  },
  {
    name: "Menghitung Diskon 30%",
    tag: ["Persentase"],
    description: "Untuk menghitung diskon $30\\%$, hitung $10\\%$ dari harga lalu kalikan hasilnya dengan $3$.",
    example: "Diskon $30\\%$ dari $200 = 20 \\times 3 = 60$. Harga setelah diskon $= 200 - 60 = 140$."
  },
  {
    name: "Menghitung Diskon 40%",
    tag: ["Persentase"],
    description: "Untuk menghitung diskon $40\\%$, hitung $10\\%$ dari harga lalu kalikan hasilnya dengan $4$.",
    example: "Diskon $40\\%$ dari $250 = 25 \\times 4 = 100$. Harga setelah diskon $= 250 - 100 = 150$."
  },
  {
    name: "Menghitung Kenaikan 10%",
    tag: ["Persentase"],
    description: "Untuk menaikkan suatu nilai sebesar $10\\%$, hitung $10\\%$ dari nilai tersebut lalu tambahkan ke nilai asli.",
    example: "Kenaikan $10\\%$ dari $200 = 20$. Nilai baru $= 200 + 20 = 220$."
  },
  {
    name: "Menghitung Penurunan 10%",
    tag: ["Persentase"],
    description: "Untuk menurunkan suatu nilai sebesar $10\\%$, hitung $10\\%$ dari nilai tersebut lalu kurangkan dari nilai asli.",
    example: "Penurunan $10\\%$ dari $200 = 20$. Nilai baru $= 200 - 20 = 180$."
  },
  {
    name: "Menghitung Diskon 25%",
    tag: ["Persentase"],
    description: "Untuk menghitung diskon $25\\%$, bagi harga dengan $4$ untuk mendapatkan nilai diskon, lalu kurangkan dari harga awal.",
    example: "Diskon $25\\%$ dari $80 = 80 \\div 4 = 20$. Harga setelah diskon $= 80 - 20 = 60$."
  },

  // ===== PENGECEKAN (15) =====
  {
    name: "Cek Habis Dibagi 2",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $2$ jika digit terakhirnya adalah $0$, $2$, $4$, $6$, atau $8$. Dengan kata lain, bilangan tersebut adalah bilangan genap.",
    example: "$46$ habis dibagi $2$ karena digit terakhirnya $6$. Untuk $73$ tidak habis dibagi $2$ karena digit terakhirnya $3$."
  },
  {
    name: "Cek Habis Dibagi 3",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $3$ jika jumlah semua digitnya habis dibagi $3$. Teknik ini sangat berguna untuk bilangan besar.",
    example: "$5682$: jumlah digit $= 5+6+8+2 = 21$. Karena $21$ habis dibagi $3$, maka $5682$ habis dibagi $3$."
  },
  {
    name: "Cek Habis Dibagi 4",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $4$ jika dua digit terakhirnya habis dibagi $4$. Digit-digit sebelumnya tidak perlu diperiksa.",
    example: "$7316$: dua digit terakhir adalah $16$, dan $16$ habis dibagi $4$, sehingga $7316$ habis dibagi $4$."
  },
  {
    name: "Cek Habis Dibagi 5",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $5$ jika digit terakhirnya adalah $0$ atau $5$.",
    example: "$235$ habis dibagi $5$ karena digit terakhirnya $5$. Untuk $470$ habis dibagi $5$ karena digit terakhirnya $0$."
  },
  {
    name: "Cek Habis Dibagi 6",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $6$ jika habis dibagi $2$ dan habis dibagi $3$. Periksa kedua syarat tersebut secara terpisah.",
    example: "$162$ habis dibagi $2$ (genap) dan jumlah digitnya $1+6+2=9$ habis dibagi $3$, sehingga $162$ habis dibagi $6$."
  },
  {
    name: "Cek Habis Dibagi 7",
    tag: ["Pengecekan"],
    description: "Untuk mengecek habis dibagi $7$, ambil digit terakhir, kalikan dengan $2$, lalu kurangkan dari sisa digit di depannya. Ulangi proses ini hingga tersisa bilangan kecil. Jika hasil akhirnya habis dibagi $7$, maka bilangan asli habis dibagi $7$.",
    example: "$203$: digit terakhir $3$, $3 \\times 2=6$, sisa depan $20$, $20-6=14$. Karena $14$ habis dibagi $7$, maka $203$ habis dibagi $7$."
  },
  {
    name: "Cek Habis Dibagi 8",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $8$ jika tiga digit terakhirnya habis dibagi $8$. Digit-digit sebelumnya tidak perlu diperiksa.",
    example: "$7312$: tiga digit terakhir adalah $312$, dan $312$ habis dibagi $8$, sehingga $7312$ habis dibagi $8$."
  },
  {
    name: "Cek Habis Dibagi 9",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $9$ jika jumlah semua digitnya habis dibagi $9$.",
    example: "$5682$: jumlah digit $= 5+6+8+2 = 21$. Karena $21$ tidak habis dibagi $9$, maka $5682$ tidak habis dibagi $9$."
  },
  {
    name: "Cek Habis Dibagi 10",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $10$ jika digit terakhirnya adalah $0$.",
    example: "$470$ habis dibagi $10$ karena digit terakhirnya $0$. Untuk $475$ tidak habis dibagi $10$."
  },
  {
    name: "Cek Habis Dibagi 11",
    tag: ["Pengecekan"],
    description: "Jumlahkan digit pada posisi ganjil, jumlahkan digit pada posisi genap, lalu kurangkan kedua jumlah tersebut. Jika hasilnya kelipatan $11$ (termasuk $0$), maka bilangan habis dibagi $11$.",
    example: "$2728$: jumlah posisi ganjil $= 2+2=4$, jumlah posisi genap $= 7+8=15$, selisih $= 4-15 = -11$. Karena $-11$ kelipatan $11$, maka $2728$ habis dibagi $11$."
  },
  {
    name: "Cek Habis Dibagi 25",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $25$ jika dua digit terakhirnya adalah $00$, $25$, $50$, atau $75$.",
    example: "$875$ habis dibagi $25$ karena dua digit terakhirnya $75$. Untuk $940$ tidak habis dibagi $25$ karena dua digit terakhirnya $40$."
  },
  {
    name: "Cek Habis Dibagi 100",
    tag: ["Pengecekan"],
    description: "Sebuah bilangan habis dibagi $100$ jika dua digit terakhirnya adalah $00$.",
    example: "$4700$ habis dibagi $100$ karena dua digit terakhirnya $00$. Untuk $4750$ tidak habis dibagi $100$."
  },
  {
    name: "Cek Hasil Perkalian dengan Modulo 9",
    tag: ["Pengecekan"],
    description: "Jumlahkan digit setiap faktor hingga tersisa satu digit, kalikan hasilnya, lalu jumlahkan digit hasil perkalian tersebut hingga tersisa satu digit. Hasilnya harus sama dengan jumlah digit hasil perkalian yang juga direduksi ke satu digit.",
    example: "$47 \\times 23 = 1081$. $47 \\to 4+7=11 \\to 1+1=2$; $23 \\to 2+3=5$; $2 \\times 5=10 \\to 1+0=1$. Cek hasil: $1081 \\to 1+0+8+1=10 \\to 1+0=1$. Cocok."
  },
  {
    name: "Cek Hasil Penjumlahan dengan Modulo 9",
    tag: ["Pengecekan"],
    description: "Reduksi digit kedua bilangan yang dijumlahkan ke satu digit, jumlahkan hasil reduksi tersebut, lalu reduksi kembali ke satu digit. Hasilnya harus sama dengan reduksi digit hasil penjumlahan.",
    example: "$47 + 23 = 70$. $47 \\to 2$; $23 \\to 5$; $2+5=7$. Cek hasil: $70 \\to 7+0=7$. Cocok."
  },
  {
    name: "Cek Bilangan Prima Kecil",
    tag: ["Pengecekan"],
    description: "Untuk memeriksa apakah bilangan kecil merupakan bilangan prima, uji pembagian dengan bilangan prima $2$, $3$, $5$, dan $7$. Jika tidak habis dibagi oleh semuanya, bilangan tersebut prima.",
    example: "$91$: tidak habis dibagi $2$, $3$, atau $5$, tetapi $91 = 7 \\times 13$, sehingga $91$ bukan bilangan prima."
  },

  // ===== DERET (12) =====
  {
    name: "Jumlah Deret Aritmetika dengan Trik Gauss",
    tag: ["Deret"],
    description: "Untuk menjumlahkan deret aritmetika, jumlahkan suku pertama dan suku terakhir, kalikan dengan banyaknya suku, lalu bagi hasilnya dengan $2$. Trik ini awalnya digunakan Gauss untuk menjumlahkan $1$ sampai $100$ dengan cepat.",
    example: "$1 + 2 + \\cdots + 100 = \\frac{(1+100) \\times 100}{2} = 101 \\times 50 = 5050$. Untuk $3+5+7+\\cdots+41$ ($20$ suku): $\\frac{(3+41) \\times 20}{2} = 44 \\times 10 = 440$."
  },
  {
    name: "Jumlah n Bilangan Ganjil Pertama",
    tag: ["Deret"],
    description: "Jumlah $n$ bilangan ganjil pertama ($1 + 3 + 5 + \\cdots + (2n-1)$) selalu sama dengan $n^2$. Ini adalah salah satu pola deret yang paling mudah diingat.",
    example: "$1 + 3 + 5 + 7 + 9 = 5^2 = 25$. Untuk $1 + 3 + \\cdots + 19$ ($10$ suku): $10^2 = 100$."
  },
  {
    name: "Jumlah n Bilangan Genap Pertama",
    tag: ["Deret"],
    description: "Jumlah $n$ bilangan genap pertama ($2 + 4 + 6 + \\cdots + 2n$) sama dengan $n(n+1)$.",
    example: "$2 + 4 + 6 + 8 = 4 \\times 5 = 20$. Untuk $2 + 4 + \\cdots + 20$ ($10$ suku): $10 \\times 11 = 110$."
  },
  {
    name: "Jumlah Deret Kuadrat",
    tag: ["Deret"],
    description: "Jumlah kuadrat $n$ bilangan asli pertama diberikan oleh rumus $\\frac{n(n+1)(2n+1)}{6}$.",
    example: "$1^2 + 2^2 + 3^2 + 4^2 = \\frac{4 \\cdot 5 \\cdot 9}{6} = 30$."
  },
  {
    name: "Jumlah Deret Kubik",
    tag: ["Deret"],
    description: "Jumlah kubik $n$ bilangan asli pertama sama dengan kuadrat dari jumlah bilangan aslinya, yaitu $\\left(\\frac{n(n+1)}{2}\\right)^2$.",
    example: "$1^3 + 2^3 + 3^3 = (1+2+3)^2 = 6^2 = 36$."
  },
  {
    name: "Jumlah n Bilangan Asli Pertama",
    tag: ["Deret"],
    description: "Jumlah $n$ bilangan asli pertama ($1 + 2 + \\cdots + n$) diberikan oleh rumus $\\frac{n(n+1)}{2}$.",
    example: "$1 + 2 + \\cdots + 10 = \\frac{10 \\times 11}{2} = 55$. Untuk $1 + 2 + \\cdots + 50 = \\frac{50 \\times 51}{2} = 1275$."
  },
  {
    name: "Jumlah Deret Kelipatan 3",
    tag: ["Deret"],
    description: "Untuk menjumlahkan deret kelipatan $3$, faktorkan $3$ lalu jumlahkan bilangan asli yang sesuai. Misalnya $3 + 6 + \\cdots + 30 = 3 \\times (1 + 2 + \\cdots + 10)$.",
    example: "$3 + 6 + \\cdots + 30 = 3 \\times 55 = 165$. Untuk $3 + 6 + \\cdots + 60 = 3 \\times 210 = 630$."
  },
  {
    name: "Jumlah Deret Kelipatan 5",
    tag: ["Deret"],
    description: "Untuk menjumlahkan deret kelipatan $5$, faktorkan $5$ lalu jumlahkan bilangan asli yang sesuai.",
    example: "$5 + 10 + \\cdots + 50 = 5 \\times (1+\\cdots+10) = 5 \\times 55 = 275$. Untuk $5 + 10 + \\cdots + 100 = 5 \\times 210 = 1050$."
  },
  {
    name: "Jumlah Bilangan 1 sampai 100",
    tag: ["Deret"],
    description: "Menggunakan rumus deret aritmetika, jumlah bilangan $1$ sampai $100$ adalah $\\frac{(1+100) \\times 100}{2} = 5050$. Ini adalah hasil klasik dari trik Gauss.",
    example: "$1 + 2 + \\cdots + 100 = 5050$. Untuk $1 + 2 + \\cdots + 1000 = \\frac{(1+1000) \\times 1000}{2} = 500500$."
  },
  {
    name: "Jumlah Deret Turun",
    tag: ["Deret"],
    description: "Deret aritmetika yang urutannya turun tetap dapat dijumlahkan dengan rumus yang sama: $\\frac{(\\text{suku awal} + \\text{suku akhir}) \\times \\text{banyak suku}}{2}$.",
    example: "$10 + 8 + 6 + 4 + 2 = \\frac{(10+2) \\times 5}{2} = \\frac{12 \\times 5}{2} = 30$."
  },
  {
    name: "Jumlah Bilangan 1 sampai 50",
    tag: ["Deret"],
    description: "Gunakan rumus jumlah $n$ bilangan asli pertama dengan $n=50$.",
    example: "$1 + 2 + \\cdots + 50 = \\frac{50 \\times 51}{2} = 1275$."
  },
  {
    name: "Jumlah Bilangan 1 sampai 1000",
    tag: ["Deret"],
    description: "Gunakan rumus jumlah $n$ bilangan asli pertama dengan $n=1000$.",
    example: "$1 + 2 + \\cdots + 1000 = \\frac{1000 \\times 1001}{2} = 500500$."
  },

  // ===== PECAHAN (15) =====
  {
    name: "Perkalian Pecahan dengan Penyederhanaan Silang",
    tag: ["Pecahan"],
    description: "Sebelum mengalikan pembilang dengan pembilang dan penyebut dengan penyebut, sederhanakan silang: pembilang pecahan pertama dengan penyebut pecahan kedua, dan sebaliknya. Ini memperkecil angka sebelum dikalikan.",
    example: "$\\frac{6}{35} \\times \\frac{14}{9}$: sederhanakan $14$ dan $35$ dengan FPB $7$ menjadi $\\frac{2}{5}$, serta $6$ dan $9$ dengan FPB $3$ menjadi $\\frac{2}{3}$. Hasilnya $\\frac{2}{5} \\times \\frac{2}{3} = \\frac{4}{15}$."
  },
  {
    name: "Membandingkan Pecahan dengan Perkalian Silang",
    tag: ["Pecahan"],
    description: "Untuk membandingkan $\\frac{a}{b}$ dan $\\frac{c}{d}$, bandingkan $a \\times d$ dengan $b \\times c$. Jika $a \\times d$ lebih besar, maka $\\frac{a}{b}$ lebih besar. Jika lebih kecil, maka $\\frac{a}{b}$ lebih kecil. Jika sama, pecahan senilai.",
    example: "$\\frac{3}{7}$ vs $\\frac{4}{9}$: $3 \\times 9=27$ dan $7 \\times 4=28$. Karena $27 < 28$, maka $\\frac{3}{7} < \\frac{4}{9}$."
  },
  {
    name: "Penjumlahan Pecahan dengan Metode Kupu-kupu",
    tag: ["Pecahan"],
    description: "Untuk menjumlahkan $\\frac{a}{b} + \\frac{c}{d}$, gunakan rumus $\\frac{a \\times d + b \\times c}{b \\times d}$. Pola silang seperti sayap kupu-kupu membuat perhitungan lebih mudah diingat.",
    example: "$\\frac{2}{3} + \\frac{3}{5} = \\frac{2 \\times 5 + 3 \\times 3}{3 \\times 5} = \\frac{10+9}{15} = \\frac{19}{15}$."
  },
  {
    name: "Konversi Pecahan ke Desimal Cepat",
    tag: ["Pecahan"],
    description: "Untuk pecahan yang penyebutnya membagi $10$, $100$, atau $1000$, ubah pembilang dan penyebut agar penyebut menjadi pangkat $10$, lalu tulis sebagai desimal. Jika tidak bisa, lakukan pembagian panjang.",
    example: "$\\frac{3}{8} = \\frac{3 \\times 125}{8 \\times 125} = \\frac{375}{1000} = 0{,}375$. Untuk $\\frac{1}{4} = \\frac{25}{100} = 0{,}25$."
  },
  {
    name: "Penjumlahan Pecahan Berpenyebut Sama",
    tag: ["Pecahan"],
    description: "Jika dua pecahan memiliki penyebut yang sama, jumlahkan pembilangnya dan pertahankan penyebutnya.",
    example: "$\\frac{2}{7} + \\frac{3}{7} = \\frac{2+3}{7} = \\frac{5}{7}$. Untuk $\\frac{5}{8} + \\frac{1}{8} = \\frac{6}{8} = \\frac{3}{4}$."
  },
  {
    name: "Pengurangan Pecahan Berpenyebut Sama",
    tag: ["Pecahan"],
    description: "Jika dua pecahan memiliki penyebut yang sama, kurangkan pembilangnya dan pertahankan penyebutnya.",
    example: "$\\frac{5}{8} - \\frac{2}{8} = \\frac{5-2}{8} = \\frac{3}{8}$. Untuk $\\frac{7}{9} - \\frac{4}{9} = \\frac{3}{9} = \\frac{1}{3}$."
  },
  {
    name: "Perkalian Pecahan Biasa",
    tag: ["Pecahan"],
    description: "Untuk mengalikan dua pecahan, kalikan pembilang dengan pembilang dan penyebut dengan penyebut. Sederhanakan hasilnya jika memungkinkan.",
    example: "$\\frac{2}{3} \\times \\frac{3}{5} = \\frac{2 \\times 3}{3 \\times 5} = \\frac{6}{15} = \\frac{2}{5}$. Untuk $\\frac{4}{7} \\times \\frac{7}{8} = \\frac{28}{56} = \\frac{1}{2}$."
  },
  {
    name: "Pembagian Pecahan dengan Membalik",
    tag: ["Pecahan"],
    description: "Untuk membagi $\\frac{a}{b}$ dengan $\\frac{c}{d}$, kalikan $\\frac{a}{b}$ dengan kebalikan dari $\\frac{c}{d}$, yaitu $\\frac{d}{c}$. Jadi $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.",
    example: "$\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$. Untuk $\\frac{3}{4} \\div \\frac{1}{2} = \\frac{3}{4} \\times \\frac{2}{1} = \\frac{6}{4} = \\frac{3}{2}$."
  },
  {
    name: "Menyederhanakan Pecahan dengan FPB",
    tag: ["Pecahan"],
    description: "Untuk menyederhanakan pecahan, bagi pembilang dan penyebut dengan Faktor Persekutuan Terbesar (FPB) dari keduanya.",
    example: "$\\frac{18}{24}$: FPB dari $18$ dan $24$ adalah $6$, sehingga $\\frac{18}{24} = \\frac{3}{4}$. Untuk $\\frac{30}{45}$: FPB $= 15$, sehingga $\\frac{30}{45} = \\frac{2}{3}$."
  },
  {
    name: "Mengubah Pecahan Campuran ke Pecahan Biasa",
    tag: ["Pecahan"],
    description: "Untuk mengubah pecahan campuran $a\\frac{b}{c}$ menjadi pecahan biasa, kalikan $a$ dengan $c$ lalu tambahkan $b$. Hasilnya menjadi pembilang baru dengan penyebut tetap $c$.",
    example: "$2\\frac{1}{3} = \\frac{2 \\times 3 + 1}{3} = \\frac{7}{3}$. Untuk $3\\frac{2}{5} = \\frac{3 \\times 5 + 2}{5} = \\frac{17}{5}$."
  },
  {
    name: "Mengubah Pecahan Biasa ke Pecahan Campuran",
    tag: ["Pecahan"],
    description: "Untuk mengubah pecahan biasa menjadi pecahan campuran, bagi pembilang dengan penyebut. Hasil bagi menjadi bilangan bulat, sisanya menjadi pembilang, dan penyebut tetap.",
    example: "$\\frac{7}{3}$: $7 \\div 3 = 2$ sisa $1$, sehingga $\\frac{7}{3} = 2\\frac{1}{3}$. Untuk $\\frac{11}{4}$: $11 \\div 4 = 2$ sisa $3$, sehingga $\\frac{11}{4} = 2\\frac{3}{4}$."
  },
  {
    name: "Membandingkan Pecahan dengan 1/2",
    tag: ["Pecahan"],
    description: "Untuk membandingkan pecahan $\\frac{a}{b}$ dengan $\\frac{1}{2}$, bandingkan $2a$ dengan $b$. Jika $2a > b$, pecahan lebih besar dari $\\frac{1}{2}$. Jika $2a < b$, pecahan lebih kecil dari $\\frac{1}{2}$.",
    example: "$\\frac{3}{5}$: $2 \\times 3=6 > 5$, jadi $\\frac{3}{5} > \\frac{1}{2}$. Untuk $\\frac{2}{5}$: $2 \\times 2=4 < 5$, jadi $\\frac{2}{5} < \\frac{1}{2}$."
  },
  {
    name: "Mencari Pecahan Senilai",
    tag: ["Pecahan"],
    description: "Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama (bukan nol).",
    example: "$\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9} = \\frac{8}{12}$. Untuk $\\frac{5}{7} = \\frac{10}{14} = \\frac{15}{21}$."
  },
  {
    name: "Menjumlahkan Pecahan Berbeda Penyebut dengan KPK",
    tag: ["Pecahan"],
    description: "Untuk menjumlahkan pecahan dengan penyebut berbeda, samakan penyebutnya dengan KPK dari kedua penyebut, lalu jumlahkan pembilangnya.",
    example: "$\\frac{1}{4} + \\frac{1}{6}$: KPK dari $4$ dan $6$ adalah $12$, sehingga $\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$."
  },
  {
    name: "Mengurangkan Pecahan Berbeda Penyebut dengan KPK",
    tag: ["Pecahan"],
    description: "Untuk mengurangkan pecahan dengan penyebut berbeda, samakan penyebutnya dengan KPK, lalu kurangkan pembilangnya.",
    example: "$\\frac{3}{4} - \\frac{1}{6}$: KPK dari $4$ dan $6$ adalah $12$, sehingga $\\frac{9}{12} - \\frac{2}{12} = \\frac{7}{12}$."
  },

  // ===== ALJABAR (13) =====
  {
    name: "Mencari Akar Persamaan Kuadrat dengan Pemfaktoran",
    tag: ["Aljabar"],
    description: "Untuk persamaan kuadrat $ax^2 + bx + c = 0$, cari dua bilangan yang hasil kalinya $a \\times c$ dan jumlahnya $b$. Gunakan bilangan tersebut untuk memfaktorkan persamaan menjadi $(x+p)(x+q)=0$, lalu tentukan akar-akarnya.",
    example: "$x^2 - 5x + 6 = 0$: cari dua bilangan dengan hasil $6$ dan jumlah $-5$, yaitu $-2$ dan $-3$. Faktornya $(x-2)(x-3)=0$, sehingga $x=2$ atau $x=3$."
  },
  {
    name: "Mencari Diskriminan untuk Menentukan Sifat Akar",
    tag: ["Aljabar"],
    description: "Diskriminan $D = b^2 - 4ac$ menentukan sifat akar persamaan kuadrat. Jika $D > 0$, ada dua akar real berbeda. Jika $D = 0$, ada akar kembar. Jika $D < 0$, akar-akarnya kompleks.",
    example: "$x^2 - 4x + 4 = 0$: $D = 16 - 16 = 0$, sehingga akar kembar $x = 2$."
  },
  {
    name: "Menyusun Persamaan Garis dari Dua Titik",
    tag: ["Aljabar"],
    description: "Untuk menyusun persamaan garis melalui dua titik $(x_1,y_1)$ dan $(x_2,y_2)$, hitung gradien $m = \\frac{y_2-y_1}{x_2-x_1}$, lalu gunakan rumus $y - y_1 = m(x - x_1)$.",
    example: "Titik $(1,2)$ dan $(3,8)$: $m = \\frac{8-2}{3-1} = 3$. Persamaan: $y - 2 = 3(x - 1)$, sehingga $y = 3x - 1$."
  },
  {
    name: "Menghitung Gradien dari Dua Titik",
    tag: ["Aljabar"],
    description: "Gradien garis yang melalui dua titik $(x_1,y_1)$ dan $(x_2,y_2)$ adalah $m = \\frac{y_2-y_1}{x_2-x_1}$. Gradien menunjukkan kemiringan garis.",
    example: "Titik $(2,3)$ dan $(6,11)$: $m = \\frac{11-3}{6-2} = \\frac{8}{4} = 2$."
  },
  {
    name: "Mencari Titik Tengah Dua Titik",
    tag: ["Aljabar"],
    description: "Titik tengah antara $(x_1,y_1)$ dan $(x_2,y_2)$ adalah $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$. Cukup rata-ratakan koordinat $x$ dan $y$.",
    example: "Titik $(2,4)$ dan $(8,10)$: titik tengah $= \\left(\\frac{2+8}{2}, \\frac{4+10}{2}\\right) = (5,7)$."
  },
  {
    name: "Menyelesaikan Persamaan Linear Satu Variabel",
    tag: ["Aljabar"],
    description: "Untuk menyelesaikan persamaan linear satu variabel, pindahkan semua konstanta ke satu sisi dan variabel ke sisi lain, lalu bagi dengan koefisien variabel.",
    example: "$3x + 5 = 20 \\to 3x = 15 \\to x = 5$. Untuk $2x - 7 = 9 \\to 2x = 16 \\to x = 8$."
  },
  {
    name: "Menyelesaikan Sistem Persamaan dengan Substitusi",
    tag: ["Aljabar"],
    description: "Untuk menyelesaikan sistem persamaan linear dua variabel, nyatakan salah satu variabel dari satu persamaan, lalu substitusikan ke persamaan lainnya.",
    example: "$x + y = 7$ dan $x - y = 1$. Dari $x = y + 1$, substitusi ke $x + y = 7$ menghasilkan $2y + 1 = 7 \\to y = 3$, $x = 4$."
  },
  {
    name: "Menyelesaikan Sistem Persamaan dengan Eliminasi",
    tag: ["Aljabar"],
    description: "Untuk menyelesaikan sistem persamaan linear dua variabel, jumlahkan atau kurangkan kedua persamaan sehingga salah satu variabel hilang, lalu selesaikan variabel yang tersisa.",
    example: "$2x + y = 8$ dan $x - y = 1$. Jumlahkan: $3x = 9 \\to x = 3$. Substitusi menghasilkan $y = 2$."
  },
  {
    name: "Ekspansi (a+b)²",
    tag: ["Aljabar"],
    description: "Gunakan rumus $(a+b)^2 = a^2 + 2ab + b^2$ untuk mengekspansi bentuk kuadrat jumlah dua suku.",
    example: "$(x+3)^2 = x^2 + 6x + 9$. Untuk $(2x+5)^2 = 4x^2 + 20x + 25$."
  },
  {
    name: "Ekspansi (a−b)²",
    tag: ["Aljabar"],
    description: "Gunakan rumus $(a-b)^2 = a^2 - 2ab + b^2$ untuk mengekspansi bentuk kuadrat selisih dua suku.",
    example: "$(x-4)^2 = x^2 - 8x + 16$. Untuk $(3x-2)^2 = 9x^2 - 12x + 4$."
  },
  {
    name: "Selisih Kuadrat (a+b)(a−b)",
    tag: ["Aljabar"],
    description: "Gunakan identitas $(a+b)(a-b) = a^2 - b^2$ untuk mengalikan dua binomial yang merupakan jumlah dan selisih suku yang sama.",
    example: "$(x+5)(x-5) = x^2 - 25$. Untuk $(2x+3)(2x-3) = 4x^2 - 9$."
  },
  {
    name: "Menyederhanakan Bentuk Aljabar",
    tag: ["Aljabar"],
    description: "Gabungkan suku-suku sejenis dengan menjumlahkan atau mengurangkan koefisiennya. Suku sejenis adalah suku yang memiliki variabel dan pangkat yang sama.",
    example: "$3x + 2x = 5x$. Untuk $4x^2 + 2x^2 = 6x^2$."
  },
  {
    name: "Mengalikan Bentuk Aljabar dengan Sifat Distributif",
    tag: ["Aljabar"],
    description: "Gunakan sifat distributif $a(b+c) = ab + ac$ untuk mengalikan suatu suku dengan bentuk dalam kurung.",
    example: "$2x(3x+4) = 6x^2 + 8x$. Untuk $3(2x-5) = 6x - 15$."
  },

  // ===== GEOMETRI (10) =====
  {
    name: "Menghitung Diagonal Persegi Panjang",
    tag: ["Geometri"],
    description: "Diagonal persegi panjang dapat dihitung dengan Teorema Pythagoras: $d = \\sqrt{p^2 + l^2}$, dengan $p$ adalah panjang dan $l$ adalah lebar.",
    example: "Persegi panjang $6 \\times 8$: $d = \\sqrt{36 + 64} = \\sqrt{100} = 10$."
  },
  {
    name: "Menghitung Luas Belah Ketupat dari Diagonal",
    tag: ["Geometri"],
    description: "Luas belah ketupat adalah setengah hasil kali kedua diagonalnya: $L = \\frac{1}{2} \\times d_1 \\times d_2$.",
    example: "Diagonal $8$ dan $12$: $L = \\frac{1}{2} \\times 8 \\times 12 = 48$."
  },
  {
    name: "Menghitung Luas Segitiga",
    tag: ["Geometri"],
    description: "Luas segitiga dihitung dengan rumus $L = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi}$. Pastikan alas dan tinggi saling tegak lurus.",
    example: "Alas $12$ dan tinggi $8$: $L = \\frac{1}{2} \\times 12 \\times 8 = 48$."
  },
  {
    name: "Menghitung Keliling Persegi Panjang",
    tag: ["Geometri"],
    description: "Keliling persegi panjang dihitung dengan rumus $K = 2(p + l)$, dengan $p$ adalah panjang dan $l$ adalah lebar.",
    example: "Panjang $7$ dan lebar $4$: $K = 2(7+4) = 2 \\times 11 = 22$."
  },
  {
    name: "Menghitung Luas Persegi",
    tag: ["Geometri"],
    description: "Luas persegi dihitung dengan rumus $L = s^2$, dengan $s$ adalah panjang sisi persegi.",
    example: "Sisi $9$: $L = 9^2 = 81$."
  },
  {
    name: "Menghitung Keliling Persegi",
    tag: ["Geometri"],
    description: "Keliling persegi dihitung dengan rumus $K = 4s$, dengan $s$ adalah panjang sisi persegi.",
    example: "Sisi $9$: $K = 4 \\times 9 = 36$."
  },
  {
    name: "Menghitung Luas Trapesium",
    tag: ["Geometri"],
    description: "Luas trapesium dihitung dengan rumus $L = \\frac{1}{2} \\times (a + b) \\times t$, dengan $a$ dan $b$ adalah panjang sisi sejajar dan $t$ adalah tinggi.",
    example: "Sisi sejajar $6$ dan $10$, tinggi $4$: $L = \\frac{1}{2} \\times (6+10) \\times 4 = \\frac{1}{2} \\times 16 \\times 4 = 32$."
  },
  {
    name: "Menghitung Luas Jajar Genjang",
    tag: ["Geometri"],
    description: "Luas jajar genjang dihitung dengan rumus $L = \\text{alas} \\times \\text{tinggi}$. Tinggi harus tegak lurus terhadap alas.",
    example: "Alas $8$ dan tinggi $5$: $L = 8 \\times 5 = 40$."
  },
  {
    name: "Menghitung Keliling Lingkaran",
    tag: ["Geometri"],
    description: "Keliling lingkaran dihitung dengan rumus $K = \\pi d$ atau $K = 2\\pi r$. Gunakan $\\pi \\approx \\frac{22}{7}$ jika jari-jari kelipatan $7$, atau $\\pi \\approx 3{,}14$ untuk perhitungan umum.",
    example: "Diameter $14$ dengan $\\pi \\approx \\frac{22}{7}$: $K = \\frac{22}{7} \\times 14 = 44$."
  },
  {
    name: "Menghitung Luas Lingkaran",
    tag: ["Geometri"],
    description: "Luas lingkaran dihitung dengan rumus $L = \\pi r^2$. Gunakan nilai $\\pi$ yang sesuai untuk mempermudah perhitungan.",
    example: "Jari-jari $7$ dengan $\\pi \\approx \\frac{22}{7}$: $L = \\frac{22}{7} \\times 7^2 = \\frac{22}{7} \\times 49 = 154$."
  },

  // ===== TRIGONOMETRI (8) =====
  {
    name: "Nilai Trigonometri Sudut Istimewa",
    tag: ["Trigonometri"],
    description: "Pola nilai sinus untuk sudut $0^\\circ$, $30^\\circ$, $45^\\circ$, $60^\\circ$, dan $90^\\circ$ adalah $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$. Nilai kosinus adalah kebalikan urutannya, dan tangen adalah sinus dibagi kosinus.",
    example: "$\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$. Untuk $\\cos 60^\\circ = \\frac{1}{2}$."
  },
  {
    name: "Menggunakan Sinus Sudut 30°",
    tag: ["Trigonometri"],
    description: "Nilai $\\sin 30^\\circ$ adalah $\\frac{1}{2}$. Dalam segitiga siku-siku, sisi di depan sudut $30^\\circ$ panjangnya setengah dari hipotenusa.",
    example: "Jika hipotenusa $10$, sisi di depan sudut $30^\\circ$ adalah $5$."
  },
  {
    name: "Menggunakan Kosinus Sudut 60°",
    tag: ["Trigonometri"],
    description: "Nilai $\\cos 60^\\circ$ adalah $\\frac{1}{2}$. Dalam segitiga siku-siku, sisi di samping sudut $60^\\circ$ panjangnya setengah dari hipotenusa.",
    example: "Jika hipotenusa $10$, sisi di samping sudut $60^\\circ$ adalah $5$."
  },
  {
    name: "Menggunakan Tangen Sudut 45°",
    tag: ["Trigonometri"],
    description: "Nilai $\\tan 45^\\circ$ adalah $1$. Dalam segitiga siku-siku dengan sudut $45^\\circ$, sisi di depan dan sisi di samping sama panjang.",
    example: "Jika sisi di depan $7$, maka sisi di samping juga $7$."
  },
  {
    name: "Identitas sin²x + cos²x = 1",
    tag: ["Trigonometri"],
    description: "Identitas dasar trigonometri menyatakan bahwa kuadrat sinus suatu sudut ditambah kuadrat kosinus sudut tersebut selalu sama dengan $1$.",
    example: "$\\sin 30^\\circ = \\frac{1}{2}$ dan $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$. $\\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{1}{4} + \\frac{3}{4} = 1$."
  },
  {
    name: "Menggunakan Sudut Berpenyiku",
    tag: ["Trigonometri"],
    description: "Untuk sudut yang berpenyiku (jumlahnya $90^\\circ$), berlaku $\\sin(90^\\circ - x) = \\cos x$ dan $\\cos(90^\\circ - x) = \\sin x$.",
    example: "$\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$. Untuk $\\cos 30^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$."
  },
  {
    name: "Perbandingan Segitiga 30-60-90",
    tag: ["Trigonometri"],
    description: "Pada segitiga siku-siku dengan sudut $30^\\circ$, $60^\\circ$, dan $90^\\circ$, perbandingan sisinya adalah $1 : \\sqrt{3} : 2$.",
    example: "Jika sisi terpendek $5$, maka sisi lainnya $5\\sqrt{3}$ dan hipotenusa $10$."
  },
  {
    name: "Perbandingan Segitiga 45-45-90",
    tag: ["Trigonometri"],
    description: "Pada segitiga siku-siku sama kaki dengan sudut $45^\\circ$, $45^\\circ$, dan $90^\\circ$, perbandingan sisinya adalah $1 : 1 : \\sqrt{2}$.",
    example: "Jika kaki $3$, maka hipotenusa $3\\sqrt{2}$."
  },

  // ===== KONVERSI (12) =====
  {
    name: "Konversi Celsius ke Fahrenheit (Estimasi)",
    tag: ["Konversi"],
    description: "Untuk perkiraan cepat konversi suhu dari Celsius ke Fahrenheit, kalikan suhu Celsius dengan $2$ lalu tambahkan $30$. Hasilnya tidak tepat, tetapi cukup akurat untuk keperluan sehari-hari.",
    example: "$20^\\circ$C $\\approx 2 \\times 20 + 30 = 70^\\circ$F (nilai tepat $68^\\circ$F). Untuk $30^\\circ$C $\\approx 2 \\times 30 + 30 = 90^\\circ$F (nilai tepat $86^\\circ$F)."
  },
  {
    name: "Konversi Kilometer ke Mil (Estimasi)",
    tag: ["Konversi"],
    description: "Untuk perkiraan cepat, kalikan jarak dalam kilometer dengan $0{,}6$ untuk mendapatkan perkiraan dalam mil. Nilai ini sedikit di bawah nilai tepat.",
    example: "$100$ km $\\approx 100 \\times 0{,}6 = 60$ mil (nilai tepat sekitar $62{,}1$ mil)."
  },
  {
    name: "Konversi Kilogram ke Pon (Estimasi)",
    tag: ["Konversi"],
    description: "Satu kilogram kira-kira sama dengan $2{,}2$ pon. Untuk perkiraan cepat, kalikan berat dalam kilogram dengan $2{,}2$.",
    example: "$10$ kg $\\approx 10 \\times 2{,}2 = 22$ pon."
  },
  {
    name: "Konversi Sentimeter ke Inci (Estimasi)",
    tag: ["Konversi"],
    description: "Satu inci sama dengan $2{,}54$ cm. Untuk perkiraan cepat, bagi panjang dalam sentimeter dengan $2{,}5$.",
    example: "$10$ cm $\\approx 10 \\div 2{,}5 = 4$ inci (nilai tepat sekitar $3{,}94$ inci)."
  },
  {
    name: "Konversi Liter ke Galon (Estimasi)",
    tag: ["Konversi"],
    description: "Satu liter kira-kira sama dengan $0{,}264$ galon. Untuk perkiraan cepat, kalikan volume dalam liter dengan $0{,}26$.",
    example: "$10$ L $\\approx 10 \\times 0{,}26 = 2{,}6$ galon (nilai tepat sekitar $2{,}64$ galon)."
  },
  {
    name: "Konversi Meter ke Kaki (Estimasi)",
    tag: ["Konversi"],
    description: "Satu meter kira-kira sama dengan $3{,}28$ kaki. Untuk perkiraan cepat, kalikan panjang dalam meter dengan $3{,}3$.",
    example: "$5$ m $\\approx 5 \\times 3{,}3 = 16{,}5$ kaki (nilai tepat sekitar $16{,}4$ kaki)."
  },
  {
    name: "Konversi Jam ke Menit",
    tag: ["Konversi"],
    description: "Untuk mengubah jam menjadi menit, kalikan jumlah jam dengan $60$. Jika ada menit tambahan, tambahkan setelah perkalian.",
    example: "$2{,}5$ jam $= 2{,}5 \\times 60 = 150$ menit. Untuk $3$ jam $15$ menit $= 3 \\times 60 + 15 = 195$ menit."
  },
  {
    name: "Konversi Menit ke Detik",
    tag: ["Konversi"],
    description: "Untuk mengubah menit menjadi detik, kalikan jumlah menit dengan $60$.",
    example: "$3$ menit $= 3 \\times 60 = 180$ detik. Untuk $5$ menit $30$ detik $= 5 \\times 60 + 30 = 330$ detik."
  },
  {
    name: "Konversi Persen ke Desimal",
    tag: ["Konversi"],
    description: "Untuk mengubah persen menjadi desimal, bagi angka persen dengan $100$. Ini sama dengan menggeser koma dua digit ke kiri.",
    example: "$45\\% = 45 \\div 100 = 0{,}45$. Untuk $7{,}5\\% = 7{,}5 \\div 100 = 0{,}075$."
  },
  {
    name: "Konversi Desimal ke Persen",
    tag: ["Konversi"],
    description: "Untuk mengubah desimal menjadi persen, kalikan desimal dengan $100\\%$. Ini sama dengan menggeser koma dua digit ke kanan dan menambahkan tanda persen.",
    example: "$0{,}72 = 0{,}72 \\times 100\\% = 72\\%$. Untuk $0{,}045 = 0{,}045 \\times 100\\% = 4{,}5\\%$."
  },
  {
    name: "Konversi Km/jam ke m/detik",
    tag: ["Konversi"],
    description: "Untuk mengubah kecepatan dari km/jam ke m/detik, bagi nilai dengan $3{,}6$.",
    example: "$36$ km/jam $= 36 \\div 3{,}6 = 10$ m/detik. Untuk $72$ km/jam $= 72 \\div 3{,}6 = 20$ m/detik."
  },
  {
    name: "Konversi Mil ke Kilometer (Estimasi)",
    tag: ["Konversi"],
    description: "Untuk perkiraan cepat, kalikan jarak dalam mil dengan $1{,}6$ untuk mendapatkan perkiraan dalam kilometer.",
    example: "$60$ mil $\\approx 60 \\times 1{,}6 = 96$ km (nilai tepat sekitar $96{,}6$ km)."
  },

  // ===== ESTIMASI (10) =====
  {
    name: "Estimasi Fermi untuk Perhitungan Kasar",
    tag: ["Estimasi"],
    description: "Bulatkan setiap angka ke orde besarnya (puluhan, ratusan, ribuan) lalu hitung kasar. Teknik ini berguna untuk mengecek apakah hasil kalkulator masuk akal.",
    example: "$4837 \\times 21 \\approx 5000 \\times 20 = 100000$. Nilai tepatnya $101577$, sehingga hasil harus berada di kisaran ratusan ribu."
  },
  {
    name: "Pembulatan ke Puluhan Terdekat",
    tag: ["Estimasi"],
    description: "Untuk membulatkan bilangan ke puluhan terdekat, lihat digit satuannya. Jika $5$ atau lebih, bulatkan ke atas. Jika kurang dari $5$, bulatkan ke bawah.",
    example: "$47$ dibulatkan menjadi $50$. Untuk $43$ dibulatkan menjadi $40$."
  },
  {
    name: "Pembulatan ke Ratusan Terdekat",
    tag: ["Estimasi"],
    description: "Untuk membulatkan bilangan ke ratusan terdekat, lihat digit puluhannya. Jika $5$ atau lebih, bulatkan ke atas. Jika kurang dari $5$, bulatkan ke bawah.",
    example: "$483$ dibulatkan menjadi $500$. Untuk $427$ dibulatkan menjadi $400$."
  },
  {
    name: "Estimasi dengan Angka Kompatibel",
    tag: ["Estimasi"],
    description: "Ganti angka-angka dalam perhitungan dengan bilangan yang lebih mudah dihitung tetapi nilainya berdekatan. Teknik ini mempercepat estimasi tanpa mengorbankan terlalu banyak akurasi.",
    example: "$198 \\times 5 \\approx 200 \\times 5 = 1000$. Nilai tepatnya $990$, sehingga estimasi cukup dekat."
  },
  {
    name: "Estimasi Hasil Pembagian",
    tag: ["Estimasi"],
    description: "Bulatkan pembagi dan bilangan yang dibagi ke angka yang mudah dihitung, lalu lakukan pembagian. Hasilnya adalah perkiraan kasar yang cukup untuk pengecekan.",
    example: "$812 \\div 4 \\approx 800 \\div 4 = 200$. Nilai tepatnya $203$, sehingga estimasi masuk akal."
  },
  {
    name: "Estimasi dengan Metode Front-End",
    tag: ["Estimasi"],
    description: "Jumlahkan digit-digit depan terlebih dahulu, lalu sesuaikan dengan digit-digit berikutnya. Metode ini memberikan perkiraan cepat untuk penjumlahan bilangan besar.",
    example: "$4837 + 2916 \\approx 4000 + 2000 + 1700 = 7700$. Nilai tepatnya $7753$, sehingga estimasi cukup dekat."
  },
  {
    name: "Estimasi Perkalian dengan Pembulatan",
    tag: ["Estimasi"],
    description: "Bulatkan kedua faktor ke bilangan yang mudah dikalikan, lalu kalikan. Semakin dekat pembulatan, semakin akurat estimasinya.",
    example: "$49 \\times 21 \\approx 50 \\times 20 = 1000$. Nilai tepatnya $1029$, sehingga estimasi cukup dekat."
  },
  {
    name: "Estimasi Akar Kuadrat",
    tag: ["Estimasi"],
    description: "Untuk memperkirakan akar kuadrat, cari bilangan bulat yang kuadratnya paling dekat dengan bilangan tersebut.",
    example: "$\\sqrt{50} \\approx 7$ karena $7^2 = 49$ mendekati $50$."
  },
  {
    name: "Menentukan Orde Besaran Hasil",
    tag: ["Estimasi"],
    description: "Bulatkan angka ke pangkat $10$ terdekat lalu hitung. Hasilnya memberikan orde besaran yang bisa digunakan untuk mengecek kewajaran hasil akhir.",
    example: "$9876 \\times 3 \\approx 10000 \\times 3 = 30000$. Nilai tepatnya $29628$, sehingga hasil berada di orde puluhan ribu."
  },
  {
    name: "Cek Kewajaran Hasil",
    tag: ["Estimasi"],
    description: "Sebelum menggunakan hasil perhitungan, bandingkan dengan estimasi kasar. Jika hasilnya jauh berbeda dari estimasi, kemungkinan ada kesalahan dalam perhitungan.",
    example: "$2{,}1 \\times 3{,}9 \\approx 2 \\times 4 = 8$. Jika hasil kalkulator menunjukkan $82$, maka ada kesalahan penempatan desimal."
  }
];
