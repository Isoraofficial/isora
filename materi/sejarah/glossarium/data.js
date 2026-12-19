const data = [
  {
    "name": "Historiografi",
    "definition": "Studi tentang penulisan sejarah, mencakup metode, sumber, dan perkembangan interpretasi sejarah dari waktu ke waktu.",
    "description": "Historiografi bukan sekadar kumpulan fakta sejarah, melainkan analisis tentang bagaimana sejarah ditulis, siapa yang menulis, dan kepentingan apa yang melatarbelakanginya. Perkembangan historiografi mencerminkan perubahan paradigma dalam ilmu sejarah."
  },
  {
    "name": "Anakronisme",
    "definition": "Kesalahan menempatkan peristiwa, tokoh, atau gagasan di luar konteks waktu yang seharusnya.",
    "description": "Dalam sejarah, anakronisme sering muncul ketika penulis menerapkan konsep atau nilai modern pada periode masa lalu, misalnya menyebut 'nasionalisme' untuk masyarakat abad pertengahan yang belum mengenal konsep nation-state."
  },
  {
    "name": "Periodisasi",
    "definition": "Pembagian waktu sejarah ke dalam periode-periode tertentu berdasarkan ciri atau tema yang dianggap signifikan.",
    "description": "Periodisasi bersifat konstruksi analitis, bukan fakta objektif. Contohnya adalah pembagian sejarah Eropa menjadi Zaman Kuno, Abad Pertengahan, dan Zaman Modern, yang bersifat konvensional dan dapat diperdebatkan."
  },
  {
    "name": "Kronologi",
    "definition": "Urutan peristiwa berdasarkan waktu terjadinya, dari yang paling awal hingga yang paling akhir.",
    "description": "Kronologi adalah alat dasar dalam sejarah untuk memahami hubungan sebab-akibat dan sekuensi peristiwa. Namun, kronologi saja tidak cukup; sejarawan juga perlu menganalisis konteks dan makna peristiwa."
  },
  {
    "name": "Sumber Primer",
    "definition": "Dokumen atau artefak yang dihasilkan pada periode yang sedang diteliti, atau oleh saksi mata langsung dari suatu peristiwa.",
    "description": "Contoh sumber primer meliputi surat, diary, prasasti, foto, rekaman wawancara, dan dokumen resmi kontemporer. Sumber primer dianggap lebih otentik, tetapi tetap perlu dikritisi secara kritis melalui kritik ekstern dan intern."
  },
  {
    "name": "Sumber Sekunder",
    "definition": "Karya yang menganalisis, menafsirkan, atau merangkum sumber primer, ditulis oleh sejarawan atau peneliti yang tidak menyaksikan langsung peristiwa tersebut.",
    "description": "Buku teks sejarah, artikel jurnal, dan biografi adalah contoh sumber sekunder. Sumber sekunder membantu sejarawan memahami konteks dan interpretasi yang ada, tetapi kualitasnya bergantung pada ketelitian penulisnya."
  },
  {
    "name": "Sejarah Lisan",
    "definition": "Metode pengumpulan dan analisis kesaksian lisan tentang masa lalu, biasanya melalui wawancara dengan saksi atau pelaku peristiwa.",
    "description": "Sejarah lisan memberikan suara kepada kelompok yang sering terpinggirkan dari arsip tertulis, seperti masyarakat kelas bawah, perempuan, dan masyarakat adat. Namun, kesaksian lisan perlu diverifikasi dan dipahami dalam konteks memori dan narasi."
  },
  {
    "name": "Sejarah Sosial",
    "definition": "Cabang sejarah yang berfokus pada kehidupan sehari-hari, struktur sosial, dan pengalaman kelompok masyarakat biasa, bukan hanya elite politik.",
    "description": "Sejarah sosial berkembang pesat pada abad ke-20, terutama melalui aliran Annales dan sejarah dari bawah. Ia meneliti topik seperti keluarga, pekerjaan, migrasi, dan gerakan sosial."
  },
  {
    "name": "Sejarah Budaya",
    "definition": "Cabang sejarah yang mempelajari praktik simbolik, makna, representasi, dan produksi budaya dalam masyarakat masa lalu.",
    "description": "Sejarah budaya sering dikaitkan dengan 'cultural turn' dalam ilmu sosial-humaniora pada 1980-an. Ia menganalisis bagaimana orang biasa memahami dunia melalui ritual, bahasa, dan artefak budaya."
  },
  {
    "name": "Sejarah Ekonomi",
    "definition": "Cabang sejarah yang menganalisis perkembangan ekonomi, produksi, perdagangan, dan distribusi kekayaan sepanjang waktu.",
    "description": "Sejarah ekonomi menggunakan data kuantitatif dan teori ekonomi untuk menjelaskan fenomena seperti pertumbuhan, krisis, dan ketidaksetaraan. Tokoh pentingnya meliputi Fernand Braudel dan Douglass North."
  },
  {
    "name": "Sejarah Politik",
    "definition": "Cabang sejarah yang berfokus pada kekuasaan, negara, kebijakan, konflik, dan institusi politik.",
    "description": "Sejarah politik tradisional sering berpusat pada tokoh besar dan peristiwa politik. Sejak abad ke-20, sejarah politik diperluas untuk mencakup politik sehari-hari, gerakan sosial, dan hubungan kekuasaan yang lebih luas."
  },
  {
    "name": "Sejarah Mikro",
    "definition": "Pendekatan sejarah yang memfokuskan analisis pada skala kecil, seperti satu desa, keluarga, atau individu, untuk mengungkap proses sosial yang lebih luas.",
    "description": "Sejarah mikro dipelopori oleh sejarawan Italia Carlo Ginzburg melalui karyanya 'The Cheese and the Worms'. Pendekatan ini menunjukkan bahwa kasus kecil dapat menerangi dinamika budaya dan sosial yang besar."
  },
  {
    "name": "Sejarah Total",
    "definition": "Pendekatan yang berusaha menggabungkan berbagai dimensi sejarah—ekonomi, sosial, budaya, politik—dalam satu analisis holistik.",
    "description": "Konsep 'histoire totale' dipopulerkan oleh aliran Annales, terutama Fernand Braudel. Tujuannya adalah memahami masyarakat masa lalu secara menyeluruh, bukan terfragmentasi dalam subdisiplin."
  },
  {
    "name": "Sejarah Komparatif",
    "definition": "Metode sejarah yang membandingkan dua atau lebih kasus, periode, atau masyarakat untuk mengidentifikasi persamaan, perbedaan, dan pola umum.",
    "description": "Sejarah komparatif membantu sejarawan menguji hipotesis tentang faktor-faktor yang menyebabkan perubahan sosial. Contoh klasiknya adalah perbandingan revolusi Prancis, Rusia, dan Cina."
  },
  {
    "name": "Sejarah Global",
    "definition": "Pendekatan sejarah yang menekankan interkoneksi, pertukaran, dan proses transnasional yang melampaui batas negara-bangsa.",
    "description": "Sejarah global menolak narasi sejarah yang sempit dan nasionalistik. Ia meneliti fenomena seperti perdagangan rempah, migrasi, kolonialisme, dan perubahan iklim sebagai proses yang bersifat global."
  },
  {
    "name": "Sejarah dari Bawah",
    "definition": "Pendekatan sejarah yang berfokus pada pengalaman, suara, dan agensi kelompok masyarakat biasa, bukan elite penguasa.",
    "description": "Istilah ini dipopulerkan oleh E.P. Thompson dan sejarawan Marxis Inggris pada 1960-an. Sejarah dari bawah berusaha memulihkan pengalaman buruh, petani, perempuan, dan kelompok marginal dari arsip dan sumber lisan."
  },
  {
    "name": "Sejarah Gender",
    "definition": "Cabang sejarah yang menganalisis bagaimana konstruksi gender membentuk pengalaman, identitas, dan hubungan kekuasaan di masa lalu.",
    "description": "Sejarah gender tidak sekadar menambahkan perempuan ke dalam narasi sejarah, tetapi mengkritik asumsi patriarkis dalam periodisasi dan sumber sejarah. Joan Wallach Scott adalah salah satu tokoh kuncinya."
  },
  {
    "name": "Sejarah Poskolonial",
    "definition": "Pendekatan sejarah yang mengkritik warisan kolonialisme dan Eurosentrisme dalam penulisan sejarah, serta menekankan perspektif masyarakat terjajah.",
    "description": "Sejarah poskolonial menantang narasi yang memuliakan penjajah dan mengabaikan agensi masyarakat pribumi. Tokoh seperti Dipesh Chakrabarty dan Ranajit Guha berperan penting dalam perkembangan bidang ini."
  },
  {
    "name": "Aliran Annales",
    "definition": "Gerakan historiografi Prancis yang menekankan analisis struktur jangka panjang (longue durée), sejarah sosial-ekonomi, dan interdisipliner.",
    "description": "Diprakarsai oleh Marc Bloch dan Lucien Febvre, aliran Annales menolak sejarah politik naratif yang berpusat pada peristiwa. Fernand Braudel mengembangkan konsep longue durée untuk menganalisis perubahan geografis dan ekonomi jangka panjang."
  },
  {
    "name": "Materialisme Historis",
    "definition": "Kerangka teori Marxis yang menganalisis sejarah melalui hubungan produksi, perjuangan kelas, dan kontradiksi sosial; dalam rumusan klasik, basis ekonomi memiliki peran penting, tetapi suprastruktur memiliki otonomi relatif.",
    "description": "Materialisme historis tidak harus dipahami sebagai determinisme ekonomi mekanis. Engels menegaskan bahwa faktor ekonomi menentukan 'pada instansi terakhir', sementara budaya, politik, dan ideologi tetap memiliki peran dan otonomi relatif dalam membentuk sejarah."
  },
  {
    "name": "Determinisme Ekonomi",
    "definition": "Pandangan bahwa faktor ekonomi merupakan penyebab utama atau penentu tunggal perubahan sosial dan sejarah.",
    "description": "Determinisme ekonomi sering dikaitkan dengan interpretasi vulgar atas Marxisme. Kritik terhadap determinisme ekonomi menekankan bahwa faktor budaya, politik, dan ideologi juga memiliki otonomi dalam membentuk sejarah."
  },
  {
    "name": "Feodalisme",
    "definition": "Sistem sosial-politik di Eropa abad pertengahan yang didasarkan pada hubungan timbal balik antara tuan tanah dan vasal, serta ikatan antara tuan dan petani penggarap.",
    "description": "Feodalisme ditandai oleh desentralisasi kekuasaan, hierarki sosial yang kaku, dan ekonomi agraris. Istilah ini juga digunakan secara lebih luas untuk menggambarkan sistem patronase dan ketergantungan di luar Eropa, meskipun penggunaannya secara komparatif perlu hati-hati."
  },
  {
    "name": "Absolutisme",
    "definition": "Bentuk pemerintahan monarki dengan kekuasaan tertinggi yang tidak terbagi secara institusional, meskipun dalam praktik tetap menghadapi batasan hukum adat, agama, dan institusi informal.",
    "description": "Absolutisme berkembang di Eropa pada abad ke-17 dan ke-18, dengan contoh klasik Louis XIV dari Prancis. Legitimasi absolutisme sering didasarkan pada hak ilahi raja (divine right of kings), tetapi kekuasaan raja tidak selalu berarti tanpa batas dalam praktik."
  },
  {
    "name": "Merkantilisme",
    "definition": "Sistem ekonomi nasional yang bertujuan meningkatkan kekayaan negara melalui akumulasi logam mulia, neraca perdagangan yang menguntungkan, dan regulasi ekonomi oleh pemerintah.",
    "description": "Merkantilisme dominan di Eropa pada abad ke-16 hingga ke-18. Kebijakannya meliputi tarif tinggi, monopoli perdagangan kolonial, dan subsidi ekspor. Kritik terhadap merkantilisme melahirkan teori ekonomi klasik Adam Smith."
  },
  {
    "name": "Kapitalisme",
    "definition": "Sistem ekonomi di mana alat produksi dimiliki secara privat dan dioperasikan untuk menghasilkan keuntungan melalui pasar dan kerja upahan.",
    "description": "Kapitalisme modern muncul di Eropa Barat pada abad ke-16 hingga ke-19. Marx menganalisis kapitalisme sebagai sistem yang mengeksploitasi tenaga kerja, sementara Weber menekankan peran etika Protestan dalam perkembangannya."
  },
  {
    "name": "Imperialisme",
    "definition": "Kebijakan atau ideologi perluasan kekuasaan dan pengaruh suatu negara atas wilayah atau bangsa lain, baik melalui penaklukan, kolonisasi, maupun dominasi ekonomi dan politik.",
    "description": "Imperialisme modern mencapai puncaknya pada abad ke-19 dengan 'perebutan Afrika' dan ekspansi kolonial Eropa di Asia. Imperialisme lebih luas daripada kolonialisme: ia dapat beroperasi melalui dominasi ekonomi dan politik tanpa pendudukan wilayah secara permanen."
  },
  {
    "name": "Kolonialisme",
    "definition": "Praktik pendudukan dan penguasaan suatu wilayah oleh negara lain, disertai eksploitasi ekonomi, politik, dan budaya terhadap masyarakat pribumi.",
    "description": "Kolonialisme Eropa di Asia, Afrika, dan Amerika membentuk pola ketidaksetaraan global yang bertahan hingga hari ini. Dekolonisasi pada abad ke-20 mengakhiri banyak imperium kolonial formal, tetapi warisannya tetap menjadi isu sentral dalam sejarah global."
  },
  {
    "name": "Nasionalisme",
    "definition": "Ideologi dan gerakan yang menekankan identitas dan kesetiaan pada bangsa, sering kali dengan tujuan mendirikan atau mempertahankan negara-bangsa.",
    "description": "Nasionalisme modern muncul pada akhir abad ke-18, terutama dipicu oleh Revolusi Prancis. Ia dapat bersifat inklusif (kewarganegaraan) atau eksklusif (etnonasionalisme), dan menjadi kekuatan utama dalam pembentukan negara-bangsa di abad ke-19 dan ke-20."
  },
  {
    "name": "Liberalisme",
    "definition": "Ideologi politik dan ekonomi yang menekankan kebebasan individu, hak asasi manusia, pemerintahan terbatas, dan ekonomi pasar bebas.",
    "description": "Liberalisme berkembang pada Era Pencerahan dan Revolusi Prancis. Tokohnya meliputi John Locke, Adam Smith, dan John Stuart Mill. Liberalisme menekankan kebebasan berbicara, kebebasan beragama, dan negara hukum."
  },
  {
    "name": "Konservatisme",
    "definition": "Ideologi politik yang menekankan tradisi, stabilitas, otoritas, dan perubahan sosial yang berhati-hati, serta menolak perubahan radikal.",
    "description": "Konservatisme modern muncul sebagai reaksi terhadap Revolusi Prancis. Tokoh utamanya adalah Edmund Burke, yang mengkritik perubahan revolusioner dan menekankan pentingnya institusi dan tradisi yang teruji waktu."
  },
  {
    "name": "Sosialisme",
    "definition": "Ideologi dan gerakan yang menekankan kepemilikan atau kontrol kolektif atas alat produksi, serta distribusi kekayaan yang lebih adil.",
    "description": "Sosialisme berkembang pada abad ke-19 sebagai respons terhadap eksploitasi kapitalisme industri. Variannya beragam, dari sosialisme utopis hingga sosial demokrasi dan Marxisme revolusioner."
  },
  {
    "name": "Komunisme",
    "definition": "Ideologi dan gerakan politik yang bertujuan menghapus kepemilikan privat atas alat produksi dan menciptakan masyarakat tanpa kelas.",
    "description": "Komunisme modern berakar pada pemikiran Marx dan Engels. Dalam praktik abad ke-20, komunisme dikaitkan dengan rezim partai tunggal di Uni Soviet, Tiongkok, dan negara-negara lain, dengan interpretasi yang beragam."
  },
  {
    "name": "Fasisme",
    "definition": "Ideologi dan gerakan politik otoriter yang menekankan nasionalisme ekstrem, kultus pemimpin, militerisme, penolakan demokrasi liberal, dan penggunaan kekerasan politik; unsur superioritas bangsa atau ras bervariasi menurut variannya.",
    "description": "Fasisme muncul di Italia (Mussolini) dan Jerman (Hitler) pada periode antarperang. Ciri utamanya meliputi kultus pemimpin, militerisme, penolakan demokrasi liberal, dan penggunaan kekerasan politik secara sistematis. Fasisme Italia lebih menekankan negara-bangsa dan korporatisme, sedangkan Nazisme menambahkan ideologi rasial yang ekstrem."
  },
  {
    "name": "Totalitarianisme",
    "definition": "Bentuk rezim otoriter yang berusaha mengendalikan seluruh aspek kehidupan publik dan privat melalui ideologi resmi, teror, dan teknologi pengawasan.",
    "description": "Totalitarianisme berbeda dari otoritarianisme biasa karena ambisinya yang total: ia tidak hanya mengatur perilaku, tetapi juga berupaya mengarahkan pikiran dan emosi warga. Hannah Arendt menganalisis totalitarianisme dalam karyanya 'The Origins of Totalitarianism'."
  },
  {
    "name": "Renaisans",
    "definition": "Periode kebangkitan budaya dan intelektual di Eropa pada abad ke-14 hingga ke-17, ditandai oleh minat baru pada warisan Yunani-Romawi dan humanisme.",
    "description": "Renaisans dimulai di Italia dan menyebar ke seluruh Eropa. Ia menghasilkan perkembangan seni, sains, dan filsafat yang meletakkan dasar bagi modernitas. Istilah 'renaisans' secara harfiah berarti 'kelahiran kembali'."
  },
  {
    "name": "Humanisme",
    "definition": "Gerakan intelektual pada masa Renaisans yang menekankan studi tentang teks-teks klasik, martabat manusia, dan potensi akal budi.",
    "description": "Humanisme Renaisans menempatkan manusia sebagai pusat perhatian, berbeda dari teosentrisme abad pertengahan. Tokohnya meliputi Erasmus, Petrarch, dan Pico della Mirandola."
  },
  {
    "name": "Reformasi Protestan",
    "definition": "Gerakan keagamaan abad ke-16 yang menantang otoritas Paus dan ajaran Gereja Katolik, yang melahirkan berbagai denominasi Protestan.",
    "description": "Reformasi dimulai oleh Martin Luther pada 1517 dengan 95 tesisnya. Prinsip utamanya meliputi sola scriptura, sola fide, dan imamat semua orang percaya. Reformasi memicu perang agama dan transformasi politik di Eropa."
  },
  {
    "name": "Kontra-Reformasi",
    "definition": "Gerakan pembaruan dalam Gereja Katolik yang diluncurkan sebagai respons terhadap Reformasi Protestan, bertujuan memperkuat doktrin dan disiplin gereja.",
    "description": "Konsili Trent (1545-1563) menjadi tonggak Kontra-Reformasi. Gerakan ini juga mencakup pendirian ordo Yesuit dan penguatan Inkuisisi untuk membendung penyebaran Protestanisme."
  },
  {
    "name": "Pencerahan (Aufklärung)",
    "definition": "Gerakan intelektual abad ke-18 di Eropa yang menekankan penggunaan akal budi, kebebasan berpikir, dan kritik terhadap otoritas tradisional.",
    "description": "Pencerahan mendorong perkembangan ilmu pengetahuan, demokrasi, dan hak asasi manusia. Tokohnya meliputi Voltaire, Rousseau, Kant, dan Montesquieu. Slogan Kant 'Sapere aude!' (beranilah berpikir sendiri) merangkum semangat era ini."
  },
  {
    "name": "Revolusi Industri",
    "definition": "Transformasi besar dalam produksi barang dan organisasi ekonomi yang dimulai di Inggris pada abad ke-18, ditandai oleh mekanisasi, pabrik, dan urbanisasi.",
    "description": "Revolusi Industri mengubah masyarakat agraris menjadi masyarakat industri. Dampaknya meliputi pertumbuhan kota, munculnya kelas pekerja, perubahan struktur keluarga, dan polusi lingkungan."
  },
  {
    "name": "Revolusi Prancis",
    "definition": "Periode perubahan politik dan sosial radikal di Prancis dari 1789 hingga 1799 yang menggulingkan monarki absolut dan feodalisme.",
    "description": "Revolusi Prancis dipicu oleh krisis keuangan, ketidaksetaraan sosial, dan gagasan Pencerahan. Slogannya 'Liberté, Égalité, Fraternité' menjadi simbol perjuangan demokrasi dan hak asasi manusia di seluruh dunia."
  },
  {
    "name": "Revolusi Ilmiah",
    "definition": "Periode transformasi dalam ilmu pengetahuan pada abad ke-16 dan ke-17, ditandai oleh metode empiris, matematisasi alam, dan penolakan otoritas Aristotelian.",
    "description": "Revolusi Ilmiah melibatkan tokoh seperti Copernicus, Galileo, Newton, dan Descartes. Ia meletakkan dasar bagi sains modern dan mengubah cara manusia memahami alam semesta."
  },
  {
    "name": "Perang Dingin",
    "definition": "Periode ketegangan geopolitik antara Blok Barat (dipimpin Amerika Serikat) dan Blok Timur (dipimpin Uni Soviet) dari sekitar 1947 hingga 1991; sebagian sejarawan memulai periodisasinya pada 1945.",
    "description": "Perang Dingin tidak melibatkan konfrontasi militer langsung antara kedua adidaya, tetapi diwarnai oleh perlombaan senjata nuklir, perang proksi, propaganda, dan persaingan ideologi. Berakhir dengan runtuhnya Uni Soviet pada 1991."
  },
  {
    "name": "Dekolonisasi",
    "definition": "Proses pembebasan diri wilayah-wilayah kolonial dari kekuasaan imperial dan pembentukan negara-bangsa merdeka, terutama setelah Perang Dunia II.",
    "description": "Dekolonisasi di Asia dan Afrika berlangsung cepat pada 1945-1960-an. Faktor pendorongnya meliputi melemahnya kekuatan Eropa pasca-perang, kebangkitan nasionalisme, dan tekanan internasional."
  },
  {
    "name": "Globalisasi",
    "definition": "Proses meningkatnya keterhubungan dan saling ketergantungan antar masyarakat di seluruh dunia dalam bidang ekonomi, politik, budaya, dan teknologi.",
    "description": "Globalisasi bukan fenomena baru, tetapi intensitasnya meningkat pesat sejak akhir abad ke-20. Ia menciptakan peluang sekaligus ketidaksetaraan baru, dan memicu reaksi proteksionisme serta gerakan anti-globalisasi."
  },
  {
    "name": "Modernisasi",
    "definition": "Proses transformasi sosial, ekonomi, dan politik dari masyarakat tradisional menuju masyarakat modern, ditandai oleh industrialisasi, urbanisasi, dan rasionalisasi.",
    "description": "Teori modernisasi klasik cenderung linear dan Eurosentris. Kritik poskolonial dan teori dependensi menantang asumsi bahwa semua masyarakat harus mengikuti jalur modernisasi Barat."
  },
  {
    "name": "Urbanisasi",
    "definition": "Proses pertumbuhan dan perluasan kota-kota, serta peningkatan proporsi penduduk yang tinggal di daerah perkotaan.",
    "description": "Urbanisasi berkaitan erat dengan industrialisasi dan modernisasi. Ia menciptakan peluang ekonomi, tetapi juga tantangan seperti kemiskinan urban, permukiman kumuh, dan tekanan infrastruktur."
  },
  {
    "name": "Sekularisme",
    "definition": "Prinsip pemisahan antara agama dan negara, serta penurunan pengaruh agama institusional dalam kehidupan publik.",
    "description": "Sekularisme bukan berarti hilangnya religiositas individu, melainkan netralitas negara terhadap agama dan kebebasan beragama. Proses sekularisasi bervariasi lintas masyarakat dan tidak bersifat linear."
  },
  {
    "name": "Genosida",
    "definition": "Tindakan sistematis dan disengaja untuk menghancurkan, secara keseluruhan atau sebagian, suatu kelompok bangsa, etnis, ras, atau agama.",
    "description": "Istilah ini diciptakan oleh Raphael Lemkin pada 1944. Contoh genosida meliputi Holocaust, genosida Armenia, dan genosida Rwanda. Konvensi Genosida PBB (1948) menetapkan genosida sebagai kejahatan internasional."
  },
  {
    "name": "Hak Asasi Manusia",
    "definition": "Hak-hak dasar yang melekat pada semua manusia tanpa memandang bangsa, tempat tinggal, jenis kelamin, kebangsaan, etnis, agama, bahasa, atau status lainnya.",
    "description": "Deklarasi Universal Hak Asasi Manusia (DUHAM) PBB tahun 1948 menjadi tonggak penting dalam sejarah hak asasi manusia. Konsep ini berakar pada gagasan Pencerahan tentang martabat dan kebebasan manusia."
  }
]
