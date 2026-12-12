var data = [
  {
    name: "Atom",
    definition: "Unit terkecil penyusun materi yang masih memiliki sifat kimia dari suatu unsur.",
    description: "Atom terdiri dari inti atom yang padat dan bermuatan positif (berisi proton dan neutron) serta awan elektron bermuatan negatif yang mengelilinginya. Atom bersifat netral secara listrik karena jumlah proton sama dengan jumlah elektron. Ukuran atom sangat kecil, sekitar $10^{-10}$ meter. Konsep atom telah ada sejak zaman Yunani kuno, tetapi model atom modern didasarkan pada mekanika kuantum."
  },
  {
    name: "Molekul",
    definition: "Gabungan dua atau lebih atom yang terikat secara kimia satu sama lain.",
    description: "Molekul dapat terdiri dari atom-atom dari unsur yang sama (seperti $O_2$ atau $N_2$) atau dari unsur yang berbeda (seperti $H_2O$ atau $CO_2$). Ikatan yang menyatukan atom-atom dalam molekul umumnya adalah ikatan kovalen. Molekul adalah unit terkecil dari suatu senyawa yang masih mempertahankan sifat kimia senyawa tersebut."
  },
  {
    name: "Ion",
    definition: "Atom atau molekul yang memiliki muatan listrik karena kehilangan atau mendapatkan elektron.",
    description: "Ion bermuatan positif disebut kation (karena kehilangan elektron), sedangkan ion bermuatan negatif disebut anion (karena mendapatkan elektron). Contoh: atom natrium ($Na$) kehilangan satu elektron menjadi ion $Na^+$, sedangkan atom klorin ($Cl$) mendapatkan satu elektron menjadi ion $Cl^-$. Ion-ion ini kemudian dapat saling tarik-menarik membentuk ikatan ionik."
  },
  {
    name: "Mol",
    definition: "Satuan jumlah zat dalam Sistem Internasional (SI) yang menyatakan jumlah partikel elementer (atom, molekul, ion) sebanyak bilangan Avogadro.",
    description: "Satu mol zat mengandung tepat $6{,}022 \\times 10^{23}$ partikel (bilangan Avogadro, $N_A$). Konsep mol sangat penting dalam stoikiometri karena memungkinkan kita menghubungkan massa zat (dalam gram) dengan jumlah partikelnya. Massa satu mol suatu zat (massa molar) sama dengan massa atom relatif atau massa molekul relatif zat tersebut dalam gram."
  },
  {
    name: "Massa Molar",
    definition: "Massa dari satu mol suatu zat, dinyatakan dalam gram per mol (g/mol).",
    description: "Massa molar ($M$) adalah jembatan antara massa makroskopis zat dengan jumlah partikel mikroskopisnya. Misalnya, massa molar air ($H_2O$) adalah sekitar $18$ g/mol, yang berarti $1$ mol air memiliki massa $18$ gram dan mengandung $6{,}022 \\times 10^{23}$ molekul air. Massa molar dihitung dengan menjumlahkan massa atom relatif (Ar) dari semua atom dalam rumus kimia."
  },
  {
    name: "Konfigurasi Elektron",
    definition: "Susunan distribusi elektron dalam orbital-orbital atom atau ion.",
    description: "Konfigurasi elektron mengikuti tiga aturan utama: prinsip Aufbau (pengisian orbital dari energi terendah ke tertinggi), larangan Pauli (maksimal dua elektron per orbital dengan spin berlawanan), dan aturan Hund (elektron mengisi orbital setara secara tunggal terlebih dahulu sebelum berpasangan). Contoh: atom karbon ($Z = 6$) memiliki konfigurasi $1s^2\\ 2s^2\\ 2p^2$. Konfigurasi elektron menentukan posisi unsur dalam tabel periodik dan sifat kimianya."
  },
  {
    name: "Ikatan Kovalen",
    definition: "Ikatan kimia yang terbentuk akibat pemakaian bersama pasangan elektron antara dua atom.",
    description: "Ikatan kovalen biasanya terjadi antara atom-atom nonlogam. Dengan berbagi elektron, kedua atom dapat mencapai konfigurasi elektron yang stabil (seperti gas mulia). Ikatan kovalen dapat berupa ikatan tunggal (satu pasangan elektron), ikatan rangkap dua, atau ikatan rangkap tiga. Contoh: molekul hidrogen ($H_2$) memiliki satu ikatan kovalen tunggal, sedangkan molekul nitrogen ($N_2$) memiliki ikatan kovalen rangkap tiga."
  },
  {
    name: "Ikatan Kovalen Polar",
    definition: "Ikatan kovalen di mana pasangan elektron yang dipakai bersama tertarik lebih kuat ke salah satu atom karena perbedaan elektronegativitas, sehingga menimbulkan dipol listrik.",
    description: "Ikatan kovalen polar terjadi antara dua atom dengan perbedaan elektronegativitas sedang (sekitar $0{,}4$ sampai $1{,}7$ pada skala Pauling). Atom yang lebih elektronegatif mendapat muatan parsial negatif ($\\delta^-$), sedangkan atom yang kurang elektronegatif mendapat muatan parsial positif ($\\delta^+$). Contoh: molekul $HCl$ memiliki ikatan kovalen polar karena $Cl$ lebih elektronegatif daripada $H$. Jika perbedaan elektronegativitas sangat kecil ($< 0{,}4$), ikatan bersifat nonpolar; jika sangat besar ($> 1{,}7$), ikatan menjadi ionik."
  },
  {
    name: "Ikatan Ion",
    definition: "Ikatan kimia yang terbentuk akibat gaya tarik-menarik elektrostatik antara ion positif (kation) dan ion negatif (anion).",
    description: "Ikatan ion biasanya terbentuk antara logam dan nonlogam. Atom logam cenderung melepaskan elektron (membentuk kation), sedangkan atom nonlogam cenderung menerima elektron (membentuk anion). Contoh yang paling umum adalah garam dapur ($NaCl$), di mana natrium ($Na^+$) dan klorin ($Cl^-$) saling tarik-menarik membentuk kisi kristal yang kuat dengan titik leleh tinggi."
  },
  {
    name: "Ikatan Logam",
    definition: "Ikatan kimia yang terbentuk akibat gaya tarik-menarik antara kation logam yang tersusun rapi dengan lautan elektron yang bergerak bebas di sekitarnya.",
    description: "Dalam logam, elektron valensi tidak terikat pada atom tertentu, melainkan bergerak bebas di seluruh kisi kristal logam (lautan elektron). Ikatan logam menjelaskan sifat-sifat khas logam, seperti konduktivitas listrik dan panas yang tinggi, sifat ulet (dapat ditempa), serta kilau logam yang khas."
  },
  {
    name: "Ikatan Hidrogen",
    definition: "Gaya tarik-menarik antarmolekul yang relatif kuat antara atom hidrogen yang terikat pada atom elektronegatif (seperti N, O, F) dengan pasangan elektron bebas pada atom elektronegatif lain.",
    description: "Ikatan hidrogen jauh lebih lemah daripada ikatan kovalen atau ionik, tetapi lebih kuat daripada gaya Van der Waals. Ikatan ini bertanggung jawab atas banyak sifat unik air, seperti titik didihnya yang sangat tinggi untuk molekul sekecil itu. Ikatan hidrogen juga penting dalam struktur DNA (pasangan basa) dan pelipatan protein."
  },
  {
    name: "Gaya Van der Waals",
    definition: "Gaya tarik-menarik antarmolekul yang relatif lemah dan bersifat sementara, yang terjadi karena fluktuasi distribusi elektron.",
    description: "Gaya Van der Waals mencakup gaya dipol-dipol (antara molekul polar) dan gaya dispersi London (antara molekul nonpolar karena fluktuasi elektron). Meskipun lemah, gaya ini sangat penting dalam menentukan sifat fisik zat, seperti titik didih dan kelarutan. Misalnya, gas mulia dapat dicairkan pada suhu rendah karena adanya gaya dispersi London."
  },
  {
    name: "Elektronegativitas",
    definition: "Ukuran kecenderungan suatu atom untuk menarik pasangan elektron dalam suatu ikatan kimia.",
    description: "Skala elektronegativitas yang paling banyak digunakan adalah skala Pauling, dengan fluorin (F) sebagai unsur paling elektronegatif (nilai $4{,}0$). Perbedaan elektronegativitas antara dua atom menentukan jenis ikatan yang terbentuk: perbedaan sangat kecil menghasilkan ikatan kovalen nonpolar, perbedaan sedang menghasilkan ikatan kovalen polar, dan perbedaan besar menghasilkan ikatan ionik."
  },
  {
    name: "Katalis",
    definition: "Zat yang mempercepat laju reaksi kimia tanpa ikut terpakai atau berubah secara permanen dalam reaksi tersebut.",
    description: "Katalis bekerja dengan menyediakan jalur reaksi alternatif yang memiliki energi aktivasi lebih rendah, sehingga lebih banyak molekul reaktan yang memiliki energi cukup untuk bereaksi. Katalis tidak mengubah posisi kesetimbangan, hanya mempercepat tercapainya kesetimbangan. Dalam tubuh manusia, enzim bertindak sebagai katalis biologis yang sangat efisien."
  },
  {
    name: "Energi Aktivasi",
    definition: "Energi minimum yang dibutuhkan oleh molekul-molekul reaktan agar dapat bereaksi dan membentuk produk.",
    description: "Energi aktivasi ($E_a$) adalah 'rintangan energi' yang harus dilewati agar reaksi kimia dapat terjadi. Jika molekul bertumbukan dengan energi kinetik yang lebih kecil dari $E_a$, tumbukan tersebut tidak akan menghasilkan reaksi. Katalis dapat menurunkan energi aktivasi ini, sehingga reaksi berlangsung lebih cepat pada suhu yang sama. Hubungan antara laju reaksi dan energi aktivasi dinyatakan dalam persamaan Arrhenius."
  },
  {
    name: "Entalpi",
    definition: "Besaran termodinamika yang menyatakan jumlah energi internal sistem ditambah kerja aliran (tekanan dikali volume), dinyatakan sebagai $H = U + PV$.",
    description: "Entalpi ($H$) menggabungkan energi internal ($U$) dengan kerja aliran ($PV$). Karena nilainya sulit diukur secara absolut, yang biasanya diukur adalah perubahan entalpi ($\\Delta H$). Reaksi eksotermik melepaskan kalor ke lingkungan ($\\Delta H < 0$), sedangkan reaksi endotermik menyerap kalor dari lingkungan ($\\Delta H > 0$). Perubahan entalpi standar pembentukan ($\\Delta H_f^\\circ$) adalah perubahan entalpi ketika satu mol senyawa terbentuk dari unsur-unsurnya dalam keadaan standar."
  },
  {
    name: "Entropi",
    definition: "Ukuran tingkat ketidakteraturan, keacakan, atau penyebaran energi dalam suatu sistem termodinamika.",
    description: "Entropi ($S$) adalah besaran termodinamika yang dilambangkan dengan $\\Delta S$ untuk perubahannya. Hukum II Termodinamika menyatakan bahwa entropi total alam semesta (sistem + lingkungan) selalu meningkat dalam proses spontan. Dalam kimia, reaksi yang menghasilkan lebih banyak molekul gas cenderung memiliki peningkatan entropi karena gas lebih tidak teratur daripada cairan atau padatan."
  },
  {
    name: "Energi Bebas Gibbs",
    definition: "Besaran termodinamika yang menentukan apakah suatu reaksi akan berlangsung secara spontan pada suhu dan tekanan konstan.",
    description: "Energi bebas Gibbs ($G$) menggabungkan entalpi dan entropi: $\\Delta G = \\Delta H - T\\Delta S$. Jika $\\Delta G < 0$, reaksi berlangsung spontan (eksergonik). Jika $\\Delta G > 0$, reaksi tidak spontan (endergonik). Jika $\\Delta G = 0$, sistem berada dalam kesetimbangan. Konsep ini sangat penting dalam memahami arah reaksi kimia dan proses biologis."
  },
  {
    name: "Kesetimbangan Kimia",
    definition: "Keadaan di mana laju reaksi maju sama dengan laju reaksi balik, sehingga konsentrasi semua reaktan dan produk tetap konstan seiring waktu.",
    description: "Kesetimbangan kimia bersifat dinamis, artinya reaksi terus berlangsung dalam kedua arah dengan kecepatan yang sama. Keadaan ini dinyatakan dengan konstanta kesetimbangan ($K$), yang bergantung pada suhu. Prinsip Le Chatelier menjelaskan bagaimana sistem yang setimbang merespons gangguan seperti perubahan konsentrasi, tekanan, atau suhu."
  },
  {
    name: "Asam",
    definition: "Zat yang dapat menyumbangkan proton (ion hidrogen, $H^+$) kepada zat lain, atau menerima pasangan elektron.",
    description: "Menurut teori Arrhenius, asam adalah zat yang menghasilkan ion $H^+$ dalam air. Menurut teori Brønsted-Lowry, asam adalah donor proton. Menurut teori Lewis, asam adalah akseptor pasangan elektron. Asam kuat terionisasi sempurna dalam air (seperti $HCl$), sedangkan asam lemah hanya terionisasi sebagian (seperti asam asetat, $CH_3COOH$)."
  },
  {
    name: "Basa",
    definition: "Zat yang dapat menerima proton (ion hidrogen, $H^+$) dari zat lain, atau menyumbangkan pasangan elektron.",
    description: "Menurut teori Arrhenius, basa adalah zat yang menghasilkan ion hidroksida ($OH^-$) dalam air. Menurut teori Brønsted-Lowry, basa adalah akseptor proton. Menurut teori Lewis, basa adalah donor pasangan elektron. Basa kuat seperti natrium hidroksida ($NaOH$) terionisasi sempurna dalam air, sedangkan basa lemah seperti amonia ($NH_3$) hanya terionisasi sebagian."
  },
  {
    name: "pH",
    definition: "Ukuran keasaman atau kebasaan suatu larutan, yang didefinisikan sebagai negatif logaritma basis 10 dari konsentrasi ion hidrogen.",
    description: "Skala pH berkisar dari $0$ hingga $14$ pada suhu kamar. Larutan dengan pH $< 7$ bersifat asam, pH $= 7$ netral (seperti air murni), dan pH $> 7$ bersifat basa. Rumusnya adalah $pH = -\\log[H^+]$. Perubahan satu satuan pH berarti perubahan konsentrasi ion $H^+$ sebesar sepuluh kali lipat. pH sangat penting dalam biologi, kimia lingkungan, dan industri."
  },
  {
    name: "Larutan Penyangga (Buffer)",
    definition: "Larutan yang dapat mempertahankan pH-nya relatif konstan meskipun ditambahkan sedikit asam atau basa kuat.",
    description: "Larutan penyangga biasanya terdiri dari campuran asam lemah dengan basa konjugasinya, atau basa lemah dengan asam konjugasinya. Contoh: campuran asam asetat ($CH_3COOH$) dan natrium asetat ($CH_3COONa$). Penyangga bekerja dengan menetralkan asam atau basa yang ditambahkan, sehingga perubahan pH sangat kecil. Sistem penyangga sangat penting dalam darah manusia untuk menjaga pH sekitar $7{,}4$."
  },
  {
    name: "Titrasi",
    definition: "Teknik analisis kuantitatif untuk menentukan konsentrasi suatu larutan dengan mereaksikannya dengan larutan lain yang konsentrasinya diketahui secara pasti.",
    description: "Dalam titrasi, larutan yang konsentrasinya diketahui (titran) ditambahkan secara perlahan ke larutan yang akan dianalisis (analit) hingga mencapai titik ekuivalen, yaitu titik di mana jumlah mol titran setara dengan jumlah mol analit. Titik akhir titrasi biasanya ditandai dengan perubahan warna indikator. Titrasi asam-basa adalah jenis titrasi yang paling umum."
  },
  {
    name: "Stoikiometri",
    definition: "Perhitungan kuantitatif yang berkaitan dengan jumlah zat yang terlibat dalam reaksi kimia.",
    description: "Stoikiometri didasarkan pada hukum kekekalan massa dan perbandingan tetap. Koefisien dalam persamaan kimia yang setara menunjukkan perbandingan mol reaktan dan produk. Contoh: dalam reaksi $2H_2 + O_2 \\rightarrow 2H_2O$, $2$ mol hidrogen bereaksi dengan $1$ mol oksigen menghasilkan $2$ mol air. Konsep ini penting untuk menghitung rendemen reaksi dan menentukan pereaksi pembatas."
  },
  {
    name: "Pereaksi Pembatas",
    definition: "Reaktan yang habis lebih dulu dalam suatu reaksi kimia, sehingga membatasi jumlah produk yang dapat terbentuk.",
    description: "Jika reaktan dicampurkan dalam perbandingan yang tidak sesuai dengan stoikiometri reaksi, salah satu reaktan akan habis terlebih dahulu. Pereaksi pembatas inilah yang menentukan maksimum produk yang bisa dihasilkan. Reaktan lain yang tersisa disebut pereaksi berlebih. Menentukan pereaksi pembatas sangat penting dalam industri untuk mengoptimalkan efisiensi produksi."
  },
  {
    name: "Oksidasi",
    definition: "Proses kehilangan elektron oleh suatu atom, ion, atau molekul, yang disertai dengan kenaikan bilangan oksidasi.",
    description: "Oksidasi tidak selalu melibatkan oksigen, meskipun istilah ini awalnya digunakan untuk reaksi dengan oksigen. Dalam reaksi redoks, zat yang mengalami oksidasi disebut reduktor (karena mereduksi zat lain). Contoh: logam seng ($Zn$) teroksidasi menjadi $Zn^{2+}$ dengan melepaskan dua elektron: $Zn \\rightarrow Zn^{2+} + 2e^-$."
  },
  {
    name: "Reduksi",
    definition: "Proses mendapatkan elektron oleh suatu atom, ion, atau molekul, yang disertai dengan penurunan bilangan oksidasi.",
    description: "Reduksi selalu terjadi bersamaan dengan oksidasi dalam reaksi redoks (singkatan dari reduksi-oksidasi). Zat yang mengalami reduksi disebut oksidator (karena mengoksidasi zat lain). Contoh: ion tembaga ($Cu^{2+}$) tereduksi menjadi logam tembaga ($Cu$) dengan menerima dua elektron: $Cu^{2+} + 2e^- \\rightarrow Cu$."
  },
  {
    name: "Bilangan Oksidasi",
    definition: "Angka yang menunjukkan jumlah elektron yang telah dilepaskan atau diterima oleh suatu atom dalam senyawa, relatif terhadap keadaan unsur murninya.",
    description: "Bilangan oksidasi (biloks) membantu dalam penamaan senyawa dan penentuan apakah suatu zat mengalami oksidasi atau reduksi. Aturan umumnya: unsur bebas memiliki biloks $0$, ion monoatomik memiliki biloks sama dengan muatannya, oksigen biasanya $-2$, dan hidrogen biasanya $+1$. Jumlah biloks semua atom dalam molekul netral adalah $0$."
  },
  {
    name: "Redoks",
    definition: "Reaksi kimia di mana terjadi transfer elektron antara dua zat, yang melibatkan proses oksidasi dan reduksi secara bersamaan.",
    description: "Dalam reaksi redoks, jumlah elektron yang dilepaskan oleh zat yang teroksidasi selalu sama dengan jumlah elektron yang diterima oleh zat yang tereduksi. Contoh: reaksi antara logam seng dan ion tembaga: $Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu$. Seng teroksidasi (melepas $2$ elektron) dan tembaga tereduksi (menerima $2$ elektron)."
  },
  {
    name: "Elektrolisis",
    definition: "Proses penguraian senyawa kimia menggunakan energi listrik yang dialirkan melalui larutan atau lelehan elektrolit.",
    description: "Elektrolisis menggunakan arus listrik searah (DC) untuk memaksa terjadinya reaksi kimia yang tidak spontan. Proses ini terjadi dalam sel elektrolisis yang memiliki dua elektroda (anoda dan katoda) yang dicelupkan ke dalam elektrolit. Aplikasi elektrolisis meliputi penyepuhan logam (electroplating), pemurnian logam, dan produksi gas seperti hidrogen dan klorin."
  },
  {
    name: "Sel Galvani (Volta)",
    definition: "Sel elektrokimia yang menghasilkan energi listrik dari reaksi redoks spontan yang terjadi di dalamnya.",
    description: "Sel galvani mengubah energi kimia menjadi energi listrik. Reaksi redoks yang spontan menghasilkan aliran elektron melalui rangkaian eksternal. Contoh paling sederhana adalah sel Daniell, yang menggunakan elektroda seng dan tembaga dalam larutan elektrolitnya. Baterai dan aki kendaraan adalah contoh penerapan sel galvani dalam kehidupan sehari-hari."
  },
  {
    name: "Isotop",
    definition: "Atom-atom dari unsur yang sama yang memiliki jumlah proton sama tetapi jumlah neutron berbeda.",
    description: "Isotop memiliki nomor atom yang sama tetapi nomor massa yang berbeda. Contoh: hidrogen memiliki tiga isotop, yaitu protium ($^1H$, tanpa neutron), deuterium ($^2H$, satu neutron), dan tritium ($^3H$, dua neutron). Beberapa isotop bersifat radioaktif (seperti karbon-14) dan digunakan dalam penanggalan arkeologi atau pengobatan kanker."
  },
  {
    name: "Isomer",
    definition: "Senyawa-senyawa yang memiliki rumus molekul yang sama tetapi struktur atau susunan atom yang berbeda, sehingga sifat-sifatnya juga berbeda.",
    description: "Isomer adalah fenomena umum dalam kimia organik. Ada beberapa jenis isomer, antara lain isomer struktur (perbedaan urutan ikatan atom), isomer geometri (perbedaan posisi spasial, seperti cis-trans), dan isomer optik (bayangan cermin yang tidak dapat ditumpuk). Isomer memiliki sifat fisika dan kimia yang berbeda meskipun rumus kimianya sama."
  },
  {
    name: "Hidrokarbon",
    definition: "Senyawa organik yang hanya terdiri dari atom karbon dan hidrogen.",
    description: "Hidrokarbon adalah senyawa dasar dalam kimia organik dan merupakan komponen utama bahan bakar fosil seperti minyak bumi dan gas alam. Hidrokarbon dibedakan menjadi tiga jenis utama: alkana (ikatan tunggal, jenuh), alkena (memiliki ikatan rangkap dua), dan alkuna (memiliki ikatan rangkap tiga). Contoh: metana ($CH_4$) adalah alkana, etena ($C_2H_4$) adalah alkena, dan etuna ($C_2H_2$) adalah alkuna."
  },
  {
    name: "Alkana",
    definition: "Hidrokarbon jenuh yang hanya memiliki ikatan kovalen tunggal antara atom-atom karbonnya.",
    description: "Alkana memiliki rumus umum $C_nH_{2n+2}$. Mereka disebut 'jenuh' karena setiap atom karbon terikat pada jumlah maksimum atom hidrogen. Alkana relatif tidak reaktif dibandingkan alkena atau alkuna, tetapi dapat mengalami reaksi pembakaran dan substitusi. Contoh: metana ($CH_4$), etana ($C_2H_6$), propana ($C_3H_8$), dan butana ($C_4H_{10}$)."
  },
  {
    name: "Alkena",
    definition: "Hidrokarbon tak jenuh yang memiliki setidaknya satu ikatan rangkap dua antara atom karbon.",
    description: "Alkena memiliki rumus umum $C_nH_{2n}$ untuk alkena dengan satu ikatan rangkap. Ikatan rangkap dua ini membuat alkena lebih reaktif daripada alkana, karena dapat mengalami reaksi adisi (penambahan atom lain pada ikatan rangkap). Contoh: etena ($C_2H_4$), yang digunakan untuk mematangkan buah secara artifisial, dan propena ($C_3H_6$), yang merupakan bahan baku plastik polipropilena."
  },
  {
    name: "Gugus Fungsi",
    definition: "Kelompok atom spesifik dalam molekul organik yang bertanggung jawab atas sifat kimia karakteristik molekul tersebut.",
    description: "Gugus fungsi menentukan reaktivitas dan sifat fisik senyawa organik. Contoh gugus fungsi antara lain: gugus hidroksil ($-OH$) pada alkohol, gugus karbonil ($C=O$) pada aldehida dan keton, gugus karboksil ($-COOH$) pada asam karboksilat, dan gugus amina ($-NH_2$). Molekul dengan gugus fungsi yang sama akan memiliki sifat kimia yang mirip."
  },
  {
    name: "Polimer",
    definition: "Molekul besar (makromolekul) yang terbentuk dari penggabungan banyak unit kecil berulang yang disebut monomer.",
    description: "Polimer dapat berupa alami (seperti protein, selulosa, DNA) atau sintetis (seperti plastik polietilena, nilon, PVC). Reaksi pembentukan polimer disebut polimerisasi, yang dapat berlangsung melalui polimerisasi adisi (tanpa produk sampingan) atau polimerisasi kondensasi (dengan produk sampingan seperti air). Sifat polimer sangat bergantung pada jenis monomer dan strukturnya."
  },
  {
    name: "Monomer",
    definition: "Molekul kecil yang dapat bergabung dengan molekul serupa lainnya untuk membentuk polimer.",
    description: "Monomer adalah 'bahan baku' pembentuk polimer. Contoh: monomer etilena ($C_2H_4$) bergabung membentuk polietilena (plastik), dan monomer glukosa bergabung membentuk selulosa (pada tumbuhan) atau glikogen (pada hewan). Jumlah monomer yang bergabung (derajat polimerisasi) menentukan sifat fisik polimer yang dihasilkan."
  },
  {
    name: "Kromatografi",
    definition: "Teknik pemisahan campuran berdasarkan perbedaan distribusi komponen-komponennya di antara dua fase: fase diam dan fase gerak.",
    description: "Dalam kromatografi, campuran dilarutkan dalam fase gerak (cair atau gas) dan dialirkan melalui fase diam (padat atau cair). Komponen yang berbeda akan bergerak dengan kecepatan berbeda karena perbedaan afinitas terhadap kedua fase. Teknik ini sangat penting dalam kimia analitik, misalnya untuk menguji doping atlet, memisahkan pigmen tumbuhan, atau menganalisis sampel darah."
  },
  {
    name: "Spektroskopi",
    definition: "Cabang ilmu yang mempelajari interaksi antara radiasi elektromagnetik dengan materi sebagai fungsi dari panjang gelombang atau frekuensi.",
    description: "Teknik spektroskopi digunakan untuk mengidentifikasi dan mempelajari struktur molekul. Molekul menyerap atau memancarkan cahaya pada panjang gelombang tertentu yang khas untuk struktur elektronik atau vibrasinya. Contoh: spektroskopi inframerah (IR) digunakan untuk mengidentifikasi gugus fungsi, sedangkan spektroskopi NMR (Nuclear Magnetic Resonance) digunakan untuk menentukan kerangka karbon-hidrogen dalam molekul organik."
  },
  {
    name: "Spektrofotometri",
    definition: "Metode analisis kuantitatif yang mengukur absorbansi cahaya oleh suatu larutan pada panjang gelombang tertentu.",
    description: "Spektrofotometri didasarkan pada Hukum Beer-Lambert ($A = \\varepsilon b c$), yang menyatakan bahwa absorbansi berbanding lurus dengan konsentrasi zat penyerap. Alat yang digunakan disebut spektrofotometer. Teknik ini banyak digunakan untuk menentukan konsentrasi zat dalam larutan, misalnya mengukur kadar hemoglobin dalam darah atau kadar zat pencemar dalam air."
  },
  {
    name: "Bilangan Avogadro",
    definition: "Jumlah partikel (atom, molekul, ion, atau elektron) yang terkandung dalam satu mol zat.",
    description: "Bilangan Avogadro ($N_A$) memiliki nilai sekitar $6{,}022 \\times 10^{23}$ partikel per mol. Konstanta ini menghubungkan skala mikroskopis (atom dan molekul) dengan skala makroskopis (gram dan mol) yang dapat diukur di laboratorium. Bilangan ini dinamai menurut ilmuwan Italia Amedeo Avogadro, yang pada tahun 1811 mengusulkan bahwa volume gas yang sama pada suhu dan tekanan yang sama mengandung jumlah molekul yang sama."
  },
  {
    name: "Hukum Kekekalan Massa",
    definition: "Hukum yang menyatakan bahwa dalam suatu reaksi kimia tertutup, massa total zat sebelum reaksi sama dengan massa total zat setelah reaksi.",
    description: "Hukum ini dirumuskan oleh Antoine Lavoisier pada tahun 1789 dan menjadi fondasi kimia kuantitatif. Artinya, materi tidak dapat diciptakan atau dimusnahkan, hanya berubah bentuk. Contoh: jika $10$ gram kalsium karbonat dipanaskan dan terurai menjadi kalsium oksida dan karbon dioksida, massa total kedua produk tersebut akan tetap $10$ gram."
  },
  {
    name: "Hukum Perbandingan Tetap",
    definition: "Hukum yang menyatakan bahwa suatu senyawa kimia selalu tersusun dari unsur-unsur dengan perbandingan massa yang tetap dan tertentu.",
    description: "Hukum ini dikemukakan oleh Joseph Proust pada tahun 1799. Contoh: air ($H_2O$) selalu terdiri dari hidrogen dan oksigen dengan perbandingan massa $1:8$, tidak peduli dari mana air itu berasal. Hukum ini menegaskan bahwa komposisi senyawa bersifat khas dan tidak berubah-ubah."
  },
  {
    name: "Larutan",
    definition: "Campuran homogen yang terdiri dari dua atau lebih zat, di mana zat terlarut tersebar merata dalam pelarut.",
    description: "Dalam larutan, ukuran partikel zat terlarut sangat kecil (atom, ion, atau molekul) sehingga tidak dapat dipisahkan dengan penyaringan dan tidak mengendap. Komponen yang jumlahnya lebih banyak disebut pelarut (solvent), sedangkan yang lebih sedikit disebut zat terlarut (solute). Contoh: garam yang dilarutkan dalam air membentuk larutan garam."
  },
  {
    name: "Molaritas",
    definition: "Ukuran konsentrasi larutan yang menyatakan jumlah mol zat terlarut per liter larutan.",
    description: "Molaritas ($M$) dirumuskan sebagai $M = \\frac{n}{V}$, dengan $n$ adalah jumlah mol zat terlarut dan $V$ adalah volume larutan dalam liter. Molaritas adalah satuan konsentrasi yang paling umum digunakan dalam kimia karena memudahkan perhitungan stoikiometri dalam reaksi di larutan. Perhatikan bahwa molaritas bergantung pada suhu karena volume larutan dapat berubah seiring suhu."
  },
  {
    name: "Molalitas",
    definition: "Ukuran konsentrasi larutan yang menyatakan jumlah mol zat terlarut per kilogram pelarut.",
    description: "Molalitas ($m$) dirumuskan sebagai $m = \\frac{n}{m_{pelarut}}$, dengan $n$ adalah jumlah mol zat terlarut dan $m_{pelarut}$ adalah massa pelarut dalam kilogram. Berbeda dengan molaritas, molalitas tidak bergantung pada suhu karena massa pelarut tidak berubah seiring suhu. Molalitas sering digunakan dalam perhitungan sifat koligatif larutan."
  },
  {
    name: "Sifat Koligatif Larutan",
    definition: "Sifat-sifat larutan yang hanya bergantung pada jumlah partikel zat terlarut, bukan pada jenis atau sifat kimia zat terlarut tersebut.",
    description: "Ada empat sifat koligatif utama: penurunan tekanan uap, kenaikan titik didih, penurunan titik beku, dan tekanan osmosis. Contoh penerapan: penaburan garam di jalan bersalju untuk menurunkan titik beku air, dan penggunaan cairan antibeku pada radiator mobil. Semakin banyak partikel zat terlarut, semakin besar efek koligatifnya."
  }
];
