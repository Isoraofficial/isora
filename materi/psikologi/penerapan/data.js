const data = [
  {
    name: "Terapi Perilaku Kognitif (CBT)",
    tag: ["Klinis", "Kesehatan Mental"],
    description:
      "CBT adalah psikoterapi terstruktur yang menargetkan hubungan antara pikiran, perasaan, dan perilaku maladaptif. WHO merekomendasikan CBT sebagai intervensi lini pertama untuk gangguan kecemasan umum dan gangguan panik, serta tersedia dalam format tatap muka, kelompok, daring, maupun mandiri.",
    example:
      "Program Improving Access to Psychological Therapies (IAPT) di Inggris menggunakan CBT sebagai intervensi utama untuk depresi dan kecemasan pada jutaan pasien setiap tahun.",
  },
  {
    name: "Terapi Interpersonal (IPT)",
    tag: ["Klinis", "Kesehatan Mental"],
    description:
      "IPT adalah psikoterapi berdurasi terbatas yang berfokus pada hubungan interpersonal dan transisi peran sebagai sumber distress. IPT telah diimplementasikan di 31 negara dan diadaptasi untuk berbagai konteks budaya, termasuk layanan task-shifting di negara berpendapatan rendah.",
    example:
      "Di berbagai negara Asia, Eropa, Timur Tengah, dan Amerika Selatan, IPT digunakan untuk menangani depresi dengan penyesuaian budaya pada tahap awal terapi.",
  },
  {
    name: "Seleksi Karyawan Berbasis Kompetensi",
    tag: ["Industri & Organisasi", "Manajemen SDM"],
    description:
      "Seleksi berbasis kompetensi menggunakan wawancara terstruktur dan penilaian perilaku kerja yang telah divalidasi untuk memprediksi kinerja. Meta-analisis lintas 85 tahun penelitian menunjukkan wawancara terstruktur memiliki validitas prediktif yang lebih tinggi dan konsisten dibanding wawancara tidak terstruktur, serta termasuk prosedur seleksi paling akurat.",
    example:
      "Organisasi multinasional menggunakan wawancara terstruktur berbasis kompetensi untuk posisi manajerial dan teknis; pertanyaan serta rubrik penilaian distandardisasi agar hasil dapat dibandingkan lintas kandidat dan lokasi.",
  },
  {
    name: "Aktivasi Perilaku (Behavioral Activation)",
    tag: ["Klinis", "Kesehatan Mental"],
    description:
      "Aktivasi perilaku adalah intervensi terstruktur yang memutus siklus penarikan diri dan kehilangan motivasi pada depresi dengan meningkatkan keterlibatan bertahap dalam aktivitas yang bernilai. WHO mencantumkannya sebagai salah satu psikoterapi yang direkomendasikan untuk depresi sedang hingga berat.",
    example:
      "Layanan kesehatan primer di berbagai negara menggunakan aktivasi perilaku yang dipandu tenaga kesehatan terlatih untuk membantu pasien depresi menjadwalkan kembali aktivitas harian secara bertahap.",
  },
  {
    name: "Problem Management Plus (PM+)",
    tag: ["Klinis", "Kesehatan Mental", "Global"],
    description:
      "PM+ adalah intervensi transdiagnostik singkat yang dikembangkan WHO untuk mengurangi depresi, kecemasan, dan stres pada orang dewasa yang mengalami kesulitan akibat adversitas. Intervensi ini dirancang dapat diberikan oleh tenaga non-spesialis setelah pelatihan dan telah diuji dalam berbagai uji acak terkendali.",
    example:
      "PM+ digunakan dalam respons kemanusiaan di berbagai negara, termasuk untuk populasi pengungsi dan masyarakat terdampak konflik, dengan format individual atau kelompok kecil.",
  },
  {
    name: "Self-Help Plus (SH+)",
    tag: ["Klinis", "Kesehatan Mental", "Global"],
    description:
      "SH+ adalah paket manajemen stres berbasis kelompok yang dikembangkan WHO untuk membantu individu mengelola distress akibat adversitas. SH+ menggunakan pendekatan berbasis CBT dan telah diimplementasikan dalam konteks krisis, termasuk populasi terdampak perang.",
    example:
      "Di Jalur Gaza, SH+ diimplementasikan sebagai intervensi berbasis kelompok dan menunjukkan tingkat penerimaan serta kelayakan yang tinggi pada populasi terdampak konflik.",
  },
  {
    name: "Pertolongan Pertama Psikologis (PFA)",
    tag: ["Klinis", "Kesehatan Mental", "Bencana"],
    description:
      "PFA adalah pendekatan dukungan awal non-intrusif untuk individu yang baru mengalami peristiwa krisis. WHO merumuskan tiga langkah inti PFA, yaitu Look, Listen, dan Link, yang dapat diterapkan oleh tenaga non-spesialis dalam situasi bencana dan kemanusiaan.",
    example:
      "Tim respons bencana di berbagai negara menggunakan PFA untuk memberikan rasa aman, mendengarkan tanpa memaksa bercerita, dan menghubungkan penyintas dengan layanan yang dibutuhkan.",
  },
  {
    name: "Mindfulness-Based Stress Reduction (MBSR)",
    tag: ["Klinis", "Kesehatan Mental", "Industri & Organisasi"],
    description:
      "MBSR adalah program pelatihan mindfulness berbasis kelompok yang dikembangkan untuk mengurangi stres dan meningkatkan regulasi emosi. Meta-analisis di lingkungan kerja menunjukkan efek positif pada detasemen mental dari pekerjaan, penurunan stres yang dipersepsikan, dan gejala burnout.",
    example:
      "Perusahaan teknologi dan layanan kesehatan di Eropa, Asia, dan Amerika Utara menawarkan program MBSR atau adaptasinya kepada karyawan sebagai bagian dari inisiatif kesejahteraan kerja.",
  },
  {
    name: "Terapi Perilaku Dialektis (DBT)",
    tag: ["Klinis", "Kesehatan Mental"],
    description:
      "DBT adalah terapi komprehensif berbasis bukti untuk gangguan kepribadian borderline dan perilaku menyakiti diri. DBT menggabungkan strategi penerimaan dan perubahan, dan telah diadaptasi untuk berbagai setting, termasuk layanan rawat inap, forensik, dan komunitas.",
    example:
      "Layanan kesehatan mental publik di berbagai negara menerapkan DBT dalam format individual dan keterampilan kelompok untuk mengurangi percobaan bunuh diri dan perilaku self-harm pada remaja dan dewasa muda.",
  },
  {
    name: "Eye Movement Desensitization and Reprocessing (EMDR)",
    tag: ["Klinis", "Trauma"],
    description:
      "EMDR adalah psikoterapi terstruktur untuk PTSD yang menggunakan stimulasi bilateral sambil memproses ingatan traumatik. WHO dan berbagai pedoman klinis internasional merekomendasikan EMDR sebagai terapi lini pertama untuk PTSD pada orang dewasa maupun anak-anak.",
    example:
      "Program rehabilitasi trauma di negara-negara Eropa, Amerika, dan Asia menggunakan EMDR untuk penyintas bencana, kekerasan, dan konflik bersenjata.",
  },
  {
    name: "Motivational Interviewing (MI)",
    tag: ["Kesehatan", "Perilaku"],
    description:
      "MI adalah gaya komunikasi berpusat pada klien yang dirancang untuk memperkuat motivasi intrinsik dan mengurangi ambivalensi terhadap perubahan perilaku. MI memiliki bukti kuat untuk mendukung perubahan perilaku kesehatan, termasuk kepatuhan pengobatan, aktivitas fisik, dan berhenti merokok.",
    example:
      "Tenaga kesehatan primer di berbagai negara menggunakan MI dalam konseling singkat untuk merokok, kepatuhan minum obat, dan pengelolaan penyakit kronis.",
  },
  {
    name: "Unified Protocol (UP)",
    tag: ["Klinis", "Transdiagnostik"],
    description:
      "UP adalah protokol CBT transdiagnostik yang menargetkan mekanisme umum gangguan emosional, seperti neurotisisme dan regulasi emosi maladaptif. UP telah diuji di berbagai negara dan menunjukkan efektivitas yang sebanding atau lebih baik dibanding protokol spesifik gangguan pada kondisi ansietas dan depresi.",
    example:
      "Klinik kesehatan mental di Eropa, Amerika Latin, dan Asia mengadaptasi UP untuk menangani pasien dengan komorbiditas kecemasan dan depresi dalam satu alur terapi.",
  },
  {
    name: "mhGAP WHO",
    tag: ["Global", "Kesehatan Mental", "Kebijakan"],
    description:
      "Mental Health Gap Action Programme (mhGAP) adalah pedoman WHO untuk memperluas akses layanan kesehatan mental di layanan primer non-spesialis. Pedoman ini mencakup rekomendasi berbasis bukti untuk intervensi psikologis dan farmakologis pada berbagai kondisi neuropsikiatri.",
    example:
      "Lebih dari 100 negara menggunakan mhGAP untuk melatih dokter umum dan perawat dalam mendeteksi serta menangani depresi, epilepsi, dan gangguan terkait zat di fasilitas kesehatan primer.",
  },
  {
    name: "Skrining PHQ-9 dan GAD-7",
    tag: ["Psikometri", "Kesehatan Mental"],
    description:
      "PHQ-9 dan GAD-7 adalah instrumen skrining singkat untuk depresi dan kecemasan yang telah divalidasi di berbagai negara dan konteks layanan. Keduanya banyak digunakan di layanan primer karena singkat, murah, dan memiliki performa psikometrik yang memadai untuk identifikasi awal.",
    example:
      "Klinik primer di Amerika Latin, Eropa, dan Asia menggunakan PHQ-9 dan GAD-7 untuk skrining rutin pasien dengan keluhan emosional sebelum dirujuk ke layanan spesialis.",
  },
  {
    name: "MMPI-2",
    tag: ["Psikometri", "Klinis", "Forensik"],
    description:
      "MMPI-2 adalah inventori kepribadian objektif yang banyak digunakan di seluruh dunia untuk asesmen gejala mental, karakteristik kepribadian, dan masalah khusus. Instrumen ini telah divalidasi dalam berbagai setting klinis, personel, dan kriminal, serta diadaptasi ke banyak bahasa.",
    example:
      "Psikolog forensik dan klinis di Amerika Serikat, Eropa, dan Asia menggunakan MMPI-2 untuk membantu diagnosis, perencanaan terapi, dan evaluasi kesesuaian kerja pada posisi berisiko tinggi.",
  },
  {
    name: "WISC-V",
    tag: ["Psikometri", "Pendidikan"],
    description:
      "WISC-V adalah tes inteligensi anak yang paling luas digunakan secara internasional. Tes ini telah diadaptasi dan dinormalisasi di banyak negara, termasuk Amerika Serikat, Inggris, Kanada, Australia, Selandia Baru, Prancis, Jerman, Spanyol, Jepang, dan Korea, untuk mengidentifikasi kebutuhan belajar dan profil kognitif anak.",
    example:
      "Psikolog sekolah di berbagai negara menggunakan WISC-V untuk menilai anak dengan kesulitan belajar dan merancang program pembelajaran individual yang sesuai dengan profil kognitifnya.",
  },
  {
    name: "WAIS-IV",
    tag: ["Psikometri", "Klinis"],
    description:
      "WAIS-IV adalah tes inteligensi dewasa yang digunakan secara luas dalam asesmen klinis, neuropsikologis, dan pendidikan. Norma WAIS-IV tersedia di berbagai negara dan kawasan, meskipun penggunaannya memerlukan pertimbangan budaya dan linguistik yang cermat.",
    example:
      "Neuropsikolog di Amerika Serikat, Kanada, Spanyol, Kolombia, Chili, dan Meksiko menggunakan WAIS-IV untuk menilai fungsi kognitif dewasa dalam konteks diagnosis dan rehabilitasi.",
  },
  {
    name: "HCR-20",
    tag: ["Forensik", "Psikometri"],
    description:
      "HCR-20 adalah panduan penilaian risiko kekerasan berbasis structured professional judgment yang mencakup faktor historis, klinis, dan manajemen risiko. Instrumen ini telah diterjemahkan ke lebih dari 20 bahasa dan digunakan di lebih dari 40 negara dalam layanan kesehatan mental forensik dan sistem peradilan.",
    example:
      "Psikolog forensik di Eropa, Amerika Utara, Asia, dan Australia menggunakan HCR-20 untuk menilai risiko kekerasan pada pasien psikiatri forensik dan narapidana.",
  },
  {
    name: "PCL-R",
    tag: ["Forensik", "Psikometri"],
    description:
      "Psychopathy Checklist-Revised (PCL-R) adalah instrumen semi-terstruktur untuk menilai psikopati pada populasi forensik dan klinis. PCL-R memiliki generalisasi lintas budaya yang cukup besar dalam memprediksi residivisme, kekerasan, dan hasil perawatan, meskipun terdapat variasi efek antarnegara.",
    example:
      "Lembaga peradilan dan layanan kesehatan mental forensik di Kanada, Inggris, Jerman, Portugal, Spanyol, dan negara-negara Skandinavia menggunakan PCL-R sebagai bagian dari asesmen risiko.",
  },
  {
    name: "Columbia Suicide Severity Rating Scale (C-SSRS)",
    tag: ["Klinis", "Kesehatan Mental"],
    description:
      "C-SSRS adalah instrumen skrining dan asesmen risiko bunuh diri yang telah diterjemahkan ke lebih dari 150 bahasa dan digunakan di berbagai setting, termasuk layanan primer, sekolah, komunitas, dan militer. Instrumen ini dirancang untuk menilai rentang penuh ide dan perilaku suicidal.",
    example:
      "Rumah sakit, sekolah, dan program pencegahan bunuh diri di berbagai negara menggunakan C-SSRS untuk skrining cepat dan triase risiko bunuh diri.",
  },
  {
    name: "CBT untuk Nyeri Kronis",
    tag: ["Klinis", "Kesehatan"],
    description:
      "CBT untuk nyeri kronis menargetkan pikiran, emosi, dan perilaku yang memperburuk disabilitas akibat nyeri. Bukti terkuat dalam psikoterapi nyeri kronis mendukung CBT, terutama bila dikombinasikan dengan latihan fisik, untuk mengurangi intensitas nyeri dan disabilitas terkait.",
    example:
      "Klinik nyeri di Eropa dan Amerika Utara menawarkan program CBT kelompok atau individual sebagai bagian dari manajemen nyeri kronis multidisplin.",
  },
  {
    name: "CBT-I (Insomnia)",
    tag: ["Klinis", "Kesehatan"],
    description:
      "CBT-I adalah terapi lini pertama untuk insomnia kronis dan lebih efektif dibanding obat tidur dalam jangka panjang. CBT-I mencakup kontrol stimulus, pembatasan tidur, dan restrukturisasi kognitif terkait tidur, serta increasingly tersedia dalam format digital.",
    example:
      "Layanan kesehatan di Amerika Serikat, Eropa, dan Australia menggunakan CBT-I secara individual, kelompok, atau digital sebagai intervensi awal untuk pasien insomnia.",
  },
  {
    name: "Intervensi Kepatuhan Pengobatan",
    tag: ["Kesehatan", "Perilaku"],
    description:
      "Intervensi psikologis untuk kepatuhan pengobatan mencakup edukasi, konseling perilaku, MI, dan dukungan berkelanjutan untuk mengatasi hambatan emosional dan praktis. Pendekatan multimoda yang menggabungkan edukasi, konseling perilaku, dan tindak lanjut konsisten menunjukkan hasil kepatuhan yang lebih baik.",
    example:
      "Program pengelolaan penyakit kronis di berbagai negara menggunakan konseling CBT dan MI untuk meningkatkan kepatuhan pasien terhadap obat diabetes, antidepresan, dan terapi antiretroviral.",
  },
  {
    name: "Konseling Berhenti Merokok",
    tag: ["Kesehatan", "Perilaku"],
    description:
      "Konseling berhenti merokok mencakup intervensi singkat, wawancara motivasi, dan pendekatan CBT yang terbukti meningkatkan angka keberhasilan berhenti. MI menunjukkan perbaikan jangka pendek dalam berhenti merokok dan merupakan komponen yang direkomendasikan dalam panduan layanan primer.",
    example:
      "Puskesmas dan klinik di berbagai negara menggunakan pendekatan 5A (Ask, Advise, Assess, Assist, Arrange) dan MI untuk membantu pasien berhenti merokok.",
  },
  {
    name: "Psiko-Onkologi",
    tag: ["Kesehatan", "Klinis"],
    description:
      "Psiko-onkologi mengintegrasikan layanan psikologis ke dalam perawatan kanker untuk mengurangi distress, meningkatkan kualitas hidup, dan mendukung kepatuhan pengobatan. Intervensi seperti CBT dan MBSR menunjukkan efek kecil hingga sedang pada kesejahteraan emosional pasien kanker.",
    example:
      "Rumah sakit kanker di Eropa, Amerika, dan Asia menyediakan layanan psiko-onkologi yang mencakup skrining distress, konseling, dan terapi kelompok untuk pasien serta keluarga.",
  },
  {
    name: "Intervensi Growth Mindset",
    tag: ["Pendidikan", "Psikologi Perkembangan"],
    description:
      "Intervensi growth mindset mengajarkan bahwa kemampuan intelektual dapat berkembang melalui usaha dan strategi yang tepat. Uji acak terkendali di berbagai negara menunjukkan bahwa intervensi ini dapat meningkatkan prestasi akademik pada siswa tertentu, terutama mereka yang berisiko atau dari kelompok berprestasi rendah.",
    example:
      "Sekolah di Finlandia, Hongaria, dan berbagai negara lain mengimplementasikan program growth mindset singkat untuk meningkatkan motivasi dan ketahanan belajar siswa.",
  },
  {
    name: "Spaced Retrieval Practice",
    tag: ["Pendidikan", "Kognitif"],
    description:
      "Spaced retrieval practice menggabungkan pengulangan materi yang dijeda (spacing effect) dengan upaya mengingat kembali (testing effect) untuk memperkuat retensi jangka panjang. Meta-analisis di kelas nyata menemukan efek pengujian dan efek penjajaran waktu yang konsisten dalam meningkatkan pembelajaran.",
    example:
      "Guru di berbagai negara menggunakan kuis singkat berkala dan jadwal ulangan yang dijeda untuk membantu siswa mengingat materi matematika dan ilmu pengetahuan dalam jangka panjang.",
  },
  {
    name: "Formative Assessment",
    tag: ["Pendidikan", "Asesmen"],
    description:
      "Formative assessment adalah proses berkelanjutan untuk memahami kemajuan belajar siswa dan menyesuaikan pengajaran berdasarkan umpan balik. Meta-analisis menunjukkan bahwa praktik asesmen formatif dapat meningkatkan hasil belajar dan mendukung regulasi diri siswa.",
    example:
      "Guru di berbagai sistem pendidikan menggunakan umpan balik deskriptif, penilaian sejawat, dan penilaian diri untuk memantau pemahaman siswa selama proses pembelajaran, bukan hanya pada akhir semester.",
  },
  {
    name: "Good Behavior Game (GBG)",
    tag: ["Pendidikan", "Perilaku"],
    description:
      "GBG adalah permainan manajemen kelas berbasis teori pembelajaran sosial yang memberikan penguatan tim untuk perilaku positif dan on-task. Intervensi ini telah diuji di Amerika Serikat dan berbagai negara lain serta terbukti mengurangi masalah perilaku dan meningkatkan iklim kelas.",
    example:
      "Sekolah dasar di Amerika Serikat, Eropa, dan Australia menggunakan GBG sebagai intervensi universal untuk mengurangi gangguan di kelas dan meningkatkan perilaku prososial siswa.",
  },
  {
    name: "Olweus Bullying Prevention Program",
    tag: ["Pendidikan", "Pencegahan"],
    description:
      "OBPP adalah program pencegahan perundungan berbasis seluruh sekolah yang dikembangkan di Norwegia dan telah diimplementasikan di banyak negara. Evaluasi di Norwegia, Amerika Serikat, Lituania, dan Jerman menunjukkan penurunan perundungan, dan meta-analisis menemukan efek terbesar untuk mengurangi perilaku perundungan.",
    example:
      "Sekolah di berbagai negara menerapkan OBPP melalui aturan sekolah yang jelas, pengawasan area rawan, pertemuan kelas rutin, dan pelatihan guru untuk merespons perundungan secara konsisten.",
  },
  {
    name: "Pengajaran Berbasis Self-Determination Theory (SDT)",
    tag: ["Pendidikan", "Motivasi"],
    description:
      "Intervensi berbasis SDT melatih guru untuk mendukung otonomi, kompetensi, dan keterhubungan siswa. Meta-analisis terhadap 36 studi intervensi menunjukkan peningkatan motivasi intrinsik, otonomi, dan kompetensi siswa, dan pendekatan ini telah diterapkan di berbagai konteks budaya.",
    example:
      "Program pelatihan guru di Korea Selatan dan negara lain menggunakan prinsip SDT untuk mengurangi gaya mengajar yang mengontrol dan meningkatkan keterlibatan siswa.",
  },
  {
    name: "Pembelajaran Sosial-Emosional (SEL)",
    tag: ["Pendidikan", "Pencegahan"],
    description:
      "SEL adalah pendekatan pendidikan yang mengajarkan keterampilan kesadaran diri, regulasi emosi, keterampilan sosial, dan pengambilan keputusan yang bertanggung jawab. Kerangka SEL telah diadaptasi di banyak negara dan diintegrasikan ke dalam kurikulum sekolah untuk mendukung kesejahteraan dan perilaku prososial siswa.",
    example:
      "Sekolah di Amerika Serikat, Eropa, Asia, dan Amerika Latin menggunakan kurikulum SEL untuk membantu siswa mengelola emosi, menyelesaikan konflik secara konstruktif, dan meningkatkan iklim sekolah.",
  },
  {
    name: "Job Crafting Intervention",
    tag: ["Industri & Organisasi", "Kesejahteraan Kerja"],
    description:
      "Job crafting adalah intervensi yang mendorong karyawan secara proaktif menyesuaikan tuntutan dan sumber daya pekerjaan agar lebih selaras dengan nilai dan kekuatan pribadi. Meta-analisis menunjukkan job crafting berkorelasi positif dengan keterlibatan kerja dan negatif dengan burnout, meskipun efeknya dapat dimoderasi oleh budaya societal.",
    example:
      "Organisasi di berbagai negara menggunakan workshop job crafting untuk membantu karyawan mengidentifikasi perubahan kecil yang dapat meningkatkan makna kerja dan keseimbangan tuntutan-sumber daya.",
  },
  {
    name: "Pelatihan Kepemimpinan Transformasional",
    tag: ["Industri & Organisasi", "Pengembangan SDM"],
    description:
      "Pelatihan kepemimpinan transformasional mengembangkan kemampuan pemimpin untuk memotivasi melalui visi, stimulasi intelektual, dan perhatian individual. Program semacam ini banyak diterapkan di organisasi multinasional dan lembaga internasional, meskipun kualitas evaluasi program bervariasi.",
    example:
      "Perusahaan global dan organisasi internasional menyelenggarakan program kepemimpinan transformasional untuk manajer di berbagai negara, sering kali dengan penyesuaian konteks budaya lokal.",
  },
  {
    name: "Pencegahan Burnout di Tempat Kerja",
    tag: ["Industri & Organisasi", "Kesehatan Mental"],
    description:
      "Intervensi pencegahan burnout mencakup pelatihan manajemen stres, mindfulness, perubahan desain kerja, dan dukungan organisasi. Pendekatan berbasis organisasi dan individu yang dikombinasikan lebih efektif dibanding intervensi tunggal, dan banyak diterapkan di sektor kesehatan, pendidikan, dan layanan sosial.",
    example:
      "Rumah sakit dan sistem pendidikan di berbagai negara menerapkan program pencegahan burnout yang mencakup pelatihan mindfulness, supervisi suportif, dan penyesuaian beban kerja.",
  },
  {
    name: "Crew Resource Management (CRM)",
    tag: ["Human Factors", "Keselamatan"],
    description:
      "CRM adalah pelatihan tim yang berfokus pada komunikasi, kepemimpinan, kesadaran situasional, dan pengambilan keputusan dalam lingkungan berisiko tinggi. CRM telah menjadi standar global di penerbangan sejak 1990-an dan diadaptasi ke layanan kesehatan, terutama ruang operasi dan unit perawatan intensif.",
    example:
      "Maskapai penerbangan di seluruh dunia mewajibkan pelatihan CRM bagi kru kokpit dan kabin; rumah sakit di berbagai negara mengadaptasi prinsip CRM untuk meningkatkan keselamatan pasien dan kerja tim klinis.",
  },
  {
    name: "Employee Assistance Program (EAP)",
    tag: ["Industri & Organisasi", "Kesehatan Mental"],
    description:
      "EAP adalah program dukungan karyawan yang menyediakan akses konseling singkat, rujukan, dan layanan kesejahteraan untuk masalah pribadi dan pekerjaan yang memengaruhi kinerja. EAP digunakan secara luas di organisasi lintas negara, meskipun tingkat pemanfaatan dan desainnya bervariasi.",
    example:
      "Perusahaan multinasional di Amerika Utara, Eropa, dan Asia menyediakan EAP melalui penyedia layanan eksternal yang menawarkan konseling telepon, daring, dan tatap muka bagi karyawan dan anggota keluarga.",
  },
  {
    name: "Teori Nudge dalam Kebijakan Publik",
    tag: ["Kebijakan Publik", "Ekonomi Perilaku"],
    description:
      "Nudge adalah perubahan kecil pada lingkungan pilihan yang mendorong perilaku yang dianggap menguntungkan tanpa memaksa atau melarang secara signifikan. Pendekatan ini telah diadopsi oleh lebih dari 200 badan publik di seluruh dunia untuk berbagai tujuan, termasuk perilaku pro-lingkungan, kepatuhan pajak, dan kesehatan.",
    example:
      "Unit behavioral insights di Inggris dan berbagai negara lain menggunakan nudge, seperti pengingat pajak yang dipersonalisasi dan penataan pilihan makanan yang lebih sehat, untuk meningkatkan perilaku publik.",
  },
  {
    name: "Reformasi Memori Saksi Mata",
    tag: ["Forensik", "Hukum"],
    description:
      "Penelitian psikologi kognitif menunjukkan bahwa memori saksi mata rentan terhadap kesalahan, terutama dalam situasi stres, identifikasi lintas ras, dan paparan senjata. Berdasarkan temuan ini, berbagai yurisdiksi mengadopsi prosedur lineup double-blind dan instruksi yang tidak menyesatkan untuk meningkatkan akurasi identifikasi.",
    example:
      "Berbagai negara bagian di Amerika Serikat dan sejumlah negara lain mereformasi prosedur identifikasi saksi dengan menggunakan lineup double-blind dan mencatat tingkat keyakinan saksi segera setelah identifikasi.",
  },
  {
    name: "Communities That Care (CTC)",
    tag: ["Komunitas", "Pencegahan"],
    description:
      "CTC adalah model pencegahan berbasis komunitas yang menggunakan koalisi lokal untuk mengidentifikasi faktor risiko dan protektif pada remaja, kemudian memilih intervensi berbasis bukti yang sesuai. Model ini dirancang untuk diskalakan secara luas dan telah diimplementasikan di berbagai negara.",
    example:
      "Komunitas di Amerika Serikat, Eropa, dan Australia menggunakan CTC untuk mencegah perilaku bermasalah remaja, seperti penggunaan zat, kekerasan, dan putus sekolah, melalui koordinasi sekolah, keluarga, dan layanan komunitas.",
  },
  {
    name: "Psychological Skills Training (PST) untuk Atlet",
    tag: ["Olahraga", "Performa"],
    description:
      "PST adalah program sistematis untuk melatih keterampilan psikologis seperti penetapan tujuan, visualisasi, regulasi arousal, dan self-talk guna meningkatkan performa atlet. Teknik-teknik ini digunakan secara luas dalam persiapan Olimpiade dan olahraga elit di berbagai negara.",
    example:
      "Atlet Olimpiade dari berbagai negara menggunakan visualisasi dan penetapan tujuan proses sebagai bagian dari rutinitas persiapan mental sebelum kompetisi.",
  },
  {
    name: "Usability Testing",
    tag: ["Human-Computer Interaction", "Desain"],
    description:
      "Usability testing adalah metode evaluasi produk digital dengan mengamati pengguna saat menyelesaikan tugas untuk mengidentifikasi hambatan dan meningkatkan desain. Metode ini digunakan secara global dalam pengembangan perangkat lunak, situs web, dan perangkat medis, dengan pertimbangan budaya yang semakin diperhatikan.",
    example:
      "Perusahaan teknologi dan tim desain produk di Eropa, Asia, dan Amerika Serikat melakukan usability testing lintas negara untuk memastikan antarmuka dapat digunakan oleh pengguna dengan latar belakang budaya berbeda.",
  },
  {
    name: "Model Transteoretis Perubahan Perilaku",
    tag: ["Kesehatan", "Perilaku"],
    description:
      "Model transteoretis menjelaskan perubahan perilaku kesehatan sebagai proses melalui tahap precontemplation, contemplation, preparation, action, dan maintenance. Model ini digunakan secara luas untuk merancang intervensi berhenti merokok, aktivitas fisik, dan pengelolaan berat badan, meskipun efektivitasnya bergantung pada penyesuaian intervensi dengan tahap individu.",
    example:
      "Program promosi kesehatan di berbagai negara menggunakan model transteoretis untuk menyesuaikan pesan dan dukungan bagi individu yang berada pada tahap berbeda dalam proses berhenti merokok atau meningkatkan aktivitas fisik.",
  },
  {
    name: "Intervensi Pola Asuh (Parenting Intervention)",
    tag: ["Keluarga", "Pencegahan"],
    description:
      "Intervensi pola asuh berbasis bukti, seperti program pelatihan keterampilan pengasuhan, bertujuan meningkatkan interaksi orang tua-anak, mengurangi perilaku bermasalah anak, dan mencegah kekerasan. Berbagai program telah diadaptasi dan diuji di negara berpendapatan rendah dan menengah.",
    example:
      "Program pengasuhan kelompok di berbagai negara, termasuk di Asia, Afrika, dan Amerika Latin, melatih orang tua dalam komunikasi positif, penetapan batas yang konsisten, dan pengelolaan perilaku anak.",
  },
  {
    name: "Stimulasi Perkembangan Anak Usia Dini",
    tag: ["Perkembangan", "Pendidikan"],
    description:
      "Intervensi stimulasi perkembangan anak usia dini mencakup program pengasuhan, pembelajaran prasekolah, dan stimulasi kognitif-linguistik yang dirancang untuk mendukung perkembangan otak dan kesiapan sekolah. Program semacam ini diimplementasikan secara luas di berbagai negara, termasuk melalui layanan komunitas dan kunjungan rumah.",
    example:
      "Program kunjungan rumah dan kelompok bermain di berbagai negara memberikan panduan kepada orang tua tentang stimulasi bahasa, permainan interaktif, dan gizi yang mendukung perkembangan anak usia dini.",
  },
  {
    name: "Cognitive Stimulation Therapy (CST) untuk Demensia",
    tag: ["Klinis", "Gerontologi"],
    description:
      "CST adalah program kelompok berbasis bukti untuk orang dengan demensia ringan hingga sedang yang bertujuan mempertahankan fungsi kognitif dan kualitas hidup. CST direkomendasikan dalam pedoman klinis di berbagai negara dan telah diadaptasi untuk berbagai konteks budaya.",
    example:
      "Layanan lansia di Inggris, Eropa, dan Asia menggunakan CST dalam sesi kelompok rutin yang melibatkan aktivitas stimulasi kognitif, diskusi, dan permainan mental.",
  },
  {
    name: "Pelatihan Keterampilan Sosial",
    tag: ["Klinis", "Pendidikan"],
    description:
      "Pelatihan keterampilan sosial mengajarkan keterampilan komunikasi, penyelesaian konflik, dan interaksi sosial melalui instruksi, modeling, latihan peran, dan umpan balik. Intervensi ini digunakan pada anak dengan kesulitan sosial, remaja, dan orang dewasa dengan gangguan mental, serta diadaptasi lintas budaya.",
    example:
      "Sekolah dan klinik anak di berbagai negara menggunakan kelompok pelatihan keterampilan sosial untuk membantu anak dengan kesulitan interpersonal membangun pertemanan dan mengelola konflik.",
  },
  {
    name: "Mediasi Korban-Pelaku (Restoratif)",
    tag: ["Hukum", "Komunitas"],
    description:
      "Mediasi korban-pelaku adalah pendekatan keadilan restoratif yang mempertemukan korban dan pelaku dalam dialog terfasilitasi untuk membahas dampak kejahatan dan kesepakatan reparasi. Pendekatan ini digunakan di berbagai sistem peradilan, terutama untuk kejahatan ringan dan kejahatan remaja, dengan bukti yang beragam tergantung konteks implementasi.",
    example:
      "Program keadilan restoratif di Selandia Baru, Kanada, dan sejumlah negara Eropa menggunakan mediasi korban-pelaku sebagai alternatif atau pelengkap proses peradilan pidana untuk kasus tertentu.",
  },
];
