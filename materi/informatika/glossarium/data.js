var data = [
  {
    name: "Algoritma",
    definition: "Urutan langkah-langkah logis dan sistematis yang terbatas untuk menyelesaikan suatu masalah atau mencapai tujuan tertentu.",
    description: "Algoritma harus memiliki lima ciri: keterhinggaan (berhenti setelah sejumlah langkah), kepastian (setiap langkah jelas), masukan, keluaran, dan efektivitas. Contoh klasik: algoritma Euclidean untuk mencari FPB, atau algoritma pengurutan bubble sort. Algoritma adalah fondasi dari seluruh ilmu komputer — program komputer pada dasarnya adalah implementasi algoritma dalam bahasa pemrograman."
  },
  {
    name: "Struktur Data",
    definition: "Cara mengorganisasi dan menyimpan data dalam komputer agar dapat diakses dan dimanipulasi secara efisien.",
    description: "Struktur data menentukan kompleksitas waktu dan ruang dari operasi seperti pencarian, penyisipan, dan penghapusan. Contoh struktur data linear: array, linked list, stack, queue. Contoh non-linear: tree, graph, hash table. Pemilihan struktur data yang tepat sangat memengaruhi performa algoritma."
  },
  {
    name: "Array",
    definition: "Struktur data yang menyimpan kumpulan elemen dengan tipe yang sama dalam lokasi memori yang berurutan.",
    description: "Array mengizinkan akses elemen berdasarkan indeks dalam waktu konstan $O(1)$, tetapi penyisipan atau penghapusan di tengah membutuhkan pergeseran elemen dengan kompleksitas $O(n)$. Array berdimensi satu disebut vektor, dua dimensi disebut matriks. Array adalah struktur data paling dasar di hampir semua bahasa pemrograman."
  },
  {
    name: "Linked List",
    definition: "Struktur data linear yang terdiri dari simpul-simpul (node) yang saling terhubung melalui pointer, di mana setiap simpul menyimpan data dan referensi ke simpul berikutnya.",
    description: "Berbeda dengan array, elemen linked list tidak harus berurutan di memori. Penyisipan dan penghapusan di awal list berjalan dalam $O(1)$, tetapi akses ke elemen ke-$n$ membutuhkan $O(n)$. Variannya meliputi singly linked list, doubly linked list, dan circular linked list."
  },
  {
    name: "Stack",
    definition: "Struktur data linear yang mengikuti prinsip LIFO (Last In First Out): elemen terakhir yang dimasukkan adalah elemen pertama yang dikeluarkan.",
    description: "Operasi utama pada stack adalah push (menambah elemen) dan pop (mengambil elemen). Stack digunakan pada evaluasi ekspresi aritmetika, pemanggilan fungsi (call stack), fitur undo/redo, dan algoritma DFS (Depth-First Search)."
  },
  {
    name: "Queue",
    definition: "Struktur data linear yang mengikuti prinsip FIFO (First In First Out): elemen pertama yang dimasukkan adalah elemen pertama yang dikeluarkan.",
    description: "Operasi utama pada queue adalah enqueue (menambah di belakang) dan dequeue (mengambil dari depan). Queue digunakan pada penjadwalan proses sistem operasi, antrean printer, buffer data, dan algoritma BFS (Breadth-First Search). Variannya meliputi priority queue dan circular queue."
  },
  {
    name: "Hash Table",
    definition: "Struktur data yang memetakan kunci (key) ke nilai (value) menggunakan fungsi hash, memungkinkan pencarian, penyisipan, dan penghapusan rata-rata dalam waktu $O(1)$.",
    description: "Fungsi hash mengubah kunci menjadi indeks array. Ketika dua kunci berbeda menghasilkan indeks yang sama, terjadi kolisi (collision), yang ditangani dengan teknik chaining atau open addressing. Hash table adalah fondasi dari dictionary di Python, HashMap di Java, dan object di JavaScript."
  },
  {
    name: "Tree",
    definition: "Struktur data non-linear hierarkis yang terdiri dari simpul-simpul yang terhubung oleh sisi (edge), dengan satu simpul akar (root) dan tidak ada siklus.",
    description: "Setiap simpul dalam tree dapat memiliki nol atau lebih anak (child), kecuali akar yang tidak memiliki induk. Contoh: binary tree (setiap simpul maksimal dua anak), binary search tree (BST), AVL tree, dan B-tree. Tree digunakan pada sistem file, DOM HTML, dan indeks database."
  },
  {
    name: "Graph",
    definition: "Struktur data non-linear yang terdiri dari himpunan simpul (vertex) dan himpunan sisi (edge) yang menghubungkan pasangan simpul.",
    description: "Graph dapat berarah (directed) atau tidak berarah (undirected), berbobot (weighted) atau tidak berbobot. Representasi umum: adjacency matrix dan adjacency list. Graph digunakan untuk memodelkan jejaring sosial, peta jalan, dan jaringan komputer. Algoritma penting meliputi Dijkstra, BFS, dan DFS."
  },
  {
    name: "Kompleksitas Waktu",
    definition: "Ukuran seberapa cepat waktu eksekusi algoritma bertambah ketika ukuran masukan bertambah, dinyatakan dengan notasi Big-O.",
    description: "Kompleksitas waktu umum dari yang terbaik: $O(1)$ konstan, $O(\\log n)$ logaritmik, $O(n)$ linear, $O(n \\log n)$, $O(n^2)$ kuadratik, $O(2^n)$ eksponensial. Analisis Big-O berfokus pada laju pertumbuhan, mengabaikan konstanta dan suku orde rendah. Contoh: binary search $O(\\log n)$, bubble sort $O(n^2)$."
  },
  {
    name: "Kompleksitas Ruang",
    definition: "Ukuran seberapa banyak memori tambahan yang dibutuhkan algoritma seiring bertambahnya ukuran masukan, dinyatakan dengan notasi Big-O.",
    description: "Algoritma sorting seperti merge sort membutuhkan $O(n)$ ruang tambahan, sedangkan bubble sort dan insertion sort hanya $O(1)$ (in-place). Kompleksitas ruang penting untuk aplikasi dengan memori terbatas seperti sistem tertanam dan perangkat mobile."
  },
  {
    name: "Notasi Big-O",
    definition: "Notasi matematis untuk menggambarkan batas atas laju pertumbuhan fungsi, umumnya digunakan untuk menyatakan kompleksitas waktu atau ruang algoritma.",
    description: "Big-O ditulis $f(n) = O(g(n))$ jika terdapat konstanta positif $c$ dan $n_0$ sehingga $f(n) \\leq c \\cdot g(n)$ untuk semua $n \\geq n_0$. Notasi terkait: Big-Omega ($\\Omega$) untuk batas bawah, Big-Theta ($\\Theta$) untuk batas ketat, dan little-o untuk batas atas yang tidak ketat."
  },
  {
    name: "Rekursi",
    definition: "Teknik pemrograman di mana sebuah fungsi memanggil dirinya sendiri untuk menyelesaikan sub-masalah yang lebih kecil dari masalah yang sama.",
    description: "Rekursi memerlukan dua komponen: base case (kondisi berhenti) dan recursive case (pemanggilan diri). Contoh klasik: faktorial, Fibonacci, dan traversal pohon. Risiko rekursi tanpa base case yang tepat adalah stack overflow. Setiap rekursi dapat diubah menjadi iterasi menggunakan stack eksplisit."
  },
  {
    name: "Divide and Conquer",
    definition: "Strategi algoritma yang memecah masalah besar menjadi sub-masalah yang lebih kecil, menyelesaikan sub-masalah secara rekursif, lalu menggabungkan hasilnya.",
    description: "Contoh algoritma divide and conquer: merge sort, quicksort, binary search, dan algoritma Strassen untuk perkalian matriks. Kompleksitasnya biasanya dianalisis dengan relasi rekurensi menggunakan Master Theorem."
  },
  {
    name: "Dynamic Programming",
    definition: "Teknik algoritma yang menyelesaikan masalah kompleks dengan memecahnya menjadi sub-masalah yang tumpang tindih (overlapping), menyimpan hasil sub-masalah untuk menghindari perhitungan ulang.",
    description: "DP memerlukan dua sifat: optimal substructure (solusi optimal dari sub-masalah membentuk solusi optimal keseluruhan) dan overlapping subproblems. Pendekatan: memoization (top-down) dan tabulation (bottom-up). Contoh: Fibonacci, longest common subsequence, dan knapsack problem."
  },
  {
    name: "Greedy Algorithm",
    definition: "Strategi algoritma yang membuat pilihan optimal secara lokal pada setiap langkah, berharap mencapai solusi optimal global.",
    description: "Greedy tidak selalu menghasilkan solusi optimal, tetapi efisien untuk masalah dengan sifat greedy-choice property dan optimal substructure. Contoh: algoritma Dijkstra (shortest path), Huffman coding (kompresi), dan Kruskal/Prim (minimum spanning tree)."
  },
  {
    name: "Sorting",
    definition: "Proses menyusun elemen-elemen data dalam urutan tertentu (menaik atau menurun) berdasarkan kriteria pembanding.",
    description: "Algoritma sorting umum: bubble sort, insertion sort, selection sort (semua $O(n^2)$), merge sort dan heap sort ($O(n \\log n)$), quicksort (rata-rata $O(n \\log n)$). Algoritma berbasis perbandingan tidak dapat lebih cepat dari $\\Omega(n \\log n)$, tetapi counting sort dan radix sort dapat mencapai $O(n)$ untuk kasus khusus."
  },
  {
    name: "Searching",
    definition: "Proses menemukan lokasi atau keberadaan suatu elemen tertentu dalam kumpulan data.",
    description: "Linear search mencari elemen satu per satu dengan kompleksitas $O(n)$ dan tidak memerlukan data terurut. Binary search hanya bekerja pada data terurut dan berjalan dalam $O(\\log n)$. Hashing memungkinkan pencarian dalam $O(1)$ rata-rata. Struktur tree seimbang seperti BST dan B-tree juga mendukung pencarian efisien."
  },
  {
    name: "Binary Search",
    definition: "Algoritma pencarian pada array terurut yang berulang kali membagi dua ruang pencarian hingga elemen ditemukan atau tidak ada.",
    description: "Binary search membandingkan elemen target dengan elemen tengah; jika target lebih kecil, cari di setengah kiri; jika lebih besar, cari di setengah kanan. Kompleksitas waktu $O(\\log n)$. Prasyarat utama: data harus terurut. Efisien untuk data besar, tetapi memerlukan pengurutan awal jika data belum terurut."
  },
  {
    name: "Bahasa Pemrograman",
    definition: "Sistem notasi formal untuk menulis instruksi yang dapat dieksekusi oleh komputer.",
    description: "Bahasa pemrograman dibedakan berdasarkan tingkat abstraksi: bahasa tingkat rendah (assembly), tingkat menengah (C, C++), dan tingkat tinggi (Python, Java, JavaScript). Berdasarkan paradigma: prosedural, berorientasi objek, fungsional, dan logika. Bahasa pemrograman modern biasanya mendukung multi-paradigma."
  },
  {
    name: "Variabel",
    definition: "Nama simbolik yang merujuk pada lokasi memori yang menyimpan nilai yang dapat berubah selama eksekusi program.",
    description: "Variabel memiliki nama, tipe data, dan nilai. Pada bahasa statis seperti C dan Java, tipe variabel ditentukan saat kompilasi. Pada bahasa dinamis seperti Python dan JavaScript, tipe ditentukan saat runtime. Variabel memungkinkan program menyimpan, mengubah, dan mengakses data sepanjang eksekusi."
  },
  {
    name: "Tipe Data",
    definition: "Klasifikasi nilai yang menentukan jenis operasi yang dapat dilakukan dan cara nilai disimpan dalam memori.",
    description: "Tipe data primitif umum: integer (bilangan bulat), float/double (bilangan desimal), char (karakter), boolean (benar/salah). Tipe data komposit: array, struct, class, dan union. Bahasa statically-typed memeriksa tipe saat kompilasi, sedangkan dynamically-typed memeriksa saat runtime."
  },
  {
    name: "Fungsi (Function)",
    definition: "Blok kode yang dirancang untuk melakukan tugas tertentu, dapat dipanggil berulang kali dengan parameter yang berbeda.",
    description: "Fungsi membantu modularitas, reusability, dan abstraksi program. Fungsi menerima input (parameter/argumen) dan mengembalikan output (return value). Pada bahasa berorientasi objek, fungsi di dalam kelas disebut method. Fungsi murni (pure function) tidak memiliki efek samping dan selalu menghasilkan output yang sama untuk input yang sama."
  },
  {
    name: "Objek",
    definition: "Entitas dalam pemrograman berorientasi objek yang menggabungkan data (atribut/properti) dan perilaku (method) dalam satu unit.",
    description: "Objek adalah instance dari kelas (class). Contoh: objek mobil memiliki atribut seperti warna, merek, dan kecepatan, serta method seperti maju() dan berhenti(). Objek mendukung enkapsulasi, di mana detail internal disembunyikan dan hanya antarmuka publik yang dapat diakses."
  },
  {
    name: "Class",
    definition: "Blueprint atau cetak biru untuk membuat objek, mendefinisikan atribut dan method yang akan dimiliki oleh objek tersebut.",
    description: "Class adalah konsep dasar pemrograman berorientasi objek. Class mendefinisikan struktur data dan perilaku, sedangkan objek adalah instance konkret dari class tersebut. Class mendukung inheritance (pewarisan), polymorphism, dan encapsulation. Contoh: class Mamalia dengan atribut umur dan method bernapas()."
  },
  {
    name: "Inheritance",
    definition: "Mekanisme dalam pemrograman berorientasi objek di mana sebuah class (subclass) mewarisi atribut dan method dari class lain (superclass).",
    description: "Inheritance memungkinkan reuse kode dan hierarki class. Subclass dapat menambahkan atribut/method baru atau mengoverride method dari superclass. Contoh: class Kucing mewarisi class Hewan. Inheritance dapat menciptakan masalah jika hierarki menjadi terlalu dalam atau jika digunakan untuk hal yang tidak tepat (favor composition over inheritance)."
  },
  {
    name: "Polymorphism",
    definition: "Kemampuan objek dari berbagai class untuk merespons method yang sama dengan cara yang berbeda-beda.",
    description: "Polymorphism memungkinkan satu antarmuka untuk berbagai tipe. Contoh: method speak() pada class Anjing menghasilkan 'Guk', sedangkan pada class Kucing menghasilkan 'Meong'. Polymorphism dapat dicapai melalui method overriding (subclass mengganti implementasi) atau method overloading (method dengan nama sama tetapi parameter berbeda)."
  },
  {
    name: "Encapsulation",
    definition: "Prinsip pemrograman berorientasi objek yang menyembunyikan detail internal objek dan hanya mengekspos antarmuka publik yang diperlukan.",
    description: "Encapsulation melindungi data dari akses langsung yang tidak sah dan memudahkan pemeliharaan kode. Diimplementasikan dengan access modifier: private (hanya dalam class), protected (class dan subclass), public (semua). Contoh: atribut saldo pada class RekeningBank bersifat private, hanya dapat diubah melalui method setor() dan tarik()."
  },
  {
    name: "Abstraction",
    definition: "Prinsip menyembunyikan detail implementasi yang kompleks dan hanya menampilkan fitur esensial kepada pengguna.",
    description: "Abstraction memungkinkan pengembang bekerja pada tingkat konseptual tanpa perlu memahami detail internal. Contoh: pengemudi mobil tidak perlu tahu cara kerja mesin, cukup tahu cara menggunakan setir dan pedal. Diimplementasikan melalui abstract class dan interface. Abstraction berbeda dari encapsulation — abstraction menyembunyikan kompleksitas, encapsulation menyembunyikan data."
  },
  {
    name: "Interface",
    definition: "Kontrak atau perjanjian yang mendefinisikan sekumpulan method yang harus diimplementasikan oleh class yang menggunakannya, tanpa menyediakan implementasi body.",
    description: "Interface memungkinkan polymorphism tanpa inheritance. Di Java, class dapat mengimplementasikan multiple interface. Di Go dan bahasa modern lainnya, interface bersifat implisit (duck typing). Interface mendukung prinsip desain dependency inversion dan testability."
  },
  {
    name: "Compiler",
    definition: "Program yang menerjemahkan kode sumber yang ditulis dalam bahasa pemrograman tingkat tinggi menjadi kode mesin atau bytecode yang dapat dieksekusi komputer.",
    description: "Compiler melakukan analisis leksikal, sintaksis, semantik, optimasi, dan generasi kode. Contoh: GCC (C/C++), javac (Java), dan TypeScript compiler. Berbeda dengan interpreter yang mengeksekusi kode baris per baris, compiler menerjemahkan seluruh program sebelum eksekusi."
  },
  {
    name: "Interpreter",
    definition: "Program yang mengeksekusi kode sumber langsung baris per baris tanpa menerjemahkan seluruh program terlebih dahulu.",
    description: "Interpreter lebih fleksibel untuk pengembangan cepat dan prototyping, tetapi umumnya lebih lambat daripada compiled code. Contoh: Python interpreter (CPython), Ruby, dan JavaScript engine (V8). Banyak bahasa modern menggunakan kombinasi compiler dan interpreter, seperti Java (compile ke bytecode, eksekusi di JVM)."
  },
  {
    name: "Sintaks",
    definition: "Aturan tata bahasa yang menentukan bagaimana kode program harus ditulis agar valid dan dapat dipahami oleh compiler atau interpreter.",
    description: "Sintaks mencakup aturan penulisan variabel, ekspresi, statement, dan struktur kontrol. Kesalahan sintaks (syntax error) mencegah program dijalankan. Contoh: di Python, indentasi adalah bagian dari sintaks; di C, setiap statement harus diakhiri titik koma."
  },
  {
    name: "Semantik",
    definition: "Makna atau arti dari kode program yang valid secara sintaksis — apa yang dilakukan program ketika dieksekusi.",
    description: "Kode dapat valid secara sintaksis tetapi salah secara semantik. Contoh: `x = y + z` valid secara sintaksis, tetapi jika variabel y atau z belum didefinisikan, maka terjadi kesalahan semantik. Semantik menentukan perilaku program saat runtime."
  },
  {
    name: "Debugging",
    definition: "Proses menemukan, menganalisis, dan memperbaiki kesalahan (bug) dalam kode program.",
    description: "Teknik debugging meliputi: membaca log, menambahkan print statement, menggunakan debugger (breakpoint, step-through), unit testing, dan rubber duck debugging. Bug dapat berupa syntax error, runtime error, atau logical error. Alat seperti GDB, Chrome DevTools, dan IDE modern sangat mempermudah debugging."
  },
  {
    name: "Bug",
    definition: "Kesalahan atau cacat dalam kode program yang menyebabkan perilaku tidak sesuai dengan yang diharapkan.",
    description: "Istilah 'bug' populer setelah insiden ngengat yang terjebak di relay komputer Mark II pada 1947. Bug dapat berupa kesalahan logika, kesalahan tipe, kesalahan batas (off-by-one), race condition, atau memory leak. Bug yang ditemukan setelah rilis dapat menimbulkan kerugian besar."
  },
  {
    name: "Refactoring",
    definition: "Proses mengubah struktur internal kode tanpa mengubah perilaku eksternalnya, dengan tujuan meningkatkan keterbacaan, maintainability, atau performa.",
    description: "Refactoring penting untuk menjaga kualitas kode dalam jangka panjang. Teknik refactoring meliputi: extract method, rename variable, replace conditional with polymorphism, dan remove duplication. Refactoring biasanya dilakukan bersamaan dengan test otomatis untuk memastikan perilaku tidak berubah."
  },
  {
    name: "Version Control",
    definition: "Sistem yang mencatat perubahan pada file atau kumpulan file sepanjang waktu, memungkinkan pengembang untuk kembali ke versi sebelumnya.",
    description: "Version control memungkinkan kolaborasi tim, tracking perubahan, dan rollback. Sistem terdistribusi seperti Git menyimpan seluruh riwayat di setiap klien, sedangkan sistem terpusat seperti SVN bergantung pada server. Git adalah standar industri saat ini."
  },
  {
    name: "Git",
    definition: "Sistem version control terdistribusi yang dikembangkan Linus Torvalds pada 2005, kini menjadi standar industri pengembangan perangkat lunak.",
    description: "Git menyimpan snapshot proyek sebagai commit, memungkinkan branching, merging, dan history tracking. Platform seperti GitHub, GitLab, dan Bitbucket menyediakan hosting repositori Git. Perintah dasar: git init, git add, git commit, git push, git pull, git branch, git merge."
  },
  {
    name: "Repository",
    definition: "Lokasi penyimpanan kode sumber dan riwayat perubahannya dalam sistem version control.",
    description: "Repositori dapat bersifat lokal (di komputer pengembang) atau remote (di server seperti GitHub). Repositori berisi seluruh riwayat commit, branch, dan tag. Repositori publik dapat diakses siapa saja, sedangkan repositori privat hanya untuk pengguna tertentu."
  },
  {
    name: "Branch",
    definition: "Cabang independen dari riwayat pengembangan dalam sistem version control, memungkinkan pengembangan paralel tanpa mengganggu branch utama.",
    description: "Branch memungkinkan pengembang bekerja pada fitur baru, perbaikan bug, atau eksperimen secara terpisah. Setelah selesai, branch dapat digabungkan (merge) ke branch utama (biasanya main atau master). Git memungkinkan branching dan merging yang sangat cepat."
  },
  {
    name: "Merge",
    definition: "Proses menggabungkan perubahan dari satu branch ke branch lain dalam sistem version control.",
    description: "Merge dapat berjalan otomatis jika tidak ada konflik, atau memerlukan penyelesaian manual jika dua branch mengubah baris yang sama. Konflik merge ditandai di file dan harus diselesaikan pengembang. Teknik terkait: rebase, cherry-pick, dan squash merge."
  },
  {
    name: "Sistem Operasi",
    definition: "Perangkat lunak sistem yang mengelola perangkat keras komputer dan menyediakan layanan bagi program aplikasi.",
    description: "Sistem operasi menangani manajemen proses, memori, file, perangkat I/O, dan keamanan. Contoh: Windows, Linux, macOS, Android, iOS. Sistem operasi dapat berupa single-user (MS-DOS) atau multi-user (Unix), single-tasking atau multitasking, dan mendukung antarmuka CLI atau GUI."
  },
  {
    name: "Proses",
    definition: "Program yang sedang dieksekusi, memiliki state (status), ruang alamat memori, dan sumber daya sistem yang dialokasikan oleh sistem operasi.",
    description: "Proses berbeda dari program (yang bersifat pasif). Setiap proses memiliki Process Control Block (PCB) yang menyimpan informasi seperti PID, state (running, ready, waiting), register, dan memori. Proses dapat membuat proses lain (fork pada Unix) dan berkomunikasi melalui IPC."
  },
  {
    name: "Thread",
    definition: "Unit eksekusi terkecil dalam suatu proses, berbagi ruang alamat memori dengan thread lain dalam proses yang sama.",
    description: "Thread memungkinkan konkurensi dalam satu proses — beberapa thread dapat berjalan paralel di CPU multicore. Karena berbagi memori, thread lebih ringan daripada proses tetapi memerlukan sinkronisasi (mutex, semaphore) untuk mencegah race condition. Contoh: browser menggunakan thread terpisah untuk rendering, JavaScript engine, dan network."
  },
  {
    name: "Deadlock",
    definition: "Kondisi di mana dua atau lebih proses saling menunggu sumber daya yang dipegang oleh proses lain, sehingga tidak ada yang dapat melanjutkan eksekusi.",
    description: "Deadlock terjadi jika empat kondisi terpenuhi bersamaan (Coffman conditions): mutual exclusion, hold and wait, no preemption, dan circular wait. Pencegahan dapat dilakukan dengan resource ordering, timeout, atau deteksi dan pemulihan. Contoh klasik: dua filsuf yang saling menunggu sumpit di filosofi makan malam."
  },
  {
    name: "Sinkronisasi",
    definition: "Mekanisme untuk mengoordinasikan akses bersamaan ke sumber daya bersama oleh beberapa thread atau proses agar data tetap konsisten.",
    description: "Alat sinkronisasi meliputi mutex (mutual exclusion), semaphore, monitor, dan condition variable. Sinkronisasi mencegah race condition dan data corruption. Namun, penggunaan berlebihan dapat menyebabkan overhead dan deadlock."
  },
  {
    name: "Race Condition",
    definition: "Kondisi di mana hasil eksekusi program bergantung pada urutan atau timing akses thread yang tidak dapat diprediksi terhadap sumber daya bersama.",
    description: "Race condition terjadi ketika dua atau lebih thread mengakses dan memodifikasi data bersama secara bersamaan tanpa sinkronisasi. Contoh: dua thread menambah saldo rekening secara bersamaan dapat menghasilkan nilai yang salah. Diperbaiki dengan mutex, atomic operation, atau pemrograman lock-free."
  },
  {
    name: "Memori Virtual",
    definition: "Teknik sistem operasi yang memberikan setiap proses ruang alamat memori abstrak yang terpisah dari memori fisik sebenarnya.",
    description: "Memori virtual memungkinkan program lebih besar dari memori fisik, isolasi antar proses, dan proteksi memori. Diimplementasikan dengan page table yang memetakan alamat virtual ke alamat fisik. Ketika halaman tidak ada di memori, terjadi page fault dan sistem memuatnya dari disk."
  },
  {
    name: "Kernel",
    definition: "Inti dari sistem operasi yang memiliki akses penuh ke perangkat keras dan bertanggung jawab atas manajemen sumber daya tingkat rendah.",
    description: "Kernel menangani penjadwalan proses, manajemen memori, sistem file, dan komunikasi antar perangkat. Arsitektur kernel: monolithic (Linux), microkernel (MINIX), hybrid (Windows, macOS). Kernel berjalan di mode supervisor (ring 0) sementara aplikasi di mode pengguna (ring 3)."
  },
  {
    name: "Shell",
    definition: "Antarmuka baris perintah (CLI) yang memungkinkan pengguna berinteraksi dengan sistem operasi melalui perintah teks.",
    description: "Shell membaca perintah, menerjemahkannya, dan meminta kernel untuk mengeksekusi. Contoh: Bash (Linux/macOS), Zsh, PowerShell (Windows), Fish. Shell juga merupakan bahasa pemrograman skrip yang mendukung variabel, loop, dan fungsi untuk automasi tugas."
  },
  {
    name: "Jaringan Komputer",
    definition: "Kumpulan komputer dan perangkat lain yang saling terhubung untuk berbagi sumber daya, data, dan komunikasi.",
    description: "Jaringan dapat diklasifikasikan berdasarkan jangkauan: PAN (Personal), LAN (Local), MAN (Metropolitan), WAN (Wide). Topologi: star, mesh, bus, ring. Protokol utama: TCP/IP. Jaringan memungkinkan kolaborasi, akses data, dan komunikasi global."
  },
  {
    name: "Protokol",
    definition: "Seperangkat aturan dan konvensi yang mengatur komunikasi antar perangkat dalam jaringan komputer.",
    description: "Protokol mendefinisikan format pesan, urutan pertukaran, dan penanganan kesalahan. Contoh: HTTP (web), TCP (transport), IP (routing), DNS (nama domain), SMTP (email), dan WebSocket (komunikasi real-time). Protokol biasanya diorganisir dalam lapisan (OSI atau TCP/IP model)."
  },
  {
    name: "TCP/IP",
    definition: "Kumpulan protokol inti yang menjadi fondasi komunikasi internet, terdiri dari Transmission Control Protocol (TCP) dan Internet Protocol (IP).",
    description: "IP menangani pengalamatan dan routing paket antar jaringan, sedangkan TCP menjamin pengiriman data yang andal, berurutan, dan bebas error. TCP/IP memiliki empat lapisan: Network Access, Internet, Transport, dan Application. TCP/IP adalah standar de-facto komunikasi internet."
  },
  {
    name: "HTTP",
    definition: "HyperText Transfer Protocol, protokol aplikasi untuk mentransfer data di World Wide Web, terutama halaman web.",
    description: "HTTP bekerja dengan model request-response: klien mengirim request ke server, server mengembalikan response. Metode HTTP: GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS. Versi terbaru HTTP/2 dan HTTP/3 mendukung multiplexing dan performa lebih baik. HTTP tidak terenkripsi; untuk keamanan digunakan HTTPS."
  },
  {
    name: "HTTPS",
    definition: "HTTP Secure, versi HTTP yang dienkripsi menggunakan TLS/SSL untuk menjamin kerahasiaan, integritas, dan autentikasi data.",
    description: "HTTPS menggunakan port 443 (vs HTTP port 80) dan sertifikat digital untuk memverifikasi identitas server. Enkripsi melindungi data dari penyadapan (sniffing) dan man-in-the-middle attack. Browser modern menandai situs tanpa HTTPS sebagai 'tidak aman'."
  },
  {
    name: "DNS",
    definition: "Domain Name System, sistem terdistribusi yang menerjemahkan nama domain yang mudah diingat manusia menjadi alamat IP numerik.",
    description: "DNS bekerja seperti buku telepon internet: ketika pengguna mengetik 'example.com', DNS menerjemahkannya ke alamat IP seperti '93.184.216.34'. Hierarki DNS: root, TLD (.com, .org), domain, subdomain. Record DNS meliputi A, AAAA, CNAME, MX, dan TXT."
  },
  {
    name: "IP Address",
    definition: "Alamat numerik unik yang diberikan kepada setiap perangkat dalam jaringan IP untuk identifikasi dan routing.",
    description: "IPv4 menggunakan 32-bit (contoh: 192.168.1.1), sedangkan IPv6 menggunakan 128-bit untuk mengatasi keterbatasan IPv4. IP address dapat bersifat publik (dapat diakses dari internet) atau privat (hanya dalam jaringan lokal). Alamat IP terdiri dari bagian network dan host."
  },
  {
    name: "Router",
    definition: "Perangkat jaringan yang menghubungkan dua atau lebih jaringan dan meneruskan paket data berdasarkan alamat IP tujuan.",
    description: "Router beroperasi di lapisan network (layer 3) model OSI, menentukan jalur terbaik untuk paket menggunakan tabel routing dan protokol seperti OSPF atau BGP. Router rumahan modern juga berfungsi sebagai switch, DHCP server, dan firewall."
  },
  {
    name: "Switch",
    definition: "Perangkat jaringan yang menghubungkan perangkat dalam satu jaringan lokal (LAN) dan meneruskan frame berdasarkan alamat MAC.",
    description: "Switch beroperasi di lapisan data link (layer 2) dan lebih efisien daripada hub karena hanya mengirim frame ke port tujuan. Switch belajar alamat MAC dan membangun tabel forwarding. Managed switch mendukung VLAN, QoS, dan port mirroring untuk kebutuhan enterprise."
  },
  {
    name: "Bandwidth",
    definition: "Kapasitas maksimum transfer data melalui suatu saluran komunikasi dalam satuan waktu, biasanya diukur dalam bit per detik (bps).",
    description: "Bandwidth sering disamakan dengan kecepatan internet, meskipun keduanya berbeda: bandwidth adalah kapasitas, sedangkan throughput adalah kecepatan aktual yang dicapai. Contoh: koneksi 100 Mbps memiliki bandwidth 100 Mbps. Bandwidth tinggi penting untuk streaming video, gaming online, dan transfer file besar."
  },
  {
    name: "Latency",
    definition: "Waktu tunda yang dibutuhkan data untuk berpindah dari sumber ke tujuan dalam jaringan, biasanya diukur dalam milidetik (ms).",
    description: "Latency dipengaruhi jarak fisik, jumlah hop, dan kualitas jaringan. Latency tinggi membuat komunikasi real-time seperti video call dan gaming menjadi lambat. Berbeda dengan bandwidth, latency tidak dapat ditingkatkan hanya dengan menambah kapasitas — perlu perbaikan jalur atau pengurangan jarak."
  },
  {
    name: "Basis Data",
    definition: "Kumpulan data terstruktur yang tersimpan secara sistematis dan dapat diakses, dikelola, serta diperbarui secara efisien.",
    description: "Basis data dikelola oleh Database Management System (DBMS). Model umum: relasional (MySQL, PostgreSQL), dokumen (MongoDB), key-value (Redis), graph (Neo4j), dan column-family (Cassandra). Basis data adalah inti dari hampir semua aplikasi modern."
  },
  {
    name: "SQL",
    definition: "Structured Query Language, bahasa standar untuk mengelola dan memanipulasi data dalam sistem basis data relasional.",
    description: "SQL mencakup perintah DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE), dan DCL (GRANT, REVOKE). SELECT adalah perintah paling sering digunakan untuk query data. SQL mendukung join, agregasi, subquery, dan transaksi. Contoh DBMS yang menggunakan SQL: MySQL, PostgreSQL, Oracle, SQL Server."
  },
  {
    name: "Tabel",
    definition: "Struktur dasar dalam basis data relasional yang menyimpan data dalam baris (row) dan kolom (column).",
    description: "Setiap kolom memiliki tipe data tertentu (integer, varchar, date). Setiap baris adalah satu record. Tabel biasanya memiliki primary key (kolom unik yang mengidentifikasi baris) dan dapat memiliki foreign key (referensi ke tabel lain). Relasi antar tabel membentuk skema basis data."
  },
  {
    name: "Primary Key",
    definition: "Kolom atau kombinasi kolom dalam tabel basis data yang secara unik mengidentifikasi setiap baris dan tidak boleh bernilai NULL.",
    description: "Primary key menjamin keunikan dan integritas data. Contoh: NIM pada tabel Mahasiswa, NIK pada tabel Penduduk. Tabel hanya boleh memiliki satu primary key, tetapi dapat terdiri dari beberapa kolom (composite key). Primary key otomatis memiliki indeks untuk pencarian cepat."
  },
  {
    name: "Foreign Key",
    definition: "Kolom dalam tabel yang merujuk ke primary key tabel lain, digunakan untuk menegakkan integritas referensial antar tabel.",
    description: "Foreign key memastikan bahwa nilai yang direferensikan ada di tabel induk. Contoh: kolom id_mahasiswa di tabel Nilai merujuk ke id di tabel Mahasiswa. Foreign key mendukung relasi one-to-many dan mencegah data orphan. Aksi referensial: CASCADE, SET NULL, RESTRICT."
  },
  {
    name: "Normalisasi",
    definition: "Proses mengorganisasi data dalam basis data relasional untuk mengurangi redundansi dan meningkatkan integritas data.",
    description: "Normalisasi dilakukan melalui serangkaian 'bentuk normal' (1NF, 2NF, 3NF, BCNF). 1NF: nilai atomik; 2NF: tidak ada ketergantungan parsial; 3NF: tidak ada ketergantungan transitif. Normalisasi berlebihan dapat menyebabkan terlalu banyak join, sehingga kadang denormalisasi digunakan untuk performa."
  },
  {
    name: "Indeks",
    definition: "Struktur data tambahan dalam basis data yang mempercepat pencarian dan pengurutan data pada kolom tertentu.",
    description: "Indeks bekerja seperti indeks buku — memungkinkan database menemukan baris tanpa memindai seluruh tabel. Namun, indeks membutuhkan ruang penyimpanan dan memperlambat operasi INSERT/UPDATE/DELETE. Contoh: B-tree index pada kolom yang sering digunakan di WHERE atau JOIN."
  },
  {
    name: "Transaksi",
    definition: "Sekumpulan operasi basis data yang harus dieksekusi sebagai satu kesatuan — semua berhasil atau semua dibatalkan.",
    description: "Transaksi menjamin sifat ACID: Atomicity (semua atau tidak sama sekali), Consistency (data tetap valid), Isolation (transaksi tidak saling mengganggu), dan Durability (data permanen setelah commit). Contoh: transfer bank — pengurangan saldo pengirim dan penambahan saldo penerima harus terjadi bersamaan."
  },
  {
    name: "ACID",
    definition: "Empat properti yang menjamin keandalan transaksi basis data: Atomicity, Consistency, Isolation, dan Durability.",
    description: "Atomicity: transaksi berhasil seluruhnya atau gagal seluruhnya. Consistency: transaksi membawa basis data dari satu state valid ke state valid lainnya. Isolation: transaksi yang berjalan bersamaan tidak saling mengganggu. Durability: perubahan yang sudah di-commit tetap tersimpan meskipun sistem crash."
  },
  {
    name: "NoSQL",
    definition: "Kategori sistem basis data yang tidak menggunakan model relasional tradisional, dirancang untuk skala besar dan data tidak terstruktur.",
    description: "NoSQL mencakup berbagai model: key-value (Redis), dokumen (MongoDB), column-family (Cassandra), dan graph (Neo4j). NoSQL biasanya mendukung skema fleksibel dan skalabilitas horizontal (sharding). Cocok untuk aplikasi dengan data tidak terstruktur, volume besar, dan kebutuhan performa tinggi, tetapi kurang cocok untuk transaksi kompleks."
  },
  {
    name: "Keamanan Siber",
    definition: "Praktik melindungi sistem, jaringan, dan data dari serangan siber, akses tidak sah, dan kerusakan.",
    description: "Keamanan siber mencakup kerahasiaan, integritas, dan ketersediaan (CIA triad). Praktik meliputi enkripsi, autentikasi, otorisasi, firewall, patch management, dan security awareness. Ancaman umum: malware, phishing, ransomware, DDoS, dan social engineering."
  },
  {
    name: "Enkripsi",
    definition: "Proses mengubah data menjadi bentuk yang tidak dapat dibaca tanpa kunci dekripsi, untuk melindungi kerahasiaan data.",
    description: "Enkripsi simetris menggunakan satu kunci untuk enkripsi dan dekripsi (AES, DES). Enkripsi asimetris menggunakan pasangan kunci publik dan privat (RSA, ECC). Enkripsi melindungi data saat transit (HTTPS, VPN) maupun saat disimpan (disk encryption, database encryption)."
  },
  {
    name: "Hash",
    definition: "Fungsi matematika yang mengubah data dengan ukuran berapa pun menjadi string dengan panjang tetap yang unik.",
    description: "Fungsi hash kriptografis (SHA-256, MD5) bersifat satu arah dan deterministik, digunakan untuk verifikasi integritas data, penyimpanan password, dan tanda tangan digital. Hash bukan enkripsi — tidak dapat dikembalikan. Untuk password, digunakan hashing dengan salt (bcrypt, Argon2) untuk mencegah rainbow table attack."
  },
  {
    name: "Firewall",
    definition: "Sistem keamanan jaringan yang memantau dan mengontrol lalu lintas masuk dan keluar berdasarkan aturan keamanan yang telah ditentukan.",
    description: "Firewall dapat berupa hardware, software, atau keduanya. Jenis: packet filtering, stateful inspection, application layer (WAF), dan next-generation firewall (NGFW). Firewall adalah garis pertahanan pertama dalam arsitektur keamanan jaringan."
  },
  {
    name: "Malware",
    definition: "Perangkat lunak berbahaya yang dirancang untuk merusak, mengakses, atau mencuri data dari sistem tanpa izin pengguna.",
    description: "Jenis malware meliputi virus (menempel pada file), worm (menyebar sendiri), trojan (menyamar sebagai program sah), ransomware (mengenkripsi data dan meminta tebusan), spyware (memata-matai), dan adware (iklan tidak diinginkan). Pencegahan meliputi antivirus, update rutin, dan kehati-hatian membuka file/link."
  },
  {
    name: "Phishing",
    definition: "Teknik penipuan siber yang menyamar sebagai entitas terpercaya untuk mencuri informasi sensitif seperti password atau data kartu kredit.",
    description: "Phishing biasanya dilakukan melalui email, SMS (smishing), atau telepon (vishing) yang berisi tautan atau lampiran berbahaya. Tanda-tanda: URL mencurigakan, permintaan mendesak, tata bahasa buruk, dan alamat pengirim yang tidak cocok. Pencegahan: verifikasi pengirim, jangan klik tautan sembarangan, dan gunakan autentikasi dua faktor."
  },
  {
    name: "Autentikasi",
    definition: "Proses memverifikasi identitas pengguna atau sistem sebelum memberikan akses ke sumber daya.",
    description: "Autentikasi berbasis: sesuatu yang diketahui (password, PIN), sesuatu yang dimiliki (token, ponsel), sesuatu yang merupakan bagian dari diri (biometrik: sidik jari, wajah), atau lokasi. Autentikasi multi-faktor (MFA) menggabungkan dua atau lebih metode untuk keamanan lebih tinggi. Berbeda dari otorisasi — autentikasi menjawab 'siapa Anda', otorisasi menjawab 'apa yang boleh Anda lakukan'."
  },
  {
    name: "Otorisasi",
    definition: "Proses menentukan hak akses pengguna setelah identitasnya terverifikasi melalui autentikasi.",
    description: "Otorisasi menentukan sumber daya apa yang boleh diakses dan operasi apa yang boleh dilakukan. Model: RBAC (Role-Based Access Control), ABAC (Attribute-Based), dan ACL (Access Control List). Contoh: setelah login (autentikasi), pengguna biasa tidak boleh mengakses panel admin (otorisasi)."
  },
  {
    name: "Kriptografi",
    definition: "Ilmu dan seni mengamankan komunikasi dan data menggunakan teknik matematika, termasuk enkripsi, dekripsi, dan tanda tangan digital.",
    description: "Kriptografi modern menggunakan algoritma matematis yang sulit dipecahkan secara komputasional. Konsep kunci: kunci simetris, kunci asimetris, fungsi hash, tanda tangan digital, dan sertifikat digital. Kriptografi menjadi fondasi keamanan internet, transaksi perbankan, dan komunikasi militer."
  },
  {
    name: "Cloud Computing",
    definition: "Model penyediaan sumber daya komputasi (server, penyimpanan, database, software) melalui internet secara on-demand.",
    description: "Model layanan cloud: IaaS (Infrastructure as a Service — VM, storage), PaaS (Platform as a Service — runtime, middleware), dan SaaS (Software as a Service — aplikasi siap pakai). Penyedia utama: AWS, Google Cloud, Microsoft Azure. Keuntungan: skalabilitas, biaya fleksibel, dan akses global; tantangan: keamanan, privasi, dan ketergantungan vendor."
  },
  {
    name: "Virtualisasi",
    definition: "Teknologi yang memungkinkan beberapa sistem operasi atau lingkungan berjalan pada satu perangkat keras fisik.",
    description: "Virtualisasi diimplementasikan dengan hypervisor (Type 1 bare-metal seperti VMware ESXi, Type 2 hosted seperti VirtualBox). Container (Docker) adalah bentuk virtualisasi ringan yang berbagi kernel host. Virtualisasi menghemat biaya hardware, memudahkan isolasi, dan mendukung cloud computing."
  },
  {
    name: "Container",
    definition: "Unit perangkat lunak ringan yang mengemas aplikasi beserta dependensinya sehingga dapat berjalan konsisten di berbagai lingkungan.",
    description: "Container berbagi kernel sistem operasi host, sehingga lebih ringan daripada virtual machine. Docker adalah platform container paling populer. Kubernetes digunakan untuk orkestrasi container dalam skala besar. Container memungkinkan konsistensi antara development, testing, dan production."
  },
  {
    name: "API",
    definition: "Application Programming Interface, antarmuka yang memungkinkan dua aplikasi saling berkomunikasi dan bertukar data.",
    description: "API mendefinisikan cara aplikasi meminta layanan atau data dari aplikasi lain, termasuk format request dan response. Contoh: REST API (menggunakan HTTP), GraphQL, gRPC. API memungkinkan integrasi layanan seperti pembayaran (Midtrans), peta (Google Maps), dan media sosial."
  },
  {
    name: "REST",
    definition: "Representational State Transfer, gaya arsitektur untuk membangun layanan web yang memanfaatkan method HTTP standar.",
    description: "REST menggunakan prinsip: client-server, stateless, cacheable, uniform interface. Endpoint REST menggunakan URL untuk resource dan method HTTP: GET (baca), POST (buat), PUT/PATCH (ubah), DELETE (hapus). REST API umumnya mengembalikan data dalam format JSON. Alternatif modern: GraphQL dan gRPC."
  },
  {
    name: "JSON",
    definition: "JavaScript Object Notation, format pertukaran data ringan yang mudah dibaca manusia dan mesin, berbasis teks.",
    description: "JSON menggunakan pasangan key-value dan mendukung tipe data: string, number, boolean, array, object, dan null. JSON adalah standar de-facto untuk API web modern. Contoh: `{\"nama\": \"Budi\", \"umur\": 25}`. JSON lebih ringkas daripada XML dan mudah diparse di hampir semua bahasa pemrograman."
  },
  {
    name: "Frontend",
    definition: "Bagian aplikasi yang berinteraksi langsung dengan pengguna, mencakup tampilan, tata letak, dan interaksi di browser atau aplikasi.",
    description: "Frontend web dibangun dengan HTML (struktur), CSS (tampilan), dan JavaScript (interaksi). Framework populer: React, Vue, Angular, Svelte. Frontend modern menggunakan build tools (Webpack, Vite) dan mendukung responsive design, aksesibilitas, dan performa."
  },
  {
    name: "Backend",
    definition: "Bagian aplikasi yang berjalan di server, menangani logika bisnis, basis data, autentikasi, dan komunikasi dengan frontend.",
    description: "Backend dapat dibangun dengan berbagai bahasa: Node.js (JavaScript), Python (Django, Flask), PHP (Laravel), Java (Spring), Go, Ruby on Rails. Backend bertanggung jawab atas keamanan, performa, dan skalabilitas aplikasi. Berkomunikasi dengan frontend melalui API."
  },
  {
    name: "Framework",
    definition: "Kerangka kerja perangkat lunak yang menyediakan struktur, komponen, dan alat bantu untuk mempercepat pengembangan aplikasi.",
    description: "Framework menentukan arsitektur aplikasi dan menyediakan fungsi umum sehingga pengembang fokus pada logika bisnis. Berbeda dari library — framework mengendalikan alur program (inversion of control), sedangkan library dipanggil oleh kode pengembang. Contoh: React, Laravel, Django, Spring."
  },
  {
    name: "HTML",
    definition: "HyperText Markup Language, bahasa markup standar untuk membuat struktur halaman web.",
    description: "HTML menggunakan tag untuk menandai elemen seperti heading, paragraf, gambar, dan tautan. HTML5 adalah versi terbaru dengan dukungan audio, video, canvas, dan semantic elements. HTML adalah fondasi dari semua halaman web, dilengkapi CSS dan JavaScript."
  },
  {
    name: "CSS",
    definition: "Cascading Style Sheets, bahasa stylesheet untuk mengatur tampilan dan tata letak halaman web.",
    description: "CSS mengontrol warna, font, jarak, ukuran, dan tata letak elemen HTML. CSS3 mendukung animasi, transformasi, grid, dan flexbox. Preprocessor seperti Sass dan Less menambahkan fitur seperti variabel dan nesting. Framework CSS populer: Tailwind, Bootstrap."
  },
  {
    name: "JavaScript",
    definition: "Bahasa pemrograman dinamis yang menjadi standar untuk interaktivitas di web, kini juga digunakan untuk backend (Node.js) dan aplikasi mobile.",
    description: "JavaScript awalnya dikembangkan untuk browser, tetapi kini menjadi bahasa serbaguna. Fitur: dinamis, prototypal inheritance, event-driven, dan asynchronous (callback, Promise, async/await). Ekosistem JavaScript sangat luas dengan NPM sebagai package manager terbesar di dunia."
  },
  {
    name: "Kecerdasan Buatan (AI)",
    definition: "Cabang ilmu komputer yang berfokus pada pembuatan sistem yang mampu melakukan tugas yang biasanya membutuhkan kecerdasan manusia.",
    description: "AI mencakup berbagai pendekatan: symbolic AI (rule-based), machine learning, deep learning, dan reinforcement learning. Aplikasi AI meliputi: pengenalan wajah, penerjemahan bahasa, mobil otonom, dan chatbot. AI modern didominasi oleh pendekatan berbasis data dan pembelajaran mesin."
  },
  {
    name: "Machine Learning",
    definition: "Cabang AI yang memungkinkan sistem belajar dari data tanpa diprogram secara eksplisit untuk setiap aturan.",
    description: "ML dibagi menjadi tiga paradigma: supervised learning (data berlabel), unsupervised learning (data tanpa label), dan reinforcement learning (belajar dari reward). Algoritma umum: regresi linear, decision tree, SVM, k-means, dan neural network. ML membutuhkan data berkualitas dan proses training yang cermat."
  },
  {
    name: "Deep Learning",
    definition: "Subbidang machine learning yang menggunakan neural network dengan banyak lapisan untuk mempelajari representasi data yang kompleks.",
    description: "Deep learning telah merevolusi bidang computer vision, natural language processing, dan speech recognition. Arsitektur populer: CNN (Convolutional Neural Network) untuk gambar, RNN dan Transformer untuk teks, dan GAN untuk generasi data. Deep learning membutuhkan data besar dan komputasi tinggi (GPU/TPU)."
  },
  {
    name: "Neural Network",
    definition: "Model komputasi yang terinspirasi dari jaringan neuron biologis, terdiri dari lapisan-lapisan node (neuron) yang saling terhubung.",
    description: "Setiap neuron menerima input, mengalikan dengan bobot, menambahkan bias, dan menerapkan fungsi aktivasi. Neural network dilatih dengan backpropagation dan gradient descent. Arsitektur: feedforward, CNN, RNN, Transformer. Neural network modern dapat memiliki miliaran parameter, seperti GPT dan BERT."
  },
  {
    name: "Supervised Learning",
    definition: "Paradigma machine learning di mana model dilatih menggunakan data berlabel untuk mempelajari pemetaan dari input ke output.",
    description: "Contoh: klasifikasi email spam/tidak spam, prediksi harga rumah, diagnosis penyakit dari gambar medis. Algoritma umum: regresi linear/logistik, decision tree, random forest, SVM, dan neural network. Kualitas model sangat bergantung pada kualitas dan jumlah data berlabel."
  },
  {
    name: "Unsupervised Learning",
    definition: "Paradigma machine learning yang menemukan pola atau struktur tersembunyi dalam data tanpa label.",
    description: "Tugas utama: clustering (pengelompokan) dan dimensionality reduction (reduksi dimensi). Algoritma: k-means, hierarchical clustering, DBSCAN, PCA, t-SNE. Contoh aplikasi: segmentasi pelanggan, deteksi anomali, dan pengelompokan dokumen."
  },
  {
    name: "Reinforcement Learning",
    definition: "Paradigma machine learning di mana agen belajar melalui interaksi dengan lingkungan untuk memaksimalkan reward kumulatif.",
    description: "RL berbeda dari supervised learning karena tidak ada data berlabel — agen belajar dari trial and error. Konsep kunci: state, action, reward, policy, dan value function. Algoritma: Q-learning, SARSA, DQN, PPO. Aplikasi: game AI (AlphaGo), robotika, dan optimasi sistem."
  },
  {
    name: "Overfitting",
    definition: "Kondisi di mana model machine learning terlalu menghafal data training sehingga performanya buruk pada data baru.",
    description: "Overfitting terjadi karena model terlalu kompleks atau data training terlalu sedikit. Gejala: akurasi tinggi pada training tapi rendah pada testing. Pencegahan: regularization (L1/L2), dropout, early stopping, data augmentation, dan cross-validation. Kebalikannya adalah underfitting — model terlalu sederhana."
  },
  {
    name: "Regresi",
    definition: "Teknik statistik dan machine learning untuk memodelkan hubungan antara variabel dependen dengan satu atau lebih variabel independen.",
    description: "Regresi linear menggunakan garis lurus untuk memprediksi nilai kontinu. Regresi logistik digunakan untuk klasifikasi biner. Regresi polinomial, ridge, dan lasso adalah variasi untuk data yang lebih kompleks. Evaluasi menggunakan MSE, RMSE, MAE, dan R-squared."
  },
  {
    name: "Klasifikasi",
    definition: "Tugas machine learning untuk memprediksi kategori atau kelas dari suatu data berdasarkan fitur-fitur yang dimiliki.",
    description: "Klasifikasi biner melibatkan dua kelas (spam/bukan spam), sedangkan multi-class memiliki lebih dari dua kelas. Algoritma: logistic regression, decision tree, random forest, SVM, KNN, dan neural network. Evaluasi: akurasi, precision, recall, F1-score, dan confusion matrix."
  },
  {
    name: "Klastering",
    definition: "Tugas unsupervised learning untuk mengelompokkan data ke dalam kelompok (cluster) berdasarkan kemiripan fitur.",
    description: "Algoritma klastering: k-means, hierarchical, DBSCAN, dan Gaussian Mixture Model. K-means membutuhkan jumlah cluster ditentukan sebelumnya, sedangkan hierarchical tidak. Evaluasi menggunakan silhouette score, Davies-Bouldin index, dan visual inspection. Aplikasi: segmentasi pasar, deteksi anomali, dan kompresi gambar."
  },
  {
    name: "Big Data",
    definition: "Kumpulan data yang sangat besar dan kompleks sehingga tidak dapat diproses dengan alat dan metode tradisional.",
    description: "Big Data dicirikan oleh 5V: Volume (ukuran besar), Velocity (kecepatan tinggi), Variety (beragam format), Veracity (keandalan), dan Value (nilai). Teknologi: Hadoop, Spark, Kafka, dan basis data NoSQL. Big Data memungkinkan analisis pola yang tidak mungkin dilakukan dengan data kecil."
  },
  {
    name: "Data Mining",
    definition: "Proses menemukan pola, korelasi, dan wawasan berharga dari kumpulan data besar menggunakan teknik statistik dan machine learning.",
    description: "Data mining menggunakan teknik seperti association rule (market basket analysis), clustering, klasifikasi, dan regresi. Contoh: analisis keranjang belanja untuk menemukan produk yang sering dibeli bersamaan. Data mining adalah bagian dari proses Knowledge Discovery in Databases (KDD)."
  },
  {
    name: "DevOps",
    definition: "Praktik dan budaya yang menggabungkan pengembangan software (Dev) dan operasi IT (Ops) untuk mempercepat delivery dan meningkatkan kualitas.",
    description: "DevOps menekankan otomasi, kolaborasi, continuous integration, continuous delivery (CI/CD), monitoring, dan feedback loop yang cepat. Alat populer: Jenkins, GitLab CI, Docker, Kubernetes, Ansible, dan Terraform. DevOps bertujuan memperpendek siklus rilis dan meningkatkan keandalan sistem."
  },
  {
    name: "Agile",
    definition: "Pendekatan pengembangan software iteratif dan inkremental yang menekankan kolaborasi, respons cepat terhadap perubahan, dan penyerahan nilai secara berkelanjutan.",
    description: "Agile didefinisikan dalam Agile Manifesto (2001) dengan empat nilai dan dua belas prinsip. Framework Agile populer: Scrum, Kanban, dan XP (Extreme Programming). Agile menggunakan iterasi pendek (sprint 1–4 minggu), daily standup, dan retrospective untuk perbaikan berkelanjutan."
  },
  {
    name: "Scrum",
    definition: "Framework Agile untuk manajemen proyek kompleks dengan iterasi pendek yang disebut sprint, peran yang jelas, dan artefak spesifik.",
    description: "Scrum memiliki tiga peran: Product Owner, Scrum Master, dan Development Team. Artefak: Product Backlog, Sprint Backlog, dan Increment. Event: Sprint Planning, Daily Scrum, Sprint Review, dan Sprint Retrospective. Setiap sprint biasanya berdurasi 1–4 minggu."
  },
  {
    name: "Unit Testing",
    definition: "Pengujian yang memverifikasi bahwa unit terkecil dari kode (biasanya fungsi atau method) bekerja sesuai dengan yang diharapkan.",
    description: "Unit test biasanya ditulis oleh developer, dijalankan otomatis, dan cepat. Framework: JUnit (Java), pytest (Python), Jest (JavaScript), PHPUnit (PHP). Praktik baik: setiap unit test menguji satu hal, independen, dan memiliki nama yang jelas. Cakupan (coverage) menunjukkan persentase kode yang diuji."
  },
  {
    name: "REST API Testing",
    definition: "Proses memverifikasi bahwa REST API berfungsi sesuai kontrak, termasuk kebenaran response, status code, dan penanganan error.",
    description: "Alat populer: Postman, Insomnia, curl, dan library seperti RestAssured. Aspek yang diuji: status code (200, 201, 400, 404, 500), body response, header, authentication, dan performance. Otomasi pengujian API adalah bagian penting dari CI/CD pipeline."
  },
  {
    name: "Design Pattern",
    definition: "Solusi umum yang telah terbukti untuk masalah desain yang sering muncul dalam pengembangan software.",
    description: "Design pattern dibagi menjadi tiga kategori: creational (Singleton, Factory, Builder), structural (Adapter, Decorator, Facade), dan behavioral (Observer, Strategy, Command). Design pattern bukan kode siap pakai, melainkan template konseptual. Buku klasik: 'Design Patterns' oleh Gang of Four (GoF)."
  },
  {
    name: "MVC",
    definition: "Model-View-Controller, design pattern arsitektur yang memisahkan aplikasi menjadi tiga komponen: model (data), view (tampilan), dan controller (logika).",
    description: "Model mengelola data dan logika bisnis, View menampilkan data ke pengguna, Controller menangani input pengguna dan memperbarui Model/View. MVC memisahkan concerns, memudahkan pengujian, dan mendukung pengembangan paralel. Digunakan luas di framework web (Laravel, Ruby on Rails, Spring MVC)."
  },
  {
    name: "Microservices",
    definition: "Arsitektur software di mana aplikasi dibagi menjadi layanan-layanan kecil yang independen, berkomunikasi melalui API, dan dapat dikembangkan serta di-deploy secara terpisah.",
    description: "Microservices berbeda dari monolith tradisional. Setiap service memiliki database sendiri, dapat menggunakan bahasa/framework berbeda, dan dapat di-scale secara independen. Tantangan: kompleksitas distribusi, konsistensi data, dan monitoring. Teknologi pendukung: Docker, Kubernetes, dan API Gateway."
  },
  {
    name: "Monolith",
    definition: "Arsitektur aplikasi di mana seluruh fungsionalitas dibangun dalam satu codebase dan di-deploy sebagai satu unit.",
    description: "Monolith lebih sederhana untuk dikembangkan pada awalnya dan mudah di-debug. Namun, sulit di-scale secara granular dan dapat menjadi bottleneck seiring pertumbuhan. Banyak perusahaan besar telah bermigrasi dari monolith ke microservices untuk alasan skalabilitas dan kecepatan rilis."
  },
  {
    name: "CI/CD",
    definition: "Continuous Integration dan Continuous Delivery/Deployment, praktik otomasi untuk membangun, menguji, dan merilis software secara cepat dan andal.",
    description: "CI: setiap perubahan kode diintegrasikan ke branch utama dan diuji otomatis. CD (Delivery): software selalu dalam keadaan siap rilis. CD (Deployment): rilis otomatis ke production. Alat: GitHub Actions, GitLab CI, Jenkins, CircleCI. CI/CD adalah inti dari DevOps modern."
  },
  {
    name: "Docker",
    definition: "Platform open-source untuk membuat, mengemas, dan menjalankan aplikasi dalam container yang ringan dan portabel.",
    description: "Docker menggunakan Dockerfile untuk mendefinisikan image (template container) dan Docker Compose untuk mengelola multi-container. Container Docker berbagi kernel host, sehingga lebih ringan daripada VM. Docker adalah standar de-facto untuk containerization dan mendukung deployment konsisten di berbagai lingkungan."
  },
  {
    name: "Kubernetes",
    definition: "Platform orkestrasi container open-source yang mengotomatiskan deployment, scaling, dan manajemen aplikasi berbasis container.",
    description: "Kubernetes (K8s) mengelola cluster node untuk menjalankan container, menyediakan load balancing, auto-scaling, rolling update, dan self-healing. Konsep kunci: Pod (unit terkecil), Service (akses jaringan), Deployment (manajemen replika), dan ConfigMap (konfigurasi). Kubernetes menjadi standar industri untuk orkestrasi container skala besar."
  }
]
