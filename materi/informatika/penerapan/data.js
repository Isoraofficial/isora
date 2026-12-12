var data = [
  {
    name: "Pencarian Google (Mesin Pencari)",
    tag: ["Web", "Algoritma"],
    formula: "$$\\text{PageRank}(A) = (1-d) + d \\sum_{i \\in B_A} \\frac{\\text{PageRank}(i)}{L(i)}$$",
    variables: [
      { symbol: "$\\text{PageRank}(A)$", meaning: "skor pentingnya halaman A" },
      { symbol: "$d$", meaning: "faktor redaman (biasanya $0{,}85$)" },
      { symbol: "$B_A$", meaning: "himpunan halaman yang menautkan ke A" },
      { symbol: "$L(i)$", meaning: "jumlah tautan keluar dari halaman $i$" }
    ],
    description: "Mesin pencari mengindeks miliaran halaman web menggunakan crawler, lalu memberi peringkat berdasarkan ratusan sinyal: relevansi kata kunci, kualitas konten, kecepatan halaman, dan PageRank. Algoritma modern seperti BERT dan RankBrain memahami konteks dan sinonim, bukan sekadar pencocokan kata.",
    example: "Saat Anda mengetik 'cara membuat kopi' di Google, hasil teratas muncul dalam waktu kurang dari satu detik dari indeks lebih dari 100 miliar halaman."
  },
  {
    name: "Peta Digital dan Navigasi GPS",
    tag: ["Web", "Algoritma"],
    formula: "$$d(u,v) = \\min\\{\\text{bobot jalur dari } u \\text{ ke } v\\}$$",
    variables: [
      { symbol: "$d(u,v)$", meaning: "jarak terpendek dari simpul $u$ ke simpul $v$" },
      { symbol: "$\\text{bobot}$", meaning: "biaya jalur (jarak, waktu, atau kemacetan)" }
    ],
    description: "Aplikasi peta seperti Google Maps dan Waze menggunakan algoritma Dijkstra dan A* untuk menghitung rute tercepat dari posisi Anda ke tujuan, dengan mempertimbangkan jarak, kondisi lalu lintas real-time, dan biaya tol.",
    example: "Saat Anda meminta rute ke kantor, aplikasi mengevaluasi ribuan kemungkinan jalur dalam milidetik dan menampilkan tiga opsi tercepat dengan estimasi waktu tiba."
  },
  {
    name: "Media Sosial (Feed Algorithm)",
    tag: ["Web", "Rekomendasi"],
    description: "Platform seperti Instagram, TikTok, dan X menggunakan algoritma rekomendasi untuk menentukan konten yang ditampilkan di feed Anda. Sistem mempelajari interaksi (like, komentar, waktu tonton) dan memprediksi konten mana yang paling mungkin mempertahankan perhatian pengguna.",
    example: "Feed TikTok Anda dipersonalisasi berdasarkan video yang Anda tonton hingga selesai — video dengan engagement tinggi pada pengguna serupa akan diprioritaskan."
  },
  {
    name: "E-commerce dan Rekomendasi Produk",
    tag: ["Web", "Rekomendasi"],
    formula: "$$\\hat{r}_{ui} = \\mathbf{p}_u^T \\mathbf{q}_i$$",
    variables: [
      { symbol: "$\\hat{r}_{ui}$", meaning: "prediksi rating pengguna $u$ untuk item $i$" },
      { symbol: "$\\mathbf{p}_u$", meaning: "vektor laten pengguna" },
      { symbol: "$\\mathbf{q}_i$", meaning: "vektor laten item" }
    ],
    description: "Platform e-commerce seperti Tokopedia, Shopee, dan Amazon menggunakan collaborative filtering dan matrix factorization untuk merekomendasikan produk. Sistem menganalisis pola pembelian pengguna serupa dan menyajikan 'produk yang mungkin Anda sukai'.",
    example: "Setelah Anda membeli sepatu lari, Shopee merekomendasikan kaus kaki olahraga, botol minum, dan aksesori lari lainnya."
  },
  {
    name: "Streaming Video (Netflix, YouTube)",
    tag: ["Web", "Kompresi Data"],
    formula: "$$\\text{bitrate} = \\frac{\\text{ukuran file}}{\\text{durasi}}$$",
    variables: [
      { symbol: "$\\text{bitrate}$", meaning: "jumlah bit per detik (bps)" },
      { symbol: "$\\text{ukuran file}$", meaning: "total data video (bit)" },
      { symbol: "$\\text{durasi}$", meaning: "waktu tayang (detik)" }
    ],
    description: "Platform streaming menggunakan kompresi video (H.264, H.265, AV1) dan adaptive bitrate streaming (DASH, HLS) untuk menyesuaikan kualitas video dengan bandwidth pengguna secara real-time. Konten dikirim dari CDN terdistribusi untuk mengurangi latensi.",
    example: "Saat menonton Netflix di HP dengan sinyal lemah, kualitas otomatis turun ke 480p untuk mencegah buffering, lalu naik ke 4K saat sinyal membaik."
  },
  {
    name: "Musik Digital (Spotify, Apple Music)",
    tag: ["Web", "Audio"],
    description: "Layanan musik streaming menggunakan kompresi audio lossy (AAC, Ogg Vorbis) untuk mengecilkan ukuran file tanpa mengurangi kualitas yang dapat dirasakan. Sistem rekomendasi menganalisis pola mendengarkan untuk membuat playlist mingguan yang dipersonalisasi.",
    example: "Spotify membuat 'Discover Weekly' setiap Senin berdasarkan lagu-lagu yang Anda dengar, sukai, dan lewati minggu sebelumnya."
  },
  {
    name: "Chat dan Perpesanan (WhatsApp, Telegram)",
    tag: ["Web", "Keamanan"],
    formula: "$$c \\equiv m^e \\pmod{n}, \\quad m \\equiv c^d \\pmod{n}$$",
    variables: [
      { symbol: "$m$", meaning: "pesan asli (plaintext)" },
      { symbol: "$c$", meaning: "pesan terenkripsi (ciphertext)" },
      { symbol: "$e$", meaning: "kunci publik untuk enkripsi" },
      { symbol: "$d$", meaning: "kunci privat untuk dekripsi" },
      { symbol: "$n$", meaning: "modulus hasil kali dua bilangan prima besar" }
    ],
    description: "Aplikasi perpesanan modern menggunakan end-to-end encryption (E2EE) seperti Signal Protocol untuk mengenkripsi pesan sehingga hanya pengirim dan penerima yang dapat membacanya. Server tidak dapat melihat isi pesan.",
    example: "Pesan WhatsApp yang Anda kirim dienkripsi di perangkat Anda dan hanya didekripsi di perangkat penerima — bahkan WhatsApp sendiri tidak dapat membacanya."
  },
  {
    name: "Email (Gmail, Outlook)",
    tag: ["Web", "Protokol"],
    description: "Email menggunakan protokol SMTP untuk pengiriman, IMAP/POP3 untuk penerimaan, dan MIME untuk format pesan. Filter spam modern menggunakan machine learning untuk mengklasifikasikan email masuk, dan enkripsi TLS melindungi transmisi.",
    example: "Gmail memindai lebih dari 100 miliar email per hari dan memblokir 99,9% spam dan phishing sebelum mencapai inbox Anda."
  },
  {
    name: "Video Conference (Zoom, Google Meet)",
    tag: ["Web", "Kompresi"],
    description: "Konferensi video mentransmisikan audio dan video real-time menggunakan codec seperti VP9 dan Opus, dengan teknologi simulcast dan simulcast layer untuk menyesuaikan kualitas ke setiap peserta berdasarkan kondisi jaringannya.",
    example: "Saat rapat Zoom dengan 20 peserta, server mengirim 20 aliran video berbeda sesuai bandwidth masing-masing peserta."
  },
  {
    name: "Mobile Banking (Internet Banking)",
    tag: ["Keamanan", "Web"],
    description: "Aplikasi mobile banking menggunakan enkripsi TLS, autentikasi multi-faktor (password + OTP + biometrik), dan tokenisasi kartu untuk melindungi transaksi. Setiap transaksi ditandatangani secara kriptografis.",
    example: "Transfer Rp1 juta melalui aplikasi BCA diautentikasi oleh PIN, OTP SMS, dan terkadang sidik jari sebelum dana dikirim."
  },
  {
    name: "Dompet Digital (OVO, GoPay, DANA)",
    tag: ["Keamanan", "Web"],
    description: "Dompet digital menyimpan saldo dan metode pembayaran dalam sistem yang aman, memungkinkan pembayaran QR code. Setiap transaksi memerlukan PIN dan terenkripsi dengan AES-256.",
    example: "Memindai QR code GoPay di kasir membutuhkan PIN 6 digit — setelah terverifikasi, dana ditransfer dalam hitungan detik."
  },
  {
    name: "Sistem Pembayaran Kartu Kredit",
    tag: ["Keamanan"],
    formula: "$$\\text{CVV} = f(\\text{nomor kartu}, \\text{masa berlaku}, \\text{kunci rahasia})$$",
    variables: [
      { symbol: "$\\text{CVV}$", meaning: "Card Verification Value, 3–4 digit di belakang kartu" },
      { symbol: "$f$", meaning: "fungsi hash kriptografis (algoritma tidak dipublikasikan)" }
    ],
    description: "Transaksi kartu kredit menggunakan standar PCI-DSS yang mencakup enkripsi data, tokenisasi, dan deteksi fraud berbasis machine learning. Nomor kartu dienkripsi saat transit dan tidak disimpan mentah oleh merchant.",
    example: "Saat Anda berbelanja online, nomor kartu ditokenisasi sehingga merchant hanya menerima token — nomor asli tetap aman di server bank."
  },
  {
    name: "Sistem Rekomendasi Film",
    tag: ["Rekomendasi", "Web"],
    description: "Netflix menggunakan algoritma rekomendasi hybrid: collaborative filtering (menemukan pengguna dengan selera mirip) dikombinasikan dengan content-based filtering (fitur film: genre, sutradara, aktor).",
    example: "Netflix mengklaim 80% konten yang ditonton pengguna berasal dari rekomendasi sistem, bukan pencarian manual."
  },
  {
    name: "Pencarian Rute Ojek Online (Gojek, Grab)",
    tag: ["Algoritma", "Web"],
    description: "Aplikasi ojek online mencocokkan driver dengan penumpang menggunakan algoritma pencocokan berbasis lokasi (geohashing, Voronoi diagram) dan mempertimbangkan jarak, rating, dan ketersediaan driver.",
    example: "Saat Anda memesan GoRide, sistem memindai ratusan driver dalam radius 2 km dan memilih yang paling efisien dalam 30 detik."
  },
  {
    name: "Kurir Pengiriman dan Logistik",
    tag: ["Algoritma"],
    formula: "$$\\min \\sum_{(i,j) \\in E} c_{ij} x_{ij}$$",
    variables: [
      { symbol: "$c_{ij}$", meaning: "biaya perjalanan dari simpul $i$ ke $j$" },
      { symbol: "$x_{ij}$", meaning: "variabel keputusan biner (1 jika jalur dipilih)" },
      { symbol: "$E$", meaning: "himpunan sisi (jalur) dalam graf" }
    ],
    description: "Perusahaan logistik seperti JNE, SiCepat, dan Amazon menggunakan vehicle routing problem (VRP) untuk merencanakan rute optimal armada pengiriman, menghemat bahan bakar hingga 30%.",
    example: "Amazon mengoperasikan ribuan robot di gudang untuk memilah paket, dan algoritma rute menentukan jalur optimal bagi kurir di lapangan."
  },
  {
    name: "Ride-Hailing Driver Matching",
    tag: ["Algoritma"],
    description: "Platform ride-hailing menggunakan algoritma matching real-time berdasarkan lokasi driver, waktu tiba, rating, dan permintaan. Sistem menggunakan teknik spatial indexing untuk efisiensi.",
    example: "Uber menggunakan algoritma H3 (hexagonal indexing) untuk membagi kota menjadi sel heksagonal dan mencocokkan driver-penumpang dalam sepersekian detik."
  },
  {
    name: "Antrean Virtual dan Ticketing Online",
    tag: ["Algoritma"],
    description: "Sistem pemesanan tiket online (Konser, KAI, Bioskop) menggunakan queue management untuk menangani lonjakan trafik. Teknik seperti token bucket dan rate limiting mencegah sistem down.",
    example: "Saat penjualan tiket konser Coldplay dibuka, sistem antrean virtual menempatkan 500.000 pengguna dalam antrean rapi dan melayani 1.000 per menit agar server tidak crash."
  },
  {
    name: "Aplikasi Kesehatan (Fitness Tracker)",
    tag: ["Mobile", "Sensor"],
    formula: "$$\\text{kalori} = \\text{MET} \\times \\text{berat (kg)} \\times \\text{durasi (jam)}$$",
    variables: [
      { symbol: "$\\text{MET}$", meaning: "Metabolic Equivalent of Task, ukuran intensitas aktivitas" },
      { symbol: "$\\text{berat}$", meaning: "berat badan pengguna (kg)" },
      { symbol: "$\\text{durasi}$", meaning: "waktu aktivitas (jam)" }
    ],
    description: "Aplikasi seperti Strava dan Google Fit menggunakan sensor smartphone (akselerometer, GPS, heart rate) untuk melacak aktivitas fisik dan menghitung kalori terbakar, langkah, dan jarak.",
    example: "Lari 30 menit dengan MET 10 dan berat 65 kg membakar sekitar 325 kalori — angka ini muncul otomatis di aplikasi Anda setelah sesi lari."
  },
  {
    name: "Sistem Rekam Medis Elektronik (EMR)",
    tag: ["Kesehatan"],
    description: "Rumah sakit menggunakan sistem rekam medis elektronik untuk menyimpan riwayat kesehatan pasien, hasil lab, dan resep obat. Standar HL7 dan FHIR memungkinkan interoperabilitas antar sistem.",
    example: "Saat Anda periksa ke RS lain, dokter dapat melihat riwayat alergi obat Anda dari sistem EMR nasional yang terintegrasi (jika Anda memberi izin)."
  },
  {
    name: "Telemedicine (Konsultasi Online)",
    tag: ["Kesehatan", "Web"],
    description: "Platform seperti Halodoc dan Alodokter memungkinkan konsultasi dokter via chat atau video call. Sistem mencocokkan pasien dengan dokter spesialis, dan resep digital dikirim langsung ke apotek mitra.",
    example: "Konsultasi dokter umum di Halodoc memakan biaya Rp20.000–Rp50.000 dan resep obat dikirim ke rumah dalam 1–2 jam."
  },
  {
    name: "Pemindaian Medis (X-Ray, CT, MRI Digital)",
    tag: ["Kesehatan", "AI"],
    formula: "$$I(x,y) = \\mu(x,y) \\cdot I_0 \\cdot e^{-\\int \\mu(s) ds}$$",
    variables: [
      { symbol: "$I(x,y)$", meaning: "intensitas citra pada piksel $(x,y)$" },
      { symbol: "$\\mu(x,y)$", meaning: "koefisien atenuasi jaringan" },
      { symbol: "$I_0$", meaning: "intensitas awal sinar-X" }
    ],
    description: "Pencitraan medis modern menghasilkan gambar digital yang dianalisis AI untuk deteksi dini kanker, tuberkulosis, dan COVID-19. Algoritma deep learning dapat mendeteksi anomali yang terlewat oleh mata manusia.",
    example: "AI di RSUP Sardjito dapat mendeteksi pneumonia pada X-ray dada dengan akurasi 92%, membantu dokter mengambil keputusan lebih cepat."
  },
  {
    name: "Robot Bedah (Da Vinci Surgical System)",
    tag: ["Kesehatan", "Robotika"],
    description: "Robot bedah seperti Da Vinci memungkinkan dokter bedah mengoperasi dengan presisi sub-milimeter melalui lengan robot yang dikendalikan dari konsol. Sistem memberi visualisasi 3D dan gerakan yang lebih halus.",
    example: "Operasi prostatektomi dengan robot Da Vinci menghasilkan sayatan lebih kecil, pendarahan lebih sedikit, dan waktu pemulihan lebih singkat."
  },
  {
    name: "Kendaraan Otonom (Self-Driving Car)",
    tag: ["AI", "Sensor"],
    description: "Mobil otonom seperti Tesla Autopilot menggunakan kombinasi kamera, LiDAR, radar, dan GPS untuk mempersepsikan lingkungan. Neural network memproses data sensor untuk mendeteksi objek dan mengambil keputusan mengemudi.",
    example: "Waymo One di Arizona telah melayani lebih dari 100.000 perjalanan tanpa pengemudi manusia, menggunakan sensor yang memetakan lingkungan hingga 300 meter."
  },
  {
    name: "Parkir Otomatis (Automatic Parking)",
    tag: ["AI", "Sensor"],
    description: "Fitur parkir otomatis pada mobil modern menggunakan sensor ultrasonik, kamera 360°, dan algoritma path planning untuk memarkir kendaraan tanpa campur tangan pengemudi.",
    example: "Toyota Corolla Cross dan mobil listrik modern dapat memarkir paralel dan tegak lurus sendiri — pengemudi hanya perlu menekan tombol dan menahan rem."
  },
  {
    name: "Kamera Pengawas (CCTV) dengan AI",
    tag: ["AI", "Sensor"],
    description: "CCTV modern dilengkapi AI untuk deteksi wajah, plat nomor kendaraan (ANPR), dan analisis perilaku. Sistem dapat mengenali orang hilang, pelanggaran lalu lintas, atau aktivitas mencurigakan secara otomatis.",
    example: "Sistem tilang elektronik (ETLE) di Jakarta menggunakan AI untuk mendeteksi pelanggaran lalu lintas dan mengirim surat tilang otomatis ke alamat pemilik kendaraan."
  },
  {
    name: "Pengenalan Wajah (Face Recognition)",
    tag: ["AI", "Keamanan"],
    formula: "$$\\text{similarity}(\\mathbf{x}, \\mathbf{y}) = \\frac{\\mathbf{x} \\cdot \\mathbf{y}}{\\|\\mathbf{x}\\| \\|\\mathbf{y}\\|}$$",
    variables: [
      { symbol: "$\\mathbf{x}, \\mathbf{y}$", meaning: "vektor embedding wajah" },
      { symbol: "$\\|\\cdot\\|$", meaning: "norma Euclidean vektor" }
    ],
    description: "Face recognition digunakan untuk membuka smartphone, verifikasi e-KTP, dan keamanan bandara. Sistem mengubah wajah menjadi vektor embedding dan membandingkan kemiripan cosine.",
    example: "Face ID pada iPhone mengenali wajah Anda dalam 1 detik dengan probabilitas salah 1 banding 1 juta — menggunakan proyeksi titik 30.000 pada wajah."
  },
  {
    name: "Deteksi Objek pada Foto (Computer Vision)",
    tag: ["AI"],
    description: "Model deep learning seperti YOLO (You Only Look Once) dan Faster R-CNN dapat mendeteksi dan mengklasifikasikan objek dalam gambar secara real-time, digunakan di aplikasi edit foto hingga mobil otonom.",
    example: "Google Photos otomatis menandai wajah teman dan mengelompokkan foto berdasarkan lokasi, objek (pantai, gunung), dan aktivitas."
  },
  {
    name: "Penerjemahan Bahasa Otomatis (Google Translate)",
    tag: ["AI", "NLP"],
    description: "Penerjemahan mesin modern menggunakan neural machine translation (NMT) berbasis Transformer, yang memahami konteks dan idiom lebih baik daripada terjemahan berbasis aturan atau statistik.",
    example: "Google Translate menerjemahkan lebih dari 100 miliar kata per hari dalam 133 bahasa, dengan akurasi tinggi untuk bahasa-bahasa populer."
  },
  {
    name: "Chatbot dan Asisten Virtual",
    tag: ["AI", "NLP"],
    description: "Chatbot seperti ChatGPT, Gemini, dan Claude menggunakan model bahasa besar (LLM) berbasis Transformer untuk memahami dan menghasilkan teks alami. Asisten suara seperti Siri dan Alexa menggunakan speech recognition + NLP.",
    example: "Chatbot layanan pelanggan bank dapat menjawab 70% pertanyaan rutin tanpa melibatkan agen manusia, mengurangi waktu tunggu nasabah."
  },
  {
    name: "Sistem Rekomendasi Berita",
    tag: ["AI", "Rekomendasi"],
    description: "Platform berita (Kompas.com, Detik, CNN Indonesia) menggunakan algoritma rekomendasi untuk menyajikan artikel berdasarkan minat pembaca, waktu baca, dan interaksi sebelumnya.",
    example: "Saat Anda membaca artikel teknologi, detikcom menampilkan berita teknologi lain yang mungkin Anda minati di bawah artikel."
  },
  {
    name: "Deteksi Spam dan Phishing Email",
    tag: ["AI", "Keamanan"],
    description: "Filter spam email menggunakan machine learning (Naive Bayes, SVM, neural network) untuk mengklasifikasikan email sebagai spam, phishing, atau legitimate berdasarkan fitur seperti pengirim, kata kunci, dan tautan.",
    example: "Gmail memblokir lebih dari 100 juta email phishing per hari dengan akurasi 99,9% — pengguna jarang melihat email spam di inbox."
  },
  {
    name: "Deteksi Fraud Kartu Kredit",
    tag: ["AI", "Keamanan"],
    description: "Bank dan penyedia pembayaran menggunakan machine learning untuk mendeteksi transaksi mencurigakan secara real-time. Model dilatih dengan jutaan transaksi dan menganalisis pola seperti lokasi, nominal, dan waktu.",
    example: "Jika kartu kredit Anda tiba-tiba digunakan di luar negeri padahal Anda sedang di Indonesia, sistem akan memblokir transaksi dan mengirim notifikasi."
  },
  {
    name: "Autentikasi Dua Faktor (2FA)",
    tag: ["Keamanan"],
    formula: "$$\\text{OTP} = \\text{HMAC-SHA1}(K, T) \\bmod 10^6$$",
    variables: [
      { symbol: "$K$", meaning: "kunci rahasia bersama antara server dan pengguna" },
      { symbol: "$T$", meaning: "faktor waktu (time-step, misal 30 detik)" },
      { symbol: "$\\text{HMAC-SHA1}$", meaning: "fungsi hash berbasis kunci" }
    ],
    description: "2FA menambahkan lapisan keamanan di atas password. Setelah memasukkan password, pengguna harus memasukkan kode OTP dari aplikasi authenticator (Google Authenticator, Authy) atau SMS.",
    example: "Login ke akun Google memerlukan password dan kode 6 digit dari aplikasi Google Authenticator yang berubah setiap 30 detik."
  },
  {
    name: "Password Manager",
    tag: ["Keamanan"],
    formula: "$$\\text{hash}(\\text{password}, \\text{salt}) = \\text{master key}$$",
    variables: [
      { symbol: "$\\text{hash}$", meaning: "fungsi hash kriptografis (Argon2, bcrypt)" },
      { symbol: "$\\text{salt}$", meaning: "nilai acak unik per password" },
      { symbol: "$\\text{master key}$", meaning: "kunci untuk mendekripsi vault password" }
    ],
    description: "Password manager (Bitwarden, 1Password, LastPass) menyimpan semua password pengguna dalam vault terenkripsi yang hanya dapat dibuka dengan satu master password. Semua password dienkripsi dengan AES-256.",
    example: "Satu master password + 2FA membuka akses ke 200+ password berbeda yang dibuat otomatis dan sangat kuat."
  },
  {
    name: "Virtual Private Network (VPN)",
    tag: ["Keamanan", "Jaringan"],
    description: "VPN mengenkripsi lalu lintas internet pengguna dan merutekannya melalui server VPN, menyembunyikan alamat IP asli dan melindungi data saat menggunakan Wi-Fi publik.",
    example: "Karyawan yang bekerja dari luar kantor menggunakan VPN perusahaan untuk mengakses file internal dengan aman meskipun menggunakan Wi-Fi kafe."
  },
  {
    name: "Blockchain dan Cryptocurrency",
    tag: ["Keamanan", "Distributed"],
    formula: "$$\\text{hash}_{n+1} = \\text{SHA-256}(\\text{hash}_n \\| \\text{data}_{n+1})$$",
    variables: [
      { symbol: "$\\text{hash}_n$", meaning: "hash blok ke-$n$" },
      { symbol: "$\\text{data}_{n+1}$", meaning: "data transaksi di blok berikutnya" },
      { symbol: "$\\|$", meaning: "operasi konkatenasi data" }
    ],
    description: "Blockchain adalah ledger terdistribusi yang menyimpan transaksi dalam blok yang saling terhubung secara kriptografis. Setiap blok berisi hash blok sebelumnya, sehingga data tidak dapat diubah tanpa mengubah seluruh rantai.",
    example: "Transaksi Bitcoin dikonfirmasi dalam ~10 menit dan tercatat permanen dalam blockchain yang tidak dapat diubah siapa pun, termasuk pembuatnya."
  },
  {
    name: "Sistem Pembayaran QR Code",
    tag: ["Keamanan", "Mobile"],
    description: "QR code pembayaran (QRIS di Indonesia) menyandikan informasi transaksi dalam matriks 2D. Setiap transaksi memerlukan verifikasi PIN dan tercatat di server bank, mencegah pemalsuan.",
    example: "QRIS memungkinkan pembayaran dari aplikasi apa pun (GoPay, OVO, Dana) ke merchant mana pun yang memiliki QR code standar Bank Indonesia."
  },
  {
    name: "Database Pelanggan (CRM)",
    tag: ["Database"],
    description: "Sistem Customer Relationship Management menyimpan data pelanggan (kontak, riwayat pembelian, preferensi) untuk membantu tim penjualan dan layanan pelanggan memberikan pengalaman yang dipersonalisasi.",
    example: "Salesforce CRM digunakan oleh perusahaan besar untuk melacak 100.000+ pelanggan dan mengotomatisasi follow-up penjualan."
  },
  {
    name: "Sistem ERP Perusahaan",
    tag: ["Database", "Enterprise"],
    description: "Enterprise Resource Planning mengintegrasikan berbagai fungsi bisnis (keuangan, SDM, produksi, penjualan) dalam satu sistem terpusat. Contoh: SAP, Oracle ERP, Microsoft Dynamics.",
    example: "Perusahaan manufaktur menggunakan SAP untuk mengelola 500 pemasok, 5.000 karyawan, dan 200.000 transaksi per bulan dalam satu database."
  },
  {
    name: "Point of Sale (POS) Kasir Modern",
    tag: ["Database", "Web"],
    description: "Sistem POS modern seperti Moka POS dan Olsera mengintegrasikan kasir, manajemen stok, dan laporan penjualan dalam satu aplikasi berbasis cloud, dapat diakses dari mana saja.",
    example: "Kafe kecil di Jakarta menggunakan Moka POS untuk mencatat 200 transaksi per hari dan memantau stok bahan baku secara real-time."
  },
  {
    name: "Sistem Manajemen Inventaris",
    tag: ["Database"],
    description: "Sistem inventaris menggunakan barcode atau RFID untuk melacak stok barang secara otomatis. Ketika stok menipis, sistem mengirim peringatan untuk restock, mencegah kehabisan barang.",
    example: "Supermarket besar seperti Indomaret menggunakan sistem inventaris terintegrasi yang memantau 10.000+ SKU dan memicu pesanan otomatis ke pemasok."
  },
  {
    name: "Sistem Reservasi Hotel dan Penerbangan",
    tag: ["Database", "Algoritma"],
    description: "Sistem reservasi (Amadeus, Sabre) mengelola ketersediaan kursi/kamar real-time, mencegah double booking, dan mengoptimalkan harga berdasarkan permintaan (dynamic pricing).",
    example: "Saat Anda memesan tiket Garuda via Traveloka, sistem mengecek ketersediaan kursi dan mengunci kursi selama 15 menit untuk Anda menyelesaikan pembayaran."
  },
  {
    name: "E-Learning dan LMS",
    tag: ["Web", "Pendidikan"],
    description: "Learning Management System (Moodle, Google Classroom, Ruangguru) memungkinkan guru membuat kursus online, memberikan tugas, dan melacak progres siswa. Mendukung video pembelajaran, kuis, dan forum diskusi.",
    example: "Siswa SMA di Indonesia menggunakan Ruangguru untuk belajar video, latihan soal, dan tryout UTBK — semua dari ponsel."
  },
  {
    name: "Ujian Online dan Proctoring",
    tag: ["Web", "AI"],
    description: "Platform ujian online (CBT, Safe Exam Browser) menggunakan AI proctoring untuk mendeteksi kecurangan: mendeteksi wajah, gerakan mencurigakan, atau suara di luar normal.",
    example: "Ujian UTBK SNBT menggunakan sistem CBT dengan kamera yang memantau peserta untuk mencegah kecurangan."
  },
  {
    name: "Absensi Digital (Fingerprint, Face)",
    tag: ["Sensor", "Biometrik"],
    description: "Sistem absensi modern menggunakan sidik jari, wajah, atau kartu RFID. Data kehadiran langsung tersinkron dengan database HR, menghilangkan proses manual dan mencegah kecurangan.",
    example: "Kantor di Jakarta menggunakan fingerprint scanner yang mencatat waktu masuk karyawan dan terintegrasi dengan sistem payroll otomatis."
  },
  {
    name: "Sistem Transportasi Publik (KRL, MRT)",
    tag: ["Sensor", "Database"],
    description: "Sistem tiket elektronik KRL dan MRT menggunakan kartu RFID atau QR code yang dipindai di gate masuk dan keluar. Data perjalanan digunakan untuk analisis rute dan perencanaan kapasitas.",
    example: "KRL Commuter Line melayani lebih dari 800.000 penumpang per hari dengan tiket elektronik yang tercatat otomatis di setiap gate."
  },
  {
    name: "Sistem Pengawasan Lalu Lintas",
    tag: ["AI", "Sensor"],
    description: "Sistem Intelligent Traffic Management menggunakan kamera AI untuk memantau kepadatan lalu lintas, mengatur durasi lampu lalu lintas secara adaptif, dan mendeteksi pelanggaran.",
    example: "Jakarta menggunakan ATCS (Area Traffic Control System) yang menganalisis 100+ kamera untuk mengatur 300 simpang bersinyal secara terkoordinasi."
  },
  {
    name: "Smart Home (IoT)",
    tag: ["IoT", "Sensor"],
    description: "Perangkat smart home seperti lampu, AC, dan kamera yang terhubung ke internet memungkinkan kontrol jarak jauh melalui smartphone. Sensor mendeteksi suhu, gerakan, dan pencahayaan untuk otomasi.",
    example: "Anda dapat menyalakan AC rumah dari kantor melalui aplikasi, dan sensor suhu akan mematikan AC otomatis saat suhu ruangan sudah nyaman."
  },
  {
    name: "Smart Watch dan Wearable",
    tag: ["IoT", "Sensor"],
    description: "Smartwatch (Apple Watch, Samsung Galaxy Watch) menggunakan sensor akselerometer, heart rate, dan SpO₂ untuk memantau kesehatan pengguna. Data dapat dideteksi untuk deteksi dini gangguan jantung.",
    example: "Apple Watch dapat mendeteksi fibrilasi atrium (detak jantung tidak teratur) dan mengirim notifikasi ke pengguna untuk segera periksa ke dokter."
  }
]
