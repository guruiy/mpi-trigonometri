import { IktpModule, SubbabData } from '../types';

export const SCHOOL_IDENTITY = {
  subject: 'Matematika',
  phase: 'Fase E',
  classes: ['X.5', 'X.6', 'X.7', 'X.8'] as const,
  school: 'SMA Negeri 1 Pagerbarang',
  teacher: 'Ida Yuniar Tryastuti, S.Pd.',
  academicYear: '2026/2027',
  title: 'MPI Trigonometri Kelas X',
  logoUrl: 'https://sman1pgb.sch.id/media_library/images/3ee593c389650e784fcc5b8b3de9c8e8.png',
  description:
    'MPI ini berisi materi Trigonometri kelas X SMA dan dirancang sebagai bahan belajar mandiri terbimbing bagi siswa.',
};

export const BAB_DATA = {
  codeLabel: 'BAB 1 / CP',
  title: 'Perbandingan Trigonometri',
  cpStatement:
    'Setelah mempelajari bab ini, diharapkan siswa dapat memahami bahwa perbandingan trigonometri menunjukkan hubungan antara sudut dan sisi pada segitiga siku-siku. Selain itu, siswa diharapkan mampu menerapkan perbandingan trigonometri dalam permasalahan.',
};

export const SUBBAB_LIST: SubbabData[] = [
  {
    id: '1.1',
    label: 'Subbab 1.1 / TP',
    title: 'Perbandingan Trigonometri',
    tpStatement:
      'Siswa dapat memahami bahwa perbandingan trigonometri menunjukkan hubungan antara sudut dan sisi pada segitiga siku-siku.',
    iktpIds: ['1.1.1', '1.1.2', '1.1.3'],
  },
  {
    id: '1.2',
    label: 'Subbab 1.2 / TP',
    title: 'Pemanfaatan Perbandingan Trigonometri',
    tpStatement:
      'Siswa diharapkan mampu menerapkan perbandingan trigonometri dalam permasalahan.',
    iktpIds: ['1.2.1', '1.2.2'],
  },
];

export const SOURCE_POLICY_STATUS = {
  attachedSourceStatus:
    'Belum ada file dokumen lampiran (PDF/DOCX/Buku Siswa) yang diunggah pada sesi ini.',
  standardReferenceNote:
    'Konten disusun berdasarkan konsep standar Kurikulum Merdeka Matematika Kelas X (Fase E) Bab Perbandingan Trigonometri serta dipetakan persis pada struktur 1 CP, 2 TP, dan 5 IKTP yang diberikan guru.',
  teacherActionRequired:
    'Bila terdapat definisi khusus, urutan contoh spesifik, atau halaman rujukan dari Buku Siswa / Panduan Mata Pelajaran yang ingin diselaraskan, guru dapat melampirkan dokumen tersebut atau menyesuaikan catatan pada bagian Panduan Guru.',
};

export const IKTP_MODULES: IktpModule[] = [
  {
    id: '1.1.1',
    subbabId: '1.1',
    codeLabel: 'IKTP 1.1.1',
    title: 'Penamaan Sisi Segitiga Siku-Siku',
    statement: 'Siswa dapat memahami penamaan sisi segitiga siku-siku',
    diagramType: 'triangle-naming',
    apersepsi: {
      hookQuestion:
        'Mengapa sisi "depan" dan sisi "samping" pada segitiga siku-siku bisa bertukar peran, padahal segitiganya tetap sama?',
      scenario:
        'Bayangkan kamu merancang jalur landai (ramp) kursi roda di koridor sekolah. Dari sudut pandang siswa di ujung bawah tanjakan, tinggi ujung ramp berada di seberang pandanganmu. Namun bagi temanmu yang berdiri di puncak ramp dan menengok ke bawah, sisi tinggi tersebut justru berada di samping sudut pandangnya!',
    },
    prerequisites: [
      'Mengenal segitiga siku-siku dan sudut siku-siku (90°)',
      'Memahami posisi sudut lancip sebagai sudut referensi (θ)',
      'Mengenal Teorema Pythagoras untuk mengidentifikasi sisi terpanjang (hipotenusa)',
    ],
    concepts: [
      {
        title: '1. Sisi Miring (Hipotenusa)',
        body: 'Sisi miring selalu merupakan sisi terpanjang pada segitiga siku-siku dan posisinya selalu berada tepat di hadapan sudut siku-siku (90°). Posisi sisi miring bersifat tetap dan tidak bergantung pada sudut lancip θ mana yang dipilih.',
        formula: 'c = sisi di hadapan sudut 90° (selalu tetap)',
      },
      {
        title: '2. Sisi Depan (Opposite)',
        body: 'Sisi depan adalah sisi yang berada tepat di seberang atau berhadapan langsung dengan sudut referensi lancip θ yang sedang diamati.',
        formula: 'Sisi Depan = sisi yang tidak membentuk kaki sudut θ',
      },
      {
        title: '3. Sisi Samping (Adjacent)',
        body: 'Sisi samping adalah sisi penyiku (bukan sisi miring) yang menempel langsung membentuk kaki sudut referensi θ bersama sisi miring.',
        formula: 'Sisi Samping = kaki sudut θ selain sisi miring',
        note: 'Jika sudut referensi berpindah dari ∠A ke ∠B pada segitiga siku-siku ABC (siku-siku di C), maka sisi depan dan sisi samping saling bertukar peran, sedangkan sisi miring tetap.',
      },
    ],
    examples: [
      {
        title: 'Segitiga Siku-Siku PQR (Siku-Siku di Q)',
        context:
          'Diketahui segitiga PQR siku-siku di Q dengan panjang PQ = 8 cm, QR = 15 cm, dan PR = 17 cm. Tentukan nama sisi jika sudut referensi adalah ∠P dan jika sudut referensi berpindah ke ∠R.',
        steps: [
          'Langkah 1: Temukan sudut siku-siku di Q. Sisi di hadapan ∠Q adalah PR = 17 cm, sehingga PR adalah sisi miring (hipotenusa) untuk sudut referensi mana pun.',
          'Langkah 2: Jika sudut referensi = ∠P, sisi di seberang ∠P adalah QR (15 cm) → Sisi Depan. Sisi penyiku yang menempel pada ∠P adalah PQ (8 cm) → Sisi Samping.',
          'Langkah 3: Jika sudut referensi berpindah ke ∠R, sisi di seberang ∠R adalah PQ (8 cm) → Sisi Depan. Sisi penyiku yang menempel pada ∠R adalah QR (15 cm) → Sisi Samping.',
        ],
        conclusion:
          'Sisi miring selalu PR (17 cm). Peran sisi depan dan samping bergantung sepenuhnya pada sudut referensi yang dipilih.',
      },
    ],
    misconceptions: [
      {
        myth: 'Sisi depan selalu sisi yang tegak (vertikal) dan sisi samping selalu sisi mendatar (horizontal).',
        truth:
          'Keliru. Jika segitiga diputar atau sudut referensi berpindah ke sudut lancip bagian atas, sisi mendatar bisa menjadi sisi depan dan sisi tegak menjadi sisi samping.',
      },
      {
        myth: 'Sisi miring ikut berubah jika sudut referensi berpindah.',
        truth:
          'Keliru. Sisi miring selalu berhadapan dengan sudut 90° dan merupakan sisi terpanjang pada segitiga siku-siku.',
      },
    ],
    learningExperiences: {
      memahami:
        'Gunakan Lab Virtual Segitiga Siku-Siku untuk memindahkan sudut referensi antara α dan β serta memutar orientasi segitiga. Amati sisi mana yang tetap dan sisi mana yang bertukar label.',
      mengaplikasi:
        'Identifikasi sisi depan, samping, dan miring pada tiga posisi tangga atau jalur landai sekolah yang orientasinya berbeda di Lab & E-LKPD Aktivitas 1.',
      merefleksiPrompt:
        'Mengapa penentuan sudut referensi θ harus dilakukan terlebih dahulu sebelum menamai sisi depan dan sisi samping?',
    },
    contextualApplication:
      'Dalam teknik sipil dan arsitektur, surveyor terlebih dahulu menetapkan titik pandang (sudut elevasi atau sudut depresi) sebelum mengukur jarak mendatar (samping) dan beda tinggi (depan).',
    summary: [
      'Sisi miring (hipotenusa) selalu berada di hadapan sudut 90° dan merupakan sisi terpanjang.',
      'Sisi depan terletak di seberang sudut referensi θ.',
      'Sisi samping adalah sisi penyiku yang mengapit sudut referensi θ bersama sisi miring.',
    ],
    followUp: {
      remedial:
        'Latihan identifikasi warna sisi pada segitiga yang dirotasi 90°, 180°, dan 270° di Laboratorium Virtual hingga mampu membedakan depan/samping tanpa terkecoh posisi vertikal/horizontal.',
      enrichment:
        'Analisis dua segitiga siku-siku berhimpit (segitiga majemuk) di mana satu sisi yang sama berperan sebagai sisi miring pada segitiga pertama sekaligus sisi samping pada segitiga kedua.',
    },
    formativeItems: [
      {
        id: 'F-111-1',
        iktpId: '1.1.1',
        difficulty: 'Mudah',
        cognitive: 'C2',
        question:
          'Pada segitiga XYZ yang siku-siku di Y, sisi manakah yang berperan sebagai sisi miring (hipotenusa)?',
        options: ['Sisi XY', 'Sisi YZ', 'Sisi XZ', 'Bergantung pada sudut X atau Z'],
        correctIndex: 2,
        explanationCorrect:
          'Tepat! Karena sudut siku-siku berada di titik Y, sisi di hadapan sudut Y adalah XZ, yang selalu menjadi sisi miring.',
        explanationWrong:
          'Belum tepat. Periksa letak sudut 90° (titik Y). Sisi miring selalu terletak tepat di hadapan sudut siku-siku, yaitu XZ.',
      },
      {
        id: 'F-111-2',
        iktpId: '1.1.1',
        difficulty: 'Sedang',
        cognitive: 'C3',
        question:
          'Segitiga ABC siku-siku di C dengan AB = 13 cm, BC = 5 cm, dan AC = 12 cm. Jika sudut referensi yang dipilih adalah ∠B, maka berturut-turut sisi depan, sisi samping, dan sisi miringnya adalah...',
        options: [
          'AC, BC, AB',
          'BC, AC, AB',
          'AC, AB, BC',
          'BC, AB, AC',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Berhadapan dengan ∠B adalah AC (sisi depan = 12 cm), menempel pada ∠B selain miring adalah BC (sisi samping = 5 cm), dan di hadapan ∠C adalah AB (sisi miring = 13 cm).',
        explanationWrong:
          'Perhatikan sudut referensinya adalah ∠B. Sisi di seberang ∠B adalah AC (bukan BC), sedangkan BC mengapit ∠B.',
      },
      {
        id: 'F-111-3',
        iktpId: '1.1.1',
        difficulty: 'Sulit',
        cognitive: 'C4',
        question:
          'Pada segitiga siku-siku KLM (siku-siku di L), sebuah garis tinggi LN ditarik tegak lurus ke sisi miring KM. Jika sudut referensi yang diamati adalah ∠K pada segitiga kecil KNL, manakah sisi miring pada segitiga KNL tersebut?',
        options: ['Sisi KM', 'Sisi KL', 'Sisi KN', 'Sisi LN'],
        correctIndex: 1,
        explanationCorrect:
          'Analisis cermat! Pada segitiga kecil KNL, sudut siku-sikunya berada di N (karena LN ⊥ KM), sehingga sisi di hadapan ∠N adalah KL. Maka KL menjadi sisi miring pada segitiga KNL!',
        explanationWrong:
          'Hati-hati! Fokus pada segitiga KNL yang siku-sikunya di titik N. Sisi yang berada tepat di hadapan sudut 90° (∠N) pada △KNL adalah KL.',
      },
    ],
    traceability: {
      cpParent: 'Bab 1 / CP: Perbandingan Trigonometri',
      tpParent: 'Subbab 1.1 / TP: Perbandingan Trigonometri',
      iktpId: '1.1.1',
      iktpStatement: 'Siswa dapat memahami penamaan sisi segitiga siku-siku',
      prerequisites: 'Konsep sudut 90°, sudut lancip, dan Teorema Pythagoras',
      coreMaterial: 'Identifikasi sisi depan, sisi samping, dan sisi miring berdasarkan sudut referensi θ',
      exampleContext: 'Desain ramp kursi roda & segitiga siku-siku dengan orientasi diputar',
      activityMemahami: 'Eksplorasi Lab Segitiga Siku-Siku: mengubah posisi sudut referensi dan rotasi segitiga',
      activityMengaplikasi: 'Menamai sisi pada berbagai orientasi segitiga di E-LKPD Aktivitas 1 & Game Misi Surveyor',
      activityMerefleksi: 'Menjawab pertanyaan metakognitif tentang pengaruh sudut referensi terhadap nama sisi',
      assessmentForm: 'Latihan formatif adaptif (3 butir) & Evaluasi Akhir (Q1, Q2, Q11, Q16, Q21)',
      linkedQuestionIds: ['Q1', 'Q2', 'Q11', 'Q16', 'Q21'],
      successCriteria: 'Minimal 80% benar mengidentifikasi depan, samping, dan miring pada segitiga terputar',
      remedialPlan: 'Simulasi ulang identifikasi warna sisi pada segitiga dengan orientasi terbalik/miring',
      enrichmentPlan: 'Analisis segitiga siku-siku majemuk dengan garis tinggi ke sisi miring',
    },
  },
  {
    id: '1.1.2',
    subbabId: '1.1',
    codeLabel: 'IKTP 1.1.2',
    title: 'Perbandingan Trigonometri Tangen',
    statement: 'Siswa dapat menentukan perbandingan trigonometri tangen',
    diagramType: 'tangent-ratio',
    apersepsi: {
      hookQuestion:
        'Jika sebuah segitiga siku-siku diperbesar 3 kali lipat dengan sudut θ yang sama, apakah nilai perbandingan sisi depan terhadap sisi samping ikut berubah?',
      scenario:
        'Dua atap rumah memiliki kemiringan sudut 35° yang sama persis, tetapi rumah pertama lebarnya 4 meter dan rumah kedua lebarnya 8 meter. Tukang bangunan tahu bahwa perbandingan tinggi atap terhadap setengah bentangnya selalu sama untuk sudut 35°. Itulah gagasan dasar tangen!',
    },
    prerequisites: [
      'Menentukan sisi depan dan sisi samping terhadap sudut θ (IKTP 1.1.1)',
      'Konsep kesebangunan segitiga siku-siku dan perbandingan senilai',
    ],
    concepts: [
      {
        title: '1. Definisi Tangen (tan θ)',
        body: 'Tangen dari suatu sudut lancip θ pada segitiga siku-siku adalah perbandingan antara panjang sisi depan terhadap panjang sisi samping sudut θ.',
        formula: 'tan θ = (Sisi Depan) / (Sisi Samping)',
      },
      {
        title: '2. Invariansi Kesebangunan',
        body: 'Selama besar sudut θ tetap, nilai tan θ akan selalu konstan meskipun ukuran segitiganya diperbesar atau diperkecil (sebangun). Hal ini karena faktor skala k pada sisi depan dan sisi samping saling meniadakan: (k · depan) / (k · samping) = depan / samping.',
        formula: '△ kecil ~ △ besar ⇒ tan θ₁ = tan θ₂',
        note: 'Nilai tangen hanya bergantung pada besar sudut θ, bukan pada ukuran segitiga!',
      },
    ],
    examples: [
      {
        title: 'Menentukan Nilai Tangen dari Sisi Diketahui',
        context:
          'Pada segitiga siku-siku ABC (siku-siku di B), panjang AB = 12 cm dan BC = 9 cm. Tentukan tan A dan tan C.',
        steps: [
          'Langkah 1: Untuk sudut A, sisi depan adalah BC = 9 cm dan sisi samping adalah AB = 12 cm. Maka tan A = 9 / 12 = 3 / 4 = 0,75.',
          'Langkah 2: Untuk sudut C, sisi depan adalah AB = 12 cm dan sisi samping adalah BC = 9 cm. Maka tan C = 12 / 9 = 4 / 3 ≈ 1,33.',
        ],
        conclusion: 'tan A = 3/4 dan tan C = 4/3. Terlihat bahwa tan A · tan C = 1.',
      },
      {
        title: 'Menentukan Tangen jika Sisi Miring yang Diketahui',
        context:
          'Diketahui segitiga PQR siku-siku di Q dengan panjang sisi miring PR = 17 cm dan PQ = 8 cm. Tentukan nilai tan P.',
        steps: [
          'Langkah 1: Untuk ∠P, sisi samping = PQ = 8 cm, sisi miring = PR = 17 cm.',
          'Langkah 2: Hitung sisi depan QR dengan Teorema Pythagoras: QR = √(17² - 8²) = √(289 - 64) = √225 = 15 cm.',
          'Langkah 3: Hitung tan P = Depan / Samping = QR / PQ = 15 / 8.',
        ],
        conclusion: 'Nilai tan P = 15/8 = 1,875.',
      },
    ],
    misconceptions: [
      {
        myth: 'Segitiga yang ukurannya lebih besar memiliki nilai tan θ lebih besar untuk sudut θ yang sama.',
        truth:
          'Keliru. Segitiga dengan sudut lancip sama bersifat sebangun sehingga perbandingan depan/samping tetap sama.',
      },
      {
        myth: 'tan θ = sisi samping / sisi depan.',
        truth:
          'Terbalik! tan θ = sisi depan / sisi samping (ingat: "De-Sa" atau Depan per Samping).',
      },
    ],
    learningExperiences: {
      memahami:
        'Buka Lab Virtual & aktifkan mode "Skala Kesebangunan". Ubah panjang sisi tanpa mengubah sudut θ dan amati rasio Depan / Samping tetap konstan.',
      mengaplikasi:
        'Hitung nilai tan θ pada berbagai kombinasi tripel Pythagoras (3-4-5, 5-12-13, 8-15-17) dan bandingkan rasio tan untuk dua sudut lancip yang saling berpenyiku.',
      merefleksiPrompt:
        'Bagaimana kamu menjelaskan kepada teman sebangku mengapa sudut 30° pada penggaris segitiga kecil dan sudut 30° pada atap gedung memiliki nilai tangen yang identik?',
    },
    contextualApplication:
      'Standar kemiringan jalan (grade jalan raya) dinyatakan dalam persen, misalnya tanjakan 10% artinya tan θ = 10/100 = 0,10 (naik 10 meter setiap jarak mendatar 100 meter).',
    summary: [
      'tan θ = sisi depan / sisi samping.',
      'Nilai tan θ bergantung hanya pada besar sudut θ akibat sifat kesebangunan segitiga siku-siku.',
      'Jika salah satu sisi penyiku belum diketahui sedangkan sisi miring diketahui, gunakan Teorema Pythagoras terlebih dahulu.',
    ],
    followUp: {
      remedial:
        'Gunakan Lab Virtual untuk menguji 3 segitiga sebangun dengan sudut 37°, mencatat rasio depan/samping masing-masing, lalu melihat kesamaan hasil baginya.',
      enrichment:
        'Buktikan secara aljabar bahwa pada segitiga siku-siku ABC (siku-siku di C), selalu berlaku tan A · tan B = 1 dan hubungkan dengan gradien garis y = mx.',
    },
    formativeItems: [
      {
        id: 'F-112-1',
        iktpId: '1.1.2',
        difficulty: 'Mudah',
        cognitive: 'C2',
        question:
          'Segitiga DEF siku-siku di E memiliki panjang DE = 6 cm dan EF = 8 cm. Nilai tan D adalah...',
        options: ['3/4', '4/3', '3/5', '4/5'],
        correctIndex: 1,
        explanationCorrect:
          'Tepat! Terhadap ∠D, sisi depan adalah EF = 8 cm dan sisi samping adalah DE = 6 cm, sehingga tan D = 8/6 = 4/3.',
        explanationWrong:
          'Periksa kembali sisi depan dan samping dari ∠D. Sisi di hadapan ∠D adalah EF (8 cm) dan sisi sampingnya DE (6 cm), jadi tan D = 8/6 = 4/3.',
      },
      {
        id: 'F-112-2',
        iktpId: '1.1.2',
        difficulty: 'Sedang',
        cognitive: 'C4',
        question:
          'Dua segitiga siku-siku ABC dan PQR memiliki ∠A = ∠P = 40°. Panjang sisi samping ∠P adalah 3 kali panjang sisi samping ∠A. Perbandingan nilai tan P terhadap tan A adalah...',
        options: ['3 : 1', '1 : 3', '1 : 1', '9 : 1'],
        correctIndex: 2,
        explanationCorrect:
          'Analisis tepat! Karena kedua segitiga siku-siku memiliki satu pasang sudut lancip sama besar (40°), keduanya sebangun. Rasio sisi depan terhadap sisi samping tetap 1 : 1.',
        explanationWrong:
          'Ingat sifat kesebangunan! Jika sisi samping diperbesar 3 kali dan sudutnya tetap 40°, sisi depan juga ikut membesar 3 kali sehingga rasio tan P = tan A (perbandingan 1 : 1).',
      },
      {
        id: 'F-112-3',
        iktpId: '1.1.2',
        difficulty: 'Sulit',
        cognitive: 'C4',
        question:
          'Diketahui segitiga siku-siku ABC dengan siku-siku di C. Jika tan A = 5/12 dan keliling segitiga adalah 60 cm, maka panjang sisi miring AB adalah...',
        options: ['13 cm', '24 cm', '26 cm', '30 cm'],
        correctIndex: 2,
        explanationCorrect:
          'Hebat! Dari tan A = 5/12, misalkan sisi depan = 5k dan samping = 12k, maka sisi miring = √((5k)²+(12k)²) = 13k. Keliling = 5k+12k+13k = 30k = 60 ⇒ k = 2. Jadi AB = 13(2) = 26 cm.',
        explanationWrong:
          'Jangan langsung menjawab 13 cm! Rasio 5:12:13 dikalikan faktor skala k. Hitung keliling 5k + 12k + 13k = 30k = 60, sehingga k = 2 dan AB = 26 cm.',
      },
    ],
    traceability: {
      cpParent: 'Bab 1 / CP: Perbandingan Trigonometri',
      tpParent: 'Subbab 1.1 / TP: Perbandingan Trigonometri',
      iktpId: '1.1.2',
      iktpStatement: 'Siswa dapat menentukan perbandingan trigonometri tangen',
      prerequisites: 'Penamaan sisi segitiga siku-siku (1.1.1) & kesebangunan segitiga',
      coreMaterial: 'Definisi tan θ = depan / samping dan invariansi rasio pada segitiga sebangun',
      exampleContext: 'Kemiringan atap rumah dan grade tanjakan jalan raya',
      activityMemahami: 'Menguji perubahan skala sisi pada sudut tetap di Lab Virtual untuk membuktikan tan θ konstan',
      activityMengaplikasi: 'Menentukan nilai tan θ menggunakan tripel Pythagoras & perbandingan senilai',
      activityMerefleksi: 'Menjelaskan mengapa rasio tangen bergantung pada sudut, bukan besar kecilnya segitiga',
      assessmentForm: 'Latihan formatif adaptif (3 butir) & Evaluasi Akhir (Q3, Q4, Q12, Q17, Q22)',
      linkedQuestionIds: ['Q3', 'Q4', 'Q12', 'Q17', 'Q22'],
      successCriteria: 'Mampu menghitung tan θ tepat dan membuktikan kesamaan nilai tan pada segitiga sebangun',
      remedialPlan: 'Latihan terbimbing langkah Pythagoras + substitusi rasio depan/samping',
      enrichmentPlan: 'Masalah aljabar menentukan sisi segitiga siku-siku dari keliling/luas dan rasio tangen',
    },
  },
  {
    id: '1.1.3',
    subbabId: '1.1',
    codeLabel: 'IKTP 1.1.3',
    title: 'Aplikasi Perbandingan Trigonometri Tangen',
    statement: 'Siswa dapat mengaplikasikan perbandingan trigonometri tangen',
    diagramType: 'tangent-clinometer',
    apersepsi: {
      hookQuestion:
        'Bagaimana cara mengukur tinggi tiang bendera SMA Negeri 1 Pagerbarang tanpa harus memanjatnya dengan meteran?',
      scenario:
        'Dengan berbekal meteran tanah dan klinometer sederhana (alat pengukur sudut elevasi), seorang siswa berdiri pada jarak mendatar tertentu dari kaki tiang bendera, membidik puncak tiang, lalu menggunakan perbandingan tangen dan tinggi mata pengamat!',
    },
    prerequisites: [
      'Menentukan perbandingan tangen tan θ = depan / samping (IKTP 1.1.2)',
      'Memahami sudut elevasi (mendongak ke atas) dan sudut depresi (menunduk ke bawah)',
    ],
    concepts: [
      {
        title: '1. Sudut Elevasi dan Sudut Depresi',
        body: 'Sudut elevasi terbentuk antara garis horizontal mata pengamat dengan garis pandang ke atas menuju puncak objek. Sudut depresi terbentuk antara garis horizontal dengan garis pandang ke bawah menuju objek yang lebih rendah.',
        formula: 'Garis Horizontal ∥ Tanah ⇒ Sudut Depresi = Sudut Elevasi (berseberangan dalam)',
      },
      {
        title: '2. Model Tinggi Objek dengan Klinometer',
        body: 'Pada pengukuran tinggi tiang/gedung menggunakan klinometer, sisi depan segitiga siku-siku hanya mengukur selisih tinggi dari garis mata pengamat sampai puncak objek. Oleh karena itu, tinggi total objek harus dijumlahkan dengan tinggi mata pengamat dari permukaan tanah.',
        formula: 'Tinggi Total = (Jarak Mendatar × tan θ) + Tinggi Mata Pengamat',
        note: 'Kesalahan paling sering terjadi adalah melupakan penambahan tinggi mata pengamat!',
      },
    ],
    examples: [
      {
        title: 'Mengukur Tinggi Tiang Bendera Sekolah',
        context:
          'Seorang siswa (tinggi mata 1,6 m) berdiri sejauh 12 m dari kaki tiang bendera. Dengan klinometer, sudut elevasi ke puncak tiang adalah 42° (diketahui tan 42° ≈ 0,90). Berapakah perkiraan tinggi tiang bendera?',
        steps: [
          'Langkah 1: Identifikasi sisi terhadap sudut elevasi 42°: jarak mendatar 12 m = sisi samping; selisih tinggi puncak dari mata (h₁) = sisi depan.',
          'Langkah 2: Gunakan tan 42° = h₁ / 12 ⇒ h₁ = 12 × 0,90 = 10,8 m.',
          'Langkah 3: Tambahkan tinggi mata pengamat: Tinggi total = 10,8 + 1,6 = 12,4 m.',
        ],
        conclusion: 'Perkiraan tinggi tiang bendera adalah 12,4 meter.',
      },
    ],
    misconceptions: [
      {
        myth: 'Tinggi menara sama dengan jarak × tan θ tanpa memperhitungkan posisi pengamat.',
        truth:
          'Jika sudut diukur setinggi mata pengamat (misal 1,5 m–1,7 m), tinggi mata wajib ditambahkan ke hasil jarak × tan θ. Hanya jika pengamat membidik dari permukaan tanah (tinggi = 0 m) penjumlahan itu nol.',
      },
      {
        myth: 'Sudut depresi diukur terhadap garis vertikal dinding gedung.',
        truth:
          'Keliru! Baik sudut elevasi maupun sudut depresi selalu diukur terhadap garis mendatar (horizontal).',
      },
    ],
    learningExperiences: {
      memahami:
        'Operasikan Simulasi Lab Klinometer untuk melihat bagaimana jarak pengamat, sudut elevasi, dan tinggi mata membentuk segitiga siku-siku di atas garis horizontal.',
      mengaplikasi:
        'Selesaikan tantangan dua kali pengamatan (pengamat berpindah mendekati menara) pada Game Misi Surveyor dan E-LKPD Aktivitas 2.',
      merefleksiPrompt:
        'Menurutmu, pada sudut elevasi berapakah kesalahan pembacaan sudut sebesar 1° akan menghasilkan galat tinggi yang relatif kecil saat menggunakan klinometer?',
    },
    contextualApplication:
      'Teknik ini dipakai oleh petugas kehutanan (mengukur tinggi pohon dengan klinometer/hypsometer), pemetaan konstruksi, hingga pengukuran tinggi menara telekomunikasi.',
    summary: [
      'Tinggi bagian atas di atas garis pandang horizontal: h₁ = d × tan θ.',
      'Tinggi total objek = d × tan θ + tinggi mata pengamat.',
      'Sudut elevasi (ke atas) dan sudut depresi (ke bawah) selalu diukur dari garis horizontal.',
    ],
    followUp: {
      remedial:
        'Sketsa ulang soal cerita dengan menggambar garis horizontal putus-putus setinggi mata pengamat terlebih dahulu sebelum menuliskan rumus tan θ.',
      enrichment:
        'Selesaikan masalah dua titik pengamatan segaris (sudut α kemudian maju sejauh d menjadi sudut β) untuk mencari tinggi gedung tanpa mengetahui jarak awal ke gedung.',
    },
    formativeItems: [
      {
        id: 'F-113-1',
        iktpId: '1.1.3',
        difficulty: 'Mudah',
        cognitive: 'C3',
        question:
          'Sebuah pohon menghasilkan bayangan sepanjang 10 m di tanah datar saat sudut elevasi sinar matahari 50° (tan 50° ≈ 1,19). Tinggi pohon tersebut adalah...',
        options: ['8,4 m', '10,0 m', '11,9 m', '15,0 m'],
        correctIndex: 2,
        explanationCorrect:
          'Benar! Bayangan berada di tanah (sisi samping = 10 m), sudut elevasi matahari di ujung bayangan = 50°. Tinggi pohon = 10 × tan 50° = 10 × 1,19 = 11,9 m (tidak ada tinggi mata karena bayangan di permukaan tanah).',
        explanationWrong:
          'Perhatikan letak sudut elevasi 50° di ujung bayangan tanah. Tinggi pohon adalah sisi depan = samping × tan 50° = 10 × 1,19 = 11,9 m.',
      },
      {
        id: 'F-113-2',
        iktpId: '1.1.3',
        difficulty: 'Sedang',
        cognitive: 'C4',
        question:
          'Pengamat dengan tinggi mata 1,65 m berdiri 20 m dari gedung dan melihat puncaknya dengan sudut elevasi 37° (tan 37° ≈ 0,75). Tinggi gedung tersebut adalah...',
        options: ['15,00 m', '16,65 m', '26,67 m', '28,32 m'],
        correctIndex: 1,
        explanationCorrect:
          'Tepat! Selisih tinggi dari mata = 20 × 0,75 = 15,00 m. Karena pengamat melihat dari ketinggian mata 1,65 m, maka tinggi gedung = 15,00 + 1,65 = 16,65 m.',
        explanationWrong:
          'Jangan lupa menambahkan tinggi mata pengamat! 20 × 0,75 = 15,00 m baru merupakan tinggi di atas mata pengamat, lalu + 1,65 m = 16,65 m.',
      },
      {
        id: 'F-113-3',
        iktpId: '1.1.3',
        difficulty: 'Sulit',
        cognitive: 'C5',
        question:
          'Dari puncak mercusuar setinggi 40 m di atas permukaan laut, seorang penjaga melihat dua perahu segaris dengan sudut depresi berturut-turut 45° dan 26,6° (tan 26,6° ≈ 0,5). Jarak antara kedua perahu tersebut kira-kira...',
        options: ['20 m', '40 m', '60 m', '80 m'],
        correctIndex: 1,
        explanationCorrect:
          'Analisis akurat! Jarak perahu dekat (depresi 45°) = 40 / tan 45° = 40 m. Jarak perahu jauh (depresi 26,6°) = 40 / 0,5 = 80 m. Jadi jarak antarkedua perahu = 80 - 40 = 40 m.',
        explanationWrong:
          'Ubah sudut depresi menjadi sudut elevasi dari perahu (45° dan 26,6°). Jarak perahu 1 = 40 / tan 45° = 40 m, jarak perahu 2 = 40 / 0,5 = 80 m, selisihnya 40 m.',
      },
    ],
    traceability: {
      cpParent: 'Bab 1 / CP: Perbandingan Trigonometri',
      tpParent: 'Subbab 1.1 / TP: Perbandingan Trigonometri',
      iktpId: '1.1.3',
      iktpStatement: 'Siswa dapat mengaplikasikan perbandingan trigonometri tangen',
      prerequisites: 'Menentukan nilai tan θ (1.1.2), sudut elevasi & sudut depresi',
      coreMaterial: 'Pemodelan masalah kontekstual tinggi objek, jarak mendatar, bayangan, dan tinggi mata pengamat',
      exampleContext: 'Mengukur tinggi tiang bendera dengan klinometer & jarak dua perahu dari mercusuar',
      activityMemahami: 'Simulasi Lab Klinometer dengan variasi jarak, sudut elevasi, dan tinggi mata',
      activityMengaplikasi: 'Menyelesaikan E-LKPD Aktivitas 2 dan Coding Playground fungsi tinggiMenara()',
      activityMerefleksi: 'Mengevaluasi sumber galat pengukuran klinometer dan pentingnya tinggi mata pengamat',
      assessmentForm: 'Latihan formatif adaptif (3 butir) & Evaluasi Akhir (Q5, Q6, Q13, Q18, Q23, Q25, Q26)',
      linkedQuestionIds: ['Q5', 'Q6', 'Q13', 'Q18', 'Q23', 'Q25', 'Q26'],
      successCriteria: 'Mampu memodelkan masalah elevasi/depresi dengan benar termasuk memperhitungkan tinggi mata pengamat',
      remedialPlan: 'Sketsa terbimbing garis horizontal & segitiga bantu pada soal cerita elevasi',
      enrichmentPlan: 'Masalah dua titik pengamatan segaris tanpa mengetahui jarak awal objek',
    },
  },
  {
    id: '1.2.1',
    subbabId: '1.2',
    codeLabel: 'IKTP 1.2.1',
    title: 'Pemanfaatan Sinus dan Cosinus',
    statement: 'Siswa mampu memanfaatkan sinus dan cosinus',
    diagramType: 'sin-cos-ratio',
    apersepsi: {
      hookQuestion:
        'Mengapa perbandingan tangen tidak langsung cukup ketika yang diketahui justru panjang tangga (sisi miring) atau panjang tali layang-layang?',
      scenario:
        'Seorang petugas pemadam kebakaran menyandarkan tangga sepanjang 12 meter ke dinding gedung dengan sudut kemiringan aman 70° terhadap tanah. Untuk mengetahui ketinggian jendela yang terjangkau dan jarak kaki tangga dari dinding, panjang sisi miringlah yang diketahui—di sinilah sinus dan cosinus berperan!',
    },
    prerequisites: [
      'Menamai sisi depan, samping, dan miring segitiga siku-siku (IKTP 1.1.1)',
      'Memahami kapan memakai tan θ vs ketika sisi miring terlibat',
    ],
    concepts: [
      {
        title: '1. Definisi Sinus (sin θ)',
        body: 'Sinus dari sudut lancip θ adalah perbandingan antara panjang sisi depan dengan panjang sisi miring (hipotenusa).',
        formula: 'sin θ = (Sisi Depan) / (Sisi Miring)',
      },
      {
        title: '2. Definisi Cosinus (cos θ)',
        body: 'Cosinus dari sudut lancip θ adalah perbandingan antara panjang sisi samping dengan panjang sisi miring (hipotenusa).',
        formula: 'cos θ = (Sisi Samping) / (Sisi Miring)',
      },
      {
        title: '3. Memilih Rasio yang Tepat (Flowchart Keputusan)',
        body: 'Jika masalah melibatkan Depan & Samping (tanpa miring) → gunakan Tangen. Jika melibatkan Depan & Miring → gunakan Sinus. Jika melibatkan Samping & Miring → gunakan Cosinus.',
        formula: 'tan θ = sin θ / cos θ  dan  0 < sin θ < 1, 0 < cos θ < 1 (untuk 0° < θ < 90°)',
        note: 'Karena sisi miring selalu terpanjang pada segitiga siku-siku, nilai sinus dan cosinus sudut lancip selalu kurang dari 1.',
      },
    ],
    examples: [
      {
        title: 'Masalah Tangga Pemadam Kebakaran',
        context:
          'Tangga sepanjang 10 meter disandarkan ke dinding gedung membentuk sudut 53° terhadap lantai datar (sin 53° ≈ 0,8; cos 53° ≈ 0,6). Tentukan tinggi dinding yang dicapai ujung tangga dan jarak kaki tangga ke dinding.',
        steps: [
          'Langkah 1: Tangga adalah sisi miring (10 m). Tinggi dinding terhadap sudut 53° adalah sisi depan (t), sedangkan jarak kaki tangga ke dinding adalah sisi samping (x).',
          'Langkah 2: Cari tinggi dinding dengan sinus: sin 53° = t / 10 ⇒ t = 10 × 0,8 = 8 meter.',
          'Langkah 3: Cari jarak kaki tangga dengan cosinus: cos 53° = x / 10 ⇒ x = 10 × 0,6 = 6 meter.',
        ],
        conclusion: 'Ujung tangga mencapai ketinggian 8 m dan kaki tangga berjarak 6 m dari dinding.',
      },
    ],
    misconceptions: [
      {
        myth: 'Nilai sinus atau cosinus suatu sudut pada segitiga siku-siku bisa lebih dari 1, seperti sin θ = 1,25.',
        truth:
          'Mustahil untuk sudut nyata pada segitiga siku-siku! Sisi miring selalu lebih panjang daripada sisi depan maupun sisi samping, sehingga nilai sin θ dan cos θ selalu berada di antara 0 dan 1 untuk sudut lancip.',
      },
      {
        myth: 'Selalu memakai tan θ untuk semua soal cerita segitiga siku-siku.',
        truth:
          'Keliru. Gunakan Flowchart Interaktif untuk memeriksa keterlibatan sisi miring (panjang tangga, tali layangan, panjang lintasan miring).',
      },
    ],
    learningExperiences: {
      memahami:
        'Jelajahi Flowchart Interaktif Pemilihan Rasio (sin, cos, atau tan) dan bandingkan perubahan nilai sin θ dan cos θ di Lab Virtual.',
      mengaplikasi:
        'Selesaikan kasus tali layang-layang, lintasan pesawat saat lepas landas, dan tangga bersandar pada E-LKPD Aktivitas 3.',
      merefleksiPrompt:
        'Bagaimana cara tercepat memastikan apakah sebuah masalah nyata diselesaikan menggunakan sinus, cosinus, atau tangen?',
    },
    contextualApplication:
      'Dalam navigasi penerbangan dan fisika mekanika, gaya atau kecepatan pada bidang miring selalu diuraikan menjadi komponen horizontal (F · cos θ) dan komponen vertikal (F · sin θ).',
    summary: [
      'sin θ = depan / miring dan cos θ = samping / miring.',
      'Gunakan sin atau cos ketika sisi miring diketahui atau ditanyakan.',
      'Untuk sudut lancip, 0 < sin θ < 1 dan 0 < cos θ < 1.',
    ],
    followUp: {
      remedial:
        'Latihan klasifikasi soal menggunakan Flowchart Keputusan (Depan-Samping-Miring) sebelum menghitung angkanya.',
      enrichment:
        'Uraikan perpindahan kapal/pesawat berarah sudut tertentu menjadi jarak ke timur (cos) dan jarak ke utara (sin), lalu hitung jarak totalnya.',
    },
    formativeItems: [
      {
        id: 'F-121-1',
        iktpId: '1.2.1',
        difficulty: 'Mudah',
        cognitive: 'C2',
        question:
          'Seorang anak menerbangkan layang-layang dengan panjang benang terulur lurus 50 m dan sudut elevasi 37° (sin 37° ≈ 0,6; cos 37° ≈ 0,8). Untuk mencari ketinggian layang-layang dari tangan anak, perbandingan yang paling tepat digunakan adalah...',
        options: ['tan 37°', 'sin 37°', 'cos 37°', '1 / tan 37°'],
        correctIndex: 1,
        explanationCorrect:
          'Benar! Panjang benang (50 m) adalah sisi miring, sedangkan ketinggian adalah sisi depan sudut 37°. Hubungan Depan dan Miring adalah Sinus (sin 37° = h / 50 ⇒ h = 30 m).',
        explanationWrong:
          'Perhatikan informasi yang diketahui: panjang benang = sisi miring, sedangkan tinggi = sisi depan. Kombinasi Depan & Miring menggunakan Sinus.',
      },
      {
        id: 'F-121-2',
        iktpId: '1.2.1',
        difficulty: 'Sedang',
        cognitive: 'C4',
        question:
          'Sebuah pesawat lepas landas dengan sudut tanjak tetap 15° (sin 15° ≈ 0,26; cos 15° ≈ 0,97) dan menempuh lintasan udara lurus sejauh 2.000 m. Ketinggian pesawat dan jarak horizontal yang ditempuh di atas tanah berturut-turut adalah...',
        options: [
          '520 m dan 1.940 m',
          '1.940 m dan 520 m',
          '520 m dan 2.000 m',
          '1.000 m dan 1.732 m',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Tepat! Ketinggian = 2.000 × sin 15° = 2.000 × 0,26 = 520 m. Jarak horizontal = 2.000 × cos 15° = 2.000 × 0,97 = 1.940 m.',
        explanationWrong:
          'Ingat: komponen vertikal (depan) memakai sin 15° (2000 × 0,26 = 520 m) dan komponen mendatar (samping) memakai cos 15° (2000 × 0,97 = 1.940 m).',
      },
      {
        id: 'F-121-3',
        iktpId: '1.2.1',
        difficulty: 'Sulit',
        cognitive: 'C5',
        question:
          'Seorang siswa mengklaim menemukan sebuah segitiga siku-siku di mana panjang sisi depan sudut α adalah 9 cm dan sin α = 1,2. Penilaian yang paling tepat terhadap klaim tersebut adalah...',
        options: [
          'Benar, jika sisi miringnya 7,5 cm',
          'Benar, asalkan sudut α lebih dari 60°',
          'Salah, karena sisi miring tidak mungkin lebih pendek daripada sisi depan (sin α selalu ≤ 1)',
          'Salah, karena seharusnya tan α yang bernilai 1,2 bukan sin α',
        ],
        correctIndex: 2,
        explanationCorrect:
          'Analisis kritis tepat! Jika sin α = 1,2 = 9 / miring, maka sisi miring = 7,5 cm < 9 cm, yang melanggar sifat segitiga siku-siku bahwa sisi miring selalu terpanjang.',
        explanationWrong:
          'Cek kembali syarat dasar hipotenusa! Sisi miring harus > sisi depan sehingga nilai sin α pada segitiga siku-siku tidak mungkin > 1.',
      },
    ],
    traceability: {
      cpParent: 'Bab 1 / CP: Perbandingan Trigonometri',
      tpParent: 'Subbab 1.2 / TP: Pemanfaatan Perbandingan Trigonometri',
      iktpId: '1.2.1',
      iktpStatement: 'Siswa mampu memanfaatkan sinus dan cosinus',
      prerequisites: 'Penamaan sisi segitiga siku-siku (1.1.1) & konsep rasio trigonometri',
      coreMaterial: 'Definisi sin θ = depan/miring, cos θ = samping/miring, serta strategi memilih sin/cos/tan',
      exampleContext: 'Tangga pemadam kebakaran, tali layang-layang, lintasan lepas landas pesawat',
      activityMemahami: 'Eksplorasi Flowchart Interaktif untuk memutuskan penggunaan sin, cos, atau tan',
      activityMengaplikasi: 'Menghitung komponen tinggi & jarak mendatar pada E-LKPD Aktivitas 3 & Lab Virtual',
      activityMerefleksi: 'Menilai kelayakan klaim matematis nilai sin/cos > 1 pada segitiga siku-siku',
      assessmentForm: 'Latihan formatif adaptif (3 butir) & Evaluasi Akhir (Q7, Q8, Q14, Q19, Q24, Q27)',
      linkedQuestionIds: ['Q7', 'Q8', 'Q14', 'Q19', 'Q24', 'Q27'],
      successCriteria: 'Mampu memilih sin/cos dengan tepat saat sisi miring terlibat dan memvalidasi batas nilai ≤ 1',
      remedialPlan: 'Latihan berpasangan memakai Flowchart Keputusan sebelum substitusi numerik',
      enrichmentPlan: 'Penguraian vektor perpindahan dan gaya bidang miring dalam konteks fisika dasar',
    },
  },
  {
    id: '1.2.2',
    subbabId: '1.2',
    codeLabel: 'IKTP 1.2.2',
    title: 'Sudut Istimewa Perbandingan Trigonometri',
    statement: 'Siswa dapat menentukan sudut istimewa perbandingan trigonometri',
    diagramType: 'special-angles',
    apersepsi: {
      hookQuestion:
        'Mengapa tanpa kalkulator sekalipun, kita bisa mengetahui nilai eksak sin 30°, cos 45°, dan tan 60° dalam bentuk pecahan akar?',
      scenario:
        'Penggaris segitiga yang ada di kotak alat tulismu sebenarnya mewakili dua segitiga istimewa: segitiga siku-siku sama kaki (45°-45°-90°) dan setengah dari segitiga sama sisi (30°-60°-90°). Dari dua bangun sederhana itulah seluruh tabel sudut istimewa diturunkan!',
    },
    prerequisites: [
      'Mengenal perbandingan sin θ, cos θ, dan tan θ (IKTP 1.1.2 & 1.2.1)',
      'Operasi bentuk akar kuadrat dan merasionalkan penyebut (misal 1/√2 = ½√2)',
    ],
    concepts: [
      {
        title: '1. Penurunan Sudut 45° (Segitiga Siku-Siku Sama Kaki)',
        body: 'Misalkan dua kaki penyiku panjangnya 1 satuan. Dengan Pythagoras, sisi miring = √(1² + 1²) = √2. Maka sin 45° = 1/√2 = ½√2, cos 45° = 1/√2 = ½√2, dan tan 45° = 1/1 = 1.',
        formula: 'Sisi (1, 1, √2) ⇒ sin 45° = cos 45° = ½√2 ; tan 45° = 1',
      },
      {
        title: '2. Penurunan Sudut 30° dan 60° (Setengah Segitiga Sama Sisi)',
        body: 'Belah segitiga sama sisi bersisi 2 satuan menjadi dua segitiga siku-siku yang kongruen. Alas menjadi 1 satuan, sisi miring 2 satuan, dan tinggi = √(2² - 1²) = √3 satuan. Sudut di puncak 30° dan sudut alas 60°.',
        formula:
          'Sisi (1, √3, 2) ⇒ sin 30° = cos 60° = ½ ; cos 30° = sin 60° = ½√3 ; tan 30° = ⅓√3 ; tan 60° = √3',
      },
      {
        title: '3. Pola Sudut Batas 0° dan 90°',
        body: 'Saat θ mendekati 0°, sisi depan mendekati 0 dan sisi samping mendekati sisi miring: sin 0° = 0, cos 0° = 1, tan 0° = 0. Saat θ mendekati 90°, sisi depan mendekati sisi miring dan sisi samping mendekati 0: sin 90° = 1, cos 90° = 0, sedangkan tan 90° tak terdefinisi (pembagian dengan 0).',
        formula: 'sin(0°,30°,45°,60°,90°) = ½√0, ½√1, ½√2, ½√3, ½√4',
        note: 'Pola ½√n (n = 0,1,2,3,4) memudahkan verifikasi nilai sinus sudut istimewa, dan cosinus merupakan kebalikan urutannya!',
      },
    ],
    examples: [
      {
        title: 'Aplikasi Sudut Istimewa Tanpa Kalkulator',
        context:
          'Sebuah tangga panjangnya 8 meter bersandar pada tembok dengan sudut 60° terhadap lantai. Berapa tinggi tembok yang disentuh tangga dan jarak kaki tangga ke tembok?',
        steps: [
          'Langkah 1: Tinggi tembok (sisi depan) = 8 × sin 60° = 8 × (½√3) = 4√3 meter (≈ 6,93 m).',
          'Langkah 2: Jarak kaki tangga ke tembok (sisi samping) = 8 × cos 60° = 8 × ½ = 4 meter.',
        ],
        conclusion: 'Tinggi yang dicapai tepat 4√3 meter dan jarak kaki tangga 4 meter.',
      },
    ],
    misconceptions: [
      {
        myth: 'sin 30° + sin 30° = sin 60°, atau sin(A + B) = sin A + sin B.',
        truth:
          'Salah besar! sin 30° + sin 30° = ½ + ½ = 1, sedangkan sin 60° = ½√3 ≈ 0,866. Fungsi sinus bukan fungsi linear!',
      },
      {
        myth: 'tan 90° bernilai 0 atau 1.',
        truth:
          'Keliru. tan 90° = sin 90° / cos 90° = 1 / 0 yang tak terdefinisi dalam bilangan real.',
      },
    ],
    learningExperiences: {
      memahami:
        'Eksplorasi Lab Lingkaran Satuan & Sudut Istimewa untuk melihat pembentukan koordinat (cos θ, sin θ) pada 0°, 30°, 45°, 60°, dan 90° secara eksak.',
      mengaplikasi:
        'Selesaikan soal tangga 30°/45°/60° dan evaluasi ekspresi aljabar sudut istimewa di Game & Evaluasi Akhir tanpa kalkulator.',
      merefleksiPrompt:
        'Mengapa kita lebih baik mempertahankan bentuk eksak seperti 4√3 daripada membulatkannya terlalu dini saat menyelesaikan masalah matematika lanjutan?',
    },
    contextualApplication:
      'Arsitek dan teknisi sering memilih sudut 30°, 45°, atau 60° pada perancangan struktur rangka atap (truss) dan penyangga panel surya karena perhitungannya eksak dan cepat diverifikasi di lapangan.',
    summary: [
      'Nilai sin(0°, 30°, 45°, 60°, 90°) mengikuti pola eksak 0, ½, ½√2, ½√3, 1.',
      'Nilai cos mengikuti urutan terbalik: 1, ½√3, ½√2, ½, 0.',
      'tan(0°, 30°, 45°, 60°, 90°) = 0, ⅓√3, 1, √3, tak terdefinisi.',
    ],
    followUp: {
      remedial:
        'Bangun ulang segitiga sama sisi bersisi 2 dan persegi bersisi 1 di kertas/Lab Virtual untuk menurunkan kembali rasio 30°, 45°, dan 60° daripada sekadar menghafal.',
      enrichment:
        'Gunakan kombinasi sudut 30° dan 60° pada masalah dua pengamatan segaris untuk menentukan tinggi objek secara eksak dalam bentuk akar.',
    },
    formativeItems: [
      {
        id: 'F-122-1',
        iktpId: '1.2.2',
        difficulty: 'Mudah',
        cognitive: 'C2',
        question: 'Nilai eksak dari sin 30° + cos 60° adalah...',
        options: ['½', '1', '√3', '½√2'],
        correctIndex: 1,
        explanationCorrect:
          'Benar! sin 30° = ½ dan cos 60° = ½, sehingga ½ + ½ = 1.',
        explanationWrong:
          'Cek tabel sudut istimewa: sin 30° = ½ dan cos 60° = ½, jumlahnya tepat 1.',
      },
      {
        id: 'F-122-2',
        iktpId: '1.2.2',
        difficulty: 'Sedang',
        cognitive: 'C3',
        question:
          'Nilai dari (tan 60° · sin 60°) / cos 30° adalah...',
        options: ['1', '½√3', '√3', '3'],
        correctIndex: 2,
        explanationCorrect:
          'Tepat! tan 60° = √3, sin 60° = ½√3, dan cos 30° = ½√3. Karena sin 60° = cos 30°, keduanya saling membagi menjadi 1, menyisakan √3.',
        explanationWrong:
          'Substitusikan nilai eksak: tan 60° = √3, sin 60° = ½√3, cos 30° = ½√3. Jadi (√3 · ½√3) / (½√3) = √3.',
      },
      {
        id: 'F-122-3',
        iktpId: '1.2.2',
        difficulty: 'Sulit',
        cognitive: 'C4',
        question:
          'Pada suatu tiang vertikal, sudut elevasi ke puncak dari titik A adalah 30°. Jika pengamat berjalan mendekati tiang sejauh 20 meter ke titik B, sudut elevasinya menjadi 60°. Tinggi tiang di atas garis horizontal mata adalah...',
        options: ['10 m', '10√3 m', '20 m', '20√3 m'],
        correctIndex: 1,
        explanationCorrect:
          'Brilian! Misal jarak dari B ke tiang = x. Maka h = x tan 60° = x√3 dan h = (x + 20) tan 30° = (x + 20)/√3. Samakan keduanya: 3x = x + 20 ⇒ 2x = 20 ⇒ x = 10 m. Jadi h = 10√3 m.',
        explanationWrong:
          'Gunakan dua persamaan: h = x√3 dan h = (x + 20)/√3. Selesaikan untuk x = 10 m, maka tinggi h = 10√3 m.',
      },
    ],
    traceability: {
      cpParent: 'Bab 1 / CP: Perbandingan Trigonometri',
      tpParent: 'Subbab 1.2 / TP: Pemanfaatan Perbandingan Trigonometri',
      iktpId: '1.2.2',
      iktpStatement: 'Siswa dapat menentukan sudut istimewa perbandingan trigonometri',
      prerequisites: 'Definisi sin, cos, tan (1.1.2, 1.2.1) & penyederhanaan bentuk akar',
      coreMaterial: 'Penurunan geometris & nilai eksak sin, cos, tan untuk 0°, 30°, 45°, 60°, 90°',
      exampleContext: 'Penggaris segitiga 45° & 30°-60°, penyangga panel surya, dua sudut elevasi',
      activityMemahami: 'Eksplorasi Lab Lingkaran Satuan & Segitiga Pembangun Sudut Istimewa',
      activityMengaplikasi: 'Menyelesaikan operasi & masalah nyata sudut istimewa tanpa kalkulator',
      activityMerefleksi: 'Menyadari keunggulan bentuk akar eksak dan menghindari kesalahan linearitas sin(A+B)',
      assessmentForm: 'Latihan formatif adaptif (3 butir) & Evaluasi Akhir (Q9, Q10, Q15, Q20, Q24, Q27)',
      linkedQuestionIds: ['Q9', 'Q10', 'Q15', 'Q20', 'Q24', 'Q27'],
      successCriteria: 'Mampu menurunkan dan menggunakan nilai eksak sudut istimewa dalam operasi maupun soal cerita',
      remedialPlan: 'Pembuktian ulang segitiga (1,1,√2) dan (1,√3,2) serta pencocokan kartu sudut istimewa',
      enrichmentPlan: 'Masalah tinggi objek dengan dua titik pengamatan bersudut 30° dan 60° atau 45°',
    },
  },
];

export const SPECIAL_ANGLES_TABLE = [
  { angle: 0, rad: '0', sin: '0', cos: '1', tan: '0', sinNum: 0, cosNum: 1, tanNum: 0 },
  { angle: 30, rad: 'π/6', sin: '1/2', cos: '1/2 √3', tan: '1/3 √3', sinNum: 0.5, cosNum: Math.sqrt(3) / 2, tanNum: 1 / Math.sqrt(3) },
  { angle: 45, rad: 'π/4', sin: '1/2 √2', cos: '1/2 √2', tan: '1', sinNum: Math.SQRT1_2, cosNum: Math.SQRT1_2, tanNum: 1 },
  { angle: 60, rad: 'π/3', sin: '1/2 √3', cos: '1/2', tan: '√3', sinNum: Math.sqrt(3) / 2, cosNum: 0.5, tanNum: Math.sqrt(3) },
  { angle: 90, rad: 'π/2', sin: '1', cos: '0', tan: 'Tak terdefinisi', sinNum: 1, cosNum: 0, tanNum: null },
];
