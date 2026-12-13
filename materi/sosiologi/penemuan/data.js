const data = [
  {
    title: "Hukum Tiga Tahap (Law of Three Stages)",
    year: "1830-1842 - Auguste Comte",
    tag: ["Teori Sosiologi Klasik", "Epistemologi"],
    summary: "Comte mengusulkan bahwa perkembangan pengetahuan manusia dan masyarakat melewati tiga tahap: teologis (fenomena dijelaskan oleh kekuatan adikodrati), metafisik (dijelaskan oleh entitas abstrak), dan positif (dijelaskan oleh hukum ilmiah). Tahap positif menandai kematangan sosiologi sebagai ilmu.",
    impacts: [
      "Meletakkan dasar epistemologis bagi sosiologi sebagai ilmu positif",
      "Memperkenalkan gagasan bahwa masyarakat tunduk pada hukum yang dapat dipelajari secara ilmiah",
      "Menjadi kerangka awal untuk memahami evolusi sosial dan modernitas"
    ],
    facts: [
      "Comte pertama kali menggunakan istilah 'sosiologi' pada 1838, menggantikan 'fisika sosial'.",
      "Hukum tiga tahap diuraikan dalam 'Course in Positive Philosophy' (1830-1842)."
    ]
  },
  {
    title: "Materialisme Historis dan Perjuangan Kelas",
    year: "1848 - Karl Marx & Friedrich Engels",
    tag: ["Teori Konflik", "Ekonomi Politik"],
    summary: "Marx dan Engels mengembangkan materialisme historis, yang menyatakan bahwa struktur ekonomi (basis) menentukan institusi sosial dan kesadaran (suprastruktur). Sejarah masyarakat adalah sejarah perjuangan kelas antara pemilik alat produksi (borjuis) dan pekerja (proletar).",
    impacts: [
      "Menjadi fondasi teori konflik dalam sosiologi",
      "Mempengaruhi analisis tentang ketidaksetaraan, kapitalisme, dan perubahan sosial",
      "Menjadi inspirasi bagi gerakan politik dan penelitian tentang kelas sosial"
    ],
    facts: [
      "Dinyatakan secara ringkas dalam 'Manifesto Komunis' (1848).",
      "Konsep kelas dan perjuangan kelas tetap menjadi alat analisis utama dalam sosiologi kritis."
    ]
  },
  {
    title: "Alienasi (Entfremdung)",
    year: "1844 - Karl Marx",
    tag: ["Teori Klasik", "Konsep Sosiologi"],
    summary: "Marx mengidentifikasi alienasi sebagai keterasingan pekerja dari produk kerja, proses kerja, diri sendiri sebagai produsen, dan dari orang lain. Dalam kapitalisme, pekerja tidak memiliki kendali atas apa yang diproduksi atau bagaimana memproduksinya, sehingga kerja menjadi aktivitas yang terpisah dari kemanusiaan mereka.",
    impacts: [
      "Menjadi konsep kunci untuk menganalisis dampak psikologis dan sosial kapitalisme",
      "Mempengaruhi teori kritis, psikologi sosial, dan studi tentang kerja",
      "Menjadi dasar bagi kritik terhadap dehumanisasi dalam organisasi modern"
    ],
    facts: [
      "Alienasi diuraikan dalam 'Manuscripts Ekonomi dan Filsafat 1844'.",
      "Konsep ini berbeda dari anomie Durkheim: alienasi menekankan keterasingan dari produk dan proses, sedangkan anomie menekankan ketiadaan norma."
    ]
  },
  {
    title: "Evolusi Sosial dan Survival of the Fittest",
    year: "1876 - Herbert Spencer",
    tag: ["Teori Klasik", "Evolusionisme"],
    summary: "Spencer menerapkan teori evolusi Darwin pada masyarakat, mengusulkan bahwa masyarakat berkembang dari bentuk primitif (militer) ke bentuk industri melalui diferensiasi struktural, spesialisasi fungsional, dan integrasi yang meningkat. Ia percaya bahwa seleksi alam juga berlaku pada institusi sosial.",
    impacts: [
      "Memperkenalkan perspektif evolusioner dalam sosiologi",
      "Mempengaruhi fungsionalisme awal dan teori modernisasi",
      "Menjadi dasar bagi ideologi Social Darwinism yang kemudian dikritik tajam"
    ],
    facts: [
      "Spencer menerbitkan 'The Study of Sociology' (1873), buku pertama dengan kata 'sosiologi' di judulnya.",
      "Ia dijuluki 'bapak sosiologi Inggris' meskipun teorinya kemudian banyak ditinggalkan."
    ]
  },
  {
    title: "Fakta Sosial (Social Facts)",
    year: "1895 - Émile Durkheim",
    tag: ["Teori Klasik", "Metodologi"],
    summary: "Durkheim mendefinisikan fakta sosial sebagai cara bertindak, berpikir, dan merasa yang berada di luar individu dan memiliki kekuatan memaksa untuk mengendalikannya. Fakta sosial harus dipelajari sebagai 'benda' dan dijelaskan oleh fakta sosial lain, bukan oleh keadaan psikologis individu.",
    impacts: [
      "Meletakkan dasar metodologi sosiologi sebagai disiplin mandiri",
      "Memisahkan sosiologi dari psikologi dan filsafat",
      "Menjadi prinsip dasar penelitian kuantitatif dan komparatif dalam sosiologi"
    ],
    facts: [
      "Dinyatakan dalam 'The Rules of Sociological Method' (1895).",
      "Contoh fakta sosial meliputi hukum, moral, bahasa, dan tingkat bunuh diri."
    ]
  },
  {
    title: "Solidaritas Mekanik dan Organik",
    year: "1893 - Émile Durkheim",
    tag: ["Teori Klasik", "Integrasi Sosial"],
    summary: "Durkheim membedakan solidaritas mekanik (ikatan sosial berdasarkan kesamaan dalam masyarakat sederhana) dan solidaritas organik (ikatan berdasarkan saling ketergantungan fungsional dalam masyarakat industri yang kompleks). Perubahan dari mekanik ke organik merupakan konsekuensi dari pembagian kerja yang meningkat.",
    impacts: [
      "Menjadi kerangka utama untuk memahami kohesi sosial dan perubahan masyarakat",
      "Memperkenalkan pembagian kerja sebagai variabel sosiologis kunci",
      "Mempengaruhi teori fungsionalisme dan studi tentang masyarakat modern"
    ],
    facts: [
      "Diuraikan dalam 'The Division of Labour in Society' (1893).",
      "Durkheim berargumen bahwa solidaritas organik memerlukan kesadaran kolektif yang berbeda, bukan hilangnya integrasi."
    ]
  },
  {
    title: "Studi Bunuh Diri (Le Suicide)",
    year: "1897 - Émile Durkheim",
    tag: ["Studi Klasik", "Metodologi"],
    summary: "Durkheim menganalisis data statistik bunuh diri lintas negara dan menemukan bahwa tingkat bunuh diri dipengaruhi oleh faktor sosial seperti integrasi agama, pernikahan, dan regulasi moral, bukan hanya faktor individual. Ia mengidentifikasi tipe bunuh diri egoistik, altruistik, anomik, dan fatalistik.",
    impacts: [
      "Menjadi studi empiris pertama yang menunjukkan bahwa fenomena individual dapat dijelaskan oleh faktor sosial",
      "Memperkuat legitimasi sosiologi sebagai ilmu empiris",
      "Menjadi model bagi penelitian komparatif dan analisis data sekunder"
    ],
    facts: [
      "Durkheim menggunakan data resmi dari berbagai negara Eropa.",
      "Studi ini menjadi contoh klasik bagaimana fakta sosial dapat diukur dan dianalisis secara sistematis."
    ]
  },
  {
    title: "Anomie",
    year: "1897 - Émile Durkheim",
    tag: ["Teori Klasik", "Konsep Sosiologi"],
    summary: "Anomie adalah keadaan ketiadaan norma atau disintegrasi norma dalam masyarakat, yang terjadi ketika perubahan sosial yang cepat melemahkan standar perilaku yang berlaku. Durkheim mengaitkan anomie dengan bunuh diri anomik dan dengan dampak negatif pembagian kerja yang tidak terkendali.",
    impacts: [
      "Menjadi konsep kunci untuk memahami disorganisasi sosial dan deviasi",
      "Mempengaruhi teori Merton tentang struktur sosial dan anomie",
      "Digunakan dalam studi tentang krisis, transisi sosial, dan kesehatan mental"
    ],
    facts: [
      "Istilah 'anomie' telah ada sebelumnya, tetapi Durkheim memberinya makna sosiologis yang spesifik.",
      "Robert K. Merton kemudian mengembangkan teori anomie/regangan (strain theory) pada 1938."
    ]
  },
  {
    title: "Sosiologi Verstehen dan Aksi Sosial",
    year: "1905/1922 - Max Weber",
    tag: ["Teori Klasik", "Metodologi"],
    summary: "Weber mengusulkan bahwa sosiologi harus memahami (verstehen) makna subjektif yang diberikan individu terhadap tindakan sosialnya. Aksi sosial adalah tindakan yang bermakna dan berorientasi pada orang lain. Weber mengidentifikasi empat tipe aksi sosial: rasional-instrumental, rasional-nilai, afektif, dan tradisional.",
    impacts: [
      "Memperkenalkan pendekatan interpretif dalam sosiologi",
      "Menjadi dasar bagi sosiologi humanistik dan fenomenologis",
      "Membedakan sosiologi dari ilmu alam dengan menekankan pemahaman makna"
    ],
    facts: [
      "Konsep ini diuraikan secara sistematis dalam 'Economy and Society' (1922, posthumous).",
      "Verstehen menjadi metodologi kunci bagi tradisi sosiologi interpretif."
    ]
  },
  {
    title: "Etika Protestan dan Semangat Kapitalisme",
    year: "1905 - Max Weber",
    tag: ["Studi Klasik", "Sosiologi Agama"],
    summary: "Weber berargumen bahwa etika kerja Protestan, khususnya Calvinisme, memberikan dorongan budaya bagi perkembangan kapitalisme modern. Doktrin predestinasi menimbulkan kecemasan eksistensial yang diredakan melalui kerja keras dan asketisme duniawi, yang secara tidak sengaja menciptakan semangat kapitalisme.",
    impacts: [
      "Menjadi studi klasik tentang hubungan antara agama dan ekonomi",
      "Menantang determinisme ekonomi Marx dengan menunjukkan peran faktor budaya",
      "Menjadi model bagi sosiologi agama dan sosiologi budaya"
    ],
    facts: [
      "Diterbitkan sebagai esai pada 1905 dan kemudian diperluas.",
      "Weber menekankan bahwa hubungan antara Protestanisme dan kapitalisme bersifat historis, bukan kausal universal."
    ]
  },
  {
    title: "Tipe Ideal (Ideal Type)",
    year: "1904 - Max Weber",
    tag: ["Metodologi", "Teori Klasik"],
    summary: "Tipe ideal adalah konstruksi analitis yang dibentuk oleh peneliti dengan menonjolkan ciri-ciri esensial dari suatu fenomena sosial. Tipe ideal bukan deskripsi realitas, melainkan alat heuristik untuk membandingkan dan menganalisis kasus empiris. Contohnya termasuk tipe ideal birokrasi, otoritas, dan kapitalisme.",
    impacts: [
      "Menjadi alat metodologis utama dalam sosiologi interpretif",
      "Memungkinkan analisis komparatif tanpa mengklaim generalisasi universal",
      "Digunakan secara luas dalam penelitian kualitatif dan teori sosial"
    ],
    facts: [
      "Weber menggunakan tipe ideal dalam studi tentang agama, otoritas, dan stratifikasi.",
      "Tipe ideal berbeda dari model normatif karena bersifat analitis, bukan preskriptif."
    ]
  },
  {
    title: "Birokrasi dan Rasionalisasi",
    year: "1922 - Max Weber",
    tag: ["Teori Klasik", "Organisasi"],
    summary: "Weber menganalisis birokrasi sebagai bentuk organisasi rasional-legal yang paling efisien secara teknis, ditandai oleh hierarki, aturan tertulis, impersonalitas, dan pembagian kerja. Namun, ia juga memperingatkan tentang 'iron cage' rasionalisasi yang dapat menjebak individu dalam sistem yang efisien tetapi dehumanizing.",
    impacts: [
      "Menjadi fondasi studi organisasi dan administrasi publik",
      "Memperkenalkan konsep rasionalisasi sebagai proses sosial makro",
      "Mempengaruhi kritik terhadap birokrasi dan analisis masyarakat modern"
    ],
    facts: [
      "Tipe ideal birokrasi Weber diuraikan dalam 'Economy and Society'.",
      "Konsep 'iron cage' (stahlhartes Gehäuse) menjadi metafora penting dalam teori kritis."
    ]
  },
  {
    title: "Looking-Glass Self",
    year: "1902 - Charles Horton Cooley",
    tag: ["Interaksionisme Simbolik", "Sosialisasi"],
    summary: "Cooley mengusulkan bahwa konsep diri individu terbentuk melalui interaksi sosial, khususnya melalui persepsi tentang bagaimana orang lain melihat dirinya. Proses ini melibatkan tiga komponen: bayangan tentang penampilan kita di mata orang lain, imajinasi tentang penilaian mereka, dan perasaan diri yang dihasilkan (misalnya bangga atau malu).",
    impacts: [
      "Menjadi konsep awal dalam teori sosialisasi dan pembentukan identitas",
      "Mempengaruhi interaksionisme simbolik dan psikologi sosial",
      "Menekankan bahwa diri bersifat sosial, bukan bawaan"
    ],
    facts: [
      "Diperkenalkan dalam 'Human Nature and the Social Order' (1902).",
      "Cooley juga dikenal karena pernyataannya bahwa 'diri dan masyarakat lahir kembar'."
    ]
  },
  {
    title: "Double Consciousness",
    year: "1903 - W.E.B. Du Bois",
    tag: ["Teori Kritis", "Ras dan Identitas"],
    summary: "Du Bois memperkenalkan double consciousness untuk menggambarkan pengalaman orang kulit hitam Amerika yang harus melihat diri mereka melalui dua lensa: identitas mereka sendiri dan cara masyarakat kulit putih memandang mereka. Ini menciptakan 'dua jiwa' yang saling bertentangan dalam satu tubuh.",
    impacts: [
      "Menjadi konsep fundamental dalam sosiologi ras dan studi identitas",
      "Memperkenalkan dimensi psikologis dan struktural dari penindasan rasial",
      "Mempengaruhi teori kritis, studi poskolonial, dan sosiologi afro-Amerika"
    ],
    facts: [
      "Diperkenalkan dalam 'The Souls of Black Folk' (1903).",
      "Du Bois juga terkait dengan konsep 'the veil' yang memisahkan dunia kulit hitam dan kulit putih."
    ]
  },
  {
    title: "Definisi Situasi (Definition of the Situation)",
    year: "1923 - W.I. Thomas",
    tag: ["Interaksionisme Simbolik", "Teori Sosial"],
    summary: "Thomas menyatakan bahwa 'jika orang mendefinisikan situasi sebagai nyata, maka situasi itu nyata dalam konsekuensinya.' Individu bertindak berdasarkan makna yang mereka berikan pada situasi, bukan hanya pada fitur objektif situasi tersebut. Definisi situasi dipengaruhi oleh norma sosial dan pengalaman sebelumnya.",
    impacts: [
      "Menjadi prinsip dasar interaksionisme simbolik dan konstruksionisme sosial",
      "Mempengaruhi teori labeling dan self-fulfilling prophecy",
      "Menekankan pentingnya makna subjektif dalam analisis sosiologis"
    ],
    facts: [
      "Dinyatakan dalam 'The Unadjusted Girl' (1923).",
      "Thomas juga terkenal karena studi klasik 'The Polish Peasant in Europe and America' (1918-1920) bersama Florian Znaniecki."
    ]
  },
  {
    title: "The Polish Peasant in Europe and America",
    year: "1918-1920 - W.I. Thomas & Florian Znaniecki",
    tag: ["Studi Klasik", "Metodologi Kualitatif"],
    summary: "Studi ini menganalisis surat-surat dan dokumen pribadi imigran Polandia untuk memahami proses adaptasi sosial dan perubahan identitas. Thomas dan Znaniecki mengembangkan metode penelitian biografis dan menekankan pentingnya perspektif subjektif dalam sosiologi.",
    impacts: [
      "Menjadi salah satu studi empiris pertama yang menggunakan data kualitatif secara sistematis",
      "Memperkenalkan pendekatan biografis dan analisis dokumen dalam sosiologi",
      "Mempengaruhi perkembangan metode penelitian kualitatif dan studi migrasi"
    ],
    facts: [
      "Studi ini terdiri dari lima volume dan menggunakan surat, autobiografi, dan catatan paroki.",
      "Thomas dan Znaniecki dianggap pelopor sosiologi kualitatif dan studi tentang migrasi."
    ]
  },
  {
    title: "Masyarakat dan Interaksionisme Simbolik",
    year: "1934/1937 - George Herbert Mead & Herbert Blumer",
    tag: ["Interaksionisme Simbolik", "Teori Sosial"],
    summary: "Mead mengembangkan teori tentang bagaimana diri muncul melalui interaksi sosial dan penggunaan simbol. Blumer kemudian merumuskan interaksionisme simbolik sebagai perspektif yang menekankan bahwa manusia bertindak berdasarkan makna, makna berasal dari interaksi sosial, dan makna dimodifikasi melalui interpretasi.",
    impacts: [
      "Menjadi salah satu perspektif utama dalam sosiologi mikro",
      "Mempengaruhi studi tentang identitas, sosialisasi, dan perilaku sosial",
      "Menjadi dasar bagi penelitian kualitatif tentang interaksi sehari-hari"
    ],
    facts: [
      "Mead mengajar di University of Chicago dan karyanya dikumpulkan secara posthumous dalam 'Mind, Self, and Society' (1934).",
      "Blumer menciptakan istilah 'interaksionisme simbolik' pada 1937."
    ]
  },
  {
    title: "The Chicago School dan Ekologi Sosial",
    year: "1920-an-1930-an - Robert Park, Ernest Burgess, dkk.",
    tag: ["Studi Perkotaan", "Ekologi Sosial"],
    summary: "Chicago School mengembangkan pendekatan ekologis terhadap kota, menganalisis bagaimana ruang urban terorganisasi dalam zona-zona (konsentris) dan bagaimana proses seperti invasi, dominasi, dan suksesi membentuk pola sosial. Mereka menggunakan metode etnografi dan pemetaan sosial untuk mempelajari kehidupan kota.",
    impacts: [
      "Meletakkan dasar sosiologi perkotaan dan ekologi manusia",
      "Mempromosikan penelitian empiris berbasis lapangan dan etnografi",
      "Mempengaruhi studi tentang migrasi, kemiskinan urban, dan komunitas"
    ],
    facts: [
      "Burgess mengembangkan model zona konsentris kota Chicago pada 1925.",
      "Chicago School melahirkan banyak sosiolog terkemuka dan tradisi penelitian kualitatif yang kuat."
    ]
  },
  {
    title: "Studi Hawthorne",
    year: "1927-1932 - Elton Mayo dkk.",
    tag: ["Sosiologi Industri", "Metodologi"],
    summary: "Studi di pabrik Hawthorne Western Electric menemukan bahwa produktivitas pekerja meningkat bukan hanya karena perubahan kondisi fisik, tetapi karena perhatian yang diberikan kepada mereka dan dinamika kelompok sosial. Temuan ini melahirkan konsep Hawthorne effect dan menggeser fokus studi organisasi ke faktor sosial dan psikologis.",
    impacts: [
      "Menjadi tonggak dalam sosiologi industri dan perilaku organisasi",
      "Memperkenalkan pentingnya faktor manusia dan kelompok informal di tempat kerja",
      "Memicu perdebatan metodologis tentang efek eksperimenter dan reaktivitas"
    ],
    facts: [
      "Studi ini awalnya dirancang untuk menguji efek pencahayaan terhadap produktivitas.",
      "Interpretasi Hawthorne effect kemudian direvisi oleh analisis historis dan metodologis."
    ]
  },
  {
    title: "Teori Struktur Sosial dan Anomie (Strain Theory)",
    year: "1938 - Robert K. Merton",
    tag: ["Teori Klasik", "Deviasi"],
    summary: "Merton mengembangkan teori anomie/regangan yang menyatakan bahwa deviasi terjadi ketika individu tidak dapat mencapai tujuan budaya yang dihargai (seperti kesuksesan materi) melalui sarana institusional yang tersedia. Ia mengidentifikasi lima mode adaptasi: conformity, innovation, ritualism, retreatism, dan rebellion.",
    impacts: [
      "Menjadi teori paling berpengaruh tentang deviasi dan kejahatan",
      "Menghubungkan struktur sosial makro dengan perilaku individu",
      "Mempengaruhi kriminologi, studi ketidaksetaraan, dan kebijakan sosial"
    ],
    facts: [
      "Diterbitkan dalam 'Social Structure and Anomie' (1938).",
      "Merton juga memperkenalkan istilah 'self-fulfilling prophecy' dalam sosiologi pada 1948."
    ]
  },
  {
    title: "Self-Fulfilling Prophecy",
    year: "1948 - Robert K. Merton",
    tag: ["Teori Sosial", "Konsep Sosiologi"],
    summary: "Merton mendefinisikan self-fulfilling prophecy sebagai keyakinan atau ekspektasi yang, meskipun awalnya salah, menjadi benar karena perilaku yang dipicu oleh keyakinan tersebut. Dalam sosiologi, konsep ini menjelaskan bagaimana label, stereotip, dan ekspektasi sosial dapat membentuk realitas sosial.",
    impacts: [
      "Menjadi konsep kunci dalam teori labeling dan konstruksionisme sosial",
      "Mempengaruhi penelitian tentang pendidikan, ras, dan ketidaksetaraan",
      "Digunakan untuk menjelaskan bagaimana prasangka dapat menghasilkan konsekuensi nyata"
    ],
    facts: [
      "Merton menerapkan konsep ini pada rasisme dan diskriminasi dalam artikel 'The Self-Fulfilling Prophecy' (1948).",
      "Konsep ini terkait erat dengan definition of the situation dari W.I. Thomas."
    ]
  },
  {
    title: "Teori Labeling",
    year: "1950-an-1960-an - Howard Becker, Edwin Lemert dkk.",
    tag: ["Interaksionisme Simbolik", "Deviasi"],
    summary: "Teori labeling menyatakan bahwa deviasi bukan hanya tentang tindakan, tetapi tentang bagaimana masyarakat memberi label pada individu atau kelompok. Label 'devian' dapat menjadi self-fulfilling prophecy, mendorong individu untuk menginternalisasi identitas tersebut dan terlibat dalam deviasi sekunder.",
    impacts: [
      "Mengubah cara pandang terhadap kejahatan dan deviasi dari fokus pada pelaku ke reaksi sosial",
      "Mempengaruhi kebijakan kriminal dan studi tentang stigma",
      "Menjadi salah satu teori paling berpengaruh dalam sosiologi deviasi"
    ],
    facts: [
      "Howard Becker mengembangkan teori ini dalam 'Outsiders' (1963).",
      "Edwin Lemert membedakan deviasi primer (tindakan awal) dan deviasi sekunder (internalisasi label)."
    ]
  },
  {
    title: "Dramaturgi (Dramaturgical Analysis)",
    year: "1959 - Erving Goffman",
    tag: ["Interaksionisme Simbolik", "Teori Sosial"],
    summary: "Goffman menganalisis kehidupan sosial sebagai pertunjukan teater, di mana individu adalah aktor yang menampilkan diri di 'panggung depan' (front stage) sesuai dengan ekspektasi audiens, dan bersiap di 'panggung belakang' (back stage). Ia memperkenalkan konsep manajemen kesan (impression management).",
    impacts: [
      "Menjadi kerangka utama untuk memahami interaksi sosial sehari-hari",
      "Mempengaruhi studi tentang identitas, presentasi diri, dan kehidupan sosial mikro",
      "Memperkenalkan metafora dramaturgi yang banyak digunakan dalam sosiologi dan komunikasi"
    ],
    facts: [
      "Diuraikan dalam 'The Presentation of Self in Everyday Life' (1959).",
      "Goffman juga meneliti stigma, institusi total, dan interaksi ritual."
    ]
  },
  {
    title: "Stigma dan Manajemen Identitas",
    year: "1963 - Erving Goffman",
    tag: ["Interaksionisme Simbolik", "Deviasi"],
    summary: "Goffman mendefinisikan stigma sebagai atribut yang merendahkan yang mengurangi status sosial individu. Ia menganalisis bagaimana individu dengan stigma mengelola identitas mereka melalui strategi seperti menyembunyikan stigma, mengungkapkannya secara terkontrol, atau bergabung dengan kelompok sebaya.",
    impacts: [
      "Menjadi fondasi sosiologi stigma dan studi tentang marginalisasi",
      "Mempengaruhi penelitian tentang kesehatan mental, disabilitas, dan ras",
      "Memperkenalkan konsep 'courtesy stigma' (stigma yang dialami oleh orang terdekat)"
    ],
    facts: [
      "Diterbitkan dalam 'Stigma: Notes on the Management of Spoiled Identity' (1963).",
      "Goffman membedakan stigma yang terlihat (discredited) dan yang tersembunyi (discreditable)."
    ]
  },
  {
    title: "Institusi Total (Total Institutions)",
    year: "1961 - Erving Goffman",
    tag: ["Sosiologi Institusi", "Teori Sosial"],
    summary: "Goffman menganalisis institusi total seperti penjara, rumah sakit jiwa, dan barak militer, di mana individu terisolasi dari masyarakat luas dan hidup di bawah otoritas tunggal. Ia menggambarkan proses 'mortifikasi diri' yang dialami penghuni melalui ritual degradasi dan kehilangan kontrol atas kehidupan sehari-hari.",
    impacts: [
      "Menjadi studi klasik tentang organisasi dan kontrol sosial",
      "Mempengaruhi reformasi institusi kesehatan mental dan pemasyarakatan",
      "Memperkenalkan konsep yang luas digunakan dalam sosiologi kesehatan dan deviasi"
    ],
    facts: [
      "Diterbitkan dalam 'Asylums' (1961).",
      "Goffman melakukan penelitian lapangan di rumah sakit jiwa St. Elizabeths di Washington, D.C."
    ]
  },
  {
    title: "Modal Sosial (Social Capital)",
    year: "1980-an-1990-an - Pierre Bourdieu, James Coleman, Robert Putnam",
    tag: ["Teori Sosial", "Jaringan Sosial"],
    summary: "Modal sosial merujuk pada sumber daya yang diperoleh individu melalui jaringan sosial, norma timbal balik, dan kepercayaan. Bourdieu menekankan modal sosial sebagai alat reproduksi ketidaksetaraan, Coleman menyoroti fungsinya bagi komunitas, dan Putnam menganalisis perannya dalam kesehatan demokrasi.",
    impacts: [
      "Menjadi konsep lintas disiplin yang luas digunakan dalam sosiologi, ekonomi, dan kebijakan publik",
      "Mempengaruhi studi tentang komunitas, pendidikan, dan pembangunan",
      "Membuka penelitian tentang bagaimana jaringan sosial mereproduksi atau mengurangi ketidaksetaraan"
    ],
    facts: [
      "Putnam mempopulerkan konsep ini melalui 'Bowling Alone' (2000).",
      "Bourdieu membedakan modal sosial dari modal ekonomi dan budaya."
    ]
  },
  {
    title: "Habitus dan Field (Arena Sosial)",
    year: "1970-an-1980-an - Pierre Bourdieu",
    tag: ["Teori Sosial", "Kultural"],
    summary: "Bourdieu mengembangkan konsep habitus (disposisi yang terbentuk secara sosial dan membimbing tindakan) dan field (arena sosial yang relatif otonom dengan aturan dan modalnya sendiri). Individu berkompetisi dalam field untuk memperoleh modal ekonomi, budaya, sosial, dan simbolik.",
    impacts: [
      "Menjadi kerangka utama untuk menganalisis reproduksi budaya dan ketidaksetaraan",
      "Mempengaruhi sosiologi pendidikan, budaya, dan kelas",
      "Memperkenalkan konsep modal budaya yang menjelaskan perbedaan prestasi di luar faktor ekonomi"
    ],
    facts: [
      "Diuraikan dalam 'Distinction' (1979) dan 'The Logic of Practice' (1980).",
      "Habitus menjelaskan bagaimana struktur sosial terinternalisasi dalam individu."
    ]
  },
  {
    title: "Teori Strukturasi (Structuration Theory)",
    year: "1984 - Anthony Giddens",
    tag: ["Teori Sosial", "Agency-Structure"],
    summary: "Giddens mengusulkan bahwa struktur sosial dan agensi manusia saling membentuk (dualitas struktur). Struktur bukanlah kerangka eksternal yang membatasi, melainkan aturan dan sumber daya yang direproduksi melalui tindakan individu. Agen memiliki kemampuan untuk mengubah struktur melalui refleksivitas.",
    impacts: [
      "Menjembatani dikotomi struktur vs agensi dalam teori sosial",
      "Mempengaruhi sosiologi kontemporer, studi organisasi, dan teori globalisasi",
      "Menjadi dasar bagi pendekatan realis dalam ilmu sosial"
    ],
    facts: [
      "Diuraikan dalam 'The Constitution of Society' (1984).",
      "Giddens juga dikenal karena teori modernitas lanjut dan globalisasi."
    ]
  },
  {
    title: "Modernitas Lanjut dan Globalisasi",
    year: "1990 - Anthony Giddens",
    tag: ["Teori Sosial", "Globalisasi"],
    summary: "Giddens menganalisis bahwa masyarakat modern tidak memasuki era postmodern, melainkan modernitas lanjut (late modernity), yang ditandai oleh refleksivitas institusional, disembedding ruang-waktu, dan globalisasi. Individu menghadapi risiko dan ketidakpastian yang dihasilkan oleh modernitas itu sendiri.",
    impacts: [
      "Menjadi kerangka utama untuk memahami perubahan sosial kontemporer",
      "Mempengaruhi studi globalisasi, risiko, dan identitas",
      "Memperkenalkan konsep 'third way' dalam politik dan kebijakan sosial"
    ],
    facts: [
      "Diuraikan dalam 'The Consequences of Modernity' (1990).",
      "Giddens menolak gagasan postmodernitas dan menekankan kelanjutan modernitas."
    ]
  },
  {
    title: "Konsekuensi Modernitas dan Masyarakat Risiko",
    year: "1986 - Ulrich Beck",
    tag: ["Teori Sosial", "Risiko"],
    summary: "Beck mengusulkan bahwa masyarakat kontemporer adalah masyarakat risiko (Risikogesellschaft), di mana risiko yang dihasilkan oleh modernitas (seperti polusi, bencana nuklir, dan perubahan iklim) menjadi fitur utama kehidupan sosial. Risiko bersifat global dan tidak lagi terikat pada kelas sosial.",
    impacts: [
      "Mempengaruhi sosiologi lingkungan dan studi risiko",
      "Mengubah pemahaman tentang ketidaksetaraan dan konflik sosial",
      "Menjadi dasar bagi teori kosmopolitanisme dan refleksivitas"
    ],
    facts: [
      "Diterbitkan dalam 'Risk Society' (1986, terjemahan Inggris 1992).",
      "Beck berargumen bahwa distribusi risiko berbeda dari distribusi kekayaan."
    ]
  },
  {
    title: "Teori Kritis Frankfurt School",
    year: "1930-an-1940-an - Max Horkheimer, Theodor Adorno, Herbert Marcuse",
    tag: ["Teori Kritis", "Filsafat Sosial"],
    summary: "Frankfurt School mengembangkan teori kritis yang menggabungkan analisis Marxis dengan psikoanalisis dan kritik budaya. Mereka menganalisis bagaimana kapitalisme dan industri budaya menghasilkan dominasi, konsumerisme, dan hilangnya kebebasan individu, serta bagaimana rasionalitas instrumental dapat berujung pada dehumanisasi.",
    impacts: [
      "Menjadi fondasi teori kritis kontemporer dan studi budaya",
      "Mempengaruhi gerakan sosial, kritik media, dan filsafat sosial",
      "Memperkenalkan konsep industri budaya dan dialektika pencerahan"
    ],
    facts: [
      "Karya kunci termasuk 'Dialectic of Enlightenment' (1947) oleh Horkheimer dan Adorno.",
      "Frankfurt School terkait dengan Institut für Sozialforschung di Frankfurt."
    ]
  },
  {
    title: "Industri Budaya (Culture Industry)",
    year: "1947 - Theodor Adorno & Max Horkheimer",
    tag: ["Teori Kritis", "Sosiologi Budaya"],
    summary: "Adorno dan Horkheimer memperkenalkan konsep industri budaya untuk menggambarkan produksi massal budaya (film, musik, majalah) yang menstandarkan dan mengkomodifikasi pengalaman manusia. Mereka berargumen bahwa budaya populer tidak memberdayakan, tetapi menciptakan kepasifan dan konformitas.",
    impacts: [
      "Menjadi konsep kunci dalam studi media dan budaya",
      "Mempengaruhi kritik terhadap kapitalisme konsumen dan budaya massa",
      "Memicu perdebatan tentang peran budaya dalam masyarakat modern"
    ],
    facts: [
      "Diperkenalkan dalam 'Dialectic of Enlightenment' (1947).",
      "Adorno juga dikenal karena kritiknya terhadap musik populer dan astrologi."
    ]
  },
  {
    title: "Teori Kekuasaan dan Pengetahuan (Power/Knowledge)",
    year: "1970-an-1980-an - Michel Foucault",
    tag: ["Teori Sosial", "Poststrukturalisme"],
    summary: "Foucault berargumen bahwa kekuasaan dan pengetahuan saling terkait erat; pengetahuan tidak netral tetapi diproduksi dan digunakan untuk mengatur populasi. Ia menganalisis bagaimana institusi seperti penjara, rumah sakit, dan sekolah menggunakan teknik disipliner untuk membentuk tubuh dan perilaku individu.",
    impacts: [
      "Mempengaruhi sosiologi tubuh, studi institusi, dan teori kritis",
      "Memperkenalkan konsep biopolitik dan governmentality",
      "Mengubah cara pandang terhadap hubungan antara ilmu sosial dan kekuasaan"
    ],
    facts: [
      "Karya kunci termasuk 'Discipline and Punish' (1975) dan 'The History of Sexuality' (1976).",
      "Foucault menolak label 'postmodernis' meskipun sering dikaitkan dengan poststrukturalisme."
    ]
  },
  {
    title: "Panoptikon dan Masyarakat Disipliner",
    year: "1975 - Michel Foucault",
    tag: ["Teori Sosial", "Institusi"],
    summary: "Foucault menggunakan panoptikon Jeremy Bentham sebagai metafora masyarakat disipliner modern, di mana individu diatur melalui pengawasan yang tidak terlihat. Individu menginternalisasi pengawasan dan mengatur perilaku mereka sendiri, sehingga kekuasaan beroperasi secara efisien tanpa perlu kekerasan fisik.",
    impacts: [
      "Menjadi konsep kunci dalam studi pengawasan, institusi, dan kontrol sosial",
      "Mempengaruhi sosiologi penjara, sekolah, dan organisasi",
      "Digunakan untuk menganalisis masyarakat pengawasan digital kontemporer"
    ],
    facts: [
      "Diuraikan dalam 'Discipline and Punish' (1975).",
      "Panoptikon adalah desain penjara yang memungkinkan satu pengawas melihat semua tahanan tanpa mereka tahu apakah sedang diawasi."
    ]
  },
  {
    title: "Simulacra dan Simulasi",
    year: "1981 - Jean Baudrillard",
    tag: ["Postmodernisme", "Sosiologi Budaya"],
    summary: "Baudrillard berargumen bahwa masyarakat postmodern ditandai oleh simulacra—salinan tanpa asli—dan simulasi, di mana representasi menggantikan realitas. Tanda dan citra tidak lagi merujuk pada realitas objektif, tetapi pada tanda dan citra lain, menciptakan hyperreality.",
    impacts: [
      "Menjadi konsep kunci dalam studi media, budaya konsumen, dan postmodernisme",
      "Mempengaruhi analisis tentang realitas virtual, iklan, dan politik citra",
      "Memicu perdebatan tentang status kebenaran dan realitas di era digital"
    ],
    facts: [
      "Diuraikan dalam 'Simulacra and Simulation' (1981).",
      "Baudrillard juga menulis tentang masyarakat konsumen dan ekonomi tanda."
    ]
  },
  {
    title: "Masyarakat Jaringan (Network Society)",
    year: "1996 - Manuel Castells",
    tag: ["Teori Sosial", "Globalisasi"],
    summary: "Castells menganalisis bahwa masyarakat kontemporer terorganisasi di sekitar jaringan informasi dan teknologi digital. Jaringan menjadi bentuk organisasi sosial yang dominan, mengubah ekonomi, politik, dan pengalaman budaya. Ia memperkenalkan konsep ruang aliran (space of flows) dan waktu intemporal.",
    impacts: [
      "Menjadi kerangka utama untuk memahami dampak teknologi informasi terhadap masyarakat",
      "Mempengaruhi studi globalisasi, media, dan ekonomi digital",
      "Memperkenalkan analisis tentang identitas dan gerakan sosial dalam era jaringan"
    ],
    facts: [
      "Trilogi 'The Information Age' (1996-1998) menjadi karya utamanya.",
      "Castells menekankan bahwa jaringan bersifat global tetapi tidak inklusif."
    ]
  },
  {
    title: "Teori Strukturasi dan Dualitas Struktur",
    year: "1984 - Anthony Giddens",
    tag: ["Teori Sosial", "Agency-Structure"],
    summary: "Giddens mengusulkan bahwa struktur sosial bukanlah kerangka eksternal yang membatasi, melainkan aturan dan sumber daya yang direproduksi melalui tindakan individu. Agen dan struktur saling membentuk dalam proses yang disebut dualitas struktur. Agen memiliki kemampuan refleksif untuk mengubah struktur.",
    impacts: [
      "Menjembatani perdebatan struktur vs agensi dalam teori sosial",
      "Mempengaruhi sosiologi kontemporer dan studi organisasi",
      "Menjadi dasar bagi pendekatan realis dalam ilmu sosial"
    ],
    facts: [
      "Diuraikan dalam 'The Constitution of Society' (1984).",
      "Giddens juga dikenal karena teori modernitas lanjut dan globalisasi."
    ]
  },
  {
    title: "Teori Pilihan Rasional (Rational Choice Theory)",
    year: "1980-an-1990-an - James Coleman, Gary Becker",
    tag: ["Teori Sosial", "Ekonomi Perilaku"],
    summary: "Teori pilihan rasional mengasumsikan bahwa individu bertindak secara rasional untuk memaksimalkan keuntungan dan meminimalkan biaya dalam interaksi sosial. Coleman menerapkan kerangka ini untuk menjelaskan norma sosial, modal sosial, dan perilaku kolektif.",
    impacts: [
      "Menjadi salah satu paradigma utama dalam sosiologi kontemporer",
      "Mempengaruhi studi tentang tindakan kolektif, kepercayaan, dan institusi",
      "Memicu perdebatan tentang batas rasionalitas dalam perilaku sosial"
    ],
    facts: [
      "Coleman menulis 'Foundations of Social Theory' (1990).",
      "Teori ini berasal dari ekonomi tetapi diadaptasi untuk menjelaskan fenomena sosial non-pasar."
    ]
  },
  {
    title: "Etnometodologi",
    year: "1967 - Harold Garfinkel",
    tag: ["Interaksionisme Simbolik", "Metodologi"],
    summary: "Garfinkel mengembangkan etnometodologi, studi tentang bagaimana orang biasa menghasilkan dan memahami kehidupan sosial sehari-hari. Ia menekankan bahwa tatanan sosial bukanlah sesuatu yang given, tetapi dicapai secara aktif melalui praktik interpretatif anggota masyarakat.",
    impacts: [
      "Mempengaruhi sosiologi kualitatif dan studi tentang interaksi sehari-hari",
      "Memperkenalkan metode 'breaching experiments' untuk mengungkap asumsi sosial",
      "Menjadi dasar bagi analisis percakapan dan studi tentang praktik sosial"
    ],
    facts: [
      "Diuraikan dalam 'Studies in Ethnomethodology' (1967).",
      "Garfinkel menantang asumsi sosiologi konvensional tentang norma dan peran."
    ]
  },
  {
    title: "Analisis Percakapan (Conversation Analysis)",
    year: "1970-an - Harvey Sacks, Emanuel Schegloff, Gail Jefferson",
    tag: ["Metodologi", "Interaksi"],
    summary: "Analisis percakapan adalah metode empiris untuk mempelajari struktur dan organisasi percakapan alami. Ia mengidentifikasi pola seperti turn-taking, repair, dan adjacency pairs yang digunakan pembicara untuk mencapai pemahaman bersama dalam interaksi.",
    impacts: [
      "Menjadi metode utama dalam sosiologi interaksi dan linguistik",
      "Mempengaruhi studi komunikasi, kesehatan, dan interaksi institusional",
      "Memperkenalkan analisis mikro terhadap data rekaman alami"
    ],
    facts: [
      "Berkembang dari etnometodologi Garfinkel dan kuliah Sacks di UC Irvine.",
      "Analisis percakapan digunakan untuk mempelajari interaksi di ruang sidang, rumah sakit, dan layanan darurat."
    ]
  },
  {
    title: "Teori Kritis Ras (Critical Race Theory)",
    year: "1980-an - Derrick Bell, Kimberlé Crenshaw dkk.",
    tag: ["Teori Kritis", "Ras"],
    summary: "Critical Race Theory (CRT) berargumen bahwa rasisme bukan hanya prasangka individual, tetapi tertanam dalam struktur hukum dan institusi sosial. CRT menantang gagasan colorblindness dan menekankan pentingnya pengalaman hidup orang kulit berwarna dalam analisis hukum dan kebijakan.",
    impacts: [
      "Mempengaruhi sosiologi ras, studi hukum, dan kebijakan pendidikan",
      "Memperkenalkan konsep intersectionality oleh Crenshaw",
      "Memicu debat publik tentang ras, keadilan, dan institusi"
    ],
    facts: [
      "Berkembang dari gerakan Critical Legal Studies pada 1980-an.",
      "Kimberlé Crenshaw memperkenalkan intersectionality pada 1989."
    ]
  },
  {
    title: "Interseksionalitas (Intersectionality)",
    year: "1989 - Kimberlé Crenshaw",
    tag: ["Teori Kritis", "Identitas"],
    summary: "Crenshaw memperkenalkan intersectionality untuk menjelaskan bagaimana berbagai identitas sosial (seperti ras, gender, kelas, dan seksualitas) saling berinteraksi dan menciptakan pengalaman unik akan penindasan dan keistimewaan. Analisis yang hanya berfokus pada satu kategori identitas tidak memadai.",
    impacts: [
      "Menjadi kerangka utama dalam sosiologi, studi gender, dan kebijakan sosial",
      "Mempengaruhi penelitian tentang ketidaksetaraan yang kompleks",
      "Memperluas pemahaman tentang bagaimana sistem kekuasaan saling terkait"
    ],
    facts: [
      "Diperkenalkan dalam artikel 'Demarginalizing the Intersection of Race and Sex' (1989).",
      "Intersectionality kini menjadi konsep lintas disiplin yang digunakan secara luas."
    ]
  },
  {
    title: "Teori Queer",
    year: "1990 - Judith Butler",
    tag: ["Teori Kritis", "Gender dan Seksualitas"],
    summary: "Butler berargumen bahwa gender bukanlah ekspresi dari esensi biologis, melainkan performativitas—serangkaian tindakan dan ucapan yang terus-menerus menciptakan ilusi gender yang stabil. Kategori 'pria' dan 'wanita' adalah konstruksi sosial yang dapat diubah dan diganggu.",
    impacts: [
      "Mempengaruhi sosiologi gender, studi queer, dan teori budaya",
      "Menantang pemahaman esensialis tentang identitas",
      "Memperkenalkan konsep performativitas gender yang banyak digunakan"
    ],
    facts: [
      "Diuraikan dalam 'Gender Trouble' (1990).",
      "Butler juga menulis tentang kerentanan, etika, dan politik."
    ]
  },
  {
    title: "Sosiologi Tubuh (Sociology of the Body)",
    year: "1980-an-1990-an - Bryan Turner, Mike Featherstone, dkk.",
    tag: ["Sosiologi Budaya", "Tubuh"],
    summary: "Sosiologi tubuh menganalisis bagaimana tubuh dibentuk oleh kekuatan sosial, budaya, dan historis. Tubuh bukan hanya entitas biologis, tetapi juga situs di mana identitas, kekuasaan, dan kontrol sosial beroperasi, termasuk melalui diet, olahraga, dan citra tubuh.",
    impacts: [
      "Mempengaruhi studi tentang gender, kesehatan, dan budaya konsumen",
      "Memperkenalkan analisis tentang regulasi tubuh dan disiplin",
      "Menjadi bidang penting dalam sosiologi kontemporer"
    ],
    facts: [
      "Turner menulis 'The Body and Society' (1984).",
      "Foucault dan Bourdieu memberikan pengaruh besar pada perkembangan bidang ini."
    ]
  },
  {
    title: "Teori Aktor-Jaringan (Actor-Network Theory)",
    year: "1980-an-1990-an - Bruno Latour, Michel Callon, John Law",
    tag: ["Teori Sosial", "STS"],
    summary: "ANT berargumen bahwa aktor manusia dan non-manusia (teknologi, objek, hewan) membentuk jaringan yang saling memengaruhi. Tidak ada perbedaan fundamental antara aktor manusia dan non-manusia dalam hal agensi; keduanya berpartisipasi dalam menghasilkan realitas sosial.",
    impacts: [
      "Mempengaruhi sosiologi ilmu pengetahuan dan teknologi (STS)",
      "Mengubah cara pandang terhadap peran materi dan teknologi dalam masyarakat",
      "Memperkenalkan metodologi penelitian yang simetris terhadap manusia dan non-manusia"
    ],
    facts: [
      "Latour mengembangkan ANT dalam 'Science in Action' (1987) dan 'Reassembling the Social' (2005).",
      "ANT menolak pembedaan apriori antara nature dan society."
    ]
  },
  {
    title: "Teori Strukturasi dan Refleksivitas",
    year: "1990 - Anthony Giddens",
    tag: ["Teori Sosial", "Modernitas"],
    summary: "Giddens menekankan bahwa masyarakat modern ditandai oleh refleksivitas institusional, di mana pengetahuan tentang masyarakat menjadi bagian dari reproduksi masyarakat itu sendiri. Individu dan institusi terus-menerus memantau dan merevisi praktik mereka berdasarkan informasi baru.",
    impacts: [
      "Mempengaruhi teori modernitas dan globalisasi",
      "Menjadi kerangka untuk memahami perubahan sosial yang cepat",
      "Memperkenalkan konsep 'double hermeneutic' dalam ilmu sosial"
    ],
    facts: [
      "Diuraikan dalam 'The Consequences of Modernity' (1990).",
      "Giddens menolak gagasan postmodernitas dan menekankan kelanjutan modernitas."
    ]
  },
  {
    title: "Kolonialisme dan Sosiologi Poskolonial",
    year: "1978 - Edward Said",
    tag: ["Teori Kritis", "Poskolonial"],
    summary: "Said menganalisis bagaimana Barat membangun pengetahuan tentang Timur (Orientalisme) yang mendukung dominasi kolonial. Sosiologi poskolonial mengkritik bias Eurosentris dalam teori sosial dan menekankan pentingnya perspektif dari negara-negara yang pernah dijajah.",
    impacts: [
      "Mempengaruhi sosiologi global, studi budaya, dan teori kritis",
      "Menantang kanon sosiologi klasik yang berpusat di Eropa",
      "Memperkenalkan analisis tentang kekuasaan pengetahuan dalam konteks kolonial"
    ],
    facts: [
      "Said menulis 'Orientalism' (1978).",
      "Sosiologi poskolonial dikembangkan lebih lanjut oleh tokoh seperti Gurminder Bhambra dan Raewyn Connell."
    ]
  },
  {
    title: "Southern Theory",
    year: "2007 - Raewyn Connell",
    tag: ["Teori Kritis", "Sosiologi Global"],
    summary: "Connell mengkritik kanon sosiologi yang didominasi oleh teori dari Global North dan mengusulkan 'southern theory' yang mengakui kontribusi pemikir dari Global South. Ia berargumen bahwa teori sosial perlu didesentralisasi dan kontekstualisasi.",
    impacts: [
      "Mempengaruhi perdebatan tentang dekolonisasi sosiologi",
      "Membuka ruang bagi perspektif dari Afrika, Asia, dan Amerika Latin",
      "Menantang universalisme teori sosial Barat"
    ],
    facts: [
      "Diterbitkan dalam 'Southern Theory' (2007).",
      "Connell juga dikenal karena karyanya tentang gender dan maskulinitas."
    ]
  },
  {
    title: "Teori Strukturasi dan Ruang Sosial",
    year: "1970-an-1980-an - Pierre Bourdieu",
    tag: ["Teori Sosial", "Stratifikasi"],
    summary: "Bourdieu mengembangkan konsep ruang sosial (espace social) sebagai ruang multidimensional di mana individu dan kelompok diposisikan berdasarkan volume dan komposisi modal (ekonomi, budaya, sosial, simbolik). Posisi dalam ruang sosial membentuk habitus dan praktik.",
    impacts: [
      "Menjadi kerangka utama untuk menganalisis stratifikasi dan reproduksi sosial",
      "Mempengaruhi sosiologi kelas, pendidikan, dan budaya",
      "Memperkenalkan analisis relasional terhadap ketidaksetaraan"
    ],
    facts: [
      "Diuraikan dalam 'Distinction' (1979) dan 'The Logic of Practice' (1980).",
      "Ruang sosial Bourdieu berbeda dari kelas Marxis karena multidimensional."
    ]
  }
];
