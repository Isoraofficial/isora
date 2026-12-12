var data = [
  // ==========================================
  // 1. ARITMETIKA (9)
  // ==========================================
  { sym: "+", name: "Penjumlahan / Konkatenasi", desc: "Menambahkan dua angka atau menggabungkan string. Contoh: 2 + 3 = 5; 'a' + 'b' = 'ab'.", cat: "Aritmetika" },
  { sym: "-", name: "Pengurangan", desc: "Mengurangi nilai kanan dari nilai kiri. Contoh: 10 - 4 = 6.", cat: "Aritmetika" },
  { sym: "*", name: "Perkalian", desc: "Mengalikan dua nilai. Contoh: 4 * 5 = 20.", cat: "Aritmetika" },
  { sym: "/", name: "Pembagian", desc: "Membagi nilai kiri dengan nilai kanan. Di Python 3 hasilnya selalu float. Contoh: 20 / 4 = 5.0.", cat: "Aritmetika" },
  { sym: "//", name: "Floor Division (Python)", desc: "Pembagian bulat dengan pembulatan ke bawah. Khusus Python. Contoh: 7 // 2 = 3; -7 // 2 = -4.", cat: "Aritmetika" },
  { sym: "%", name: "Modulo (Sisa Bagi)", desc: "Menghasilkan sisa pembagian. Contoh: 10 % 3 = 1.", cat: "Aritmetika" },
  { sym: "**", name: "Eksponensial (Pangkat)", desc: "Memangkatkan bilangan. Ada di Python, JavaScript, Ruby. Contoh: 2 ** 3 = 8.", cat: "Aritmetika" },
  { sym: "++", name: "Increment", desc: "Menambah nilai variabel sebanyak 1. Ada di C, C++, Java, JavaScript, PHP (tidak di Python). Contoh: x++ setara x = x + 1.", cat: "Aritmetika" },
  { sym: "--", name: "Decrement", desc: "Mengurangi nilai variabel sebanyak 1. Ada di C, C++, Java, JavaScript, PHP (tidak di Python). Contoh: x-- setara x = x - 1.", cat: "Aritmetika" },

  // ==========================================
  // 2. PENUGASAN (14)
  // ==========================================
  { sym: "=", name: "Penugasan (Assignment)", desc: "Memberikan nilai ke variabel. Contoh: x = 10.", cat: "Penugasan" },
  { sym: "+=", name: "Tambah Sama Dengan", desc: "Menambahkan nilai ke variabel. Contoh: x += 5 setara x = x + 5.", cat: "Penugasan" },
  { sym: "-=", name: "Kurang Sama Dengan", desc: "Mengurangi nilai variabel. Contoh: x -= 5 setara x = x - 5.", cat: "Penugasan" },
  { sym: "*=", name: "Kali Sama Dengan", desc: "Mengalikan nilai variabel. Contoh: x *= 5 setara x = x * 5.", cat: "Penugasan" },
  { sym: "/=", name: "Bagi Sama Dengan", desc: "Membagi nilai variabel. Contoh: x /= 5 setara x = x / 5.", cat: "Penugasan" },
  { sym: "%=", name: "Modulo Sama Dengan", desc: "Menyimpan sisa bagi ke variabel. Contoh: x %= 5 setara x = x % 5.", cat: "Penugasan" },
  { sym: "**=", name: "Pangkat Sama Dengan", desc: "Memangkatkan variabel. Contoh: x **= 2 setara x = x ** 2.", cat: "Penugasan" },
  { sym: "//=", name: "Floor Division Sama Dengan", desc: "Pembagian bulat ke variabel. Khusus Python. Contoh: x //= 2 setara x = x // 2.", cat: "Penugasan" },
  { sym: "&=", name: "AND Sama Dengan", desc: "Operasi bitwise AND ke variabel. Contoh: x &= 0xF.", cat: "Penugasan" },
  { sym: "|=", name: "OR Sama Dengan", desc: "Operasi bitwise OR ke variabel. Contoh: x |= 0xF.", cat: "Penugasan" },
  { sym: "^=", name: "XOR Sama Dengan", desc: "Operasi bitwise XOR ke variabel. Contoh: x ^= 0xF.", cat: "Penugasan" },
  { sym: "<<=", name: "Left Shift Sama Dengan", desc: "Geser bit ke kiri. Contoh: x <<= 1 setara x = x << 1.", cat: "Penugasan" },
  { sym: ">>=", name: "Right Shift Sama Dengan", desc: "Geser bit ke kanan. Contoh: x >>= 1 setara x = x >> 1.", cat: "Penugasan" },
  { sym: "??=", name: "Nullish Assignment", desc: "Menugaskan nilai jika variabel null/undefined. Khusus JavaScript/TypeScript (ES2021). Contoh: x ??= 5.", cat: "Penugasan" },

  // ==========================================
  // 3. PERBANDINGAN (9)
  // ==========================================
  { sym: "==", name: "Sama Dengan", desc: "Membandingkan kesetaraan. Di JavaScript/PHP: longgar (tanpa cek tipe). Di Python/Java: kesetaraan nilai sesuai tipe objek.", cat: "Perbandingan" },
  { sym: "===", name: "Sama Dengan Ketat (Strict)", desc: "Membandingkan nilai DAN tipe data. Khusus JavaScript/TypeScript. Contoh: 5 === '5' bernilai false.", cat: "Perbandingan" },
  { sym: "!=", name: "Tidak Sama Dengan", desc: "Bernilai true jika dua nilai tidak sama.", cat: "Perbandingan" },
  { sym: "!==", name: "Tidak Sama Dengan Ketat", desc: "Bernilai true jika nilai atau tipe berbeda. Khusus JavaScript/TypeScript.", cat: "Perbandingan" },
  { sym: ">", name: "Lebih Besar Dari", desc: "Bernilai true jika nilai kiri lebih besar dari kanan.", cat: "Perbandingan" },
  { sym: "<", name: "Lebih Kecil Dari", desc: "Bernilai true jika nilai kiri lebih kecil dari kanan.", cat: "Perbandingan" },
  { sym: ">=", name: "Lebih Besar Sama Dengan", desc: "Bernilai true jika nilai kiri lebih besar atau sama dengan kanan.", cat: "Perbandingan" },
  { sym: "<=", name: "Lebih Kecil Sama Dengan", desc: "Bernilai true jika nilai kiri lebih kecil atau sama dengan kanan.", cat: "Perbandingan" },
  { sym: "<=>", name: "Spaceship Operator", desc: "Mengembalikan -1, 0, atau 1. Ada di PHP, Ruby, C++20. Contoh: 1 <=> 2 = -1.", cat: "Perbandingan" },

  // ==========================================
  // 4. LOGIKA BOOLEAN (6)
  // ==========================================
  { sym: "&&", name: "AND (Logika)", desc: "Bernilai true hanya jika kedua kondisi true. Di Python ditulis 'and'.", cat: "Logika" },
  { sym: "||", name: "OR (Logika)", desc: "Bernilai true jika salah satu kondisi true. Di Python ditulis 'or'.", cat: "Logika" },
  { sym: "!", name: "NOT (Logika)", desc: "Membalikkan nilai boolean. Di Python ditulis 'not'. Contoh: !true = false.", cat: "Logika" },
  { sym: "??", name: "Nullish Coalescing", desc: "Mengembalikan nilai kanan jika nilai kiri null/undefined. Khusus JS/TS dan C#.", cat: "Logika" },
  { sym: "?.", name: "Optional Chaining", desc: "Mengakses properti tanpa error jika objek null/undefined. Khusus JS/TS. Contoh: user?.name.", cat: "Logika" },
  { sym: "?:", name: "Ternary (Conditional)", desc: "If-else singkat: kondisi ? nilai_true : nilai_false. Contoh: x > 0 ? 'positif' : 'negatif'.", cat: "Logika" },

  // ==========================================
  // 5. BITWISE (7)
  // ==========================================
  { sym: "&", name: "Bitwise AND", desc: "Operasi AND per bit biner. Contoh: 5 & 3 = 1.", cat: "Bitwise" },
  { sym: "|", name: "Bitwise OR", desc: "Operasi OR per bit. Contoh: 5 | 3 = 7.", cat: "Bitwise" },
  { sym: "^", name: "Bitwise XOR", desc: "Operasi XOR (exclusive OR) per bit. Contoh: 5 ^ 3 = 6.", cat: "Bitwise" },
  { sym: "~", name: "Bitwise NOT", desc: "Membalikkan semua bit (0 jadi 1, 1 jadi 0). Contoh: ~5 = -6 dalam two's complement.", cat: "Bitwise" },
  { sym: "<<", name: "Left Shift", desc: "Menggeser bit ke kiri. Untuk bilangan positif setara kali 2ⁿ. Contoh: 5 << 1 = 10.", cat: "Bitwise" },
  { sym: ">>", name: "Right Shift (Arithmetic)", desc: "Menggeser bit ke kanan dengan mempertahankan tanda (sign bit). Untuk bilangan positif setara bagi 2ⁿ. Contoh: 5 >> 1 = 2.", cat: "Bitwise" },
  { sym: ">>>", name: "Unsigned Right Shift", desc: "Menggeser bit ke kanan dengan mengisi nol di kiri. Khusus JavaScript. Contoh: -1 >>> 1 = 2147483647.", cat: "Bitwise" },

  // ==========================================
  // 6. SINTAKS & TANDA BACA (22)
  // ==========================================
  { sym: "{ }", name: "Curly Braces", desc: "Membungkus blok kode, objek (JSON/JS), atau dictionary (Python).", cat: "Sintaks" },
  { sym: "( )", name: "Parentheses", desc: "Membungkus parameter fungsi, kondisi, atau mengatur prioritas operasi.", cat: "Sintaks" },
  { sym: "[ ]", name: "Square Brackets", desc: "Mendefinisikan array/list atau mengakses elemen berdasarkan indeks.", cat: "Sintaks" },
  { sym: "< >", name: "Angle Brackets", desc: "Tag HTML/XML atau generic types (Java/C#/TypeScript). Contoh: List<Integer>.", cat: "Sintaks" },
  { sym: ";", name: "Semicolon", desc: "Menandakan akhir statement. Di C, C++, Java, PHP wajib; di JavaScript opsional; di Python tidak dipakai.", cat: "Sintaks" },
  { sym: ":", name: "Colon", desc: "Memisahkan key-value objek, anotasi tipe (Python/TypeScript), atau awal blok (Python).", cat: "Sintaks" },
  { sym: ",", name: "Comma", desc: "Memisahkan elemen dalam array, argumen fungsi, atau variabel.", cat: "Sintaks" },
  { sym: ".", name: "Dot Notation", desc: "Mengakses properti atau method objek. Contoh: user.name.", cat: "Sintaks" },
  { sym: "...", name: "Spread / Rest Operator", desc: "Menyebarkan elemen array/objek atau menandakan parameter tak terbatas. Ada di JavaScript, Python (sebagai *args).", cat: "Sintaks" },
  { sym: "->", name: "Arrow (Pointer Member)", desc: "Mengakses member struct melalui pointer (C/C++) atau method objek (PHP).", cat: "Sintaks" },
  { sym: "=>", name: "Fat Arrow", desc: "Fungsi arrow (JavaScript/TypeScript) atau separator key-value di PHP.", cat: "Sintaks" },
  { sym: "::", name: "Double Colon", desc: "Resolusi scope (C++, PHP) atau method reference (Java). Contoh: Math::max.", cat: "Sintaks" },
  { sym: "@", name: "At Symbol", desc: "Decorator (Python/TypeScript), anotasi (Java), atau email/handle.", cat: "Sintaks" },
  { sym: "#", name: "Hash / Pound", desc: "ID selector (CSS), preprocessor directive (C/C++), atau private field (JavaScript). Untuk komentar, lihat kategori Komentar.", cat: "Sintaks" },
  { sym: "$", name: "Dollar Sign", desc: "Prefix variabel (PHP, Bash), template literal (JavaScript), atau selector jQuery.", cat: "Sintaks" },
  { sym: "?", name: "Question Mark", desc: "Operator ternary, optional chaining, atau tipe nullable (TypeScript, C#).", cat: "Sintaks" },
  { sym: "\\", name: "Backslash", desc: "Karakter escape atau path separator Windows.", cat: "Sintaks" },
  { sym: "`", name: "Backtick", desc: "Template literal (JavaScript) atau identifier ber-spasi (MySQL).", cat: "Sintaks" },
  { sym: "' '", name: "Single Quote", desc: "String literal (sebagian besar bahasa) atau karakter tunggal (C/C++/Java).", cat: "Sintaks" },
  { sym: "\" \"", name: "Double Quote", desc: "String literal di hampir semua bahasa pemrograman.", cat: "Sintaks" },
  { sym: "_", name: "Underscore", desc: "Konvensi variabel privat/tidak terpakai, atau pemisah angka. Contoh: 1_000_000.", cat: "Sintaks" },
  { sym: "=>", name: "Fat Arrow (PHP Array)", desc: "Memisahkan key-value array di PHP. Contoh: ['a' => 1, 'b' => 2].", cat: "Sintaks" },

  // ==========================================
  // 7. KOMENTAR (7)
  // ==========================================
  { sym: "//", name: "Single-line Comment (C-family)", desc: "Komentar satu baris di C, C++, Java, JavaScript, PHP, Go, Rust.", cat: "Komentar" },
  { sym: "/* */", name: "Multi-line Comment", desc: "Komentar blok di C, C++, Java, JavaScript, CSS, PHP.", cat: "Komentar" },
  { sym: "#", name: "Hash Comment", desc: "Komentar satu baris di Python, Ruby, Bash, Perl, YAML.", cat: "Komentar" },
  { sym: "<!-- -->", name: "HTML Comment", desc: "Komentar khusus di file HTML/XML.", cat: "Komentar" },
  { sym: "--", name: "SQL Comment", desc: "Komentar satu baris di SQL (standar) dan Lua.", cat: "Komentar" },
  { sym: "%", name: "LaTeX / Erlang Comment", desc: "Komentar di LaTeX, MATLAB, dan Erlang.", cat: "Komentar" },
  { sym: "''' '''", name: "Docstring / Triple Quote", desc: "String multi-baris Python, sering dipakai sebagai dokumentasi fungsi.", cat: "Komentar" },

  // ==========================================
  // 8. NOTASI BIG O (14)
  // ==========================================
  { sym: "O(1)", name: "Kompleksitas Konstan", desc: "Waktu eksekusi tetap, tidak terpengaruh ukuran data. Contoh: akses array by index.", cat: "Big O" },
  { sym: "O(log n)", name: "Kompleksitas Logaritmik", desc: "Waktu bertambah seiring logaritma ukuran data. Contoh: Binary Search.", cat: "Big O" },
  { sym: "O(n)", name: "Kompleksitas Linear", desc: "Waktu berbanding lurus dengan ukuran data. Contoh: Linear Search.", cat: "Big O" },
  { sym: "O(n log n)", name: "Kompleksitas Linearitmik", desc: "Kompleksitas efisien untuk pengurutan. Contoh: Merge Sort, Heap Sort.", cat: "Big O" },
  { sym: "O(n²)", name: "Kompleksitas Kuadratik", desc: "Waktu berbanding kuadrat ukuran data. Contoh: Bubble Sort, Nested Loop.", cat: "Big O" },
  { sym: "O(n³)", name: "Kompleksitas Kubik", desc: "Waktu berbanding kubik ukuran data. Contoh: perkalian matriks naif.", cat: "Big O" },
  { sym: "O(2ⁿ)", name: "Kompleksitas Eksponensial", desc: "Waktu berlipat ganda setiap penambahan data. Contoh: brute force Fibonacci rekursif.", cat: "Big O" },
  { sym: "O(n!)", name: "Kompleksitas Faktorial", desc: "Kompleksitas terburuk. Contoh: Traveling Salesman Problem (brute force).", cat: "Big O" },
  { sym: "O(nⁿ)", name: "Kompleksitas Super-Eksponensial", desc: "Sangat tidak efisien, jarang ditemukan dalam algoritma praktis.", cat: "Big O" },
  { sym: "Ω", name: "Omega (Batas Bawah)", desc: "Notasi untuk kasus terbaik (lower bound) dari kompleksitas algoritma.", cat: "Big O" },
  { sym: "Θ", name: "Theta (Batas Ketat)", desc: "Notasi untuk batas ketat, berlaku untuk kasus rata-rata.", cat: "Big O" },
  { sym: "o", name: "Little-o", desc: "Batas atas yang tidak ketat (strict upper bound). Contoh: n = o(n²).", cat: "Big O" },
  { sym: "ω", name: "Little-omega", desc: "Batas bawah yang tidak ketat (strict lower bound).", cat: "Big O" },
  { sym: "∞", name: "Infinity (Tak Hingga)", desc: "Nilai tak terbatas, sering muncul pada loop tak berujung atau batas atas teoretis.", cat: "Big O" },

  // ==========================================
  // 9. TERMINAL / COMMAND LINE (20)
  // ==========================================
  { sym: "|", name: "Pipe", desc: "Mengirim output perintah kiri sebagai input perintah kanan. Contoh: ls | grep txt.", cat: "Terminal" },
  { sym: ">", name: "Output Redirect", desc: "Menyimpan output perintah ke file (menimpa isi lama). Contoh: ls > list.txt.", cat: "Terminal" },
  { sym: ">>", name: "Append Redirect", desc: "Menambahkan output ke akhir file tanpa menimpa.", cat: "Terminal" },
  { sym: "<", name: "Input Redirect", desc: "Mengambil input untuk perintah dari file.", cat: "Terminal" },
  { sym: "<<", name: "Here Document", desc: "Input multiline ke perintah sampai penanda tertentu. Contoh: <<EOF.", cat: "Terminal" },
  { sym: "&", name: "Background Job", desc: "Menjalankan perintah di latar belakang agar terminal bisa dipakai lagi. Contoh: sleep 10 &", cat: "Terminal" },
  { sym: "&&", name: "AND (Chaining)", desc: "Menjalankan perintah kedua hanya jika perintah pertama sukses. Contoh: mkdir x && cd x.", cat: "Terminal" },
  { sym: "||", name: "OR (Chaining)", desc: "Menjalankan perintah kedua hanya jika perintah pertama gagal.", cat: "Terminal" },
  { sym: ";", name: "Command Separator", desc: "Menjalankan perintah berurutan tanpa peduli status perintah sebelumnya. Contoh: cd /tmp; ls.", cat: "Terminal" },
  { sym: "~", name: "Tilde (Home)", desc: "Merujuk direktori home pengguna. Contoh: cd ~/Documents.", cat: "Terminal" },
  { sym: "$", name: "Prompt User Biasa", desc: "Menandakan terminal siap menerima perintah dari pengguna non-root.", cat: "Terminal" },
  { sym: "#", name: "Prompt Root", desc: "Menandakan terminal berjalan dengan hak akses superuser (root).", cat: "Terminal" },
  { sym: "*", name: "Wildcard (Multi-Karakter)", desc: "Mewakili nol atau lebih karakter. Contoh: ls *.txt.", cat: "Terminal" },
  { sym: "?", name: "Wildcard (Satu Karakter)", desc: "Mewakili tepat satu karakter. Contoh: file?.txt.", cat: "Terminal" },
  { sym: "!", name: "History Expansion", desc: "Menjalankan ulang perintah dari history. Contoh: !! (perintah terakhir).", cat: "Terminal" },
  { sym: "$()", name: "Command Substitution", desc: "Menjalankan perintah dan menggunakan outputnya sebagai nilai. Contoh: echo $(date).", cat: "Terminal" },
  { sym: "` `", name: "Backtick Substitution", desc: "Alternatif command substitution yang lebih lama. Contoh: echo `date`.", cat: "Terminal" },
  { sym: "${}", name: "Variable Expansion", desc: "Mengakses nilai variabel shell. Contoh: echo ${HOME}.", cat: "Terminal" },
  { sym: "$?", name: "Exit Status", desc: "Kode keluar perintah terakhir: 0 = sukses, bukan nol = gagal.", cat: "Terminal" },
  { sym: "$$", name: "PID Shell", desc: "Process ID dari shell saat ini.", cat: "Terminal" },

  // ==========================================
  // 10. REGULAR EXPRESSION (22)
  // ==========================================
  { sym: "^", name: "Caret (Awal Baris)", desc: "Menandakan pencarian harus dimulai dari awal baris/string.", cat: "Regex" },
  { sym: "$", name: "Dollar (Akhir Baris)", desc: "Menandakan pencarian harus berakhir di akhir baris/string.", cat: "Regex" },
  { sym: ".", name: "Dot (Any Character)", desc: "Mewakili karakter apa pun kecuali newline (kecuali flag dotall aktif).", cat: "Regex" },
  { sym: "*", name: "Asterisk (Zero or More)", desc: "Mencocokkan 0 atau lebih dari karakter sebelumnya.", cat: "Regex" },
  { sym: "+", name: "Plus (One or More)", desc: "Mencocokkan 1 atau lebih dari karakter sebelumnya.", cat: "Regex" },
  { sym: "?", name: "Question (Optional)", desc: "Mencocokkan 0 atau 1 karakter sebelumnya (membuat opsional).", cat: "Regex" },
  { sym: "|", name: "Alternation (OR)", desc: "Operator OR. Contoh: (kucing|anjing) cocok dengan salah satu.", cat: "Regex" },
  { sym: "\\", name: "Escape (Regex)", desc: "Mengubah karakter khusus menjadi karakter literal. Contoh: \\. cocok dengan titik.", cat: "Regex" },
  { sym: "[ ]", name: "Character Class", desc: "Mencocokkan salah satu karakter di dalamnya. Contoh: [abc] cocok dengan a, b, atau c.", cat: "Regex" },
  { sym: "[^ ]", name: "Negated Character Class", desc: "Mencocokkan karakter yang TIDAK ada di dalamnya. Contoh: [^0-9] = non-digit.", cat: "Regex" },
  { sym: "( )", name: "Capturing Group", desc: "Mengelompokkan pola dan menangkap hasilnya untuk referensi.", cat: "Regex" },
  { sym: "(?: )", name: "Non-Capturing Group", desc: "Mengelompokkan tanpa menangkap hasilnya, lebih efisien.", cat: "Regex" },
  { sym: "(?= )", name: "Positive Lookahead", desc: "Memastikan pola berikutnya ada, tanpa mengonsumsi karakter. Contoh: \\d+(?=px).", cat: "Regex" },
  { sym: "(?! )", name: "Negative Lookahead", desc: "Memastikan pola berikutnya TIDAK ada.", cat: "Regex" },
  { sym: "(?<= )", name: "Positive Lookbehind", desc: "Memastikan pola sebelumnya ada. Contoh: (?<=\\$)\\d+.", cat: "Regex" },
  { sym: "(?<! )", name: "Negative Lookbehind", desc: "Memastikan pola sebelumnya TIDAK ada.", cat: "Regex" },
  { sym: "{n}", name: "Exact Quantifier", desc: "Mencocokkan tepat n kemunculan. Contoh: a{3} = 'aaa'.", cat: "Regex" },
  { sym: "{n,}", name: "Minimum Quantifier", desc: "Mencocokkan minimal n kemunculan. Contoh: a{2,} = 'aa', 'aaa', dst.", cat: "Regex" },
  { sym: "{n,m}", name: "Range Quantifier", desc: "Mencocokkan antara n sampai m kemunculan. Contoh: a{2,4}.", cat: "Regex" },
  { sym: "\\d", name: "Digit", desc: "Mencocokkan satu digit angka (0-9). Padanan: [0-9].", cat: "Regex" },
  { sym: "\\w", name: "Word Character", desc: "Mencocokkan huruf, angka, atau underscore. Padanan: [A-Za-z0-9_].", cat: "Regex" },
  { sym: "\\s", name: "Whitespace", desc: "Mencocokkan spasi, tab, atau newline.", cat: "Regex" },
  { sym: "\\b", name: "Word Boundary", desc: "Mencocokkan batas kata (antara \\w dan \\W).", cat: "Regex" },
  { sym: "\\D", name: "Non-Digit", desc: "Kebalikan dari \\d: karakter yang BUKAN digit.", cat: "Regex" },
  { sym: "\\W", name: "Non-Word", desc: "Kebalikan dari \\w: karakter yang BUKAN huruf/angka/underscore.", cat: "Regex" },
  { sym: "\\S", name: "Non-Whitespace", desc: "Kebalikan dari \\s: karakter yang BUKAN spasi/newline.", cat: "Regex" },

  // ==========================================
  // 11. DATABASE & SQL (14)
  // ==========================================
  { sym: "*", name: "All Columns (SQL)", desc: "Memilih semua kolom. Contoh: SELECT * FROM users;", cat: "Database" },
  { sym: "%", name: "Wildcard (SQL LIKE)", desc: "Mencocokkan nol atau lebih karakter dalam LIKE. Contoh: WHERE name LIKE 'A%'.", cat: "Database" },
  { sym: "_", name: "Single Char (SQL LIKE)", desc: "Mencocokkan tepat satu karakter dalam LIKE. Contoh: WHERE code LIKE 'A_'.", cat: "Database" },
  { sym: "<>", name: "Not Equal (SQL)", desc: "Operator tidak sama dengan di SQL standar.", cat: "Database" },
  { sym: "!=", name: "Not Equal (SQL Alt)", desc: "Alternatif tidak sama dengan; didukung banyak dialek SQL.", cat: "Database" },
  { sym: "--", name: "SQL Comment", desc: "Komentar satu baris di SQL.", cat: "Database" },
  { sym: "/* */", name: "SQL Block Comment", desc: "Komentar blok multi-baris di SQL.", cat: "Database" },
  { sym: "' '", name: "String Literal (SQL)", desc: "Menandakan string di query SQL. Contoh: WHERE name = 'Budi'.", cat: "Database" },
  { sym: "[ ]", name: "Bracket Identifier (SQL Server)", desc: "Membungkus nama tabel/kolom yang mengandung spasi atau keyword. Contoh: [First Name].", cat: "Database" },
  { sym: "||", name: "String Concatenation (SQL)", desc: "Menggabungkan string di SQL standar (Oracle, PostgreSQL). MySQL memakai CONCAT().", cat: "Database" },
  { sym: "::", name: "Cast Operator (PostgreSQL)", desc: "Mengubah tipe data. Contoh: '123'::INT.", cat: "Database" },
  { sym: "->", name: "JSON Field Access (PostgreSQL)", desc: "Mengakses field JSON sebagai JSON. Contoh: data->'name'.", cat: "Database" },
  { sym: "->>", name: "JSON Field Access (text)", desc: "Mengakses field JSON sebagai teks. Contoh: data->>'name'.", cat: "Database" },
  { sym: "@>", name: "Contains (PostgreSQL)", desc: "Operator 'mengandung' pada tipe data JSON/array. Contoh: data @> '{\"a\":1}'.", cat: "Database" },

  // ==========================================
  // 12. WEB, HTML & URL (14)
  // ==========================================
  { sym: "< >", name: "HTML Tag", desc: "Membungkus elemen HTML. Contoh: <div>, <p>.", cat: "Web" },
  { sym: "</ >", name: "Closing Tag", desc: "Menutup elemen HTML. Contoh: </div>.", cat: "Web" },
  { sym: "&", name: "Ampersand (URL)", desc: "Pemisah parameter query string URL. Contoh: ?a=1&b=2.", cat: "Web" },
  { sym: "?", name: "Query String (URL)", desc: "Menandakan awal parameter query string di URL.", cat: "Web" },
  { sym: "#", name: "Fragment (URL)", desc: "Menunjuk anchor atau bagian spesifik dalam halaman web. Contoh: #section1.", cat: "Web" },
  { sym: "%20", name: "URL-Encoded Space", desc: "Representasi spasi dalam URL yang di-encode.", cat: "Web" },
  { sym: "%2F", name: "URL-Encoded Slash", desc: "Representasi slash (/) dalam URL yang di-encode.", cat: "Web" },
  { sym: "&nbsp;", name: "Non-breaking Space", desc: "Entitas HTML untuk spasi yang tidak bisa dipotong baris.", cat: "Web" },
  { sym: "&amp;", name: "Ampersand Entity", desc: "Entitas HTML untuk karakter & (ampersand).", cat: "Web" },
  { sym: "&lt;", name: "Less-Than Entity", desc: "Entitas HTML untuk karakter <.", cat: "Web" },
  { sym: "&gt;", name: "Greater-Than Entity", desc: "Entitas HTML untuk karakter >.", cat: "Web" },
  { sym: "&quot;", name: "Quote Entity", desc: "Entitas HTML untuk karakter \" (double quote).", cat: "Web" },
  { sym: "@media", name: "CSS Media Query", desc: "Aturan CSS untuk menerapkan style berdasarkan kondisi perangkat.", cat: "Web" },
  { sym: "@import", name: "CSS Import", desc: "Aturan CSS untuk mengimpor file CSS lain.", cat: "Web" },
  { sym: "@keyframes", name: "CSS Animation", desc: "Aturan CSS untuk mendefinisikan animasi keyframe.", cat: "Web" },
  { sym: "**", name: "Bold (Markdown)", desc: "Menebalkan teks di Markdown. Contoh: **teks**.", cat: "Web" },
  { sym: "__", name: "Bold Alt (Markdown)", desc: "Alternatif penebalan teks di Markdown. Contoh: __teks__.", cat: "Web" },
  { sym: "*", name: "Italic (Markdown)", desc: "Memiringkan teks di Markdown. Contoh: *teks*.", cat: "Web" },
  { sym: "_", name: "Italic Alt (Markdown)", desc: "Alternatif memiringkan teks di Markdown. Contoh: _teks_.", cat: "Web" },
  { sym: "~~", name: "Strikethrough (Markdown)", desc: "Mencoret teks di Markdown. Contoh: ~~teks~~.", cat: "Web" },
  { sym: "` `", name: "Inline Code (Markdown)", desc: "Menandai teks sebagai kode inline di Markdown. Contoh: `code`.", cat: "Web" },
  { sym: "```", name: "Code Block (Markdown)", desc: "Blok kode multi-baris di Markdown.", cat: "Web" },

  // ==========================================
  // 13. SISTEM OPERASI & PATH (8)
  // ==========================================
  { sym: "/", name: "Root / Path Separator (Unix)", desc: "Pemisah direktori di Unix, Linux, macOS, dan root file system. Contoh: /home/user.", cat: "Sistem Operasi" },
  { sym: "\\", name: "Path Separator (Windows)", desc: "Pemisah direktori di Windows. Contoh: C:\\Users\\Budi.", cat: "Sistem Operasi" },
  { sym: "C:", name: "Drive Letter (Windows)", desc: "Penanda partisi drive di Windows (C:, D:, E:).", cat: "Sistem Operasi" },
  { sym: ".", name: "Current Directory", desc: "Merujuk direktori (folder) saat ini. Contoh: cd .", cat: "Sistem Operasi" },
  { sym: "..", name: "Parent Directory", desc: "Merujuk direktori satu tingkat di atas. Contoh: cd ..", cat: "Sistem Operasi" },
  { sym: "../", name: "Parent Path Prefix", desc: "Awalan path untuk naik satu folder. Contoh: ../images/logo.png.", cat: "Sistem Operasi" },
  { sym: "./", name: "Current Path Prefix", desc: "Awalan path untuk direktori saat ini. Contoh: ./run.sh.", cat: "Sistem Operasi" },
  { sym: "*", name: "Wildcard (File)", desc: "Mencocokkan nol atau lebih karakter pada nama file. Contoh: *.log.", cat: "Sistem Operasi" },

  // ==========================================
  // 14. PREFIX BILANGAN & LITERAL (10)
  // ==========================================
  { sym: "0x", name: "Heksadesimal", desc: "Prefix bilangan heksadesimal (basis 16). Contoh: 0xFF = 255.", cat: "Prefix" },
  { sym: "0b", name: "Biner", desc: "Prefix bilangan biner (basis 2). Contoh: 0b1010 = 10.", cat: "Prefix" },
  { sym: "0o", name: "Oktal", desc: "Prefix bilangan oktal (basis 8). Contoh: 0o12 = 10.", cat: "Prefix" },
  { sym: "1e", name: "Notasi Ilmiah", desc: "Notasi eksponensial untuk bilangan float. Contoh: 1e3 = 1000.", cat: "Prefix" },
  { sym: "f''", name: "f-string (Python)", desc: "String format dengan ekspresi embedded. Contoh: f'Halo {nama}'.", cat: "Prefix" },
  { sym: "r''", name: "Raw String (Python)", desc: "String mentah tanpa interpretasi escape. Contoh: r'C:\\path'.", cat: "Prefix" },
  { sym: "b''", name: "Byte String (Python)", desc: "Literal bytes, bukan string teks. Contoh: b'ABC'.", cat: "Prefix" },
  { sym: "null", name: "Null (Nilai Kosong)", desc: "Menandakan ketiadaan nilai secara sengaja. Ada di JS, Java, PHP, C, C#.", cat: "Prefix" },
  { sym: "undefined", name: "Undefined (JavaScript)", desc: "Nilai variabel yang belum diberi nilai. Khusus JavaScript/TypeScript.", cat: "Prefix" },
  { sym: "NaN", name: "Not a Number", desc: "Hasil operasi numerik tidak valid. Contoh: 0/0 = NaN.", cat: "Prefix" },

  // ==========================================
  // 15. FLOWCHART (8)
  // ==========================================
  { sym: "⬭", name: "Terminator", desc: "Menandakan awal (Start) atau akhir (End) program.", cat: "Flowchart" },
  { sym: "▭", name: "Process", desc: "Merepresentasikan proses, kalkulasi, atau eksekusi perintah.", cat: "Flowchart" },
  { sym: "◇", name: "Decision", desc: "Merepresentasikan percabangan atau keputusan (Ya/Tidak).", cat: "Flowchart" },
  { sym: "▱", name: "Input / Output", desc: "Menandakan proses input data atau output hasil.", cat: "Flowchart" },
  { sym: "⬡", name: "Preparation", desc: "Merepresentasikan persiapan atau inisialisasi variabel.", cat: "Flowchart" },
  { sym: "▤", name: "Document", desc: "Merepresentasikan output berupa dokumen tercetak.", cat: "Flowchart" },
  { sym: "◯", name: "Connector", desc: "Menghubungkan alur yang terputus di halaman berbeda.", cat: "Flowchart" },
  { sym: "➔", name: "Arrow", desc: "Menunjukkan arah aliran proses antar langkah.", cat: "Flowchart" },

  // ==========================================
  // 16. GIT (10)
  // ==========================================
  { sym: "HEAD", name: "HEAD", desc: "Referensi ke commit saat ini yang sedang diperiksa (biasanya ujung branch aktif).", cat: "Git" },
  { sym: "~", name: "Ancestor Reference", desc: "Merujuk commit nenek moyang. Contoh: HEAD~1 = commit sebelum HEAD.", cat: "Git" },
  { sym: "^", name: "Parent Reference", desc: "Merujuk parent langsung. Contoh: HEAD^ = parent dari HEAD.", cat: "Git" },
  { sym: "..", name: "Commit Range", desc: "Rentang commit. Contoh: main..feature = commit di feature yang belum ada di main.", cat: "Git" },
  { sym: "...", name: "Symmetric Range", desc: "Commit yang hanya ada di salah satu branch. Contoh: main...feature.", cat: "Git" },
  { sym: ":", name: "Path Specifier", desc: "Memisahkan referensi dari path. Contoh: git show HEAD:README.md.", cat: "Git" },
  { sym: "@", name: "Shorthand HEAD", desc: "Alias untuk HEAD (Git 1.8.5+). Contoh: git show @.", cat: "Git" },
  { sym: "@{n}", name: "Reflog Reference", desc: "Mengakses riwayat reflog. Contoh: @{1} = posisi HEAD satu langkah lalu.", cat: "Git" },
  { sym: "@{-1}", name: "Previous Branch", desc: "Merujuk branch sebelumnya yang aktif. Contoh: git checkout @{-1}.", cat: "Git" },
  { sym: "^0", name: "Peeled Reference", desc: "Mengambil commit langsung (melepas tag). Contoh: v1.0^0.", cat: "Git" },

  // ==========================================
  // 17. HTML ENTITIES (10)
  // ==========================================
  { sym: "&copy;", name: "Copyright Symbol", desc: "Menghasilkan karakter © (copyright).", cat: "HTML Entities" },
  { sym: "&reg;", name: "Registered Symbol", desc: "Menghasilkan karakter ® (registered trademark).", cat: "HTML Entities" },
  { sym: "&trade;", name: "Trademark Symbol", desc: "Menghasilkan karakter ™ (trademark).", cat: "HTML Entities" },
  { sym: "&hellip;", name: "Horizontal Ellipsis", desc: "Menghasilkan karakter … (tiga titik).", cat: "HTML Entities" },
  { sym: "&mdash;", name: "Em Dash", desc: "Menghasilkan karakter — (em dash), tanda pisah panjang.", cat: "HTML Entities" },
  { sym: "&ndash;", name: "En Dash", desc: "Menghasilkan karakter – (en dash), tanda pisah sedang.", cat: "HTML Entities" },
  { sym: "&larr;", name: "Left Arrow", desc: "Menghasilkan karakter ← (panah kiri).", cat: "HTML Entities" },
  { sym: "&rarr;", name: "Right Arrow", desc: "Menghasilkan karakter → (panah kanan).", cat: "HTML Entities" },
  { sym: "&hearts;", name: "Heart Symbol", desc: "Menghasilkan karakter ♥ (hati).", cat: "HTML Entities" },
  { sym: "&#x2615;", name: "Unicode Hex Reference", desc: "Referensi karakter Unicode heksadesimal. Contoh: ☕ (secangkir kopi).", cat: "HTML Entities" },

  // ==========================================
  // 18. CSS SELECTORS (10)
  // ==========================================
  { sym: ".", name: "Class Selector", desc: "Memilih elemen berdasarkan class. Contoh: .btn { }.", cat: "CSS" },
  { sym: "#", name: "ID Selector", desc: "Memilih elemen berdasarkan ID. Contoh: #header { }.", cat: "CSS" },
  { sym: "*", name: "Universal Selector", desc: "Memilih semua elemen. Contoh: * { margin: 0; }.", cat: "CSS" },
  { sym: ">", name: "Child Combinator", desc: "Memilih anak langsung. Contoh: div > p { }.", cat: "CSS" },
  { sym: "+", name: "Adjacent Sibling", desc: "Memilih saudara kandung tepat setelahnya. Contoh: h1 + p { }.", cat: "CSS" },
  { sym: "~", name: "General Sibling", desc: "Memilih semua saudara kandung setelahnya. Contoh: h1 ~ p { }.", cat: "CSS" },
  { sym: ":hover", name: "Pseudo-Class Hover", desc: "Menerapkan style saat kursor di atas elemen. Contoh: a:hover { }.", cat: "CSS" },
  { sym: "::before", name: "Pseudo-Element Before", desc: "Menyisipkan konten sebelum elemen. Contoh: p::before { content: '>'; }.", cat: "CSS" },
  { sym: "::after", name: "Pseudo-Element After", desc: "Menyisipkan konten setelah elemen.", cat: "CSS" },
  { sym: "[ ]", name: "Attribute Selector", desc: "Memilih elemen berdasarkan atribut. Contoh: input[type='text'] { }.", cat: "CSS" },

  // ==========================================
  // 19. TYPE SYSTEM / TYPESCRIPT (10)
  // ==========================================
  { sym: "|", name: "Union Type", desc: "Tipe gabungan: nilai bisa salah satu tipe. Contoh: string | number.", cat: "Type System" },
  { sym: "&", name: "Intersection Type", desc: "Tipe irisan: nilai harus memenuhi semua tipe. Contoh: A & B.", cat: "Type System" },
  { sym: "?", name: "Optional Property/Param", desc: "Menandai properti/parameter sebagai opsional. Contoh: function f(x?: number).", cat: "Type System" },
  { sym: "!", name: "Non-Null Assertion", desc: "Menyatakan nilai tidak null/undefined (TypeScript). Contoh: nilai!.length.", cat: "Type System" },
  { sym: ":", name: "Type Annotation", desc: "Menandai tipe variabel/parameter. Contoh: let x: number = 5.", cat: "Type System" },
  { sym: "< >", name: "Generic Type Parameter", desc: "Tipe generik yang dapat diganti. Contoh: Array<string>.", cat: "Type System" },
  { sym: "[]", name: "Array Type", desc: "Tipe array. Contoh: string[] = array of string.", cat: "Type System" },
  { sym: "=>", name: "Function Type Arrow", desc: "Menandai tipe fungsi. Contoh: (x: number) => string.", cat: "Type System" },
  { sym: "?", name: "Nullable Type (C#)", desc: "Menandai tipe yang boleh null. Contoh: int? x = null;", cat: "Type System" },
  { sym: "any", name: "Any Type (TypeScript)", desc: "Tipe yang menerima semua jenis nilai (melemahkan type checking).", cat: "Type System" }
]
