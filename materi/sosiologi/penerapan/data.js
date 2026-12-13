const data = [
  {
    name: "Anggaran Partisipatif (Participatory Budgeting)",
    tag: ["Kebijakan Publik", "Partisipasi Warga"],
    description:
      "Anggaran partisipatif adalah mekanisme di mana warga masyarakat secara langsung terlibat dalam mengalokasikan sebagian anggaran publik. Penerapan sosiologisnya terletak pada analisis inklusi sosial, distribusi kekuasaan, dan dampaknya terhadap kohesi komunitas.",
    example:
      "Dimulai di Porto Alegre, Brasil, pada 1989, mekanisme ini telah menyebar ke berbagai kota di dunia dan memungkinkan kelompok minoritas yang sebelumnya tersingkir dari pembuatan kebijakan untuk berpartisipasi dalam pengambilan keputusan publik."
  },
  {
    name: "Evaluasi Program Sosial (Program Evaluation)",
    tag: ["Metodologi Terapan", "Kebijakan"],
    description:
      "Evaluasi program sosial menggunakan metode sosiologis untuk menilai apakah suatu intervensi mencapai tujuan yang ditetapkan. Fokusnya mencakup analisis dampak, efisiensi biaya, dan efek yang tidak diantisipasi terhadap komunitas sasaran.",
    example:
      "Studi terhadap program perumahan dan pendidikan di Belanda mengevaluasi apakah intervensi berbasis wilayah berhasil mengatasi determinan sosial kesehatan, seperti lapangan kerja, pendidikan, dan kohesi sosial, di lingkungan paling tertinggal."
  },
  {
    name: "Penilaian Dampak Sosial (Social Impact Assessment)",
    tag: ["Pembangunan", "Perencanaan"],
    description:
      "Penilaian dampak sosial adalah proses sistematis untuk mengidentifikasi dan menganalisis konsekuensi sosial—baik positif maupun negatif—dari suatu proyek pembangunan atau kebijakan sebelum keputusan diambil.",
    example:
      "Sosiolog yang bekerja pada proyek infrastruktur besar, seperti bendungan atau jalan tol, menggunakan SIA untuk memetakan dampak terhadap mata pencaharian, jaringan sosial, dan pola permukiman masyarakat yang terdampak."
  },
  {
    name: "Mediasi Konflik dan Resolusi Sengketa",
    tag: ["Hukum", "Komunitas"],
    description:
      "Mediasi konflik menerapkan pemahaman sosiologis tentang dinamika kekuasaan, komunikasi, dan norma sosial untuk memfasilitasi dialog antara pihak-pihak yang bersengketa. Tujuannya adalah mencapai kesepakatan yang dapat diterima tanpa jalur litigasi.",
    example:
      "Program mediasi komunitas di berbagai negara, termasuk dalam sistem peradilan restorative, menggunakan fasilitator terlatih untuk menyelesaikan sengketa tetangga, konflik keluarga, dan perselisihan ringan sebelum memasuki proses pengadilan."
  },
  {
    name: "Pengembangan Organisasi dan Konsultasi",
    tag: ["Industri & Organisasi", "Manajemen"],
    description:
      "Sosiolog terapan berperan sebagai konsultan organisasi yang menganalisis struktur, budaya, dan dinamika kekuasaan di tempat kerja untuk merancang intervensi yang meningkatkan efektivitas dan kesejahteraan karyawan.",
    example:
      "Clinical sociologist bekerja di bidang promosi kesehatan organisasi, merancang intervensi programatik di tempat kerja berdasarkan analisis faktor sosial dan budaya yang memengaruhi perilaku sehat karyawan."
  },
  {
    name: "Keadilan Restoratif (Restorative Justice)",
    tag: ["Kriminologi", "Peradilan"],
    description:
      "Keadilan restoratif adalah pendekatan terhadap kejahatan yang berfokus pada perbaikan kerugian yang ditimbulkan, bukan semata-mata penghukuman pelaku. Sosiologi menyumbangkan analisis tentang reintegrasi sosial, kontrol sosial informal, dan keadilan komunitas.",
    example:
      "Kepolisian di Semarang, Indonesia, menerapkan restorative justice dalam penanganan tindak pidana pada tahap penyelidikan dan penyidikan; studi menyimpulkan hasil positif namun membutuhkan regulasi yang lebih kuat dan pendidikan publik yang lebih luas."
  },
  {
    name: "Pemolisian Berbasis Komunitas (Community Policing)",
    tag: ["Kriminologi", "Keamanan"],
    description:
      "Pemolisian berbasis komunitas menerapkan teori kontrol sosial informal dan efikasi kolektif untuk membangun kerja sama antara polisi dan warga dalam mencegah kejahatan. Fokusnya adalah pencegahan melalui hubungan sosial, bukan hanya penindakan.",
    example:
      "Penelitian sosiologis tentang kontrol sosial informal dan keadilan restoratif menunjukkan bahwa kebijakan pencegahan kejahatan yang berbasis komunitas dan reintegrasi lebih efektif daripada pendekatan yang hanya mengandalkan pengawasan dan pelaporan perilaku mencurigakan."
  },
  {
    name: "Intervensi Kekerasan dalam Rumah Tangga",
    tag: ["Keluarga", "Klinis"],
    description:
      "Sosiologi terapan menganalisis kekerasan domestik sebagai fenomena yang berakar pada ketidaksetaraan gender, isolasi sosial, dan norma budaya. Intervensi mencakup terapi keluarga sistemik, pelatihan polisi, reformasi hukum, dan rumah perlindungan korban.",
    example:
      "Rekomendasi sosiologis untuk menangani kekerasan perkawinan mencakup pelatihan polisi, reformasi hukum, dan pembentukan rumah perlindungan bagi korban, yang telah diadopsi dalam berbagai program intervensi sosial di berbagai negara."
  },
  {
    name: "Pendidikan Keluarga dan Kesiapan Sekolah",
    tag: ["Pendidikan", "Keluarga"],
    description:
      "Program yang menghubungkan layanan perumahan dengan sekolah dan keluarga menggunakan perspektif sosiologis untuk memahami bagaimana ketidakstabilan tempat tinggal memengaruhi kehadiran dan prestasi anak. Intervensi dirancang untuk memutus siklus kerentanan.",
    example:
      "Kemitraan sekolah-perumahan dalam pencegahan tunawisma melibatkan koordinasi lintas sektor antara lembaga perumahan, sekolah, dan layanan kesehatan untuk mengidentifikasi dan mendukung keluarga berisiko sebelum krisis terjadi."
  },
  {
    name: "Kesehatan Masyarakat Berbasis Komunitas",
    tag: ["Kesehatan", "Komunitas"],
    description:
      "Sosiologi kesehatan terapan menganalisis bagaimana faktor sosial—seperti kelas, jaringan sosial, dan lingkungan tempat tinggal—membentuk hasil kesehatan. Intervensi dirancang untuk mengatasi determinan sosial kesehatan melalui pendekatan berbasis komunitas.",
    example:
      "Program kesehatan di lingkungan kumuh Ghana menggunakan strategi 'emotional sense-making' untuk memahami bagaimana warga mengevaluasi dampak kebijakan kesehatan dan pendidikan terhadap penghidupan mereka, sehingga intervensi dapat disesuaikan dengan pengalaman lokal."
  },
  {
    name: "Modal Sosial dalam Tanggap Bencana",
    tag: ["Bencana", "Komunitas"],
    description:
      "Modal sosial—jaringan, norma timbal balik, dan kepercayaan—merupakan sumber daya kunci dalam kesiapsiagaan dan respons bencana. Sosiolog menganalisis bagaimana komunitas mengorganisasi diri dan bagaimana program sukarelawan nasional dapat memperkuat ketahanan sosial.",
    example:
      "Program Desuung di Bhutan, korps sukarelawan nasional yang didirikan pada 2011, dianalisis melalui kerangka modal sosial untuk memahami efektivitasnya dalam respons bencana dan penguatan ketahanan komunitas."
  },
  {
    name: "Pariwisata dan Solidaritas Organik",
    tag: ["Pariwisata", "Pembangunan Komunitas"],
    description:
      "Sosiologi terapan menggunakan konsep solidaritas organik Durkheim untuk merancang model pariwisata yang berkelanjutan, di mana anggota komunitas saling bergantung secara fungsional dan berbagi tanggung jawab dalam peran masing-masing.",
    example:
      "Di desa kecil Camini, Calabria, Italia selatan, pariwisata solidaritas organik diterapkan dengan menekankan saling ketergantungan dan tanggung jawab bersama di antara anggota komunitas, bukan sekadar pertukaran ekonomi."
  },
  {
    name: "Pemberdayaan Masyarakat melalui PAR",
    tag: ["Komunitas", "Metodologi"],
    description:
      "Participatory Action Research (PAR) adalah pendekatan di mana peneliti dan komunitas bekerja sama untuk mengidentifikasi masalah, merancang solusi, dan melakukan tindakan perubahan. Sosiologi terapan menggunakan PAR untuk memberdayakan komunitas, bukan sekadar meneliti mereka.",
    example:
      "PAR digunakan dalam pengembangan sosiologi terapan di Indonesia, misalnya di Desa Bumiaji, sebagai cara untuk 'memberdayakan' sosiologi dan komunitas melalui penelitian lapangan yang partisipatif."
  },
  {
    name: "Pencegahan Tunawisma melalui Sistem Dinamika Komunitas",
    tag: ["Perumahan", "Kebijakan Sosial"],
    description:
      "Community-based system dynamics (CBSD) digunakan untuk memetakan hubungan kausal antara perumahan, pendidikan, dan tunawisma. Sosiolog memfasilitasi pemangku kepentingan untuk memahami umpan balik sistemik dan merancang intervensi yang lebih terkoordinasi.",
    example:
      "Studi kemitraan sekolah-perumahan menggunakan CBSD untuk mengidentifikasi peran pendanaan, kapasitas organisasi, dan kolaborasi lintas sektor dalam mencegah tunawisma serta meningkatkan koordinasi layanan."
  },
  {
    name: "Pemasaran Sosial dan Kampanye Perubahan Perilaku",
    tag: ["Kesehatan", "Komunikasi"],
    description:
      "Pemasaran sosial menerapkan prinsip-prinsip sosiologi dan komunikasi untuk merancang kampanye yang mendorong perubahan perilaku kesehatan atau sosial. Analisis sosiologis membantu memahami norma kelompok, jaringan opini, dan hambatan struktural terhadap perubahan.",
    example:
      "Kampanye kesehatan publik di berbagai negara menggunakan model komunikasi dua tahap Lazarsfeld, di mana pesan disebarkan melalui pemimpin opini dalam jaringan sosial, bukan hanya melalui media massa."
  },
  {
    name: "Analisis Opini Publik dan Agenda Setting",
    tag: ["Media", "Politik"],
    description:
      "Sosiologi media terapan menganalisis bagaimana media menentukan isu yang dianggap penting oleh publik (agenda setting) dan bagaimana bingkai berita (framing) memengaruhi persepsi. Temuan ini digunakan untuk merancang strategi komunikasi publik yang lebih efektif dan bertanggung jawab.",
    example:
      "Penelitian tentang agenda setting dan framing digunakan oleh lembaga pemerintah dan organisasi sipil untuk memahami mengapa isu tertentu mendapat perhatian publik sementara isu lain terabaikan, serta untuk merancang kampanye advokasi yang lebih strategis."
  },
  {
    name: "Keadilan Iklim dan Transisi Berkeadilan",
    tag: ["Lingkungan", "Kebijakan"],
    description:
      "Sosiologi lingkungan terapan menganalisis bagaimana beban lingkungan dan manfaat kebijakan iklim terdistribusi secara tidak merata di masyarakat. Pendekatan ini digunakan untuk merancang transisi iklim yang adil, yang memperhitungkan kebutuhan komunitas termarginalkan.",
    example:
      "Studi tentang ketidaksetaraan emisi karbon di permukiman kumuh jjokbang-chon, Korea Selatan, menyoroti dilema pekerja sosial dalam menyeimbangkan tanggung jawab lingkungan dengan keadilan sosial bagi warga berpenghasilan rendah."
  },
  {
    name: "Governance Reflexif dalam Transisi Net-Zero",
    tag: ["Lingkungan", "Tata Kelola"],
    description:
      "Reflexive governance adalah pendekatan tata kelola yang mengakui ketidakpastian dan kompleksitas transisi menuju masyarakat net-zero. Sosiolog menggunakan teori seperti Actor-Network Theory dan Ecologies of Participation untuk memahami bagaimana berbagai aktor—manusia dan non-manusia—berinteraksi dalam transisi tersebut.",
    example:
      "Policy brief tentang transisi net-zero menggunakan kerangka reflexive governance untuk mengidentifikasi perubahan sosio-kultural yang menyertai adaptasi iklim dan merancang pendekatan regulasi yang lebih adaptif."
  },
  {
    name: "Kolektif Lingkungan dalam Tata Kelola Pulau Kecil",
    tag: ["Lingkungan", "Komunitas"],
    description:
      "Sosiolog menganalisis bagaimana kelompok warga yang peduli lingkungan menavigasi dan menantang rezim pembangunan yang berorientasi pertumbuhan. Fokusnya adalah pada aksi kolektif, tata kelola commons sosio-ekologis, dan relasi kuasa dalam kebijakan lingkungan.",
    example:
      "Di Aruba, yang ekonominya sangat bergantung pada pariwisata, kelompok lingkungan warga berupaya melindungi commons sosio-ekologis dari tekanan rezim pariwisata yang berorientasi pertumbuhan, dengan menganalisis penggunaan lahan dan prioritas institusional."
  },
  {
    name: "Gerakan Sosial Ibu Rumah Tangga Melawan Polusi Udara",
    tag: ["Lingkungan", "Gerakan Sosial"],
    description:
      "Sosiologi gerakan sosial menganalisis bagaimana kelompok warga—dalam hal ini ibu rumah tangga—melakukan 'boundary work' dan praktik pemaknaan untuk mengubah isu kesehatan anak menjadi perhatian nasional dan mendorong kolaborasi dengan pemerintah.",
    example:
      "Kelompok 'Call for Response to Particulate Matter' di Korea Selatan berhasil memengaruhi wacana nasional dan bekerja sama dengan pemerintah dalam menangani polusi udara, dengan menekankan perlindungan kesehatan anak sebagai bingkai utama."
  },
  {
    name: "Reformasi Perpajakan yang Dipimpin Warga",
    tag: ["Tata Kelola", "Partisipasi"],
    description:
      "Program tata kelola yang dipimpin donor di Ghana dan Sierra Leone mendukung pengelolaan commons oleh komunitas dengan mengintegrasikan partisipasi warga dengan perpajakan dan keterlibatan dengan otoritas negara. Sosiolog menganalisis bagaimana partisipasi warga dapat memperkuat akuntabilitas fiskal.",
    example:
      "Di Ghana dan Sierra Leone, program perpajakan yang dipimpin warga menggabungkan partisipasi komunitas dengan kewajiban pajak untuk memperkuat hubungan antara warga dan negara, serta meningkatkan akuntabilitas pemerintah lokal."
  },
  {
    name: "Kebijakan Transportasi Bebas Mobil dan Keadilan Sosial",
    tag: ["Perkotaan", "Kebijakan"],
    description:
      "Sosiologi transportasi terapan menganalisis bagaimana kebijakan pengurangan mobil memengaruhi kelompok sosial yang berbeda. Dukungan terhadap kebijakan semacam ini dipengaruhi oleh sikap terhadap lingkungan dan persepsi keadilan, serta dapat menimbulkan resistensi jika dianggap tidak adil.",
    example:
      "Studi kasus di Swedia tentang restrukturisasi sistem bus di kota menengah menunjukkan bahwa kebijakan transportasi berkelanjutan perlu mempertimbangkan ketidaksetaraan akses dan resistensi publik terhadap perubahan yang dianggap mengancam mobilitas."
  },
  {
    name: "Sistem Perawatan Lingkungan (SIDICU) di Bogotá",
    tag: ["Kebijakan Sosial", "Gender"],
    description:
      "SIDICU adalah kebijakan publik di Bogotá, Kolombia, yang bertujuan meringankan beban perawatan tidak berbayar perempuan melalui sistem distrik perawatan. Sosiolog menganalisis bagaimana kebijakan ini menciptakan jaringan perawatan sebagai keuntungan tak terduga dari kebijakan lokal.",
    example:
      "Diperkenalkan pada 2020, SIDICU di Bogotá mengorganisasi layanan perawatan untuk mengurangi beban perempuan dan menciptakan jaringan dukungan sosial yang lebih luas, yang dianalisis sebagai dampak positif tak terduga dari kebijakan publik."
  },
  {
    name: "Pendekatan Berbasis Wilayah untuk Lingkungan Tertinggal",
    tag: ["Perkotaan", "Kebijakan"],
    description:
      "Intervensi berbasis wilayah (area-based interventions) menggunakan analisis sosiologis tentang determinan sosial kesehatan untuk merancang program terpadu di lingkungan paling tertinggal. Fokusnya mencakup perumahan, pendidikan, lapangan kerja, kohesi sosial, dan keamanan.",
    example:
      "Program 'Dutch District Approach' di Belanda menargetkan lingkungan paling tertinggal dengan investasi di sekolah dasar, stok perumahan, ruang hijau, dan keselamatan, dengan evaluasi sosiologis untuk menilai dampaknya terhadap determinan sosial kesehatan."
  },
  {
    name: "Inisiatif Komunitas Kesehatan di Renaissance West",
    tag: ["Kesehatan", "Komunitas"],
    description:
      "Renaissance West Community Initiative (RWCI) adalah organisasi nirlaba berbasis tempat yang mengoordinasikan layanan bagi penduduk di komunitas berpenghasilan campuran. Sosiolog menganalisis bagaimana koordinasi lintas sektor—pendidikan, kesehatan, keterlibatan warga—dapat meningkatkan hasil komunitas.",
    example:
      "RWCI mengoordinasikan program kesiapan kuliah dan karier, program pendidikan kesehatan, sumber daya kesehatan, dan kegiatan keterlibatan komunitas bagi penduduk di komunitas yang baru dibangun kembali dan komunitas berpenghasilan rendah yang berdekatan."
  },
  {
    name: "Praktik Sosiologi Klinis dalam Promosi Kesehatan Organisasi",
    tag: ["Organisasi", "Kesehatan Kerja"],
    description:
      "Sosiolog klinis bekerja sebagai praktisi di organisasi untuk merancang intervensi promosi kesehatan yang mempertimbangkan faktor sosial dan budaya tempat kerja. Peran mereka mencakup konsultasi organisasi, pengembangan program, dan evaluasi intervensi.",
    example:
      "Dalam bidang promosi kesehatan organisasi yang berkembang pesat, sosiolog klinis bekerja untuk merancang intervensi programatik yang berhasil di tempat kerja, dengan mempertimbangkan dinamika sosial dan budaya organisasi."
  },
  {
    name: "Konsultasi dan Pengembangan Organisasi",
    tag: ["Organisasi", "Manajemen"],
    description:
      "Sosiolog terapan dapat berperan sebagai konsultan organisasi dan pengembangan organisasi, membantu organisasi memahami dan mengubah struktur, budaya, dan proses sosial internal mereka untuk meningkatkan efektivitas dan kesejahteraan.",
    example:
      "Bruhn dan Rebach (1991) mencantumkan peran sosiolog yang dapat dimainkan, termasuk konsultan organisasi/pengembangan organisasi, penilaian dampak sosial, organisasi komunitas, dan mediasi/resolusi konflik."
  },
  {
    name: "Penelitian Translational dalam Layanan Kesehatan",
    tag: ["Kesehatan", "Metodologi"],
    description:
      "Penelitian translational dalam sosiologi terapan bertujuan mengubah temuan penelitian dasar menjadi intervensi praktis di layanan kesehatan, kompleks organisasi, pekerjaan, pendidikan, dan militer. Fokusnya adalah menjembatani kesenjangan antara penelitian dan praktik.",
    example:
      "Sosiologi terapan dalam arti luas mencakup penelitian evaluasi, penilaian kebutuhan, riset pasar, indikator sosial, dan demografi, serta penelitian sosiologis terarah di bidang kedokteran, kesehatan mental, organisasi kompleks, pekerjaan, pendidikan, dan militer."
  },
  {
    name: "Pendidikan Layanan dan Pembelajaran Berbasis Masyarakat",
    tag: ["Pendidikan", "Keterlibatan Warga"],
    description:
      "Service learning menggabungkan pembelajaran akademik dengan pelayanan masyarakat, menggunakan perspektif sosiologis untuk membantu siswa memahami akar struktural masalah sosial dan mengembangkan keterampilan kewargaan.",
    example:
      "Program service learning di berbagai universitas melibatkan mahasiswa dalam proyek komunitas, seperti intervensi tunawisma dan pendidikan kesehatan masyarakat, sambil merefleksikan pengalaman tersebut melalui lensa sosiologis."
  },
  {
    name: "Analisis Kebijakan Berbasis Bukti di Lingkungan Kumuh",
    tag: ["Perkotaan", "Kebijakan"],
    description:
      "Sosiolog menggunakan pendekatan kualitatif untuk memahami bagaimana warga di permukiman kumuh memaknai dan merespons kebijakan pendidikan dan kesehatan. Temuan ini digunakan untuk merancang kebijakan yang lebih sensitif terhadap konteks lokal.",
    example:
      "Studi kualitatif di permukiman kumuh Ghana menunjukkan bahwa warga menggunakan 'strategi emotional sense-making' untuk mengevaluasi dampak kebijakan pendidikan dan 'pendekatan diskresioner' untuk memahami dampak kebijakan kesehatan, yang penting untuk perbaikan kebijakan."
  },
  {
    name: "Pencegahan Kenakalan Remaja melalui Program Aksi Sosial",
    tag: ["Kriminologi", "Remaja"],
    description:
      "Sosiolog terapan terlibat dalam program aksi sosial untuk memerangi kenakalan remaja, menggunakan teori-teori seperti teori regangan dan teori kontrol sosial untuk merancang intervensi yang menargetkan faktor risiko struktural dan komunitas.",
    example:
      "Keterlibatan sosiolog seperti Cloward dan Ohlin (1960) dalam program aksi sosial untuk memerangi kenakalan remaja merupakan contoh klasik penerapan sosiologi untuk intervensi kebijakan sosial."
  },
  {
    name: "Reformasi Peradilan melalui Penelitian Evaluasi",
    tag: ["Hukum", "Evaluasi"],
    description:
      "Penelitian sosiologis tentang efektivitas prosedur peradilan digunakan untuk merancang reformasi yang menghemat biaya dan meningkatkan akses terhadap keadilan. Contohnya termasuk studi tentang konferensi praperadilan dan dampaknya terhadap beban pengadilan.",
    example:
      "Scott dan Shore mengutip eksperimen terkontrol oleh Zeisel yang menunjukkan bahwa banyak kasus peradilan dapat diselesaikan selama konferensi praperadilan, menghemat biaya persidangan dan mengurangi beban pengadilan."
  },
  {
    name: "Studi Perumahan dan Dampaknya terhadap Kesehatan",
    tag: ["Perumahan", "Kesehatan"],
    description:
      "Sosiologi perumahan terapan menganalisis bagaimana kebijakan perumahan—termasuk segregasi dan kualitas perumahan—memengaruhi kesehatan dan kesejahteraan penghuni. Temuan ini digunakan untuk merancang intervensi perumahan yang lebih adil.",
    example:
      "Penelitian tentang kebijakan perumahan diskriminatif menunjukkan bagaimana segregasi geografis memaksa minoritas berpenghasilan rendah ke area dengan sumber daya terbatas, yang berdampak pada kesehatan dan prospek pendidikan."
  },
  {
    name: "Studi tentang Kesehatan Mental dan Layanan Sosial",
    tag: ["Kesehatan Mental", "Layanan"],
    description:
      "Sosiolog terapan meneliti bagaimana faktor sosial—seperti stigma, jaringan dukungan, dan akses layanan—memengaruhi kesehatan mental dan efektivitas layanan. Temuan ini digunakan untuk merancang layanan yang lebih responsif terhadap kebutuhan populasi rentan.",
    example:
      "Handbook of Applied Sociology mencakup bagian tentang layanan kesehatan mental, yang membahas peran sosiolog dalam memahami dan meningkatkan layanan kesehatan mental di berbagai setting."
  },
  {
    name: "Sosiologi Hukum dan Layanan Hukum",
    tag: ["Hukum", "Layanan"],
    description:
      "Sosiologi hukum terapan menganalisis bagaimana hukum beroperasi dalam praktik, termasuk akses terhadap keadilan, kesenjangan dalam layanan hukum, dan dampak kebijakan hukum terhadap kelompok sosial yang berbeda.",
    example:
      "Handbook of Applied Sociology mencakup bagian tentang layanan hukum, yang membahas kontribusi sosiolog dalam memahami dan meningkatkan layanan hukum bagi masyarakat."
  },
  {
    name: "Studi tentang Waktu Luang dan Rekreasi",
    tag: ["Waktu Luang", "Kualitas Hidup"],
    description:
      "Sosiologi waktu luang terapan menganalisis pola partisipasi rekreasi, akses terhadap ruang publik, dan dampak waktu luang terhadap kohesi sosial dan kualitas hidup. Temuan ini digunakan untuk perencanaan ruang publik dan program rekreasi.",
    example:
      "Handbook of Applied Sociology mencakup bagian tentang layanan waktu luang, yang membahas peran sosiolog dalam memahami dan merancang layanan rekreasi yang inklusif."
  },
  {
    name: "Pendidikan bagi Masyarakat Adat",
    tag: ["Pendidikan", "Masyarakat Adat"],
    description:
      "Sosiolog terapan menganalisis bagaimana sistem pendidikan formal dapat lebih responsif terhadap kebutuhan budaya dan sosial masyarakat adat. Intervensi mencakup pengembangan kurikulum yang kontekstual dan pelatihan guru.",
    example:
      "Deutscher menyoroti pendidikan masyarakat adat sebagai salah satu bidang di mana perspektif sosiologis dapat membuat perbedaan dalam praktik, bersama dengan perumahan publik, penuaan, keluarga, bantuan bencana, dan kejahatan kecil di kota kecil."
  },
  {
    name: "Studi Penuaan dan Layanan Lansia",
    tag: ["Gerontologi", "Layanan Sosial"],
    description:
      "Sosiologi penuaan terapan menganalisis bagaimana faktor sosial—seperti isolasi, dukungan keluarga, dan kebijakan pensiun—memengaruhi kesejahteraan lansia. Temuan ini digunakan untuk merancang layanan dan kebijakan yang mendukung penuaan yang sehat.",
    example:
      "Bidang penuaan disebut sebagai salah satu area di mana sosiologi terapan dapat membuat perbedaan, bersama dengan perumahan publik, keluarga, bantuan bencana, dan pendidikan masyarakat adat."
  },
  {
    name: "Bantuan Bencana Berbasis Perspektif Sosiologis",
    tag: ["Bencana", "Kemanusiaan"],
    description:
      "Sosiolog terapan menganalisis bagaimana jaringan sosial, modal sosial, dan pola kerentanan memengaruhi respons bencana dan pemulihan. Temuan ini digunakan untuk merancang program bantuan yang lebih efektif dan peka terhadap konteks sosial.",
    example:
      "Bantuan bencana adalah salah satu area di mana sosiologi terapan dapat membuat perbedaan, dengan mempertimbangkan bagaimana komunitas mengorganisasi diri dan bagaimana bantuan eksternal dapat memperkuat atau melemahkan kapasitas lokal."
  },
  {
    name: "Keadilan Restoratif di Tiongkok",
    tag: ["Hukum", "Mediasi"],
    description:
      "Di Tiongkok, pemolisian restoratif diterapkan melalui mediasi masyarakat, mediasi ketertiban umum, dan rekonsiliasi pidana. Sosiolog menganalisis proses pengambilan keputusan polisi dalam menerapkan keadilan restoratif dan merekomendasikan pelatihan serta reformasi legislatif.",
    example:
      "Studi tentang pemolisian restoratif di Tiongkok berfokus pada proses pengambilan keputusan polisi Tiongkok dalam menerapkan keadilan restoratif melalui mediasi masyarakat, mediasi ketertiban umum, dan rekonsiliasi pidana, serta menganjurkan pelatihan keadilan restoratif yang sistematis."
  },
  {
    name: "Program Diversi Restoratif untuk Mengatasi Dampak Penangkapan",
    tag: ["Kriminologi", "Evaluasi"],
    description:
      "Evaluasi metode campuran terhadap program diversi restoratif menilai sejauh mana program tersebut dapat memperbaiki kerugian yang disebabkan oleh penangkapan, baik bagi individu maupun komunitas. Sosiolog menganalisis proses dan hasil program untuk perbaikan kebijakan.",
    example:
      "Evaluasi metode campuran terhadap program diversi keadilan restoratif yang berfokus pada 'memperbaiki kerugian yang disebabkan oleh penangkapan' diterbitkan dalam jurnal 'Policing: A Journal of Policy and Practice' (2024)."
  },
  {
    name: "Pemolisian Tunawisma sebagai Penjaga Perdamaian Sosial",
    tag: ["Perkotaan", "Kebijakan Sosial"],
    description:
      "Sosiolog menganalisis bagaimana kepolisian menangani tunawisma melalui pendekatan 'social peacekeeping' yang menekankan keterlibatan komunitas, keadilan restoratif, dan kolaborasi antara polisi dan layanan sosial, bukan sekadar penindakan.",
    example:
      "Strategi inovatif yang berakar pada pendekatan social peacekeeping menekankan keterlibatan komunitas, keadilan restoratif, dan upaya kolaboratif antara polisi dan layanan sosial untuk menangani tunawisma secara lebih efektif dan manusiawi."
  },
  {
    name: "Pengembangan Berbasis Masyarakat di Favela",
    tag: ["Perkotaan", "Pembangunan"],
    description:
      "Penelitian LSE di favela menunjukkan pentingnya aktor tingkat komunitas untuk mencapai Tujuan Pembangunan Berkelanjutan PBB tentang kota yang inklusif. Sosiolog menganalisis peran perdagangan narkoba dan aktor lokal lainnya dalam tata kelola perkotaan.",
    example:
      "Penelitian LSE di favela menunjukkan pentingnya aktor tingkat komunitas untuk mencapai SDG 11 tentang kota yang inklusif, serta menjelaskan peran perdagangan narkoba sebagai penyedia layanan dan tata kelola di komunitas tersebut."
  },
  {
    name: "Koperasi Perumahan yang Diatur Sendiri",
    tag: ["Perumahan", "Komunitas"],
    description:
      "Sosiolog menganalisis bagaimana kelompok warga dapat membentuk komunitas yang memerintah sendiri untuk mengubah perumahan pemerintah menjadi perumahan milik koperasi, serta bagaimana norma dan jaringan sosial mendukung tindakan kolektif.",
    example:
      "Di Indianapolis, sekelompok perempuan membentuk komunitas yang memerintah sendiri untuk mengubah perumahan pemerintah menjadi perumahan milik koperasi, sebagai contoh bagaimana modal sosial dan tindakan kolektif dapat mengubah kebijakan perumahan."
  },
  {
    name: "Irigasi yang Dikelola Sendiri oleh Petani",
    tag: ["Pedesaan", "Sumber Daya"],
    description:
      "Di Nepal, petani dalam sistem irigasi yang memerintah sendiri menghabiskan lebih banyak waktu untuk membangun modal sipil sebagai fondasi kapasitas mereka untuk mengelola sistem irigasi sendiri, dibandingkan dengan petani dalam sistem yang dikelola pemerintah.",
    example:
      "Petani di Nepal dalam sistem irigasi self-governing menghabiskan lebih banyak waktu untuk membangun modal sipil sebagai fondasi kapasitas mereka untuk mengatur sistem irigasi sendiri, menunjukkan pentingnya norma dan jaringan sosial dalam pengelolaan sumber daya bersama."
  },
  {
    name: "Penilaian Kebutuhan (Needs Assessment)",
    tag: ["Metodologi", "Perencanaan"],
    description:
      "Penilaian kebutuhan adalah proses sistematis untuk mengidentifikasi kesenjangan antara kondisi saat ini dan kondisi yang diinginkan dalam suatu komunitas atau organisasi. Sosiolog menggunakan metode ini untuk merancang intervensi yang tepat sasaran.",
    example:
      "Sosiologi terapan dalam arti luas mencakup penilaian kebutuhan sebagai salah satu metode utama, bersama dengan penelitian evaluasi, riset pasar, indikator sosial, dan demografi, untuk memahami masalah sosial dan merancang solusi."
  },
  {
    name: "Riset Pasar dan Demografi Terapan",
    tag: ["Metodologi", "Bisnis"],
    description:
      "Sosiolog terapan menggunakan keterampilan riset pasar dan demografi untuk memahami perilaku konsumen, pola populasi, dan segmentasi sosial. Temuan ini digunakan oleh bisnis, pemerintah, dan organisasi nirlaba untuk pengambilan keputusan.",
    example:
      "Dalam arti luas, sosiologi terapan mencakup riset pasar, indikator sosial, dan demografi, yang digunakan untuk memahami tren sosial dan perilaku konsumen dalam konteks yang lebih luas dari sekadar psikologi individu."
  },
  {
    name: "Sosiologi Klinis dan Intervensi Programatik",
    tag: ["Klinis", "Intervensi"],
    description:
      "Sosiologi klinis adalah cabang sosiologi terapan yang menggunakan pengetahuan sosiologis untuk intervensi langsung, termasuk konseling, pemecahan masalah, dan desain program. Sosiolog klinis bekerja dengan individu, kelompok, dan organisasi untuk mengatasi masalah sosial.",
    example:
      "Keterampilan yang paling erat terkait dengan sosiologi klinis mencakup konseling, pemecahan masalah, dan desain program, sementara sosiologi terapan lebih menekankan penelitian terapan, konstruksi teori, dan desain kurikulum."
  },
  {
    name: "Praktik Sosiologi dalam Layanan Kemanusiaan",
    tag: ["Layanan Sosial", "Kemanusiaan"],
    description:
      "Sosiolog praktisi bekerja dalam layanan kemanusiaan untuk merancang dan mengevaluasi program yang menangani kebutuhan populasi rentan, termasuk pengungsi, korban bencana, dan komunitas berpenghasilan rendah, dengan mempertimbangkan dinamika sosial dan budaya.",
    example:
      "Buku 'Applying Sociology: Making a Better World' mencakup bidang seperti pendidikan dan service learning, intervensi tunawisma, agama dan kesehatan, serta layanan kemanusiaan, yang menunjukkan luasnya penerapan sosiologi dalam praktik."
  },
  {
    name: "Sosiologi dalam Kebijakan Kesehatan Mental",
    tag: ["Kesehatan Mental", "Kebijakan"],
    description:
      "Sosiolog menganalisis bagaimana faktor sosial—seperti kelas, gender, dan jaringan sosial—memengaruhi prevalensi dan pengalaman gangguan mental, serta bagaimana kebijakan kesehatan mental dapat dirancang untuk mengurangi kesenjangan.",
    example:
      "Handbook of Applied Sociology mencakup bagian tentang layanan kesehatan mental, yang membahas kontribusi sosiolog dalam memahami dan meningkatkan kebijakan serta layanan kesehatan mental."
  }
];
