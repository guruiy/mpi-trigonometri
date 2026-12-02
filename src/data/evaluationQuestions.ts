import { EvaluationQuestion } from '../types';

/**
 * Distribusi Final 27 Soal Evaluasi (Mode Manual - Total Skor = 100):
 * - Pilihan Ganda Tunggal (10 soal × 3 poin = 30 poin): Q1–Q10 (2 soal per IKTP)
 * - Pilihan Ganda Kompleks (5 soal × 4 poin = 20 poin): Q11–Q15 (1 soal per IKTP, skor parsial)
 * - Benar / Salah (5 soal × 2 poin = 10 poin): Q16–Q20 (1 soal per IKTP)
 * - Menjodohkan (3 soal × 6 poin = 18 poin): Q21–Q23 (3 pasang per soal × 2 poin)
 * - Isian Singkat (2 soal × 4 poin = 8 poin): Q24–Q25
 * - Uraian Analitik (2 soal × 7 poin = 14 poin): Q26–Q27
 * Total = 27 soal, Skor Maksimal = 100.
 */
export const EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  // === PILIHAN GANDA TUNGGAL (10 SOAL × 3 POIN = 30 POIN) ===
  {
    id: 'Q1',
    numberLabel: 'Q1',
    type: 'single',
    iktpId: '1.1.1',
    indicator: 'Mengidentifikasi sisi depan, samping, dan miring pada segitiga siku-siku terputar',
    cognitive: 'C3',
    difficulty: 'Mudah',
    maxScore: 3,
    prompt:
      'Sebuah segitiga siku-siku MNO siku-siku di titik N dengan sudut referensi α berada di titik O. Urutan sisi depan, sisi samping, dan sisi miring terhadap sudut α adalah...',
    options: [
      'MN, NO, MO',
      'NO, MN, MO',
      'MO, NO, MN',
      'MN, MO, NO',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Tepat! Karena siku-siku di N, sisi miring adalah MO. Terhadap sudut α di O, sisi di seberangnya adalah MN (depan) dan sisi yang mengapitnya adalah NO (samping).',
    explanationWrong:
      'Perhatikan letak sudut referensi di titik O. Sisi di hadapan titik O adalah MN (depan), sedangkan NO menempel pada titik O (samping), dan MO di hadapan sudut 90° N (miring).',
  },
  {
    id: 'Q2',
    numberLabel: 'Q2',
    type: 'single',
    iktpId: '1.1.1',
    indicator: 'Menganalisis perubahan peran sisi pada segitiga siku-siku majemuk (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sulit',
    maxScore: 3,
    prompt:
      'Diketahui persegi panjang ABCD dengan diagonal AC. Titik E terletak pada AC sehingga DE ⊥ AC. Jika diamati segitiga siku-siku ADE dengan sudut referensi ∠DAE, manakah pernyataan yang tepat tentang sisi AD dan DE?',
    options: [
      'AD adalah sisi samping dan DE adalah sisi miring',
      'AD adalah sisi miring dan DE adalah sisi depan',
      'AD adalah sisi depan dan DE adalah sisi samping',
      'AD adalah sisi miring dan AE adalah sisi depan',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Analisis cermat! Pada △ADE, sudut siku-sikunya di E (karena DE ⊥ AC), sehingga sisi di hadapan ∠E yaitu AD menjadi sisi miring, dan sisi di hadapan ∠DAE adalah DE (sisi depan).',
    explanationWrong:
      'Fokus pada △ADE saja: sudut 90° berada di titik E! Maka sisi terpanjang di hadapan sudut E adalah AD (sisi miring), sedangkan sisi di seberang sudut DAE adalah DE (sisi depan).',
  },
  {
    id: 'Q3',
    numberLabel: 'Q3',
    type: 'single',
    iktpId: '1.1.2',
    indicator: 'Menentukan nilai tangen dari segitiga siku-siku menggunakan Teorema Pythagoras',
    cognitive: 'C3',
    difficulty: 'Sedang',
    maxScore: 3,
    prompt:
      'Segitiga KLM siku-siku di L memiliki sisi miring KM = 25 cm dan panjang LM = 7 cm. Nilai tan M adalah...',
    options: ['7/24', '24/7', '7/25', '24/25'],
    correctIndex: 1,
    explanationCorrect:
      'Benar! Hitung KL = √(25² - 7²) = √(625 - 49) = √576 = 24 cm. Terhadap ∠M, sisi depan adalah KL = 24 cm dan sisi samping adalah LM = 7 cm, sehingga tan M = 24/7.',
    explanationWrong:
      'Hitung dulu panjang KL dengan Pythagoras (√(25² - 7²) = 24 cm). Untuk sudut M, sisi depan adalah KL (24) dan sisi samping adalah LM (7), jadi tan M = 24/7.',
  },
  {
    id: 'Q4',
    numberLabel: 'Q4',
    type: 'single',
    iktpId: '1.1.2',
    indicator: 'Menganalisis hubungan tangen dua sudut penyiku pada segitiga siku-siku (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sulit',
    maxScore: 3,
    prompt:
      'Pada segitiga siku-siku PQR dengan siku-siku di Q, diketahui tan P = 0,4 dan panjang PQ = 15 cm. Luas segitiga PQR adalah...',
    options: ['45 cm²', '60 cm²', '90 cm²', '180 cm²'],
    correctIndex: 0,
    explanationCorrect:
      'Hebat! tan P = QR / PQ ⇒ 0,4 = QR / 15 ⇒ QR = 6 cm. Luas = ½ × PQ × QR = ½ × 15 × 6 = 45 cm².',
    explanationWrong:
      'Gunakan tan P = QR / PQ = 0,4 untuk mencari QR = 15 × 0,4 = 6 cm. Lalu hitung Luas = ½ × alas × tinggi = ½ × 15 × 6 = 45 cm².',
  },
  {
    id: 'Q5',
    numberLabel: 'Q5',
    type: 'single',
    iktpId: '1.1.3',
    indicator: 'Mengaplikasikan perbandingan tangen dalam masalah klinometer',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 3,
    prompt:
      'Seorang siswa dengan tinggi mata 1,5 m berdiri sejauh 15 m dari dasar menara sekolah dan membidik puncak menara dengan sudut elevasi 38° (tan 38° ≈ 0,78). Tinggi menara tersebut adalah...',
    options: ['11,7 m', '13,2 m', '19,2 m', '20,7 m'],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Selisih tinggi dari garis mata = 15 × 0,78 = 11,7 m. Ditambah tinggi mata pengamat 1,5 m menjadi 11,7 + 1,5 = 13,2 m.',
    explanationWrong:
      'Hasil 15 × 0,78 = 11,7 m baru mengukur tinggi menara di atas garis mata pengamat. Jangan lupa menjumlahkan tinggi mata 1,5 m sehingga menjadi 13,2 m.',
  },
  {
    id: 'Q6',
    numberLabel: 'Q6',
    type: 'single',
    iktpId: '1.1.3',
    indicator: 'Mengevaluasi selisih jarak menggunakan sudut depresi (HOTS)',
    cognitive: 'C5',
    difficulty: 'Sulit',
    maxScore: 3,
    prompt:
      'Dari atap gedung setinggi 36 m, seorang pengamat melihat dua mobil terparkir segaris di halaman dengan sudut depresi 53° dan 37° (tan 53° ≈ 4/3 dan tan 37° ≈ 3/4). Jarak antara kedua mobil tersebut adalah...',
    options: ['21 m', '27 m', '48 m', '75 m'],
    correctIndex: 0,
    explanationCorrect:
      'Cermat! Jarak mobil dekat = 36 / (4/3) = 27 m. Jarak mobil jauh = 36 / (3/4) = 48 m. Selisih jarak kedua mobil = 48 - 27 = 21 m.',
    explanationWrong:
      'Hitung masing-masing jarak horizontal: d₁ = 36 / tan 53° = 27 m dan d₂ = 36 / tan 37° = 48 m. Karena kedua mobil segaris di sisi yang sama, jaraknya = 48 - 27 = 21 m.',
  },
  {
    id: 'Q7',
    numberLabel: 'Q7',
    type: 'single',
    iktpId: '1.2.1',
    indicator: 'Memanfaatkan sinus dan cosinus untuk menentukan komponen vertikal dan mendatar',
    cognitive: 'C3',
    difficulty: 'Mudah',
    maxScore: 3,
    prompt:
      'Sebuah tangga sepanjang 10 m bersandar ke tembok dan membentuk sudut 37° terhadap lantai (sin 37° ≈ 0,6; cos 37° ≈ 0,8). Jarak kaki tangga ke tembok adalah...',
    options: ['6 m', '7,5 m', '8 m', '12,5 m'],
    correctIndex: 2,
    explanationCorrect:
      'Benar! Jarak kaki tangga ke tembok berada di samping sudut 37° sehingga memakai cosinus: x = 10 × cos 37° = 10 × 0,8 = 8 m.',
    explanationWrong:
      'Jarak kaki tangga ke tembok adalah sisi samping sudut 37° (bukan sisi depan). Gunakan cos 37° = x / 10 ⇒ x = 10 × 0,8 = 8 m.',
  },
  {
    id: 'Q8',
    numberLabel: 'Q8',
    type: 'single',
    iktpId: '1.2.1',
    indicator: 'Menghubungkan rasio cosinus dengan luas dan sisi segitiga siku-siku (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sulit',
    maxScore: 3,
    prompt:
      'Pada segitiga siku-siku ABC (siku-siku di B), diketahui cos A = 8/17 dan panjang BC = 30 cm. Panjang sisi miring AC adalah...',
    options: ['16 cm', '32 cm', '34 cm', '51 cm'],
    correctIndex: 2,
    explanationCorrect:
      'Tepat! Dari cos A = 8/17, sisi samping AB = 8k dan miring AC = 17k, maka sisi depan BC = √(17² - 8²)k = 15k. Karena BC = 30 cm, diperoleh k = 2. Jadi AC = 17 × 2 = 34 cm.',
    explanationWrong:
      'Perhatikan bahwa BC = 30 cm adalah sisi DEPAN sudut A, bukan samping! Cari faktor rasio sisi depan dari tripel 8-15-17: 15k = 30 ⇒ k = 2 ⇒ AC = 17k = 34 cm.',
  },
  {
    id: 'Q9',
    numberLabel: 'Q9',
    type: 'single',
    iktpId: '1.2.2',
    indicator: 'Menentukan nilai operasi perbandingan trigonometri sudut istimewa',
    cognitive: 'C3',
    difficulty: 'Mudah',
    maxScore: 3,
    prompt:
      'Nilai eksak dari (sin 30° · cos 30°) + (cos 60° · sin 60°) adalah...',
    options: ['½', '½√2', '½√3', '1'],
    correctIndex: 2,
    explanationCorrect:
      'Tepat! (½ · ½√3) + (½ · ½√3) = ¼√3 + ¼√3 = ½√3.',
    explanationWrong:
      'Substitusikan nilai eksak: sin 30° = ½, cos 30° = ½√3, cos 60° = ½, sin 60° = ½√3. Hasilnya ¼√3 + ¼√3 = ½√3.',
  },
  {
    id: 'Q10',
    numberLabel: 'Q10',
    type: 'single',
    iktpId: '1.2.2',
    indicator: 'Menganalisis masalah kontekstual menggunakan sudut istimewa (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 3,
    prompt:
      'Sebuah jalur landai (ramp) memiliki panjang lintasan miring 6 meter dengan sudut kemiringan 30° terhadap tanah datar. Beda tinggi ujung ramp dari tanah adalah...',
    options: ['3 m', '3√2 m', '3√3 m', '2√3 m'],
    correctIndex: 0,
    explanationCorrect:
      'Benar! Beda tinggi (sisi depan) = 6 × sin 30° = 6 × ½ = 3 meter.',
    explanationWrong:
      'Panjang lintasan miring 6 m adalah sisi miring, dan beda tinggi adalah sisi depan sudut 30°. Gunakan sin 30° = ½ ⇒ h = 6 × ½ = 3 m.',
  },

  // === PILIHAN GANDA KOMPLEKS (5 SOAL × 4 POIN = 20 POIN, SKOR PARSIAL) ===
  {
    id: 'Q11',
    numberLabel: 'Q11',
    type: 'complex',
    iktpId: '1.1.1',
    indicator: 'Mengevaluasi pernyataan penamaan sisi dan sifat segitiga siku-siku (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 4,
    prompt:
      'Diketahui segitiga siku-siku ABC dengan ∠C = 90°, panjang AB = 10 cm, AC = 6 cm, dan BC = 8 cm. Pilih SEMUA pernyataan yang benar di bawah ini:',
    options: [
      'Sisi miring segitiga tersebut selalu AB baik untuk sudut referensi ∠A maupun ∠B.',
      'Untuk sudut referensi ∠A, sisi depannya adalah AC.',
      'Untuk sudut referensi ∠B, sisi sampingnya adalah BC.',
      'Jika segitiga diputar 180°, sisi depan terhadap ∠A tetap BC.',
    ],
    correctIndices: [0, 2, 3],
    explanationCorrect:
      'Analisis lengkap! Pilihan 1, 3, dan 4 benar. Pilihan 2 keliru karena terhadap ∠A, sisi di seberangnya adalah BC (bukan AC).',
    explanationWrong:
      'Periksa sudut siku-siku di C: sisi miring selalu AB. Terhadap ∠A, sisi depan = BC (bukan AC). Terhadap ∠B, sisi samping = BC. Rotasi tidak mengubah letak sisi relatif terhadap sudutnya.',
  },
  {
    id: 'Q12',
    numberLabel: 'Q12',
    type: 'complex',
    iktpId: '1.1.2',
    indicator: 'Menganalisis kesebangunan dan perbandingan tangen pada dua segitiga (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sulit',
    maxScore: 4,
    prompt:
      'Segitiga siku-siku PQR (siku-siku di Q) memiliki PQ = 4 cm dan QR = 3 cm. Segitiga sebangun P\'Q\'R\' memiliki semua panjang sisi 2,5 kali panjang sisi △PQR. Pilih SEMUA pernyataan yang benar:',
    options: [
      'Nilai tan P = 3/4 dan tan P\' = 3/4.',
      'Nilai tan P\' = 2,5 × tan P.',
      'Hasil kali tan P · tan R bernilai 1.',
      'Panjang sisi miring P\'R\' adalah 12,5 cm.',
    ],
    correctIndices: [0, 2, 3],
    explanationCorrect:
      'Brilian! Nilai tan tetap 3/4 meskipun segitiga diperbesar 2,5 kali. Selain itu tan P · tan R = (3/4)(4/3) = 1, dan P\'R\' = 5 × 2,5 = 12,5 cm.',
    explanationWrong:
      'Ingat bahwa pembesaran skala 2,5 kali memperbesar pembilang dan penyebut bersama-sama sehingga tan P\' tetap sama dengan tan P (bukan 2,5 kalinya).',
  },
  {
    id: 'Q13',
    numberLabel: 'Q13',
    type: 'complex',
    iktpId: '1.1.3',
    indicator: 'Mengevaluasi strategi pengukuran tinggi objek dengan tangen (HOTS)',
    cognitive: 'C5',
    difficulty: 'Sedang',
    maxScore: 4,
    prompt:
      'Seorang siswa hendak mengukur tinggi gedung sekolah dengan klinometer dan meteran. Pilih SEMUA langkah atau kesimpulan yang benar:',
    options: [
      'Sudut elevasi diukur dari garis horizontal sejajar mata pengamat ke arah puncak gedung.',
      'Jika jarak pengamat diperbesar dua kali lipat sedangkan tinggi gedung tetap, sudut elevasinya ikut menjadi dua kali lipat.',
      'Tinggi mata pengamat harus ditambahkan ke hasil (jarak × tan θ) agar memperoleh tinggi gedung dari permukaan tanah.',
      'Jika sudut elevasi terukur tepat 45°, maka selisih tinggi puncak gedung dari garis mata sama dengan jarak mendatar pengamat ke gedung.',
    ],
    correctIndices: [0, 2, 3],
    explanationCorrect:
      'Tepat sekali! Pada sudut 45°, tan 45° = 1 sehingga sisi depan = sisi samping. Opsi ke-2 salah karena tangen bukan fungsi linear terhadap jarak.',
    explanationWrong:
      'Perhatikan: ketika jarak pengamat menjauh, sudut elevasi justru mengecil (tidak berlipat dua). Pernyataan 1, 3, dan 4 adalah prinsip pengukuran klinometer yang sah.',
  },
  {
    id: 'Q14',
    numberLabel: 'Q14',
    type: 'complex',
    iktpId: '1.2.1',
    indicator: 'Memvalidasi sifat dan penerapan sinus dan cosinus (HOTS)',
    cognitive: 'C5',
    difficulty: 'Sulit',
    maxScore: 4,
    prompt:
      'Diberikan sebuah sudut lancip θ (0° < θ < 90°) pada segitiga siku-siku. Pilih SEMUA pernyataan matematis yang selalu benar:',
    options: [
      'Nilai sin θ dan cos θ selalu lebih kecil daripada 1.',
      'Nilai sin θ = cos (90° - θ).',
      'Jika sudut θ membesar dari 10° ke 80°, nilai cos θ ikut membesar.',
      'Rasio sin θ / cos θ selalu sama dengan tan θ.',
    ],
    correctIndices: [0, 1, 3],
    explanationCorrect:
      'Sangat baik! Untuk 0° < θ < 90°, sin θ dan cos θ < 1, berlaku sudut penyiku sin θ = cos(90°-θ), dan sin θ / cos θ = (depan/miring)/(samping/miring) = depan/samping = tan θ.',
    explanationWrong:
      'Perhatikan opsi 3: ketika θ membesar dari 10° ke 80°, sisi samping mengecil sehingga cos θ justru MENURUN (dari ≈0,98 ke ≈0,17).',
  },
  {
    id: 'Q15',
    numberLabel: 'Q15',
    type: 'complex',
    iktpId: '1.2.2',
    indicator: 'Menganalisis kesamaan nilai sudut istimewa (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 4,
    prompt:
      'Pilih SEMUA ekspresi sudut istimewa yang memiliki nilai tepat sama dengan 1:',
    options: [
      'tan 45°',
      'sin 30° + cos 60°',
      'sin 45° + cos 45°',
      'sin² 60° + cos² 60°',
    ],
    correctIndices: [0, 1, 3],
    explanationCorrect:
      'Tepat! tan 45° = 1, sin 30° + cos 60° = ½ + ½ = 1, dan (½√3)² + (½)² = ¾ + ¼ = 1. Sedangkan sin 45° + cos 45° = √2 ≈ 1,414.',
    explanationWrong:
      'Hitung setiap ekspresi: sin 45° + cos 45° = ½√2 + ½√2 = √2 ≠ 1. Tiga ekspresi lainnya tepat bernilai 1.',
  },

  // === BENAR / SALAH (5 SOAL × 2 POIN = 10 POIN) ===
  {
    id: 'Q16',
    numberLabel: 'Q16',
    type: 'true_false',
    iktpId: '1.1.1',
    indicator: 'Membedakan sisi depan dan samping saat sudut referensi berubah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    maxScore: 2,
    prompt:
      'Pernyataan: Pada sebuah segitiga siku-siku ABC (siku-siku di B), sisi yang berperan sebagai sisi depan untuk ∠A merupakan sisi samping untuk ∠C.',
    correctBoolean: true,
    explanationCorrect:
      'Benar! Sisi di hadapan ∠A adalah BC, yang sekaligus mengapit sudut lancip ∠C sebagai sisi samping.',
    explanationWrong:
      'Pernyataan ini BENAR. Sisi BC berhadapan dengan ∠A (depan bagi A) sekaligus menempel pada ∠C (samping bagi C).',
  },
  {
    id: 'Q17',
    numberLabel: 'Q17',
    type: 'true_false',
    iktpId: '1.1.2',
    indicator: 'Memahami batas nilai tangen sudut lancip',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 2,
    prompt:
      'Pernyataan: Sama seperti sinus dan cosinus, nilai perbandingan tangen (tan θ) untuk sudut lancip pada segitiga siku-siku tidak pernah bisa lebih dari 1.',
    correctBoolean: false,
    explanationCorrect:
      'Tepat (Salah)! Ketika sisi depan lebih panjang daripada sisi samping (terjadi untuk sudut θ > 45°), nilai tan θ > 1. Contohnya tan 60° = √3 ≈ 1,73.',
    explanationWrong:
      'Pernyataan ini SALAH. Nilai tan θ dapat melebihi 1 kapan pun sudut θ > 45° (misalnya tan 60° = √3 ≈ 1,73).',
  },
  {
    id: 'Q18',
    numberLabel: 'Q18',
    type: 'true_false',
    iktpId: '1.1.3',
    indicator: 'Mengevaluasi pengaruh posisi sudut depresi dan elevasi',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 2,
    prompt:
      'Pernyataan: Jika pengamat A di atas menara melihat pengamat B di tanah dengan sudut depresi 32°, maka pengamat B juga melihat pengamat A dengan sudut elevasi 32°.',
    correctBoolean: true,
    explanationCorrect:
      'Benar! Garis horizontal di mata A sejajar dengan garis horizontal di mata B, sehingga sudut depresi dan sudut elevasi membentuk sudut dalam berseberangan yang sama besar.',
    explanationWrong:
      'Pernyataan ini BENAR karena dua garis horizontal sejajar yang dipotong garis pandang menghasilkan pasangan sudut berseberangan dalam yang sama besar.',
  },
  {
    id: 'Q19',
    numberLabel: 'Q19',
    type: 'true_false',
    iktpId: '1.2.1',
    indicator: 'Menilai kelayakan nilai cosinus pada pemodelan segitiga',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 2,
    prompt:
      'Pernyataan: Sebuah tangga sepanjang 5 meter dapat bersandar pada dinding vertikal sedemikian rupa sehingga jarak kaki tangga ke dinding adalah 5,2 meter.',
    correctBoolean: false,
    explanationCorrect:
      'Tepat (Salah)! Sisi samping (jarak kaki tangga ke dinding) tidak boleh melebihi sisi miring (panjang tangga 5 m) karena cos θ harus ≤ 1.',
    explanationWrong:
      'Pernyataan ini SALAH. Secara fisik maupun matematis, jarak mendatar kaki tangga (sisi samping) tidak mungkin melebihi panjang tangga itu sendiri (sisi miring).',
  },
  {
    id: 'Q20',
    numberLabel: 'Q20',
    type: 'true_false',
    iktpId: '1.2.2',
    indicator: 'Menguji miskonsepsi linearitas fungsi trigonometri sudut istimewa',
    cognitive: 'C4',
    difficulty: 'Mudah',
    maxScore: 2,
    prompt:
      'Pernyataan: Karena 30° + 60° = 90°, maka nilai cos 30° + cos 60° sama dengan nilai cos 90°.',
    correctBoolean: false,
    explanationCorrect:
      'Tepat (Salah)! cos 30° + cos 60° = ½√3 + ½ ≈ 1,366, sedangkan cos 90° = 0. Perbandingan trigonometri tidak bersifat aditif seperti cos(A+B) = cos A + cos B.',
    explanationWrong:
      'Pernyataan ini SALAH. Periksa nilainya: ½√3 + ½ ≠ 0. Menghindari asumsi cos(A+B) = cos A + cos B sangat penting.',
  },

  // === MENJODOHKAN (3 SOAL × 6 POIN = 18 POIN; 3 PASANG × 2 POIN) ===
  {
    id: 'Q21',
    numberLabel: 'Q21',
    type: 'matching',
    iktpId: '1.1.1',
    indicator: 'Menjodohkan istilah sisi dengan definisinya terhadap sudut θ',
    cognitive: 'C2',
    difficulty: 'Mudah',
    maxScore: 6,
    prompt:
      'Jodohkan setiap istilah sisi segitiga siku-siku berikut dengan identifikasi posisinya yang tepat terhadap sudut lancip θ:',
    pairs: [
      { id: 'p1', left: 'Sisi Miring (Hipotenusa)', right: 'Selalu berada tepat di hadapan sudut siku-siku 90°' },
      { id: 'p2', left: 'Sisi Depan', right: 'Berada di seberang sudut referensi θ yang diamati' },
      { id: 'p3', left: 'Sisi Samping', right: 'Kaki sudut penyiku yang mengapit sudut θ bersama hipotenusa' },
    ],
    explanationCorrect:
      'Ketiga pasangan tepat! Pemahaman posisi ini adalah fondasi sebelum menentukan sin, cos, dan tan.',
    explanationWrong:
      'Periksa kembali: Hipotenusa berhadapan dengan 90°, Sisi Depan berhadapan dengan θ, dan Sisi Samping mengapit θ.',
  },
  {
    id: 'Q22',
    numberLabel: 'Q22',
    type: 'matching',
    iktpId: '1.1.2',
    indicator: 'Menjodohkan nilai sisi segitiga siku-siku 8-15-17 dengan perbandingan trigonometrinya',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 6,
    prompt:
      'Pada segitiga ABC siku-siku di B dengan AB = 15 cm, BC = 8 cm, dan AC = 17 cm. Jodohkan perbandingan di sebelah kiri dengan nilai pecahannya di sebelah kanan:',
    pairs: [
      { id: 'p1', left: 'tan A', right: '8/15' },
      { id: 'p2', left: 'sin C', right: '15/17' },
      { id: 'p3', left: 'cos A', right: '15/17' },
    ],
    explanationCorrect:
      'Hebat! Terhadap ∠A, depan=8, samping=15, miring=17 (tan A = 8/15, cos A = 15/17). Terhadap ∠C, depan=15, miring=17 (sin C = 15/17).',
    explanationWrong:
      'Gunakan posisi sisi relatif: untuk ∠A (depan BC=8, samping AB=15), sedangkan untuk ∠C (depan AB=15, samping BC=8), dengan miring AC=17.',
  },
  {
    id: 'Q23',
    numberLabel: 'Q23',
    type: 'matching',
    iktpId: '1.2.2',
    indicator: 'Menjodohkan permasalahan sudut istimewa dengan hasil eksaknya',
    cognitive: 'C4',
    difficulty: 'Sulit',
    maxScore: 6,
    prompt:
      'Jodohkan setiap situasi segitiga siku-siku bersudut istimewa di kiri dengan hasil hitung eksaknya di kanan:',
    pairs: [
      { id: 'p1', left: 'Tinggi ujung tangga 10 m bersudut 30° terhadap lantai', right: '5 meter' },
      { id: 'p2', left: 'Tinggi tiang jika jarak pengamat dari kaki tiang 10 m dan elevasi 60° (dari tanah)', right: '10√3 meter' },
      { id: 'p3', left: 'Panjang sisi miring jika kedua sisi penyiku masing-masing 5 m (sudut 45°)', right: '5√2 meter' },
    ],
    explanationCorrect:
      'Ketiga hasil eksak tepat! 10·sin 30° = 5 m, 10·tan 60° = 10√3 m, dan 5/sin 45° = 5√2 m.',
    explanationWrong:
      'Periksa masing-masing rasio: tangga 30° memakai 10·sin 30° = 5; jarak mendatar 10 m dengan 60° memakai 10·tan 60° = 10√3; penyiku 5 m pada 45° menghasilkan miring 5√2.',
  },

  // === ISIAN SINGKAT (2 SOAL × 4 POIN = 8 POIN) ===
  {
    id: 'Q24',
    numberLabel: 'Q24',
    type: 'short_answer',
    iktpId: '1.2.1',
    indicator: 'Menghitung ketinggian menggunakan sinus pada masalah layang-layang (HOTS)',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 4,
    prompt:
      'Adi memegang benang layang-layang setinggi 1,2 meter dari permukaan tanah. Panjang benang yang terulur lurus adalah 40 meter dan membentuk sudut elevasi 30° terhadap garis horizontal. Berapa meter ketinggian layang-layang tersebut dari permukaan tanah? (Tulis angka saja, gunakan tanda koma atau titik desimal jika perlu)',
    acceptedAnswers: ['21.2', '21,2', '21.2 m', '21,2 m'],
    answerHint: 'Contoh format: 21,2',
    explanationCorrect:
      'Tepat! Selisih tinggi di atas tangan Adi = 40 × sin 30° = 40 × 0,5 = 20 m. Ditambah ketinggian tangan Adi 1,2 m ⇒ 20 + 1,2 = 21,2 meter.',
    explanationWrong:
      'Hitung komponen vertikal benang: 40 × sin 30° = 20 meter, lalu tambahkan tinggi tangan Adi 1,2 meter sehingga total ketinggian dari tanah = 21,2 meter.',
  },
  {
    id: 'Q25',
    numberLabel: 'Q25',
    type: 'short_answer',
    iktpId: '1.1.3',
    indicator: 'Menghitung jarak mendatar dengan sudut elevasi 45° dan koreksi tinggi mata',
    cognitive: 'C4',
    difficulty: 'Sedang',
    maxScore: 4,
    prompt:
      'Sebuah tugu setinggi 17,6 meter diamati puncaknya oleh siswa yang memiliki tinggi mata 1,6 meter dengan sudut elevasi tepat 45°. Berapa meter jarak mendatar siswa tersebut berdiri dari tugu? (Tulis angkanya saja)',
    acceptedAnswers: ['16', '16 m', '16.0', '16,0'],
    answerHint: 'Contoh format: 16',
    explanationCorrect:
      'Benar! Selisih tinggi puncak tugu terhadap mata pengamat = 17,6 - 1,6 = 16 m. Karena tan 45° = 1, maka jarak mendatar = 16 / 1 = 16 meter.',
    explanationWrong:
      'Kurangi tinggi total tugu dengan tinggi mata pengamat terlebih dahulu: 17,6 - 1,6 = 16 m. Karena sudut elevasi 45° (tan 45° = 1), jarak mendatarnya = 16 m.',
  },

  // === URAIAN ANALITIK (2 SOAL × 7 POIN = 14 POIN) ===
  {
    id: 'Q26',
    numberLabel: 'Q26',
    type: 'essay',
    iktpId: '1.1.3',
    indicator: 'Memecahkan masalah dua pengamatan segaris dengan tangen dan mengevaluasi langkahnya (HOTS C5)',
    cognitive: 'C5',
    difficulty: 'Sulit',
    maxScore: 7,
    prompt:
      'Dalam praktik pengukuran lapangan di halaman SMA Negeri 1 Pagerbarang, Budi mengukur sudut elevasi puncak menara air sekolah sebesar 30° dari titik A. Kemudian Budi berjalan lurus mendekati menara sejauh 16 meter ke titik B dan mengukur ulang sudut elevasinya menjadi 45°. Jika tinggi mata Budi adalah 1,5 meter (tan 30° = 1/√3 ≈ 0,577; gunakan bentuk akar atau pembulatan 2 desimal):\n1) Gambarkan/uraikan model dua segitiga siku-sikunya.\n2) Tentukan tinggi menara air di atas garis mata Budi.\n3) Tentukan tinggi total menara air dari permukaan tanah.',
    modelAnswer:
      'Misalkan tinggi menara di atas garis mata = h, dan jarak dari titik B ke menara = x.\n1) Pada segitiga kecil (sudut 45°): tan 45° = h / x ⇒ 1 = h / x ⇒ x = h.\n2) Pada segitiga besar (sudut 30°): jarak total = x + 16 = h + 16. Maka tan 30° = h / (h + 16) ⇒ 1/√3 = h / (h + 16) ⇒ h√3 = h + 16 ⇒ h(√3 - 1) = 16.\n   Jadi h = 16 / (√3 - 1) = 8(√3 + 1) ≈ 8(1,732 + 1) = 21,86 meter.\n3) Tinggi total menara = 21,86 + 1,5 = 23,36 meter (atau 8√3 + 9,5 m).',
    rubric: [
      {
        id: 'r1',
        criterion: 'Memodelkan variabel jarak x dan tinggi di atas mata h pada dua segitiga (30° dan 45°)',
        maxPoints: 2,
        descriptor: 'Menetapkan x = h pada sudut 45° dan jarak titik A = x + 16 dengan benar.',
      },
      {
        id: 'r2',
        criterion: 'Menyusun persamaan tangen untuk sudut 30° dan menyelesaikan aljabar untuk h',
        maxPoints: 3,
        descriptor: 'Menuliskan tan 30° = h / (h + 16) hingga memperoleh h = 8(√3 + 1) ≈ 21,86 m.',
      },
      {
        id: 'r3',
        criterion: 'Menjumlahkan tinggi mata pengamat 1,5 m untuk tinggi total menara',
        maxPoints: 1,
        descriptor: 'Menghitung Tinggi total ≈ 23,36 m dengan satuan jelas.',
      },
      {
        id: 'r4',
        criterion: 'Keruntutan langkah dan ketepatan simbol/satuan',
        maxPoints: 1,
        descriptor: 'Penjelasan sistematis dan dapat diikuti dengan jelas.',
      },
    ],
    explanationCorrect:
      'Luar biasa! Pastikan jawabanmu mencakup keempat kriteria rubrik: pemodelan x = h, persamaan tan 30° = h/(h+16), rasionalisasi/hitung h ≈ 21,86 m, dan penjumlahan tinggi mata 1,5 m menjadi 23,36 m.',
    explanationWrong:
      'Periksa rubrik analitik di bawah untuk melihat bagian pemodelan atau penambahan tinggi mata yang masih perlu disempurnakan.',
  },
  {
    id: 'Q27',
    numberLabel: 'Q27',
    type: 'essay',
    iktpId: '1.2.1',
    indicator: 'Merancang solusi multi-tahap memadukan sinus, cosinus, dan sudut istimewa (HOTS C6)',
    cognitive: 'C6',
    difficulty: 'Sulit',
    maxScore: 7,
    prompt:
      'Sebuah tim teknisi ingin memasang kabel penyangga dari puncak tiang vertikal ke tanah dengan dua sudut opsi: Opsi 1 memakai kabel sepanjang 12 meter bersudut 60° terhadap tanah, sedangkan Opsi 2 memakai kabel bersudut 45° terhadap tanah dengan titik ikat pada ketinggian tiang yang sama.\n1) Hitung tinggi titik ikat pada tiang serta jarak patok tanah ke kaki tiang pada Opsi 1 (dalam bentuk akar eksak).\n2) Hitung panjang kabel yang dibutuhkan dan jarak patok tanah pada Opsi 2.\n3) Berikan rekomendasi opsi mana yang lebih hemat kabel sekaligus jelaskan pertimbangan ruang tanahnya!',
    modelAnswer:
      '1) Opsi 1 (kabel = 12 m, sudut 60°):\n   - Tinggi titik ikat = 12 × sin 60° = 12 × ½√3 = 6√3 m (≈ 10,39 m).\n   - Jarak patok ke kaki tiang = 12 × cos 60° = 12 × ½ = 6 m.\n2) Opsi 2 (tinggi sama = 6√3 m, sudut 45°):\n   - Karena sudut 45°, tan 45° = 1 ⇒ jarak patok ke kaki tiang = 6√3 m (≈ 10,39 m).\n   - Panjang kabel = (6√3) / sin 45° = (6√3) / (½√2) = 6√6 m (≈ 14,70 m).\n3) Rekomendasi: Opsi 1 lebih hemat kabel (12 m vs 6√6 ≈ 14,70 m) dan membutuhkan ruang tanah lebih sempit (6 m vs 10,39 m).',
    rubric: [
      {
        id: 'r1',
        criterion: 'Menghitung tinggi titik ikat (6√3 m) dan jarak patok Opsi 1 (6 m) memakai sin/cos 60°',
        maxPoints: 2,
        descriptor: 'Tepat menggunakan sin 60° = ½√3 dan cos 60° = ½.',
      },
      {
        id: 'r2',
        criterion: 'Menentukan panjang kabel Opsi 2 (6√6 m) dan jarak patok Opsi 2 (6√3 m)',
        maxPoints: 3,
        descriptor: 'Mengaitkan kesamaan tinggi tiang dengan sin 45° dan tan 45° secara akurat.',
      },
      {
        id: 'r3',
        criterion: 'Menarik keputusan rekomendasi berbasis perbandingan panjang kabel & jarak tanah',
        maxPoints: 2,
        descriptor: 'Menyimpulkan Opsi 1 unggul baik dari segi panjang kabel maupun kebutuhan lahan.',
      },
    ],
    explanationCorrect:
      'Sangat baik! Kamu berhasil memadukan sinus, cosinus, dan sudut istimewa untuk mengambil keputusan teknik yang terukur.',
    explanationWrong:
      'Bandingkan langkah perhitunganmu dengan kunci model & rubrik analitik agar ketepatan bentuk akar eksak maupun argumentasi rekomendasi terpenuhi.',
  },
];
