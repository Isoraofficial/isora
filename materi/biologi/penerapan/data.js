var data = [
  {
    name: "Fotosintesis dalam Pertanian",
    tag: ["Fisiologi Tumbuhan", "Pertanian"],
    formula: "$$6CO_2 + 6H_2O \\xrightarrow{cahaya,\\ klorofil} C_6H_{12}O_6 + 6O_2$$",
    variables: [
      { symbol: "$CO_2$", meaning: "karbon dioksida dari udara (diserap stomata)" },
      { symbol: "$H_2O$", meaning: "air dari tanah (diserap akar)" },
      { symbol: "$C_6H_{12}O_6$", meaning: "glukosa, sumber energi dan bahan biomassa tanaman" },
      { symbol: "$O_2$", meaning: "oksigen yang dilepas ke atmosfer" }
    ],
    description: "Fotosintesis menjadi dasar produktivitas tanaman pangan. Petani mengoptimalkan cahaya, air, dan $CO_2$ untuk memaksimalkan hasil panen. Rumah kaca (greenhouse) meningkatkan konsentrasi $CO_2$ hingga $800$–$1.000$ ppm untuk meningkatkan laju fotosintesis dan hasil panen.",
    example: "Padi sawah dengan intensitas cahaya cukup dapat menghasilkan $5$–$8$ ton gabah per hektar per musim tanam, berkat fotosintesis optimal."
  },
  {
    name: "Respirasi Seluler dalam Metabolisme Tubuh",
    tag: ["Fisiologi Manusia", "Biokimia"],
    formula: "$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{ATP}$$",
    variables: [
      { symbol: "$C_6H_{12}O_6$", meaning: "glukosa sebagai sumber energi" },
      { symbol: "$O_2$", meaning: "oksigen yang dihirup melalui paru-paru" },
      { symbol: "$ATP$", meaning: "adenosin trifosfat, energi untuk aktivitas sel" }
    ],
    description: "Respirasi seluler menghasilkan ATP yang menggerakkan seluruh aktivitas tubuh — dari kontraksi otot hingga transmisi saraf. Kebutuhan ATP meningkat saat berolahraga, sehingga laju pernapasan dan detak jantung meningkat untuk memasok oksigen lebih banyak.",
    example: "Pelari maraton menghirup oksigen $3$–$4$ kali lebih banyak saat berlari dibandingkan saat istirahat untuk memenuhi kebutuhan ATP otot."
  },
  {
    name: "Fermentasi Alkohol (Roti dan Minuman)",
    tag: ["Mikrobiologi", "Bioteknologi Pangan"],
    formula: "$$C_6H_{12}O_6 \\xrightarrow{Saccharomyces\\ cerevisiae} 2C_2H_5OH + 2CO_2$$",
    variables: [
      { symbol: "$C_6H_{12}O_6$", meaning: "glukosa dari tepung atau gula" },
      { symbol: "$C_2H_5OH$", meaning: "etanol, memberi rasa dan aroma khas" },
      { symbol: "$CO_2$", meaning: "gas yang mengembangkan adonan roti" }
    ],
    description: "Ragi (*Saccharomyces cerevisiae*) memfermentasi gula menjadi etanol dan $CO_2$. Pada roti, $CO_2$ yang terperangkap gluten mengembangkan adonan; pada minuman seperti bir dan anggur, etanol yang dihasilkan memberi efek khas. Proses ini telah digunakan manusia selama lebih dari $5.000$ tahun.",
    example: "Satu gram ragi kering dapat mengembangkan adonan roti hingga dua kali volume awal dalam $1$–$2$ jam pada suhu $30\\ ^\\circ C$."
  },
  {
    name: "Fermentasi Asam Laktat (Yoghurt dan Keju)",
    tag: ["Mikrobiologi", "Bioteknologi Pangan"],
    formula: "$$C_6H_{12}O_6 \\xrightarrow{Lactobacillus} 2C_3H_6O_3$$",
    variables: [
      { symbol: "$C_6H_{12}O_6$", meaning: "laktosa dari susu" },
      { symbol: "$C_3H_6O_3$", meaning: "asam laktat yang mengentalkan susu" }
    ],
    description: "Bakteri asam laktat (*Lactobacillus bulgaricus* dan *Streptococcus thermophilus*) memfermentasi laktosa menjadi asam laktat. Asam ini menurunkan pH susu sehingga protein susu menggumpal, membentuk yoghurt dengan tekstur kental dan rasa asam. Bakteri ini juga bermanfaat sebagai probiotik.",
    example: "Susu segar $1$ liter difermentasi pada suhu $40\\ ^\\circ C$ selama $4$–$6$ jam menghasilkan sekitar $1$ liter yoghurt dengan pH turun dari $6{,}7$ menjadi $4{,}5$."
  },
  {
    name: "Hukum Hardy-Weinberg dalam Genetika Populasi",
    tag: ["Genetika Populasi", "Evolusi"],
    formula: "$$p^2 + 2pq + q^2 = 1, \\quad p + q = 1$$",
    variables: [
      { symbol: "$p$", meaning: "frekuensi alel dominan dalam populasi" },
      { symbol: "$q$", meaning: "frekuensi alel resesif dalam populasi" },
      { symbol: "$p^2$", meaning: "frekuensi genotipe homozigot dominan" },
      { symbol: "$2pq$", meaning: "frekuensi genotipe heterozigot" },
      { symbol: "$q^2$", meaning: "frekuensi genotipe homozigot resesif" }
    ],
    description: "Hukum Hardy-Weinberg menyatakan bahwa frekuensi alel dan genotipe dalam populasi besar akan tetap konstan dari generasi ke generasi, asalkan tidak ada mutasi, migrasi, seleksi, dan perkawinan acak. Prinsip ini menjadi dasar untuk menghitung frekuensi pembawa (carrier) penyakit genetik dalam populasi.",
    example: "Jika $1$ dari $10.000$ orang menderita fibrosis kistik ($q^2 = 0{,}0001$), maka $q = 0{,}01$ dan frekuensi pembawa heterozigot $2pq \\approx 0{,}0198$ atau sekitar $2\\%$ populasi."
  },
  {
    name: "Pertumbuhan Populasi Eksponensial",
    tag: ["Ekologi", "Populasi"],
    formula: "$$\\frac{dN}{dt} = rN \\quad \\Rightarrow \\quad N_t = N_0 e^{rt}$$",
    variables: [
      { symbol: "$N$", meaning: "jumlah individu dalam populasi" },
      { symbol: "$t$", meaning: "waktu (tahun atau generasi)" },
      { symbol: "$r$", meaning: "laju pertumbuhan intrinsik per kapita" },
      { symbol: "$N_0$", meaning: "populasi awal" }
    ],
    description: "Pertumbuhan eksponensial terjadi ketika sumber daya tidak terbatas. Populasi awal tumbuh lambat, kemudian meledak dengan cepat. Pola ini terjadi pada populasi yang baru memasuki habitat baru tanpa predator atau persaingan, misalnya populasi bakteri di medium kaya nutrisi.",
    example: "Bakteri *E. coli* dengan waktu generasi $20$ menit dapat berkembang dari $1$ sel menjadi lebih dari $1$ miliar sel dalam $10$ jam jika sumber daya tidak terbatas."
  },
  {
    name: "Pertumbuhan Populasi Logistik",
    tag: ["Ekologi", "Populasi"],
    formula: "$$\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)$$",
    variables: [
      { symbol: "$N$", meaning: "jumlah individu dalam populasi" },
      { symbol: "$r$", meaning: "laju pertumbuhan intrinsik" },
      { symbol: "$K$", meaning: "kapasitas daya dukung lingkungan (carrying capacity)" }
    ],
    description: "Pertumbuhan logistik memperhitungkan batas daya dukung lingkungan. Populasi tumbuh cepat saat masih jauh di bawah kapasitas, lalu melambat saat mendekati $K$ dan akhirnya stabil pada kapasitas tersebut. Kurvanya membentuk huruf S (sigmoid).",
    example: "Populasi kambing di pulau kecil tumbuh cepat lalu stabil pada kapasitas sekitar $200$ ekor, sesuai ketersediaan rumput dan air."
  },
  {
    name: "PCR (Polymerase Chain Reaction)",
    tag: ["Bioteknologi", "Diagnostik"],
    formula: "$$N = N_0 \\cdot 2^n$$",
    variables: [
      { symbol: "$N$", meaning: "jumlah salinan DNA setelah amplifikasi" },
      { symbol: "$N_0$", meaning: "jumlah salinan DNA awal" },
      { symbol: "$n$", meaning: "jumlah siklus PCR" }
    ],
    description: "PCR menggandakan DNA secara eksponensial melalui siklus denaturasi, annealing primer, dan ekstensi oleh enzim Taq polymerase. Tes PCR digunakan luas untuk diagnosis COVID-19, deteksi HIV, forensik, dan riset genetika.",
    example: "Dengan $1$ salinan DNA awal dan $30$ siklus PCR: $N = 1 \\times 2^{30} \\approx 1{,}07$ miliar salinan — cukup untuk dideteksi meskipun sampel awal sangat sedikit."
  },
  {
    name: "Hukum Mendel I (Segregasi Bebas)",
    tag: ["Genetika", "Pewarisan Sifat"],
    formula: "$$F_2 = 3:1 \\ \\text{(monohibrid)}$$",
    variables: [
      { symbol: "$F_2$", meaning: "keturunan generasi kedua hasil persilangan monohibrid" },
      { symbol: "$3:1$", meaning: "rasio fenotipe dominan : resesif" }
    ],
    description: "Hukum Mendel I menyatakan bahwa setiap individu memiliki dua alel untuk setiap sifat, yang akan memisah (segregasi) saat pembentukan gamet. Persilangan monohibrid ($Aa \\times Aa$) menghasilkan keturunan F2 dengan rasio fenotipe $3:1$ (dominan : resesif).",
    example: "Persilangan kacang ercis berbunga merah heterozigot ($Mm$) dengan sesamanya menghasilkan $75\\%$ bunga merah dan $25\\%$ bunga putih pada F2."
  },
  {
    name: "Hukum Mendel II (Berpasangan Bebas)",
    tag: ["Genetika", "Pewarisan Sifat"],
    formula: "$$F_2 = 9:3:3:1 \\ \\text{(dihibrid)}$$",
    variables: [
      { symbol: "$F_2$", meaning: "keturunan generasi kedua hasil persilangan dihibrid" },
      { symbol: "$9:3:3:1$", meaning: "rasio fenotipe kombinasi dua sifat" }
    ],
    description: "Hukum Mendel II menyatakan bahwa alel untuk sifat yang berbeda berpasangan secara bebas satu sama lain saat pembentukan gamet. Persilangan dihibrid ($AaBb \\times AaBb$) menghasilkan keturunan F2 dengan rasio $9:3:3:1$.",
    example: "Persilangan kacang ercis biji bulat-kuning ($BbKk$) dengan sesamanya menghasilkan $9$ bulat-kuning : $3$ bulat-hijau : $3$ keriput-kuning : $1$ keriput-hijau."
  },
  {
    name: "Pembuatan Tempe (Fermentasi Kedelai)",
    tag: ["Mikrobiologi", "Bioteknologi Pangan"],
    description: "Tempe dibuat dengan memfermentasi kedelai menggunakan jamur *Rhizopus oligosporus*. Miselium jamur mengikat biji kedelai menjadi padatan putih, sambil menghasilkan enzim yang memecah protein, lemak, dan karbohidrat kedelai menjadi senyawa yang lebih mudah dicerna. Fermentasi ini meningkatkan nilai gizi dan menghilangkan senyawa anti-gizi.",
    example: "Fermentasi kedelai pada suhu $30$–$37\\ ^\\circ C$ selama $36$–$48$ jam menghasilkan tempe dengan kadar protein tercerna meningkat hingga $30\\%$."
  },
  {
    name: "Pembuatan Kecap (Fermentasi Kedelai)",
    tag: ["Mikrobiologi", "Bioteknologi Pangan"],
    description: "Kecap tradisional dibuat melalui dua tahap fermentasi: fermentasi kapang (*Aspergillus oryzae* dan *Aspergillus wentii*) yang memecah protein dan pati kedelai, lalu fermentasi garam oleh bakteri asam laktat dan khamir yang menghasilkan asam amino, asam organik, dan senyawa aroma. Proses ini memerlukan waktu berbulan-bulan.",
    example: "Fermentasi kecap tradisional memerlukan waktu $3$–$6$ bulan untuk menghasilkan rasa gurih (umami) dan warna cokelat khas."
  },
  {
    name: "Pembuatan Oncom (Fermentasi Bungkil Kacang)",
    tag: ["Mikrobiologi", "Bioteknologi Pangan"],
    description: "Oncom dibuat dengan memfermentasi bungkil kacang tanah atau ampas tahu menggunakan jamur *Neurospora sitophila* (oncom merah) atau *Neurospora crassa* (oncom hitam). Jamur ini membentuk miselium berwarna oranye kemerahan dan menghasilkan enzim yang memecah protein serta lemak, menciptakan cita rasa khas oncom.",
    example: "Fermentasi oncom berlangsung $2$–$3$ hari pada suhu $25$–$30\\ ^\\circ C$ hingga permukaannya tertutup miselium oranye."
  },
  {
    name: "Kultur Jaringan Tumbuhan",
    tag: ["Bioteknologi", "Pertanian"],
    description: "Kultur jaringan memanfaatkan sifat totipotensi sel tumbuhan — kemampuan satu sel untuk tumbuh menjadi individu utuh. Potongan kecil jaringan (eksplan) ditanam pada media steril yang mengandung nutrisi dan hormon auksin serta sitokinin, kemudian berkembang menjadi kalus dan akhirnya planlet (tanaman kecil).",
    example: "Satu potong kecil daun anggrek dapat menghasilkan ribuan planlet identik dalam beberapa bulan, jauh lebih cepat daripada perbanyakan konvensional."
  },
  {
    name: "Hidroponik (Budidaya Tanpa Tanah)",
    tag: ["Pertanian", "Fisiologi Tumbuhan"],
    description: "Hidroponik menumbuhkan tanaman dalam larutan nutrisi yang mengandung semua unsur hara esensial (N, P, K, Ca, Mg, S, Fe, dan mikroelemen), tanpa media tanah. Akar tanaman mendapat oksigen melalui aerasi, dan nutrisi diserap langsung dari larutan. Sistem ini efisien dalam penggunaan air dan lahan.",
    example: "Selada hidroponik dapat dipanen dalam $30$–$45$ hari dengan penggunaan air hingga $90\\%$ lebih sedikit dibandingkan pertanian konvensional."
  },
  {
    name: "Pengomposan (Dekomposisi Aerobik)",
    tag: ["Ekologi", "Pengelolaan Limbah"],
    description: "Kompos dihasilkan dari dekomposisi bahan organik (sisa tanaman, sampah dapur) oleh mikroorganisme aerobik seperti bakteri dan jamur. Proses ini memerlukan oksigen, kelembapan $50$–$60\\%$, dan rasio C:N sekitar $30:1$. Hasil akhirnya adalah pupuk organik kaya humus yang menyuburkan tanah.",
    example: "Satu ton sampah organik rumah tangga dapat menghasilkan sekitar $300$ kg kompos matang dalam $6$–$8$ minggu."
  },
  {
    name: "Pupuk Hijau (Legum Penambat Nitrogen)",
    tag: ["Pertanian", "Siklus Nitrogen"],
    description: "Pupuk hijau ditanam dari tanaman legum seperti *Mucuna* atau *Crotalaria* yang bersimbiosis dengan bakteri *Rhizobium* pada bintil akar. Bakteri ini mengubah nitrogen atmosfer ($N_2$) menjadi amonia ($NH_3$) yang dapat digunakan tanaman. Setelah masa tanam, tanaman dibenamkan ke tanah sebagai sumber nitrogen organik.",
    example: "Penanaman *Mucuna* selama $2$–$3$ bulan dapat menyumbang $100$–$200$ kg nitrogen per hektar ke tanah, mengurangi kebutuhan pupuk urea."
  },
  {
    name: "Pengendalian Hayati (Biokontrol)",
    tag: ["Ekologi", "Pertanian"],
    description: "Pengendalian hayati menggunakan musuh alami untuk mengendalikan hama dan penyakit tanaman, sebagai alternatif pestisida kimia. Contoh: penggunaan predator alami seperti laba-laba, kumbang, dan burung hantu, serta mikroorganisme seperti *Bacillus thuringiensis* (Bt) dan jamur *Trichoderma*.",
    example: "Petani sawah melepaskan bebek ke sawah untuk memakan keong mas dan serangga hama, mengurangi penggunaan pestisida hingga $70\\%$."
  },
  {
    name: "Vaksin (Imunisasi Aktif)",
    tag: ["Imunologi", "Kedokteran"],
    description: "Vaksin mengandung antigen yang dilemahkan atau dimatikan (atau komponennya seperti protein atau mRNA) yang merangsang sistem imun untuk menghasilkan antibodi dan sel memori. Jika patogen asli menginfeksi di kemudian hari, tubuh dapat merespons dengan cepat dan mencegah penyakit.",
    example: "Vaksin campak yang diberikan pada usia $9$ bulan memberikan perlindungan lebih dari $95\\%$ seumur hidup dengan satu atau dua dosis."
  },
  {
    name: "Antibiotik (Pengobatan Infeksi Bakteri)",
    tag: ["Mikrobiologi", "Kedokteran"],
    description: "Antibiotik menghambat pertumbuhan atau membunuh bakteri melalui berbagai mekanisme: menghambat sintesis dinding sel (penisilin), menghambat sintesis protein (tetrasiklin), atau menghambat replikasi DNA (siprofloksasin). Antibiotik tidak efektif terhadap virus dan penggunaannya berlebihan dapat memicu resistensi.",
    example: "Penisilin yang ditemukan Alexander Fleming (1928) menyelamatkan jutaan nyawa dari infeksi bakteri seperti pneumonia dan sepsis."
  },
  {
    name: "Transplantasi Organ",
    tag: ["Kedokteran", "Imunologi"],
    description: "Transplantasi organ memindahkan organ sehat dari donor ke pasien dengan organ yang gagal. Keberhasilan transplantasi memerlukan kecocokan antigen HLA antara donor dan resipien, serta obat imunosupresan seumur hidup untuk mencegah penolakan organ.",
    example: "Transplantasi ginjal dari donor hidup dapat bertahan lebih dari $15$ tahun dengan imunosupresan yang tepat, meningkatkan kualitas hidup pasien gagal ginjal."
  },
  {
    name: "Transfusi Darah",
    tag: ["Kedokteran", "Hematologi"],
    description: "Transfusi darah memindahkan darah atau komponennya (sel darah merah, trombosit, plasma) dari donor ke penerima. Kecocokan golongan darah ABO dan Rh wajib dipenuhi untuk mencegah reaksi transfusi. Golongan O negatif dapat diberikan ke semua golongan (donor universal), sedangkan AB positif dapat menerima semua golongan (resipien universal).",
    example: "Pasien dengan golongan darah A positif hanya boleh menerima darah A positif atau A negatif, O positif, atau O negatif."
  },
  {
    name: "Tes Golongan Darah (ABO dan Rh)",
    tag: ["Hematologi", "Diagnostik"],
    description: "Tes golongan darah dilakukan dengan meneteskan reagen antibodi anti-A, anti-B, dan anti-D pada sampel darah. Aglutinasi (penggumpalan) menunjukkan adanya antigen tertentu. Tes ini wajib sebelum transfusi dan sangat penting saat kehamilan untuk mencegah inkompatibilitas Rh.",
    example: "Orang dengan golongan darah B positif memiliki antigen B pada sel darah merah dan antigen Rh (D); darahnya menggumpal jika diberi antibodi anti-B."
  },
  {
    name: "Tes Kehamilan (Deteksi hCG)",
    tag: ["Diagnostik", "Endokrinologi"],
    description: "Tes kehamilan mendeteksi hormon human chorionic gonadotropin (hCG) yang diproduksi plasenta setelah implantasi embrio. Tes urin menggunakan antibodi anti-hCG yang berikatan dengan hCG dan menghasilkan garis berwarna. Kadar hCG meningkat cepat pada awal kehamilan.",
    example: "Tes kehamilan modern dapat mendeteksi hCG pada konsentrasi $20$–$25$ mIU/mL urin, akurat sekitar $99\\%$ setelah satu minggu terlambat haid."
  },
  {
    name: "USG (Ultrasonografi)",
    tag: ["Diagnostik", "Kedokteran"],
    description: "USG menggunakan gelombang ultrasonik berfrekuensi tinggi ($2$–$18$ MHz) yang dipancarkan ke dalam tubuh dan dipantulkan oleh jaringan dengan kepadatan berbeda. Pantulan ini diolah menjadi gambar organ dalam secara real-time, aman karena tidak menggunakan radiasi pengion.",
    example: "Dokter kandungan menggunakan USG untuk memantau pertumbuhan janin, memeriksa detak jantung, dan memperkirakan usia kehamilan."
  },
  {
    name: "Biopsi (Diagnosis Jaringan)",
    tag: ["Diagnostik", "Patologi"],
    description: "Biopsi mengambil sampel jaringan kecil dari tubuh untuk diperiksa di bawah mikroskop. Pemeriksaan ini menjadi standar diagnosis kanker dan penyakit jaringan lainnya. Hasil biopsi menunjukkan jenis sel, derajat keganasan, dan karakteristik yang menentukan terapi.",
    example: "Biopsi payudara dengan jarum halus (fine needle aspiration) dapat membedakan tumor jinak dan ganas dalam $1$–$3$ hari."
  },
  {
    name: "Insulin Rekombinan (Bioteknologi Medis)",
    tag: ["Bioteknologi", "Kedokteran"],
    description: "Insulin manusia diproduksi melalui rekayasa genetika dengan menyisipkan gen insulin manusia ke dalam bakteri *E. coli* atau khamir. Bakteri ini kemudian memproduksi insulin dalam jumlah besar, yang dipanen dan dimurnikan untuk pengobatan diabetes. Sebelumnya, insulin diekstraksi dari pankreas hewan dengan kualitas tidak konsisten.",
    example: "Satu liter kultur bakteri rekombinan dapat menghasilkan insulin setara dengan ekstraksi dari sekitar $1.000$ pankreas babi."
  },
  {
    name: "Vaksin mRNA",
    tag: ["Bioteknologi", "Imunologi"],
    description: "Vaksin mRNA mengandung instruksi genetik (mRNA) untuk memproduksi protein antigen tertentu, misalnya protein spike virus. Setelah disuntikkan, sel tubuh memproduksi antigen tersebut, yang memicu respons imun dan pembentukan memori imun. Teknologi ini memungkinkan pembuatan vaksin dalam hitungan minggu, bukan tahun.",
    example: "Vaksin mRNA COVID-19 (Pfizer-BioNTech dan Moderna) dikembangkan dalam waktu kurang dari setahun dan memiliki efikasi lebih dari $90\\%$ dalam mencegah infeksi berat."
  },
  {
    name: "Antibodi Monoklonal",
    tag: ["Bioteknologi", "Imunologi"],
    description: "Antibodi monoklonal adalah antibodi identik yang diproduksi dari satu klon sel B (hibridoma). Antibodi ini mengikat satu target spesifik dan digunakan untuk pengobatan kanker, penyakit autoimun, dan infeksi. Contoh: trastuzumab untuk kanker payudara HER2-positif, dan rituximab untuk limfoma.",
    example: "Trastuzumab (Herceptin) mengikat reseptor HER2 pada sel kanker payudara dan menghambat pertumbuhannya, meningkatkan harapan hidup pasien."
  },
  {
    name: "Terapi Gen",
    tag: ["Bioteknologi", "Kedokteran"],
    description: "Terapi gen memperbaiki atau mengganti gen yang rusak dengan versi fungsionalnya. Vektor (sering kali virus yang dimodifikasi) digunakan untuk mengantar gen sehat ke sel target. Terapi ini telah berhasil mengobati penyakit genetik seperti Severe Combined Immunodeficiency (SCID) dan beberapa bentuk kebutaan herediter.",
    example: "Terapi gen Luxturna untuk distrofi retina herediter dapat memulihkan penglihatan sebagian dengan menyisipkan gen RPE65 yang berfungsi."
  },
  {
    name: "CRISPR-Cas9 (Penyuntingan Gen)",
    tag: ["Bioteknologi", "Genetika"],
    description: "CRISPR-Cas9 adalah teknik penyuntingan genom yang memungkinkan pemotongan DNA pada lokasi spesifik menggunakan RNA pemandu dan enzim Cas9. Setelah dipotong, DNA dapat diperbaiki dengan gen baru atau dimatikan fungsinya. Teknik ini revolusioner karena murah, cepat, dan presisi tinggi.",
    example: "CRISPR digunakan untuk mengobati penyakit sel sabit dengan mengoreksi mutasi pada gen hemoglobin, telah menunjukkan keberhasilan pada uji klinis."
  },
  {
    name: "Sel Punca (Stem Cell)",
    tag: ["Bioteknologi", "Kedokteran"],
    description: "Sel punca adalah sel yang belum berdiferensiasi dan memiliki kemampuan untuk memperbaharui diri serta berdiferensiasi menjadi berbagai jenis sel. Sel punca embrionik bersifat pluripoten (dapat menjadi semua jenis sel), sedangkan sel punca dewasa lebih terbatas. Digunakan dalam transplantasi sumsum tulang dan penelitian regenerasi jaringan.",
    example: "Transplantasi sel punca hematopoietik dari sumsum tulang telah menyembuhkan ribuan pasien leukemia dan talasemia."
  },
  {
    name: "Kloning Hewan (Transfer Inti)",
    tag: ["Bioteknologi", "Reproduksi"],
    description: "Kloning hewan dilakukan dengan mentransfer inti sel somatik (misalnya sel kelenjar susu) ke sel telur yang telah dihilangkan intinya. Sel telur yang telah direkayasa kemudian diinduksi untuk membelah dan berkembang menjadi embrio, lalu ditanamkan pada induk pengganti. Teknik ini menghasilkan keturunan identik secara genetik dengan donor inti.",
    example: "Domba Dolly (1996) adalah mamalia pertama yang dikloning dari sel somatik dewasa oleh Ian Wilmut dan timnya di Roslin Institute, Skotlandia."
  },
  {
    name: "DNA Fingerprinting (Sidik Jari DNA)",
    tag: ["Bioteknologi", "Forensik"],
    description: "Sidik jari DNA memanfaatkan variasi unik pada urutan DNA non-koding setiap individu (kecuali kembar identik) untuk identifikasi. Teknik ini digunakan dalam forensik untuk mengidentifikasi pelaku kejahatan, korban bencana, dan penentuan hubungan kekerabatan.",
    example: "Sidik jari DNA pertama digunakan pada 1984 oleh Alec Jeffreys untuk memecahkan kasus imigrasi dan pembunuhan di Inggris."
  },
  {
    name: "Tes Paternitas (Uji Kekerabatan DNA)",
    tag: ["Bioteknologi", "Forensik"],
    description: "Tes paternitas membandingkan profil DNA anak dengan dugaan ayah. Setiap anak mewarisi separuh DNA dari ayah dan separuh dari ibu, sehingga alel-alel tertentu harus sesuai. Tes ini memiliki akurasi lebih dari $99{,}99\\%$ dalam menentukan hubungan biologis.",
    example: "Tes paternitas prenatal non-invasif dapat dilakukan sejak kehamilan $7$ minggu dengan mengambil sampel darah ibu, tanpa risiko keguguran."
  },
  {
    name: "Bioremediasi (Pembersihan Pencemaran)",
    tag: ["Ekologi", "Lingkungan"],
    description: "Bioremediasi menggunakan mikroorganisme (bakteri, jamur) untuk menguraikan polutan seperti minyak bumi, logam berat, dan pestisida menjadi senyawa yang tidak berbahaya. Teknik ini lebih murah dan ramah lingkungan dibandingkan metode kimia atau fisik.",
    example: "Tumpahan minyak di laut dapat dibersihkan dengan bakteri pengurai hidrokarbon seperti *Alcanivorax borkumensis*, yang mempercepat degradasi minyak hingga $70\\%$."
  },
  {
    name: "Fitoremediasi (Tanaman Pembersih Tanah)",
    tag: ["Ekologi", "Lingkungan"],
    description: "Fitoremediasi menggunakan tanaman untuk menyerap, mengakumulasi, atau menguraikan polutan dari tanah dan air. Tumbuhan hiperakumulator seperti *Brassica juncea* dapat menyerap logam berat seperti timbal dan kadmium dalam jaringan akar dan pucuknya.",
    example: "Bunga matahari (*Helianthus annuus*) dapat menyerap logam berat dari tanah tercemar, lalu dipanen dan diolah untuk memulihkan lahan bekas industri."
  },
  {
    name: "Pengolahan Limbah Cair (Aktif Sludge)",
    tag: ["Mikrobiologi", "Lingkungan"],
    description: "Pengolahan limbah cair dengan sistem lumpur aktif menggunakan mikroorganisme aerobik untuk menguraikan bahan organik dalam air limbah. Mikroba ini membentuk flok (lumpur aktif) yang mengendapkan bahan pencemar, menghasilkan air yang lebih bersih sebelum dilepas ke lingkungan.",
    example: "Instalasi pengolahan air limbah (IPAL) kota besar mampu mengolah jutaan liter air limbah per hari dengan sistem lumpur aktif, menurunkan BOD hingga $90\\%$."
  },
  {
    name: "Bioetanol (Bahan Bakar Nabati)",
    tag: ["Bioteknologi", "Energi"],
    description: "Bioetanol diproduksi dari fermentasi gula atau pati tanaman (tebu, jagung, singkong) oleh ragi *Saccharomyces cerevisiae*. Setelah fermentasi, etanol dimurnikan melalui distilasi. Bioetanol digunakan sebagai campuran bahan bakar bensin (gasohol) untuk mengurangi emisi karbon.",
    example: "Brasil memproduksi bioetanol dari tebu dalam skala besar; sebagian besar kendaraannya menggunakan bahan bakar E100 (100% etanol) atau campuran E25."
  },
  {
    name: "Biogas (Metana dari Limbah Organik)",
    tag: ["Mikrobiologi", "Energi"],
    description: "Biogas dihasilkan dari dekomposisi anaerobik bahan organik (kotoran ternak, sampah dapur, limbah pertanian) oleh bakteri metanogen. Komposisi utamanya adalah metana ($CH_4$, $50$–$70\\%$) dan karbon dioksida ($CO_2$). Biogas dapat digunakan untuk memasak, penerangan, dan pembangkit listrik.",
    example: "Satu ekor sapi menghasilkan kotoran yang cukup untuk menghasilkan sekitar $1\\ \\text{m}^3$ biogas per hari, cukup untuk kebutuhan memasak keluarga kecil."
  },
  {
    name: "Biodiesel (Bahan Bakar dari Minyak Nabati)",
    tag: ["Bioteknologi", "Energi"],
    description: "Biodiesel diproduksi melalui transesterifikasi minyak nabati (kelapa sawit, kedelai, jarak) atau lemak hewan dengan metanol, menghasilkan metil ester (biodiesel) dan gliserol sebagai produk sampingan. Biodiesel dapat digunakan langsung atau dicampur dengan solar (B20, B30).",
    example: "Indonesia menerapkan mandat biodiesel B35 (campuran 35% biodiesel) sejak 2023 untuk mengurangi impor solar dan emisi karbon."
  },
  {
    name: "Pasteurisasi (Pengawetan Susu)",
    tag: ["Mikrobiologi", "Teknologi Pangan"],
    description: "Pasteurisasi memanaskan susu pada suhu $63\\ ^\\circ C$ selama $30$ menit (LTLT) atau $72\\ ^\\circ C$ selama $15$ detik (HTST) untuk membunuh bakteri patogen seperti *Salmonella* dan *E. coli* tanpa merusak nilai gizi secara signifikan. Metode ini ditemukan Louis Pasteur pada 1864.",
    example: "Susu pasteurisasi dapat disimpan di lemari es selama $5$–$7$ hari, jauh lebih lama daripada susu segar yang hanya bertahan beberapa jam."
  },
  {
    name: "Sterilisasi Autoklaf (Panas dan Tekanan)",
    tag: ["Mikrobiologi", "Laboratorium"],
    description: "Autoklaf mensterilkan alat dan media dengan uap air bertekanan tinggi pada suhu $121\\ ^\\circ C$ dan tekanan $15$ psi selama $15$ menit. Kombinasi panas dan tekanan ini efektif membunuh semua mikroorganisme termasuk spora bakteri yang sangat resisten.",
    example: "Semua alat bedah dan media kultur mikrobiologi disterilkan di autoklaf sebelum digunakan untuk mencegah kontaminasi."
  },
  {
    name: "Pengawetan Makanan (Osmosis dan Asam)",
    tag: ["Mikrobiologi", "Teknologi Pangan"],
    description: "Pengawetan makanan memanfaatkan prinsip biologi dan kimia: konsentrasi garam atau gula tinggi (osmosis) mendehidrasi sel mikroba, pH rendah (cuka, fermentasi) menghambat pertumbuhan bakteri, dan suhu rendah memperlambat metabolisme mikroba. Teknik ini telah digunakan manusia selama ribuan tahun.",
    example: "Ikan asin dapat bertahan berbulan-bulan karena kadar garam $20$–$30\\%$ mendehidrasi bakteri pembusuk, sementara acar bertahan karena pH di bawah $4{,}6$."
  },
  {
    name: "Biomonitoring Kualitas Air",
    tag: ["Ekologi", "Lingkungan"],
    description: "Biomonitoring menggunakan organisme hidup sebagai indikator kualitas lingkungan. Kehadiran atau ketiadaan spesies tertentu menunjukkan tingkat pencemaran air. Contoh: larva serangga seperti *Ephemeroptera* (lalat capung) hanya hidup di air bersih, sedangkan cacing *Tubifex* menunjukkan air tercemar berat.",
    example: "Sungai yang dihuni banyak larva lalat capung dan udang air tawar menunjukkan kualitas air yang baik, sedangkan sungai yang hanya dihuni *Tubifex* dan bakteri menunjukkan pencemaran organik berat."
  },
  {
    name: "Biosensor (Deteksi Glukosa Darah)",
    tag: ["Bioteknologi", "Diagnostik"],
    description: "Biosensor menggabungkan komponen biologis (enzim, antibodi, DNA) dengan transduser untuk mendeteksi zat tertentu. Alat cek gula darah menggunakan enzim glukosa oksidase yang bereaksi dengan glukosa menghasilkan sinyal listrik yang sebanding dengan kadar gula darah.",
    example: "Alat cek gula darah portabel menggunakan biosensor enzimatik untuk mengukur kadar glukosa dari setetes darah dalam $5$ detik, akurat hingga $\\pm 15\\%$."
  },
  {
    name: "Bank Darah (Penyimpanan dan Distribusi)",
    tag: ["Kedokteran", "Hematologi"],
    description: "Bank darah mengumpulkan, menguji, menyimpan, dan mendistribusikan darah dari donor. Darah disimpan dalam larutan pengawet pada suhu $2$–$6\\ ^\\circ C$ selama $35$–$42$ hari. Komponen darah (sel merah, trombosit, plasma) dipisahkan agar dapat digunakan untuk kebutuhan spesifik pasien.",
    example: "Satu kantong darah utuh ($450$ mL) dapat disimpan hingga $42$ hari dan dapat disumbangkan ke beberapa pasien berbeda setelah dipisahkan komponennya."
  }
];
