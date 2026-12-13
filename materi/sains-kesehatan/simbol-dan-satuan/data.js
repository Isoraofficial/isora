var data = [
  // ==========================================
  // 1. SATUAN DOSIS & MASSA OBAT (15)
  // ==========================================
  { sym: "kg", name: "Kilogram", desc: "Satuan massa dasar SI. Digunakan untuk berat badan pasien dan dosis obat dalam jumlah besar. 1 kg = 1.000 g.", cat: "Satuan Dosis" },
  { sym: "g", name: "Gram", desc: "Satuan massa yang digunakan untuk obat dalam jumlah besar atau bahan baku salep/krim. 1 g = 1.000 mg.", cat: "Satuan Dosis" },
  { sym: "mg", name: "Miligram", desc: "Satuan massa untuk dosis obat padat. 1 mg = 0,001 gram. Kesalahan membaca satuan ini bisa berakibat fatal pada pasien.", cat: "Satuan Dosis" },
  { sym: "mcg", name: "Mikrogram", desc: "Satuan massa yang jauh lebih kecil dari miligram, sering dipakai untuk obat poten seperti hormon. 1 mcg = 0,001 mg.", cat: "Satuan Dosis" },
  { sym: "ng", name: "Nanogram", desc: "Satuan massa sangat kecil, digunakan untuk pengukuran hormon dan vitamin dalam darah. 1 ng = 0,001 mcg.", cat: "Satuan Dosis" },
  { sym: "pg", name: "Pikogram", desc: "Satuan massa yang lebih kecil dari nanogram, digunakan untuk pengukuran kadar hormon sangat rendah. 1 pg = 0,001 ng.", cat: "Satuan Dosis" },
  { sym: "µg", name: "Mikrogram (Alternatif)", desc: "Notasi alternatif untuk mikrogram (sama dengan mcg). Sering ditulis dalam resep, namun dapat disalahartikan sebagai mg jika tulisan tangan tidak jelas.", cat: "Satuan Dosis" },
  { sym: "IU", name: "International Unit", desc: "Satuan biologis yang menunjukkan potensi zat berdasarkan efek biologisnya, bukan massa. Digunakan untuk vitamin (A, D, E), hormon (insulin), dan vaksin.", cat: "Satuan Dosis" },
  { sym: "mEq", name: "Miliekivalen", desc: "Satuan untuk mengukur jumlah ion (natrium, kalium, kalsium) dalam cairan tubuh. Digunakan dalam terapi elektrolit dan analisis gas darah.", cat: "Satuan Dosis" },
  { sym: "mmol", name: "Milimol", desc: "Satuan jumlah zat dalam mmol. Digunakan untuk elektrolit, glukosa, dan obat-obatan yang dihitung per mol.", cat: "Satuan Dosis" },
  { sym: "mol", name: "Mol", desc: "Satuan jumlah zat dalam SI, mewakili 6,022 × 10²³ partikel. Digunakan dalam perhitungan farmasi dan kimia klinis.", cat: "Satuan Dosis" },
  { sym: "µmol", name: "Mikromol", desc: "Satuan jumlah zat yang setara 0,001 mmol. Digunakan untuk pengukuran bilirubin dan zat lain dalam kadar rendah.", cat: "Satuan Dosis" },
  { sym: "mOsm", name: "Miliosmole", desc: "Satuan osmolaritas yang mengukur jumlah partikel osmotik aktif per liter. Digunakan untuk menentukan tonisitas cairan infus.", cat: "Satuan Dosis" },
  { sym: "gtt", name: "Tetes (Gutta)", desc: "Satuan untuk obat tetes (mata, telinga, hidung). 1 gtt = 1 tetes. Digunakan dalam resep obat topikal.", cat: "Satuan Dosis" },
  { sym: "ss", name: "Semis (Setengah)", desc: "Singkatan Latin untuk 'setengah', sering ditulis dalam resep lama. Contoh: ss = ½ dosis atau ½ sendok.", cat: "Satuan Dosis" },
  
  // ==========================================
  // 2. SATUAN VOLUME (10)
  // ==========================================
  { sym: "L", name: "Liter", desc: "Satuan volume dasar SI. Digunakan untuk cairan infus dan minuman dalam jumlah besar. 1 L = 1.000 mL.", cat: "Satuan Volume" },
  { sym: "mL", name: "Mililiter", desc: "Satuan volume yang paling umum dalam farmasi dan kedokteran. 1 mL = 0,001 L = 1 cc (sentimeter kubik).", cat: "Satuan Volume" },
  { sym: "cc", name: "Cubic Centimeter (Sentimeter Kubik)", desc: "Satuan volume setara dengan 1 mL. Umumnya digunakan untuk suntikan dan cairan infus di rumah sakit.", cat: "Satuan Volume" },
  { sym: "dL", name: "Desiliter", desc: "Satuan volume yang setara 100 mL. Digunakan dalam hasil laboratorium (misalnya gula darah mg/dL).", cat: "Satuan Volume" },
  { sym: "µL", name: "Mikroliter", desc: "Satuan volume sangat kecil, setara 0,001 mL. Digunakan dalam pemeriksaan darah lengkap (µL darah).", cat: "Satuan Volume" },
  { sym: "nL", name: "Nanoliter", desc: "Satuan volume yang lebih kecil dari mikroliter. Digunakan dalam teknologi laboratorium canggih (lab-on-chip).", cat: "Satuan Volume" },
  { sym: "fl", name: "Femtoliter", desc: "Satuan volume untuk ukuran sel, khususnya volume eritrosit (MCV) dalam pemeriksaan darah lengkap. 1 fl = 10⁻¹⁵ L.", cat: "Satuan Volume" },
  { sym: "tbsp", name: "Tablespoon (Sendok Makan)", desc: "Ukuran volume rumah tangga setara 15 mL. Sering digunakan dalam instruksi obat cair untuk anak.", cat: "Satuan Volume" },
  { sym: "tsp", name: "Teaspoon (Sendok Teh)", desc: "Ukuran volume rumah tangga setara 5 mL. Digunakan dalam pemberian obat cair di rumah.", cat: "Satuan Volume" },
  { sym: "drp", name: "Drop (Tetes)", desc: "Satuan volume tidak baku untuk obat tetes. 1 mL larutan biasanya setara 20 tetes, namun bergantung pada viskositas dan penetes.", cat: "Satuan Volume" },
  
  // ==========================================
  // 3. SATUAN KONSENTRASI (12)
  // ==========================================
  { sym: "mg/dL", name: "Miligram per Desiliter", desc: "Satuan konsentrasi untuk glukosa darah, kolesterol, ureum, dan kreatinin. Contoh: gula darah normal 70–100 mg/dL.", cat: "Satuan Konsentrasi" },
  { sym: "g/dL", name: "Gram per Desiliter", desc: "Satuan konsentrasi untuk hemoglobin dan protein total. Contoh: Hb normal pria 13,5–17,5 g/dL.", cat: "Satuan Konsentrasi" },
  { sym: "mg/L", name: "Miligram per Liter", desc: "Satuan konsentrasi untuk obat dan zat dalam cairan tubuh atau air minum.", cat: "Satuan Konsentrasi" },
  { sym: "µg/mL", name: "Mikrogram per Mililiter", desc: "Satuan konsentrasi untuk hormon dan vitamin dalam darah. Contoh: vitamin D normal 30–100 ng/mL.", cat: "Satuan Konsentrasi" },
  { sym: "mmol/L", name: "Milimol per Liter", desc: "Satuan konsentrasi SI untuk glukosa, natrium, kalium, dan klorida. Standar internasional menggantikan mg/dL.", cat: "Satuan Konsentrasi" },
  { sym: "mEq/L", name: "Miliekivalen per Liter", desc: "Satuan konsentrasi untuk elektrolit (natrium, kalium, bikarbonat). Contoh: Na⁺ normal 135–145 mEq/L.", cat: "Satuan Konsentrasi" },
  { sym: "mOsm/L", name: "Miliosmole per Liter", desc: "Satuan osmolaritas yang menunjukkan jumlah partikel osmotik aktif per liter. Digunakan untuk menentukan tonisitas cairan infus.", cat: "Satuan Konsentrasi" },
  { sym: "ng/mL", name: "Nanogram per Mililiter", desc: "Satuan konsentrasi untuk hormon dalam kadar sangat rendah. Contoh: TSH normal 0,4–4,0 mIU/L; vitamin B12 200–900 pg/mL.", cat: "Satuan Konsentrasi" },
  { sym: "pg/mL", name: "Pikogram per Mililiter", desc: "Satuan konsentrasi sangat kecil untuk hormon seperti vitamin B12, feritin, dan hormon tiroid.", cat: "Satuan Konsentrasi" },
  { sym: "mIU/mL", name: "Mili-International Unit per Mililiter", desc: "Satuan konsentrasi untuk hormon dan enzim. Contoh: hCG kehamilan >25 mIU/mL; insulin puasa 2–25 mIU/L.", cat: "Satuan Konsentrasi" },
  { sym: "U/L", name: "Unit per Liter", desc: "Satuan aktivitas enzim dalam serum. Contoh: ALT normal 7–56 U/L; AST normal 10–40 U/L.", cat: "Satuan Konsentrasi" },
  { sym: "%", name: "Persen", desc: "Satuan konsentrasi untuk larutan. Dalam medis, '%' dapat berarti %b/b (massa/massa), %v/v (volume/volume), atau %b/v (massa/volume). Harus jelas untuk mencegah kesalahan dosis.", cat: "Satuan Konsentrasi" },
  
  // ==========================================
  // 4. SATUAN TEKANAN DARAH & KARDIOVASKULAR (8)
  // ==========================================
  { sym: "mmHg", name: "Milimeter Merkuri", desc: "Satuan standar tekanan darah dan tekanan parsial gas dalam darah. Contoh: tekanan darah normal 120/80 mmHg.", cat: "Satuan Kardiovaskular" },
  { sym: "cmH₂O", name: "Sentimeter Air", desc: "Satuan tekanan yang digunakan dalam pengaturan ventilator (tekanan jalan napas) dan pengukuran tekanan vena sentral.", cat: "Satuan Kardiovaskular" },
  { sym: "bpm", name: "Beats per Minute", desc: "Satuan denyut jantung per menit. Normal dewasa saat istirahat 60–100 bpm; takikardia >100 bpm; bradikardia <60 bpm.", cat: "Satuan Kardiovaskular" },
  { sym: "rpm", name: "Respirations per Minute", desc: "Satuan laju pernapasan per menit. Normal dewasa 12–20 rpm; takipnea >20 rpm; bradipnea <12 rpm.", cat: "Satuan Kardiovaskular" },
  { sym: "L/min", name: "Liter per Menit", desc: "Satuan aliran, digunakan untuk cardiac output (curah jantung) normal 4–8 L/min dan aliran oksigen.", cat: "Satuan Kardiovaskular" },
  { sym: "CO", name: "Cardiac Output", desc: "Curah jantung, volume darah yang dipompa jantung per menit. CO = HR × SV. Normal 4–8 L/min.", cat: "Satuan Kardiovaskular" },
  { sym: "SV", name: "Stroke Volume", desc: "Volume sekuncup, volume darah yang dipompa per denyut jantung. Normal 60–100 mL.", cat: "Satuan Kardiovaskular" },
  { sym: "EF", name: "Ejection Fraction", desc: "Fraksi ejeksi, persentase volume darah yang dipompa keluar dari ventrikel kiri. Normal ≥55%.", cat: "Satuan Kardiovaskular" },
  
  // ==========================================
  // 5. SATUAN PERNAPASAN & OKSIGENASI (8)
  // ==========================================
  { sym: "SpO₂", name: "Saturasi Oksigen Perifer", desc: "Persentase hemoglobin yang terikat oksigen, diukur dengan pulse oximeter. Normal 95–100%; hipoksemia <90%.", cat: "Satuan Pernapasan" },
  { sym: "SaO₂", name: "Saturasi Oksigen Arteri", desc: "Persentase hemoglobin teroksigenasi dalam darah arteri, diukur dari analisis gas darah. Normal 95–100%.", cat: "Satuan Pernapasan" },
  { sym: "PaO₂", name: "Tekanan Parsial Oksigen Arteri", desc: "Tekanan parsial oksigen dalam darah arteri (mmHg). Normal 75–100 mmHg.", cat: "Satuan Pernapasan" },
  { sym: "PaCO₂", name: "Tekanan Parsial Karbon Dioksida Arteri", desc: "Tekanan parsial CO₂ dalam darah arteri (mmHg). Normal 35–45 mmHg. Meningkat pada hipoventilasi.", cat: "Satuan Pernapasan" },
  { sym: "FiO₂", name: "Fraction of Inspired Oxygen", desc: "Fraksi oksigen dalam udara yang dihirup. Udara ruangan FiO₂ = 0,21 (21%). Terapi oksigen dapat meningkatkan hingga 1,0 (100%).", cat: "Satuan Pernapasan" },
  { sym: "PEEP", name: "Positive End-Expiratory Pressure", desc: "Tekanan positif di akhir ekspirasi pada ventilator (cmH₂O). Mencegah kolaps alveolus. Normal 5–10 cmH₂O.", cat: "Satuan Pernapasan" },
  { sym: "FEV₁", name: "Forced Expiratory Volume in 1 second", desc: "Volume udara yang dihembuskan paksa dalam 1 detik. Digunakan dalam spirometri untuk diagnosis PPOK dan asma.", cat: "Satuan Pernapasan" },
  { sym: "FVC", name: "Forced Vital Capacity", desc: "Kapasitas vital paksa, volume udara maksimal yang dapat dihembuskan setelah inspirasi maksimal. Rasio FEV₁/FVC <0,7 menunjukkan obstruksi.", cat: "Satuan Pernapasan" },
  
  // ==========================================
  // 6. SATUAN SUHU (4)
  // ==========================================
  { sym: "°C", name: "Derajat Celsius", desc: "Satuan suhu yang paling umum digunakan dalam kedokteran. Suhu normal tubuh 36,5–37,5°C. Demam ≥38°C.", cat: "Satuan Suhu" },
  { sym: "°F", name: "Derajat Fahrenheit", desc: "Satuan suhu yang digunakan di beberapa negara. Suhu normal tubuh 97,7–99,5°F. Konversi: °F = (°C × 9/5) + 32.", cat: "Satuan Suhu" },
  { sym: "K", name: "Kelvin", desc: "Satuan suhu absolut SI. Digunakan dalam penelitian dan pengukuran ilmiah. 0 K = -273,15°C.", cat: "Satuan Suhu" },
  { sym: "T", name: "Suhu Tubuh", desc: "Simbol umum untuk suhu tubuh. Lokasi pengukuran: oral, aksila, rektal, timpani, dan temporal (masing-masing memiliki rentang normal berbeda).", cat: "Satuan Suhu" },
  
  // ==========================================
  // 7. SATUAN WAKTU MEDIS (8)
  // ==========================================
  { sym: "s", name: "Detik (Second)", desc: "Satuan waktu dasar SI. Digunakan untuk interval EKG, waktu kontak, dan durasi prosedur singkat.", cat: "Satuan Waktu" },
  { sym: "min", name: "Menit", desc: "Satuan waktu untuk durasi terapi, nebulisasi, dan pemeriksaan. Contoh: nebulisasi 10–15 menit.", cat: "Satuan Waktu" },
  { sym: "h", name: "Jam (Hour)", desc: "Satuan waktu untuk interval pemberian obat dan durasi infus. Contoh: pemberian antibiotik tiap 8 jam (q8h).", cat: "Satuan Waktu" },
  { sym: "q", name: "Quaque (Setiap)", desc: "Singkatan Latin yang berarti 'setiap'. Contoh: q8h = setiap 8 jam; qd = sekali sehari; qid = empat kali sehari.", cat: "Satuan Waktu" },
  { sym: "PRN", name: "Pro Re Nata (Sesuai Kebutuhan)", desc: "Instruksi pemberian obat hanya bila diperlukan. Contoh: analgesik PRN untuk nyeri.", cat: "Satuan Waktu" },
  { sym: "qid", name: "Quater in Die", desc: "Singkatan Latin yang berarti 4 kali sehari. Contoh: amoksisilin 500 mg qid.", cat: "Satuan Waktu" },
  { sym: "tid", name: "Ter in Die", desc: "Singkatan Latin yang berarti 3 kali sehari. Contoh: parasetamol 500 mg tid.", cat: "Satuan Waktu" },
  { sym: "bid", name: "Bis in Die", desc: "Singkatan Latin yang berarti 2 kali sehari. Contoh: metformin 500 mg bid.", cat: "Satuan Waktu" },
  
  // ==========================================
  // 8. SATUAN RADIOLOGI (5)
  // ==========================================
  { sym: "Gy", name: "Gray", desc: "Satuan dosis radiasi terserap. 1 Gy = 1 joule per kilogram jaringan. Digunakan untuk dosis radioterapi.", cat: "Satuan Radiologi" },
  { sym: "Sv", name: "Sievert", desc: "Satuan dosis radiasi ekuivalen yang memperhitungkan efek biologis. Digunakan untuk paparan radiasi pada pekerja dan pasien.", cat: "Satuan Radiologi" },
  { sym: "mSv", name: "Milisievert", desc: "Satuan dosis radiasi yang setara 0,001 Sv. Rontgen dada ≈ 0,1 mSv; CT scan ≈ 10 mSv.", cat: "Satuan Radiologi" },
  { sym: "Bq", name: "Becquerel", desc: "Satuan aktivitas radioaktif, menyatakan jumlah peluruhan per detik. 1 Bq = 1 peluruhan/detik.", cat: "Satuan Radiologi" },
  { sym: "mCi", name: "Milicurie", desc: "Satuan aktivitas radioaktif yang lebih besar dari Bq. 1 mCi = 37 MBq. Digunakan dalam kedokteran nuklir.", cat: "Satuan Radiologi" },
  
  // ==========================================
  // 9. SATUAN GIZI & ENERGI (6)
  // ==========================================
  { sym: "kkal", name: "Kilokalori", desc: "Satuan energi yang umum digunakan untuk nilai gizi makanan dan kebutuhan energi harian. 1 kkal = 4,184 kJ.", cat: "Satuan Gizi" },
  { sym: "kcal", name: "Kilocalorie (Alternatif)", desc: "Notasi alternatif untuk kilokalori. Sering ditulis 'kal' pada label makanan, tetapi yang dimaksud adalah kkal.", cat: "Satuan Gizi" },
  { sym: "kJ", name: "Kilojoule", desc: "Satuan energi SI yang digunakan pada label gizi di beberapa negara. 1 kJ = 0,239 kkal.", cat: "Satuan Gizi" },
  { sym: "g/100g", name: "Gram per 100 Gram", desc: "Satuan untuk menyatakan kandungan gizi (karbohidrat, protein, lemak) per 100 gram makanan.", cat: "Satuan Gizi" },
  { sym: "BMI", name: "Body Mass Index (IMT)", desc: "Indeks Massa Tubuh = berat (kg) / tinggi² (m²). Kategori: normal 18,5–24,9; overweight 25–29,9; obesitas ≥30.", cat: "Satuan Gizi" },
  { sym: "BMR", name: "Basal Metabolic Rate", desc: "Laju metabolisme basal, energi yang dibutuhkan tubuh saat istirahat total. Diukur dalam kkal/hari.", cat: "Satuan Gizi" },
  
  // ==========================================
  // 10. SATUAN HEMATOLOGI (6)
  // ==========================================
  { sym: "/µL", name: "per Mikroliter", desc: "Satuan hitung sel darah. Contoh: leukosit normal 4.000–11.000/µL; trombosit 150.000–450.000/µL.", cat: "Satuan Hematologi" },
  { sym: "×10³/µL", name: "Ribu per Mikroliter", desc: "Satuan hitung sel darah yang menyatakan ribuan sel per µL. Contoh: leukosit 7,5 × 10³/µL.", cat: "Satuan Hematologi" },
  { sym: "×10⁶/µL", name: "Juta per Mikroliter", desc: "Satuan untuk eritrosit. Contoh: eritrosit normal pria 4,5–6,0 × 10⁶/µL.", cat: "Satuan Hematologi" },
  { sym: "%", name: "Persen (Hematokrit)", desc: "Satuan untuk hematokrit (Hct) — persentase volume sel darah merah dalam darah. Normal pria 40–52%; wanita 36–48%.", cat: "Satuan Hematologi" },
  { sym: "fl", name: "Femtoliter (MCV)", desc: "Satuan Mean Corpuscular Volume, ukuran rata-rata eritrosit. Normal 80–100 fl. <80 = mikrositik; >100 = makrositik.", cat: "Satuan Hematologi" },
  { sym: "pg", name: "Pikogram (MCH)", desc: "Satuan Mean Corpuscular Hemoglobin, berat hemoglobin rata-rata per eritrosit. Normal 27–34 pg.", cat: "Satuan Hematologi" },
  
  // ==========================================
  // 11. SIMBOL RESEP & INSTRUKSI MEDIS (15)
  // ==========================================
  { sym: "℞", name: "Resep (Recipe)", desc: "Simbol yang menandakan awal dari resep dokter. Berasal dari kata Latin 'recipe' yang berarti 'ambil'.", cat: "Simbol Resep" },
  { sym: "S.", name: "Signa", desc: "Singkatan Latin untuk 'tandai', diikuti instruksi pemakaian obat untuk pasien. Contoh: S.3.d.d.1 = tandai 3 kali sehari 1 tablet.", cat: "Simbol Resep" },
  { sym: "a.c.", name: "Ante Cibum (Sebelum Makan)", desc: "Instruksi untuk meminum obat sebelum makan. Contoh: metformin diminum a.c. untuk mengontrol gula darah.", cat: "Simbol Resep" },
  { sym: "p.c.", name: "Post Cibum (Setelah Makan)", desc: "Instruksi untuk meminum obat setelah makan. Contoh: obat yang mengiritasi lambung diminum p.c.", cat: "Simbol Resep" },
  { sym: "h.s.", name: "Hora Somni (Saat Tidur)", desc: "Instruksi untuk meminum obat sebelum tidur. Contoh: obat antihistamin diminum h.s. untuk mengatasi insomnia.", cat: "Simbol Resep" },
  { sym: "a.d.", name: "Auris Dexter (Telinga Kanan)", desc: "Instruksi untuk pemberian obat tetes telinga kanan.", cat: "Simbol Resep" },
  { sym: "a.s.", name: "Auris Sinistra (Telinga Kiri)", desc: "Instruksi untuk pemberian obat tetes telinga kiri.", cat: "Simbol Resep" },
  { sym: "o.d.", name: "Oculus Dexter (Mata Kanan)", desc: "Instruksi untuk pemberian obat tetes mata kanan.", cat: "Simbol Resep" },
  { sym: "o.s.", name: "Oculus Sinister (Mata Kiri)", desc: "Instruksi untuk pemberian obat tetes mata kiri.", cat: "Simbol Resep" },
  { sym: "o.u.", name: "Oculus Uterque (Kedua Mata)", desc: "Instruksi untuk pemberian obat tetes pada kedua mata.", cat: "Simbol Resep" },
  { sym: "p.o.", name: "Per Os (Melalui Mulut)", desc: "Rute pemberian obat melalui mulut (oral). Merupakan rute pemberian obat yang paling umum.", cat: "Simbol Resep" },
  { sym: "i.v.", name: "Intravena", desc: "Rute pemberian obat langsung ke pembuluh darah vena. Digunakan untuk obat yang tidak dapat diabsorpsi oral atau untuk efek cepat.", cat: "Simbol Resep" },
  { sym: "i.m.", name: "Intramuskular", desc: "Rute pemberian obat ke dalam otot. Digunakan untuk vaksin, antibiotik tertentu, dan hormon.", cat: "Simbol Resep" },
  { sym: "s.c.", name: "Subkutan", desc: "Rute pemberian obat di bawah kulit. Digunakan untuk insulin, heparin, dan vaksin tertentu.", cat: "Simbol Resep" },
  { sym: "p.r.", name: "Per Rectum (Melalui Rektum)", desc: "Rute pemberian obat melalui rektum (supositoria atau enema).", cat: "Simbol Resep" },
  
  // ==========================================
  // 12. SIMBOL PEMERIKSAAN FISIK (10)
  // ==========================================
  { sym: "KU", name: "Keadaan Umum", desc: "Penilaian kondisi umum pasien: baik, sedang, atau lemah. Merupakan bagian penting dari pemeriksaan fisik awal.", cat: "Pemeriksaan Fisik" },
  { sym: "GCS", name: "Glasgow Coma Scale", desc: "Skala koma Glasgow (3–15) untuk menilai tingkat kesadaran berdasarkan respons mata (E), verbal (V), dan motorik (M).", cat: "Pemeriksaan Fisik" },
  { sym: "TD", name: "Tekanan Darah", desc: "Tekanan darah, diukur dalam mmHg. Ditulis sebagai sistolik/diastolik (misalnya 120/80 mmHg).", cat: "Pemeriksaan Fisik" },
  { sym: "N", name: "Nadi", desc: "Denyut nadi, diukur dalam bpm. Dinilai frekuensi, irama, kekuatan, dan tegangan. Normal 60–100 bpm, reguler.", cat: "Pemeriksaan Fisik" },
  { sym: "S", name: "Suhu", desc: "Suhu tubuh, diukur dalam °C. Normal 36,5–37,5°C. Demam ≥38°C.", cat: "Pemeriksaan Fisik" },
  { sym: "RR", name: "Respiratory Rate (Laju Napas)", desc: "Frekuensi pernapasan per menit. Normal dewasa 12–20 rpm.", cat: "Pemeriksaan Fisik" },
  { sym: "RR", name: "Rales / Ronki", desc: "Suara napas abnormal berupa gelembung atau krekels yang terdengar saat auskultasi, menandakan cairan di saluran napas.", cat: "Pemeriksaan Fisik" },
  { sym: "BP", name: "Blood Pressure", desc: "Notasi bahasa Inggris untuk tekanan darah. Setara dengan TD dalam bahasa Indonesia.", cat: "Pemeriksaan Fisik" },
  { sym: "HR", name: "Heart Rate", desc: "Frekuensi denyut jantung (bpm). Setara dengan N dalam bahasa Indonesia.", cat: "Pemeriksaan Fisik" },
  { sym: "JVP", name: "Jugular Venous Pressure", desc: "Tekanan vena jugularis, indikator fungsi jantung kanan. Normal <3 cmH₂O di atas sternum.", cat: "Pemeriksaan Fisik" },
  
  // ==========================================
  // 13. SIMBOL DIAGNOSIS & LABORATORIUM (12)
  // ==========================================
  { sym: "Hb", name: "Hemoglobin", desc: "Kadar hemoglobin dalam darah (g/dL). Normal pria 13,5–17,5 g/dL; wanita 12,0–15,5 g/dL.", cat: "Diagnosis Lab" },
  { sym: "Hct", name: "Hematokrit", desc: "Persentase volume eritrosit dalam darah total (%). Normal pria 40–52%; wanita 36–48%.", cat: "Diagnosis Lab" },
  { sym: "WBC", name: "White Blood Cell (Leukosit)", desc: "Jumlah sel darah putih per µL. Normal 4.000–11.000/µL. Meningkat pada infeksi (leukositosis).", cat: "Diagnosis Lab" },
  { sym: "RBC", name: "Red Blood Cell (Eritrosit)", desc: "Jumlah sel darah merah per µL. Normal pria 4,5–6,0 × 10⁶/µL; wanita 4,0–5,5 × 10⁶/µL.", cat: "Diagnosis Lab" },
  { sym: "PLT", name: "Platelet (Trombosit)", desc: "Jumlah trombosit per µL. Normal 150.000–450.000/µL. Trombositopenia <100.000/µL.", cat: "Diagnosis Lab" },
  { sym: "ESR", name: "Erythrocyte Sedimentation Rate (LED)", desc: "Laju endap darah (mm/jam), penanda inflamasi non-spesifik. Normal pria <15 mm/jam; wanita <20 mm/jam.", cat: "Diagnosis Lab" },
  { sym: "CRP", name: "C-Reactive Protein", desc: "Protein fase akut penanda inflamasi (mg/L). Normal <5 mg/L; peningkatan menandakan infeksi atau inflamasi aktif.", cat: "Diagnosis Lab" },
  { sym: "BUN", name: "Blood Urea Nitrogen", desc: "Kadar nitrogen urea dalam darah (mg/dL). Normal 7–20 mg/dL. Peningkatan pada gangguan ginjal.", cat: "Diagnosis Lab" },
  { sym: "ALT", name: "Alanin Aminotransferase (SGPT)", desc: "Enzim hati (U/L). Normal 7–56 U/L. Peningkatan menandakan kerusakan hati.", cat: "Diagnosis Lab" },
  { sym: "AST", name: "Aspartat Aminotransferase (SGOT)", desc: "Enzim hati dan otot (U/L). Normal 10–40 U/L. Peningkatan menandakan kerusakan hati atau otot.", cat: "Diagnosis Lab" },
  { sym: "eGFR", name: "Estimated Glomerular Filtration Rate", desc: "Estimasi laju filtrasi glomerulus (mL/menit/1,73 m²). Normal >90; CKD stage 5 <15 (gagal ginjal).", cat: "Diagnosis Lab" },
  { sym: "HbA1c", name: "Hemoglobin A1c", desc: "Persentase hemoglobin terglikasi, mencerminkan kontrol gula darah 2–3 bulan. Normal <5,7%; diabetes ≥6,5%.", cat: "Diagnosis Lab" },
  
  // ==========================================
  // 14. SIMBOL KESEHATAN MASYARAKAT & EPIDEMIOLOGI (8)
  // ==========================================
  { sym: "R₀", name: "Basic Reproduction Number", desc: "Jumlah rata-rata kasus sekunder yang timbul dari satu kasus primer dalam populasi rentan. R₀ >1 = wabah menyebar.", cat: "Epidemiologi" },
  { sym: "Rt", name: "Effective Reproduction Number", desc: "Angka reproduksi efektif pada waktu tertentu, memperhitungkan imunitas populasi. Rt <1 = wabah mereda.", cat: "Epidemiologi" },
  { sym: "CFR", name: "Case Fatality Rate", desc: "Proporsi kematian di antara kasus terkonfirmasi. CFR = (jumlah kematian / jumlah kasus) × 100%.", cat: "Epidemiologi" },
  { sym: "IFR", name: "Infection Fatality Rate", desc: "Proporsi kematian di antara seluruh infeksi (termasuk yang tidak terdiagnosis). Selalu lebih rendah dari CFR.", cat: "Epidemiologi" },
  { sym: "IR", name: "Incidence Rate", desc: "Angka insidensi — jumlah kasus baru per populasi berisiko per satuan waktu.", cat: "Epidemiologi" },
  { sym: "PR", name: "Prevalence Rate", desc: "Angka prevalensi — proporsi populasi yang memiliki penyakit pada satu titik waktu (point prevalence) atau periode (period prevalence).", cat: "Epidemiologi" },
  { sym: "IMR", name: "Infant Mortality Rate", desc: "Angka kematian bayi (per 1.000 kelahiran hidup). Indikator utama kesehatan masyarakat.", cat: "Epidemiologi" },
  { sym: "MMR", name: "Maternal Mortality Rate", desc: "Angka kematian ibu (per 100.000 kelahiran hidup). Indikator kualitas layanan kesehatan maternal.", cat: "Epidemiologi" },
  
  // ==========================================
  // 15. SIMBOL KESEHATAN GIZI & ANTROPOMETRI (6)
  // ==========================================
  { sym: "BB", name: "Berat Badan", desc: "Berat badan pasien dalam kilogram. Digunakan untuk perhitungan dosis obat dan penilaian gizi.", cat: "Antropometri" },
  { sym: "TB", name: "Tinggi Badan", desc: "Tinggi badan pasien dalam sentimeter atau meter. Digunakan untuk perhitungan IMT dan status gizi.", cat: "Antropometri" },
  { sym: "LILA", name: "Lingkar Lengan Atas", desc: "Lingkar lengan atas (cm), indikator status gizi. Normal wanita dewasa ≥23,5 cm; <23,5 cm = KEK (Kekurangan Energi Kronis).", cat: "Antropometri" },
  { sym: "LP", name: "Lingkar Perut", desc: "Lingkar perut (cm), indikator obesitas sentral. Risiko tinggi: pria >90 cm; wanita >80 cm (kriteria Asia).", cat: "Antropometri" },
  { sym: "Z-score", name: "Skor Z (Status Gizi Anak)", desc: "Skor standar deviasi untuk menilai pertumbuhan anak berdasarkan standar WHO. Stunting: TB/U < -2 SD.", cat: "Antropometri" },
  { sym: "MUAC", name: "Mid-Upper Arm Circumference", desc: "Setara dengan LILA dalam bahasa Inggris. Digunakan untuk skrining malnutrisi pada anak dan ibu hamil.", cat: "Antropometri" },
  
  // ==========================================
  // 16. SIMBOL KESEHATAN IBU & ANAK (8)
  // ==========================================
  { sym: "HPHT", name: "Hari Pertama Haid Terakhir", desc: "Tanggal hari pertama menstruasi terakhir, digunakan untuk menghitung usia kehamilan dan perkiraan persalinan (rumus Naegele).", cat: "Kesehatan Ibu-Anak" },
  { sym: "TP", name: "Taksiran Persalinan", desc: "Perkiraan tanggal persalinan, dihitung dari HPHT + 7 hari − 3 bulan + 1 tahun (rumus Naegele).", cat: "Kesehatan Ibu-Anak" },
  { sym: "UK", name: "Usia Kehamilan", desc: "Usia kehamilan dalam minggu, dihitung dari HPHT atau dari USG. Kehamilan normal 37–42 minggu.", cat: "Kesehatan Ibu-Anak" },
  { sym: "GPA", name: "Gravida, Para, Abortus", desc: "Sistem dokumentasi obstetri: G = jumlah kehamilan, P = jumlah persalinan, A = jumlah abortus. Contoh: G2P1A0.", cat: "Kesehatan Ibu-Anak" },
  { sym: "APGAR", name: "APGAR Score", desc: "Skor penilaian bayi baru lahir (0–10) menilai Appearance, Pulse, Grimace, Activity, Respiration pada menit ke-1 dan ke-5.", cat: "Kesehatan Ibu-Anak" },
  { sym: "BBL", name: "Berat Badan Lahir", desc: "Berat badan bayi saat lahir dalam gram. BBLR (Berat Badan Lahir Rendah) <2.500 g.", cat: "Kesehatan Ibu-Anak" },
  { sym: "ASI", name: "Air Susu Ibu", desc: "Air susu ibu, sumber nutrisi utama bayi. ASI eksklusif diberikan selama 6 bulan pertama tanpa makanan tambahan.", cat: "Kesehatan Ibu-Anak" },
  { sym: "MPASI", name: "Makanan Pendamping ASI", desc: "Makanan tambahan yang diberikan pada bayi mulai usia 6 bulan, bersamaan dengan pemberian ASI hingga usia 2 tahun.", cat: "Kesehatan Ibu-Anak" },
  
  // ==========================================
  // 17. SIMBOL KESEHATAN LINGKUNGAN & KERJA (6)
  // ==========================================
  { sym: "BOD", name: "Biochemical Oxygen Demand", desc: "Kebutuhan oksigen biologis untuk menguraikan bahan organik dalam air (mg/L). Indikator pencemaran air.", cat: "Kesehatan Lingkungan" },
  { sym: "COD", name: "Chemical Oxygen Demand", desc: "Kebutuhan oksigen kimia untuk mengoksidasi bahan organik dan anorganik dalam air (mg/L).", cat: "Kesehatan Lingkungan" },
  { sym: "TLV", name: "Threshold Limit Value", desc: "Nilai batas ambang paparan zat kimia di tempat kerja yang dianggap aman untuk pekerja selama 8 jam/hari.", cat: "Kesehatan Kerja" },
  { sym: "NAB", name: "Nilai Ambang Batas", desc: "Istilah Indonesia untuk TLV. Batas paparan faktor bahaya di tempat kerja yang masih dapat diterima pekerja.", cat: "Kesehatan Kerja" },
  { sym: "APD", name: "Alat Pelindung Diri", desc: "Perlengkapan yang digunakan pekerja untuk melindungi diri dari bahaya di tempat kerja (masker, sarung tangan, helm, kacamata).", cat: "Kesehatan Kerja" },
  { sym: "K3", name: "Keselamatan dan Kesehatan Kerja", desc: "Upaya untuk melindungi pekerja dari risiko kecelakaan dan penyakit akibat kerja, diatur dalam UU No. 1 Tahun 1970.", cat: "Kesehatan Kerja" },
  
  // ==========================================
  // 18. SIMBOL TRANSFUSI DARAH (6)
  // ==========================================
  { sym: "PRC", name: "Packed Red Cells", desc: "Komponen darah berupa sel darah merah pekat. Transfusi PRC diberikan pada anemia berat dengan Hb <7–8 g/dL.", cat: "Transfusi Darah" },
  { sym: "FFP", name: "Fresh Frozen Plasma", desc: "Plasma beku segar, mengandung semua faktor pembekuan. Diberikan pada gangguan koagulasi berat.", cat: "Transfusi Darah" },
  { sym: "TC", name: "Trombosit Concentrate", desc: "Konsentrat trombosit, diberikan pada trombositopenia berat dengan risiko perdarahan.", cat: "Transfusi Darah" },
  { sym: "WB", name: "Whole Blood (Darah Lengkap)", desc: "Darah lengkap (sel darah + plasma), jarang digunakan kecuali pada perdarahan masif.", cat: "Transfusi Darah" },
  { sym: "A/B/AB/O", name: "Golongan Darah ABO", desc: "Sistem golongan darah ABO berdasarkan antigen A dan B pada eritrosit. O = donor universal; AB = resipien universal.", cat: "Transfusi Darah" },
  { sym: "Rh⁺/Rh⁻", name: "Rhesus Positif/Negatif", desc: "Status antigen D pada eritrosit. Rh⁺ (85% populasi) memiliki antigen D; Rh⁻ tidak. Penting dalam kehamilan dan transfusi.", cat: "Transfusi Darah" },
  
  // ==========================================
  // 19. SIMBOL GIGI & MULUT (5)
  // ==========================================
  { sym: "KIE", name: "Karies, Inspeksi, Ekstraksi", desc: "Singkatan tidak baku dalam kedokteran gigi. Lebih baik ditulis lengkap untuk menghindari ambiguitas.", cat: "Kedokteran Gigi" },
  { sym: "OHI-S", name: "Oral Hygiene Index Simplified", desc: "Indeks kebersihan mulut (0–6). Skor <1,2 = baik; 1,3–3,0 = sedang; >3,0 = buruk.", cat: "Kedokteran Gigi" },
  { sym: "DMF-T", name: "Decay, Missing, Filled-Teeth", desc: "Indeks pengalaman karies gigi tetap: D = gigi karies, M = gigi hilang, F = gigi ditambal. Jumlah D+M+F = skor DMF-T.", cat: "Kedokteran Gigi" },
  { sym: "dmf-t", name: "Indeks Karies Gigi Sulung", desc: "Sama dengan DMF-T, tetapi untuk gigi sulung (anak-anak). d = decay, m = missing, f = filled.", cat: "Kedokteran Gigi" },
  { sym: "PSR", name: "Periodontal Screening and Recording", desc: "Skrining periodontal sistem skor 0–4 untuk mendeteksi penyakit periodontal.", cat: "Kedokteran Gigi" },
  
  // ==========================================
  // 20. SIMBOL KESEHATAN JIWA (5)
  // ==========================================
  { sym: "DSM-5", name: "Diagnostic and Statistical Manual of Mental Disorders edisi 5", desc: "Panduan diagnostik gangguan jiwa dari American Psychiatric Association, digunakan secara global.", cat: "Kesehatan Jiwa" },
  { sym: "ICD-11", name: "International Classification of Diseases edisi 11", desc: "Klasifikasi penyakit internasional WHO, mencakup gangguan jiwa dengan kode spesifik.", cat: "Kesehatan Jiwa" },
  { sym: "PHQ-9", name: "Patient Health Questionnaire-9", desc: "Instrumen skrining depresi (0–27). Skor ≥10 menandakan kemungkinan depresi sedang-berat.", cat: "Kesehatan Jiwa" },
  { sym: "GAD-7", name: "Generalized Anxiety Disorder-7", desc: "Instrumen skrining gangguan kecemasan umum (0–21). Skor ≥10 menandakan kemungkinan GAD.", cat: "Kesehatan Jiwa" },
  { sym: "MMSE", name: "Mini-Mental State Examination", desc: "Tes fungsi kognitif (0–30). Skor <24 menandakan kemungkinan gangguan kognitif atau demensia.", cat: "Kesehatan Jiwa" }
]
