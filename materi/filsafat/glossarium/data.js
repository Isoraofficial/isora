const data = [
  {
    name: "A Posteriori",
    definition: "Pengetahuan atau justifikasi yang bergantung pada pengalaman empiris atau bukti indrawi.",
    description: "Berlawanan dengan a priori, pengetahuan a posteriori tidak dapat diketahui tanpa observasi atau pengalaman. Contohnya adalah klaim 'air mendidih pada suhu 100°C di permukaan laut', yang memerlukan verifikasi empiris."
  },
  {
    name: "A Priori",
    definition: "Pengetahuan atau justifikasi yang independen dari pengalaman empiris dan didasarkan pada penalaran murni atau makna konsep.",
    description: "Kant membedakan a priori dari a posteriori: pengetahuan a priori bersifat necessary dan universal, seperti kebenaran matematika dan logika (misalnya, '2+2=4'), yang tidak memerlukan observasi untuk diverifikasi."
  },
  {
    name: "Absolutisme Moral",
    definition: "Pandangan bahwa terdapat prinsip atau nilai moral yang berlaku universal, tidak bergantung pada konteks budaya, individu, atau situasi.",
    description: "Absolutisme moral berbeda dari relativisme moral. Contoh klasiknya adalah keyakinan bahwa menyiksa bayi yang tidak bersalah selalu salah, tanpa pengecualian."
  },
  {
    name: "Agnostisisme",
    definition: "Pandangan bahwa keberadaan Tuhan atau realitas transenden tidak dapat diketahui atau dibuktikan secara pasti.",
    description: "Agnostisisme berbeda dari ateisme (yang menyangkal keberadaan Tuhan) dan teisme (yang meyakini keberadaan Tuhan). Agnostik menyatakan bahwa pertanyaan tentang Tuhan berada di luar jangkauan pengetahuan manusia."
  },
  {
    name: "Altruisme",
    definition: "Perilaku atau sikap yang mengutamakan kesejahteraan orang lain di atas kepentingan diri sendiri, tanpa mengharapkan imbalan.",
    description: "Dalam etika, altruisme sering dikontraskan dengan egoisme. Contohnya adalah tindakan sukarelawan yang membantu korban bencana tanpa pamrih."
  },
  {
    name: "Analitik-Sintetik",
    definition: "Distinisi yang membedakan proposisi yang benar berdasarkan maknanya saja (analitik) dari proposisi yang benar berdasarkan fakta dunia (sintetik).",
    description: "Kant memperkenalkan distinisi ini. 'Semua bujangan belum menikah' adalah proposisi analitik (predikat terkandung dalam subjek), sedangkan 'semua bujangan tidak bahagia' adalah sintetik (predikat menambah informasi baru)."
  },
  {
    name: "Antinomi",
    definition: "Konflik antara dua kesimpulan yang sama-sama tampak valid secara rasional, namun saling bertentangan.",
    description: "Kant menganalisis antinomi dalam 'Critique of Pure Reason', misalnya antinomi antara determinisme dan kebebasan: alasan tampak sama kuatnya untuk menyatakan bahwa segala sesuatu ditentukan oleh hukum alam, dan bahwa manusia memiliki kehendak bebas."
  },
  {
    name: "Ateisme",
    definition: "Pandangan yang menyangkal atau tidak percaya pada keberadaan Tuhan atau dewa-dewa.",
    description: "Ateisme dapat bersifat positif (menegaskan bahwa Tuhan tidak ada) atau negatif (hanya tidak memiliki keyakinan pada Tuhan). Ateisme berbeda dari agnostisisme, yang menyatakan bahwa keberadaan Tuhan tidak dapat diketahui."
  },
  {
    name: "Aksiologi",
    definition: "Cabang filsafat yang mempelajari hakikat nilai, termasuk nilai etis (moral) dan estetis (keindahan).",
    description: "Aksiologi mencakup pertanyaan tentang apa yang bernilai, mengapa sesuatu bernilai, dan bagaimana nilai-nilai tersebut dapat diketahui. Etika dan estetika adalah subcabang utama aksiologi."
  },
  {
    name: "Being",
    definition: "Konsep fundamental dalam metafisika yang merujuk pada keberadaan atau realitas sesuatu, atau apa yang membuat sesuatu ada.",
    description: "Pertanyaan tentang being (ada) adalah inti ontologi. Heidegger membedakan antara 'being' (das Sein) dan 'beings' (das Seiende), serta menanyakan makna being itu sendiri."
  },
  {
    name: "Categorical Imperative",
    definition: "Prinsip moral dalam etika Kant yang menyatakan bahwa seseorang harus bertindak hanya menurut maksim yang dapat dijadikan hukum universal.",
    description: "Imperatif kategoris bersifat mutlak dan tidak bersyarat. Contohnya: 'Jangan berbohong' adalah imperatif kategoris karena kebohongan tidak dapat diuniversalkan tanpa kontradiksi."
  },
  {
    name: "Causality",
    definition: "Hubungan sebab-akibat antara peristiwa, di mana satu peristiwa (sebab) menghasilkan peristiwa lain (akibat).",
    description: "Hume mempertanyakan apakah kausalitas dapat diketahui secara a priori atau hanya merupakan kebiasaan psikologis. Kant berargumen bahwa kausalitas adalah kategori a priori yang diperlukan untuk memahami pengalaman."
  },
  {
    name: "Cogito Ergo Sum",
    definition: "Pernyataan Descartes yang berarti 'saya berpikir, maka saya ada', yang menjadi fondasi kepastian dalam filsafat modern.",
    description: "Descartes meragukan segala sesuatu yang dapat diragukan, tetapi menyadari bahwa tindakan meragukan itu sendiri membuktikan keberadaan sang peragu. Cogito ergo sum menjadi titik Archimedes bagi pengetahuan yang pasti."
  },
  {
    name: "Deontologi",
    definition: "Teori etika yang menekankan kewajiban dan aturan moral sebagai dasar penilaian baik buruknya tindakan, bukan konsekuensinya.",
    description: "Berbeda dari utilitarianisme, deontologi (terutama versi Kant) menyatakan bahwa tindakan tertentu benar atau salah terlepas dari hasilnya. Contohnya, berbohong selalu salah karena melanggar kewajiban moral."
  },
  {
    name: "Determinisme",
    definition: "Pandangan bahwa setiap peristiwa, termasuk tindakan manusia, ditentukan oleh sebab-sebab sebelumnya dan hukum alam yang tetap.",
    description: "Determinisme menantang gagasan kehendak bebas. Kompatibilisme berusaha mendamaikan determinisme dengan kebebasan, sementara libertarianisme metafisik menolak determinisme untuk mempertahankan kebebasan."
  },
  {
    name: "Dualisme",
    definition: "Pandangan metafisika bahwa realitas terdiri dari dua substansi atau kategori fundamental yang berbeda, umumnya mind dan body (jiwa dan tubuh).",
    description: "Dualisme Cartesian (Descartes) memisahkan res cogitans (substansi berpikir) dan res extensa (substansi materi). Problem interaksi antara mind dan body menjadi tantangan utama bagi dualisme."
  },
  {
    name: "Egoisme",
    definition: "Pandangan etis bahwa tindakan yang benar adalah tindakan yang menguntungkan kepentingan diri sendiri.",
    description: "Egoisme psikologis menyatakan bahwa manusia secara faktual selalu bertindak untuk kepentingan diri, sedangkan egoisme etis menyatakan bahwa manusia seharusnya bertindak demikian. Keduanya berbeda dari altruisme."
  },
  {
    name: "Empirisme",
    definition: "Pandangan epistemologis bahwa semua pengetahuan berasal dari pengalaman indrawi dan observasi.",
    description: "Empirisme (Locke, Hume) menolak gagasan bahwa ada pengetahuan bawaan (innate ideas). Berbeda dari rasionalisme, empirisme menekankan peran pengalaman dalam pembentukan pengetahuan."
  },
  {
    name: "Epistemologi",
    definition: "Cabang filsafat yang mempelajari hakikat, sumber, batas, dan validitas pengetahuan.",
    description: "Epistemologi menjawab pertanyaan seperti: Apa itu pengetahuan? Bagaimana kita dapat mengetahui sesuatu? Apa perbedaan antara keyakinan yang benar dan pengetahuan? Ini adalah salah satu cabang inti filsafat bersama metafisika, etika, dan logika."
  },
  {
    name: "Estetika",
    definition: "Cabang filsafat yang mempelajari hakikat keindahan, seni, dan pengalaman estetis.",
    description: "Estetika mencakup pertanyaan tentang apa yang membuat sesuatu indah, apakah penilaian estetis bersifat subjektif atau objektif, dan bagaimana seni berhubungan dengan kebenaran dan moral."
  },
  {
    name: "Etika",
    definition: "Cabang filsafat yang mempelajari prinsip-prinsip moral, nilai baik dan buruk, serta bagaimana manusia seharusnya bertindak.",
    description: "Etika normatif berusaha merumuskan prinsip yang membimbing tindakan (misalnya utilitarianisme, deontologi, etika kebajikan), sedangkan metaetika menganalisis status dan makna pernyataan moral."
  },
  {
    name: "Eksistensialisme",
    definition: "Aliran filsafat yang menekankan kebebasan, pilihan, dan tanggung jawab individu dalam menciptakan makna hidup di dunia yang tidak memiliki makna bawaan.",
    description: "Tokoh utamanya meliputi Kierkegaard, Nietzsche, Heidegger, dan Sartre. Slogan Sartre 'eksistensi mendahului esensi' merangkum gagasan bahwa manusia terlebih dahulu ada, lalu melalui pilihannya ia mendefinisikan dirinya."
  },
  {
    name: "Fenomenologi",
    definition: "Metode dan aliran filsafat yang berusaha mendeskripsikan struktur pengalaman subjektif sebagaimana muncul dalam kesadaran, tanpa prasangka teoretis.",
    description: "Husserl mengembangkan fenomenologi sebagai 'ilmu tentang esensi'. Metode epoché (bracketing) digunakan untuk menunda keyakinan tentang keberadaan dunia agar dapat mendeskripsikan pengalaman murni."
  },
  {
    name: "Filsafat Analitik",
    definition: "Tradisi filsafat yang menekankan analisis bahasa, logika, dan kejelasan konseptual, serta dominan di dunia berbahasa Inggris sejak awal abad ke-20.",
    description: "Filsafat analitik (Russell, Wittgenstein, Quine) berbeda dari filsafat kontinental dalam gaya dan fokus. Ia sering dianggap sebagai kelanjutan dari empirisme dan positivisme logis."
  },
  {
    name: "Filsafat Kontinental",
    definition: "Tradisi filsafat yang berkembang di Eropa kontinental, mencakup fenomenologi, eksistensialisme, strukturalisme, poststrukturalisme, dan teori kritis.",
    description: "Filsafat kontinental cenderung menekankan sejarah, budaya, dan pengalaman hidup, berbeda dari filsafat analitik yang lebih fokus pada logika dan bahasa. Pembagian ini sendiri merupakan konstruksi historis yang diperdebatkan."
  },
  {
    name: "Free Will",
    definition: "Kemampuan agen untuk memilih dan bertindak secara mandiri, tanpa sepenuhnya ditentukan oleh faktor eksternal atau hukum kausal.",
    description: "Masalah kehendak bebas muncul dari ketegangan antara determinisme dan tanggung jawab moral. Jika semua tindakan ditentukan, bagaimana seseorang dapat dimintai pertanggungjawaban atas perbuatannya?"
  },
  {
    name: "Hermeneutika",
    definition: "Teori dan metode interpretasi teks, khususnya teks-teks filosofis, religius, dan sastra, yang menekankan pemahaman makna dari dalam konteksnya.",
    description: "Hermeneutika berkembang dari Schleiermacher dan Dilthey hingga Gadamer dan Ricoeur. Gadamer menekankan bahwa pemahaman selalu terjadi dalam horizon tradisi dan bahasa penafsir."
  },
  {
    name: "Idealisme",
    definition: "Pandangan metafisika bahwa realitas pada dasarnya bersifat mental atau bergantung pada pikiran.",
    description: "Idealisme Berkeley menyatakan bahwa 'esse est percipi' (ada adalah dipersepsi), sehingga objek fisik hanya ada sebagai ide dalam pikiran. Idealisme transendental Kant menyatakan bahwa struktur pikiran membentuk pengalaman kita tentang dunia."
  },
  {
    name: "Induksi",
    definition: "Metode penalaran yang menarik kesimpulan umum dari sejumlah kasus particular yang teramati.",
    description: "Induksi berbeda dari deduksi: kesimpulan induktif tidak bersifat pasti, melainkan probabilistik. Masalah induksi Hume mempertanyakan apakah induksi dapat dibenarkan secara rasional, karena ia mengandaikan keseragaman alam yang belum terbukti."
  },
  {
    name: "Kebajikan (Virtue)",
    definition: "Kualitas karakter yang baik dan terpuji, seperti keberanian, kebijaksanaan, dan keadilan, yang memungkinkan seseorang hidup dengan baik.",
    description: "Etika kebajikan (Aristoteles) berfokus pada karakter moral agen, bukan pada aturan atau konsekuensi tindakan. Kebajikan adalah disposisi yang terletak di antara dua ekstrem (doktrin mean)."
  },
  {
    name: "Logika",
    definition: "Cabang filsafat yang mempelajari prinsip-prinsip penalaran yang valid dan struktur argumen.",
    description: "Logika formal menggunakan simbol dan aturan untuk mengevaluasi validitas argumen. Aristoteles dianggap sebagai bapak logika, dan sistem logikanya (silogisme) mendominasi hingga abad ke-19."
  },
  {
    name: "Materialisme",
    definition: "Pandangan metafisika bahwa realitas pada dasarnya bersifat materi atau fisik, dan bahwa fenomena mental dapat dijelaskan oleh proses material.",
    description: "Materialisme berbeda dari idealisme dan dualisme. Materialisme eliminatif menyatakan bahwa konsep-konsep mental seperti 'keyakinan' dan 'keinginan' pada akhirnya akan digantikan oleh penjelasan neurobiologis."
  },
  {
    name: "Metafisika",
    definition: "Cabang filsafat yang mempelajari hakikat realitas yang paling fundamental, termasuk pertanyaan tentang being, substansi, kausalitas, ruang, waktu, dan Tuhan.",
    description: "Metafisika adalah salah satu cabang tertua filsafat. Kant mengkritik metafisika tradisional karena melampaui batas pengalaman, tetapi metafisika analitik kontemporer tetap menjadi bidang penelitian yang aktif."
  },
  {
    name: "Monisme",
    definition: "Pandangan metafisika bahwa realitas pada dasarnya terdiri dari satu substansi atau prinsip fundamental.",
    description: "Monisme berbeda dari dualisme dan pluralisme. Contohnya adalah monisme materialistis (hanya materi yang ada) dan monisme idealistis (hanya pikiran yang ada). Spinoza mengusulkan monisme netral di mana Tuhan dan alam adalah satu substansi."
  },
  {
    name: "Nihilisme",
    definition: "Pandangan bahwa hidup tidak memiliki makna, tujuan, atau nilai objektif, dan bahwa keyakinan moral serta metafisika tradisional tidak memiliki dasar.",
    description: "Nietzsche mempopulerkan istilah ini melalui pernyataan 'Tuhan telah mati', yang menggambarkan krisis nilai dalam masyarakat modern. Nihilisme dapat bersifat aktif (menciptakan nilai baru) atau pasif (menyerah pada keputusasaan)."
  },
  {
    name: "Ontologi",
    definition: "Cabang metafisika yang mempelajari being sebagai being, atau kategori-kategori fundamental dari apa yang ada.",
    description: "Ontologi berbeda dari metafisika secara umum karena fokusnya pada pertanyaan tentang apa yang ada dan bagaimana entitas diklasifikasikan. Contohnya adalah pertanyaan apakah angka, sifat, atau proposisi itu ada."
  },
  {
    name: "Paradoks",
    definition: "Pernyataan atau argumen yang tampaknya kontradiktif atau berlawanan dengan akal sehat, namun mungkin mengandung kebenaran yang lebih dalam.",
    description: "Paradoks tumpukan (sorites) adalah contoh klasik: jika satu butir pasir bukan tumpukan, dan menambahkan satu butir tidak membuatnya menjadi tumpukan, kapan tepatnya seratus butir menjadi tumpukan?"
  },
  {
    name: "Positivisme Logis",
    definition: "Gerakan filsafat abad ke-20 yang menyatakan bahwa hanya pernyataan yang dapat diverifikasi secara empiris atau logis yang bermakna, dan pernyataan metafisika tidak bermakna.",
    description: "Lingkaran Wina (Schlick, Carnap) mengembangkan positivisme logis. Prinsip verifikasi menyatakan bahwa makna suatu proposisi terletak pada metode verifikasinya. Gerakan ini kemudian dikritik dan direvisi."
  },
  {
    name: "Poststrukturalisme",
    definition: "Gerakan filsafat yang mengkritik asumsi-asumsi strukturalisme, menekankan ketidakstabilan makna, peran kekuasaan dalam pengetahuan, dan dekonstruksi.",
    description: "Tokoh utamanya meliputi Derrida, Foucault, dan Deleuze. Poststrukturalisme menolak gagasan struktur yang stabil dan universal, serta menekankan bahwa makna selalu ditunda dan berubah."
  },
  {
    name: "Pragmatisme",
    definition: "Aliran filsafat yang menilai kebenaran atau makna suatu keyakinan berdasarkan konsekuensi praktisnya, bukan pada kesesuaiannya dengan realitas metafisik.",
    description: "Peirce, James, dan Dewey adalah tokoh utama pragmatisme. Bagi James, 'benar' adalah apa yang berhasil dalam praktik. Pragmatisme mempengaruhi filsafat pendidikan, hukum, dan politik."
  },
  {
    name: "Rasionalisme",
    definition: "Pandangan epistemologis bahwa akal budi (reason) adalah sumber utama pengetahuan, dan bahwa ada pengetahuan yang dapat dicapai tanpa bantuan pengalaman indrawi.",
    description: "Rasionalisme (Descartes, Spinoza, Leibniz) berbeda dari empirisme. Kaum rasionalis meyakini adanya innate ideas (gagasan bawaan) dan kemampuan akal untuk mencapai kebenaran melalui deduksi."
  },
  {
    name: "Relativisme",
    definition: "Pandangan bahwa kebenaran, moralitas, atau nilai bergantung pada konteks budaya, individu, atau kerangka konseptual, dan tidak ada standar universal.",
    description: "Relativisme budaya menyatakan bahwa norma moral hanya dapat dipahami dalam konteks budayanya sendiri. Relativisme epistemik menyatakan bahwa tidak ada kebenaran objektif yang independen dari perspektif."
  },
  {
    name: "Silogisme",
    definition: "Bentuk penalaran deduktif yang terdiri dari dua premis dan satu kesimpulan, di mana kesimpulan secara logis mengikuti dari premis-premis tersebut.",
    description: "Contoh klasik: 'Semua manusia mortal. Socrates adalah manusia. Maka Socrates mortal.' Silogisme dikembangkan oleh Aristoteles dan menjadi dasar logika formal selama berabad-abad."
  },
  {
    name: "Skeptisisme",
    definition: "Pandangan epistemologis yang meragukan kemungkinan pengetahuan pasti, atau menunda penilaian terhadap klaim-klaim pengetahuan.",
    description: "Skeptisisme radikal (Pyrrho) menyatakan bahwa tidak ada yang dapat diketahui secara pasti. Skeptisisme metodologis (Descartes) menggunakan keraguan sebagai alat untuk mencapai kepastian. Skeptisisme ilmiah menuntut bukti empiris sebelum menerima klaim."
  },
  {
    name: "Stoikisme",
    definition: "Aliran filsafat Helenistik yang mengajarkan bahwa kebahagiaan dicapai dengan menerima takdir, mengendalikan emosi, dan hidup sesuai dengan alam serta akal budi.",
    description: "Stoikisme (Zeno, Epictetus, Marcus Aurelius) menekankan bahwa kita tidak dapat mengendalikan peristiwa eksternal, tetapi kita dapat mengendalikan respons kita terhadapnya. Virtue adalah satu-satunya kebaikan sejati."
  },
  {
    name: "Substansi",
    definition: "Dalam metafisika, entitas yang ada secara mandiri dan menjadi dasar bagi sifat-sifat atau perubahan-perubahan yang melekat padanya.",
    description: "Aristoteles membedakan substansi (ousia) dari aksiden. Descartes membedakan dua substansi: res cogitans (pikiran) dan res extensa (materi). Spinoza menyatakan hanya ada satu substansi, yaitu Tuhan atau Alam."
  },
  {
    name: "Teleologi",
    definition: "Pandangan bahwa fenomena alam atau tindakan manusia dijelaskan oleh tujuan atau akhir yang dituju (telos), bukan hanya oleh sebab-sebab efisien.",
    description: "Aristoteles menggunakan penjelasan teleologis (four causes) untuk memahami alam. Dalam filsafat modern, teleologi sering dikritik oleh ilmu alam yang menekankan kausalitas efisien, tetapi tetap relevan dalam etika dan filsafat biologi."
  },
  {
    name: "Utilitarianisme",
    definition: "Teori etika konsekuensialis yang menyatakan bahwa tindakan yang benar adalah tindakan yang menghasilkan kebahagiaan terbesar bagi jumlah orang terbanyak.",
    description: "Bentham dan Mill adalah tokoh utama utilitarianisme. Mill membedakan kualitas kebahagiaan (higher and lower pleasures). Kritik utama terhadap utilitarianisme adalah bahwa ia dapat membenarkan pengorbanan individu demi kebaikan mayoritas."
  },
  {
    name: "Verstehen",
    definition: "Metode pemahaman dalam ilmu sosial dan filsafat yang berusaha menangkap makna subjektif dari tindakan sosial dari sudut pandang pelakunya.",
    description: "Dikembangkan oleh Dilthey dan Weber, verstehen berbeda dari erklären (penjelasan kausal). Verstehen menekankan empati dan interpretasi untuk memahami mengapa individu bertindak sebagaimana mereka lakukan."
  }
];
