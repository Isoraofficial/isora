const data = [
  {
    name: "Kesehatan",
    definition: "Keadaan sejahtera secara fisik, mental, dan sosial yang utuh, bukan hanya bebas dari penyakit atau kelemahan.",
    description: "Definisi ini dirumuskan oleh World Health Organization (WHO) pada 1948 dan menjadi landasan holistik dalam ilmu kesehatan. Kesehatan dipandang sebagai sumber daya untuk kehidupan sehari-hari, bukan tujuan hidup itu sendiri. Contoh: seseorang yang tidak sedang sakit tetapi mengalami stres berat dan isolasi sosial belum dapat dikatakan sehat secara utuh menurut definisi ini."
  },
  {
    name: "Penyakit",
    definition: "Gangguan fungsi atau struktur tubuh yang menyebabkan ketidaknyamanan, disabilitas, atau risiko kematian bagi individu.",
    description: "Penyakit dapat bersifat akut (muncul mendadak dan berlangsung singkat) atau kronis (berlangsung lama). Dalam ilmu kesehatan, penyakit dianalisis melalui gejala, tanda, patofisiologi, dan faktor risiko. Contoh: influenza adalah penyakit akut akibat infeksi virus, sedangkan diabetes melitus tipe 2 merupakan penyakit kronis yang berkaitan dengan gangguan metabolisme."
  },
  {
    name: "Epidemiologi",
    definition: "Ilmu yang mempelajari distribusi dan determinan keadaan atau peristiwa kesehatan pada populasi tertentu, serta penerapannya untuk mengendalikan masalah kesehatan.",
    description: "Epidemiologi menjadi fondasi kesehatan masyarakat karena membantu mengidentifikasi faktor risiko, pola penyebaran penyakit, dan efektivitas intervensi. Contoh: investigasi wabah kolera oleh John Snow pada 1854 di London merupakan salah satu tonggak awal epidemiologi modern yang menghubungkan penyakit dengan sumber air terkontaminasi."
  },
  {
    name: "Imunitas",
    definition: "Kemampuan tubuh untuk menahan atau melawan infeksi dan zat asing melalui sistem pertahanan biologis.",
    description: "Imunitas dibedakan menjadi imunitas bawaan (nonspesifik) dan imunitas adaptif (spesifik terhadap patogen tertentu). Imunitas dapat diperoleh secara alami setelah infeksi atau secara buatan melalui vaksinasi. Contoh: seseorang yang pernah terinfeksi cacar air biasanya memiliki imunitas terhadap penyakit tersebut di kemudian hari."
  },
  {
    name: "Vaksin",
    definition: "Sediaan biologis yang diberikan untuk merangsang sistem imun agar menghasilkan kekebalan terhadap penyakit tertentu tanpa menyebabkan penyakit itu sendiri.",
    description: "Vaksin bekerja dengan memperkenalkan antigen yang telah dilemahkan, dimatikan, atau direkayasa sehingga tubuh membentuk respons imun dan memori imunologis. Vaksinasi merupakan salah satu intervensi kesehatan paling efektif dalam sejarah. Contoh: vaksin campak, polio, dan hepatitis B telah menurunkan angka kesakitan dan kematian secara drastis di berbagai negara."
  },
  {
    name: "Antibiotik",
    definition: "Zat atau senyawa yang dapat membunuh atau menghambat pertumbuhan bakteri, digunakan untuk mengobati infeksi bakteri.",
    description: "Antibiotik tidak efektif terhadap infeksi virus seperti flu atau COVID-19. Penggunaan antibiotik harus sesuai resep dan dosis yang tepat untuk mencegah resistensi. Contoh: penisilin adalah antibiotik pertama yang digunakan secara luas dan menjadi dasar pengobatan berbagai infeksi bakteri."
  },
  {
    name: "Resistensi Antimikroba",
    definition: "Kemampuan mikroorganisme seperti bakteri, virus, jamur, dan parasit untuk bertahan hidup dan berkembang biak meskipun telah terpapar antimikroba yang seharusnya membunuh atau menghambatnya.",
    description: "Resistensi antimikroba merupakan ancaman kesehatan global yang serius dan diperparah oleh penggunaan antibiotik yang tidak tepat. WHO menyebutnya sebagai salah satu dari sepuluh ancaman kesehatan global teratas. Contoh: munculnya bakteri Staphylococcus aureus yang resisten terhadap metisilin (MRSA) menyulitkan pengobatan infeksi di rumah sakit."
  },
  {
    name: "Gizi Seimbang",
    definition: "Pola makan yang mengandung zat gizi dalam jenis dan jumlah yang sesuai dengan kebutuhan tubuh, dengan memperhatikan prinsip variasi, proporsi, dan keamanan pangan.",
    description: "Gizi seimbang mencakup karbohidrat, protein, lemak, vitamin, mineral, dan air dalam proporsi yang tepat. Di Indonesia, konsep ini dipopulerkan melalui panduan 'Isi Piringku' yang membagi piring menjadi setengah sayur dan buah, seperempat karbohidrat, dan seperempat protein. Contoh: menu harian dengan nasi, lauk protein, sayur, dan buah merupakan penerapan gizi seimbang."
  },
  {
    name: "Malnutrisi",
    definition: "Keadaan gizi yang tidak seimbang, mencakup kekurangan gizi (undernutrition), kelebihan gizi (overnutrition), serta ketidakseimbangan mikronutrien.",
    description: "Malnutrisi tidak hanya berarti kurang makan, tetapi juga dapat berupa kelebihan asupan energi yang menyebabkan obesitas, atau kekurangan vitamin dan mineral tertentu. Malnutrisi berdampak pada pertumbuhan, imunitas, dan perkembangan kognitif. Contoh: anak yang mengalami stunting akibat kekurangan gizi kronis merupakan bentuk malnutrisi yang berdampak jangka panjang."
  },
  {
    name: "Obesitas",
    definition: "Kondisi akumulasi lemak tubuh yang berlebihan sehingga menimbulkan risiko kesehatan, biasanya diukur dengan indeks massa tubuh (IMT) ≥ 30 kg/m² pada orang dewasa.",
    description: "Obesitas meningkatkan risiko diabetes tipe 2, penyakit jantung, hipertensi, dan beberapa jenis kanker. Penyebabnya multifaktor, meliputi pola makan, aktivitas fisik, genetika, dan lingkungan. Contoh: seseorang dengan IMT 32 kg/m² dikategorikan obesitas dan disarankan menjalani intervensi gaya hidup serta pemantauan kesehatan."
  },
  {
    name: "Hipertensi",
    definition: "Kondisi tekanan darah arteri yang meningkat secara persisten, umumnya didefinisikan sebagai tekanan sistolik ≥ 140 mmHg dan/atau diastolik ≥ 90 mmHg.",
    description: "Hipertensi sering disebut 'silent killer' karena sering tidak bergejala tetapi dapat menyebabkan stroke, serangan jantung, dan gagal ginjal. Pengelolaannya meliputi diet rendah garam, aktivitas fisik, dan obat antihipertensi. Contoh: seseorang yang tekanan darahnya 150/95 mmHg pada beberapa pengukuran berturut-turut didiagnosis hipertensi dan perlu penanganan medis."
  },
  {
    name: "Diabetes Melitus",
    definition: "Kelompok penyakit metabolik kronis yang ditandai oleh kadar glukosa darah tinggi akibat gangguan produksi insulin, kerja insulin, atau keduanya.",
    description: "Diabetes melitus tipe 1 disebabkan defisiensi insulin akibat kerusakan sel beta pankreas, sedangkan tipe 2 disebabkan resistensi insulin dan defisiensi insulin relatif. Pengelolaan meliputi pemantauan gula darah, diet, aktivitas fisik, dan obat-obatan. Contoh: seseorang dengan kadar gula darah puasa ≥ 126 mg/dL pada dua pemeriksaan dapat didiagnosis diabetes melitus."
  },
  {
    name: "Kesehatan Mental",
    definition: "Keadaan kesejahteraan emosional, psikologis, dan sosial yang memungkinkan individu untuk mengatasi stres kehidupan, menyadari kemampuannya, belajar dan bekerja dengan baik, serta berkontribusi kepada komunitas.",
    description: "Kesehatan mental bukan sekadar tidak adanya gangguan mental, melainkan spektrum yang mencakup kesejahteraan positif hingga gangguan yang terdiagnosis. Promosi kesehatan mental dan akses layanan psikologis merupakan bagian penting dari kesehatan masyarakat. Contoh: seseorang yang mampu mengelola stres kerja, menjaga hubungan sosial, dan merasa bermakna dalam hidup menunjukkan kesehatan mental yang baik."
  },
  {
    name: "Stres",
    definition: "Respons fisik dan psikologis tubuh terhadap tuntutan atau tekanan yang dianggap melebihi kemampuan individu untuk mengatasinya.",
    description: "Stres dapat bersifat akut (jangka pendek) atau kronis (berkepanjangan). Stres akut dalam kadar tertentu dapat memotivasi, tetapi stres kronis berdampak negatif pada sistem imun, kardiovaskular, dan kesehatan mental. Contoh: tekanan menjelang ujian dapat memicu stres akut, sedangkan beban kerja yang berkepanjangan tanpa jeda dapat menyebabkan stres kronis."
  },
  {
    name: "Sanitasi",
    definition: "Penyediaan fasilitas dan layanan untuk pengelolaan limbah manusia secara aman, serta praktik yang mendukung kebersihan lingkungan.",
    description: "Sanitasi yang layak mencegah pencemaran air, penyebaran penyakit menular, dan masalah kesehatan lingkungan. Sanitasi merupakan salah satu target dalam Sustainable Development Goals (SDGs). Contoh: penggunaan jamban sehat dan sistem pembuangan limbah tertutup mencegah penyakit diare dan kolera di suatu komunitas."
  },
  {
    name: "Higiene",
    definition: "Praktik dan tindakan yang dilakukan untuk menjaga kebersihan diri dan lingkungan guna memelihara kesehatan serta mencegah penyakit.",
    description: "Higiene mencakup kebersihan tangan, kebersihan mulut, kebersihan makanan, dan kebersihan lingkungan tempat tinggal. Praktik higiene yang baik merupakan intervensi sederhana namun sangat efektif. Contoh: mencuci tangan dengan sabun sebelum makan dan setelah dari toilet merupakan higiene dasar yang mencegah infeksi saluran cerna."
  },
  {
    name: "Penyakit Menular",
    definition: "Penyakit yang disebabkan oleh agen biologis seperti bakteri, virus, jamur, atau parasit, dan dapat ditularkan dari satu individu ke individu lain atau dari hewan ke manusia.",
    description: "Penyakit menular dapat menyebar melalui udara, droplet, kontak langsung, makanan, air, atau vektor. Pengendaliannya meliputi vaksinasi, kebersihan, karantina, dan pengobatan. Contoh: tuberkulosis, influenza, dan demam berdarah merupakan penyakit menular yang menjadi perhatian kesehatan masyarakat global."
  },
  {
    name: "Penyakit Tidak Menular",
    definition: "Penyakit yang tidak disebabkan oleh agen infeksius dan tidak dapat ditularkan dari orang ke orang, umumnya bersifat kronis dan berkaitan dengan gaya hidup serta faktor risiko metabolik.",
    description: "Penyakit tidak menular (PTM) seperti penyakit jantung, kanker, diabetes, dan penyakit paru kronis merupakan penyebab kematian utama di dunia. Pencegahan berfokus pada pengendalian faktor risiko seperti merokok, pola makan tidak sehat, dan kurang aktivitas fisik. Contoh: hipertensi dan diabetes tipe 2 adalah PTM yang dapat dicegah melalui gaya hidup sehat."
  },
  {
    name: "Deteksi Dini",
    definition: "Upaya mengidentifikasi penyakit atau kondisi kesehatan pada tahap awal, sebelum gejala muncul atau sebelum penyakit berkembang lebih lanjut.",
    description: "Deteksi dini memungkinkan pengobatan yang lebih efektif, mengurangi komplikasi, dan meningkatkan prognosis. Deteksi dini dapat dilakukan melalui skrining, pemeriksaan mandiri, dan kunjungan rutin ke layanan kesehatan. Contoh: pemeriksaan tekanan darah rutin dapat mendeteksi hipertensi sebelum terjadi komplikasi serius."
  },
  {
    name: "Skrining",
    definition: "Prosedur atau uji yang dilakukan pada individu yang tampak sehat untuk mengidentifikasi mereka yang berisiko atau memiliki penyakit tertentu pada tahap awal.",
    description: "Skrining berbeda dari diagnosis: skrining menyaring populasi berisiko, sedangkan diagnosis memastikan penyakit pada individu. Skrining harus memenuhi kriteria seperti penyakit yang cukup serius, tes yang aman dan akurat, serta manfaat yang melebihi risiko. Contoh: Pap smear untuk deteksi dini kanker serviks dan mammografi untuk deteksi dini kanker payudara merupakan program skrining yang direkomendasikan di banyak negara."
  },
  {
    name: "Rehabilitasi",
    definition: "Proses pemulihan fungsi fisik, mental, sosial, atau vokasional individu yang mengalami gangguan atau disabilitas akibat penyakit, cedera, atau kondisi kronis.",
    description: "Rehabilitasi bersifat multidisiplin dan bertujuan meningkatkan kualitas hidup serta kemandirian pasien. Contoh: program rehabilitasi pasca-stroke melibatkan fisioterapi, terapi okupasi, dan terapi wicara untuk membantu pasien kembali menjalani aktivitas sehari-hari."
  },
  {
    name: "Perawatan Paliatif",
    definition: "Pendekatan perawatan yang bertujuan meningkatkan kualitas hidup pasien dengan penyakit serius atau mengancam nyawa, melalui pencegahan dan pengurangan penderitaan fisik, psikologis, sosial, dan spiritual.",
    description: "Perawatan paliatif tidak hanya diberikan pada akhir hidup, tetapi dapat dimulai sejak diagnosis penyakit serius. Fokusnya adalah kenyamanan dan kualitas hidup, bukan penyembuhan. Contoh: pasien kanker stadium lanjut yang menerima perawatan paliatif mendapat manajemen nyeri, dukungan emosional, dan bantuan spiritual untuk meningkatkan kualitas hidupnya."
  },
  {
    name: "Kesehatan Reproduksi",
    definition: "Keadaan sehat secara fisik, mental, dan sosial yang utuh dalam segala hal yang berkaitan dengan sistem reproduksi, fungsi, dan prosesnya.",
    description: "Kesehatan reproduksi mencakup hak individu untuk memperoleh informasi dan layanan kesehatan reproduksi, termasuk keluarga berencana, kesehatan ibu, dan pencegahan penyakit menular seksual. Contoh: akses terhadap pemeriksaan kehamilan, persalinan aman, dan kontrasepsi merupakan bagian dari layanan kesehatan reproduksi."
  },
  {
    name: "Kesehatan Lingkungan",
    definition: "Aspek kesehatan masyarakat yang berkaitan dengan faktor-faktor lingkungan fisik, kimia, dan biologis yang memengaruhi kesehatan manusia.",
    description: "Kesehatan lingkungan mencakup kualitas udara, air, sanitasi, pengelolaan sampah, dan pengendalian vektor penyakit. Pencemaran lingkungan dapat meningkatkan risiko penyakit pernapasan, infeksi, dan kanker. Contoh: pengelolaan sampah yang baik dan pengendalian polusi udara merupakan upaya kesehatan lingkungan untuk mencegah penyakit di masyarakat."
  },
  {
    name: "Promosi Kesehatan",
    definition: "Proses yang memungkinkan individu dan masyarakat untuk meningkatkan kontrol atas faktor-faktor yang memengaruhi kesehatan mereka, sehingga dapat meningkatkan derajat kesehatan.",
    description: "Promosi kesehatan dilakukan melalui pendidikan kesehatan, kebijakan publik yang mendukung kesehatan, dan penciptaan lingkungan yang mendukung pilihan sehat. Promosi kesehatan berbeda dari pencegahan penyakit: fokusnya lebih luas pada peningkatan kesehatan positif. Contoh: kampanye makan sayur dan buah, program sekolah sehat, dan kebijakan kawasan tanpa rokok merupakan bentuk promosi kesehatan."
  }
];
