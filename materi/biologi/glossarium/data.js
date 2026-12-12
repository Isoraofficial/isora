var data = [
  {
    name: "Sel",
    definition: "Unit struktural dan fungsional terkecil penyusun makhluk hidup, tempat berlangsungnya seluruh reaksi kehidupan.",
    description: "Sel adalah unit dasar kehidupan — semua organisme tersusun dari satu atau lebih sel. Contoh: bakteri adalah organisme bersel tunggal (prokariotik), sedangkan manusia tersusun atas triliunan sel (eukariotik). Sel mengandung organel seperti nukleus, mitokondria, dan ribosom yang menjalankan fungsi spesifik. Teori sel menyatakan bahwa semua sel berasal dari sel sebelumnya (*omnis cellula ex cellula*)."
  },
  {
    name: "DNA",
    definition: "Asam deoksiribonukleat, polimer nukleotida beruntai ganda yang menyimpan informasi genetik makhluk hidup.",
    description: "DNA adalah molekul pembawa informasi hereditas. Strukturnya berupa heliks ganda dengan pasangan basa komplementer: adenine (A) berpasangan dengan timin (T), dan guanin (G) dengan sitosin (C). Urutan basa sepanjang DNA menentukan urutan asam amino protein. Contoh: genom manusia tersimpan dalam DNA sepanjang sekitar $3$ miliar pasangan basa."
  },
  {
    name: "RNA",
    definition: "Asam ribonukleat, polimer nukleotida beruntai tunggal yang berperan dalam ekspresi gen dan sintesis protein.",
    description: "RNA merupakan perantara antara DNA dan protein. Beberapa jenis RNA utama: mRNA (messenger RNA) membawa kode genetik dari DNA ke ribosom, tRNA (transfer RNA) membawa asam amino, dan rRNA (ribosomal RNA) menyusun ribosom. Berbeda dengan DNA, RNA menggunakan basa urasil (U) sebagai pengganti timin (T) dan gula ribosa sebagai pengganti deoksiribosa."
  },
  {
    name: "Protein",
    definition: "Makromolekul yang tersusun dari rantai asam amino yang dihubungkan oleh ikatan peptida.",
    description: "Protein menjalankan hampir semua fungsi kehidupan: sebagai enzim (katalis), struktur (kolagen, keratin), transport (hemoglobin), sinyal (hormon), dan pertahanan (antibodi). Asam amino penyusun protein berjumlah $20$ jenis. Urutan asam amino ditentukan oleh kode genetik dalam DNA. Struktur protein memiliki empat tingkat: primer, sekunder, tersier, dan kuartener."
  },
  {
    name: "Enzim",
    definition: "Protein yang berfungsi sebagai katalis biologis, mempercepat laju reaksi kimia dalam sel tanpa ikut berubah.",
    description: "Enzim bekerja dengan menurunkan energi aktivasi reaksi, sehingga reaksi berlangsung lebih cepat pada suhu tubuh normal. Enzim bersifat spesifik terhadap substratnya, seperti kunci dan gembok. Contoh: amilase memecah amilum menjadi maltosa, dan katalase menguraikan hidrogen peroksida menjadi air dan oksigen. Aktivitas enzim dipengaruhi suhu, pH, dan konsentrasi substrat."
  },
  {
    name: "Gen",
    definition: "Segmen DNA yang membawa informasi untuk sintesis satu protein atau satu molekul RNA fungsional.",
    description: "Gen adalah unit dasar pewarisan sifat. Setiap gen menempati lokus tertentu pada kromosom. Ekspresi gen melalui dua tahap: transkripsi (DNA → RNA) dan translasi (RNA → protein). Contoh: gen untuk hemoglobin tersusun atas beberapa ribu pasangan basa. Mutasi pada gen dapat menghasilkan protein yang tidak berfungsi atau berbeda."
  },
  {
    name: "Kromosom",
    definition: "Struktur berbentuk benang yang tersusun dari DNA dan protein histon, membawa gen dari generasi ke generasi.",
    description: "Kromosom terdapat di dalam nukleus sel eukariotik. Manusia memiliki $46$ kromosom ($23$ pasang): $22$ pasang autosom dan $1$ pasang kromosom seks (XX pada perempuan, XY pada laki-laki). Kromosom homolog membawa gen untuk sifat yang sama, meskipun bisa memiliki alel berbeda. Jumlah kromosom bersifat khas untuk setiap spesies."
  },
  {
    name: "Alel",
    definition: "Varian atau bentuk alternatif dari suatu gen yang menempati lokus yang sama pada kromosom homolog.",
    description: "Alel menentukan variasi sifat dalam suatu populasi. Contoh: gen untuk warna bunga memiliki alel merah (M) dan alel putih (m). Individu dengan alel MM atau mm disebut homozigot, sedangkan Mm disebut heterozigot. Alel dominan menutupi ekspresi alel resesif jika keduanya hadir bersamaan."
  },
  {
    name: "Genotipe",
    definition: "Susunan genetik suatu individu, yaitu kombinasi alel yang dimiliki untuk sifat tertentu.",
    description: "Genotipe adalah informasi genetik yang tidak selalu tampak dari luar. Contoh: individu dengan genotipe MM atau Mm sama-sama menampilkan bunga merah (fenotipe), tetapi berbeda genotipe. Genotipe ditulis dengan simbol huruf untuk menunjukkan alel yang dimiliki, misalnya AABB, AaBb, atau aabb."
  },
  {
    name: "Fenotipe",
    definition: "Sifat atau karakteristik yang tampak dari suatu individu sebagai hasil interaksi genotipe dengan lingkungan.",
    description: "Fenotipe adalah ekspresi fisik dari genotipe. Contoh: warna bunga, tinggi tubuh, warna mata, dan bentuk biji adalah fenotipe. Fenotipe tidak hanya ditentukan genotipe, tetapi juga lingkungan — misalnya tinggi tumbuhan dipengaruhi nutrisi dan cahaya. Dua individu dengan genotipe sama dapat memiliki fenotipe berbeda jika lingkungannya berbeda."
  },
  {
    name: "Mitosis",
    definition: "Pembelahan sel yang menghasilkan dua sel anakan dengan jumlah kromosom sama dengan sel induk (diploid).",
    description: "Mitosis terjadi pada sel somatik (sel tubuh) untuk pertumbuhan, perbaikan jaringan, dan regenerasi. Tahapannya: profase, metafase, anafase, dan telofase. Sebelum mitosis, DNA direplikasi pada fase S siklus sel. Hasil akhir: dua sel anakan identik dengan sel induk. Contoh: penyembuhan luka melibatkan mitosis sel kulit."
  },
  {
    name: "Meiosis",
    definition: "Pembelahan sel yang menghasilkan empat sel anakan dengan jumlah kromosom setengah dari sel induk (haploid).",
    description: "Meiosis terjadi pada pembentukan sel gamet (sel kelamin) untuk reproduksi seksual. Terdiri dari dua tahap: meiosis I (pemisahan kromosom homolog) dan meiosis II (pemisahan kromatid saudara). Hasil akhir: empat sel haploid yang berbeda secara genetik karena pindah silang dan pengelompokan bebas. Contoh: pembentukan sperma dan ovum pada manusia."
  },
  {
    name: "Reproduksi Seksual",
    definition: "Reproduksi yang melibatkan penggabungan dua sel gamet (jantan dan betina) untuk membentuk individu baru.",
    description: "Reproduksi seksual menghasilkan keturunan dengan kombinasi genetik yang unik karena penggabungan materi genetik dari dua induk. Prosesnya: peleburan gamet (fertilisasi) membentuk zigot diploid, lalu zigot berkembang menjadi individu baru. Keuntungannya: variasi genetik tinggi yang membantu adaptasi dan evolusi."
  },
  {
    name: "Reproduksi Aseksual",
    definition: "Reproduksi yang tidak melibatkan peleburan gamet, sehingga keturunan identik secara genetik dengan induk.",
    description: "Reproduksi aseksual terjadi melalui pembelahan, tunas, fragmentasi, atau pembentukan spora. Contoh: amoeba membelah diri, hydra bertunas, dan tumbuhan berkembang biak dengan stek atau cangkok. Hasilnya adalah klon (keturunan genetik identik) yang semuanya memiliki kerentanan yang sama terhadap penyakit dan perubahan lingkungan."
  },
  {
    name: "Metabolisme",
    definition: "Keseluruhan reaksi kimia yang terjadi di dalam sel makhluk hidup untuk mempertahankan kehidupan.",
    description: "Metabolisme terdiri dari dua proses berlawanan: katabolisme (memecah molekul besar menjadi kecil, melepaskan energi) dan anabolisme (membangun molekul besar dari kecil, membutuhkan energi). Enzim berperan penting dalam mengatur laju reaksi metabolisme. Contoh: pencernaan makanan (katabolisme) dan sintesis protein (anabolisme)."
  },
  {
    name: "Katabolisme",
    definition: "Proses metabolisme yang memecah molekul kompleks menjadi molekul sederhana dan melepaskan energi.",
    description: "Katabolisme adalah reaksi eksergonik (melepaskan energi) yang menghasilkan ATP. Contoh: respirasi seluler memecah glukosa menjadi CO₂ dan H₂O sambil menghasilkan ATP, dan pencernaan memecah amilum menjadi glukosa. Energi yang dilepaskan digunakan untuk menjalankan anabolisme dan aktivitas sel lainnya."
  },
  {
    name: "Anabolisme",
    definition: "Proses metabolisme yang membangun molekul kompleks dari molekul sederhana dan membutuhkan energi.",
    description: "Anabolisme adalah reaksi endergonik (membutuhkan energi). Contoh: fotosintesis membangun glukosa dari CO₂ dan H₂O menggunakan energi cahaya, dan sintesis protein dari asam amino. Energi untuk anabolisme berasal dari ATP yang dihasilkan oleh katabolisme."
  },
  {
    name: "Fotosintesis",
    definition: "Proses pembentukan senyawa organik (glukosa) dari CO₂ dan H₂O dengan bantuan energi cahaya dan klorofil.",
    description: "Fotosintesis terjadi pada tumbuhan, alga, dan bakteri fotosintetik. Reaksinya: $$6CO_2 + 6H_2O \\xrightarrow{cahaya, klorofil} C_6H_{12}O_6 + 6O_2$$. Berlangsung dalam dua tahap: reaksi terang (di membran tilakoid) menghasilkan ATP dan NADPH, dan siklus Calvin (di stroma) menghasilkan glukosa. Fotosintesis adalah sumber utama oksigen atmosfer dan dasar rantai makanan."
  },
  {
    name: "Respirasi Seluler",
    definition: "Proses pemecahan glukosa menjadi CO₂ dan H₂O untuk menghasilkan energi dalam bentuk ATP.",
    description: "Respirasi seluler terjadi pada semua makhluk hidup aerobik. Reaksinya: $$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{ATP}$$. Berlangsung dalam tiga tahap: glikolisis (sitoplasma), siklus Krebs (matriks mitokondria), dan transpor elektron (membran dalam mitokondria). Hasil akhirnya sekitar $30$–$38$ ATP per molekul glukosa."
  },
  {
    name: "ATP",
    definition: "Adenosin trifosfat, molekul pembawa energi utama dalam sel yang menyimpan energi pada ikatan fosfatnya.",
    description: "ATP terdiri dari basa adenine, gula ribosa, dan tiga gugus fosfat. Energi dilepaskan ketika ikatan fosfat terminal dihidrolisis menjadi ADP dan fosfat anorganik. ATP berfungsi sebagai 'mata uang energi' sel, digunakan untuk kontraksi otot, transport aktif, sintesis molekul, dan transmisi saraf."
  },
  {
    name: "Osmosis",
    definition: "Perpindahan molekul pelarut (air) melalui membran semipermeabel dari larutan berkonsentrasi rendah ke larutan berkonsentrasi tinggi.",
    description: "Osmosis adalah bentuk khusus difusi yang terjadi pada air. Contoh: akar tanaman menyerap air dari tanah melalui osmosis. Jika sel ditempatkan di larutan hipertonik (konsentrasi tinggi), air keluar dari sel dan sel mengerut (plasmolisis). Sebaliknya, di larutan hipotonik, air masuk ke sel dan sel mengembang (turgid)."
  },
  {
    name: "Difusi",
    definition: "Perpindahan partikel dari daerah berkonsentrasi tinggi ke daerah berkonsentrasi rendah tanpa memerlukan energi.",
    description: "Difusi adalah proses spontan yang terjadi karena gerak acak partikel. Contoh: penyebaran oksigen dari alveolus ke darah, dan bau parfum yang menyebar di ruangan. Difusi berlangsung lebih cepat pada suhu tinggi, gradien konsentrasi besar, dan jarak yang pendek. Difusi sederhana tidak memerlukan protein pembawa."
  },
  {
    name: "Transport Aktif",
    definition: "Perpindahan zat melalui membran sel dari konsentrasi rendah ke konsentrasi tinggi dengan bantuan energi dan protein pembawa.",
    description: "Transport aktif melawan gradien konsentrasi, sehingga membutuhkan energi ATP. Contoh: pompa natrium-kalium yang memindahkan Na⁺ keluar dan K⁺ masuk sel, serta penyerapan nutrisi di usus. Berbeda dengan difusi dan osmosis (transport pasif) yang tidak memerlukan energi."
  },
  {
    name: "Jaringan",
    definition: "Kumpulan sel dengan bentuk, struktur, dan fungsi yang sama yang bekerja bersama-sama.",
    description: "Jaringan adalah tingkat organisasi kehidupan di atas sel. Pada hewan, ada empat jenis jaringan utama: epitel (pelindung), ikat (penyangga), otot (gerak), dan saraf (sinyal). Pada tumbuhan, ada jaringan meristem (pertumbuhan), epidermis (pelindung), parenkim (pengisi), xilem (pengangkut air), dan floem (pengangkut nutrisi)."
  },
  {
    name: "Organ",
    definition: "Kumpulan beberapa jaringan berbeda yang bekerja sama menjalankan fungsi tertentu.",
    description: "Organ adalah tingkat organisasi kehidupan di atas jaringan. Contoh pada hewan: jantung (jaringan otot, ikat, saraf, epitel), paru-paru, ginjal, dan hati. Pada tumbuhan: akar, batang, daun, bunga, buah, dan biji. Setiap organ memiliki struktur khusus yang mendukung fungsinya."
  },
  {
    name: "Sistem Organ",
    definition: "Kumpulan organ yang bekerja sama untuk menjalankan fungsi tertentu dalam tubuh makhluk hidup.",
    description: "Sistem organ adalah tingkat organisasi kehidupan tertinggi sebelum individu. Pada manusia, ada sekitar $11$ sistem organ utama: pencernaan, pernapasan, peredaran darah, ekskresi, saraf, hormon, reproduksi, kerangka, otot, imun, dan integumen. Sistem organ bekerja bersama untuk menjaga homeostasis tubuh."
  },
  {
    name: "Homeostasis",
    definition: "Kemampuan tubuh mempertahankan kondisi internal yang stabil meskipun lingkungan eksternal berubah.",
    description: "Homeostasis menjaga suhu tubuh, pH darah, kadar gula, tekanan darah, dan keseimbangan air tetap dalam kisaran normal. Contoh: saat suhu tubuh naik, tubuh berkeringat untuk mendinginkan diri; saat suhu turun, tubuh menggigil untuk menghasilkan panas. Kegagalan homeostasis dapat menyebabkan penyakit."
  },
  {
    name: "Hormon",
    definition: "Senyawa kimia yang diproduksi kelenjar endokrin dan bekerja sebagai pembawa pesan untuk mengatur fungsi tubuh.",
    description: "Hormon diedarkan melalui darah menuju sel target yang memiliki reseptor spesifik. Contoh: insulin (menurunkan gula darah), adrenalin (meningkatkan denyut jantung saat stres), dan tiroksin (mengatur metabolisme). Hormon bekerja dalam jumlah sangat kecil tetapi memiliki efek besar pada tubuh."
  },
  {
    name: "Sistem Imun",
    definition: "Sistem pertahanan tubuh yang melindungi dari patogen seperti bakteri, virus, dan parasit.",
    description: "Sistem imun terdiri dari sistem imun bawaan (non-spesifik) dan sistem imun adaptif (spesifik). Komponen utamanya: kulit sebagai barier fisik, sel darah putih (makrofag, neutrofil, limfosit), dan organ limfoid (limpa, timus, kelenjar getah bening). Sistem imun juga berperan dalam deteksi sel kanker."
  },
  {
    name: "Antibodi",
    definition: "Protein imunoglobulin yang diproduksi sel B untuk mengenali dan mengikat antigen secara spesifik.",
    description: "Antibodi memiliki struktur berbentuk Y dengan dua situs pengikatan antigen yang sangat spesifik. Ketika antibodi mengikat antigen, ia dapat menetralkan patogen, menandai untuk dihancurkan sel imun, atau memicu respons komplemen. Tubuh dapat memproduksi antibodi baru untuk patogen yang belum pernah ditemui."
  },
  {
    name: "Antigen",
    definition: "Zat atau molekul asing yang dapat memicu respons imun dan dikenali oleh antibodi atau sel T.",
    description: "Antigen dapat berupa protein, polisakarida, atau lipid dari patogen. Contoh: protein spike pada virus SARS-CoV-2 adalah antigen utama. Sistem imun mengingat antigen spesifik setelah infeksi atau vaksinasi, sehingga respons berikutnya lebih cepat dan efektif."
  },
  {
    name: "Bakteri",
    definition: "Organisme prokariotik bersel tunggal yang tidak memiliki membran inti dan organel bermembran.",
    description: "Bakteri adalah mikroorganisme berukuran $1$–$5\\ \\mu\\text{m}$ dengan beragam bentuk (bulat, batang, spiral). Sebagian besar tidak berbahaya dan berperan penting dalam siklus nutrisi (dekomposer, pengikat nitrogen). Beberapa bersifat patogen dan menyebabkan penyakit seperti tuberkulosis, kolera, dan tetanus. Bakteri dapat dikendalikan dengan antibiotik."
  },
  {
    name: "Virus",
    definition: "Partikel infeksius aseluler yang tersusun dari materi genetik (DNA atau RNA) yang dibungkus kapsid protein.",
    description: "Virus tidak dapat bereproduksi sendiri dan harus menginfeksi sel hidup untuk memperbanyak diri. Ukurannya sangat kecil ($20$–$300$ nm), jauh lebih kecil dari bakteri. Contoh penyakit akibat virus: influenza, COVID-19, HIV/AIDS, dan hepatitis. Virus tidak dapat dibunuh dengan antibiotik — hanya dapat dicegah dengan vaksin atau dihambat dengan antivirus."
  },
  {
    name: "Fungi (Jamur)",
    definition: "Kelompok organisme eukariotik heterotrof yang menyerap nutrisi dari lingkungannya dan memiliki dinding sel dari kitin.",
    description: "Fungi mencakup ragi (uniseluler), jamur (multiseluler), dan kapang. Berbeda dengan tumbuhan, jamur tidak berfotosintesis dan memperoleh nutrisi dengan mensekresikan enzim ke substrat lalu menyerapnya. Contoh: ragi untuk fermentasi, jamur tiram sebagai makanan, dan jamur patogen seperti Candida albicans."
  },
  {
    name: "Protista",
    definition: "Kelompok kingdom eukariotik yang beragam, mencakup organisme uniseluler hingga multiseluler sederhana yang tidak masuk kingdom lain.",
    description: "Protista adalah kingdom yang sangat beragam, mencakup protozoa (seperti Amoeba dan Paramecium), alga (seperti Chlamydomonas), dan protozoa penyebab penyakit (seperti Plasmodium penyebab malaria). Sebagian protista berfotosintesis (mirip tumbuhan), sebagian heterotrof (mirip hewan), dan sebagian menyerap nutrisi (mirip jamur)."
  },
  {
    name: "Taksonomi",
    definition: "Ilmu tentang identifikasi, penamaan, dan klasifikasi makhluk hidup berdasarkan kesamaan ciri.",
    description: "Taksonomi mengelompokkan makhluk hidup dalam hierarki: Domain → Kingdom → Filum → Kelas → Ordo → Famili → Genus → Spesies. Sistem tata nama binomial (Linnaeus) menggunakan dua kata Latin: genus diawali huruf kapital, spesies huruf kecil, dicetak miring. Contoh: *Homo sapiens* untuk manusia."
  },
  {
    name: "Spesies",
    definition: "Kelompok populasi yang individu-individunya dapat saling kawin dan menghasilkan keturunan yang fertile.",
    description: "Spesies adalah unit dasar klasifikasi makhluk hidup. Anggota satu spesies berbagi gen pool yang sama dan dapat bertukar gen. Contoh: kuda dan keledai dapat kawin menghasilkan bagal, tetapi bagal mandul — sehingga kuda dan keledai adalah spesies berbeda. Spesies dapat terbentuk melalui isolasi geografis atau reproduksi."
  },
  {
    name: "Evolusi",
    definition: "Perubahan frekuensi alel dalam populasi dari generasi ke generasi dalam jangka waktu yang sangat lama.",
    description: "Evolusi menjelaskan keanekaragaman dan kesamaan makhluk hidup. Bukti evolusi meliputi fosil, homologi organ, embriologi, dan perbandingan DNA. Mekanisme evolusi utama: seleksi alam, mutasi, migrasi (gene flow), dan hanyutan genetik. Contoh: evolusi resistensi antibiotik pada bakteri dalam waktu beberapa tahun."
  },
  {
    name: "Seleksi Alam",
    definition: "Mekanisme evolusi di mana individu dengan sifat yang lebih adaptif memiliki peluang lebih besar untuk bertahan hidup dan bereproduksi.",
    description: "Seleksi alam adalah mekanisme utama evolusi yang dikemukakan Darwin dan Wallace. Individu dengan sifat menguntungkan dalam lingkungan tertentu lebih mungkin bertahan dan mewariskan sifatnya. Contoh: ngengat Biston betularia yang berwarna gelap lebih bertahan hidup di area industri berpolusi karena lebih tersamarkan."
  },
  {
    name: "Adaptasi",
    definition: "Ciri atau sifat yang meningkatkan kemampuan organisme untuk bertahan hidup dan bereproduksi di lingkungannya.",
    description: "Adaptasi dapat berupa struktural (misalnya bentuk paruh burung), fisiologis (misalnya kemampuan unta menyimpan air), atau perilaku (misalnya migrasi burung). Adaptasi merupakan hasil seleksi alam dalam jangka panjang. Organisme yang berhasil beradaptasi lebih mampu bersaing dan menghasilkan keturunan."
  },
  {
    name: "Ekosistem",
    definition: "Sistem ekologis yang terdiri dari komunitas makhluk hidup dan lingkungan abiotiknya yang saling berinteraksi.",
    description: "Ekosistem mencakup komponen biotik (produsen, konsumen, dekomposer) dan abiotik (cahaya, air, tanah, udara, suhu). Contoh: ekosistem sawah, hutan hujan, dan terumbu karang. Aliran energi dan siklus materi (karbon, nitrogen, air) berlangsung di dalam ekosistem. Ekosistem dapat terganggu oleh aktivitas manusia."
  },
  {
    name: "Rantai Makanan",
    definition: "Urutan perpindahan energi dari organisme satu ke organisme lain melalui aktivitas makan-dimakan.",
    description: "Rantai makanan dimulai dari produsen (tumbuhan hijau) yang menghasilkan energi dari fotosintesis, lalu konsumen primer (herbivora), konsumen sekunder (karnivora kecil), konsumen tersier (karnivora besar), dan dekomposer. Contoh: rumput → belalang → katak → ular → elang. Jaring-jaring makanan adalah kumpulan rantai makanan yang saling terhubung."
  },
  {
    name: "Simbiosis",
    definition: "Hubungan erat dan berkelanjutan antara dua organisme berbeda spesies yang hidup bersama.",
    description: "Simbiosis dikelompokkan menjadi tiga: mutualisme (keduanya untung, contoh: bakteri Rhizobium dengan tanaman polong), komensalisme (satu untung, satu netral, contoh: anggrek di pohon), dan parasitisme (satu untung, satu rugi, contoh: cacing usus pada manusia). Simbiosis memainkan peran besar dalam ekosistem."
  },
  {
    name: "Populasi",
    definition: "Kelompok individu dari satu spesies yang hidup di wilayah geografis yang sama pada waktu yang sama.",
    description: "Populasi adalah unit dasar dalam ekologi. Karakteristik populasi meliputi: kepadatan, distribusi, laju kelahiran, laju kematian, dan struktur umur. Contoh: populasi gajah di Taman Nasional Way Kambas, dan populasi manusia di Jawa. Populasi dapat tumbuh atau menyusut tergantung sumber daya dan interaksi ekologis."
  },
  {
    name: "Komunitas",
    definition: "Kumpulan berbagai populasi spesies berbeda yang hidup bersama di suatu wilayah pada waktu yang sama.",
    description: "Komunitas adalah tingkat organisasi ekologi di atas populasi. Komunitas mencakup semua makhluk hidup (tumbuhan, hewan, mikroorganisme) di suatu area, serta interaksi antarspesies di dalamnya (predasi, simbiosis, kompetisi). Contoh: komunitas terumbu karang terdiri dari karang, ikan, alga, dan invertebrata."
  },
  {
    name: "Bioma",
    definition: "Komunitas ekologi besar yang terbentuk oleh iklim dan vegetasi dominan di wilayah geografis yang luas.",
    description: "Bioma adalah ekosistem besar dengan ciri iklim dan organisme khas. Contoh bioma darat: hutan hujan tropis, gurun, padang rumput, hutan gugur, taiga, dan tundra. Contoh bioma air: air tawar (sungai, danau) dan air laut (terumbu karang, laut dalam). Bioma sangat dipengaruhi suhu dan curah hujan."
  },
  {
    name: "Keanekaragaman Hayati",
    definition: "Variasi makhluk hidup di seluruh tingkat organisasi, mulai dari gen, spesies, hingga ekosistem.",
    description: "Keanekaragaman hayati (biodiversitas) mencakup tiga tingkat: keragaman genetik (variasi alel dalam populasi), keragaman spesies (jumlah spesies berbeda di suatu area), dan keragaman ekosistem (variasi habitat dan ekosistem). Indonesia dikenal sebagai salah satu negara megabiodiversitas karena memiliki sekitar $17\\%$ spesies dunia."
  },
  {
    name: "Mutasi",
    definition: "Perubahan permanen pada urutan basa DNA yang dapat terjadi secara alami maupun akibat faktor eksternal.",
    description: "Mutasi dapat berupa substitusi (penukaran basa), insersi (penambahan basa), atau delesi (penghilangan basa). Mutasi dapat bersifat menguntungkan, merugikan, atau netral. Contoh: mutasi pada gen hemoglobin menyebabkan penyakit anemia sel sabit, sedangkan mutasi pada virus SARS-CoV-2 menghasilkan varian baru yang lebih menular."
  },
  {
    name: "Bioteknologi",
    definition: "Pemanfaatan makhluk hidup atau komponennya untuk menghasilkan produk atau jasa yang bermanfaat bagi manusia.",
    description: "Bioteknologi mencakup teknik fermentasi (yoghurt, tempe, bir), produksi antibiotik (penisilin dari jamur), dan bioteknologi modern berbasis DNA rekombinan. Contoh: produksi insulin manusia dengan bakteri *E. coli* yang telah disisipi gen insulin. Bioteknologi berperan besar dalam bidang kesehatan, pertanian, dan lingkungan."
  },
  {
    name: "Rekayasa Genetika",
    definition: "Manipulasi materi genetik suatu organisme dengan cara menyisipkan, menghapus, atau memodifikasi gen tertentu.",
    description: "Rekayasa genetika menggunakan teknik DNA rekombinan dan CRISPR-Cas9 untuk mengubah sifat organisme. Contoh: tanaman transgenik tahan hama, bakteri penghasil insulin, dan terapi gen untuk penyakit genetik. Teknik ini menimbulkan pertanyaan etis tentang penggunaan dan dampaknya terhadap lingkungan dan kesehatan."
  }
];
