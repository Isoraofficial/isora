var data = [
  {
    name: "Cuci Tangan Enam Langkah (WHO)",
    tag: ["Pencegahan", "Kebersihan"],
    description: "Mencuci tangan dengan sabun dan air mengalir selama minimal 20 detik menggunakan 6 langkah WHO: telapak ke telapak, punggung tangan, sela-sela jari, ujung jari, ibu jari berputar, dan ujung kuku. Teknik ini menghilangkan sebagian besar mikroorganisme patogen dan merupakan intervensi paling efektif untuk mencegah infeksi.",
    example: "Petugas kesehatan di rumah sakit wajib mencuci tangan sebelum dan sesudah kontak pasien untuk mencegah infeksi nosokomial seperti MRSA dan infeksi saluran kemih."
  },
  {
    name: "Vaksinasi Rutin Anak",
    tag: ["Pencegahan", "Imunologi"],
    description: "Pemberian vaksin sesuai jadwal IDAI (Ikatan Dokter Anak Indonesia) untuk merangsang imunitas adaptif terhadap penyakit menular. Imunisasi dasar lengkap meliputi BCG, Hepatitis B, Polio, DPT, dan Campak. Vaksinasi mencegah penyakit yang dapat dicegah dengan imunisasi (PD3I) dan membentuk kekebalan kelompok.",
    example: "Bayi mendapat vaksin BCG pada usia 0–1 bulan untuk mencegah tuberkulosis berat, dan vaksin campak pada usia 9 bulan untuk mencegah campak."
  },
  {
    name: "Olahraga Teratur (Aktivitas Fisik)",
    tag: ["Gaya Hidup", "Pencegahan"],
    formula: "$$\\text{Denyut Nadi Target} = (220 - \\text{usia}) \\times \\text{intensitas}$$",
    variables: [
      { symbol: "$\\text{usia}$", meaning: "usia seseorang dalam tahun" },
      { symbol: "$\\text{intensitas}$", meaning: "persentase intensitas latihan (0,5–0,85)" }
    ],
    description: "Aktivitas fisik minimal 150 menit per minggu intensitas sedang atau 75 menit intensitas tinggi, sesuai rekomendasi WHO. Olahraga aerobik meningkatkan kesehatan jantung, mengontrol berat badan, dan menurunkan risiko penyakit kronis.",
    example: "Orang berusia 30 tahun yang berolahraga intensitas sedang (70%) memiliki denyut nadi target $(220 - 30) \\times 0{,}7 = 133$ bpm."
  },
  {
    name: "Indeks Massa Tubuh (IMT) sebagai Skrining Gizi",
    tag: ["Gizi", "Antropometri"],
    formula: "$$\\text{IMT} = \\frac{\\text{berat (kg)}}{\\text{tinggi}^2\\ (\\text{m}^2)}$$",
    variables: [
      { symbol: "$\\text{IMT}$", meaning: "Indeks Massa Tubuh (kg/m²)" },
      { symbol: "$\\text{berat}$", meaning: "berat badan dalam kilogram" },
      { symbol: "$\\text{tinggi}$", meaning: "tinggi badan dalam meter" }
    ],
    description: "Skrining status gizi orang dewasa menggunakan IMT. Kategori Asia-Pasifik: kurus (<18,5), normal (18,5–22,9), overweight (23–24,9), obesitas I (25–29,9), obesitas II (≥30). IMT digunakan untuk stratifikasi risiko penyakit metabolik.",
    example: "Orang dengan berat 70 kg dan tinggi 1,70 m memiliki IMT $= 70 / (1{,}70)^2 \\approx 24{,}2$, termasuk overweight menurut kriteria Asia-Pasifik."
  },
  {
    name: "Tidur Cukup untuk Regenerasi",
    tag: ["Gaya Hidup", "Fisiologi"],
    description: "Kebutuhan tidur orang dewasa 7–9 jam per malam untuk regenerasi sel, konsolidasi memori, dan regulasi hormon. Kurang tidur kronis meningkatkan risiko hipertensi, diabetes tipe 2, obesitas, dan gangguan mood. Kebersihan tidur (sleep hygiene) penting untuk kualitas tidur.",
    example: "Remaja membutuhkan 8–10 jam tidur, sedangkan lansia 7–8 jam. Tidur kurang dari 6 jam per malam secara konsisten meningkatkan risiko penyakit jantung."
  },
  {
    name: "Berhenti Merokok",
    tag: ["Pencegahan", "Gaya Hidup"],
    description: "Berhenti merokok menurunkan risiko kanker paru-paru, penyakit jantung koroner, PPOK, dan stroke. Setelah 1 tahun berhenti, risiko penyakit jantung koroner turun 50%; setelah 10–15 tahun, risiko kanker paru-paru mendekati bukan perokok.",
    example: "Program berhenti merokok dengan konseling dan terapi pengganti nikotin (nikotin patch) meningkatkan tingkat keberhasilan hingga 2–3 kali lipat."
  },
  {
    name: "Penggunaan Masker Medis",
    tag: ["Pencegahan", "Infeksi"],
    description: "Masker medis (surgical mask) dan respirator N95 mengurangi penularan patogen melalui droplet dan aerosol. Masker efektif mencegah infeksi saluran napas seperti influenza, COVID-19, dan TB. Pemakaian yang benar mencakup menutup hidung, mulut, dan dagu.",
    example: "Selama pandemi COVID-19, penggunaan masker N95 oleh tenaga kesehatan mengurangi risiko infeksi hingga lebih dari 80% saat menangani pasien."
  },
  {
    name: "Jaga Jarak Fisik (Physical Distancing)",
    tag: ["Pencegahan", "Epidemiologi"],
    description: "Menjaga jarak minimal 1–2 meter dari orang lain mengurangi penularan patogen melalui droplet. Prinsip ini menjadi dasar protokol kesehatan selama pandemi dan diterapkan di tempat umum, transportasi, dan fasilitas kesehatan.",
    example: "Di ruang tunggu rumah sakit, kursi diatur berjarak 1,5 meter untuk mengurangi risiko penularan droplet pasien yang berpotensi infeksius."
  },
  {
    name: "Pemantauan Tekanan Darah Rutin",
    tag: ["Diagnostik", "Kardiovaskular"],
    formula: "$$\\text{MAP} = \\frac{\\text{sistolik} + 2 \\times \\text{diastolik}}{3}$$",
    variables: [
      { symbol: "$\\text{MAP}$", meaning: "Mean Arterial Pressure (mmHg)" },
      { symbol: "$\\text{sistolik}$", meaning: "tekanan darah sistolik (mmHg)" },
      { symbol: "$\\text{diastolik}$", meaning: "tekanan darah diastolik (mmHg)" }
    ],
    description: "Pengukuran tekanan darah menggunakan sphygmomanometer atau tensimeter digital. Hipertensi didefinisikan sebagai tekanan darah ≥140/90 mmHg (≥130/80 untuk pasien diabetes atau penyakit ginjal kronis). Pemantauan rutin penting untuk deteksi dini dan kontrol hipertensi.",
    example: "Pasien dengan tekanan darah 150/90 mmHg memiliki MAP $= (150 + 180)/3 = 110$ mmHg, menunjukkan perfusi organ yang masih adekuat meski hipertensi."
  },
  {
    name: "Cek Gula Darah Berkala",
    tag: ["Diagnostik", "Endokrinologi"],
    formula: "$$\\text{HbA1c} = \\frac{\\text{glukosa rata-rata (mg/dL)} + 46{,}7}{28{,}7}$$",
    variables: [
      { symbol: "$\\text{HbA1c}$", meaning: "persentase hemoglobin terglikasi (%)" },
      { symbol: "$\\text{glukosa rata-rata}$", meaning: "rata-rata glukosa 2–3 bulan terakhir (mg/dL)" }
    ],
    description: "Pemeriksaan gula darah puasa dan HbA1c untuk skrining dan pemantauan diabetes. Kadar normal: GDP <100 mg/dL, HbA1c <5,7%. Prediabetes: GDP 100–125 mg/dL atau HbA1c 5,7–6,4%. Diabetes: GDP ≥126 mg/dL atau HbA1c ≥6,5%.",
    example: "Pasien dengan HbA1c 7,5% memiliki rata-rata glukosa darah sekitar $(7{,}5 \\times 28{,}7) - 46{,}7 \\approx 168$ mg/dL, menunjukkan kontrol diabetes yang belum optimal."
  },
  {
    name: "Pemeriksaan Darah Lengkap (CBC)",
    tag: ["Diagnostik", "Hematologi"],
    description: "Pemeriksaan darah lengkap mengukur komponen darah: hemoglobin, hematokrit, leukosit, dan trombosit. Berguna untuk skrining anemia, infeksi, gangguan perdarahan, dan penyakit darah. Sampel darah diambil melalui vena (venipuncture).",
    example: "Pasien dengan Hb 8 g/dL dan MCV rendah diduga mengalami anemia defisiensi besi dan memerlukan pemeriksaan feritin dan suplementasi besi."
  },
  {
    name: "Pemeriksaan Profil Lipid",
    tag: ["Diagnostik", "Kardiovaskular"],
    formula: "$$\\text{LDL} \\approx \\text{total kolesterol} - \\text{HDL} - \\frac{\\text{trigliserida}}{5}$$",
    variables: [
      { symbol: "$\\text{LDL}$", meaning: "low-density lipoprotein (mg/dL)" },
      { symbol: "$\\text{HDL}$", meaning: "high-density lipoprotein (mg/dL)" },
      { symbol: "$\\text{trigliserida}$", meaning: "kadar trigliserida (mg/dL)" }
    ],
    description: "Pemeriksaan profil lipid mengukur kolesterol total, LDL, HDL, dan trigliserida untuk menilai risiko penyakit kardiovaskular. Nilai target: LDL <100 mg/dL, HDL >40 mg/dL (pria) atau >50 mg/dL (wanita), trigliserida <150 mg/dL.",
    example: "Pasien dengan kolesterol total 240 mg/dL, HDL 40 mg/dL, trigliserida 200 mg/dL memiliki LDL sekitar $240 - 40 - 40 = 160$ mg/dL (tinggi)."
  },
  {
    name: "Elektrokardiografi (EKG)",
    tag: ["Diagnostik", "Kardiovaskular"],
    description: "Pemeriksaan rekaman aktivitas listrik jantung melalui elektroda di kulit. EKG mendeteksi aritmia, iskemia miokard, infark, dan hipertrofi jantung. Pemeriksaan non-invasif, cepat (10 menit), dan tersedia luas di fasilitas kesehatan.",
    example: "EKG 12-lead menunjukkan elevasi segmen ST pada pasien nyeri dada, mengindikasikan infark miokard akut yang memerlukan tindakan reperfusi segera."
  },
  {
    name: "Rontgen Dada (Chest X-Ray)",
    tag: ["Diagnostik", "Radiologi"],
    description: "Pencitraan menggunakan sinar-X untuk memvisualisasikan paru-paru, jantung, dan struktur toraks. Digunakan untuk diagnosis pneumonia, tuberkulosis, gagal jantung, dan massa paru. Rontgen dada PA (posteroanterior) adalah standar.",
    example: "Rontgen dada pasien dengan batuk berdahak dan demam menunjukkan infiltrat di lobus bawah kanan, konsisten dengan pneumonia komunitas."
  },
  {
    name: "Ultrasonografi (USG) Kehamilan",
    tag: ["Diagnostik", "Obstetri"],
    description: "Pencitraan menggunakan gelombang ultrasonik untuk memantau perkembangan janin, plasenta, dan organ reproduksi. USG aman, tidak menggunakan radiasi, dan dapat dilakukan berulang. Pemeriksaan meliputi USG transabdominal dan transvaginal.",
    example: "USG pada usia kehamilan 20 minggu mengukur diameter biparietal (BPD), panjang femur (FL), dan lingkar perut (AC) untuk menilai pertumbuhan janin."
  },
  {
    name: "MRI (Magnetic Resonance Imaging)",
    tag: ["Diagnostik", "Radiologi"],
    description: "Pencitraan medis menggunakan medan magnet kuat dan gelombang radio untuk memvisualisasikan organ dan jaringan lunak dengan resolusi tinggi. MRI sangat baik untuk otak, sumsum tulang belakang, dan sendi. Tidak menggunakan radiasi pengion.",
    example: "MRI otak pada pasien dengan kejang pertama menunjukkan lesi hipokampus, mengarahkan diagnosis ke epilepsi lobus temporal."
  },
  {
    name: "CT Scan (Computed Tomography)",
    tag: ["Diagnostik", "Radiologi"],
    description: "Pencitraan menggunakan sinar-X berganda dari berbagai sudut yang diolah komputer untuk menghasilkan gambar irisan tubuh. CT scan cepat, cocok untuk trauma, perdarahan, tumor, dan evaluasi paru (CT scan thorax high resolution).",
    example: "CT scan kepala non-kontras pada pasien stroke menunjukkan perdarahan intrakranial, membedakan stroke hemoragik dari iskemik."
  },
  {
    name: "Pap Smear (Skrining Kanker Serviks)",
    tag: ["Diagnostik", "Onkologi"],
    description: "Pemeriksaan sitologi serviks untuk mendeteksi perubahan sel prakanker dan kanker serviks dini. Dilakukan pada wanita usia 21–65 tahun setiap 3 tahun. Pap smear telah menurunkan mortalitas kanker serviks secara signifikan.",
    example: "Pap smear rutin mendeteksi lesi intraepitelial skuamosa (SIL) derajat rendah yang dapat ditindaklanjuti dengan kolposkopi dan biopsi."
  },
  {
    name: "Tes Kehamilan (Deteksi hCG)",
    tag: ["Diagnostik", "Obstetri"],
    description: "Tes kehamilan mendeteksi hormon human chorionic gonadotropin (hCG) dalam urin atau darah. hCG diproduksi plasenta setelah implantasi embrio. Tes urin kualitatif (strip) atau tes darah kuantitatif (β-hCG) untuk memastikan kehamilan.",
    example: "Tes kehamilan urin positif pada wanita dengan terlambat haid 1 minggu, dengan sensitivitas 20–25 mIU/mL hCG."
  },
  {
    name: "Antibiotik untuk Infeksi Bakteri",
    tag: ["Farmasi", "Pengobatan"],
    formula: "$$\\text{Dosis} = \\frac{\\text{BB} \\times \\text{dosis/kgBB}}{\\text{frekuesi pemberian}}$$",
    variables: [
      { symbol: "$\\text{BB}$", meaning: "berat badan pasien (kg)" },
      { symbol: "$\\text{dosis/kgBB}$", meaning: "dosis per kilogram berat badan (mg/kg)" },
      { symbol: "$\\text{frekuesi}$", meaning: "jumlah pemberian per hari (kali)" }
    ],
    description: "Antibiotik diresepkan untuk infeksi bakteri dengan dosis berdasarkan berat badan, fungsi ginjal/hati, dan lokasi infeksi. Prinsip penggunaan bijak: indikasi tepat, dosis tepat, durasi tepat. Antibiotik tidak efektif untuk infeksi virus.",
    example: "Amoksisilin 25 mg/kgBB/hari dibagi 3 dosis untuk anak 20 kg: $\\text{dosis} = (20 \\times 25)/3 \\approx 167$ mg per pemberian."
  },
  {
    name: "Parasetamol (Asetaminofen) untuk Demam dan Nyeri",
    tag: ["Farmasi", "Analgesik"],
    formula: "$$\\text{Dosis anak} = 10{-}15\\ \\text{mg/kgBB per kali},\\ \\text{maks } 4\\ \\text{kali/hari}$$",
    variables: [
      { symbol: "$\\text{Dosis anak}$", meaning: "dosis per pemberian (mg)" },
      { symbol: "$\\text{BB}$", meaning: "berat badan anak (kg)" }
    ],
    description: "Parasetamol adalah analgesik dan antipiretik yang bekerja di sistem saraf pusat dengan menghambat sintesis prostaglandin. Dosis dewasa 500–1.000 mg per kali, maksimal 4 g/hari. Overdosis menyebabkan kerusakan hati.",
    example: "Anak 15 kg diberi parasetamol 10 mg/kgBB = 150 mg per kali, dengan sirup 120 mg/5 mL berarti sekitar 6 mL per pemberian."
  },
  {
    name: "Oralit (Rehidrasi Oral)",
    tag: ["Farmasi", "Gastroenterologi"],
    formula: "$$\\text{Osmolaritas} = 2 \\times (\\text{Na}^+ + \\text{K}^+) + \\frac{\\text{glukosa}}{2} + \\text{anion}$$",
    variables: [
      { symbol: "$\\text{Na}^+$", meaning: "kadar natrium (mEq/L)" },
      { symbol: "$\\text{K}^+$", meaning: "kadar kalium (mEq/L)" },
      { symbol: "$\\text{glukosa}$", meaning: "kadar glukosa (mmol/L)" }
    ],
    description: "Oralit adalah larutan rehidrasi oral (ORS) dengan komposisi natrium, kalium, klorida, sitrat, dan glukosa yang dioptimalkan untuk penyerapan air melalui kotranspor natrium-glukosa di usus. WHO merekomendasikan ORS osmolaritas rendah (245 mOsm/L) untuk diare akut.",
    example: "Anak dengan diare diberikan oralit 75 mL/kgBB dalam 3 jam pertama, kemudian 10 mL/kgBB setiap kali BAB cair untuk menggantikan kehilangan cairan."
  },
  {
    name: "Insulin untuk Diabetes Melitus",
    tag: ["Farmasi", "Endokrinologi"],
    formula: "$$\\text{Dosis insulin basal} = 0{,}4{-}0{,}5\\ \\text{unit/kgBB/hari}$$",
    variables: [
      { symbol: "$\\text{Dosis insulin basal}$", meaning: "total insulin harian (unit)" },
      { symbol: "$\\text{BB}$", meaning: "berat badan pasien (kg)" }
    ],
    description: "Insulin adalah hormon yang menurunkan gula darah dengan memfasilitasi masuknya glukosa ke sel. Digunakan pada diabetes tipe 1 (defisiensi absolut) dan diabetes tipe 2 lanjut. Regimen: insulin basal (long-acting) + insulin prandial (short-acting).",
    example: "Pasien diabetes tipe 1 dengan BB 60 kg dimulai dengan insulin basal 0,5 unit/kgBB = 30 unit/hari, dibagi basal 50% dan prandial 50%."
  },
  {
    name: "Antihipertensi (ACE Inhibitor)",
    tag: ["Farmasi", "Kardiovaskular"],
    description: "ACE inhibitor (misalnya lisinopril, kaptopril) menghambat enzim angiotensin-converting enzyme, mengurangi pembentukan angiotensin II, sehingga menurunkan tekanan darah dan melindungi ginjal. Efek samping: batuk kering, hiperkalemia.",
    example: "Pasien hipertensi dengan diabetes dan proteinuria mendapat lisinopril 10 mg/hari untuk mengontrol tekanan darah sekaligus melindungi ginjal."
  },
  {
    name: "Antasida untuk Dispepsia",
    tag: ["Farmasi", "Gastroenterologi"],
    formula: "$$\\text{Reaksi:}\\ CaCO_3 + 2HCl \\rightarrow CaCl_2 + H_2O + CO_2$$",
    variables: [
      { symbol: "$CaCO_3$", meaning: "kalsium karbonat, bahan aktif antasida" },
      { symbol: "$HCl$", meaning: "asam lambung" }
    ],
    description: "Antasida menetralkan asam lambung melalui reaksi asam-basa, meningkatkan pH lambung dan mengurangi gejala dispepsia (nyeri ulu hati, mual). Contoh: aluminium hidroksida, magnesium hidroksida, kalsium karbonat. Efek samping: konstipasi (aluminium) atau diare (magnesium).",
    example: "Pasien maag mengonsumsi antasida kalsium karbonat 500 mg setelah makan, menetralkan asam lambung dan mengurangi nyeri epigastrium dalam 15 menit."
  },
  {
    name: "Salep Antibiotik untuk Luka",
    tag: ["Farmasi", "Dermatologi"],
    description: "Salep antibiotik topikal (misalnya mupirosin, asam fusidat) mencegah infeksi pada luka ringan dan luka bakar kecil. Dioleskan tipis pada area luka 2–3 kali sehari setelah dibersihkan. Efektif untuk bakteri gram positif.",
    example: "Luka lecet pada anak dibersihkan dengan larutan NaCl 0,9%, lalu diolesi mupirosin 2% dua kali sehari selama 5 hari untuk mencegah infeksi staphylococcus."
  },
  {
    name: "Tetes Mata Antibiotik",
    tag: ["Farmasi", "Oftalmologi"],
    description: "Tetes mata antibiotik (misalnya kloramfenikol, tobramisin) digunakan untuk konjungtivitis bakterial. Diberikan 4–6 kali sehari selama 5–7 hari. Penting menjaga ujung penetes tidak menyentuh mata untuk mencegah kontaminasi.",
    example: "Pasien konjungtivitis bakterial dengan mata merah dan sekret purulen diberi tetes tobramisin setiap 4 jam selama 7 hari, dengan perbaikan dalam 48 jam."
  },
  {
    name: "Inhaler Beta-2 Agonis untuk Asma",
    tag: ["Farmasi", "Pulmonologi"],
    description: "Inhaler beta-2 agonis kerja cepat (SABA, misalnya salbutamol) melebarkan saluran napas dengan merelaksasi otot polos bronkus. Digunakan sebagai pereda serangan asma akut. Teknik inhalasi yang benar penting untuk efektivitas.",
    example: "Pasien asma dengan serangan mengi dan sesak napas menggunakan inhaler salbutamol 2 semprot, dapat diulang setelah 20 menit jika belum membaik."
  },
  {
    name: "Suplementasi Vitamin D",
    tag: ["Gizi", "Farmasi"],
    description: "Vitamin D penting untuk penyerapan kalsium, kesehatan tulang, dan fungsi imun. Suplementasi direkomendasikan pada kelompok risiko: bayi, lansia, ibu hamil, dan orang dengan paparan matahari minimal. Dosis profilaksis 400–1.000 IU/hari.",
    example: "Bayi mendapat suplementasi vitamin D 400 IU/hari sejak lahir hingga usia 1 tahun untuk mencegah rakitis, terutama yang tidak mendapat paparan sinar matahari cukup."
  },
  {
    name: "Infus Intravena (Rumus Tetesan)",
    tag: ["Prosedur Medis", "Farmasi"],
    formula: "$$\\text{Tetes/menit} = \\frac{\\text{volume (mL)} \\times \\text{faktor tetes}}{\\text{waktu (jam)} \\times 60}$$",
    variables: [
      { symbol: "$\\text{Tetes/menit}$", meaning: "kecepatan infus (gtt/min)" },
      { symbol: "$\\text{volume}$", meaning: "volume cairan infus (mL)" },
      { symbol: "$\\text{faktor tetes}$", meaning: "jumlah tetes per mL set infus (10, 15, atau 20)" },
      { symbol: "$\\text{waktu}$", meaning: "durasi infus (jam)" }
    ],
    description: "Pemberian cairan dan obat melalui vena dengan kecepatan yang dikontrol. Perhitungan tetesan memastikan pasien menerima volume dan dosis yang tepat. Set infus makrodrip 20 gtt/mL, mikrodrip 60 gtt/mL.",
    example: "Infus NaCl 0,9% 500 mL dalam 4 jam dengan set makrodrip (20 gtt/mL): $\\text{tetes/menit} = (500 \\times 20)/(4 \\times 60) \\approx 42$ gtt/min."
  },
  {
    name: "Transfusi Darah (Kecocokan Golongan)",
    tag: ["Prosedur Medis", "Hematologi"],
    formula: "$$\\text{Kompatibel} = \\begin{cases} \\text{ya}, & \\text{jika antigen donor} \\subseteq \\text{antibodi resipien} = \\emptyset \\\\ \\text{tidak}, & \\text{sebaliknya} \\end{cases}$$",
    variables: [
      { symbol: "$\\text{antigen donor}$", meaning: "antigen pada eritrosit donor (A, B, Rh)" },
      { symbol: "$\\text{antibodi resipien}$", meaning: "antibodi dalam plasma resipien" }
    ],
    description: "Transfusi darah memerlukan kecocokan golongan ABO dan Rh untuk mencegah reaksi hemolitik. Golongan O negatif adalah donor universal eritrosit; AB positif adalah resipien universal. Crossmatching dilakukan sebelum transfusi.",
    example: "Pasien golongan A positif hanya dapat menerima eritrosit dari donor A positif, A negatif, O positif, atau O negatif, tetapi tidak dari B atau AB."
  },
  {
    name: "Jahitan Luka (Suture) Sederhana",
    tag: ["Prosedur Medis", "Bedah"],
    description: "Teknik menjahit luka dengan benang steril untuk menutup tepi luka dan mempercepat penyembuhan. Jahitan sederhana terputus (interrupted) paling umum. Benang non-absorbable (nilon) diangkat setelah 5–14 hari tergantung lokasi luka.",
    example: "Luka robek di lengan sepanjang 3 cm dibersihkan, dianestesi lokal, dan dijahit dengan 4 jahitan sederhana menggunakan benang nilon 4-0, diangkat pada hari ke-7."
  },
  {
    name: "Kateter Urin (Kateterisasi)",
    tag: ["Prosedur Medis", "Urologi"],
    description: "Pemasangan selang steril ke kandung kemih melalui uretra untuk mengalirkan urin. Indikasi: retensi urin, pemantauan output urin, sebelum operasi. Perawatan aseptik penting untuk mencegah infeksi saluran kemih terkait kateter (CAUTI).",
    example: "Pasien pascaoperasi dengan retensi urin dipasang kateter Foley 16 Fr, dengan pemantauan output urin setiap jam dan evaluasi pelepasan dalam 24 jam."
  },
  {
    name: "Resusitasi Jantung Paru (RJP)",
    tag: ["Prosedur Medis", "Kegawatdaruratan"],
    formula: "$$\\text{Rasio Kompresi:Ventilasi} = 30:2,\\ \\text{kecepatan } 100{-}120\\ \\text{kompresi/menit}$$",
    variables: [
      { symbol: "$\\text{Rasio}$", meaning: "perbandingan kompresi dada dan bantuan napas" },
      { symbol: "$\\text{kecepatan}$", meaning: "jumlah kompresi per menit" }
    ],
    description: "RJP adalah tindakan darurat pada henti jantung, meliputi kompresi dada dan bantuan napas. Kedalaman kompresi 5–6 cm, kecepatan 100–120/menit, dengan rasio 30:2. RJP segera meningkatkan peluang survival 2–3 kali lipat.",
    example: "Penolong awam di tempat umum yang menemukan korban tidak sadar dan tidak bernapas segera melakukan RJP 30:2 hingga bantuan medis datang."
  },
  {
    name: "Nebulizer untuk Serangan Asma",
    tag: ["Prosedur Medis", "Pulmonologi"],
    description: "Nebulizer mengubah obat cair (bronkodilator, kortikosteroid) menjadi aerosol untuk dihirup langsung ke saluran napas. Digunakan pada serangan asma berat atau PPOK eksaserbasi. Dosis dan durasi diatur sesuai kondisi pasien.",
    example: "Pasien asma serangan sedang-berat diberikan nebulisasi salbutamol 2,5 mg + ipratropium 0,5 mg setiap 20 menit selama 3 kali, dengan pemantauan sesak napas."
  },
  {
    name: "Dialisis (Hemodialisis)",
    tag: ["Prosedur Medis", "Nefrologi"],
    formula: "$$\\text{Kt/V} = \\frac{\\text{clearance} \\times \\text{waktu}}{\\text{volume distribusi urea}}$$",
    variables: [
      { symbol: "$\\text{K}$", meaning: "clearance urea dializer (mL/menit)" },
      { symbol: "$\\text{t}$", meaning: "durasi dialisis (menit)" },
      { symbol: "$\\text{V}$", meaning: "volume distribusi urea (mL)" }
    ],
    description: "Hemodialisis menggantikan fungsi ginjal dengan menyaring darah melalui membran dializer. Dilakukan pada gagal ginjal kronis (GFR <15 mL/menit) atau akut. Kt/V ≥1,2 menandakan adekuasi dialisis. Frekuensi 2–3 kali per minggu.",
    example: "Pasien gagal ginjal kronis menjalani hemodialisis 4 jam 3 kali per minggu, dengan target Kt/V ≥1,2 untuk adekuasi."
  },
  {
    name: "Anestesi Lokal untuk Prosedur Kecil",
    tag: ["Prosedur Medis", "Anestesi"],
    description: "Anestesi lokal (misalnya lidokain 2%) memblokir konduksi saraf di area terbatas, menghilangkan nyeri tanpa hilang kesadaran. Digunakan untuk jahitan luka, biopsi, dan tindakan kecil di rawat jalan. Dosis maksimal lidokain 4,5 mg/kg tanpa epinefrin.",
    example: "Jahitan luka di tangan menggunakan lidokain 2% sebanyak 3 mL, memberikan anestesi lokal selama 30–60 menit tanpa perlu anestesi umum."
  },
  {
    name: "Imunisasi Massal (Program Pemerintah)",
    tag: ["Kesehatan Masyarakat", "Pencegahan"],
    description: "Program imunisasi nasional mencakup vaksin wajib untuk anak (BCG, Hepatitis B, Polio, DPT, Campak) dan vaksin tambahan untuk kelompok risiko (influenza, pneumokokus, HPV). Cakupan imunisasi tinggi membentuk herd immunity.",
    example: "Program Bulan Imunisasi Anak Nasional (BIAN) 2022 menargetkan cakupan imunisasi campak dan rubela ≥95% untuk mencegah KLB (Kejadian Luar Biasa)."
  },
  {
    name: "Klorinasi Air Minum",
    tag: ["Kesehatan Masyarakat", "Sanitasi"],
    formula: "$$\\text{Dosis klorin} = \\frac{\\text{volume air (L)} \\times \\text{konsentrasi target (mg/L)}}{\\text{kadar klorin aktif (\\%)} \\times 1000}$$",
    variables: [
      { symbol: "$\\text{volume air}$", meaning: "volume air yang diklorinasi (L)" },
      { symbol: "$\\text{konsentrasi target}$", meaning: "kadar klorin sisa yang diinginkan (mg/L)" },
      { symbol: "$\\text{kadar klorin aktif}$", meaning: "persentase klorin dalam produk (%)" }
    ],
    description: "Klorinasi air minum membunuh bakteri, virus, dan parasit penyebab penyakit. Target klorin sisa di jaringan distribusi 0,2–0,5 mg/L. Program ini telah menyelamatkan jutaan nyawa dari kolera, tifus, dan disentri.",
    example: "Untuk mendisinfeksi 1.000 L air dengan target 0,5 mg/L menggunakan kaporit 60%: $\\text{dosis} = (1000 \\times 0{,}5)/(0{,}6 \\times 1000) \\approx 0{,}83$ gram."
  },
  {
    name: "Pengelolaan Sampah Medis",
    tag: ["Kesehatan Masyarakat", "Lingkungan"],
    description: "Sampah medis (jarum suntik, kasa bekas, limbah infeksius) dikelola dengan pemilahan (warna kantong), penyimpanan tertutup, pengangkutan khusus, dan pemusnahan (insinerator atau autoklaf). Tujuan mencegah penyebaran infeksi ke petugas dan masyarakat.",
    example: "Rumah sakit memisahkan limbah infeksius (kantong kuning) dan limbah benda tajam (safety box kuning) sebelum diolah di insinerator suhu 1.000°C."
  },
  {
    name: "Karantina dan Isolasi (Rumus R₀)",
    tag: ["Kesehatan Masyarakat", "Epidemiologi"],
    formula: "$$R_0 = \\beta \\times c \\times D, \\quad \\text{Herd Immunity Threshold} = 1 - \\frac{1}{R_0}$$",
    variables: [
      { symbol: "$R_0$", meaning: "Basic Reproduction Number" },
      { symbol: "$\\beta$", meaning: "probabilitas penularan per kontak" },
      { symbol: "$c$", meaning: "jumlah kontak per satuan waktu" },
      { symbol: "$D$", meaning: "durasi infeksius" }
    ],
    description: "Karantina memisahkan individu sehat yang terpapar, sedangkan isolasi memisahkan individu terinfeksi. Kebijakan ini menurunkan R₀ (angka reproduksi dasar). Contoh: COVID-19 varian awal memiliki R₀ 2,5–3; varian Delta 5–7.",
    example: "Untuk penyakit dengan R₀ = 3, herd immunity threshold = $1 - 1/3 \\approx 67\\%$, artinya 67% populasi perlu imun (vaksinasi atau infeksi alami) untuk menghentikan transmisi."
  },
  {
    name: "Skrining Kanker Payudara (SADANIS)",
    tag: ["Kesehatan Masyarakat", "Onkologi"],
    description: "Program SADANIS (Skrining Deteksi Dini Kanker Payudara Indonesia) menggunakan pemeriksaan payudara klinis (SADANIS) dan mamografi untuk wanita usia 40+ atau berisiko tinggi. Deteksi dini meningkatkan harapan hidup.",
    example: "Wanita usia 50 tahun disarankan melakukan mamografi setiap 2 tahun, ditambah SADANIS (periksa payudara sendiri) setiap bulan setelah haid."
  },
  {
    name: "Program Keluarga Berencana (KB)",
    tag: ["Kesehatan Masyarakat", "Reproduksi"],
    description: "Program KB menyediakan berbagai metode kontrasepsi untuk mengatur jarak kehamilan dan jumlah anak. Metode: pil, suntik, implan, IUD, kondom, tubektomi, vasektomi. Tujuan: meningkatkan kesehatan ibu dan anak, menurunkan angka kematian ibu.",
    example: "Pasangan usia subur memilih IUD (AKDR) sebagai kontrasepsi jangka panjang (5–10 tahun), dengan efektivitas >99% dan dapat dilepas saat ingin hamil."
  },
  {
    name: "Surveilans Penyakit (Deteksi Dini KLB)",
    tag: ["Kesehatan Masyarakat", "Epidemiologi"],
    formula: "$$\\text{Attack Rate} = \\frac{\\text{jumlah kasus baru}}{\\text{jumlah populasi berisiko}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{Attack Rate}$", meaning: "proporsi populasi yang terkena penyakit (%)" },
      { symbol: "$\\text{jumlah kasus baru}$", meaning: "kasus baru dalam periode tertentu" },
      { symbol: "$\\text{populasi berisiko}$", meaning: "jumlah orang yang berisiko terinfeksi" }
    ],
    description: "Surveilans penyakit memantau kejadian penyakit secara terus-menerus untuk mendeteksi Kejadian Luar Biasa (KLB) dini. Data dikumpulkan dari puskesmas, rumah sakit, dan laboratorium, lalu dianalisis untuk respons cepat.",
    example: "Puskesmas melaporkan 15 kasus diare dalam 2 hari di satu desa (populasi 500 orang): attack rate = $15/500 = 3\\%$, memicu investigasi KLB keracunan makanan."
  },
  {
    name: "Telemedicine (Konsultasi Daring)",
    tag: ["Teknologi Kesehatan", "Pelayanan"],
    description: "Layanan konsultasi kesehatan jarak jauh melalui video call, chat, atau telepon. Memungkinkan akses layanan kesehatan di daerah terpencil, konsultasi lanjutan, dan resep elektronik. Regulasi di Indonesia: Permenkes No. 20 Tahun 2019.",
    example: "Pasien hipertensi di daerah terpencil berkonsultasi dengan dokter spesialis melalui aplikasi Halodoc, mendapat penyesuaian dosis obat tanpa harus ke kota."
  },
  {
    name: "Rekam Medis Elektronik (RME)",
    tag: ["Teknologi Kesehatan", "Manajemen"],
    description: "Sistem pencatatan data pasien secara elektronik yang terintegrasi antar fasilitas kesehatan. Memungkinkan akses riwayat medis, hasil laboratorium, dan resep secara real-time. Standar interoperabilitas: HL7 FHIR. Diatur dalam Permenkes No. 24 Tahun 2022.",
    example: "Pasien yang dirujuk dari puskesmas ke rumah sakit tidak perlu membawa berkas fisik karena riwayat pemeriksaan sudah terintegrasi dalam RME nasional."
  },
  {
    name: "Aplikasi Kebugaran (Fitness Tracker)",
    tag: ["Teknologi Kesehatan", "Gaya Hidup"],
    formula: "$$\\text{Kalori} = \\text{MET} \\times \\text{BB (kg)} \\times \\text{durasi (jam)}$$",
    variables: [
      { symbol: "$\\text{Kalori}$", meaning: "kalori yang dibakar (kkal)" },
      { symbol: "$\\text{MET}$", meaning: "Metabolic Equivalent of Task, ukuran intensitas aktivitas" },
      { symbol: "$\\text{BB}$", meaning: "berat badan (kg)" },
      { symbol: "$\\text{durasi}$", meaning: "durasi aktivitas (jam)" }
    ],
    description: "Aplikasi kebugaran (Strava, Google Fit) menggunakan sensor ponsel (akselerometer, GPS, heart rate) untuk melacak aktivitas fisik dan menghitung kalori terbakar. Data ini membantu pengguna memantau target kesehatan harian.",
    example: "Berlari 30 menit dengan MET 10 dan BB 65 kg membakar sekitar $10 \\times 65 \\times 0{,}5 = 325$ kkal, sesuai dengan yang tercatat di aplikasi."
  },
  {
    name: "Smartwatch Kesehatan (Pemantauan SpO₂)",
    tag: ["Teknologi Kesehatan", "Wearable"],
    description: "Smartwatch modern (Apple Watch, Samsung Galaxy Watch) memantau denyut jantung, SpO₂ (saturasi oksigen), kualitas tidur, dan aktivitas fisik. Sensor PPG (photoplethysmography) mengukur perubahan aliran darah. Data dapat mendeteksi fibrilasi atrium (AFib).",
    example: "Apple Watch mendeteksi AFib melalui pemantauan denyut jantung tidak teratur dan mengirim notifikasi ke pengguna untuk segera periksa ke dokter."
  },
  {
    name: "AI untuk Diagnosis Medis",
    tag: ["Teknologi Kesehatan", "Kecerdasan Buatan"],
    formula: "$$\\text{Akurasi} = \\frac{\\text{TP} + \\text{TN}}{\\text{TP} + \\text{TN} + \\text{FP} + \\text{FN}} \\times 100\\%$$",
    variables: [
      { symbol: "$\\text{TP}$", meaning: "True Positive (benar positif)" },
      { symbol: "$\\text{TN}$", meaning: "True Negative (benar negatif)" },
      { symbol: "$\\text{FP}$", meaning: "False Positive (salah positif)" },
      { symbol: "$\\text{FN}$", meaning: "False Negative (salah negatif)" }
    ],
    description: "Sistem AI (deep learning) menganalisis citra medis (rontgen, CT, MRI, histopatologi) untuk mendeteksi kanker, tuberkulosis, dan COVID-19. Model dilatih dengan ribuan gambar berlabel dan dapat mencapai akurasi setara dokter spesialis.",
    example: "AI untuk deteksi pneumonia pada rontgen dada mencapai akurasi 92% (TP 450, TN 470, FP 30, FN 50 dari 1.000 gambar), membantu dokter prioritas kasus."
  }
];
