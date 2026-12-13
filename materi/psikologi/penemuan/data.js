const data = [
  {
    title: "Laboratorium Psikologi Pertama",
    year: "1879 - Wilhelm Wundt",
    tag: ["Sejarah Psikologi", "Psikologi Eksperimen"],
    summary: "Wilhelm Wundt mendirikan laboratorium psikologi eksperimen pertama di Leipzig, Jerman. Peristiwa ini menandai berdirinya psikologi sebagai disiplin ilmu ilmiah yang mandiri, terpisah dari filsafat dan fisiologi.",
    impacts: [
      "Menjadi tonggak berdirinya psikologi sebagai ilmu eksperimen modern",
      "Mendorong penggunaan metode introspeksi terlatih dalam penelitian psikologi",
      "Memicu pendirian laboratorium dan program studi psikologi di berbagai negara"
    ],
    facts: [
      "Wundt sering disebut sebagai bapak psikologi eksperimen.",
      "Laboratorium Leipzig menjadi pusat pelatihan bagi banyak psikolog awal dari seluruh dunia."
    ]
  },
  {
    title: "Kondisioning Klasik",
    year: "c. 1890-an - Ivan Pavlov",
    tag: ["Behaviorisme", "Belajar"],
    summary: "Ivan Pavlov menemukan bahwa respons refleks alami dapat dikondisikan untuk muncul terhadap stimulus netral. Eksperimennya dengan anjing menunjukkan bahwa bunyi lonceng yang diasosiasikan dengan makanan dapat memicu air liur, membuktikan adanya pembelajaran asosiatif.",
    impacts: [
      "Menjadi dasar teori behaviorisme dan studi pembelajaran asosiatif",
      "Mempengaruhi pengembangan terapi perilaku, termasuk desensitisasi sistematis",
      "Membuka jalan bagi penelitian tentang fobia dan kondisioning emosional"
    ],
    facts: [
      "Pavlov menerima Hadiah Nobel pada 1904 untuk penelitian pencernaan.",
      "Eksperimen 'anjing Pavlov' menjadi salah satu eksperimen paling terkenal dalam sejarah sains."
    ]
  },
  {
    title: "Psikofisika dan Hukum Weber-Fechner",
    year: "1850-an - Gustav Fechner & Ernst Weber",
    tag: ["Psikologi Eksperimen", "Persepsi"],
    summary: "Fechner dan Weber merumuskan hubungan matematis antara intensitas stimulus fisik dan intensitas sensasi yang dialami. Hukum Weber-Fechner menyatakan bahwa perubahan sensasi sebanding dengan logaritma perubahan stimulus, meletakkan dasar psikofisika sebagai ilmu kuantitatif.",
    impacts: [
      "Menjadi salah satu fondasi metodologis pertama bagi psikologi eksperimen",
      "Memperkenalkan pengukuran ambang batas sensorik secara sistematis",
      "Mempengaruhi perkembangan teori deteksi sinyal dan psikometri"
    ],
    facts: [
      "Fechner dianggap sebagai pelopor psikologi kuantitatif.",
      "Karya Fechner 'Elemente der Psychophysik' (1860) menjadi teks klasik dalam bidang ini."
    ]
  },
  {
    title: "Kurva Lupa dan Eksperimen Memori",
    year: "1885 - Hermann Ebbinghaus",
    tag: ["Kognitif", "Memori"],
    summary: "Ebbinghaus melakukan eksperimen sistematis pertama tentang memori manusia menggunakan suku kata tanpa makna. Ia menemukan kurva lupa, yang menunjukkan bahwa laju kelupaan paling cepat terjadi segera setelah pembelajaran dan melambat seiring waktu.",
    impacts: [
      "Menjadi studi eksperimental pertama tentang memori jangka panjang",
      "Memperkenalkan metode pengukuran retensi seperti saving method",
      "Meletakkan dasar bagi penelitian tentang spacing effect dan repetition"
    ],
    facts: [
      "Ebbinghaus menjadi subjek tunggal dalam eksperimennya sendiri.",
      "Kurva lupa masih diajarkan sebagai temuan fundamental dalam psikologi kognitif."
    ]
  },
  {
    title: "Psikoanalisis dan Teori Ketidaksadaran",
    year: "1895/1900 - Sigmund Freud",
    tag: ["Klinis", "Psikologi Kepribadian"],
    summary: "Freud mengembangkan psikoanalisis, sebuah teori dan metode terapi yang menekankan pengaruh proses bawah sadar, konflik masa kanak-kanak, dan mekanisme pertahanan ego terhadap perilaku. Karya 'The Interpretation of Dreams' (1900) menjadi landasan utama aliran ini.",
    impacts: [
      "Mempopulerkan gagasan bahwa banyak perilaku dipengaruhi proses di luar kesadaran",
      "Mendorong pengembangan psikoterapi sebagai profesi dan praktik klinis",
      "Memengaruhi budaya, sastra, dan ilmu sosial jauh melampaui psikologi"
    ],
    facts: [
      "Freud menggunakan metode asosiasi bebas dan analisis mimpi.",
      "Meskipun banyak klaimnya direvisi, pengaruh historisnya terhadap psikologi tidak terbantahkan."
    ]
  },
  {
    title: "Eksperimen Little Albert",
    year: "1920 - John B. Watson & Rosalie Rayner",
    tag: ["Behaviorisme", "Emosi"],
    summary: "Watson dan Rayner mendemonstrasikan bahwa rasa takut dapat dipelajari melalui kondisioning klasik pada manusia. Bayi bernama Albert dikondisikan untuk takut pada tikus putih, dan ketakutan itu generalisasi ke objek berbulu lainnya.",
    impacts: [
      "Menjadi bukti empiris bahwa emosi dapat dikondisikan pada manusia",
      "Memperkuat dominasi behaviorisme dalam psikologi Amerika selama beberapa dekade",
      "Menjadi studi kasus penting dalam diskusi etika penelitian psikologi"
    ],
    facts: [
      "Identitas asli 'Little Albert' baru terungkap puluhan tahun kemudian.",
      "Eksperimen ini sering dikritik karena masalah etika dan metodologi."
    ]
  },
  {
    title: "Hukum Efek (Law of Effect)",
    year: "1911 - Edward Thorndike",
    tag: ["Behaviorisme", "Belajar"],
    summary: "Thorndike merumuskan hukum efek berdasarkan eksperimen 'puzzle box' pada kucing. Perilaku yang diikuti konsekuensi memuaskan cenderung diulang, sedangkan perilaku yang diikuti konsekuensi tidak memuaskan cenderung ditinggalkan.",
    impacts: [
      "Menjadi cikal bakal teori operant conditioning yang kemudian dikembangkan Skinner",
      "Meletakkan dasar bagi analisis perilaku dan modifikasi perilaku",
      "Mempengaruhi desain pembelajaran dan manajemen kelas"
    ],
    facts: [
      "Thorndike juga dikenal karena kontribusinya pada tes inteligensi dan pendidikan.",
      "Hukum efek merupakan salah satu prinsip paling awal dalam psikologi belajar."
    ]
  },
  {
    title: "Insight Learning pada Simpanse",
    year: "1920-an - Wolfgang Köhler",
    tag: ["Gestalt", "Kognitif"],
    summary: "Köhler mengamati bahwa simpanse dapat memecahkan masalah secara tiba-tiba melalui 'insight', bukan melalui trial and error bertahap. Simpanse menggabungkan alat dan mengatur strategi untuk mencapai makanan, menunjukkan kemampuan kognitif tingkat tinggi.",
    impacts: [
      "Menantang pandangan behavioris bahwa pembelajaran hanya bersifat asosiatif",
      "Memperkuat pendekatan Gestalt dalam memahami pemecahan masalah",
      "Membuka penelitian tentang kognisi hewan dan pembelajaran kompleks"
    ],
    facts: [
      "Eksperimen dilakukan di Stasiun Penelitian Antropoid di Tenerife.",
      "Köhler adalah salah satu pendiri psikologi Gestalt."
    ]
  },
  {
    title: "Peta Kognitif pada Tikus",
    year: "1948 - Edward Tolman",
    tag: ["Kognitif", "Belajar"],
    summary: "Tolman menunjukkan bahwa tikus membentuk 'peta kognitif' internal tentang labirin, bukan sekadar rangkaian respons stimulus-respons. Tikus dapat mengambil jalur alternatif secara fleksibel ketika jalur utama diblokir, menunjukkan adanya representasi mental spasial.",
    impacts: [
      "Menjadi bukti kuat bahwa pembelajaran dapat bersifat kognitif, bukan hanya behavioral",
      "Mempengaruhi perkembangan psikologi kognitif dan teori representasi mental",
      "Membuka jalan bagi penelitian tentang navigasi spasial dan memori"
    ],
    facts: [
      "Tolman memperkenalkan konsep 'latent learning' melalui eksperimennya.",
      "Konsep peta kognitif kemudian diperluas ke penelitian neurosains tentang place cells."
    ]
  },
  {
    title: "Operant Conditioning dan Skinner Box",
    year: "1930-an-1950-an - B.F. Skinner",
    tag: ["Behaviorisme", "Belajar"],
    summary: "Skinner mengembangkan analisis eksperimental perilaku melalui 'Skinner box', di mana hewan belajar menekan tuas atau mematuk tombol untuk mendapatkan penguatan. Ia membedakan penguatan positif, penguatan negatif, hukuman, dan extinction.",
    impacts: [
      "Menjadi kerangka utama dalam analisis perilaku terapan (Applied Behavior Analysis)",
      "Mempengaruhi desain lingkungan belajar, terapi, dan intervensi perilaku",
      "Memperkenalkan jadwal penguatan yang menjelaskan pola respons yang kompleks"
    ],
    facts: [
      "Skinner juga menulis novel utopis 'Walden Two' yang menerapkan prinsip behavioris.",
      "Konsep shaping dan chaining berasal dari tradisi operant conditioning."
    ]
  },
  {
    title: "Eksperimen Boneka Bobo",
    year: "1961 - Albert Bandura",
    tag: ["Sosial", "Belajar"],
    summary: "Bandura menunjukkan bahwa anak-anak meniru agresi yang ditunjukkan oleh model dewasa terhadap boneka Bobo. Temuan ini membuktikan bahwa pembelajaran observasional (modeling) dapat terjadi tanpa penguatan langsung pada anak.",
    impacts: [
      "Menjadi dasar teori belajar sosial (social cognitive theory)",
      "Mengubah cara pandang tentang agresi dan media, termasuk dampak tayangan kekerasan",
      "Memperkenalkan konsep self-efficacy dan reciprocal determinism"
    ],
    facts: [
      "Eksperimen ini melibatkan anak-anak prasekolah sebagai partisipan.",
      "Bandura kemudian memperluas teorinya menjadi social cognitive theory."
    ]
  },
  {
    title: "Konformitas Asch",
    year: "1951 - Solomon Asch",
    tag: ["Sosial", "Persepsi"],
    summary: "Asch menunjukkan bahwa individu sering mengubah penilaian yang jelas benar agar sesuai dengan mayoritas kelompok. Dalam eksperimen garis, partisipan diminta memilih garis yang sama panjang, namun jawaban mayoritas yang salah mempengaruhi keputusan mereka.",
    impacts: [
      "Menjadi bukti klasik tentang kekuatan tekanan sosial normatif",
      "Mempengaruhi penelitian tentang konformitas, obedience, dan dinamika kelompok",
      "Relevan dalam memahami perilaku dalam rapat, kelompok kerja, dan media sosial"
    ],
    facts: [
      "Sekitar 75% partisipan setidaknya sekali ikut mayoritas yang salah.",
      "Eksperimen ini sering dibandingkan dengan studi Milgram tentang obedience."
    ]
  },
  {
    title: "Eksperimen Kepatuhan Milgram",
    year: "1963 - Stanley Milgram",
    tag: ["Sosial", "Etika"],
    summary: "Milgram menguji sejauh mana individu bersedia menyakiti orang lain ketika diperintahkan oleh figur otoritas. Partisipan diminta memberikan 'sengatan listrik' yang meningkat kepada seorang 'murid', dan mayoritas mematuhi hingga level tertinggi.",
    impacts: [
      "Menjadi studi paling terkenal tentang obedience to authority",
      "Memicu debat besar tentang etika penelitian psikologi",
      "Mempengaruhi pemahaman tentang perilaku kolektif, birokrasi, dan kekerasan"
    ],
    facts: [
      "Sekitar 65% partisipan melanjutkan hingga 450 volt dalam kondisi awal.",
      "Eksperimen ini telah direplikasi dalam berbagai variasi lintas budaya."
    ]
  },
  {
    title: "Teori Disonansi Kognitif",
    year: "1957 - Leon Festinger",
    tag: ["Sosial", "Kognitif"],
    summary: "Festinger mengusulkan bahwa individu mengalami ketegangan psikologis ketika keyakinan dan perilaku mereka tidak konsisten (disonansi). Untuk mengurangi ketegangan, mereka cenderung mengubah keyakinan atau membenarkan perilaku tersebut.",
    impacts: [
      "Menjadi salah satu teori paling berpengaruh dalam psikologi sosial",
      "Menjelaskan fenomena seperti pembenaran usaha dan perubahan sikap pasca-keputusan",
      "Diterapkan dalam pemasaran, pendidikan, dan komunikasi kesehatan"
    ],
    facts: [
      "Studi '$1 vs $20' Festinger dan Carlsmith menjadi demonstrasi klasik.",
      "Disonansi kognitif masih menjadi topik penelitian aktif hingga saat ini."
    ]
  },
  {
    title: "Studi Monyet Harlow",
    year: "1958 - Harry Harlow",
    tag: ["Perkembangan", "Kelekatan"],
    summary: "Harlow menunjukkan bahwa bayi monyet lebih memilih 'ibu' kain yang lembut daripada 'ibu' kawat yang menyediakan susu. Temuan ini membuktikan bahwa kenyamanan kontak (contact comfort) lebih penting daripada pemenuhan kebutuhan fisiologis semata dalam pembentukan kelekatan.",
    impacts: [
      "Mengguncang teori kelekatan yang menekankan pemenuhan kebutuhan makan",
      "Menjadi dasar bagi teori kelekatan Bowlby dan Ainsworth",
      "Memicu perhatian terhadap dampak deprivasi sosial pada perkembangan anak"
    ],
    facts: [
      "Eksperimen ini dianggap kontroversial dari segi etika karena menyebabkan distress pada hewan.",
      "Harlow juga meneliti isolasi sosial dan dampaknya terhadap perkembangan sosial."
    ]
  },
  {
    title: "Strange Situation dan Pola Kelekatan",
    year: "1970 - Mary Ainsworth",
    tag: ["Perkembangan", "Kelekatan"],
    summary: "Ainsworth mengembangkan prosedur 'Strange Situation' untuk mengamati pola kelekatan bayi terhadap pengasuh. Ia mengidentifikasi tiga pola utama: secure, anxious-ambivalent, dan avoidant, yang kemudian diperluas dengan disorganized.",
    impacts: [
      "Menjadi metode standar untuk mengukur kualitas kelekatan pada anak",
      "Menghubungkan pola kelekatan awal dengan hubungan sosial di masa dewasa",
      "Mempengaruhi praktik pengasuhan, pendidikan anak usia dini, dan psikoterapi"
    ],
    facts: [
      "Prosedur ini melibatkan serangkaian perpisahan dan pertemuan kembali singkat.",
      "Ainsworth juga dikenal karena kontribusinya pada penelitian tentang pengasuhan di Uganda."
    ]
  },
  {
    title: "Teori Perkembangan Kognitif Piaget",
    year: "1952 - Jean Piaget",
    tag: ["Perkembangan", "Kognitif"],
    summary: "Piaget mengusulkan bahwa anak melewati tahap-tahap perkembangan kognitif yang berbeda: sensorimotor, praoperasional, operasional konkret, dan operasional formal. Setiap tahap ditandai oleh cara berpikir yang khas dan keterbatasan tertentu.",
    impacts: [
      "Mengubah pemahaman tentang bagaimana anak berpikir dan belajar",
      "Mempengaruhi pendidikan anak usia dini dan desain kurikulum",
      "Menjadi fondasi bagi penelitian tentang perkembangan konsep, bahasa, dan moral"
    ],
    facts: [
      "Piaget mengamati anak-anaknya sendiri secara sistematis untuk mengembangkan teorinya.",
      "Konsep object permanence dan konservasi berasal dari penelitiannya."
    ]
  },
  {
    title: "Eksperimen Penjara Stanford",
    year: "1971 - Philip Zimbardo",
    tag: ["Sosial", "Etika"],
    summary: "Zimbardo mensimulasikan lingkungan penjara dengan partisipan yang dibagi menjadi 'tahanan' dan 'penjaga'. Dalam waktu singkat, muncul perilaku otoriter dari penjaga dan stres berat pada tahanan, menunjukkan kekuatan peran sosial dan situasi.",
    impacts: [
      "Menjadi studi klasik tentang pengaruh situasi terhadap perilaku",
      "Memicu kritik metodologis dan etika yang signifikan",
      "Sering dikutip dalam diskusi tentang kekerasan institusional dan deindividuasi"
    ],
    facts: [
      "Eksperimen dihentikan lebih awal setelah enam hari, bukan dua minggu yang direncanakan.",
      "Rekaman dan wawancara ulang menunjukkan adanya demand characteristics dan bias eksperimenter."
    ]
  },
  {
    title: "Eksperimen Rosenhan",
    year: "1973 - David Rosenhan",
    tag: ["Klinis", "Psikopatologi"],
    summary: "Rosenhan mengirim 'pseudopasien' sehat ke rumah sakit jiwa untuk menguji validitas diagnosis psikiatri. Semua pseudopasien diterima sebagai pasien, dan label diagnosis mereka bertahan meskipun perilaku mereka normal.",
    impacts: [
      "Mengguncang kepercayaan terhadap validitas diagnosis psikiatri saat itu",
      "Mendorong revisi sistem klasifikasi dan peningkatan prosedur diagnostik",
      "Menjadi studi penting tentang stigma dan efek labeling"
    ],
    facts: [
      "Studi ini diterbitkan dengan judul 'On Being Sane in Insane Places'.",
      "Metodologi dan interpretasinya tetap menjadi bahan debat hingga kini."
    ]
  },
  {
    title: "Learned Helplessness",
    year: "1967/1975 - Martin Seligman & Steven Maier",
    tag: ["Klinis", "Belajar"],
    summary: "Seligman dan Maier menemukan bahwa hewan yang mengalami stimulus aversif yang tidak dapat dihindari menjadi pasif dan tidak berusaha melarikan diri ketika kemudian diberi kesempatan. Fenomena ini disebut learned helplessness dan kemudian diterapkan pada manusia.",
    impacts: [
      "Menjadi model penting untuk memahami depresi dan apati",
      "Mendorong pengembangan terapi kognitif untuk mengubah atribusi maladaptif",
      "Menjadi dasar bagi penelitian tentang optimisme dan resiliensi"
    ],
    facts: [
      "Seligman kemudian mengembangkan konsep learned optimism sebagai antithesis.",
      "Teori ini mempengaruhi psikologi klinis, pendidikan, dan perilaku organisasi."
    ]
  },
  {
    title: "Efek Misinformasi dan Memori Saksi Mata",
    year: "1970-an - Elizabeth Loftus",
    tag: ["Kognitif", "Hukum"],
    summary: "Loftus menunjukkan bahwa memori manusia bersifat rekonstruktif dan rentan terhadap distorsi. Informasi yang menyesatkan setelah suatu peristiwa dapat mengubah ingatan seseorang tentang peristiwa tersebut, termasuk detail penting dalam kesaksian saksi mata.",
    impacts: [
      "Mengubah praktik peradilan terkait kesaksian saksi mata",
      "Mendorong reformasi prosedur identifikasi tersangka dan wawancara saksi",
      "Menjadi dasar bagi penelitian tentang false memory dan sugestibilitas"
    ],
    facts: [
      "Eksperimen 'stop sign vs yield sign' menjadi demonstrasi klasik efek misinformasi.",
      "Loftus juga meneliti implantasi memori palsu tentang peristiwa yang tidak pernah terjadi."
    ]
  },
  {
    title: "Penelitian Otak Terbelah (Split-Brain)",
    year: "1967 - Roger Sperry & Michael Gazzaniga",
    tag: ["Neurosains", "Kognitif"],
    summary: "Sperry dan Gazzaniga meneliti pasien yang menjalani pemutusan corpus callosum untuk mengobati epilepsi. Mereka menemukan bahwa dua hemisfer otak dapat berfungsi secara independen, dengan kemampuan dan kesadaran yang berbeda, terutama terkait bahasa dan pemrosesan visual.",
    impacts: [
      "Memberikan bukti kuat tentang lateralisasi fungsi otak",
      "Membuka bidang penelitian tentang kesadaran terbelah dan spesialisasi hemisfer",
      "Mempengaruhi pemahaman tentang hubungan antara otak dan perilaku"
    ],
    facts: [
      "Sperry menerima Hadiah Nobel pada 1981 untuk penelitian ini.",
      "Eksperimen ini menjadi dasar bagi banyak diskusi tentang kesadaran dan diri."
    ]
  },
  {
    title: "Penemuan Mirror Neurons",
    year: "1996 - Giacomo Rizzolatti dkk.",
    tag: ["Neurosains", "Sosial"],
    summary: "Rizzolatti dan timnya menemukan neuron di area premotor monyet yang aktif baik ketika monyet melakukan suatu tindakan maupun ketika mengamati monyet lain melakukan tindakan yang sama. Neuron ini kemudian disebut mirror neurons.",
    impacts: [
      "Menjadi kandidat mekanisme saraf untuk empati, imitasi, dan pemahaman niat",
      "Memicu gelombang penelitian tentang dasar neural interaksi sosial",
      "Menjadi topik populer dalam psikologi sosial, perkembangan, dan psikopatologi"
    ],
    facts: [
      "Penemuan ini awalnya tidak disengaja saat merekam aktivitas neuron motorik.",
      "Peran mirror neurons pada manusia masih menjadi area penelitian yang aktif dan diperdebatkan."
    ]
  },
  {
    title: "Penemuan Place Cells",
    year: "1971 - John O'Keefe & Jonathan Dostrovsky",
    tag: ["Neurosains", "Kognitif"],
    summary: "O'Keefe dan Dostrovsky menemukan neuron di hippocampus tikus yang aktif secara selektif ketika tikus berada di lokasi tertentu dalam lingkungannya. Neuron ini disebut place cells dan merupakan dasar representasi spasial di otak.",
    impacts: [
      "Meletakkan dasar bagi pemahaman tentang navigasi spasial dan memori",
      "Membuka jalan bagi penemuan grid cells dan penelitian tentang peta kognitif",
      "Mempengaruhi teori tentang bagaimana otak membentuk representasi lingkungan"
    ],
    facts: [
      "O'Keefe menerima Hadiah Nobel Kedokteran pada 2014 bersama May-Britt Moser dan Edvard Moser.",
      "Place cells juga ditemukan pada manusia dan primata."
    ]
  },
  {
    title: "Efek Pygmalion (Rosenthal Effect)",
    year: "1966 - Robert Rosenthal & Lenore Jacobson",
    tag: ["Pendidikan", "Sosial"],
    summary: "Rosenthal dan Jacobson menunjukkan bahwa ekspektasi guru terhadap siswa dapat memengaruhi kinerja siswa secara nyata. Siswa yang secara acak dilabeli sebagai 'akan berkembang pesat' menunjukkan peningkatan prestasi yang lebih besar dibanding kelompok kontrol.",
    impacts: [
      "Menjadi bukti klasik tentang self-fulfilling prophecy dalam pendidikan",
      "Mempengaruhi kesadaran tentang bias guru dan pentingnya ekspektasi positif",
      "Menjadi dasar bagi penelitian tentang expectancy effects dalam berbagai setting"
    ],
    facts: [
      "Studi ini dilakukan di sebuah sekolah dasar dan menuai kritik metodologis.",
      "Efek Rosenthal juga diteliti dalam konteks penelitian laboratorium dan organisasi."
    ]
  },
  {
    title: "Marshmallow Test dan Belohnahan Tertunda",
    year: "1968 - Walter Mischel",
    tag: ["Perkembangan", "Kognitif"],
    summary: "Mischel menguji kemampuan anak prasekolah untuk menunda kepuasan dengan menawarkan satu marshmallow sekarang atau dua marshmallow nanti. Anak yang mampu menunda lebih lama cenderung menunjukkan hasil akademik dan sosial yang lebih baik di kemudian hari.",
    impacts: [
      "Menjadi studi klasik tentang self-control dan delayed gratification",
      "Mempengaruhi penelitian tentang fungsi eksekutif dan regulasi diri",
      "Replikasi dan reinterpretasi later menunjukkan pentingnya faktor lingkungan dan sosial ekonomi"
    ],
    facts: [
      "Studi longitudinal asli melibatkan anak-anak dari Stanford University's Bing Nursery School.",
      "Beberapa replikasi menemukan efek yang lebih kecil setelah mengontrol faktor sosioekonomi."
    ]
  },
  {
    title: "Efek Bystander",
    year: "1968 - John Darley & Bibb Latané",
    tag: ["Sosial", "Prososial"],
    summary: "Darley dan Latané menunjukkan bahwa semakin banyak orang yang menyaksikan keadaan darurat, semakin kecil kemungkinan salah satu dari mereka untuk menolong. Fenomena ini disebut bystander effect dan dijelaskan melalui difusi tanggung jawab.",
    impacts: [
      "Menjadi salah satu temuan paling terkenal dalam psikologi sosial",
      "Mempengaruhi pelatihan pertolongan pertama dan kesadaran publik tentang respons darurat",
      "Memicu penelitian tentang perilaku prososial dan pengambilan keputusan moral"
    ],
    facts: [
      "Studi ini dipicu oleh kasus pembunuhan Kitty Genovese yang kontroversial.",
      "Efek ini telah direplikasi dalam berbagai konteks, termasuk daring."
    ]
  },
  {
    title: "Eksperimen Gua Pencuri (Robbers Cave)",
    year: "1954 - Muzafer Sherif",
    tag: ["Sosial", "Konflik"],
    summary: "Sherif dan timnya menciptakan konflik antar kelompok dalam setting kamp musim panas di Robbers Cave. Dua kelompok anak laki-laki yang awalnya harmonis menjadi bermusuhan setelah diperkenalkan kompetisi untuk sumber daya terbatas, dan konflik berkurang setelah diperkenalkan tujuan superordinat.",
    impacts: [
      "Menjadi bukti klasik tentang teori konflik realistis dan pembentukan identitas kelompok",
      "Mempengaruhi pemahaman tentang prasangka, diskriminasi, dan resolusi konflik",
      "Menjadi dasar bagi teori identitas sosial dan penelitian tentang perdamaian antar kelompok"
    ],
    facts: [
      "Eksperimen ini dilakukan dalam tiga tahap: pembentukan kelompok, konflik, dan rekonsiliasi.",
      "Metodologi dan etikanya telah menjadi subjek kritik dan reinterpretasi."
    ]
  },
  {
    title: "Fasilitasi Sosial",
    year: "1897 - Norman Triplett",
    tag: ["Sosial", "Performa"],
    summary: "Triplett mengamati bahwa pesepeda bersepeda lebih cepat ketika berkompetisi dengan orang lain dibandingkan ketika bersepeda sendirian. Ia melakukan eksperimen pertama dalam psikologi sosial untuk menguji efek kehadiran orang lain terhadap performa.",
    impacts: [
      "Menjadi eksperimen laboratorium pertama dalam psikologi sosial",
      "Meletakkan dasar bagi penelitian tentang fasilitasi sosial dan inhibisi sosial",
      "Mempengaruhi pemahaman tentang performa dalam konteks kelompok dan kompetisi"
    ],
    facts: [
      "Triplett terinspirasi oleh catatan waktu balap sepeda.",
      "Efek fasilitasi sosial kemudian dijelaskan melalui arousal dan evaluasi sosial."
    ]
  },
  {
    title: "Efek Ringelmann",
    year: "1882 - Maximilian Ringelmann",
    tag: ["Sosial", "Kelompok"],
    summary: "Ringelmann menemukan bahwa produktivitas individu menurun ketika mereka bekerja dalam kelompok, sebuah fenomena yang kemudian dikenal sebagai social loafing. Semakin besar kelompok, semakin kecil kontribusi rata-rata per individu.",
    impacts: [
      "Menjadi temuan awal tentang loafing dalam kerja kelompok",
      "Mempengaruhi desain kerja tim dan manajemen organisasi",
      "Memicu penelitian tentang akuntabilitas dan motivasi dalam kelompok"
    ],
    facts: [
      "Ringelmann adalah seorang insinyur pertanian yang meneliti kerja tim pada hewan dan manusia.",
      "Efek ini kemudian diperluas oleh Latané dan rekan-rekannya pada 1970-an."
    ]
  },
  {
    title: "Efek Stroop",
    year: "1935 - J. Ridley Stroop",
    tag: ["Kognitif", "Atensi"],
    summary: "Stroop menunjukkan bahwa orang lebih lambat dan lebih rentan salah ketika diminta menyebutkan warna tinta kata yang ditulis dalam warna berbeda (misalnya, kata 'MERAH' ditulis dengan tinta biru). Interferensi ini menunjukkan otomatisasi membaca dan pentingnya atensi selektif.",
    impacts: [
      "Menjadi salah satu tugas eksperimental paling banyak digunakan dalam psikologi kognitif",
      "Digunakan untuk mengukur fungsi eksekutif, inhibisi, dan atensi",
      "Menjadi alat penting dalam penelitian neurosains kognitif dan psikologi klinis"
    ],
    facts: [
      "Stroop awalnya menerbitkan temuannya dalam artikel yang relatif singkat.",
      "Tugas Stroop telah diadaptasi untuk berbagai modalitas dan populasi."
    ]
  },
  {
    title: "Efek Hawthorne",
    year: "1939 - Fritz Roethlisberger & W.J. Dickson",
    tag: ["Industri & Organisasi", "Metodologi"],
    summary: "Studi di pabrik Hawthorne Western Electric menemukan bahwa perubahan kondisi kerja (seperti pencahayaan) meningkatkan produktivitas, tetapi peningkatan juga terjadi ketika kondisi dikembalikan. Fenomena ini menunjukkan bahwa perhatian dan pengamatan terhadap pekerja dapat memengaruhi perilaku mereka.",
    impacts: [
      "Menjadi tonggak dalam psikologi industri dan organisasi",
      "Memicu kesadaran tentang pentingnya faktor sosial dan psikologis di tempat kerja",
      "Menjadi pelajaran metodologis tentang efek eksperimenter dan reaktivitas"
    ],
    facts: [
      "Interpretasi asli tentang Hawthorne effect telah direvisi oleh analisis historis later.",
      "Studi ini membantu menggeser fokus dari faktor fisik ke faktor manusia dalam manajemen."
    ]
  },
  {
    title: "Efek Barnum (Forer Effect)",
    year: "1948 - Bertram Forer",
    tag: ["Kepribadian", "Psikometri"],
    summary: "Forer menunjukkan bahwa individu cenderung menerima deskripsi kepribadian yang umum dan ambigu sebagai akurat untuk diri mereka sendiri. Dalam eksperimennya, siswa memberikan rating tinggi terhadap deskripsi kepribadian yang sebenarnya sama untuk semua orang.",
    impacts: [
      "Menjadi peringatan penting tentang validitas asesmen kepribadian dan astrologi",
      "Mempengaruhi penelitian tentang bias konfirmasi dan penerimaan umpan balik",
      "Sering dikutip dalam kritik terhadap tes kepribadian populer dan pseudosains"
    ],
    facts: [
      "Forer menyusun deskripsi dari berbagai sumber astrologi.",
      "Efek ini juga dikenal sebagai 'subjective validation'."
    ]
  },
  {
    title: "Yale Attitude Change dan Sleeper Effect",
    year: "1951 - Carl Hovland & Walter Weiss",
    tag: ["Sosial", "Persuasi"],
    summary: "Hovland dan Weiss meneliti bagaimana kredibilitas sumber memengaruhi perubahan sikap. Mereka menemukan bahwa pesan dari sumber yang kurang kredibel dapat menjadi lebih persuasif seiring waktu, sebuah fenomena yang disebut sleeper effect.",
    impacts: [
      "Menjadi landasan bagi penelitian tentang persuasi dan komunikasi",
      "Mempengaruhi strategi kampanye kesehatan dan iklan",
      "Memperkenalkan pentingnya faktor waktu dalam perubahan sikap"
    ],
    facts: [
      "Sleeper effect terjadi ketika individu lupa sumber pesan tetapi mengingat isinya.",
      "Hovland adalah pelopor penelitian eksperimental tentang komunikasi persuasif."
    ]
  },
  {
    title: "Groupthink",
    year: "1952/1972 - Irving Janis",
    tag: ["Sosial", "Pengambilan Keputusan"],
    summary: "Janis mengidentifikasi fenomena groupthink, di mana keinginan untuk harmoni dan konformitas dalam kelompok mengalahkan penilaian kritis terhadap alternatif. Gejalanya meliputi ilusi kebal, sensor diri, dan tekanan terhadap anggota yang berbeda pendapat.",
    impacts: [
      "Menjadi kerangka penting untuk menganalisis kegagalan pengambilan keputusan kelompok",
      "Mempengaruhi praktik rapat, manajemen, dan kebijakan organisasi",
      "Sering dikutip dalam studi kasus bencana dan keputusan politik yang salah"
    ],
    facts: [
      "Janis menganalisis keputusan seperti invasi Teluk Babi dan Perang Vietnam.",
      "Istilah 'groupthink' telah menjadi bagian dari kosakata populer."
    ]
  },
  {
    title: "Two-Factor Theory of Emotion",
    year: "1962 - Stanley Schachter & Jerome Singer",
    tag: ["Emosi", "Sosial"],
    summary: "Schachter dan Singer mengusulkan bahwa emosi terdiri dari dua komponen: arousal fisiologis dan label kognitif. Dalam eksperimen mereka, partisipan yang diberi adrenalin dan berada dalam situasi sosial yang berbeda melaporkan emosi yang sesuai dengan konteks, menunjukkan bahwa label kognitif menentukan kualitas emosi.",
    impacts: [
      "Menjadi teori kognitif paling berpengaruh tentang emosi",
      "Mempengaruhi penelitian tentang atribusi arousal dan misatribusi",
      "Menjadi dasar bagi pemahaman tentang bagaimana konteks sosial membentuk pengalaman emosional"
    ],
    facts: [
      "Eksperimen ini sering disebut 'Schachter-Singer experiment'.",
      "Teori ini kemudian direvisi dan diperdebatkan, tetapi tetap menjadi tonggak dalam psikologi emosi."
    ]
  },
  {
    title: "Efek McGurk",
    year: "1976 - Harry McGurk",
    tag: ["Persepsi", "Multisensori"],
    summary: "McGurk menemukan bahwa persepsi suara dapat berubah ketika seseorang melihat gerakan bibir yang tidak sesuai. Ketika audio 'ba' dipasangkan dengan visual 'ga', partisipan mendengar 'da', menunjukkan integrasi multisensori dalam persepsi bicara.",
    impacts: [
      "Menjadi bukti klasik bahwa persepsi bersifat multisensori, bukan hanya modalitas tunggal",
      "Mempengaruhi penelitian tentang integrasi sensorik dan persepsi bicara",
      "Relevan untuk desain antarmuka, dubbing, dan teknologi komunikasi"
    ],
    facts: [
      "Efek ini awalnya ditemukan secara tidak sengaja saat McGurk menguji persepsi fonem.",
      "Efek McGurk sangat kuat dan sulit diabaikan bahkan ketika orang tahu tentang efek tersebut."
    ]
  },
  {
    title: "Eksperimen Libet dan Kesadaran",
    year: "1983 - Benjamin Libet",
    tag: ["Neurosains", "Kesadaran"],
    summary: "Libet mengukur aktivitas otak dan melaporkan bahwa potensi kesiapan (readiness potential) muncul beberapa ratus milidetik sebelum partisipan melaporkan niat sadar untuk bertindak. Temuan ini memicu debat tentang peran kesadaran dalam tindakan sukarela.",
    impacts: [
      "Menjadi eksperimen paling terkenal tentang neural correlates of consciousness",
      "Memicu diskusi filosofis dan ilmiah tentang free will",
      "Mempengaruhi penelitian tentang timing kesadaran dan pengambilan keputusan"
    ],
    facts: [
      "Libet menggunakan EEG untuk mengukur aktivitas otak dan laporan subjektif tentang waktu niat.",
      "Interpretasi hasilnya tetap kontroversial dan telah direplikasi dengan metode modern."
    ]
  },
  {
    title: "Theory of Mind",
    year: "1980-an - David Premack & Guy Woodruff",
    tag: ["Perkembangan", "Sosial Kognitif"],
    summary: "Premack dan Woodruff memperkenalkan istilah theory of mind untuk menggambarkan kemampuan individu memahami bahwa orang lain memiliki keyakinan, keinginan, dan niat yang berbeda dari diri sendiri. Kemampuan ini berkembang pada anak usia sekitar 4-5 tahun dan mendasari interaksi sosial yang kompleks.",
    impacts: [
      "Menjadi konsep kunci dalam psikologi perkembangan dan psikopatologi",
      "Defisit theory of mind ditemukan pada gangguan spektrum autisme",
      "Mempengaruhi penelitian tentang empati, kerja sama, dan moralitas"
    ],
    facts: [
      "Salah satu tes theory of mind yang paling terkenal adalah false-belief task (Sally-Anne test).",
      "Kemampuan ini juga diteliti pada primata dan hewan lain."
    ]
  },
  {
    title: "Attachment Theory",
    year: "1950-an - John Bowlby",
    tag: ["Perkembangan", "Kelekatan"],
    summary: "Bowlby mengusulkan bahwa kelekatan awal antara bayi dan pengasuh merupakan kebutuhan biologis yang penting untuk kelangsungan hidup dan perkembangan sosial-emosional. Ia menekankan bahwa gangguan kelekatan dapat berdampak jangka panjang pada kesehatan mental.",
    impacts: [
      "Menjadi kerangka utama untuk memahami hubungan awal dan dampaknya",
      "Mempengaruhi Ainsworth dalam mengembangkan Strange Situation",
      "Menjadi dasar bagi intervensi parenting dan kebijakan perlindungan anak"
    ],
    facts: [
      "Bowlby bekerja sama dengan James Robertson dalam studi tentang anak yang dipisahkan dari orang tua.",
      "Teori kelekatan telah diperluas ke hubungan romantis dewasa."
    ]
  },
  {
    title: "Cognitive Behavioral Therapy (CBT)",
    year: "1960-an - Aaron Beck",
    tag: ["Klinis", "Terapi"],
    summary: "Beck mengembangkan CBT berdasarkan pengamatannya bahwa depresi sering disertai distorsi kognitif dan keyakinan maladaptif. CBT berfokus pada mengidentifikasi dan mengubah pola pikir serta perilaku yang tidak membantu, dan telah menjadi salah satu terapi paling banyak diteliti.",
    impacts: [
      "Menjadi terapi lini pertama untuk depresi, kecemasan, dan banyak gangguan lain",
      "Mengubah praktik klinis dengan pendekatan yang terstruktur dan berfokus pada bukti",
      "Mendorong pengembangan manual terapi dan penelitian hasil psikoterapi"
    ],
    facts: [
      "Beck awalnya adalah psikoanalis yang kemudian beralih ke pendekatan kognitif.",
      "CBT memiliki basis bukti yang sangat kuat dan digunakan secara global."
    ]
  },
  {
    title: "Learned Optimism",
    year: "1990 - Martin Seligman",
    tag: ["Klinis", "Psikologi Positif"],
    summary: "Seligman mengembangkan konsep learned optimism, yaitu kemampuan untuk mengubah pola pikir pesimis menjadi optimis melalui pelatihan kognitif. Ia menunjukkan bahwa gaya explanatory yang optimis dapat dipelajari dan berkorelasi dengan kesehatan mental yang lebih baik.",
    impacts: [
      "Menjadi salah satu fondasi psikologi positif",
      "Mempengaruhi program pencegahan depresi dan intervensi kesejahteraan",
      "Memperkenalkan pentingnya faktor non-patologis dalam psikologi klinis"
    ],
    facts: [
      "Seligman juga dikenal karena konsep learned helplessness dan karakter strengths.",
      "Bukti efektivitas learned optimism bervariasi tergantung konteks dan implementasi."
    ]
  },
  {
    title: "Growth Mindset",
    year: "2006 - Carol Dweck",
    tag: ["Pendidikan", "Motivasi"],
    summary: "Dweck membedakan antara fixed mindset (keyakinan bahwa kemampuan bersifat tetap) dan growth mindset (keyakinan bahwa kemampuan dapat berkembang melalui usaha dan strategi). Ia menunjukkan bahwa growth mindset berkaitan dengan ketahanan dan prestasi akademik yang lebih baik.",
    impacts: [
      "Mempengaruhi praktik pendidikan dan intervensi motivasi di sekolah",
      "Menjadi topik populer dalam pengembangan profesional guru",
      "Memicu penelitian tentang bagaimana keyakinan tentang kemampuan memengaruhi pembelajaran"
    ],
    facts: [
      "Intervensi growth mindset telah diuji dalam berbagai eksperimen skala besar.",
      "Efeknya cenderung paling kuat pada siswa yang berisiko atau berprestasi rendah."
    ]
  },
  {
    title: "Grit",
    year: "2007 - Angela Duckworth",
    tag: ["Kepribadian", "Pendidikan"],
    summary: "Duckworth memperkenalkan grit sebagai kombinasi passion dan perseverance untuk tujuan jangka panjang. Ia menemukan bahwa grit memprediksi keberhasilan di berbagai domain, termasuk pendidikan, militer, dan kompetisi, melebihi prediksi dari IQ atau bakat.",
    impacts: [
      "Menjadi populer dalam diskusi tentang faktor non-kognitif dalam kesuksesan",
      "Mempengaruhi program pengembangan karakter dan pendidikan",
      "Memicu perdebatan tentang validitas prediktif dan generalisasi lintas budaya"
    ],
    facts: [
      "Grit Scale dikembangkan untuk mengukur konstruk ini.",
      "Replikasi dan meta-analisis menunjukkan efek yang lebih moderat daripada klaim awal."
    ]
  },
  {
    title: "Emotional Intelligence",
    year: "1990 - Peter Salovey & John Mayer",
    tag: ["Kepribadian", "Sosial"],
    summary: "Salovey dan Mayer mendefinisikan kecerdasan emosional sebagai kemampuan untuk memantau, memahami, dan mengelola emosi diri sendiri dan orang lain. Konsep ini kemudian dipopulerkan oleh Daniel Goleman dan menjadi populer di dunia kerja dan pendidikan.",
    impacts: [
      "Mempengaruhi pengembangan program pelatihan kepemimpinan dan keterampilan sosial",
      "Menjadi topik penelitian dalam psikologi organisasi dan pendidikan",
      "Memicu diskusi tentang pengukuran dan validitas konstruk"
    ],
    facts: [
      "Goleman mempopulerkan konsep ini melalui bukunya pada 1995.",
      "Kecerdasan emosional sering diukur dengan tes kemampuan dan laporan diri."
    ]
  },
  {
    title: "Multiple Intelligences",
    year: "1983 - Howard Gardner",
    tag: ["Kognitif", "Pendidikan"],
    summary: "Gardner mengusulkan bahwa kecerdasan tidak tunggal, melainkan terdiri dari berbagai domain seperti linguistik, logis-matematis, spasial, musikal, kinestetik, interpersonal, intrapersonal, dan naturalis. Teori ini menantang pandangan IQ tradisional.",
    impacts: [
      "Mempengaruhi pendidikan dengan mendorong pendekatan yang lebih beragam terhadap bakat siswa",
      "Memicu diskusi tentang definisi dan pengukuran kecerdasan",
      "Meskipun populer, teori ini memiliki dukungan empiris yang terbatas dibandingkan model psikometrik standar"
    ],
    facts: [
      "Gardner adalah profesor di Harvard Graduate School of Education.",
      "Teori ini sering digunakan dalam pengembangan kurikulum, meskipun kritik metodologis tetap ada."
    ]
  },
  {
    title: "Triarchic Theory of Intelligence",
    year: "1985 - Robert Sternberg",
    tag: ["Kognitif", "Psikometri"],
    summary: "Sternberg mengusulkan bahwa kecerdasan terdiri dari tiga aspek: komponensial (analitis), eksperiensial (kreatif), dan kontekstual (praktis). Teori ini menekankan bahwa kecerdasan melibatkan adaptasi terhadap lingkungan dan pemecahan masalah dunia nyata.",
    impacts: [
      "Menantang model IQ tunggal dan memperluas pemahaman tentang kecerdasan",
      "Mempengaruhi pengembangan tes dan pendidikan berbasis keterampilan praktis",
      "Memicu penelitian tentang kecerdasan praktis dan kreativitas"
    ],
    facts: [
      "Sternberg juga dikenal karena penelitiannya tentang cinta dan kebijaksanaan.",
      "Teori triarkis telah mempengaruhi diskusi tentang keadilan dalam tes kecerdasan."
    ]
  },
  {
    title: "Big Five Personality Traits",
    year: "1980-an-1990-an - Paul Costa & Robert McCrae",
    tag: ["Kepribadian", "Psikometri"],
    summary: "Costa dan McCrae mengembangkan model Lima Besar kepribadian yang terdiri dari openness, conscientiousness, extraversion, agreeableness, dan neuroticism. Model ini muncul dari analisis faktor terhadap berbagai trait dan telah menjadi kerangka kepribadian paling dominan dalam psikologi.",
    impacts: [
      "Menjadi standar dalam penelitian kepribadian dan asesmen",
      "Memungkinkan integrasi temuan lintas budaya dan lintas studi",
      "Digunakan dalam seleksi kerja, penelitian kesehatan, dan psikologi klinis"
    ],
    facts: [
      "Model ini didasarkan pada tradisi leksikal dan analisis faktor.",
      "Big Five telah direplikasi di banyak budaya dan bahasa."
    ]
  },
  {
    title: "Terror Management Theory",
    year: "1986 - Jeff Greenberg, Tom Solomon, & Tom Pyszczynski",
    tag: ["Sosial", "Eksistensial"],
    summary: "Terror Management Theory menyatakan bahwa kesadaran akan kematian menimbulkan teror eksistensial, dan manusia mengelola teror ini melalui budaya dan harga diri. Eksperimen menunjukkan bahwa pengingat kematian (mortality salience) meningkatkan pembelaan terhadap pandangan dunia budaya sendiri.",
    impacts: [
      "Menjadi salah satu teori paling banyak diuji dalam psikologi sosial",
      "Menjelaskan fenomena seperti prasangka, nasionalisme, dan konflik antar kelompok",
      "Mempengaruhi penelitian tentang agama, politik, dan perilaku kesehatan"
    ],
    facts: [
      "Teori ini berakar pada tulisan antropolog Ernest Becker.",
      "Mortality salience paradigm telah digunakan dalam ratusan eksperimen."
    ]
  },
  {
    title: "Social Identity Theory",
    year: "1979 - Henri Tajfel & John Turner",
    tag: ["Sosial", "Identitas"],
    summary: "Tajfel dan Turner mengusulkan bahwa individu memperoleh sebagian identitas dirinya dari keanggotaan dalam kelompok sosial. Mereka cenderung memfavoritkan kelompok sendiri (in-group) dan mendiskriminasi kelompok luar (out-group) bahkan ketika kelompok dibentuk secara sewenang-wenang.",
    impacts: [
      "Menjadi kerangka utama untuk memahami prasangka, diskriminasi, dan konflik antar kelompok",
      "Mempengaruhi penelitian tentang identitas sosial, politik, dan organisasi",
      "Menjadi dasar bagi intervensi untuk mengurangi konflik antar kelompok"
    ],
    facts: [
      "Eksperimen minimal group paradigm menunjukkan bahwa kategorisasi saja cukup untuk memicu bias.",
      "Teori ini telah diperluas dan diintegrasikan dengan penelitian neurosains sosial."
    ]
  }
];
