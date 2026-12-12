var data = [
  {
    name: "Teori Sel (Cell Theory)",
    tag: ["Biologi Sel", "Sejarah Biologi"],
    proposer: "Matthias Schleiden, Theodor Schwann, & Rudolf Virchow (1838–1855)",
    summary: "Teori yang menyatakan bahwa semua makhluk hidup tersusun atas sel, dan sel merupakan unit kehidupan terkecil yang mampu hidup mandiri.",
    points: [
      "Semua organisme tersusun dari satu atau lebih sel.",
      "Sel adalah unit struktural dan fungsional dasar kehidupan.",
      "Sel baru berasal dari sel yang sudah ada sebelumnya melalui pembelahan sel (Omnis cellula e cellula)."
    ],
    description: "Teori ini adalah fondasi mutlak biologi modern. Sebelum teori ini, ilmuwan percaya pada teori abiogenesis (makhluk hidup muncul dari benda mati). Teori sel mengubah cara ilmuwan mempelajari penyakit, pertumbuhan, dan pewarisan sifat.",
    example: "Saat kita terluka, tubuh menyembuhkan luka karena sel-sel kulit di sekitar luka membelah diri untuk menutupi bagian yang rusak."
  },
  {
    name: "Hukum I Mendel (Hukum Segregasi)",
    tag: ["Genetika", "Pewarisan"],
    proposer: "Gregor Johann Mendel (1866)",
    summary: "Hukum yang menyatakan bahwa dua alel untuk suatu sifat memisah (bersegregasi) secara bebas satu sama lain selama pembentukan gamet (sel kelamin).",
    points: [
      "Setiap individu memiliki dua alel untuk setiap sifat (satu dari ayah, satu dari ibu).",
      "Saat pembentukan gamet (meiosis), kedua alel tersebut memisah.",
      "Setiap gamet hanya membawa satu alel untuk setiap sifat."
    ],
    description: "Hukum ini menjelaskan mengapa keturunan bisa memiliki sifat yang berbeda dari orang tuanya. Mendel menemukannya melalui eksperimen persilangan kacang ercis.",
    example: "Induk dengan genotipe Bb (bunga ungu) akan menghasilkan gamet B dan b secara terpisah. Jika bertemu dengan gamet b, keturunannya bisa menjadi bb (bunga putih)."
  },
  {
    name: "Hukum II Mendel (Hukum Asortasi Independen)",
    tag: ["Genetika", "Pewarisan"],
    proposer: "Gregor Johann Mendel (1866)",
    summary: "Hukum yang menyatakan bahwa alel dari gen yang berbeda akan berpasangan secara independen satu sama lain selama pembentukan gamet.",
    points: [
      "Gen untuk sifat yang berbeda terletak pada kromosom yang berbeda atau berjauhan pada kromosom yang sama.",
      "Pewarisan satu sifat tidak memengaruhi pewarisan sifat lainnya.",
      "Persilangan dihibrid menghasilkan rasio fenotipe 9:3:3:1 pada F2."
    ],
    description: "Hukum ini menjelaskan mengapa kombinasi sifat baru dapat muncul pada keturunan. Berlaku untuk gen yang tidak tertaut (tidak berada pada kromosom yang sama).",
    example: "Persilangan kacang ercis biji bulat-kuning (BbKk) dengan sesamanya menghasilkan 9 bulat-kuning : 3 bulat-hijau : 3 keriput-kuning : 1 keriput-hijau."
  },
  {
    name: "Teori Evolusi melalui Seleksi Alam",
    tag: ["Evolusi", "Biologi"],
    proposer: "Charles Darwin & Alfred Russel Wallace (1858–1859)",
    summary: "Teori yang menyatakan bahwa keanekaragaman makhluk hidup muncul melalui seleksi alam — individu dengan sifat yang lebih adaptif memiliki peluang lebih besar bertahan hidup dan mewariskan sifatnya.",
    points: [
      "Individu dalam populasi bervariasi secara genetik.",
      "Sumber daya lingkungan terbatas sehingga terjadi kompetisi.",
      "Individu dengan sifat menguntungkan lebih mungkin bertahan dan bereproduksi.",
      "Sifat menguntungkan diwariskan ke generasi berikutnya."
    ],
    description: "Teori ini menjadi kerangka pemersatu seluruh biologi. Didukung oleh bukti fosil, homologi organ, embriologi, dan perbandingan DNA.",
    example: "Ngengat Biston betularia berwarna gelap lebih bertahan hidup di area industri berpolusi karena lebih tersamarkan dari predator."
  },
  {
    name: "Teori Kuman Penyakit (Germ Theory)",
    tag: ["Mikrobiologi", "Patologi"],
    proposer: "Louis Pasteur & Robert Koch (1861–1876)",
    summary: "Teori yang menyatakan bahwa penyakit menular disebabkan oleh mikroorganisme spesifik (patogen), bukan oleh 'udara buruk' (miasma).",
    points: [
      "Mikroorganisme dapat menyebabkan penyakit.",
      "Patogen tertentu menyebabkan penyakit tertentu.",
      "Mikroorganisme dapat ditularkan antar individu.",
      "Pencegahan dapat dilakukan dengan sanitasi dan sterilisasi."
    ],
    description: "Teori ini merevolusi kedokteran dan melahirkan bidang mikrobiologi medis. Menjadi dasar bagi penemuan vaksin, antibiotik, dan praktik kebersihan modern.",
    example: "Robert Koch membuktikan bahwa *Mycobacterium tuberculosis* adalah penyebab tuberkulosis, bukan faktor genetik atau udara buruk."
  },
  {
    name: "Postulat Koch",
    tag: ["Mikrobiologi", "Patologi"],
    proposer: "Robert Koch (1884)",
    summary: "Empat kriteria untuk membuktikan hubungan sebab-akibat antara mikroorganisme tertentu dan penyakit tertentu.",
    points: [
      "Mikroorganisme harus ditemukan pada semua kasus penyakit.",
      "Mikroorganisme harus diisolasi dari pasien dan ditumbuhkan dalam kultur murni.",
      "Kultur murni harus menyebabkan penyakit yang sama ketika diinokulasikan ke inang sehat.",
      "Mikroorganisme harus diisolasi kembali dari inang yang terinfeksi."
    ],
    description: "Postulat Koch menjadi standar emas dalam membuktikan agen penyebab penyakit. Meskipun memiliki keterbatasan (misalnya untuk patogen yang tidak dapat dikultur), prinsipnya masih digunakan hingga saat ini.",
    example: "Koch menggunakan postulat ini untuk membuktikan *Bacillus anthracis* sebagai penyebab antraks."
  },
  {
    name: "Teori Pewarisan Kromosom",
    tag: ["Genetika", "Sitologi"],
    proposer: "Walter Sutton & Theodor Boveri (1902–1903)",
    summary: "Teori yang menyatakan bahwa gen terletak pada kromosom, dan perilaku kromosom selama meiosis sesuai dengan pola pewarisan Mendel.",
    points: [
      "Gen berada pada lokus tertentu di kromosom.",
      "Kromosom homolog berpasangan dan memisah selama meiosis.",
      "Pemisahan kromosom homolog menjelaskan Hukum I Mendel.",
      "Asortasi independen kromosom non-homolog menjelaskan Hukum II Mendel."
    ],
    description: "Teori ini menyatukan genetika Mendel dengan sitologi, menjadi dasar bagi genetika modern dan pemetaan gen.",
    example: "Gen untuk warna mata pada lalat buah terletak pada kromosom X, yang menjelaskan mengapa sifat tersebut lebih sering muncul pada jantan."
  },
  {
    name: "Prinsip Hardy-Weinberg",
    tag: ["Genetika Populasi", "Evolusi"],
    proposer: "Godfrey Harold Hardy & Wilhelm Weinberg (1908)",
    summary: "Prinsip yang menyatakan bahwa frekuensi alel dan genotipe dalam populasi besar akan tetap konstan dari generasi ke generasi, asalkan tidak ada mutasi, migrasi, seleksi, dan perkawinan acak.",
    points: [
      "Frekuensi alel dalam populasi tetap konstan.",
      "Frekuensi genotipe mengikuti persamaan p² + 2pq + q² = 1.",
      "Penyimpangan dari keseimbangan menunjukkan adanya evolusi."
    ],
    description: "Prinsip ini menjadi dasar untuk memahami bagaimana evolusi bekerja dan bagaimana mengukur perubahan frekuensi gen dalam populasi.",
    example: "Jika frekuensi alel resesif q = 0,01, maka frekuensi individu homozigot resesif q² = 0,0001, dan frekuensi pembawa heterozigot 2pq ≈ 0,0198 (sekitar 2%)."
  },
  {
    name: "Dogma Sentral Biologi Molekuler",
    tag: ["Biologi Molekuler", "Genetika"],
    proposer: "Francis Crick (1958)",
    summary: "Konsep yang menyatakan bahwa informasi genetik mengalir dari DNA ke RNA ke protein, dan tidak sebaliknya.",
    points: [
      "DNA dapat direplikasi (DNA → DNA).",
      "DNA ditranskripsi menjadi RNA (DNA → RNA).",
      "RNA ditranslasi menjadi protein (RNA → protein).",
      "Transfer informasi dari protein ke asam nukleat tidak terjadi."
    ],
    description: "Dogma ini menjelaskan alur informasi genetik dalam sel. Meskipun kemudian ditemukan pengecualian (seperti reverse transcriptase pada retrovirus), prinsip dasarnya tetap berlaku.",
    example: "Gen insulin dalam DNA ditranskripsi menjadi mRNA, lalu mRNA ditranslasi menjadi protein insulin di ribosom."
  },
  {
    name: "Teori Endosimbiosis",
    tag: ["Evolusi", "Biologi Sel"],
    proposer: "Lynn Margulis (1967)",
    summary: "Teori yang menyatakan bahwa mitokondria dan kloroplas berasal dari bakteri yang diendositosis oleh sel eukariotik purba dan kemudian bersimbiosis.",
    points: [
      "Mitokondria berasal dari bakteri aerobik (mirip Rickettsia).",
      "Kloroplas berasal dari bakteri fotosintetik (mirip Cyanobacteria).",
      "Organel ini memiliki DNA sirkular sendiri dan ribosom mirip bakteri.",
      "Membran ganda organel berasal dari membran sel inang dan membran bakteri."
    ],
    description: "Teori ini menjelaskan asal-usul sel eukariotik dan menjadi salah satu teori evolusi paling penting pada abad ke-20.",
    example: "Mitokondria manusia memiliki DNA sendiri (mtDNA) yang diwarisi hanya dari ibu, mendukung asal-usul endosimbiotiknya."
  },
  {
    name: "Hipotesis Satu Gen–Satu Enzim",
    tag: ["Genetika", "Biokimia"],
    proposer: "George Beadle & Edward Tatum (1941)",
    summary: "Hipotesis yang menyatakan bahwa setiap gen mengkode satu enzim yang mengkatalisis satu langkah dalam jalur metabolik.",
    points: [
      "Setiap gen bertanggung jawab atas produksi satu enzim.",
      "Mutasi pada gen menyebabkan defisiensi enzim tertentu.",
      "Defisiensi enzim menghambat jalur metabolik pada langkah tertentu."
    ],
    description: "Hipotesis ini menjadi dasar bagi pemahaman hubungan gen-protein dan kemudian diperluas menjadi 'satu gen–satu polipeptida'.",
    example: "Beadle dan Tatum menggunakan mutan *Neurospora crassa* yang tidak dapat mensintesis asam amino tertentu untuk membuktikan hubungan gen-enzim."
  },
  {
    name: "Model Operon (Lac Operon)",
    tag: ["Genetika", "Biologi Molekuler"],
    proposer: "François Jacob & Jacques Monod (1961)",
    summary: "Model yang menjelaskan bagaimana gen-gen dalam operon diatur secara koordinat oleh protein regulator dan molekul kecil.",
    points: [
      "Operon terdiri dari gen struktural, promoter, dan operator.",
      "Represor dapat menghambat transkripsi dengan mengikat operator.",
      "Induser (seperti laktosa) dapat melepaskan represor dan mengaktifkan transkripsi.",
      "Contoh klasik: lac operon pada *E. coli*."
    ],
    description: "Model ini menjadi dasar pemahaman regulasi gen pada prokariotik dan memberikan wawasan tentang bagaimana sel merespons lingkungan.",
    example: "Lac operon aktif ketika laktosa ada dan glukosa tidak ada, memungkinkan *E. coli* memetabolisme laktosa secara efisien."
  },
  {
    name: "Teori Kromosom Pautan Seks",
    tag: ["Genetika", "Pewarisan"],
    proposer: "Thomas Hunt Morgan (1910)",
    summary: "Teori yang menyatakan bahwa gen yang terletak pada kromosom seks (X atau Y) diwariskan secara berbeda antara jantan dan betina.",
    points: [
      "Gen pada kromosom X diwariskan dari ibu ke anak laki-laki.",
      "Jantan memiliki satu kromosom X sehingga mengekspresikan semua gen pada X.",
      "Betina memiliki dua kromosom X sehingga dapat menjadi pembawa (carrier)."
    ],
    description: "Teori ini menjelaskan mengapa penyakit seperti hemofilia dan buta warna lebih sering terjadi pada laki-laki.",
    example: "Gen buta warna terletak pada kromosom X. Seorang anak laki-laki buta warna mewarisi kromosom X yang membawa mutasi dari ibunya."
  },
  {
    name: "Teori Evolusi Netral (Netralisme Molekuler)",
    tag: ["Evolusi", "Genetika Populasi"],
    proposer: "Motoo Kimura (1968)",
    summary: "Teori yang menyatakan bahwa sebagian besar perubahan pada tingkat molekuler (mutasi DNA) bersifat netral dan tidak dipengaruhi oleh seleksi alam.",
    points: [
      "Sebagian besar mutasi pada DNA tidak mengubah fungsi protein.",
      "Perubahan frekuensi alel netral disebabkan oleh hanyutan genetik (genetic drift).",
      "Laju evolusi molekuler relatif konstan (jam molekuler)."
    ],
    description: "Teori ini melengkapi seleksi alam dalam menjelaskan pola variasi genetik pada tingkat molekuler.",
    example: "Perbedaan urutan DNA pada gen pseudogen (gen yang tidak berfungsi) antar spesies terutama disebabkan oleh mutasi netral dan hanyutan genetik."
  },
  {
    name: "Teori Jam Molekuler",
    tag: ["Evolusi", "Genetika Molekuler"],
    proposer: "Emile Zuckerkandl & Linus Pauling (1962)",
    summary: "Hipotesis yang menyatakan bahwa laju mutasi netral pada DNA relatif konstan seiring waktu, sehingga perbedaan urutan DNA dapat digunakan untuk memperkirakan waktu divergensi evolusi.",
    points: [
      "Mutasi netral terakumulasi pada laju yang relatif konstan.",
      "Perbedaan genetik antar spesies sebanding dengan waktu sejak nenek moyang bersama.",
      "Jam molekuler digunakan untuk membangun pohon filogenetik dan memperkirakan tanggal divergensi."
    ],
    description: "Jam molekuler menjadi alat penting dalam evolusi molekuler dan taksonomi molekuler.",
    example: "Perbedaan urutan DNA mitokondria antara manusia dan simpanse menunjukkan waktu divergensi sekitar 5–7 juta tahun yang lalu."
  },
  {
    name: "Hipotesis Dunia RNA (RNA World)",
    tag: ["Evolusi", "Biologi Molekuler"],
    proposer: "Carl Woese, Francis Crick, Leslie Orgel (1960-an)",
    summary: "Hipotesis yang menyatakan bahwa RNA adalah molekul pertama yang membawa informasi genetik dan mengkatalisis reaksi kimia sebelum munculnya DNA dan protein.",
    points: [
      "RNA dapat menyimpan informasi genetik (seperti DNA).",
      "RNA dapat bertindak sebagai katalis (ribozim).",
      "DNA dan protein kemudian menggantikan fungsi RNA karena lebih stabil dan efisien."
    ],
    description: "Hipotesis ini menjelaskan asal-usul molekul kehidupan dan didukung oleh penemuan ribozim serta fakta bahwa ribosom mengandung RNA katalitik.",
    example: "Ribosom modern mengandung rRNA yang mengkatalisis pembentukan ikatan peptida, mendukung gagasan bahwa RNA adalah sisa dari dunia RNA."
  },
  {
    name: "Teori Ko-evolusi",
    tag: ["Evolusi", "Ekologi"],
    proposer: "Paul Ehrlich & Peter Raven (1964)",
    summary: "Teori yang menyatakan bahwa dua atau lebih spesies dapat saling memengaruhi evolusi satu sama lain melalui interaksi ekologis seperti predasi, simbiosis, dan kompetisi.",
    points: [
      "Interaksi antarspesies menciptakan tekanan selektif timbal balik.",
      "Perubahan pada satu spesies memicu perubahan pada spesies lain.",
      "Contoh: hubungan antara tanaman berbunga dan serangga penyerbuk."
    ],
    description: "Ko-evolusi menjelaskan keanekaragaman dan kompleksitas interaksi ekologis, serta asal-usul adaptasi seperti mimikri dan pertahanan kimia.",
    example: "Bunga anggrek dan lebah penyerbuknya mengalami ko-evolusi sehingga bentuk bunga cocok dengan bentuk tubuh lebah tertentu."
  },
  {
    name: "Prinsip Pengecualian Kompetitif (Gause's Law)",
    tag: ["Ekologi", "Kompetisi"],
    proposer: "Georgii Gause (1934)",
    summary: "Prinsip yang menyatakan bahwa dua spesies yang bersaing untuk sumber daya yang sama tidak dapat hidup berdampingan secara stabil pada jangka panjang; salah satu akan tersingkir atau mengalami perubahan niche.",
    points: [
      "Spesies dengan niche yang tumpang tindih akan bersaing.",
      "Kompetisi dapat menyebabkan pemisahan niche (resource partitioning).",
      "Jika tidak ada pemisahan, satu spesies akan mengalahkan yang lain."
    ],
    description: "Prinsip ini menjadi dasar pemahaman tentang struktur komunitas dan koeksistensi spesies dalam ekologi.",
    example: "Dua spesies burung pemakan serangga yang hidup di pohon yang sama akan mengembangkan cara makan yang berbeda (di kulit kayu vs. di daun) untuk menghindari kompetisi."
  },
  {
    name: "Hukum Toleransi Shelford",
    tag: ["Ekologi", "Fisiologi"],
    proposer: "Victor Ernest Shelford (1913)",
    summary: "Hukum yang menyatakan bahwa setiap organisme memiliki rentang toleransi terhadap faktor lingkungan tertentu; organisme akan berlimpah pada kondisi optimal dan menurun pada kondisi ekstrem.",
    points: [
      "Organisme memiliki batas bawah dan batas atas toleransi.",
      "Kondisi optimal mendukung kelimpahan maksimum.",
      "Faktor pembatas dapat berupa suhu, kelembapan, salinitas, atau nutrisi."
    ],
    description: "Hukum ini membantu menjelaskan distribusi dan kelimpahan organisme di berbagai habitat.",
    example: "Ikan trout hanya dapat hidup pada suhu air 5–20°C; di luar rentang tersebut, populasinya menurun drastis."
  },
  {
    name: "Hukum Minimum Liebig",
    tag: ["Ekologi", "Pertanian"],
    proposer: "Justus von Liebig (1840)",
    summary: "Hukum yang menyatakan bahwa pertumbuhan organisme dibatasi oleh faktor esensial yang tersedia dalam jumlah paling minimum relatif terhadap kebutuhan.",
    points: [
      "Pertumbuhan tidak ditentukan oleh total sumber daya, tetapi oleh sumber daya yang paling langka.",
      "Faktor pembatas dapat berupa nutrisi, cahaya, atau air.",
      "Menambahkan sumber daya lain tidak akan meningkatkan pertumbuhan jika faktor pembatas belum diperbaiki."
    ],
    description: "Hukum ini menjadi dasar dalam pertanian dan ekologi untuk memahami produktivitas tanaman dan populasi.",
    example: "Di danau, populasi alga dapat dibatasi oleh fosfor meskipun nitrogen dan cahaya berlimpah; menambahkan fosfor akan memicu pertumbuhan alga."
  },
  {
    name: "Model Pertumbuhan Eksponensial",
    tag: ["Ekologi", "Populasi"],
    proposer: "Thomas Robert Malthus (1798)",
    summary: "Model pertumbuhan populasi yang mengasumsikan bahwa laju pertumbuhan sebanding dengan ukuran populasi, menghasilkan pertumbuhan eksponensial tanpa batas.",
    points: [
      "Persamaan: dN/dt = rN.",
      "r adalah laju pertumbuhan intrinsik.",
      "Berlaku pada kondisi sumber daya tidak terbatas."
    ],
    description: "Model ini menggambarkan pertumbuhan populasi pada fase awal atau pada organisme uniseluler di medium kaya nutrisi.",
    example: "Populasi bakteri *E. coli* dapat berlipat ganda setiap 20 menit, menghasilkan pertumbuhan eksponensial hingga sumber daya habis."
  },
  {
    name: "Model Pertumbuhan Logistik",
    tag: ["Ekologi", "Populasi"],
    proposer: "Pierre François Verhulst (1838)",
    summary: "Model pertumbuhan populasi yang memperhitungkan daya dukung lingkungan (K), sehingga pertumbuhan melambat saat populasi mendekati K.",
    points: [
      "Persamaan: dN/dt = rN(1 - N/K).",
      "K adalah kapasitas daya dukung lingkungan.",
      "Kurva pertumbuhan berbentuk S (sigmoid)."
    ],
    description: "Model ini lebih realistis daripada model eksponensial karena memperhitungkan keterbatasan sumber daya.",
    example: "Populasi kambing di pulau kecil tumbuh cepat lalu stabil pada kapasitas sekitar 200 ekor sesuai ketersediaan rumput."
  },
  {
    name: "Persamaan Lotka-Volterra (Predator-Prey)",
    tag: ["Ekologi", "Dinamika Populasi"],
    proposer: "Alfred Lotka (1925) & Vito Volterra (1926)",
    summary: "Model matematika yang menggambarkan dinamika populasi mangsa dan predator yang saling memengaruhi, menghasilkan osilasi periodik.",
    points: [
      "Populasi mangsa tumbuh eksponensial tanpa predator.",
      "Predator bergantung pada mangsa untuk bertahan hidup.",
      "Interaksi menghasilkan siklus naik-turun populasi kedua spesies."
    ],
    description: "Model ini menjelaskan pola osilasi populasi yang diamati pada banyak ekosistem, seperti lynx dan hare di Kanada.",
    example: "Siklus populasi lynx (predator) dan hare (mangsa) di Kanada menunjukkan osilasi periodik sekitar 10 tahun."
  },
  {
    name: "Teori Biogeografi Pulau",
    tag: ["Ekologi", "Biogeografi"],
    proposer: "Robert MacArthur & Edward O. Wilson (1967)",
    summary: "Teori yang menyatakan bahwa kekayaan spesies di suatu pulau ditentukan oleh keseimbangan antara laju imigrasi spesies baru dan laju kepunahan spesies yang sudah ada.",
    points: [
      "Pulau besar memiliki laju imigrasi lebih tinggi dan laju kepunahan lebih rendah.",
      "Pulau dekat daratan memiliki laju imigrasi lebih tinggi.",
      "Keseimbangan dinamis tercapai pada jumlah spesies tertentu."
    ],
    description: "Teori ini menjadi dasar konservasi untuk merancang kawasan lindung dan memahami keanekaragaman hayati.",
    example: "Pulau kecil yang jauh dari daratan memiliki spesies lebih sedikit daripada pulau besar yang dekat dengan daratan."
  },
  {
    name: "Teori Suksesi Ekologi",
    tag: ["Ekologi", "Komunitas"],
    proposer: "Henry Chandler Cowles & Frederic Clements (1899–1916)",
    summary: "Teori yang menyatakan bahwa komunitas ekologi berkembang melalui serangkaian tahap yang dapat diprediksi, mulai dari komunitas pionir hingga komunitas klimaks.",
    points: [
      "Suksesi primer dimulai dari habitat tanpa tanah (misalnya lava).",
      "Suksesi sekunder terjadi setelah gangguan pada komunitas yang sudah ada.",
      "Komunitas klimaks adalah tahap akhir yang stabil."
    ],
    description: "Suksesi menjelaskan bagaimana ekosistem pulih setelah gangguan dan bagaimana keanekaragaman berubah seiring waktu.",
    example: "Setelah letusan gunung berapi, suksesi primer dimulai dengan lumut dan lichen, diikuti tumbuhan kecil, lalu pohon, hingga hutan klimaks."
  },
  {
    name: "Hipotesis Gangguan Menengah (Intermediate Disturbance Hypothesis)",
    tag: ["Ekologi", "Keanekaragaman"],
    proposer: "Joseph Connell (1978)",
    summary: "Hipotesis yang menyatakan bahwa keanekaragaman spesies tertinggi terjadi pada tingkat gangguan ekologi menengah — tidak terlalu rendah (kompetisi dominan) dan tidak terlalu tinggi (kepunahan massal).",
    points: [
      "Gangguan rendah: spesies dominan menekan yang lain.",
      "Gangguan tinggi: banyak spesies tidak dapat bertahan.",
      "Gangguan menengah: menciptakan peluang bagi spesies baru tanpa menghilangkan yang sudah ada."
    ],
    description: "Hipotesis ini menjelaskan mengapa ekosistem dengan gangguan sedang (seperti kebakaran periodik atau gelombang badai) sering memiliki keanekaragaman tertinggi.",
    example: "Hutan yang mengalami kebakaran alami periodik memiliki keanekaragaman tumbuhan lebih tinggi daripada hutan yang tidak pernah terbakar atau terbakar setiap tahun."
  },
  {
    name: "Teori Seleksi Kerabat (Kin Selection)",
    tag: ["Evolusi", "Perilaku"],
    proposer: "William D. Hamilton (1964)",
    summary: "Teori yang menyatakan bahwa individu dapat meningkatkan kebugaran inklusifnya dengan membantu kerabat yang berbagi gen, meskipun mengorbankan kebugaran individunya sendiri.",
    points: [
      "Aturan Hamilton: rB > C, di mana r = kekerabatan, B = manfaat penerima, C = biaya pemberi.",
      "Membantu kerabat dekat dapat meningkatkan peluang gen bersama untuk diwariskan.",
      "Menjelaskan evolusi perilaku altruistik pada serangga sosial dan hewan lain."
    ],
    description: "Teori ini menjelaskan bagaimana altruisme dapat berevolusi melalui seleksi alam.",
    example: "Lebah pekerja mandul membantu ratu menghasilkan keturunan karena mereka berbagi 75% gen dengan saudara perempuannya."
  },
  {
    name: "Teori Investasi Parental",
    tag: ["Evolusi", "Perilaku"],
    proposer: "Robert Trivers (1972)",
    summary: "Teori yang menyatakan bahwa perbedaan investasi parental antara jantan dan betina menyebabkan perbedaan strategi reproduksi dan seleksi seksual.",
    points: [
      "Investasi parental meliputi energi, waktu, dan risiko yang dikeluarkan untuk keturunan.",
      "Jenis kelamin yang berinvestasi lebih banyak menjadi sumber daya yang diperebutkan.",
      "Jenis kelamin yang berinvestasi lebih sedikit bersaing untuk akses ke pasangan."
    ],
    description: "Teori ini menjelaskan perbedaan perilaku reproduksi jantan dan betina pada banyak spesies.",
    example: "Pada burung merak, betina berinvestasi besar dalam telur dan pengasuhan, sehingga pejantan bersaing dengan ekor indah untuk menarik betina."
  },
  {
    name: "Hipotesis Ratu Merah (Red Queen Hypothesis)",
    tag: ["Evolusi", "Ekologi"],
    proposer: "Leigh Van Valen (1973)",
    summary: "Hipotesis yang menyatakan bahwa organisme harus terus berevolusi dan beradaptasi hanya untuk mempertahankan kelangsungan hidupnya dalam lingkungan yang terus berubah (terutama karena ko-evolusi dengan parasit dan predator).",
    points: [
      "Spesies harus terus beradaptasi untuk menghindari kepunahan.",
      "Perubahan pada satu spesies menciptakan tekanan selektif pada spesies lain.",
      "Mata rantai perlombaan senjata evolusioner."
    ],
    description: "Hipotesis ini menjelaskan mengapa evolusi tidak pernah 'selesai' dan mengapa keanekaragaman genetik penting untuk kelangsungan hidup.",
    example: "Bakteri terus berevolusi untuk resisten terhadap antibiotik, sementara manusia terus mengembangkan antibiotik baru — perlombaan senjata yang tidak berujung."
  },
  {
    name: "Teori Seleksi Alam Seksual",
    tag: ["Evolusi", "Perilaku"],
    proposer: "Charles Darwin (1871)",
    summary: "Teori yang menyatakan bahwa beberapa sifat berevolusi bukan karena meningkatkan kelangsungan hidup, tetapi karena meningkatkan keberhasilan reproduksi melalui preferensi pasangan.",
    points: [
      "Seleksi intraseksual: persaingan antar individu dari jenis kelamin yang sama.",
      "Seleksi interseksual: preferensi memilih pasangan dari jenis kelamin yang sama.",
      "Menjelaskan evolusi sifat seperti ekor merak, tanduk rusa, dan nyanyian burung."
    ],
    description: "Teori ini melengkapi seleksi alam dengan menjelaskan sifat yang tampaknya merugikan kelangsungan hidup tetapi meningkatkan keberhasilan reproduksi.",
    example: "Ekor merak jantan yang besar dan berwarna cerah menarik betina tetapi juga menarik predator — manfaat reproduksi melebihi risiko kematian."
  },
  {
    name: "Prinsip Handicap (Handicap Principle)",
    tag: ["Evolusi", "Perilaku"],
    proposer: "Amotz Zahavi (1975)",
    summary: "Prinsip yang menyatakan bahwa sinyal yang jujur tentang kualitas individu harus mahal untuk diproduksi, sehingga individu berkualitas rendah tidak dapat memalsukannya.",
    points: [
      "Sinyal yang mahal menunjukkan kebugaran individu.",
      "Sinyal tidak jujur tidak dapat berevolusi karena biaya produksinya tinggi.",
      "Contoh: ekor merak yang besar menunjukkan kebugaran jantan."
    ],
    description: "Prinsip ini menjelaskan mengapa banyak sinyal seksual tampak merugikan kelangsungan hidup tetapi tetap berevolusi.",
    example: "Kijang yang melompat tinggi (stotting) saat melihat predator menunjukkan kepada predator bahwa ia kuat dan sulit ditangkap."
  },
  {
    name: "Teori Altruisme Timbal Balik",
    tag: ["Evolusi", "Perilaku"],
    proposer: "Robert Trivers (1971)",
    summary: "Teori yang menyatakan bahwa perilaku altruistik dapat berevolusi jika individu yang membantu akan menerima bantuan timbal balik di masa depan dari individu yang sama.",
    points: [
      "Altruisme timbal balik membutuhkan pengenalan individu dan memori sosial.",
      "Berlaku pada spesies dengan interaksi berulang.",
      "Contoh: ikan pembersih dan ikan inang, atau pertukaran makanan pada primata."
    ],
    description: "Teori ini menjelaskan kerja sama antar individu non-kerabat yang tidak dapat dijelaskan oleh seleksi kerabat.",
    example: "Kelelawar vampir berbagi darah dengan kelelawar lain yang kelaparan, dan akan menerima bantuan serupa di masa depan."
  },
  {
    name: "Teori Biokultural Evolusi Manusia",
    tag: ["Evolusi", "Antropologi"],
    proposer: "Claude Lévi-Strauss, E.O. Wilson, dan lainnya (abad ke-20)",
    summary: "Teori yang menyatakan bahwa evolusi manusia tidak hanya dipengaruhi faktor biologis tetapi juga interaksi kompleks dengan budaya, yang menciptakan umpan balik antara gen dan budaya.",
    points: [
      "Budaya memengaruhi tekanan selektif pada gen manusia.",
      "Gen memengaruhi kemampuan untuk mempelajari dan menciptakan budaya.",
      "Contoh: evolusi toleransi laktosa terkait dengan budaya peternakan."
    ],
    description: "Pendekatan ini menjelaskan bagaimana manusia berevolusi melalui interaksi antara faktor genetik dan budaya.",
    example: "Populasi yang secara historis memelihara ternak memiliki frekuensi lebih tinggi untuk mutasi toleransi laktosa."
  },
  {
    name: "Teori Penuaan Akibat Radikal Bebas",
    tag: ["Biologi Sel", "Penuaan"],
    proposer: "Denham Harman (1956)",
    summary: "Teori yang menyatakan bahwa penuaan disebabkan oleh akumulasi kerusakan sel dan jaringan akibat radikal bebas (spesies oksigen reaktif) yang dihasilkan selama metabolisme normal.",
    points: [
      "Radikal bebas merusak DNA, protein, dan lipid.",
      "Kerusakan terakumulasi seiring usia.",
      "Antioksidan dapat menetralkan sebagian radikal bebas."
    ],
    description: "Teori ini menjelaskan mekanisme biologis penuaan dan menjadi dasar penelitian tentang antioksidan dan pembatasan kalori.",
    example: "Tikus yang diberi antioksidan atau pembatasan kalori menunjukkan penurunan kerusakan oksidatif dan hidup lebih lama."
  },
  {
    name: "Teori Telomer Penuaan",
    tag: ["Biologi Sel", "Penuaan"],
    proposer: "Alexey Olovnikov (1971), Leonard Hayflick (1961)",
    summary: "Teori yang menyatakan bahwa penuaan seluler disebabkan oleh pemendekan telomer (ujung kromosom) yang terjadi setiap kali sel membelah.",
    points: [
      "Telomer memendek setiap siklus pembelahan sel.",
      "Ketika telomer mencapai panjang kritis, sel berhenti membelah (senescence).",
      "Telomerase dapat memperpanjang telomer, tetapi tidak aktif pada sebagian besar sel somatik."
    ],
    description: "Teori ini menjelaskan batas Hayflick (jumlah pembelahan terbatas) dan hubungan antara panjang telomer dengan usia biologis.",
    example: "Sel manusia normal dapat membelah sekitar 50 kali sebelum mencapai senescence karena pemendekan telomer."
  },
  {
    name: "Teori Mutasi Somatik Kanker",
    tag: ["Kanker", "Genetika"],
    proposer: "Theodor Boveri (1914), Carl Nordling (1953)",
    summary: "Teori yang menyatakan bahwa kanker disebabkan oleh akumulasi mutasi pada gen yang mengendalikan pertumbuhan dan pembelahan sel, yang terjadi pada sel somatik (bukan sel germinal).",
    points: [
      "Kanker memerlukan mutasi pada beberapa gen (multihit).",
      "Mutasi mengaktifkan onkogen dan menonaktifkan gen supresor tumor.",
      "Mutasi terjadi pada sel somatik dan tidak diwariskan ke keturunan."
    ],
    description: "Teori ini menjadi dasar pemahaman molekuler kanker dan pengembangan terapi target.",
    example: "Kanker kolorektal berkembang melalui serangkaian mutasi pada gen APC, KRAS, TP53, dan lainnya."
  },
  {
    name: "Hipotesis Dua Pukulan (Knudson)",
    tag: ["Kanker", "Genetika"],
    proposer: "Alfred Knudson (1971)",
    summary: "Hipotesis yang menyatakan bahwa kanker retinoblastoma memerlukan dua mutasi pada gen RB1 — satu mutasi germinal (diwarisi) dan satu mutasi somatik, atau dua mutasi somatik.",
    points: [
      "Bentuk herediter: satu mutasi sudah ada di semua sel (germinal), sehingga hanya perlu satu mutasi lagi.",
      "Bentuk sporadis: memerlukan dua mutasi somatik independen.",
      "Menjelaskan mengapa kanker herediter muncul lebih awal dan lebih sering bilateral."
    ],
    description: "Hipotesis ini menjadi model dasar untuk memahami kanker herediter dan pentingnya gen supresor tumor.",
    example: "Anak dengan mutasi RB1 germinal memiliki risiko sangat tinggi terkena retinoblastoma bilateral pada usia dini."
  },
  {
    name: "Teori Imunosurveilans Kanker",
    tag: ["Imunologi", "Kanker"],
    proposer: "Lewis Thomas & Frank Macfarlane Burnet (1957)",
    summary: "Teori yang menyatakan bahwa sistem imun berperan dalam mengenali dan menghancurkan sel kanker yang muncul, sehingga mencegah perkembangan tumor.",
    points: [
      "Sistem imun dapat mengenali antigen tumor.",
      "Sel T sitotoksik dan sel NK berperan dalam membunuh sel kanker.",
      "Kegagalan imunosurveilans memungkinkan tumor berkembang."
    ],
    description: "Teori ini menjelaskan mengapa individu dengan sistem imun lemah lebih rentan terhadap kanker dan menjadi dasar imunoterapi.",
    example: "Pasien transplantasi yang mendapat imunosupresan memiliki risiko lebih tinggi terkena kanker kulit dan limfoma."
  },
  {
    name: "Teori Seleksi Klonal",
    tag: ["Imunologi", "Sel B dan T"],
    proposer: "Frank Macfarlane Burnet (1957)",
    summary: "Teori yang menyatakan bahwa setiap limfosit (sel B atau T) memiliki reseptor spesifik untuk satu antigen, dan ketika teraktivasi oleh antigen, limfosit tersebut berproliferasi membentuk klon dengan spesifisitas yang sama.",
    points: [
      "Setiap limfosit naive memiliki reseptor unik.",
      "Antigen memilih limfosit yang sesuai dan mengaktifkannya.",
      "Limfosit teraktivasi berproliferasi dan berdiferensiasi menjadi sel efektor dan sel memori."
    ],
    description: "Teori ini menjelaskan bagaimana sistem imun dapat merespons jutaan antigen berbeda dan membentuk memori imun.",
    example: "Setelah infeksi campak, sel B dan T spesifik untuk virus campak berproliferasi dan meninggalkan sel memori yang melindungi dari infeksi ulang."
  },
  {
    name: "Teori Jaringan Imun (Immune Network Theory)",
    tag: ["Imunologi"],
    proposer: "Niels Jerne (1974)",
    summary: "Teori yang menyatakan bahwa sistem imun diatur melalui jaringan idiotipe-anti-idiotipe, di mana antibodi dapat mengenali antibodi lain dan saling mengatur.",
    points: [
      "Antibodi memiliki idiotipe (determinan antigenik unik).",
      "Anti-idiotipe dapat mengikat idiotipe dan mengatur respons imun.",
      "Jaringan ini menjaga keseimbangan dan mencegah autoimunitas."
    ],
    description: "Teori ini memberikan kerangka untuk memahami regulasi sistem imun dan menjadi dasar beberapa pendekatan imunoterapi.",
    example: "Vaksin anti-idiotipe dapat digunakan untuk menginduksi respons imun terhadap antigen tanpa paparan antigen itu sendiri."
  },
  {
    name: "Teori Fluida Mosaik Membran",
    tag: ["Biologi Sel", "Membran"],
    proposer: "Seymour Jonathan Singer & Garth Nicolson (1972)",
    summary: "Model yang menggambarkan membran sel sebagai mosaik dinamis protein yang tersusun dalam lapisan ganda lipid yang bersifat cair, memungkinkan pergerakan lateral komponen membran.",
    points: [
      "Membran terdiri dari lapisan ganda fosfolipid.",
      "Protein terbenam atau menempel pada lapisan lipid.",
      "Komponen membran dapat bergerak lateral (fluid mosaic)."
    ],
    description: "Model ini menggantikan model membran statis dan menjelaskan sifat dinamis membran serta perannya dalam transpor dan sinyal sel.",
    example: "Reseptor pada membran dapat bergerak dan berkumpul (clustering) saat berikatan dengan ligan, memicu sinyal intraseluler."
  },
  {
    name: "Model Kunci-Gembok (Lock and Key)",
    tag: ["Biokimia", "Enzim"],
    proposer: "Emil Fischer (1894)",
    summary: "Model yang menyatakan bahwa situs aktif enzim memiliki bentuk yang komplementer dengan substrat, seperti kunci dan gembok, sehingga hanya substrat tertentu yang dapat berikatan.",
    points: [
      "Situs aktif enzim memiliki bentuk spesifik.",
      "Substrat yang cocok akan berikatan seperti kunci masuk ke gembok.",
      "Menjelaskan spesifisitas enzim."
    ],
    description: "Model ini adalah model klasik spesifisitas enzim, meskipun kemudian disempurnakan oleh model induced fit.",
    example: "Enzim amilase hanya mengkatalisis hidrolisis amilum, bukan protein atau lipid, karena bentuk substratnya cocok dengan situs aktif."
  },
  {
    name: "Model Induced Fit (Penyesuaian Terinduksi)",
    tag: ["Biokimia", "Enzim"],
    proposer: "Daniel Koshland (1958)",
    summary: "Model yang menyatakan bahwa situs aktif enzim bersifat fleksibel dan dapat menyesuaikan bentuknya saat berikatan dengan substrat, meningkatkan kecocokan dan katalisis.",
    points: [
      "Situs aktif enzim tidak sepenuhnya komplementer sebelum substrat berikatan.",
      "Substrat menginduksi perubahan konformasi enzim.",
      "Perubahan konformasi meningkatkan katalisis."
    ],
    description: "Model ini menggantikan model kunci-gembok yang kaku dan lebih akurat menjelaskan perilaku enzim.",
    example: "Heksokinase mengalami perubahan konformasi saat berikatan dengan glukosa, menutup situs aktif dan meningkatkan efisiensi katalitik."
  },
  {
    name: "Teori Kemiosmotik",
    tag: ["Biokimia", "Bioenergetika"],
    proposer: "Peter Mitchell (1961)",
    summary: "Teori yang menyatakan bahwa energi dari gradien proton (H⁺) di membran digunakan untuk sintesis ATP melalui ATP sintase.",
    points: [
      "Rantai transpor elektron memompa H⁺ melintasi membran.",
      "Gradien H⁺ (proton motive force) menyimpan energi.",
      "ATP sintase menggunakan gradien H⁺ untuk fosforilasi ADP menjadi ATP."
    ],
    description: "Teori ini menjelaskan mekanisme fosforilasi oksidatif dan fotofosforilasi, yang merupakan proses sentral dalam metabolisme energi.",
    example: "Di mitokondria, elektron dari NADH dan FADH₂ menggerakkan pompa proton, menciptakan gradien yang digunakan ATP sintase untuk membuat ATP."
  },
  {
    name: "Teori Seluler Penuaan (Hayflick Limit)",
    tag: ["Biologi Sel", "Penuaan"],
    proposer: "Leonard Hayflick (1961)",
    summary: "Teori yang menyatakan bahwa sel somatik manusia memiliki batas jumlah pembelahan sebelum berhenti membelah (senescence), yang dikenal sebagai batas Hayflick.",
    points: [
      "Sel normal tidak dapat membelah tanpa batas.",
      "Setelah sekitar 50 pembelahan, sel memasuki senescence.",
      "Batas ini disebabkan oleh pemendekan telomer."
    ],
    description: "Penemuan ini membantah anggapan bahwa sel normal dapat hidup abadi dan menjadi dasar pemahaman penuaan seluler.",
    example: "Fibroblas manusia normal dapat membelah sekitar 50 kali sebelum berhenti, sedangkan sel kanker dapat membelah tanpa batas."
  },
  {
    name: "Teori Evolusi Virulensi",
    tag: ["Evolusi", "Mikrobiologi"],
    proposer: "Roy Anderson & Robert May (1982)",
    summary: "Teori yang menyatakan bahwa virulensi patogen berevolusi sebagai trade-off antara meningkatkan penularan dan membunuh inang; virulensi optimal bergantung pada mode penularan dan kondisi ekologi.",
    points: [
      "Virulensi yang terlalu tinggi dapat membunuh inang sebelum patogen menyebar.",
      "Virulensi yang terlalu rendah mengurangi penularan.",
      "Virulensi optimal memaksimalkan kebugaran patogen secara keseluruhan."
    ],
    description: "Teori ini menjelaskan mengapa patogen yang ditularkan melalui vektor atau air cenderung lebih virulen daripada yang ditularkan melalui kontak langsung.",
    example: "Virus yang ditularkan melalui udara (seperti influenza) cenderung memiliki virulensi sedang, sedangkan virus yang ditularkan melalui vektor (seperti malaria) dapat lebih virulen karena inang tidak perlu bergerak untuk menularkan."
  },
  {
    name: "Teori Pertukaran (Trade-off) dalam Ekologi Evolusi",
    tag: ["Evolusi", "Ekologi"],
    proposer: "David Lack, Stephen Stearns, dan lainnya (abad ke-20)",
    summary: "Teori yang menyatakan bahwa organisme tidak dapat mengalokasikan energi secara maksimal untuk semua fungsi hidup sekaligus; peningkatan satu fungsi (misalnya reproduksi) harus dibayar dengan penurunan fungsi lain (misalnya kelangsungan hidup).",
    points: [
      "Energi terbatas dan harus dialokasikan di antara fungsi-fungsi hidup.",
      "Investasi pada reproduksi mengurangi investasi pada pemeliharaan tubuh.",
      "Trade-off menjelaskan keragaman strategi hidup organisme."
    ],
    description: "Teori ini menjadi kerangka pemahaman tentang sejarah hidup (life history) dan adaptasi organisme.",
    example: "Burung yang menghasilkan lebih banyak telur cenderung memiliki umur lebih pendek karena energi yang dihabiskan untuk reproduksi mengurangi investasi pada perbaikan tubuh."
  },
  {
    name: "Teori Sejarah Hidup (Life History Theory)",
    tag: ["Evolusi", "Ekologi"],
    proposer: "David Lack, Eric Pianka, dan lainnya (abad ke-20)",
    summary: "Kerangka teori yang menjelaskan bagaimana seleksi alam mengoptimalkan alokasi sumber daya untuk pertumbuhan, reproduksi, dan kelangsungan hidup sepanjang riwayat hidup organisme.",
    points: [
      "Organisme harus memilih kapan dan berapa banyak bereproduksi.",
      "Strategi hidup dipengaruhi oleh tingkat kematian dan ketersediaan sumber daya.",
      "Trade-off antara jumlah keturunan dan investasi per keturunan."
    ],
    description: "Teori ini menjelaskan keragaman strategi reproduksi organisme, dari strategi r (banyak keturunan, sedikit investasi) hingga strategi K (sedikit keturunan, banyak investasi).",
    example: "Ikan yang hidup di lingkungan tidak stabil cenderung menghasilkan banyak telur kecil (strategi r), sedangkan mamalia besar menghasilkan sedikit anak tetapi dengan perawatan intensif (strategi K)."
  },
  {
    name: "Teori Seleksi r/K",
    tag: ["Ekologi", "Evolusi"],
    proposer: "Robert MacArthur & Edward O. Wilson (1967)",
    summary: "Teori yang membedakan dua strategi evolusi: seleksi r (lingkungan tidak stabil, banyak keturunan, investasi rendah) dan seleksi K (lingkungan stabil, sedikit keturunan, investasi tinggi).",
    points: [
      "Seleksi r: laju pertumbuhan tinggi, umur pendek, banyak keturunan kecil.",
      "Seleksi K: laju pertumbuhan rendah, umur panjang, sedikit keturunan besar.",
      "Strategi dipilih oleh kondisi lingkungan dan tingkat kepadatan populasi."
    ],
    description: "Teori ini membantu menjelaskan adaptasi organisme terhadap lingkungan yang berbeda dan menjadi dasar pemahaman strategi hidup.",
    example: "Gulma (r-selected) menghasilkan ribuan biji kecil, sedangkan pohon hutan (K-selected) menghasilkan sedikit biji besar dengan cadangan makanan."
  },
  {
    name: "Teori Ekologi Sistem (Ecosystem Ecology)",
    tag: ["Ekologi", "Sistem"],
    proposer: "Eugene Odum & Howard T. Odum (1950-an–1960-an)",
    summary: "Pendekatan yang memandang ekosistem sebagai sistem termodinamika yang mengalirkan energi dan mendaur ulang materi, dengan penekanan pada aliran energi dan siklus nutrisi.",
    points: [
      "Ekosistem adalah sistem terbuka yang menerima energi dari Matahari.",
      "Energi mengalir melalui rantai makanan dan hilang sebagai panas.",
      "Materi didaur ulang melalui siklus biogeokimia."
    ],
    description: "Pendekatan ini mengubah ekologi menjadi ilmu yang lebih kuantitatif dan holistik, serta menjadi dasar pemahaman tentang aliran energi dan produktivitas ekosistem.",
    example: "Studi aliran energi di ekosistem air tawar menunjukkan bahwa hanya sekitar 10% energi yang dipindahkan dari satu tingkat trofik ke tingkat berikutnya."
  },
  {
    name: "Teori Netral Keanekaragaman Hayati (Unified Neutral Theory)",
    tag: ["Ekologi", "Keanekaragaman Hayati"],
    proposer: "Stephen Hubbell (2001)",
    summary: "Teori yang menyatakan bahwa keanekaragaman spesies dalam komunitas ekologi dapat dijelaskan oleh proses netral (kelahiran, kematian, imigrasi, dan spesiasi) tanpa perlu melibatkan perbedaan niche antarspesies.",
    points: [
      "Semua individu dalam tingkat trofik yang sama memiliki peluang yang sama untuk bertahan hidup dan bereproduksi.",
      "Keanekaragaman muncul dari hanyutan ekologis dan spesiasi.",
      "Memprediksi pola kelimpahan spesies dan hubungan spesies-luas."
    ],
    description: "Teori ini kontroversial tetapi telah memicu banyak penelitian dan debat dalam ekologi komunitas.",
    example: "Hutan tropis yang kompleks dapat dimodelkan dengan teori netral untuk menjelaskan pola kelimpahan spesies pohon yang diamati."
  },
  {
    name: "Teori Spesiasi Alopatrik",
    tag: ["Evolusi", "Spesiasi"],
    proposer: "Ernst Mayr (1942)",
    summary: "Teori yang menyatakan bahwa spesiasi (pembentukan spesies baru) terjadi ketika populasi terisolasi secara geografis, sehingga aliran gen terputus dan populasi berevolusi secara independen.",
    points: [
      "Populasi terpisah oleh barier geografis (gunung, laut, sungai).",
      "Isolasi geografis mencegah aliran gen.",
      "Perbedaan genetik terakumulasi hingga isolasi reproduktif tercapai."
    ],
    description: "Model spesiasi alopatrik adalah model spesiasi yang paling banyak diterima dan didukung bukti.",
    example: "Tupai di sisi utara dan selatan Grand Canyon di Amerika Serikat diyakini merupakan hasil spesiasi alopatrik."
  },
  {
    name: "Teori Spesiasi Simpatrik",
    tag: ["Evolusi", "Spesiasi"],
    proposer: "Berbagai ahli biologi evolusi (abad ke-20)",
    summary: "Teori yang menyatakan bahwa spesiasi dapat terjadi tanpa isolasi geografis, misalnya melalui poliploidi pada tumbuhan atau isolasi ekologis pada hewan.",
    points: [
      "Terjadi dalam populasi yang hidup di wilayah yang sama.",
      "Isolasi reproduktif muncul melalui mekanisme genetik atau ekologis.",
      "Umum pada tumbuhan melalui poliploidi."
    ],
    description: "Spesiasi simpatrik menantang pandangan bahwa isolasi geografis selalu diperlukan untuk spesiasi.",
    example: "Tumbuhan hasil poliploidi (misalnya gandum) dapat langsung menghasilkan spesies baru yang tidak dapat kawin dengan induknya."
  },
  {
    name: "Prinsip Allee",
    tag: ["Ekologi", "Populasi"],
    proposer: "Warder Clyde Allee (1931)",
    summary: "Prinsip yang menyatakan bahwa pada kepadatan populasi yang sangat rendah, laju pertumbuhan populasi dapat menurun karena kesulitan menemukan pasangan, kerja sama, atau perlindungan kelompok.",
    points: [
      "Pada kepadatan rendah, individu mungkin kesulitan bereproduksi.",
      "Kerja sama kelompok dapat meningkatkan kelangsungan hidup pada kepadatan sedang.",
      "Efek Allee dapat menyebabkan kepunahan populasi kecil."
    ],
    description: "Prinsip ini penting dalam konservasi untuk menentukan ukuran populasi minimum yang layak.",
    example: "Populasi ikan yang terlalu kecil mungkin gagal bereproduksi karena kesulitan menemukan pasangan, mempercepat penurunan populasi."
  },
  {
    name: "Teori Dinamika Metapopulasi",
    tag: ["Ekologi", "Populasi"],
    proposer: "Richard Levins (1969)",
    summary: "Teori yang menyatakan bahwa populasi dalam lanskap terfragmentasi terdiri dari subpopulasi yang saling berhubungan melalui migrasi, dengan laju kolonisasi dan kepunahan lokal yang menentukan kelangsungan hidup metapopulasi.",
    points: [
      "Populasi terbagi menjadi patch habitat yang terpisah.",
      "Subpopulasi lokal dapat punah dan dikolonisasi ulang.",
      "Kelangsungan hidup metapopulasi bergantung pada keseimbangan kolonisasi dan kepunahan."
    ],
    description: "Teori ini penting untuk konservasi spesies di habitat terfragmentasi dan desain kawasan lindung.",
    example: "Populasi kupu-kupu di padang rumput yang terfragmentasi bergantung pada migrasi antar patch untuk menggantikan subpopulasi yang punah."
  },
  {
    name: "Teori Ekologi Restorasi",
    tag: ["Ekologi", "Konservasi"],
    proposer: "John Aber, William Jordan, dan lainnya (1980-an)",
    summary: "Teori yang menyatakan bahwa ekosistem yang rusak dapat dipulihkan melalui intervensi manusia, dengan tujuan mengembalikan struktur, fungsi, dan keanekaragaman ekosistem asli.",
    points: [
      "Restorasi melibatkan pemulihan kondisi lingkungan dan reintroduksi spesies.",
      "Melibatkan pemantauan jangka panjang dan adaptasi.",
      "Restorasi ekologi penting untuk mitigasi perubahan iklim dan keanekaragaman hayati."
    ],
    description: "Restorasi ekologi menjadi bidang terapan yang penting untuk mengatasi kerusakan lingkungan.",
    example: "Restorasi lahan gambut yang terdegradasi dapat memulihkan fungsi penyimpanan karbon dan habitat spesies endemik."
  },
  {
    name: "Hipotesis Keterbatasan Dispersi",
    tag: ["Ekologi", "Biogeografi"],
    proposer: "Robert Ricklefs dan lainnya (abad ke-20)",
    summary: "Hipotesis yang menyatakan bahwa keanekaragaman spesies pada suatu wilayah dapat dibatasi oleh kemampuan spesies untuk menyebar dan mencapai wilayah tersebut, bukan hanya oleh faktor lokal seperti kompetisi atau iklim.",
    points: [
      "Spesies dengan kemampuan dispersi terbatas mungkin tidak mencapai habitat yang cocok.",
      "Keanekaragaman lokal dapat dipengaruhi oleh keanekaragaman regional.",
      "Dispersi dan konektivitas penting untuk konservasi."
    ],
    description: "Hipotesis ini menekankan pentingnya skala regional dan sejarah dalam memahami keanekaragaman spesies.",
    example: "Pulau-pulau yang terisolasi memiliki spesies lebih sedikit karena banyak spesies tidak mampu menyebar melintasi laut yang luas."
  }
];
