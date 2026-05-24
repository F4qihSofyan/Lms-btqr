/* ============================================
   LMS BTQR - Data Module
   Bank Soal, Materi, dan Struktur Kursus
   ============================================ */

const COURSES_DATA = {
  "nahwu": {
    "id": "nahwu",
    "title": "Ilmu Nahwu (النحو)",
    "category": "Tata Bahasa Arab",
    "description": "Pelajari tata bahasa Arab secara sistematis mulai dari kalam, i'rab, dan struktur kalimat lengkap.",
    "totalModules": 8,
    "totalHours": 24,
    "level": "Mutawassith",
    "image": "assets/images/course-nahwu.png",
    "modules": {
      "1": {
        "title": "Pengantar Ilmu Nahwu",
        "titleArabic": "مقدمة في علم النحو",
        "activities": 5,
        "material": {
          "title": "Definisi dan Ruang Lingkup Nahwu",
          "duration": "45 menit",
          "content": "\n            <h2>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</h2>\n            <h3>Definisi Ilmu Nahwu</h3>\n            <p><strong>Ilmu Nahwu (علم النحو)</strong> adalah cabang ilmu bahasa Arab yang mempelajari tentang <em>kedudukan kata dalam kalimat</em>, perubahan akhir kata (i'rab), dan hubungan antar kata dalam susunan kalimat Arab.</p>\n            <p>Secara bahasa, <strong>النحو (an-nahwu)</strong> berarti \"arah\" atau \"jalan\". Secara istilah, ilmu nahwu adalah:</p>\n            <blockquote>قَوَاعِدُ يُعْرَفُ بِهَا أَحْوَالُ أَوَاخِرِ الكَلِمَاتِ العَرَبِيَّةِ إِعْرَابًا وَبِنَاءً</blockquote>\n            <p><em>\"Kaidah-kaidah untuk mengetahui keadaan akhir kata-kata Arab, baik dari segi i'rab maupun bina'.\"</em></p>\n            \n            <h3>Sejarah Singkat</h3>\n            <p>Ilmu Nahwu pertama kali disusun oleh <strong>Abu al-Aswad ad-Du'ali (أبو الأسود الدؤلي)</strong> atas perintah Khalifah Ali bin Abi Thalib. Beliau khawatir dengan banyaknya kesalahan berbahasa Arab setelah banyaknya non-Arab yang masuk Islam.</p>\n            <p>Kemudian ilmu ini dikembangkan oleh para ulama mazhab Basrah dan Kufah, hingga disusun secara lengkap oleh <strong>Imam Sibawaih (سيبويه)</strong> dalam kitabnya <em>Al-Kitab (الكتاب)</em>.</p>\n\n            <h3>Tujuan Mempelajari Nahwu</h3>\n            <ol>\n              <li><strong>Memahami Al-Qur'an dan Hadits</strong> — Tanpa nahwu, kita tidak bisa memahami makna ayat Al-Qur'an dan hadits dengan benar.</li>\n              <li><strong>Menghindari kesalahan berbicara</strong> — Satu perubahan harakat bisa mengubah makna secara drastis.</li>\n              <li><strong>Kemampuan membaca kitab kuning</strong> — Kitab-kitab ulama klasik tidak berharakat, sehingga nahwu wajib dikuasai.</li>\n              <li><strong>Menyusun kalimat Arab yang benar</strong> — Baik lisan maupun tulisan.</li>\n            </ol>\n\n            <h3>Ruang Lingkup Pembahasan</h3>\n            <p>Ilmu Nahwu membahas tentang:</p>\n            <ul>\n              <li><strong>الكلام (Al-Kalaam)</strong> — Definisi kalimat/perkataan dalam bahasa Arab</li>\n              <li><strong>أقسام الكلمة (Aqsaam al-Kalimah)</strong> — Pembagian kata: Isim, Fi'il, Huruf</li>\n              <li><strong>الإعراب (Al-I'rab)</strong> — Perubahan akhir kata berdasarkan kedudukannya</li>\n              <li><strong>البناء (Al-Binaa')</strong> — Kata yang tidak berubah akhirnya</li>\n              <li><strong>الجملة (Al-Jumlah)</strong> — Struktur kalimat: Ismiyyah dan Fi'liyyah</li>\n            </ul>\n\n            <h3>Contoh Sederhana</h3>\n            <p>Perhatikan perbedaan makna akibat perubahan i'rab:</p>\n            <div class=\"example-box\">\n              <p><strong>ضَرَبَ زَيْدٌ عَمْرًا</strong> → Zaid memukul Amr (Zaid = pelaku)</p>\n              <p><strong>ضَرَبَ زَيْدًا عَمْرٌ</strong> → Amr memukul Zaid (Amr = pelaku)</p>\n            </div>\n            <p>Hanya dengan mengubah harakat akhir (dhammah/fathah), makna kalimat berubah total. Inilah mengapa ilmu Nahwu sangat penting!</p>\n          "
        },
        "taskDescription": "Identifikasi jenis kata (isim/fi'il/huruf) dalam 5 kalimat Arab sederhana yang diberikan.",
        "resumePrompt": "Buatlah rangkuman tentang definisi, sejarah, tujuan, dan ruang lingkup Ilmu Nahwu berdasarkan materi yang sudah dibaca."
      },
      "2": {
        "title": "Pembagian Kalimat",
        "titleArabic": "أقسام الكلام",
        "activities": 5,
        "material": {
          "title": "Isim, Fi'il, dan Huruf",
          "duration": "60 menit",
          "content": "<h2>أَقْسَامُ الكَلَامِ</h2>..."
        },
        "taskDescription": "...",
        "resumePrompt": "..."
      }
    }
  }
};

// ---- BANK SOAL ----
const QUIZ_DATA = {
  "nahwu": {
    "1": {
      "pretest": {
        "title": "Pre-Test Modul 1: Pengantar Ilmu Nahwu",
        "duration": 900,
        "passingScore": 70,
        "questions": [
          {
            "q": "Apa pengertian ilmu Nahwu secara etimologi (bahasa)?",
            "options": [
              "Membaca",
              "Menulis",
              "Arah atau tujuan",
              "Bentuk kata"
            ],
            "correct": 2
          },
          {
            "q": "Fokus utama dari ilmu Nahwu adalah...",
            "options": [
              "Asal-usul kata",
              "Harakat akhir sebuah kata dalam kalimat",
              "Makna kiasan kata",
              "Cara pengucapan huruf"
            ],
            "correct": 1
          },
          {
            "q": "Siapakah tokoh yang pertama kali diperintahkan Ali bin Abi Thalib untuk menyusun kaidah Nahwu?",
            "options": [
              "Sibawaih",
              "Abu Al-Aswad Ad-Du'ali",
              "Al-Khalil bin Ahmad",
              "Ibnu Malik"
            ],
            "correct": 1
          },
          {
            "q": "Jika harakat akhir dari kata \"زَيْد\" berubah menjadi \"زَيْدًا\", ini merupakan pembahasan dalam ilmu...",
            "options": [
              "Shorof",
              "Balaghah",
              "Nahwu",
              "Mantiq"
            ],
            "correct": 2
          },
          {
            "q": "Tujuan utama mempelajari Nahwu menurut para ulama terdahulu adalah...",
            "options": [
              "Agar bisa menulis puisi",
              "Menjaga Al-Qur'an dan Hadits dari kesalahan baca",
              "Mencari pekerjaan",
              "Berdebat"
            ],
            "correct": 1
          }
        ]
      },
      "posttest": {
        "title": "Post-Test Modul 1: Pengantar Ilmu Nahwu",
        "duration": 900,
        "passingScore": 70,
        "questions": [
          {
            "q": "Ilmu Nahwu secara istilah adalah kaidah untuk mengetahui keadaan...",
            "options": [
              "Awal kata Arab",
              "Tengah kata Arab",
              "Akhir kata Arab",
              "Semua bagian kata"
            ],
            "correct": 2
          },
          {
            "q": "Alasan utama penyusunan ilmu Nahwu adalah...",
            "options": [
              "Untuk kompetisi ilmiah",
              "Banyaknya kesalahan berbahasa Arab oleh non-Arab",
              "Untuk menulis puisi",
              "Perintah dari Raja Persia"
            ],
            "correct": 1
          },
          {
            "q": "Yang termasuk dalam ruang lingkup ilmu Nahwu adalah...",
            "options": [
              "Kaligrafi",
              "Al-Kalaam, Al-I'rab, Al-Jumlah",
              "Tajwid",
              "Balaghah"
            ],
            "correct": 1
          },
          {
            "q": "Dalam kalimat \"ضَرَبَ زَيْدٌ عَمْرًا\", siapa yang memukul?",
            "options": [
              "Amr",
              "Zaid",
              "Keduanya",
              "Tidak diketahui"
            ],
            "correct": 1
          },
          {
            "q": "\"البناء\" dalam ilmu Nahwu berarti...",
            "options": [
              "Bangunan",
              "Kata yang akhirnya tetap tidak berubah",
              "Kata benda",
              "Kata kerja"
            ],
            "correct": 1
          }
        ]
      }
    }
  },
  "tryout": {
    "1": {
      "final": {
        "title": "Try Out UKMPPG Komprehensif",
        "duration": 10800,
        "passingScore": 75,
        "questions": [
          {
            "q": "Bagaimana perubahan i'rab fi'il mudhari' ketika didahului oleh amil jazam?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa balasan yang benar ketika seseorang mengucapkan jazakallah khairan?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Kata manakah yang berkedudukan sebagai khabar dalam kalimat tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Manakah di antara pilihan berikut yang merupakan bentuk isim maf'ul?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana cara menanyakan harga sebuah barang dalam percakapan di pasar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Identifikasi makna tambahan yang muncul dari perubahan wazan istif'al!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Bagaimana cara menanyakan harga sebuah barang dalam percakapan di pasar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Identifikasi makna tambahan yang muncul dari perubahan wazan istif'al!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa balasan yang benar ketika seseorang mengucapkan jazakallah khairan?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Bagaimana kaitan antara peristiwa pertama dan kedua dalam alur bacaan ini?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Manakah di antara pilihan berikut yang merupakan bentuk isim maf'ul?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana kaitan antara peristiwa pertama dan kedua dalam alur bacaan ini?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Kata manakah yang berkedudukan sebagai khabar dalam kalimat tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Tentukan bentuk isim fa'il yang benar dari akar kata yang diberikan!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana kaitan antara peristiwa pertama dan kedua dalam alur bacaan ini?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Pilihlah respons yang paling santun dan sesuai dengan konteks sapaan tersebut!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa balasan yang benar ketika seseorang mengucapkan jazakallah khairan?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Informasi manakah yang TIDAK disebutkan dalam teks berita tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Bagaimana cara menanyakan harga sebuah barang dalam percakapan di pasar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana kaitan antara peristiwa pertama dan kedua dalam alur bacaan ini?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana perubahan i'rab fi'il mudhari' ketika didahului oleh amil jazam?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana cara menanyakan harga sebuah barang dalam percakapan di pasar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Bagaimana perubahan i'rab fi'il mudhari' ketika didahului oleh amil jazam?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa gagasan utama (fikrah raisiyyah) dari paragraf pertama teks di atas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Bagaimana perubahan i'rab fi'il mudhari' ketika didahului oleh amil jazam?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Pilihlah respons yang paling santun dan sesuai dengan konteks sapaan tersebut!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Pilihlah respons yang paling santun dan sesuai dengan konteks sapaan tersebut!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Identifikasi makna tambahan yang muncul dari perubahan wazan istif'al!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa gagasan utama (fikrah raisiyyah) dari paragraf pertama teks di atas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa balasan yang benar ketika seseorang mengucapkan jazakallah khairan?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Identifikasi makna tambahan yang muncul dari perubahan wazan istif'al!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Apa balasan yang benar ketika seseorang mengucapkan jazakallah khairan?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana perubahan i'rab fi'il mudhari' ketika didahului oleh amil jazam?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa gagasan utama (fikrah raisiyyah) dari paragraf pertama teks di atas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Bagaimana cara menanyakan harga sebuah barang dalam percakapan di pasar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Bagaimana perubahan i'rab fi'il mudhari' ketika didahului oleh amil jazam?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Berdasarkan konteks bacaan, apa makna harfiah dari kata yang digarisbawahi?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana perubahan bentuk kata tersebut ketika diubah menjadi fi'il amr?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Manakah dari kalimat berikut yang memiliki susunan jumlah ismiyyah yang benar?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa gagasan utama (fikrah raisiyyah) dari paragraf pertama teks di atas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Informasi manakah yang TIDAK disebutkan dalam teks berita tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Identifikasi makna tambahan yang muncul dari perubahan wazan istif'al!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Frasa manakah yang digunakan untuk meminta izin keluar ruangan sejenak?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          },
          {
            "q": "Apa tanda i'rab rafa' yang tepat untuk isim mufrad dalam keadaan normal?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Bagaimana kaitan antara peristiwa pertama dan kedua dalam alur bacaan ini?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Ungkapan manakah yang paling tepat digunakan untuk memperkenalkan diri di depan kelas?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 1
          },
          {
            "q": "Identifikasi tanda mu'annats yang terdapat pada kata berikut ini!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 0
          },
          {
            "q": "Apa wazan yang tepat untuk fi'il tsulasi mujarrad dari kata dasar tersebut?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Apa tujuan penulis dalam menyampaikan narasi pada bagian penutup?",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 2
          },
          {
            "q": "Pilihlah respons yang paling santun dan sesuai dengan konteks sapaan tersebut!",
            "options": [
              "Al-Kalaam wa Al-I'rab",
              "At-Tashrif Al-Lughawi",
              "Al-Madkhal Al-Ittishali",
              "At-Tashrif Al-Isthihali"
            ],
            "correct": 3
          }
        ]
      }
    }
  }
};

// Also inject tryout course info for the engine
COURSES_DATA.tryout = {
  id: 'tryout',
  title: 'Try Out UKMPPG',
  modules: {
    1: { title: 'Ujian Final', activities: 1 }
  }
};

// Helper to get quiz
function getQuiz(courseId, moduleNum, type) {
  if (!QUIZ_DATA[courseId] || !QUIZ_DATA[courseId][moduleNum]) return null;
  return QUIZ_DATA[courseId][moduleNum][type] || null;
}

// Helper to get course
function getCourse(courseId) {
  return COURSES_DATA[courseId] || null;
}

// Helper to get module
function getModule(courseId, moduleNum) {
  const course = getCourse(courseId);
  if (!course) return null;
  return course.modules[moduleNum] || null;
}
