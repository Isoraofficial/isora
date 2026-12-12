var data = [
  {
    name: "Mitokondria",
    tag: ["Biologi Sel", "Organel"],
    structure: "Organel bermembran ganda dengan membran dalam yang berlekuk-lekuk membentuk krista (lipatan).",
    function: "Tempat utama respirasi sel untuk menghasilkan energi (ATP) melalui metabolisme oksidatif.",
    correlation: "Lipatan krista memperluas permukaan tempat enzim pembentuk ATP bekerja, sehingga produksi energi bisa berjalan sangat masif.",
    description: "Mitokondria dijuluki 'the powerhouse of the cell' karena perannya sebagai pembangkit tenaga sel.",
    example: "Sel otot jantung memiliki jumlah mitokondria yang jauh lebih banyak dibandingkan sel kulit karena butuh energi terus-menerus."
  },
  {
    name: "Kloroplas",
    tag: ["Biologi Sel", "Fisiologi Tumbuhan"],
    structure: "Organel bermembran ganda yang berisi tumpukan tilakoid (grana) dan cairan stroma, mengandung pigmen klorofil.",
    function: "Tempat berlangsungnya fotosintesis, mengubah energi cahaya menjadi energi kimia (glukosa).",
    correlation: "Tumpukan grana yang banyak memperluas area penangkapan cahaya, sementara stroma mengandung enzim untuk reaksi gelap.",
    description: "Kloroplas memberi warna hijau pada tumbuhan dan merupakan pabrik makanan bagi seluruh ekosistem.",
    example: "Sel mesofil daun memiliki ribuan kloroplas agar dapat menyerap sinar matahari secara maksimal."
  },
  {
    name: "Alveolus",
    tag: ["Sistem Pernapasan", "Anatomi"],
    structure: "Kantung udara kecil berbentuk seperti anggur, berdinding sangat tipis (satu lapis sel epitel), lembap, dan dikelilingi kapiler darah.",
    function: "Tempat pertukaran gas oksigen ($O_2$) dan karbon dioksida ($CO_2$) antara udara dan darah.",
    correlation: "Dinding yang sangat tipis dan jumlahnya yang masif (sekitar 300 juta) menciptakan luas permukaan besar untuk mempercepat difusi gas.",
    description: "Alveolus adalah ujung terakhir dari saluran pernapasan yang mengutamakan efisiensi pertukaran gas.",
    example: "Jika seluruh alveolus dibentangkan, luas permukaannya bisa mencapai 70 meter persegi atau setengah lapangan tenis."
  },
  {
    name: "Nefron",
    tag: ["Sistem Ekskresi", "Anatomi"],
    structure: "Unit fungsional ginjal yang terdiri dari badan Malpighi (glomerulus dan kapsula Bowman) serta tubulus berkelok-kelok (tubulus proksimal, lengkung Henle, tubulus distal).",
    function: "Menyaring darah, membuang zat sisa (urea, kreatinin), dan menyerap kembali zat yang masih dibutuhkan tubuh (air, glukosa, ion).",
    correlation: "Panjang dan liku-liku tubulus memberi cukup area dan waktu untuk reabsorpsi selektif zat berguna sebelum urin dikeluarkan.",
    description: "Nefron adalah unit penyaring terkecil ginjal; setiap ginjal manusia mengandung sekitar satu juta nefron.",
    example: "Nefron memfilter sekitar 180 liter cairan per hari, tetapi hanya sekitar 1,5 liter yang menjadi urin."
  },
  {
    name: "Neuron",
    tag: ["Sistem Saraf", "Anatomi"],
    structure: "Sel saraf yang terdiri dari badan sel (soma), dendrit (cabang penerima sinyal), akson (serabut panjang pengirim sinyal), dan terminal akson.",
    function: "Menerima, mengolah, dan meneruskan sinyal listrik (impuls saraf) antar bagian tubuh.",
    correlation: "Akson yang panjang mempercepat transmisi sinyal, sementara dendrit yang banyak memperluas area penerimaan sinyal dari neuron lain.",
    description: "Neuron adalah unit fungsional sistem saraf yang mengoordinasikan seluruh aktivitas tubuh.",
    example: "Neuron motorik manusia dapat menghantarkan impuls dari sumsum tulang belakang ke otot kaki dalam waktu kurang dari 0,1 detik."
  },
  {
    name: "Sarkomer",
    tag: ["Sistem Otot", "Anatomi"],
    structure: "Unit kontraktil otot lurik yang dibatasi oleh garis Z, tersusun dari miofibril aktin (tipis) dan miosin (tebal).",
    function: "Melakukan kontraksi otot melalui mekanisme pergeseran filamen (sliding filament).",
    correlation: "Susunan filamen aktin dan miosin yang saling tumpang tindih memungkinkan pemendekan sarkomer secara terkoordinasi, menghasilkan gerakan otot.",
    description: "Sarkomer adalah unit terkecil otot yang bertanggung jawab atas kontraksi otot lurik.",
    example: "Ketika otot bisep berkontraksi, sarkomer memendek dari sekitar 2,5 µm menjadi 1,5 µm karena filamen bergeser."
  },
  {
    name: "Vili Usus Halus",
    tag: ["Sistem Pencernaan", "Anatomi"],
    structure: "Lipatan kecil berbentuk jari pada dinding dalam usus halus, dilapisi sel epitel dengan mikrovili, dan mengandung kapiler darah serta lakteal.",
    function: "Memperluas area penyerapan nutrisi hasil pencernaan (glukosa, asam amino, asam lemak).",
    correlation: "Tonjolan vili dan mikrovili memperbesar luas permukaan penyerapan hingga ratusan kali, memungkinkan penyerapan nutrisi yang efisien.",
    description: "Vili usus halus adalah struktur adaptasi yang penting untuk penyerapan nutrisi secara maksimal.",
    example: "Luas permukaan usus halus manusia yang dilipat oleh vili dan mikrovili mencapai sekitar 250 meter persegi."
  },
  {
    name: "Trakea",
    tag: ["Sistem Pernapasan", "Anatomi"],
    structure: "Saluran pernapasan berbentuk tabung yang tersusun dari cincin tulang rawan berbentuk huruf C, dilapisi epitel bersilia dan sel mukus.",
    function: "Menghantarkan udara dari laring menuju bronkus, serta menyaring debu dan partikel asing.",
    correlation: "Cincin tulang rawan mencegah trakea kolaps saat tekanan udara berubah, sementara silia dan mukus menyapu partikel asing keluar.",
    description: "Trakea adalah saluran napas utama yang menghubungkan laring dengan paru-paru.",
    example: "Silia pada trakea bergerak seperti gelombang dan menyapu lendir serta debu ke arah faring untuk dikeluarkan melalui batuk."
  },
  {
    name: "Bronkus",
    tag: ["Sistem Pernapasan", "Anatomi"],
    structure: "Cabang dari trakea yang bercabang menjadi bronkus utama kanan dan kiri, kemudian bercabang lagi menjadi bronkiolus.",
    function: "Menyalurkan udara ke masing-masing paru-paru (bronkus utama) dan ke bagian-bagian paru yang lebih kecil (bronkiolus).",
    correlation: "Struktur percabangan bertingkat memungkinkan distribusi udara yang merata ke seluruh bagian paru-paru.",
    description: "Bronkus adalah saluran pernapasan utama dalam paru-paru yang membentuk sistem percabangan seperti pohon.",
    example: "Bronkus kanan lebih pendek dan lebih lebar daripada bronkus kiri, sehingga lebih rentan terhadap aspirasi benda asing."
  },
  {
    name: "Jantung",
    tag: ["Sistem Peredaran Darah", "Anatomi"],
    structure: "Organ berotot dengan empat ruang: serambi kanan dan kiri (atrium) serta bilik kanan dan kiri (ventrikel), dilengkapi katup untuk mencegah aliran balik.",
    function: "Memompa darah ke seluruh tubuh melalui sistem peredaran darah ganda (pulmonal dan sistemik).",
    correlation: "Dinding bilik kiri jauh lebih tebal daripada bilik kanan karena harus memompa darah ke seluruh tubuh dengan tekanan tinggi.",
    description: "Jantung adalah pompa otot yang berdenyut sekitar 100.000 kali sehari untuk mengalirkan darah.",
    example: "Jantung manusia memompa sekitar 5 liter darah per menit saat istirahat, dan hingga 20 liter per menit saat olahraga berat."
  },
  {
    name: "Arteri",
    tag: ["Sistem Peredaran Darah", "Anatomi"],
    structure: "Pembuluh darah dengan dinding tebal berotot (tunika media) dan elastis, membawa darah dari jantung ke seluruh tubuh.",
    function: "Mengalirkan darah yang kaya oksigen dari jantung menuju jaringan tubuh (kecuali arteri pulmonalis).",
    correlation: "Dinding yang tebal dan elastis mampu menahan tekanan darah tinggi dari pompa jantung dan mempertahankan aliran yang stabil.",
    description: "Arteri adalah pembuluh darah yang membawa darah keluar dari jantung.",
    example: "Aorta (arteri terbesar) berdiameter sekitar 2,5 cm dan mengalirkan darah ke seluruh tubuh."
  },
  {
    name: "Vena",
    tag: ["Sistem Peredaran Darah", "Anatomi"],
    structure: "Pembuluh darah dengan dinding lebih tipis daripada arteri, memiliki katup satu arah, dan membawa darah kembali ke jantung.",
    function: "Mengembalikan darah yang miskin oksigen (kecuali vena pulmonalis) dari jaringan tubuh ke jantung.",
    correlation: "Katup di dalam vena mencegah darah mengalir balik dan membantu aliran melawan gravitasi, terutama di kaki.",
    description: "Vena adalah pembuluh darah yang membawa darah kembali ke jantung.",
    example: "Vena cava superior dan inferior adalah vena terbesar yang mengembalikan darah dari tubuh ke serambi kanan jantung."
  },
  {
    name: "Kapiler",
    tag: ["Sistem Peredaran Darah", "Anatomi"],
    structure: "Pembuluh darah terkecil dengan dinding setebal satu lapis sel endotel, menghubungkan arteri dan vena.",
    function: "Tempat terjadinya pertukaran zat (nutrisi, gas, sisa metabolisme) antara darah dan jaringan.",
    correlation: "Dinding yang sangat tipis memungkinkan difusi zat secara cepat antar darah dan sel jaringan.",
    description: "Kapiler adalah pembuluh darah yang paling banyak jumlahnya dan berperan dalam pertukaran zat.",
    example: "Total panjang seluruh kapiler dalam tubuh manusia dapat mencapai 40.000 km, cukup untuk mengelilingi Bumi sekali."
  },
  {
    name: "Eritrosit",
    tag: ["Sistem Peredaran Darah", "Sitologi"],
    structure: "Sel darah merah berbentuk cakram bikonkaf tanpa inti sel, mengandung hemoglobin dan berumur sekitar 120 hari.",
    function: "Mengangkut oksigen dari paru-paru ke seluruh tubuh dan membawa karbon dioksida dari jaringan ke paru-paru.",
    correlation: "Bentuk bikonkaf dan tidak adanya inti memperbesar luas permukaan dan ruang untuk hemoglobin, meningkatkan efisiensi transport oksigen.",
    description: "Eritrosit adalah sel darah paling banyak jumlahnya (sekitar 5 juta per mm³ darah) dan pemberi warna merah pada darah.",
    example: "Satu eritrosit mengandung sekitar 270 juta molekul hemoglobin, masing-masing dapat mengikat 4 molekul oksigen."
  },
  {
    name: "Leukosit",
    tag: ["Sistem Imun", "Sitologi"],
    structure: "Sel darah putih yang memiliki inti dan beragam bentuk (neutrofil, limfosit, monosit, eosinofil, basofil).",
    function: "Berperan dalam pertahanan tubuh melawan infeksi dan benda asing.",
    correlation: "Kemampuan bergerak bebas (diapedesis) dan bentuk yang beragam memungkinkan leukosit mencapai lokasi infeksi dan menghancurkan patogen.",
    description: "Leukosit adalah sel darah putih yang merupakan komponen utama sistem imun.",
    example: "Jumlah leukosit normal adalah 4.000–11.000 per mm³ darah; jumlahnya meningkat saat infeksi sebagai respons imun."
  },
  {
    name: "Trombosit",
    tag: ["Sistem Peredaran Darah", "Sitologi"],
    structure: "Fragmen sel tidak berinti yang berasal dari megakariosit sumsum tulang, berbentuk cakram kecil.",
    function: "Berperan dalam proses pembekuan darah (hemostasis) ketika terjadi luka pada pembuluh darah.",
    correlation: "Kemampuan trombosit menggumpal dan melepaskan faktor pembekuan memungkinkan pembentukan sumbatan yang menghentikan pendarahan.",
    description: "Trombosit adalah komponen darah yang penting untuk menghentikan pendarahan.",
    example: "Jumlah trombosit normal adalah 150.000–450.000 per mm³; jumlah rendah menyebabkan mudah memar dan sulit berhenti berdarah."
  },
  {
    name: "Hati",
    tag: ["Sistem Pencernaan", "Anatomi"],
    structure: "Organ besar berwarna coklat kemerahan yang terbagi menjadi lobus, tersusun dari hepatosit, dan terhubung dengan kantong empedu dan usus halus.",
    function: "Menghasilkan empedu untuk pencernaan lemak, mendetoksifikasi racun, menyimpan glikogen dan vitamin, serta memetabolisme protein dan lemak.",
    correlation: "Sel hepatosit yang banyak dan struktur lobulus memungkinkan hati menjalankan ratusan fungsi metabolik secara efisien.",
    description: "Hati adalah organ metabolik terbesar yang memiliki lebih dari 500 fungsi berbeda dalam tubuh.",
    example: "Hati menghasilkan sekitar 500–1.000 mL empedu per hari untuk membantu pencernaan lemak di usus halus."
  },
  {
    name: "Pankreas",
    tag: ["Sistem Pencernaan", "Endokrinologi"],
    structure: "Organ berbentuk daun yang memiliki dua bagian fungsional: eksokrin (asinus) untuk enzim pencernaan dan endokrin (pulau Langerhans) untuk hormon.",
    function: "Menghasilkan enzim pencernaan (amilase, lipase, protease) dan hormon (insulin, glukagon) untuk mengatur gula darah.",
    correlation: "Struktur dua fungsi (eksokrin dan endokrin) memungkinkan pankreas berperan dalam pencernaan sekaligus pengaturan metabolisme gula.",
    description: "Pankreas adalah kelenjar campuran yang berperan penting dalam pencernaan dan pengaturan gula darah.",
    example: "Kerusakan sel beta pulau Langerhans menyebabkan diabetes melitus tipe 1 karena produksi insulin terganggu."
  },
  {
    name: "Lambung",
    tag: ["Sistem Pencernaan", "Anatomi"],
    structure: "Organ berbentuk kantong berotot dengan dinding berlapis mukosa, otot polos, dan sel parietal serta sel chief yang mensekresikan asam klorida dan pepsinogen.",
    function: "Mencerna makanan secara mekanik dan kimiawi, terutama protein, serta membunuh bakteri dengan asam lambung.",
    correlation: "Lapisan mukus melindungi dinding lambung dari asam klorida yang sangat korosif (pH 1,5–3,5), memungkinkan pencernaan protein yang efisien tanpa merusak lambung sendiri.",
    description: "Lambung adalah organ pencernaan yang berperan sebagai tempat penyimpanan dan pencernaan awal makanan.",
    example: "Lambung orang dewasa dapat menampung sekitar 1,5 liter makanan dan mensekresikan sekitar 2 liter asam lambung per hari."
  },
  {
    name: "Usus Halus",
    tag: ["Sistem Pencernaan", "Anatomi"],
    structure: "Saluran berkelok-kelok sepanjang 6–7 meter yang terdiri dari duodenum, jejunum, dan ileum, dengan dinding berlipat-lipat dan dilapisi vili serta mikrovili.",
    function: "Menyelesaikan pencernaan kimiawi dan menyerap nutrisi (glukosa, asam amino, asam lemak, vitamin, mineral).",
    correlation: "Panjang dan lipatan vili/mikrovili memperluas permukaan penyerapan hingga 250 m², memungkinkan penyerapan nutrisi yang efisien.",
    description: "Usus halus adalah organ utama pencernaan dan penyerapan nutrisi.",
    example: "Sebagian besar nutrisi diserap di jejunum, sedangkan vitamin B12 dan garam empedu diserap di ileum."
  },
  {
    name: "Usus Besar",
    tag: ["Sistem Pencernaan", "Anatomi"],
    structure: "Saluran sepanjang sekitar 1,5 meter yang terdiri dari sekum, kolon (ascending, transversum, descending, sigmoid), dan rektum.",
    function: "Menyerap air dan elektrolit dari sisa makanan, membentuk feses, dan menjadi habitat bakteri usus yang bermanfaat.",
    correlation: "Panjang usus besar yang lebih pendek dan diameter lebih besar memungkinkan penyerapan air secara efisien serta pembentukan feses yang padat.",
    description: "Usus besar adalah organ yang mengubah sisa pencernaan menjadi feses.",
    example: "Bakteri usus besar menghasilkan vitamin K dan beberapa vitamin B yang diserap tubuh."
  },
  {
    name: "Ginjal",
    tag: ["Sistem Ekskresi", "Anatomi"],
    structure: "Organ berbentuk kacang dengan korteks luar dan medula dalam, tersusun dari jutaan nefron dan saluran pengumpul.",
    function: "Menyaring darah, mengatur keseimbangan air dan elektrolit, mengatur pH darah, dan menghasilkan hormon (eritropoietin, renin).",
    correlation: "Jutaan nefron dengan tubulus panjang memungkinkan filtrasi dan reabsorpsi selektif, menghasilkan urin yang sesuai dengan kebutuhan tubuh.",
    description: "Ginjal adalah organ ekskresi utama yang menyaring sekitar 180 liter darah per hari.",
    example: "Ginjal sehat menyaring seluruh volume darah tubuh sekitar 60 kali sehari."
  },
  {
    name: "Kulit",
    tag: ["Sistem Integumen", "Anatomi"],
    structure: "Organ terluas tubuh dengan tiga lapisan utama: epidermis (luar), dermis (tengah), dan hipodermis (bawah), dilengkapi kelenjar keringat, folikel rambut, dan pembuluh darah.",
    function: "Melindungi tubuh dari kerusakan fisik, patogen, dan sinar UV; mengatur suhu tubuh; serta berperan sebagai indra peraba.",
    correlation: "Struktur berlapis dan adanya kelenjar keringat memungkinkan kulit menjalankan fungsi proteksi sekaligus termoregulasi.",
    description: "Kulit adalah organ terbesar tubuh yang menjadi garis pertahanan pertama terhadap lingkungan.",
    example: "Kulit orang dewasa memiliki luas sekitar 1,5–2 meter persegi dan berat sekitar 4 kg."
  },
  {
    name: "Tulang",
    tag: ["Sistem Rangka", "Anatomi"],
    structure: "Jaringan keras yang terdiri dari osteosit (sel tulang), matriks kolagen, dan mineral kalsium fosfat (hidroksiapatit); bagian luar padat (kompakta) dan bagian dalam berongga (spons).",
    function: "Menopang tubuh, melindungi organ vital, tempat melekatnya otot, serta menyimpan mineral (kalsium, fosfor) dan memproduksi sel darah.",
    correlation: "Matriks keras dari kalsium fosfat memberi kekuatan, sedangkan kolagen memberi fleksibilitas, sehingga tulang kuat namun tidak rapuh.",
    description: "Tulang adalah organ hidup yang terus mengalami remodeling sepanjang hidup.",
    example: "Tulang paha (femur) manusia dapat menahan beban hingga 30 kali berat tubuh sebelum patah."
  },
  {
    name: "Otot Polos",
    tag: ["Sistem Otot", "Anatomi"],
    structure: "Jaringan otot tidak lurik dengan sel berbentuk spindel dan berinti satu, ditemukan pada dinding organ dalam seperti lambung, usus, dan pembuluh darah.",
    function: "Melakukan gerakan involunter (tidak sadar) seperti kontraksi organ pencernaan (peristaltik) dan penyempitan pembuluh darah.",
    correlation: "Struktur sel yang tidak lurik dan bekerja di luar kendali sadar memungkinkan organ dalam bergerak tanpa perlu dipikirkan.",
    description: "Otot polos adalah otot yang bekerja secara otomatis dan tidak lelah.",
    example: "Gerakan peristaltik usus yang mendorong makanan dicapai melalui kontraksi otot polos yang tidak disadari."
  },
  {
    name: "Otot Lurik",
    tag: ["Sistem Otot", "Anatomi"],
    structure: "Jaringan otot dengan serat lurik (bergaris-garis) yang tersusun dari sarkomer, berinti banyak, dan melekat pada tulang melalui tendon.",
    function: "Melakukan gerakan volunter (sadar) seperti berjalan, mengangkat, dan berbicara.",
    correlation: "Sarkomer yang tersusun teratur menghasilkan pola lurik dan memungkinkan kontraksi cepat serta kuat untuk gerakan yang dikendalikan.",
    description: "Otot lurik (otot rangka) adalah otot yang bekerja di bawah kendali sadar.",
    example: "Otot bisep dan trisep di lengan atas adalah contoh otot lurik yang bekerja berlawanan untuk menggerakkan lengan."
  },
  {
    name: "Otot Jantung",
    tag: ["Sistem Otot", "Anatomi"],
    structure: "Jaringan otot lurik bercabang dengan inti satu atau dua, memiliki diskus interkalaris yang menghubungkan sel-sel secara listrik.",
    function: "Memompa darah ke seluruh tubuh secara terus-menerus tanpa henti sepanjang hidup.",
    correlation: "Diskus interkalaris memungkinkan sel-sel otot jantung berkontraksi secara sinkron sebagai satu unit fungsional, menghasilkan denyut yang efisien.",
    description: "Otot jantung adalah otot istimewa yang bekerja involunter namun memiliki struktur lurik.",
    example: "Otot jantung berkontraksi sekitar 100.000 kali sehari tanpa henti sepanjang hidup manusia."
  },
  {
    name: "Dinding Sel",
    tag: ["Biologi Sel", "Fisiologi Tumbuhan"],
    structure: "Lapisan kaku di luar membran sel tumbuhan yang tersusun dari selulosa (pada tumbuhan), peptidoglikan (bakteri), atau kitin (jamur).",
    function: "Memberi bentuk dan kekakuan pada sel, melindungi dari tekanan osmotik berlebih, dan menjadi barier terhadap patogen.",
    correlation: "Struktur selulosa yang kuat memungkinkan sel tumbuhan menahan tekanan turgor tinggi tanpa pecah, sehingga tumbuhan dapat berdiri tegak.",
    description: "Dinding sel adalah struktur khas sel tumbuhan, jamur, dan bakteri yang tidak dimiliki sel hewan.",
    example: "Ketika tumbuhan kekurangan air, tekanan turgor menurun dan dinding sel tidak lagi ditopang, menyebabkan tumbuhan layu."
  },
  {
    name: "Membran Sel",
    tag: ["Biologi Sel", "Organel"],
    structure: "Lapisan ganda fosfolipid dengan protein terbenam (model fluida mosaik), bersifat semipermeabel.",
    function: "Mengatur lalu lintas zat masuk dan keluar sel, serta menerima sinyal dari lingkungan luar.",
    correlation: "Sifat semipermeabel memungkinkan seleksi zat yang masuk, sementara protein membran berfungsi sebagai transporter dan reseptor.",
    description: "Membran sel adalah pelindung sekaligus gerbang komunikasi antara sel dan lingkungannya.",
    example: "Membran sel mengizinkan oksigen masuk tetapi menahan ion natrium yang konsentrasinya harus diatur ketat."
  },
  {
    name: "Nukleus",
    tag: ["Biologi Sel", "Organel"],
    structure: "Organel terbesar dalam sel eukariotik, terbungkus membran ganda (selubung nukleus) dengan pori-pori nukleus, berisi DNA dan nukleolus.",
    function: "Menyimpan informasi genetik (DNA), mengatur aktivitas sel, dan menjadi tempat sintesis RNA (transkripsi).",
    correlation: "Pori-pori nukleus mengatur lalu lintas molekul (seperti mRNA) antara nukleus dan sitoplasma, memungkinkan komunikasi dan ekspresi gen.",
    description: "Nukleus dijuluki 'pusat komando' sel karena perannya dalam menyimpan dan mengatur informasi genetik.",
    example: "Nukleolus di dalam nukleus adalah tempat sintesis rRNA dan perakitan ribosom."
  },
  {
    name: "Ribosom",
    tag: ["Biologi Sel", "Organel"],
    structure: "Struktur tanpa membran yang tersusun dari rRNA dan protein, terdiri dari subunit besar dan kecil, ada yang bebas di sitoplasma dan ada yang menempel pada RE kasar.",
    function: "Tempat sintesis protein (translasi), menerjemahkan kode mRNA menjadi rantai asam amino.",
    correlation: "Kemampuan ribosom bebas menghasilkan protein untuk sitoplasma dan ribosom terikat untuk protein sekresi memungkinkan pembagian fungsi sesuai kebutuhan sel.",
    description: "Ribosom adalah mesin sintesis protein yang ditemukan pada semua sel hidup.",
    example: "Satu sel bakteri dapat memiliki lebih dari 20.000 ribosom, dan sel hati manusia memiliki jutaan ribosom."
  },
  {
    name: "Retikulum Endoplasma (RE)",
    tag: ["Biologi Sel", "Organel"],
    structure: "Jaringan membran berlipat-lipat yang terbagi menjadi RE kasar (bertabur ribosom) dan RE halus (tanpa ribosom).",
    function: "RE kasar: sintesis protein sekretori dan membran; RE halus: sintesis lipid, detoksifikasi, dan penyimpanan kalsium.",
    correlation: "Luas permukaan membran yang besar memungkinkan ribosom menempel dalam jumlah banyak (RE kasar) dan enzim detoksifikasi bekerja efisien (RE halus).",
    description: "Retikulum endoplasma adalah pabrik dan sistem transportasi internal sel.",
    example: "Sel hati memiliki RE halus yang sangat berkembang untuk mendetoksifikasi obat-obatan dan racun."
  },
  {
    name: "Aparatus Golgi",
    tag: ["Biologi Sel", "Organel"],
    structure: "Tumpukan kantung membran pipih (sisterna) yang tidak bertabur ribosom, dengan vesikel kecil di sekitarnya.",
    function: "Memodifikasi, menyortir, dan mengemas protein serta lipid yang akan disekresikan atau dikirim ke organel lain.",
    correlation: "Struktur bertumpuk dengan dua sisi (cis dan trans) memungkinkan pemrosesan bertahap protein sebelum dikirim ke tujuan akhir.",
    description: "Aparatus Golgi adalah pusat pemrosesan dan pengiriman paket sel (protein dan lipid).",
    example: "Protein yang akan disekresikan seperti insulin melewati Golgi untuk dimodifikasi sebelum dikemas dalam vesikel sekretori."
  },
  {
    name: "Lisosom",
    tag: ["Biologi Sel", "Organel"],
    structure: "Vesikel bermembran tunggal yang mengandung enzim hidrolitik (lipase, protease, nuklease, karbohidrase) dengan pH internal sekitar 4,5–5.",
    function: "Mencerna makromolekul, mendaur ulang organel rusak (autofagi), dan membunuh patogen yang difagositosis.",
    correlation: "pH asam optimal untuk enzim hidrolitik memungkinkan pencernaan yang efisien, sementara membran melindungi sitoplasma dari enzim yang merusak.",
    description: "Lisosom adalah 'sistem pencernaan' sel yang mendaur ulang komponen yang tidak berguna.",
    example: "Lisosom pada makrofag mencerna bakteri yang difagositosis menjadi komponen yang dapat didaur ulang."
  },
  {
    name: "Peroksisom",
    tag: ["Biologi Sel", "Organel"],
    structure: "Vesikel kecil bermembran tunggal yang mengandung enzim oksidatif seperti katalase dan oksidase.",
    function: "Mendetoksifikasi hidrogen peroksida ($H_2O_2$) menjadi air dan oksigen, serta memecah asam lemak rantai panjang.",
    correlation: "Enzim katalase melindungi sel dari kerusakan oksidatif yang disebabkan oleh hidrogen peroksida yang diproduksi dalam metabolisme.",
    description: "Peroksisom adalah organel yang berperan dalam detoksifikasi dan metabolisme lipid.",
    example: "Peroksisom di hati dan ginjal menetralkan alkohol dan senyawa berbahaya lainnya."
  },
  {
    name: "Vakuola",
    tag: ["Biologi Sel", "Fisiologi Tumbuhan"],
    structure: "Organel bermembran (tonoplas) yang berisi cairan, pada sel tumbuhan berukuran sangat besar dan mendominasi volume sel.",
    function: "Menyimpan air, nutrisi, pigmen, dan zat sisa; mempertahankan tekanan turgor untuk mendukung kekakuan sel tumbuhan.",
    correlation: "Volume vakuola yang besar memungkinkan penyerapan air dalam jumlah banyak, menciptakan tekanan turgor yang menopang tumbuhan.",
    description: "Vakuola pada tumbuhan dapat menempati hingga 90% volume sel dan berperan penting dalam pertumbuhan.",
    example: "Kelopak bunga berwarna merah cerah karena pigmen antosianin yang tersimpan di dalam vakuola."
  },
  {
    name: "Sentriol",
    tag: ["Biologi Sel", "Organel"],
    structure: "Struktur silindris yang tersusun dari mikrotubulus (9 triplet), berpasangan sebagai sentrosom di dekat nukleus sel hewan.",
    function: "Berperan dalam pembentukan benang spindel selama pembelahan sel dan pembentukan silia serta flagela.",
    correlation: "Kemampuan sentriol membentuk mikrotubulus memungkinkan pergerakan kromosom selama mitosis berlangsung teratur.",
    description: "Sentriol adalah organel khas sel hewan yang membantu pembelahan sel.",
    example: "Sebelum mitosis, sentrosom menduplikasi diri dan bergerak ke kutub berlawanan untuk membentuk benang spindel."
  },
  {
    name: "Kromosom",
    tag: ["Genetika", "Biologi Sel"],
    structure: "Struktur berbentuk benang yang tersusun dari DNA dan protein histon, terdiri dari dua kromatid saudara yang dihubungkan oleh sentromer.",
    function: "Membawa dan mewariskan informasi genetik dari satu generasi ke generasi berikutnya.",
    correlation: "Kondensasi DNA menjadi kromosom memungkinkan DNA yang panjang (2 meter per sel) untuk dikemas dalam inti sel yang sangat kecil.",
    description: "Kromosom adalah unit pewarisan sifat yang memastikan informasi genetik tersimpan dan terdistribusi dengan benar.",
    example: "Sel manusia normal memiliki 46 kromosom (23 pasang), sedangkan sel kelamin memiliki 23 kromosom."
  },
  {
    name: "Flagela",
    tag: ["Biologi Sel", "Mikrobiologi"],
    structure: "Struktur panjang seperti cambuk yang tersusun dari protein flagelin (bakteri) atau mikrotubulus (eukariotik), digunakan untuk bergerak.",
    function: "Memungkinkan pergerakan sel dalam medium cair, seperti pada sperma atau bakteri.",
    correlation: "Kemampuan flagela berputar atau berdenyut memungkinkan sel mencapai lingkungan yang menguntungkan atau menghindari kondisi buruk.",
    description: "Flagela adalah organel gerak yang memungkinkan sel bergerak aktif.",
    example: "Sperma manusia menggunakan flagela untuk berenang menuju sel telur, sedangkan *E. coli* menggunakan flagela untuk bergerak menuju nutrisi."
  },
  {
    name: "Silia",
    tag: ["Biologi Sel", "Anatomi"],
    structure: "Struktur rambut halus pendek yang tersusun dari mikrotubulus (9+2), ditemukan pada permukaan banyak sel eukariotik.",
    function: "Menggerakkan zat di sepanjang permukaan sel atau membantu pergerakan sel itu sendiri.",
    correlation: "Gerakan silia yang terkoordinasi seperti gelombang memungkinkan pemindahan lendir, debu, atau sel telur secara efisien.",
    description: "Silia adalah organel gerak yang lebih pendek dari flagela dan biasanya berjumlah banyak.",
    example: "Silia pada saluran napas menyapu lendir dan debu keluar dari paru-paru, melindungi sistem pernapasan dari infeksi."
  },
  {
    name: "Mata",
    tag: ["Sistem Indra", "Anatomi"],
    structure: "Organ penglihatan yang terdiri dari kornea, lensa, retina (dengan sel batang dan kerucut), serta saraf optik.",
    function: "Menerima dan mengubah cahaya menjadi sinyal listrik yang dikirim ke otak untuk diinterpretasikan sebagai gambar.",
    correlation: "Lensa memfokuskan cahaya ke retina, di mana fotoreseptor mengubah energi cahaya menjadi impuls saraf yang ditransmisikan ke otak.",
    description: "Mata adalah organ indra yang memungkinkan penglihatan melalui konversi cahaya menjadi sinyal saraf.",
    example: "Retina manusia mengandung sekitar 120 juta sel batang (untuk cahaya redup) dan 6 juta sel kerucut (untuk warna)."
  },
  {
    name: "Telinga",
    tag: ["Sistem Indra", "Anatomi"],
    structure: "Organ pendengaran yang terdiri dari telinga luar (pinna, saluran pendengaran), telinga tengah (tulang pendengaran: maleus, inkus, stapes), dan telinga dalam (koklea, organ Corti).",
    function: "Menerima gelombang suara, mengubahnya menjadi getaran mekanik, lalu menjadi sinyal listrik untuk didengar.",
    correlation: "Tiga tulang pendengaran yang kecil memperkuat getaran suara sebelum mencapai koklea, memungkinkan deteksi suara lemah dengan efisien.",
    description: "Telinga adalah organ yang mengubah gelombang suara menjadi sinyal saraf yang dapat dipahami otak.",
    example: "Telinga manusia dapat mendengar frekuensi antara 20 Hz hingga 20.000 Hz, menurun seiring bertambahnya usia."
  },
  {
    name: "Lidah",
    tag: ["Sistem Indra", "Anatomi"],
    structure: "Otot yang dilapisi membran mukosa dengan papila pengecap (taste buds), juga dilengkapi reseptor sentuhan dan suhu.",
    function: "Merasakan rasa (manis, asam, asin, pahit, umami), membantu mengunyah, menelan, dan berbicara.",
    correlation: "Papila pada lidah mengandung reseptor yang mendeteksi molekul rasa dalam makanan, memungkinkan otak mengidentifikasi jenis makanan.",
    description: "Lidah adalah organ indra pengecap yang juga berperan dalam pencernaan dan komunikasi.",
    example: "Lidah manusia memiliki sekitar 10.000 taste buds yang beregenerasi setiap 10–14 hari."
  },
  {
    name: "Hidung",
    tag: ["Sistem Indra", "Anatomi"],
    structure: "Organ penciuman yang dilapisi epitel olfaktori di bagian atas rongga hidung, mengandung reseptor penciuman dan silia.",
    function: "Mendeteksi molekul bau di udara, menghangatkan dan melembapkan udara pernapasan, serta menyaring partikel.",
    correlation: "Silia pada epitel olfaktori memperluas area penerimaan molekul bau, meningkatkan sensitivitas penciuman.",
    description: "Hidung adalah organ indra penciuman yang juga berperan dalam sistem pernapasan.",
    example: "Manusia dapat membedakan lebih dari 10.000 bau berbeda melalui reseptor olfaktori di hidung."
  },
  {
    name: "Akar",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Organ tumbuhan yang biasanya berada di bawah tanah, terdiri dari epidermis, korteks, endodermis, dan silinder pusat (xilem dan floem), dilengkapi rambut akar.",
    function: "Menyerap air dan mineral dari tanah, menopang tumbuhan, dan menyimpan cadangan makanan.",
    correlation: "Rambut akar memperluas area penyerapan air dan mineral, sementara xilem mengangkut zat tersebut ke seluruh tubuh tumbuhan.",
    description: "Akar adalah organ penyerapan utama tumbuhan yang menopang kehidupan di darat.",
    example: "Satu tanaman jagung dapat memiliki total panjang akar hingga 2 meter, dengan jutaan rambut akar yang memperluas area penyerapan."
  },
  {
    name: "Batang",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Organ tumbuhan yang tersusun dari jaringan epidermis, korteks, xilem, dan floem, pada tumbuhan berkayu memiliki lingkaran tahun.",
    function: "Menyokong daun dan bunga, mengangkut air dan mineral (xilem) serta hasil fotosintesis (floem), dan menyimpan cadangan makanan.",
    correlation: "Berkas pengangkut (xilem dan floem) yang tersusun sepanjang batang memungkinkan transportasi zat dari akar ke daun dan sebaliknya.",
    description: "Batang adalah organ penghubung antara akar dan daun yang menjadi saluran transportasi tumbuhan.",
    example: "Batang pohon kelapa dapat tumbuh hingga 30 meter, dengan xilem mengangkut air dari akar ke daun di puncak."
  },
  {
    name: "Daun",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Organ tumbuhan pipih yang tersusun dari epidermis atas dan bawah, mesofil (jaringan palisade dan spons), serta berkas pengangkut (tulang daun), dilengkapi stomata.",
    function: "Tempat utama fotosintesis, transpirasi, dan pertukaran gas melalui stomata.",
    correlation: "Bentuk pipih dan tipis memperluas area penangkapan cahaya, sementara stomata mengatur pertukaran gas dan kehilangan air.",
    description: "Daun adalah pabrik makanan tumbuhan tempat fotosintesis berlangsung.",
    example: "Satu daun dapat mengandung jutaan kloroplas di sel mesofilnya, memungkinkan penangkapan cahaya maksimal."
  },
  {
    name: "Bunga",
    tag: ["Fisiologi Tumbuhan", "Reproduksi Tumbuhan"],
    structure: "Organ reproduksi tumbuhan yang terdiri dari kelopak (sepal), mahkota (petal), benang sari (stamen: anter dan filamen), dan putik (pistil: stigma, stil, dan ovarium).",
    function: "Menghasilkan gamet (serbuk sari dan sel telur) serta menjadi tempat terjadinya penyerbukan dan pembuahan.",
    correlation: "Warna dan aroma bunga menarik penyerbuk, sementara struktur benang sari dan putik memfasilitasi transfer serbuk sari dan pembuahan.",
    description: "Bunga adalah organ reproduksi tumbuhan berbunga yang memastikan kelangsungan generasi.",
    example: "Bunga matahari memiliki ribuan bunga kecil (floret) yang tersusun dalam satu bunga besar untuk menarik lebah dan kupu-kupu."
  },
  {
    name: "Stomata",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Pori kecil pada epidermis daun yang dikelilingi oleh dua sel penjaga (guard cells) yang dapat membuka dan menutup.",
    function: "Mengatur pertukaran gas ($CO_2$ masuk, $O_2$ keluar) dan transpirasi (kehilangan air) pada tumbuhan.",
    correlation: "Kemampuan sel penjaga mengubah bentuk untuk membuka/menutup stomata memungkinkan tumbuhan mengoptimalkan fotosintesis sekaligus menghemat air.",
    description: "Stomata adalah pori-pori kecil di daun yang menjadi gerbang pertukaran gas tumbuhan.",
    example: "Pada siang hari yang panas, stomata menutup untuk mengurangi kehilangan air, meskipun ini juga menghambat masuknya $CO_2$."
  },
  {
    name: "Xilem",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Jaringan pengangkut yang terdiri dari trakeid dan pembuluh kayu (trakea), tersusun dari sel-sel mati berdinding tebal (lignin).",
    function: "Mengangkut air dan mineral dari akar ke seluruh bagian tumbuhan, terutama daun.",
    correlation: "Dinding sel yang berlignin dan sel-sel mati berongga memungkinkan pengangkutan air secara efisien di bawah tekanan negatif dari transpirasi.",
    description: "Xilem adalah sistem pipa air alami tumbuhan yang mengangkut air dari akar ke pucuk.",
    example: "Pada pohon tinggi seperti sequoia (100 m), xilem mengangkut air melawan gravitasi dari akar hingga ke daun tertinggi."
  },
  {
    name: "Floem",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Jaringan pengangkut yang terdiri dari sel pengiring dan tabung tapis (sieve tube elements) yang masih hidup tetapi tanpa inti pada tahap matang.",
    function: "Mengangkut hasil fotosintesis (glukosa, sukrosa) dari daun ke bagian tumbuhan yang membutuhkan, termasuk akar dan buah.",
    correlation: "Sel pengiring yang memiliki inti mendukung metabolisme tabung tapis yang tidak berinti, memungkinkan pengangkutan gula dua arah.",
    description: "Floem adalah sistem distribusi makanan tumbuhan yang mengalirkan hasil fotosintesis.",
    example: "Pada musim semi, floem mengangkut gula dari akar (cadangan) ke tunas yang sedang tumbuh."
  },
  {
    name: "Rambut Akar",
    tag: ["Fisiologi Tumbuhan", "Anatomi Tumbuhan"],
    structure: "Tonjolan memanjang dari sel epidermis akar yang sangat halus dan tipis, hanya terdiri dari satu sel.",
    function: "Memperluas area permukaan akar untuk menyerap air dan mineral dari tanah secara efisien.",
    correlation: "Permukaan yang luas dari jutaan rambut akar memungkinkan penyerapan air dan mineral dalam jumlah besar untuk kebutuhan tumbuhan.",
    description: "Rambut akar adalah adaptasi akar untuk memaksimalkan penyerapan air dan nutrisi.",
    example: "Satu tanaman gandum dapat memiliki lebih dari 10 miliar rambut akar, menyediakan area penyerapan yang sangat besar."
  }
];
