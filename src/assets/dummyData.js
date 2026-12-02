// Data statis (dummy) untuk tampilan situs web Runut.
// Seluruh data bersifat ilustratif untuk menampilkan antarmuka tanpa proses analisis atau autentikasi nyata.

export const CATEGORIES = {
  repetition: {
    num: '01',
    label: 'Pengulangan Kata',
    icon: 'fa-repeat',
    desc: 'Pengulangan kata yang tidak disadari akan ditandai sekaligus diberi alternatifnya.',
  },
  sentence: {
    num: '02',
    label: 'Pola Kalimat',
    icon: 'fa-scissors',
    desc: 'Kalimat yang terlalu panjang disarankan untuk dipecah agar mudah dibaca.',
  },
  similarity: {
    num: '03',
    label: 'Kemiripan Teks',
    icon: 'fa-clone',
    desc: 'Pasangan kalimat dengan isi serupa terdeteksi lengkap dengan persentasenya.',
  },
  ai: {
    num: '04',
    label: 'Indikasi AI',
    icon: 'fa-robot',
    desc: 'Memeriksa apakah naskah terdengar seperti tulisan generatif atau tulisan manusia.',
  },
  formality: {
    num: '05',
    label: 'Tingkat Formalitas',
    icon: 'fa-spell-check',
    desc: 'Kata tidak baku disarankan ke bentuk yang sesuai untuk tulisan formal.',
  },
  consistency: {
    num: '06',
    label: 'Konsistensi Gaya',
    icon: 'fa-sliders',
    desc: 'Peralihan kata ganti yang tidak konsisten akan diingatkan.',
  },
}

export const STEPS = [
  {
    n: '01',
    t: 'Pilih atau tulis naskah',
    d: 'Telusuri daftar contoh naskah berbahasa Indonesia yang sudah dikelompokkan berdasarkan jenis tulisan.',
  },
  {
    n: '02',
    t: 'Tinjau sorotan pola',
    d: 'Bagian yang berulang, kaku, atau kurang baku ditandai garis bawah merah agar mudah dikenali.',
  },
  {
    n: '03',
    t: 'Bandingkan hasil revisi',
    d: 'Lihat perbandingan teks sebelum dan sesudah perbaikan beserta ringkasan skor keterbacaannya.',
  },
]

export const DOCUMENTS = [
  {
    id: 'naskah-1',
    category: 'Esai',
    title: 'Literasi Digital Mahasiswa di Era Informasi',
    author: 'Nadia Kusuma',
    date: '14 November 2026',
    words: 94,
    sentences: 6,
    score: 74,
    similarityPct: 18,
    aiPct: 26,
    aiLevel: 'RENDAH',
    originalText:
      'Literasi digital sangat penting bagi pelajar di era sekarang. Sangat penting karena hampir semua aktivitas belajar sudah berpindah ke layar. Selain itu, literasi digital juga sangat penting untuk dunia kerja nanti. Banyak orang gak sadar kalau kemampuan ini terasa kaku banget waktu dipakai. Saya sering membaca artikel panjang setiap hari, dan aku merasa kebiasaan itu membuat cara berpikir jadi lebih runut.',
    revisedText:
      'Literasi digital sangat krusial bagi pelajar di era sekarang karena hampir semua aktivitas belajar sudah berpindah ke layar. Selain itu, kemampuan ini juga berperan besar dalam dunia kerja mendatang. Banyak orang tidak sadar bahwa keterampilan tersebut masih terasa canggung saat diterapkan. Saya sering membaca artikel panjang setiap hari, dan saya merasa kebiasaan itu membuat cara berpikir menjadi lebih runut.',
    summary: [
      { type: 'repetition', count: 2 },
      { type: 'formality', count: 2 },
      { type: 'consistency', count: 1 },
      { type: 'sentence', count: 1 },
    ],
    issues: [
      {
        id: 'i1-1',
        type: 'repetition',
        text: 'sangat penting',
        suggestion: 'sangat krusial',
        message: 'Frasa "sangat penting" muncul berulang dalam satu paragraf.',
      },
      {
        id: 'i1-2',
        type: 'formality',
        text: 'gak sadar',
        suggestion: 'tidak sadar',
        message: 'Kata "gak" termasuk ragam tidak baku untuk tulisan formal.',
      },
      {
        id: 'i1-3',
        type: 'formality',
        text: 'kaku banget',
        suggestion: 'masih terasa canggung',
        message: 'Kata "banget" sebaiknya diganti dengan diksi yang lebih formal.',
      },
      {
        id: 'i1-4',
        type: 'consistency',
        text: 'aku merasa',
        suggestion: 'saya merasa',
        message: 'Pergantian kata ganti dari "Saya" ke "aku" tidak konsisten.',
      },
    ],
  },
  {
    id: 'naskah-2',
    category: 'Laporan',
    title: 'Laporan Praktikum Titrasi Asam Basa',
    author: 'Raka Pratama',
    date: '11 November 2026',
    words: 78,
    sentences: 5,
    score: 86,
    similarityPct: 9,
    aiPct: 14,
    aiLevel: 'RENDAH',
    originalText:
      'Praktikum kali ini membahas titrasi asam basa dengan larutan natrium hidroksida. Hasil pengamatan menunjukkan bahwa volume titik ekuivalen berada di kisaran dua belas mililiter. Dengan demikian, konsentrasi larutan sampel dapat dihitung memakai rumus pengenceran. Praktikan cuma melakukan tiga kali pengulangan karena waktu di laboratorium terbatas, jadi hasilnya belum begitu meyakinkan.',
    revisedText:
      'Praktikum kali ini membahas titrasi asam basa menggunakan larutan natrium hidroksida. Hasil pengamatan menunjukkan bahwa volume titik ekuivalen berada di kisaran dua belas mililiter. Dengan demikian, konsentrasi larutan sampel dapat dihitung menggunakan rumus pengenceran. Praktikan hanya melakukan tiga kali pengulangan karena keterbatasan waktu di laboratorium sehingga hasilnya perlu dikonfirmasi ulang.',
    summary: [
      { type: 'formality', count: 2 },
      { type: 'sentence', count: 1 },
    ],
    issues: [
      {
        id: 'i2-1',
        type: 'formality',
        text: 'memakai',
        suggestion: 'menggunakan',
        message: 'Gunakan kata "menggunakan" untuk menjaga nada laporan ilmiah.',
      },
      {
        id: 'i2-2',
        type: 'formality',
        text: 'cuma',
        suggestion: 'hanya',
        message: 'Kata "cuma" kurang baku untuk penulisan laporan praktikum.',
      },
      {
        id: 'i2-3',
        type: 'sentence',
        text: 'jadi hasilnya belum begitu meyakinkan',
        suggestion: 'sehingga hasilnya perlu dikonfirmasi ulang',
        message: 'Ungkapan terlalu kasual untuk simpulan hasil pengamatan.',
      },
    ],
  },
  {
    id: 'naskah-3',
    category: 'Paper',
    title: 'Pola Kalimat Berulang pada Tulisan Akademik',
    author: 'Siti Rahmawati',
    date: '08 November 2026',
    words: 82,
    sentences: 5,
    score: 68,
    similarityPct: 28,
    aiPct: 34,
    aiLevel: 'SEDANG',
    originalText:
      'Tulisan mahasiswa sering terjebak pada pola yang berulang. Pola berulang itu muncul karena kebiasaan menulis cepat tanpa membaca ulang. Kemiripan teks antar paragraf juga sering ditemukan pada laporan yang disusun mendekati tenggat. Selain itu, penggunaan kata yang itu itu saja membuat paragraf terasa datar.',
    revisedText:
      'Tulisan mahasiswa sering terjebak pada struktur yang monoton. Kebiasaan tersebut muncul akibat proses penulisan yang terburu-buru tanpa penyuntingan ulang. Kemiripan gagasan antarparagraf juga kerap ditemukan pada laporan yang disusun mendekati batas waktu. Di samping itu, pemilihan diksi yang seragam membuat alur baca terasa datar.',
    summary: [
      { type: 'repetition', count: 2 },
      { type: 'similarity', count: 1 },
      { type: 'ai', count: 1 },
    ],
    issues: [
      {
        id: 'i3-1',
        type: 'repetition',
        text: 'pola yang berulang. Pola berulang',
        suggestion: 'struktur yang monoton. Kebiasaan tersebut',
        message: 'Pengulangan frasa berdekatan antarkalimat mengurangi variasi.',
      },
      {
        id: 'i3-2',
        type: 'ai',
        text: 'Selain itu,',
        suggestion: 'Di samping itu,',
        message: 'Transisi "Selain itu" terlalu sering muncul di awal kalimat.',
      },
      {
        id: 'i3-3',
        type: 'similarity',
        text: 'penggunaan kata yang itu itu saja',
        suggestion: 'pemilihan diksi yang seragam',
        message: 'Penulisan "itu itu" perlu tanda hubung atau diganti frasa baku.',
      },
    ],
  },
  {
    id: 'naskah-4',
    category: 'Artikel',
    title: 'Strategi Manajemen Waktu bagi Mahasiswa Baru',
    author: 'Dimas Aditya',
    date: '05 November 2026',
    words: 71,
    sentences: 4,
    score: 91,
    similarityPct: 6,
    aiPct: 11,
    aiLevel: 'RENDAH',
    originalText:
      'Masa transisi dari sekolah menengah ke perguruan tinggi menuntut kemandirian belajar yang lebih tinggi. Banyak mahasiswa baru merasa kewalahan karena jadwal kuliah yang fleksibel justru membuat mereka menunda tugas. Membuat daftar prioritas harian dapat membantu menjaga ritme belajar tetap stabil sepanjang semester.',
    revisedText:
      'Masa transisi dari sekolah menengah ke perguruan tinggi menuntut kemandirian belajar yang lebih tinggi. Banyak mahasiswa baru merasa kewalahan karena jadwal kuliah yang fleksibel kerap memicu penundaan tugas. Penyusunan daftar prioritas harian membantu menjaga ritme belajar tetap stabil sepanjang semester.',
    summary: [
      { type: 'sentence', count: 1 },
      { type: 'repetition', count: 1 },
    ],
    issues: [
      {
        id: 'i4-1',
        type: 'sentence',
        text: 'justru membuat mereka menunda tugas',
        suggestion: 'kerap memicu penundaan tugas',
        message: 'Diksi lebih ringkas dan efektif untuk artikel informatif.',
      },
    ],
  },
  {
    id: 'naskah-5',
    category: 'Esai',
    title: 'Etika Kutipan dan Parafrase dalam Karya Ilmiah',
    author: 'Aulia Putri',
    date: '02 November 2026',
    words: 88,
    sentences: 5,
    score: 79,
    similarityPct: 15,
    aiPct: 22,
    aiLevel: 'RENDAH',
    originalText:
      'Menulis karya ilmiah bukan hanya soal menyusun argumen yang menarik, tapi juga menjaga integritas sumber rujukan. Sering kali penulis mengutip mentah-mentah tanpa melakukan parafrase yang memadai. Pada akhirnya, pembaca sulit membedakan mana gagasan asli penulis dan mana pendapat peneliti terdahulu.',
    revisedText:
      'Menulis karya ilmiah tidak hanya berkaitan dengan penyusunan argumen yang menarik, tetapi juga menjaga integritas sumber rujukan. Penulis kerap mengutip secara langsung tanpa melakukan parafrase yang memadai. Akibatnya, pembaca kesulitan membedakan gagasan asli penulis dengan pendapat peneliti terdahulu.',
    summary: [
      { type: 'formality', count: 1 },
      { type: 'ai', count: 1 },
    ],
    issues: [
      {
        id: 'i5-1',
        type: 'formality',
        text: 'tapi',
        suggestion: 'tetapi',
        message: 'Kata hubung "tetapi" lebih tepat digunakan dalam tulisan ilmiah.',
      },
      {
        id: 'i5-2',
        type: 'ai',
        text: 'Pada akhirnya,',
        suggestion: 'Akibatnya,',
        message: 'Gunakan konjungsi sebab-akibat yang lebih spesifik.',
      },
    ],
  },
  {
    id: 'naskah-6',
    category: 'Artikel',
    title: 'Komunikasi Efektif dalam Kerja Kelompok Daring',
    author: 'Bagas Wijaya',
    date: '29 Oktober 2026',
    words: 76,
    sentences: 4,
    score: 83,
    similarityPct: 12,
    aiPct: 19,
    aiLevel: 'RENDAH',
    originalText:
      'Kerja kelompok secara daring membutuhkan kesepakatan pembagian tugas yang jelas sejak awal pertemuan. Tanpa catatan rapat yang rapi, anggota tim bisa saja mengerjakan bagian yang sama secara berulang. Dokumentasi singkat di setiap akhir diskusi akan sangat membantu kelancaran proyek.',
    revisedText:
      'Kerja kelompok secara daring membutuhkan kesepakatan pembagian tugas yang jelas sejak awal pertemuan. Tanpa catatan rapat yang terstruktur, anggota tim berisiko mengerjakan bagian yang sama secara berulang. Dokumentasi ringkas pada setiap akhir diskusi membantu menjaga kelancaran proyek.',
    summary: [
      { type: 'formality', count: 1 },
      { type: 'repetition', count: 1 },
    ],
    issues: [
      {
        id: 'i6-1',
        type: 'formality',
        text: 'bisa saja',
        suggestion: 'berisiko',
        message: 'Pemilihan kata kerja yang lebih tegas memperjelas makna kalimat.',
      },
    ],
  },
]
