var data = [
  // ==========================================
  // 1. GENETIKA (15)
  // ==========================================
  { sym: "A", name: "Alel Dominan", desc: "Huruf kapital menyimbolkan sifat dominan, yaitu sifat yang menutupi sifat lainnya. Contoh: A (bunga merah).", cat: "Genetika" },
  { sym: "a", name: "Alel Resesif", desc: "Huruf kecil menyimbolkan sifat resesif, yaitu sifat yang tertutupi dan hanya muncul jika bersama pasangannya. Contoh: a (bunga putih).", cat: "Genetika" },
  { sym: "×", name: "Persilangan (Cross)", desc: "Simbol untuk menyatakan perkawinan atau persilangan antar dua individu. Contoh: AA × aa.", cat: "Genetika" },
  { sym: "P", name: "Parental", desc: "Menandakan generasi induk (orang tua) dalam suatu persilangan.", cat: "Genetika" },
  { sym: "F1", name: "Filial 1", desc: "Keturunan pertama (anak) dari hasil persilangan generasi Parental (P).", cat: "Genetika" },
  { sym: "F2", name: "Filial 2", desc: "Keturunan kedua, didapat dari persilangan antar individu F1.", cat: "Genetika" },
  { sym: "+", name: "Alel Tipe Liar (Wild Type)", desc: "Simbol yang menandakan sifat normal atau sifat yang paling umum ditemukan di alam.", cat: "Genetika" },
  { sym: "♂", name: "Jantan (Male)", desc: "Simbol untuk menandakan jenis kelamin jantan atau laki-laki.", cat: "Genetika" },
  { sym: "♀", name: "Betina (Female)", desc: "Simbol untuk menandakan jenis kelamin betina atau perempuan.", cat: "Genetika" },
  { sym: "X", name: "Kromosom X", desc: "Kromosom kelamin yang dimiliki baik oleh jantan maupun betina. Sifat yang terletak pada kromosom ini disebut *sex-linked*.", cat: "Genetika" },
  { sym: "Y", name: "Kromosom Y", desc: "Kromosom kelamin yang hanya dimiliki jantan pada mamalia dan menentukan jenis kelamin jantan.", cat: "Genetika" },
  { sym: "Aa", name: "Heterozigot", desc: "Genotipe dengan dua alel berbeda (satu dominan, satu resesif). Individu menampilkan sifat dominan.", cat: "Genetika" },
  { sym: "AA", name: "Homozigot Dominan", desc: "Genotipe dengan dua alel dominan identik. Individu menampilkan sifat dominan murni.", cat: "Genetika" },
  { sym: "aa", name: "Homozigot Resesif", desc: "Genotipe dengan dua alel resesif identik. Individu menampilkan sifat resesif murni.", cat: "Genetika" },
  { sym: "3:1", name: "Rasio Fenotipe Monohibrid", desc: "Rasio fenotipe dominan : resesif pada keturunan F2 hasil persilangan monohibrid (Aa × Aa).", cat: "Genetika" },
  
  // ==========================================
  // 2. TAKSONOMI (10)
  // ==========================================
  { sym: "*Italic*", name: "Nama Ilmiah", desc: "Semua nama ilmiah (Genus dan Spesies) wajib ditulis miring. Contoh: *Homo sapiens*.", cat: "Taksonomi" },
  { sym: "sp.", name: "Species (Tunggal)", desc: "Singkatan untuk menyebut satu spesies yang belum diketahui secara pasti nama lengkapnya. Contoh: *Panthera* sp.", cat: "Taksonomi" },
  { sym: "spp.", name: "Species (Jamak)", desc: "Singkatan untuk menyebut beberapa spesies dalam satu genus. Contoh: *Panthera* spp.", cat: "Taksonomi" },
  { sym: "cf.", name: "Confer", desc: "Digunakan dalam taksonomi untuk menandakan bahwa spesies tersebut 'mirip dengan' atau 'bandingkan dengan'. Contoh: *Panthera* cf. *leo*.", cat: "Taksonomi" },
  { sym: "aff.", name: "Affinis", desc: "Menandakan spesies yang memiliki kekerabatan dekat (berafiliasi) dengan spesies lain. Contoh: *Panthera* aff. *tigris*.", cat: "Taksonomi" },
  { sym: "cv.", name: "Cultivar", desc: "Menandakan varietas tanaman hasil budidaya manusia. Contoh: *Oryza sativa* cv. IR64.", cat: "Taksonomi" },
  { sym: "L.", name: "Linnaeus", desc: "Singkatan nama otoritas (penemu/pemberi nama) di belakang nama ilmiah, merujuk pada Carl Linnaeus. Contoh: *Homo sapiens* L.", cat: "Taksonomi" },
  { sym: "†", name: "Punah (Extinct)", desc: "Simbol belati (dagger) yang digunakan dalam literatur biologi untuk menandakan bahwa spesies tersebut telah punah.", cat: "Taksonomi" },
  { sym: "var.", name: "Varietas", desc: "Tingkat taksonomi di bawah spesies untuk variasi alami yang stabil. Contoh: *Brassica oleracea* var. *capitata* (kubis).", cat: "Taksonomi" },
  { sym: "subsp.", name: "Subspesies", desc: "Tingkat taksonomi di bawah spesies untuk populasi yang berbeda secara geografis dan morfologis. Contoh: *Panthera tigris* subsp. *sumatrae*.", cat: "Taksonomi" },
  
  // ==========================================
  // 3. MOLEKULER (20)
  // ==========================================
  { sym: "A, T, C, G", name: "Basa Nitrogen DNA", desc: "Adenin, Timin, Sitosin, dan Guanin. Empat basa pembentuk kode genetik pada untai DNA. A berpasangan dengan T, G dengan C.", cat: "Molekuler" },
  { sym: "U", name: "Urasil", desc: "Basa nitrogen pengganti Timin (T) yang hanya ditemukan pada molekul RNA. Berpasangan dengan Adenin (A).", cat: "Molekuler" },
  { sym: "5'", name: "Ujung Lima (Five Prime)", desc: "Menandakan ujung awal dari untai DNA atau RNA, yaitu ujung yang memiliki gugus fosfat bebas.", cat: "Molekuler" },
  { sym: "3'", name: "Ujung Tiga (Three Prime)", desc: "Menandakan ujung akhir dari untai DNA atau RNA, yaitu ujung yang memiliki gugus hidroksil bebas.", cat: "Molekuler" },
  { sym: "DNA", name: "Asam Deoksiribonukleat", desc: "Molekul pembawa materi genetik yang menyimpan instruksi biologis untuk perkembangan dan fungsi makhluk hidup. Berbentuk heliks ganda.", cat: "Molekuler" },
  { sym: "RNA", name: "Asam Ribonukleat", desc: "Molekul yang berperan dalam sintesis protein dan membawa pesan genetik dari DNA ke ribosom. Berupa untai tunggal.", cat: "Molekuler" },
  { sym: "mRNA", name: "Messenger RNA", desc: "RNA duta yang membawa salinan kode genetik dari DNA di nukleus ke ribosom untuk translasi.", cat: "Molekuler" },
  { sym: "tRNA", name: "Transfer RNA", desc: "RNA yang membawa asam amino spesifik ke ribosom selama sintesis protein, dengan antikodon yang cocok dengan kodon mRNA.", cat: "Molekuler" },
  { sym: "rRNA", name: "Ribosomal RNA", desc: "RNA struktural yang menyusun ribosom bersama protein, berperan dalam katalisis pembentukan ikatan peptida.", cat: "Molekuler" },
  { sym: "ATP", name: "Adenosin Trifosfat", desc: "Molekul pembawa energi utama sel. Melepaskan energi saat terhidrolisis menjadi ADP + Pi.", cat: "Molekuler" },
  { sym: "ADP", name: "Adenosin Difosfat", desc: "Produk hidrolisis ATP yang lebih rendah energi, dapat difosforilasi kembali menjadi ATP.", cat: "Molekuler" },
  { sym: "NADH", name: "Nikotinamida Adenin Dinukleotida", desc: "Kofaktor pembawa elektron yang dihasilkan dalam glikolisis dan siklus Krebs, menyumbang elektron ke rantai transpor elektron.", cat: "Molekuler" },
  { sym: "FADH₂", name: "Flavin Adenin Dinukleotida", desc: "Kofaktor pembawa elektron yang dihasilkan dalam siklus Krebs, menyumbang elektron ke rantai transpor elektron.", cat: "Molekuler" },
  { sym: "Pi", name: "Fosfat Inorganik", desc: "Ion fosfat bebas (HPO₄²⁻ atau H₂PO₄⁻) yang digunakan dalam fosforilasi ATP dan berbagai reaksi biokimia.", cat: "Molekuler" },
  { sym: "bp", name: "Base Pair", desc: "Pasangan basa pada DNA atau RNA. Satu bp = satu pasang basa (A-T atau G-C). Contoh: genom manusia sekitar 3 miliar bp.", cat: "Molekuler" },
  { sym: "kb", name: "Kilobase", desc: "Satuan panjang DNA/RNA yang setara dengan 1.000 pasangan basa.", cat: "Molekuler" },
  { sym: "ssDNA", name: "Single Stranded DNA", desc: "DNA beruntai tunggal, ditemukan pada beberapa virus dan terbentuk sementara selama replikasi DNA.", cat: "Molekuler" },
  { sym: "dsDNA", name: "Double Stranded DNA", desc: "DNA beruntai ganda berbentuk heliks, bentuk utama DNA pada sebagian besar makhluk hidup.", cat: "Molekuler" },
  { sym: "codon", name: "Kodon", desc: "Urutan tiga basa pada mRNA yang mengkode satu asam amino atau sinyal stop. Total ada 64 kodon.", cat: "Molekuler" },
  { sym: "anticodon", name: "Antikodon", desc: "Urutan tiga basa pada tRNA yang berpasangan komplementer dengan kodon mRNA selama translasi.", cat: "Molekuler" },
  
  // ==========================================
  // 4. BIOLOGI SEL & SATUAN (10)
  // ==========================================
  { sym: "µm", name: "Mikrometer", desc: "Satuan panjang yang setara dengan 10⁻⁶ meter (sepersejuta meter). Digunakan untuk mengukur ukuran sel dan organel.", cat: "Biologi Sel" },
  { sym: "nm", name: "Nanometer", desc: "Satuan panjang yang setara dengan 10⁻⁹ meter (sepersemiliar meter). Digunakan untuk mengukur virus, protein, dan DNA.", cat: "Biologi Sel" },
  { sym: "Da", name: "Dalton", desc: "Satuan massa atom yang setara dengan 1/12 massa atom karbon-12. Digunakan untuk mengukur massa molekul protein dan molekul kecil.", cat: "Biologi Sel" },
  { sym: "kDa", name: "Kilodalton", desc: "Satuan massa yang setara dengan 1.000 Dalton. Contoh: sebagian besar protein berukuran 10–100 kDa.", cat: "Biologi Sel" },
  { sym: "ER", name: "Retikulum Endoplasma", desc: "Organel bermembran yang terdiri dari ER kasar (bertabur ribosom, untuk sintesis protein) dan ER halus (untuk sintesis lipid dan detoksifikasi).", cat: "Biologi Sel" },
  { sym: "pH", name: "Derajat Keasaman", desc: "Skala 0–14 yang mengukur konsentrasi ion hidrogen (H⁺) dalam larutan. pH < 7 asam, pH = 7 netral, pH > 7 basa.", cat: "Biologi Sel" },
  { sym: "mV", name: "Milivolt", desc: "Satuan beda potensial listrik yang setara dengan 10⁻³ volt. Digunakan untuk mengukur potensial membran sel (misalnya -70 mV pada neuron).", cat: "Biologi Sel" },
  { sym: "ROS", name: "Reactive Oxygen Species", desc: "Spesies oksigen reaktif seperti superoksida (O₂⁻), hidrogen peroksida (H₂O₂), dan radikal hidroksil (OH•). Dapat merusak sel pada kadar berlebih.", cat: "Biologi Sel" },
  { sym: "H⁺", name: "Ion Hidrogen", desc: "Ion positif dari atom hidrogen. Konsentrasi H⁺ menentukan pH larutan. Penting dalam gradien proton untuk sintesis ATP.", cat: "Biologi Sel" },
  { sym: "OH⁻", name: "Ion Hidroksida", desc: "Ion negatif yang meningkatkan pH larutan. Konsentrasi OH⁻ dan H⁺ selalu berbanding terbalik dalam larutan berair.", cat: "Biologi Sel" },
  
  // ==========================================
  // 5. FISIOLOGI (10)
  // ==========================================
  { sym: "mmHg", name: "Milimeter Merkuri", desc: "Satuan tekanan yang biasa digunakan untuk tekanan darah dan tekanan parsial gas dalam darah. Contoh: tekanan darah normal 120/80 mmHg.", cat: "Fisiologi" },
  { sym: "bpm", name: "Beats per Minute", desc: "Satuan denyut per menit. Digunakan untuk mengukur detak jantung. Normal orang dewasa saat istirahat 60–100 bpm.", cat: "Fisiologi" },
  { sym: "Hb", name: "Hemoglobin", desc: "Protein pembawa oksigen dalam sel darah merah. Terdiri dari empat subunit heme yang mengikat O₂.", cat: "Fisiologi" },
  { sym: "RBC", name: "Red Blood Cell (Eritrosit)", desc: "Sel darah merah yang mengandung hemoglobin untuk mengangkut oksigen dari paru-paru ke seluruh tubuh. Jumlah normal 4,5–5,5 juta per µL darah.", cat: "Fisiologi" },
  { sym: "WBC", name: "White Blood Cell (Leukosit)", desc: "Sel darah putih yang berperan dalam sistem imun. Jumlah normal 4.000–11.000 per µL darah.", cat: "Fisiologi" },
  { sym: "BP", name: "Blood Pressure (Tekanan Darah)", desc: "Tekanan darah pada dinding arteri. Nilai normal sekitar 120/80 mmHg (sistolik/diastolik).", cat: "Fisiologi" },
  { sym: "HR", name: "Heart Rate (Denyut Jantung)", desc: "Jumlah detak jantung per satuan waktu, biasanya dalam bpm. Dapat meningkat saat olahraga atau stres.", cat: "Fisiologi" },
  { sym: "SpO₂", name: "Saturasi Oksigen", desc: "Persentase hemoglobin yang terikat oksigen dalam darah. Nilai normal 95–100%.", cat: "Fisiologi" },
  { sym: "BMR", name: "Basal Metabolic Rate", desc: "Laju metabolisme basal, yaitu energi yang dibutuhkan tubuh saat istirahat total untuk mempertahankan fungsi vital.", cat: "Fisiologi" },
  { sym: "VO₂max", name: "Volume Oksigen Maksimum", desc: "Volume oksigen maksimum yang dapat digunakan tubuh per menit saat olahraga intens. Indikator kebugaran aerobik.", cat: "Fisiologi" },
  
  // ==========================================
  // 6. EKOLOGI (10)
  // ==========================================
  { sym: "N₂", name: "Nitrogen", desc: "Gas yang menyusun sekitar 78% atmosfer Bumi. Tidak dapat digunakan langsung oleh sebagian besar makhluk hidup, harus difiksasi oleh bakteri.", cat: "Ekologi" },
  { sym: "CH₄", name: "Metana", desc: "Gas rumah kaca yang dihasilkan dari dekomposisi anaerobik bahan organik. Dihasilkan oleh bakteri metanogen di lahan basah dan saluran pencernaan hewan ruminansia.", cat: "Ekologi" },
  { sym: "ppm", name: "Parts per Million", desc: "Satuan konsentrasi yang menyatakan bagian per sejuta. Digunakan untuk mengukur konsentrasi CO₂ atmosfer (sekitar 420 ppm saat ini).", cat: "Ekologi" },
  { sym: "ppb", name: "Parts per Billion", desc: "Satuan konsentrasi yang menyatakan bagian per semiliar. Digunakan untuk polutan dalam konsentrasi sangat rendah.", cat: "Ekologi" },
  { sym: "GPP", name: "Gross Primary Production", desc: "Total energi yang diubah menjadi biomassa oleh produsen (tumbuhan) melalui fotosintesis per satuan waktu.", cat: "Ekologi" },
  { sym: "NPP", name: "Net Primary Production", desc: "Energi bersih yang tersimpan sebagai biomassa setelah dikurangi respirasi: NPP = GPP − R.", cat: "Ekologi" },
  { sym: "C:N", name: "Rasio Karbon-Nitrogen", desc: "Perbandingan kandungan karbon dan nitrogen dalam bahan organik. Rasio C:N ideal untuk kompos sekitar 30:1.", cat: "Ekologi" },
  { sym: "BOD", name: "Biochemical Oxygen Demand", desc: "Jumlah oksigen yang dibutuhkan mikroorganisme untuk menguraikan bahan organik dalam air. Indikator pencemaran air.", cat: "Ekologi" },
  { sym: "COD", name: "Chemical Oxygen Demand", desc: "Jumlah oksigen yang dibutuhkan untuk mengoksidasi bahan organik dan anorganik dalam air secara kimiawi.", cat: "Ekologi" },
  { sym: "IUCN", name: "International Union for Conservation of Nature", desc: "Organisasi internasional yang menetapkan status konservasi spesies, seperti Least Concern (LC), Vulnerable (VU), Endangered (EN), dan Extinct (EX).", cat: "Ekologi" },
  
  // ==========================================
  // 7. ANATOMI & SISTEM (10)
  // ==========================================
  { sym: "CNS", name: "Central Nervous System", desc: "Sistem saraf pusat, terdiri dari otak dan sumsum tulang belakang. Pusat integrasi dan pengendalian tubuh.", cat: "Anatomi" },
  { sym: "PNS", name: "Peripheral Nervous System", desc: "Sistem saraf tepi, terdiri dari semua saraf di luar otak dan sumsum tulang belakang. Menghubungkan CNS dengan organ tubuh.", cat: "Anatomi" },
  { sym: "ANS", name: "Autonomic Nervous System", desc: "Sistem saraf otonom yang mengatur fungsi tak sadar seperti detak jantung, pencernaan, dan pernapasan. Terbagi menjadi simpatis dan parasimpatis.", cat: "Anatomi" },
  { sym: "GI", name: "Gastrointestinal", desc: "Sistem pencernaan yang mencakup mulut, esofagus, lambung, usus halus, dan usus besar.", cat: "Anatomi" },
  { sym: "CV", name: "Cardiovascular", desc: "Sistem peredaran darah yang mencakup jantung dan pembuluh darah (arteri, vena, kapiler).", cat: "Anatomi" },
  { sym: "CSF", name: "Cerebrospinal Fluid", desc: "Cairan serebrospinal yang mengelilingi otak dan sumsum tulang belakang, berfungsi sebagai pelindung dan penopang.", cat: "Anatomi" },
  { sym: "ECG", name: "Elektrokardiogram", desc: "Rekaman aktivitas listrik jantung yang digunakan untuk mendiagnosis gangguan irama dan fungsi jantung.", cat: "Anatomi" },
  { sym: "EEG", name: "Elektroensefalogram", desc: "Rekaman aktivitas listrik otak yang digunakan untuk mendiagnosis epilepsi, gangguan tidur, dan kerusakan otak.", cat: "Anatomi" },
  { sym: "MRI", name: "Magnetic Resonance Imaging", desc: "Teknik pencitraan medis menggunakan medan magnet dan gelombang radio untuk memvisualisasikan organ dalam tanpa radiasi pengion.", cat: "Anatomi" },
  { sym: "CT", name: "Computed Tomography", desc: "Teknik pencitraan medis menggunakan sinar-X dari berbagai sudut untuk menghasilkan gambar irisan melintang tubuh.", cat: "Anatomi" },
  
  // ==========================================
  // 8. MIKROBIOLOGI (5)
  // ==========================================
  { sym: "CFU", name: "Colony Forming Unit", desc: "Satuan untuk menghitung jumlah bakteri hidup dalam sampel berdasarkan jumlah koloni yang tumbuh pada media kultur.", cat: "Mikrobiologi" },
  { sym: "OD", name: "Optical Density", desc: "Kerapatan optik, pengukuran kekeruhan suspensi sel menggunakan spektrofotometer. Digunakan untuk memperkirakan jumlah bakteri dalam kultur.", cat: "Mikrobiologi" },
  { sym: "MIC", name: "Minimum Inhibitory Concentration", desc: "Konsentrasi terendah antimikroba yang masih dapat menghambat pertumbuhan mikroorganisme.", cat: "Mikrobiologi" },
  { sym: "MBC", name: "Minimum Bactericidal Concentration", desc: "Konsentrasi terendah antibakteri yang dapat membunuh 99,9% bakteri dalam sampel.", cat: "Mikrobiologi" },
  { sym: "BSL", name: "Biosafety Level", desc: "Tingkat keamanan laboratorium untuk menangani patogen. BSL-1 (paling tidak berbahaya) hingga BSL-4 (paling berbahaya, seperti Ebola).", cat: "Mikrobiologi" },
  
  // ==========================================
  // 9. BIOKIMIA (10)
  // ==========================================
  { sym: "pKa", name: "Negatif Logaritma Konstanta Asam", desc: "Ukuran kekuatan asam: pKa = -log(Ka). Semakin kecil pKa, semakin kuat asamnya. Digunakan untuk memahami buffer dan protonasi protein.", cat: "Biokimia" },
  { sym: "Km", name: "Konstanta Michaelis-Menten", desc: "Konsentrasi substrat pada saat laju reaksi enzim setengah dari Vmax. Ukuran afinitas enzim terhadap substrat (semakin kecil Km, semakin tinggi afinitas).", cat: "Biokimia" },
  { sym: "Vmax", name: "Kecepatan Maksimum Enzim", desc: "Laju reaksi maksimum yang dicapai enzim ketika semua situs aktif jenuh oleh substrat.", cat: "Biokimia" },
  { sym: "kcat", name: "Turnover Number", desc: "Jumlah molekul substrat yang diubah menjadi produk per molekul enzim per satuan waktu. Ukuran efisiensi katalitik enzim.", cat: "Biokimia" },
  { sym: "Keq", name: "Konstanta Kesetimbangan", desc: "Rasio konsentrasi produk terhadap reaktan pada kesetimbangan. Menunjukkan arah dan sejauh mana reaksi berlangsung.", cat: "Biokimia" },
  { sym: "ΔG", name: "Perubahan Energi Bebas Gibbs", desc: "Ukuran spontanitas reaksi. ΔG < 0 reaksi spontan (eksergonik), ΔG > 0 tidak spontan (endergonik), ΔG = 0 kesetimbangan.", cat: "Biokimia" },
  { sym: "RQ", name: "Respiratory Quotient", desc: "Rasio CO₂ yang dihasilkan terhadap O₂ yang dikonsumsi dalam respirasi. RQ = 1 untuk karbohidrat, ~0,7 untuk lemak, ~0,8 untuk protein.", cat: "Biokimia" },
  { sym: "cAMP", name: "Cyclic Adenosine Monophosphate", desc: "Second messenger dalam transduksi sinyal sel, dihasilkan dari ATP oleh adenilat siklase. Mengaktifkan protein kinase A (PKA).", cat: "Biokimia" },
  { sym: "FAD", name: "Flavin Adenin Dinukleotida (Teroksidasi)", desc: "Kofaktor yang menerima elektron menjadi FADH₂ dalam reaksi dehidrogenasi siklus Krebs dan beta-oksidasi asam lemak.", cat: "Biokimia" },
  { sym: "CoA", name: "Koenzim A", desc: "Kofaktor yang membawa gugus asetil (asetil-CoA) dalam metabolisme karbohidrat, lemak, dan protein, serta dalam siklus Krebs.", cat: "Biokimia" }
];
