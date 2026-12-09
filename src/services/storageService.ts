import { DatabaseState, User, Material, EvaluationSubmission, LKPDSubmission, LKPDItem } from '@/types';
import { getSupabase, checkIsSupabaseConfigured, testSupabaseConnection } from '@/lib/supabase';
import { generateChapterPdfDataUri } from '@/utils/pdfUtils';

const STORAGE_KEY = "FUN_MATH_WORLD_SMP7_DB_V7";

export const defaultDatabaseState: DatabaseState = {
  system: {
    version: "2.2.0",
    appName: "Fun Math World SMP 7",
    school: "SMP Negeri Malang",
    subject: "Matematika (Bilangan Pecahan)"
  },
  settings: {
    soundEnabled: true,
    darkMode: false
  },
  users: [
    {
      id: "std_1",
      username: "siswa1",
      password: "siswa123",
      name: "Aisyah Putri",
      role: "siswa",
      class: "Kelas 7-A",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Aisyah",
      sessionToken: null,
      deviceId: null,
      isApproved: true,
      progress: { materi: 85, video: 70, lkpd: 100, latsol: 90, evaluasi: 90 },
      readAnnouncements: []
    },
    {
      id: "std_2",
      username: "budi",
      password: "budi123",
      name: "Budi Santoso",
      role: "siswa",
      class: "Kelas 7-A",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Budi",
      sessionToken: null,
      deviceId: null,
      isApproved: true,
      progress: { materi: 60, video: 50, lkpd: 0, latsol: 0, evaluasi: 0 },
      readAnnouncements: []
    },
    {
      id: "std_3",
      username: "citra",
      password: "citra123",
      name: "Citra Dewi",
      role: "siswa",
      class: "Kelas 7-B",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Citra",
      sessionToken: null,
      deviceId: null,
      isApproved: true,
      progress: { materi: 0, video: 0, lkpd: 0, latsol: 0, evaluasi: 0 },
      readAnnouncements: []
    },
    {
      id: "tch_1",
      username: "guru",
      password: "guru123",
      name: "Ibu Rahmawati, S.Pd.",
      role: "guru",
      class: "Guru Matematika Kelas 7",
      nip: "198503152010012003",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Rahmawati",
      sessionToken: null,
      deviceId: null,
      isApproved: true
    },
    {
      id: "adm_1",
      username: "admin",
      password: "admin123",
      name: "Bpk. Toni Hidayat (Admin)",
      role: "admin",
      class: "Administrator Lab & Sistem",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=AdminToni",
      sessionToken: null,
      deviceId: null,
      isApproved: true
    }
  ],
  deletedUserIds: [],
  deletedLkpdSubmissionIds: [],
  deletedEvaluationSubmissionIds: [],
  deletedLatsolSubmissionIds: [],
  excludedRekapUserIds: [],
  materials: [
    {
      id: "m1",
      chapterCode: "BAB 1.1",
      title: "Konsep Dasar & Arti Pecahan",
      badge: "Fondasi",
      summary: "Pecahan merepresentasikan bagian dari keseluruhan atau perbandingan bagian terhadap himpunan utuh dengan syarat penyebut b ≠ 0.",
      content: "Pecahan adalah bilangan yang merepresentasikan bagian dari keseluruhan atau perbandingan bagian terhadap himpunan utuh.\nPada bentuk pecahan a/b:\n- a disebut Pembilang (banyak bagian yang diambil / diarsir)\n- b disebut Penyebut (total bagian sama rata keseluruhan, dengan syarat b ≠ 0).",
      formula: "Bentuk Umum: a/b (a = Pembilang, b = Penyebut, b ≠ 0)",
      exampleCase: "Jika 1 loyang pizza dipotong menjadi 8 bagian sama besar dan kamu memakan 3 potong, maka bagian pizza yang kamu makan adalah 3/8 bagian.",
      fraction: [3, 8],
      fileName: "Modul_1_Konsep_Dasar_Pecahan.pdf",
      fileType: "application/pdf",
      fileSize: "1.2 MB",
      fileUrl: generateChapterPdfDataUri({
        title: "Konsep Dasar & Arti Pecahan",
        chapterCode: "BAB 1.1",
        badge: "Fondasi",
        summary: "Pecahan merepresentasikan bagian dari keseluruhan atau perbandingan bagian terhadap himpunan utuh dengan syarat penyebut b ≠ 0.",
        content: "Pecahan adalah bilangan yang merepresentasikan bagian dari keseluruhan atau perbandingan bagian terhadap himpunan utuh. Pada pecahan a/b: a = Pembilang, b = Penyebut (b ≠ 0).",
        formula: "Bentuk Umum: a/b (a = Pembilang, b = Penyebut, b ≠ 0)",
        exampleCase: "Jika 1 loyang pizza dipotong menjadi 8 bagian dan dimakan 3 potong, maka bagian pizza yang dimakan adalah 3/8 bagian."
      })
    },
    {
      id: "m2",
      chapterCode: "BAB 1.2",
      title: "Jenis-Jenis Pecahan di Kelas 7",
      badge: "Klasifikasi",
      summary: "Mengenal ragam bentuk pecahan biasa, pecahan campuran, bilangan desimal persepuluhan/perseratusan, dan persentase.",
      content: "Klasifikasi ragam pecahan:\n1. Pecahan Biasa: Pembilang lebih kecil dari penyebut (contoh: 2/5, 3/7).\n2. Pecahan Campuran: Pembilang lebih besar dari penyebut sehingga memuat bilangan bulat dan pecahan murni (contoh: 7/4 = 1 3/4).\n3. Desimal: Sistem nilai tempat persepuluhan atau perseratusan (contoh: 0,75).\n4. Persen: Pecahan dengan penyebut seratus (contoh: 50% = 50/100).",
      formula: "Pecahan Campuran: w n/d = (w × d + n)/d | Persen: P% = P/100",
      exampleCase: "Pecahan 7/4 diubah menjadi bentuk campuran: 7 dibagi 4 menghasilkan 1 dengan sisa 3, sehingga menjadi 1 3/4 = 1,75 = 175%.",
      fraction: [7, 4],
      fileName: "Infografis_Klasifikasi_Pecahan.png",
      fileType: "image/png",
      fileSize: "840 KB",
      fileUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "m3",
      chapterCode: "BAB 1.3",
      title: "Pecahan Senilai & Menyederhanakan",
      badge: "Penyederhanaan",
      summary: "Pecahan senilai memiliki rasio perbandingan yang setara melalui perkalian atau pembagian faktor pengali yang sama.",
      content: "Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan bulat yang sama (k ≠ 0).\nMenyederhanakan pecahan dilakukan dengan membagi pembilang dan penyebut menggunakan FPB (Faktor Persekutuan Terbesar) keduanya hingga tidak dapat dibagi lagi.",
      formula: "Pecahan Senilai: (a × k) / (b × k) = a / b (k ≠ 0)",
      exampleCase: "Pecahan 2/3 dikalikan 2/2 menjadi 4/6, atau dikalikan 4/4 menjadi 8/12. Semua pecahan ini memiliki nilai yang setara.",
      fraction: [4, 6],
      fileName: "Rangkuman_Pecahan_Senilai_FPB.pdf",
      fileType: "application/pdf",
      fileSize: "950 KB",
      fileUrl: generateChapterPdfDataUri({
        title: "Pecahan Senilai & Menyederhanakan",
        chapterCode: "BAB 1.3",
        badge: "Penyederhanaan",
        summary: "Pecahan senilai memiliki rasio perbandingan yang setara melalui perkalian atau pembagian faktor pengali yang sama.",
        content: "Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan k ≠ 0. Menyederhanakan pecahan dilakukan membagi dengan FPB.",
        formula: "Pecahan Senilai: (a × k) / (b × k) = a / b (k ≠ 0)",
        exampleCase: "2/3 = 4/6 = 8/12 (hasil pengali 2 dan 4)."
      })
    },
    {
      id: "m4",
      chapterCode: "BAB 1.4",
      title: "Operasi Penjumlahan & Pengurangan Pecahan",
      badge: "Operasi Hitung",
      summary: "Menyamakan penyebut berbeda menggunakan Kelipatan Persekutuan Terkecil (KPK) sebelum menjumlahkan/mengurangkan pembilang.",
      content: "Kaidah operasi hitung pecahan:\n1. Jika penyebut sudah sama: Langsung operasikan pembilang, penyebut tetap sama. a/c ± b/c = (a ± b)/c.\n2. Jika penyebut berbeda: Cari KPK dari kedua penyebut untuk menyamakan penyebut, kalikan pembilang dengan faktor pengali yang sesuai, lalu operasikan.",
      formula: "a/c ± b/d = (a × k₁ ± b × k₂) / KPK(c, d)",
      exampleCase: "Hitung 1/2 + 1/3: KPK(2, 3) = 6. Ubah 1/2 = 3/6 dan 1/3 = 2/6. Maka 3/6 + 2/6 = 5/6.",
      fraction: [5, 6],
      fileName: "Panduan_Operasi_Hitung_KPK.pdf",
      fileType: "application/pdf",
      fileSize: "1.5 MB",
      fileUrl: generateChapterPdfDataUri({
        title: "Operasi Penjumlahan & Pengurangan Pecahan",
        chapterCode: "BAB 1.4",
        badge: "Operasi Hitung",
        summary: "Menyamakan penyebut berbeda menggunakan KPK sebelum menjumlahkan atau mengurangkan pembilang pecahan.",
        content: "Jika penyebut sama: a/c ± b/c = (a ± b)/c. Jika penyebut berbeda: samakan menggunakan KPK penyebut terlebih dahulu.",
        formula: "a/c ± b/d = (a × k₁ ± b × k₂) / KPK(c, d)",
        exampleCase: "1/2 + 1/3 = 3/6 + 2/6 = 5/6."
      })
    }
  ],
  videos: [
    {
      id: "v1",
      title: "Konsep Pecahan & Pecahan Senilai Kelas 7 SMP",
      duration: "08:24",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "Visualisasi animasi pembagian kue dan luas daerah pecahan."
    },
    {
      id: "v2",
      title: "Trik Penjumlahan & Pengurangan Pecahan Berbeda Penyebut",
      duration: "11:10",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "Metode cepat KPK dan perkalian silang kupu-kupu untuk menyelesaikan soal."
    }
  ],
  lkpdList: [
    {
      id: "lkpd_1",
      title: "LKPD 1 — Operasi Pecahan: Menerapkan, Menganalisis & Mengevaluasi (HOTS)",
      description: "Memecahkan masalah kontekstual tepung terigu, analisis sisa sirup Rani, dan evaluasi dua metode pengurangan pita Dina.",
      imageUrl: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=800&q=80",
      pdfFilename: "LEMBAR_KERJA_PESERTA_DIDIK_Pecahan_elearning.docx",
      objectives: "1. Menerapkan konsep dan operasi pecahan dalam menyelesaikan permasalahan sehari-hari.\n2. Menganalisis permasalahan yang berkaitan dengan operasi pecahan.\n3. Mengevaluasi kebenaran suatu penyelesaian masalah pecahan.\n4. Menjelaskan langkah dan alasan penyelesaian secara logis.",
      questions: [
        {
          id: "lkpd_c3",
          title: "Kegiatan 1: C3 — Menerapkan (Permasalahan Tepung Kue Ibu)",
          prompt: "Perhatikan permasalahan berikut!\nIbu mempunyai 3/4 kg tepung. Untuk membuat kue pertama digunakan 1/4 kg tepung, sedangkan untuk membuat kue kedua digunakan 2/8 kg tepung.\n\nSoal:\na. Berapa kilogram tepung yang telah digunakan Ibu seluruhnya?\nb. Berapa kilogram tepung yang masih tersisa?\nc. Nyatakan sisa tepung dalam bentuk pecahan paling sederhana!\n\n(Tuliskan langkah-langkah penyelesaian, bukan hanya jawabannya!)",
          discussion: "Langkah Pembahasan Resmi:\n1. Tepung Digunakan Seluruhnya:\nOperasikan: 1/4 + 2/8\nSederhanakan 2/8 = 1/4 (atau samakan penyebut 1/4 = 2/8).\nMaka: 1/4 + 1/4 = 2/4 = 1/2 kg tepung telah digunakan Ibu.\n\n2. Sisa Tepung Ibu:\nKurangkan tepung mula-mula dengan yang terpakai: 3/4 - 1/2\nSamakan penyebut: 1/2 = 2/4\nMaka: 3/4 - 2/4 = 1/4 kg tepung tersisa.\n\n3. Bentuk Pecahan Paling Sederhana:\nSisa tepung adalah 1/4 kg (sudah merupakan bentuk paling sederhana).",
          weight: 30
        },
        {
          id: "lkpd_c4",
          title: "Kegiatan 2: C4 — Menganalisis HOTS (Permasalahan Sirup Rani)",
          prompt: "Perhatikan permasalahan berikut!\nRani memiliki 2/3 liter sirup. Ia menuangkan 1/4 liter sirup ke dalam gelas pertama dan 1/6 liter ke dalam gelas kedua.\nRani mengatakan: \"Sirup yang tersisa adalah 1/4 liter karena 2/3 - 1/4 - 1/6 = 1/4.\"\n\nSoal:\na. Analisislah apakah pernyataan Rani benar atau salah. Jelaskan alasanmu!\nb. Jika pernyataan Rani salah, tunjukkan letak kesalahannya!\nc. Tentukan jumlah sirup yang sebenarnya masih tersisa!\nd. Jelaskan langkah yang seharusnya dilakukan agar perhitungan Rani menjadi benar!",
          discussion: "Langkah Pembahasan Resmi:\n1. Menyamakan Penyebut:\nPenyebut adalah 3, 4, dan 6. Cari KPK(3, 4, 6) = 12.\n- 2/3 = (2×4)/(3×4) = 8/12 liter\n- 1/4 = (1×3)/(4×3) = 3/12 liter\n- 1/6 = (1×2)/(6×2) = 2/12 liter\n\n2. Menghitung Sisa Sirup Sebenarnya:\nSisa = 8/12 - 3/12 - 2/12 = (8 - 3 - 2)/12 = 3/12 liter.\nSederhanakan dengan FPB 3: 3/12 = 1/4 liter.\n\n3. Kesimpulan Analisis:\na. Pernyataan Rani BENAR secara hasil akhir numerik (1/4 liter).\nb. Hasil numerik Rani benar, namun langkah perhitungan matematis harus dibuktikan melalui penyamaan penyebut ber-KPK 12.\nc. Jumlah sirup yang sebenarnya tersisa memang 1/4 liter (atau 3/12 liter).\nd. Rani harus mencari KPK dari ketiga penyebut (12), mengubah menjadi pecahan senilai, lalu mengurangkan pembilang.",
          weight: 35
        },
        {
          id: "lkpd_c5",
          title: "Kegiatan 3: C5 — Mengevaluasi HOTS (Evaluasi Dua Cara Pengurangan Pita Dina)",
          prompt: "Perhatikan dua cara penyelesaian berikut!\nDina mempunyai 5/6 meter pita. Ia menggunakan 1/3 meter untuk menghias sebuah buku.\n\nCara A: 5/6 - 1/3 = (5 - 1)/(6 - 3) = 4/3 meter\nCara B: 5/6 - 1/3 = 5/6 - 2/6 = 3/6 meter = 1/2 meter\n\nSoal:\na. Menurutmu, cara penyelesaian mana yang benar? Jelaskan alasanmu!\nb. Evaluasilah kesalahan pada cara penyelesaian yang salah!\nc. Dina ingin menggunakan sisa pita untuk membuat hiasan lain yang membutuhkan 2/5 meter pita. Apakah sisa pita Dina cukup? Berikan alasan berdasarkan perhitunganmu!\nd. Tuliskan kesimpulanmu tentang cara melakukan operasi pengurangan pecahan dengan penyebut berbeda!",
          discussion: "Langkah Pembahasan Resmi:\n1. Evaluasi Cara Penyelesaian:\na. Cara B adalah cara yang BENAR, karena pada operasi pecahan berpenyebut berbeda, penyebut harus disamakan terlebih dahulu menggunakan KPK (1/3 diubah menjadi 2/6).\nb. Cara A SALAH BESAR karena mengurangkan langsung pembilang dan penyebut (5-1)/(6-3). Pengurangan penyebut menghasilkan 4/3 meter (1 1/3 meter), yang mustahil karena lebih panjang dari pita awal (5/6 meter).\n\n2. Uji Kecukupan Hiasan Lain:\nc. Sisa pita Dina adalah 1/2 meter. Kebutuhan pita hiasan lain = 2/5 meter.\nBandingkan 1/2 dan 2/5 (KPK 10):\n- 1/2 = 5/10 meter\n- 2/5 = 4/10 meter\nKarena 5/10 > 4/10 (1/2 > 2/5), maka sisa pita Dina CUKUP (bahkan masih bersisa 5/10 - 4/10 = 1/10 meter).\n\n3. Kesimpulan Aturan Pengurangan Pecahan:\nd. Untuk mengurangkan pecahan dengan penyebut berbeda: Cari KPK kedua penyebut, ubah menjadi pecahan senilai berpenyebut sama, kurangkan pembilang-pembilangnya, lalu sederhanakan jika memungkinkan.",
          weight: 35
        },
        {
          id: "lkpd_c_kesimpulan",
          title: "Kegiatan 4: Kesimpulan & Refleksi Pembelajaran",
          prompt: "Jawablah dengan bahasamu sendiri:\n1. Mengapa penyebut perlu disamakan ketika menjumlahkan atau mengurangkan pecahan dengan penyebut berbeda?\n2. Apa hal baru atau bagian yang paling menantang yang kamu pelajari setelah mengerjakan kegiatan LKPD ini?",
          discussion: "Langkah Pembahasan Resmi:\n1. Penyebut menyatakan jumlah bagian yang sama dalam satu satuan utuh. Jika penyebut berbeda, ukuran masing-masing potongan pecahan belum setara sehingga pembilangnya tidak bisa dijumlahkan atau dikurangkan secara langsung. Penyetaraan penyebut menggunakan KPK memastikan ukuran satuan perbandingan menjadi sama rata.\n2. Bagian paling menantang biasanya adalah mengevaluasi kesalahan matematis orang lain dan menguji perbandingan dua pecahan pada situasi kehidupan sehari-hari.",
          weight: 0
        }
      ]
    }
  ],
  activeLkpdId: "lkpd_1",
  lkpdUpdatedAt: 0,
  contentUpdatedAt: 0,
  lkpdSubmissions: [
    {
      id: "sub_1",
      studentId: "std_1",
      studentName: "Aisyah Putri",
      studentClass: "Kelas 7-A",
      lkpdId: "lkpd_1",
      photoUrl: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=600&q=80",
      answers: {
        lkpd1_q1: {
          textAnswer: "Kedua loyang pizza sama banyak karena 2/4 jika disederhanakan menjadi 1/2 dan 4/8 juga disederhanakan menjadi 1/2."
        },
        lkpd1_q2: {
          textAnswer: "Pecahan senilai dari 3/5 adalah 6/10, 9/15, dan 12/20 dengan mengalikan pembilang dan penyebut dengan bilangan 2, 3, dan 4."
        }
      },
      date: "2026-09-02 09:15",
      aiScore: 92,
      aiFeedback: "Jawaban sangat sistematis. Konsep pecahan senilai dan penyederhanaan menggunakan FPB sudah tepat.",
      teacherScore: 95,
      teacherFeedback: "Pekerjaan luar biasa Aisyah! Penjelasan langkah sangat sistematis.",
      status: "Dinilai"
    }
  ],
  latsolRooms: [
    {
      id: "room_1",
      title: "Latihan Soal 1: Materi Pecahan (10 Soal Lengkap)",
      topic: "",
      badge: "Latihan Soal 1",
      durationSeconds: 600,
      isLockedByTeacher: false,
      questions: [
        {
          id: "ls_q1",
          question: "Hasil dari 1/4 + 2/4 adalah ....",
          options: ["1/4", "2/4", "3/4", "4/4"],
          correctIndex: 2,
          explanation: "Karena penyebutnya sudah sama (4), jumlahkan pembilangnya: 1/4 + 2/4 = (1 + 2)/4 = 3/4.",
          points: 10
        },
        {
          id: "ls_q2",
          question: "Hasil dari 5/6 - 2/6 adalah ....",
          options: ["2/6", "3/6", "4/6", "7/6"],
          correctIndex: 1,
          explanation: "Karena penyebutnya sudah sama (6), kurangkan pembilangnya: 5/6 - 2/6 = (5 - 2)/6 = 3/6.",
          points: 10
        },
        {
          id: "ls_q3",
          question: "Bentuk sederhana dari 4/8 adalah ....",
          options: ["1/2", "1/4", "2/3", "3/4"],
          correctIndex: 0,
          explanation: "Penyebut dan pembilang masing-masing dibagi FPB 4: (4 ÷ 4)/(8 ÷ 4) = 1/2.",
          points: 10
        },
        {
          id: "ls_q4",
          question: "Pecahan yang lebih besar dari 1/4 adalah ....",
          options: ["1/8", "1/6", "1/3", "1/10"],
          correctIndex: 2,
          explanation: "Pada pecahan dengan pembilang sama (1), pecahan dengan penyebut lebih kecil bernilai lebih besar: 1/3 > 1/4.",
          points: 10
        },
        {
          id: "ls_q5",
          question: "Hasil dari 1/2 + 1/4 adalah ....",
          options: ["1/4", "2/4", "3/4", "4/4"],
          correctIndex: 2,
          explanation: "Samakan penyebut dengan mencari KPK dari 2 dan 4, yaitu 4. 1/2 = 2/4. Maka 2/4 + 1/4 = 3/4.",
          points: 10
        },
        {
          id: "ls_q6",
          question: "Hasil dari 2/3 × 3 adalah ....",
          options: ["1", "2", "3", "6"],
          correctIndex: 1,
          explanation: "2/3 × 3 = 2/3 × 3/1 = 6/3 = 2.",
          points: 10
        },
        {
          id: "ls_q7",
          question: "Hasil dari 1/2 ÷ 2 adalah ....",
          options: ["1/4", "1/2", "1", "2"],
          correctIndex: 0,
          explanation: "1/2 ÷ 2 = 1/2 ÷ 2/1 = 1/2 × 1/2 = 1/4.",
          points: 10
        },
        {
          id: "ls_q8",
          question: "Dina memiliki uang Rp20.000. Ia menggunakan 1/2 uangnya untuk membeli buku. Berapa uang yang digunakan?",
          options: ["Rp5.000", "Rp10.000", "Rp15.000", "Rp20.000"],
          correctIndex: 1,
          explanation: "1/2 × Rp20.000 = Rp10.000.",
          points: 10
        },
        {
          id: "ls_q9",
          question: "Hasil dari 1/3 + 1/6 adalah ....",
          options: ["1/3", "1/2", "2/3", "5/6"],
          correctIndex: 1,
          explanation: "Samakan penyebut dengan mencari KPK dari 3 dan 6, yaitu 6. 1/3 = 2/6. Maka 2/6 + 1/6 = 3/6 = 1/2.",
          points: 10
        },
        {
          id: "ls_q10",
          question: "Siti memiliki 3/4 liter air. Ia meminum 1/4 liter. Sisa air Siti adalah ....",
          options: ["1/4 liter", "1/2 liter", "3/3 liter", "1 liter"],
          correctIndex: 1,
          explanation: "3/4 liter - 1/4 liter = 2/4 liter = 1/2 liter.",
          points: 10
        }
      ]
    },
    {
      id: "room_2",
      title: "Latihan Soal 2: Operasi Pecahan & Kontekstual",
      topic: "",
      badge: "Latihan Soal 2",
      durationSeconds: 300,
      isLockedByTeacher: false,
      questions: [
        {
          id: "ls2_q1",
          question: "Hasil dari 2/3 × 3 adalah ....",
          options: ["1", "2", "3", "6"],
          correctIndex: 1,
          explanation: "2/3 × 3 = 2/3 × 3/1 = 6/3 = 2.",
          points: 20
        },
        {
          id: "ls2_q2",
          question: "Hasil dari 1/2 ÷ 2 adalah ....",
          options: ["1/4", "1/2", "1", "2"],
          correctIndex: 0,
          explanation: "1/2 ÷ 2 = 1/2 ÷ 2/1 = 1/2 × 1/2 = 1/4.",
          points: 20
        },
        {
          id: "ls2_q3",
          question: "Dina memiliki uang Rp20.000. Ia menggunakan 1/2 uangnya untuk membeli buku. Berapa uang yang digunakan?",
          options: ["Rp5.000", "Rp10.000", "Rp15.000", "Rp20.000"],
          correctIndex: 1,
          explanation: "1/2 × Rp20.000 = Rp10.000.",
          points: 20
        },
        {
          id: "ls2_q4",
          question: "Hasil dari 1/3 + 1/6 adalah ....",
          options: ["1/3", "1/2", "2/3", "5/6"],
          correctIndex: 1,
          explanation: "Samakan penyebut (KPK 6): 1/3 = 2/6. Maka 2/6 + 1/6 = 3/6 = 1/2.",
          points: 20
        },
        {
          id: "ls2_q5",
          question: "Siti memiliki 3/4 liter air. Ia meminum 1/4 liter. Sisa air Siti adalah ....",
          options: ["1/4 liter", "1/2 liter", "3/3 liter", "1 liter"],
          correctIndex: 1,
          explanation: "3/4 liter - 1/4 liter = 2/4 liter = 1/2 liter.",
          points: 20
        }
      ]
    }
  ],
  latsolSubmissions: [
    {
      id: "latsub_1",
      studentId: "std_1",
      studentName: "Aisyah Putri",
      studentClass: "Kelas 7-A",
      roomId: "room_1",
      roomTitle: "Latihan Soal Kuis: Materi Pecahan (10 Soal Lengkap)",
      score: 100,
      correctCount: 10,
      totalQuestions: 10,
      answers: { ls_q1: 2, ls_q2: 1, ls_q3: 0, ls_q4: 2, ls_q5: 2, ls_q6: 1, ls_q7: 0, ls_q8: 1, ls_q9: 1, ls_q10: 1 },
      timeSpentSeconds: 120,
      date: "2026-09-02 10:30"
    }
  ],
  evaluationDurationMinutes: 30,
  lkpdDurationMinutes: 45,
  evaluationQuestions: [
    {
      id: "eq_1",
      title: "Soal Evaluasi 1 — Pembelian Gula Pasir Bu Rina",
      prompt: "Bu Rina membeli 3/4 kg gula pasir. Kemudian ia membeli lagi 2/5 kg gula pasir untuk keperluan membuat kue. Berapa kilogram total gula pasir yang dibeli Bu Rina?\n\nPetunjuk: Kerjakan dengan menuliskan langkah-langkah penyelesaian secara lengkap dan jelas!",
      sampleAnswer: "Total gula pasir = 3/4 + 2/5 = 15/20 + 8/20 = 23/20 = 1 3/20 kg.",
      discussion: "Langkah 1: Tulis operasi penjumlahan pecahan yang harus dihitung: 3/4 + 2/5.\nLangkah 2: Samakan penyebut kedua pecahan dengan mencari KPK dari 4 dan 5, yaitu 20.\nLangkah 3: Ubah masing-masing pecahan menjadi pecahan senilai berpenyebut 20: 3/4 = 15/20 dan 2/5 = 8/20.\nLangkah 4: Jumlahkan kedua pecahan: 15/20 + 8/20 = 23/20.\nLangkah 5: Ubah menjadi pecahan campuran: 23/20 = 1 3/20.\nJadi, total gula pasir yang dibeli Bu Rina adalah 1 3/20 kg.",
      weight: 20
    },
    {
      id: "eq_2",
      title: "Soal Evaluasi 2 — Pemotongan Panjang Tali",
      prompt: "Sebuah tali panjangnya 7 1/2 meter. Tali tersebut akan dipotong menjadi beberapa bagian yang masing-masing panjangnya 5/6 meter. Berapa banyak potongan tali yang dapat diperoleh?\n\nPetunjuk: Kerjakan dengan menuliskan langkah-langkah penyelesaian secara lengkap dan jelas!",
      sampleAnswer: "Panjang tali = 7 1/2 m = 15/2 m. Banyak potongan = 15/2 : 5/6 = 15/2 x 6/5 = 90/10 = 9 bagian.",
      discussion: "Langkah 1: Ubah pecahan campuran 7 1/2 menjadi pecahan biasa: 7 1/2 = 15/2.\nLangkah 2: Tuliskan operasi pembagian yang diperlukan: 15/2 : 5/6.\nLangkah 3: Pembagian pecahan diselesaikan dengan mengalikan pecahan pertama dengan kebalikan (invers) pecahan kedua: 15/2 x 6/5.\nLangkah 4: Kalikan pembilang dengan pembilang dan penyebut dengan penyebut: (15 x 6)/(2 x 5) = 90/10.\nLangkah 5: Sederhanakan hasilnya: 90/10 = 9.\nJadi, tali tersebut dapat dipotong menjadi 9 bagian.",
      weight: 20
    },
    {
      id: "eq_3",
      title: "Soal Evaluasi 3 — Nilai Ulangan Matematika Andi",
      prompt: "Hasil ulangan matematika Andi adalah 2 1/3 dari nilai KKM (Kriteria Ketuntasan Minimal). Jika nilai KKM adalah 30, tentukan nilai ulangan matematika Andi tersebut!\n\nPetunjuk: Kerjakan dengan menuliskan langkah-langkah penyelesaian secara lengkap dan jelas!",
      sampleAnswer: "Nilai Andi = 2 1/3 x 30 = 7/3 x 30 = 210/3 = 70.",
      discussion: "Langkah 1: Ubah pecahan campuran 2 1/3 menjadi pecahan biasa: 2 1/3 = 7/3.\nLangkah 2: Tuliskan operasi perkalian yang menyatakan nilai Andi: 7/3 x 30.\nLangkah 3: Kalikan pembilang pecahan dengan bilangan bulat: (7 x 30)/3 = 210/3.\nLangkah 4: Sederhanakan hasil pembagian: 210/3 = 70.\nJadi, nilai ulangan matematika Andi adalah 70.",
      weight: 20
    },
    {
      id: "eq_4",
      title: "Soal Evaluasi 4 — Luas Sebidang Tanah Persegi Panjang",
      prompt: "Sebidang tanah berbentuk persegi panjang memiliki panjang 4 1/2 m dan lebar 3 1/3 m. Tentukan luas tanah tersebut!\n\nPetunjuk: Kerjakan dengan menuliskan langkah-langkah penyelesaian secara lengkap dan jelas!",
      sampleAnswer: "Luas = panjang x lebar = 4 1/2 x 3 1/3 = 9/2 x 10/3 = 90/6 = 15 m².",
      discussion: "Langkah 1: Ingat rumus luas persegi panjang: Luas = panjang x lebar.\nLangkah 2: Ubah kedua pecahan campuran menjadi pecahan biasa: 4 1/2 = 9/2 dan 3 1/3 = 10/3.\nLangkah 3: Kalikan kedua pecahan biasa tersebut: 9/2 x 10/3 = (9 x 10)/(2 x 3) = 90/6.\nLangkah 4: Sederhanakan hasil perkalian: 90/6 = 15.\nJadi, luas tanah tersebut adalah 15 meter persegi (m²).",
      weight: 20
    },
    {
      id: "eq_5",
      title: "Soal Evaluasi 5 — Pembagian Penggunaan Uang Dina",
      prompt: "Dina mempunyai uang sebesar Rp60.000. Ia menggunakan 2/5 bagian uangnya untuk membeli buku dan 1/4 bagian dari uangnya untuk membeli alat tulis.\na. Berapa rupiah yang digunakan Dina untuk membeli buku?\nb. Berapa rupiah yang digunakan untuk membeli alat tulis?\nc. Berapa sisa uang Dina?\n\nPetunjuk: Tuliskan langkah-langkah penyelesaiannya secara lengkap!",
      sampleAnswer: "a. Buku = 2/5 x Rp60.000 = Rp24.000\nb. Alat tulis = 1/4 x Rp60.000 = Rp15.000\nc. Sisa uang = Rp60.000 - (Rp24.000 + Rp15.000) = Rp60.000 - Rp39.000 = Rp21.000.",
      discussion: "Diketahui:\nUang Dina = Rp60.000\nUntuk membeli buku = 2/5 bagian\nUntuk membeli alat tulis = 1/4 bagian\n\na. Uang untuk membeli buku:\n2/5 x Rp60.000 = 2 x Rp12.000 = Rp24.000\nJadi, uang yang digunakan Dina untuk membeli buku adalah Rp24.000.\n\nb. Uang untuk membeli alat tulis:\n1/4 x Rp60.000 = Rp15.000\nJadi, uang yang digunakan Dina untuk membeli alat tulis adalah Rp15.000.\n\nc. Sisa uang Dina:\nPertama, jumlahkan uang yang digunakan untuk membeli buku dan alat tulis:\nRp24.000 + Rp15.000 = Rp39.000\nKemudian, kurangkan dari uang Dina semula:\nRp60.000 - Rp39.000 = Rp21.000\nJadi, sisa uang Dina adalah Rp21.000.",
      weight: 20
    }
  ],
  evaluationSubmissions: [
    {
      id: "eval_std_1",
      studentId: "std_1",
      studentName: "Aisyah Putri",
      studentClass: "Kelas 7-A",
      date: "2026-09-02 11:20",
      score: 95,
      textAnswers: {
        eq_1: "1. 3/4 + 2/5 = 15/20 + 8/20 = 23/20 = 1 3/20 kg gula pasir.",
        eq_2: "2. 7 1/2 : 5/6 = 15/2 x 6/5 = 90/10 = 9 potongan tali.",
        eq_3: "3. 2 1/3 x 30 = 7/3 x 30 = 210/3 = 70.",
        eq_4: "4. Luas = 4 1/2 x 3 1/3 = 9/2 x 10/3 = 90/6 = 15 m².",
        eq_5: "5. a) Buku = 2/5 x 60.000 = Rp24.000\nb) Alat tulis = 1/4 x 60.000 = Rp15.000\nc) Sisa = 60.000 - 39.000 = Rp21.000."
      },
      photoProof: "https://images.unsplash.com/photo-1456735190829-80ab37a75842?auto=format&fit=crop&w=600&q=80",
      antiCheat: {
        switchCount: 0,
        totalLeaveSeconds: 0,
        log: []
      },
      status: "Selesai"
    }
  ],
  announcements: [
    {
      id: "an_1",
      title: "Evaluasi Bab Pecahan Telah Dibuka",
      date: "2026-09-02",
      author: "Ibu Rahmawati, S.Pd.",
      content: "Halo anak-anak kelas 7! Modul Evaluasi Soal Essai telah aktif. Pastikan membaca soal dengan teliti, kerjakan langkah hitungan di lembar kertas bergaris, lalu foto dan unggah sebagai bukti pengerjaan.",
      isImportant: true
    },
    {
      id: "an_2",
      title: "Pengumpulan Tugas LKPD 1",
      date: "2026-09-01",
      author: "Ibu Rahmawati, S.Pd.",
      content: "Bagi siswa yang belum mengunggah hasil lembar kerja LKPD 1, silakan unduh berkasnya melalui menu LKPD Digital dan gunakan fitur Koreksi AI untuk mengecek hasil kerja mandiri.",
      isImportant: false
    }
  ],
  reflections: [
    {
      id: "ref_1",
      studentId: "std_1",
      studentName: "Aisyah Putri",
      studentClass: "Kelas 7-A",
      date: "2026-09-02 12:00",
      emoji: "🤩",
      easy: "Visualisasi pizza di Studio Visual sangat membantu memahami kenapa 2/4 sama dengan 1/2.",
      challenge: "Kadang masih perlu teliti saat menyamakan penyebut 3 pecahan berbeda dengan KPK."
    }
  ],
  schedules: [
    {
      id: "sch_1",
      title: "Modul Teori: Fondasi & Notasi Pecahan",
      type: "materi",
      topic: "",
      date: "02 Sep 2026",
      dueTime: "08:00 WIB",
      status: "Tersedia",
      description: "Pelajari konsep pembilang, penyebut, dan pemodelan luas daerah pecahan."
    },
    {
      id: "sch_2",
      title: "Tugas LKPD 1: Eksplorasi Model Konkrit",
      type: "lkpd",
      topic: "",
      date: "04 Sep 2026",
      dueTime: "23:59 WIB",
      status: "Tersedia",
      description: "Kerjakan 2 butir soal uraian dan unggah lembar kerja tulisan tangan."
    },
    {
      id: "sch_3",
      title: "Latihan Soal: Room 1 & 2",
      type: "latsol",
      topic: "",
      date: "07 Sep 2026",
      dueTime: "10:00 WIB",
      status: "Tersedia",
      description: "Uji kecepatan hitung pecahan berwaktu dengan auto-submit Latihan Soal."
    },
    {
      id: "sch_4",
      title: "Evaluasi Sumatif: Ujian Uraian HOTS",
      type: "evaluasi",
      topic: "",
      date: "09 Sep 2026",
      dueTime: "12:00 WIB",
      status: "Segera",
      description: "Penyelesaian soal cerita kontekstual dengan pengawasan tab integrity monitor."
    }
  ]
};

type Listener = (state: DatabaseState) => void;

export function getSessionTimestamp(token?: string | null): number {
  if (!token) return 0;
  const parts = token.split('_');
  const ts = parseInt(parts[parts.length - 1], 10);
  return isNaN(ts) ? 0 : ts;
}

export function getSessionTime(u: User): number {
  if (u.sessionUpdatedAt && typeof u.sessionUpdatedAt === 'number') {
    return u.sessionUpdatedAt;
  }
  return getSessionTimestamp(u.sessionToken);
}

export function mergeUsersList(primary: User[], secondary: User[], deletedIds?: string[]): User[] {
  const map = new Map<string, User>();
  const banned = new Set(deletedIds || []);

  // 1. Put default users (if not deleted)
  defaultDatabaseState.users.forEach(u => {
    if (!banned.has(u.id)) map.set(u.id, u);
  });

  // 2. Put secondary users (e.g. from authoritative cloud)
  (secondary || []).forEach(u => {
    if (u && u.id && !banned.has(u.id)) {
      map.set(u.id, u);
    }
  });

  // 3. Put/overwrite with primary users while respecting session timestamps
  (primary || []).forEach(u => {
    if (u && u.id && !banned.has(u.id)) {
      const exist = map.get(u.id);
      if (!exist) {
        // Only keep local-only account if it is a recent registration or secondary was completely empty.
        // If secondary (cloud) has accounts, and this user is absent from cloud and not recently created,
        // it means the user was deleted on another device. DO NOT resurrect it!
        const rawTs = parseInt(u.id.replace(/^siswa_/, ''), 10);
        const userTime = u.createdAt || (Number.isFinite(rawTs) && rawTs > 1700000000000 ? rawTs : 0);
        const isRecentRegistration = u.id.startsWith('siswa_') && (userTime > 0 ? (Date.now() - userTime < 600000) : true);
        const isCloudEmpty = !secondary || secondary.length === 0;
        if (isRecentRegistration || isCloudEmpty) {
          map.set(u.id, u);
        }
      } else {
        const existTs = getSessionTime(exist);
        const primaryTs = getSessionTime(u);
        const useSecondarySession = existTs > primaryTs;

        // CRITICAL: Once approved in either client or cloud, an account stays approved!
        const isApprovedResolved = u.isApproved === true || exist.isApproved === true;

        map.set(u.id, {
          ...exist,
          ...u,
          isApproved: isApprovedResolved,
          sessionToken: useSecondarySession ? exist.sessionToken : (u.sessionToken !== undefined ? u.sessionToken : exist.sessionToken),
          deviceId: useSecondarySession ? exist.deviceId : (u.deviceId !== undefined ? u.deviceId : exist.deviceId),
          sessionUpdatedAt: useSecondarySession ? exist.sessionUpdatedAt : (u.sessionUpdatedAt !== undefined ? u.sessionUpdatedAt : exist.sessionUpdatedAt),
          progress: {
            materi: Math.max(exist.progress?.materi || 0, u.progress?.materi || 0),
            video: Math.max(exist.progress?.video || 0, u.progress?.video || 0),
            lkpd: Math.max(exist.progress?.lkpd || 0, u.progress?.lkpd || 0),
            latsol: Math.max(exist.progress?.latsol || 0, u.progress?.latsol || 0),
            evaluasi: Math.max(exist.progress?.evaluasi || 0, u.progress?.evaluasi || 0),
          }
        });
      }
    }
  });
  return Array.from(map.values()).filter(u => !banned.has(u.id));
}

function mergeArrayById<T extends { id?: string }>(primary: T[], secondary: T[], deletedIds?: string[]): T[] {
  const banned = new Set(deletedIds || []);
  const map = new Map<string, T>();
  (secondary || []).forEach((item, idx) => {
    const key = item.id || `item_${idx}`;
    if (!banned.has(key)) {
      map.set(key, item);
    }
  });
  (primary || []).forEach((item, idx) => {
    const key = item.id || `item_${idx}`;
    if (!banned.has(key)) {
      map.set(key, item);
    }
  });
  return Array.from(map.values()).filter(item => !item.id || !banned.has(item.id));
}

function mergeSingleLkpdSub(primary: any, secondary: any): any {
  if (!primary) return secondary;
  if (!secondary) return primary;

  const merged = { ...secondary, ...primary };

  // Photo URL preservation: if primary has empty photoUrl but secondary has non-empty photoUrl
  if ((!primary.photoUrl || primary.photoUrl.trim() === '') && secondary.photoUrl && secondary.photoUrl.trim() !== '') {
    merged.photoUrl = secondary.photoUrl;
  }

  // Photo URLs array preservation
  const pUrls = Array.isArray(primary.photoUrls) ? primary.photoUrls : (primary.photoUrl ? [primary.photoUrl] : []);
  const sUrls = Array.isArray(secondary.photoUrls) ? secondary.photoUrls : (secondary.photoUrl ? [secondary.photoUrl] : []);
  const allUrls = Array.from(new Set([...pUrls, ...sUrls])).filter(u => Boolean(u && u.trim()));
  if (allUrls.length > 0) {
    merged.photoUrls = allUrls;
    if (!merged.photoUrl && allUrls[0]) merged.photoUrl = allUrls[0];
  }

  // Answers merging: preserve photos in answers
  if (primary.answers || secondary.answers) {
    const combinedAnswers: Record<string, any> = { ...(secondary.answers || {}) };
    for (const [qId, pAns] of Object.entries(primary.answers || {})) {
      const sAns = combinedAnswers[qId] || {};
      const finalPhoto = (pAns as any)?.photoUrl || (sAns as any)?.photoUrl || '';
      combinedAnswers[qId] = {
        ...sAns,
        ...(pAns as any),
        photoUrl: finalPhoto
      };
    }
    merged.answers = combinedAnswers;
  }

  // Teacher feedback & score preservation
  if (primary.teacherScore === undefined || primary.teacherScore === null) {
    if (secondary.teacherScore !== undefined && secondary.teacherScore !== null) {
      merged.teacherScore = secondary.teacherScore;
      merged.teacherFeedback = secondary.teacherFeedback || merged.teacherFeedback;
    }
  }

  return merged;
}

function mergeSubmissionsList<T extends { studentId: string; lkpdId?: string; id?: string }>(primary: T[], secondary: T[], deletedIds?: string[]): T[] {
  const banned = new Set(deletedIds || []);
  const map = new Map<string, T>();
  (secondary || []).forEach(s => {
    if (!s) return;
    if (s.id && banned.has(s.id)) return;
    const key = `${s.studentId}_${s.lkpdId || 'lkpd_1'}`;
    map.set(key, s);
  });
  (primary || []).forEach(s => {
    if (!s) return;
    if (s.id && banned.has(s.id)) return;
    const key = `${s.studentId}_${s.lkpdId || 'lkpd_1'}`;
    const existing = map.get(key);
    if (existing) {
      map.set(key, mergeSingleLkpdSub(s, existing));
    } else {
      map.set(key, s);
    }
  });
  return Array.from(map.values()).filter(s => !s.id || !banned.has(s.id));
}

function mergeEvaluationSubmissionsList(primary: EvaluationSubmission[], secondary: EvaluationSubmission[], deletedIds?: string[]): EvaluationSubmission[] {
  const banned = new Set(deletedIds || []);
  const map = new Map<string, EvaluationSubmission>();
  (secondary || []).forEach(s => {
    if (!s) return;
    if (s.id && banned.has(s.id)) return;
    const key = s.studentId || s.id;
    if (key) map.set(key, s);
  });
  (primary || []).forEach(s => {
    if (!s) return;
    if (s.id && banned.has(s.id)) return;
    const key = s.studentId || s.id;
    if (!key) return;
    const existing = map.get(key);
    if (existing) {
      // Determine which one is newer based on timestamp in ID or primary precedence
      const existingTime = parseInt(existing.id?.split('_').pop() || '0') || 0;
      const primaryTime = parseInt(s.id?.split('_').pop() || '0') || 0;
      const isPrimaryNewer = primaryTime >= existingTime;

      const base = isPrimaryNewer ? existing : s;
      const newer = isPrimaryNewer ? s : existing;

      const merged: EvaluationSubmission = { ...base, ...newer };

      // Losslessly merge photoProofs: keep photos for all question IDs, newer takes precedence on conflict
      const mergedProofs: Record<string, string> = {
        ...(base.photoProofs || {}),
        ...(newer.photoProofs || {})
      };
      for (const [k, v] of Object.entries(mergedProofs)) {
        if (!v || typeof v !== 'string' || !v.trim()) {
          delete mergedProofs[k];
        }
      }
      merged.photoProofs = mergedProofs;

      // Preserve photoProof single string
      if (!merged.photoProof || !merged.photoProof.trim()) {
        merged.photoProof = newer.photoProof || base.photoProof || Object.values(mergedProofs)[0] || '';
      }

      // Preserve all photoUrls
      const allUrls = Array.from(new Set([
        ...(Array.isArray(base.photoUrls) ? base.photoUrls : []),
        ...(Array.isArray(newer.photoUrls) ? newer.photoUrls : []),
        ...Object.values(mergedProofs)
      ])).filter(u => Boolean(u && typeof u === 'string' && u.trim()));
      merged.photoUrls = allUrls;

      // Preserve teacherScore if newer doesn't have it but older has it
      if (merged.teacherScore === undefined || merged.teacherScore === null) {
        if (base.teacherScore !== undefined && base.teacherScore !== null) {
          merged.teacherScore = base.teacherScore;
          merged.teacherFeedback = base.teacherFeedback || merged.teacherFeedback;
        }
      }
      map.set(key, merged);
    } else {
      map.set(key, s);
    }
  });
  return Array.from(map.values()).filter(s => !s.id || !banned.has(s.id));
}

function ensureMaterialsHaveUrl(materials: Material[]): Material[] {
  return (materials || []).map(m => {
    if (!m.fileUrl && (m.fileType?.includes('pdf') || m.fileName?.endsWith('.pdf') || !m.fileType)) {
      return {
        ...m,
        fileUrl: generateChapterPdfDataUri({
          title: m.title,
          chapterCode: m.chapterCode,
          badge: m.badge,
          summary: m.summary,
          content: m.content,
          formula: m.formula,
          exampleCase: m.exampleCase
        })
      };
    }
    return m;
  });
}

function sanitizeBannedSubtitles(state: DatabaseState): DatabaseState {
  const bannedPhrases = [
    "Bab 1.1 Pecahan Senilai & Desimal",
    "LKPD Digital Soal Essai",
    "Game Interaktif Berwaktu",
    "Penilaian Capaian Bab 1",
    "Konsep, Operasi Hitung, dan Soal Cerita Pecahan Kelas 7",
    "Perkalian, Pembagian, dan Masalah Sehari-hari",
    "Pemahaman materi pecahan & modul teori",
    "Eksperimen pizza, balok, & peraga pecahan",
    "Penyelesaian lembar kerja & koreksi AI per",
    "Kuis Latihan Soal & Evaluasi Essai Kurikulum"
  ];

  // Schedules are always fixed from clean defaultDatabaseState
  state.schedules = defaultDatabaseState.schedules;

  // Scrub banned topics in latsol rooms
  if (state.latsolRooms) {
    state.latsolRooms = state.latsolRooms.map(room => {
      let topic = room.topic || "";
      if (bannedPhrases.some(b => topic.toLowerCase().includes(b.toLowerCase()) || b.toLowerCase().includes(topic.toLowerCase()))) {
        topic = "";
      }
      return { ...room, topic };
    });
  }

  return state;
}

function pruneHeavyBlobs(state: DatabaseState): DatabaseState {
  if (!state) return state;

  // Max payload threshold for individual base64 photos: 800,000 chars (~600 KB)
  const MAX_PHOTO_CHARS = 800000;

  // 1. LKPD Submissions
  let prunedLkpd = state.lkpdSubmissions;
  if (Array.isArray(state.lkpdSubmissions)) {
    prunedLkpd = state.lkpdSubmissions.map(sub => {
      if (!sub || typeof sub !== 'object') return sub;
      let prunedAnswers = sub.answers;
      if (sub.answers && typeof sub.answers === 'object') {
        const cleanAnswers: Record<string, any> = {};
        for (const [k, v] of Object.entries(sub.answers)) {
          if (v && typeof v === 'object') {
            cleanAnswers[k] = {
              ...v,
              photoUrl: (typeof (v as any).photoUrl === 'string' && (v as any).photoUrl.length > MAX_PHOTO_CHARS) ? '' : (v as any).photoUrl
            };
          } else {
            cleanAnswers[k] = v;
          }
        }
        prunedAnswers = cleanAnswers;
      }
      return {
        ...sub,
        photoUrl: (sub.photoUrl && sub.photoUrl.length > MAX_PHOTO_CHARS) ? '' : sub.photoUrl,
        photoUrls: Array.isArray(sub.photoUrls)
          ? sub.photoUrls.map(p => (p && p.length > MAX_PHOTO_CHARS ? '' : p)).filter(Boolean)
          : undefined,
        answers: prunedAnswers
      };
    });
  }

  // 2. Evaluation Submissions
  let prunedEval = state.evaluationSubmissions;
  if (Array.isArray(state.evaluationSubmissions)) {
    prunedEval = state.evaluationSubmissions.map(sub => {
      if (!sub || typeof sub !== 'object') return sub;
      let cleanPhotoProofs: Record<string, string> | undefined = undefined;
      if (sub.photoProofs && typeof sub.photoProofs === 'object') {
        cleanPhotoProofs = {};
        for (const [k, v] of Object.entries(sub.photoProofs)) {
          if (typeof v === 'string' && v.trim().length > 0 && v.length <= MAX_PHOTO_CHARS) {
            cleanPhotoProofs[k] = v;
          }
        }
      }

      return {
        ...sub,
        photoProof: (sub.photoProof && sub.photoProof.length > MAX_PHOTO_CHARS) ? '' : sub.photoProof,
        photoUrls: Array.isArray(sub.photoUrls)
          ? sub.photoUrls.map(p => (p && p.length > MAX_PHOTO_CHARS ? '' : p)).filter(Boolean)
          : undefined,
        photoProofs: cleanPhotoProofs || sub.photoProofs
      };
    });
  }

  return {
    ...state,
    lkpdSubmissions: prunedLkpd,
    evaluationSubmissions: prunedEval
  };
}

const REMOTE_META_SELECT = [
  'updated_at',
  'users:data->users',
  'deletedUserIds:data->deletedUserIds',
  'deletedLkpdSubmissionIds:data->deletedLkpdSubmissionIds',
  'deletedEvaluationSubmissionIds:data->deletedEvaluationSubmissionIds',
  'deletedLatsolSubmissionIds:data->deletedLatsolSubmissionIds',
  'excludedRekapUserIds:data->excludedRekapUserIds',
  'contentUpdatedAt:data->contentUpdatedAt',
  'lkpdUpdatedAt:data->lkpdUpdatedAt',
  'activeLkpdId:data->activeLkpdId'
].join(',');

interface RemoteMetaRow {
  updated_at?: string | null;
  users?: User[] | null;
  deletedUserIds?: string[] | null;
  deletedLkpdSubmissionIds?: string[] | null;
  deletedEvaluationSubmissionIds?: string[] | null;
  deletedLatsolSubmissionIds?: string[] | null;
  excludedRekapUserIds?: string[] | null;
  contentUpdatedAt?: number | null;
  lkpdUpdatedAt?: number | null;
  activeLkpdId?: string | null;
}

function parseIsoMs(value?: string | null): number {
  if (!value || typeof value !== 'string') return 0;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : 0;
}

function stringListEqual(a?: string[], b?: string[]): boolean {
  const listA = a || [];
  const listB = b || [];
  if (listA.length !== listB.length) return false;
  for (let i = 0; i < listA.length; i++) {
    if (listA[i] !== listB[i]) return false;
  }
  return true;
}

function usersSnapshotEqual(a?: User[], b?: User[]): boolean {
  const listA = a || [];
  const listB = b || [];
  if (listA.length !== listB.length) return false;
  for (let i = 0; i < listA.length; i++) {
    const ua = listA[i];
    const ub = listB[i];
    if (
      ua.id !== ub.id ||
      ua.sessionToken !== ub.sessionToken ||
      ua.deviceId !== ub.deviceId ||
      ua.isApproved !== ub.isApproved ||
      ua.name !== ub.name ||
      ua.class !== ub.class ||
      ua.role !== ub.role
    ) {
      return false;
    }
  }
  return true;
}

export function applyRemoteMetaToState(
  state: DatabaseState,
  meta: RemoteMetaRow,
  isRecentLocalWrite: boolean
): { nextState: DatabaseState; changed: boolean } {
  const remoteUsers = Array.isArray(meta.users) ? meta.users : [];
  const remoteDeletedUsers = Array.isArray(meta.deletedUserIds) ? meta.deletedUserIds : [];
  const remoteDeletedLkpd = Array.isArray(meta.deletedLkpdSubmissionIds) ? meta.deletedLkpdSubmissionIds : [];
  const remoteDeletedEval = Array.isArray(meta.deletedEvaluationSubmissionIds) ? meta.deletedEvaluationSubmissionIds : [];
  const remoteDeletedLatsol = Array.isArray(meta.deletedLatsolSubmissionIds) ? meta.deletedLatsolSubmissionIds : [];

  const allDeletedUsers = Array.from(new Set([...(state.deletedUserIds || []), ...remoteDeletedUsers]));
  const allDeletedLkpd = Array.from(new Set([...(state.deletedLkpdSubmissionIds || []), ...remoteDeletedLkpd]));
  const allDeletedEval = Array.from(new Set([...(state.deletedEvaluationSubmissionIds || []), ...remoteDeletedEval]));
  const allDeletedLatsol = Array.from(new Set([...(state.deletedLatsolSubmissionIds || []), ...remoteDeletedLatsol]));

  const mergedUsers = mergeUsersList(state.users || [], remoteUsers, allDeletedUsers);

  const lkpdBanned = new Set(allDeletedLkpd);
  const evalBanned = new Set(allDeletedEval);
  const latsolBanned = new Set(allDeletedLatsol);

  const filteredLkpd = (state.lkpdSubmissions || []).filter(s => !s?.id || !lkpdBanned.has(s.id));
  const filteredEval = (state.evaluationSubmissions || []).filter(s => !s?.id || !evalBanned.has(s.id));
  const filteredLatsol = (state.latsolSubmissions || []).filter(s => !s?.id || !latsolBanned.has(s.id));

  const localContentTime = state.contentUpdatedAt || 0;
  const remoteContentTime = typeof meta.contentUpdatedAt === 'number' ? meta.contentUpdatedAt : 0;
  let resolvedExcludedRekap = state.excludedRekapUserIds || [];
  let resolvedContentTime = localContentTime;

  if (Array.isArray(meta.excludedRekapUserIds)) {
    if (remoteContentTime > localContentTime || (!isRecentLocalWrite && remoteContentTime >= localContentTime)) {
      resolvedExcludedRekap = meta.excludedRekapUserIds;
      resolvedContentTime = Math.max(localContentTime, remoteContentTime);
    }
  }

  const changed =
    !usersSnapshotEqual(state.users, mergedUsers) ||
    !stringListEqual(state.deletedUserIds, allDeletedUsers) ||
    !stringListEqual(state.deletedLkpdSubmissionIds, allDeletedLkpd) ||
    !stringListEqual(state.deletedEvaluationSubmissionIds, allDeletedEval) ||
    !stringListEqual(state.deletedLatsolSubmissionIds, allDeletedLatsol) ||
    !stringListEqual(state.excludedRekapUserIds, resolvedExcludedRekap) ||
    filteredLkpd.length !== (state.lkpdSubmissions || []).length ||
    filteredEval.length !== (state.evaluationSubmissions || []).length ||
    filteredLatsol.length !== (state.latsolSubmissions || []).length;

  const nextState: DatabaseState = changed
    ? {
        ...state,
        users: mergedUsers,
        deletedUserIds: allDeletedUsers,
        deletedLkpdSubmissionIds: allDeletedLkpd,
        deletedEvaluationSubmissionIds: allDeletedEval,
        deletedLatsolSubmissionIds: allDeletedLatsol,
        excludedRekapUserIds: resolvedExcludedRekap,
        contentUpdatedAt: resolvedContentTime,
        lkpdSubmissions: filteredLkpd,
        evaluationSubmissions: filteredEval,
        latsolSubmissions: filteredLatsol
      }
    : state;

  return { nextState, changed };
}

function withTimeout<T>(promise: PromiseLike<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`[StorageService] Timeout (${ms}ms) pada ${label}`));
    }, ms);
    Promise.resolve(promise).then(
      val => {
        clearTimeout(timer);
        resolve(val);
      },
      err => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

class StorageService {
  private state: DatabaseState;
  private listeners: Set<Listener> = new Set();
  private syncTimeout: number | null = null;
  private isInitialSyncDone: boolean = false;
  private memorySessionUser: User | null = null;
  private cloudStatus: 'connected' | 'offline' | 'checking' = 'checking';
  private realtimeChannel: any = null;
  private realtimeStatus: string = 'CONNECTING';
  private realtimeReconnectTimer: number | null = null;
  private pendingBroadcast: { userId: string; sessionToken: string; deviceId?: string; timestamp: number } | null = null;
  private localBroadcastChannel: BroadcastChannel | null = null;
  private lastLocalWriteAt: number = 0;
  private lastCloudFetchAt: number = 0;
  private lastSeenCloudUpdatedAtMs: number = 0;
  private isCloudSyncRunning: boolean = false;
  private hasQueuedCloudSync: boolean = false;
  private hasPendingCloudSync: boolean = false;
  private cloudRetryTimer: number | null = null;
  private cloudRetryCount: number = 0;

  constructor() {
    this.state = this.load();
    this.initRealtimeChannel();
    this.initSupabaseSync();
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        if (this.hasPendingCloudSync && !this.isCloudSyncRunning) {
          this.cloudRetryCount = 0;
          this.enqueueCloudSync();
        }
      });
      window.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.hasPendingCloudSync && !this.isCloudSyncRunning) {
          this.cloudRetryCount = 0;
          this.enqueueCloudSync();
        }
      });
    }
  }

  /**
   * Safely persists state to localStorage with automatic pruning fallback for iOS Safari QuotaExceededError.
   * Supabase Cloud keeps the 100% full unpruned state.
   */
  private safeSaveToLocalStorage(state: DatabaseState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('[StorageService] Standard localStorage save failed (quota exceeded). Pruning materials cache...', err);
      try {
        // Step 1: Strip heavy synthetic PDF data URIs from materials (they are regenerated automatically on load)
        const slimMaterials = (state.materials || []).map(m => {
          if (m.fileUrl && m.fileUrl.startsWith('data:application/pdf')) {
            return { ...m, fileUrl: '' };
          }
          return m;
        });

        const slimLkpdList = (state.lkpdList || []).map(l => {
          if (l.pdfUrl && l.pdfUrl.startsWith('data:application/pdf') && l.pdfUrl.length > 200000) {
            return { ...l, pdfUrl: '' };
          }
          return l;
        });

        const intermediateState: DatabaseState = {
          ...state,
          materials: slimMaterials,
          lkpdList: slimLkpdList
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(intermediateState));
      } catch (pruneErr) {
        console.warn('[StorageService] Fallback localStorage save also failed (extreme quota):', pruneErr);
      }
    }
  }

  public getState(): DatabaseState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.state = { ...this.state };
    const snapshot = this.state;
    this.listeners.forEach(l => l(snapshot));
  }

  private sendRealtimeBroadcast(event: string, payload: Record<string, any>): void {
    if (!this.realtimeChannel) {
      this.initRealtimeChannel();
    }
    const doSend = () => {
      if (this.realtimeChannel) {
        try {
          this.realtimeChannel.send({
            type: 'broadcast',
            event,
            payload
          });
        } catch (e) {
          console.warn(`[StorageService] WebSocket broadcast ${event} warning:`, e);
        }
      }
    };
    doSend();
    setTimeout(doSend, 350);
    setTimeout(doSend, 900);
  }

  public initRealtimeChannel(): void {
    const client = getSupabase();
    if (!checkIsSupabaseConfigured() || !client) return;
    if (this.realtimeChannel) return;

    try {
      // 1. Native HTML5 BroadcastChannel for instantaneous same-browser / multi-tab kicking (0ms)
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window && !this.localBroadcastChannel) {
        this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        this.localBroadcastChannel.onmessage = (event) => {
          const data = event.data;
          if (!data) return;

          // Instant same-browser cross-tab sync when a new user is created
          if ((data.type === 'user_created' || data.event === 'user_created') && data.user?.id) {
            const exists = this.state.users.some(u => u.id === data.user.id);
            if (!exists) {
              this.state.users.push(data.user);
              this.safeSaveToLocalStorage(this.state);
              this.notify();
            }
            return;
          }

          if (data.type === 'user_approved' && data.userId) {
            const target = this.state.users.find(u => u.id === data.userId);
            if (target) {
              target.isApproved = true;
              this.safeSaveToLocalStorage(this.state);
              this.notify();
            }
            return;
          }

          if (data.type === 'user_deleted' && data.userId) {
            this.state.deletedUserIds = Array.from(new Set([...(this.state.deletedUserIds || []), data.userId]));
            this.state.users = this.state.users.filter(u => u.id !== data.userId);
            this.safeSaveToLocalStorage(this.state);
            this.notify();
            return;
          }

          if (data.type === 'submission_deleted' && data.kind && data.submissionId) {
            this.applySubmissionDeletionLocally(data.kind, data.submissionId, data.studentId, data.excludeFromRekap, data.purgedLatsolIds);
            return;
          }

          if (data.type === 'rekap_restored' && data.studentId) {
            this.state.excludedRekapUserIds = (this.state.excludedRekapUserIds || []).filter(id => id !== data.studentId);
            this.safeSaveToLocalStorage(this.state);
            this.notify();
            return;
          }

          if (!data.userId || !data.sessionToken) return;
          const target = this.state.users.find(u => u.id === data.userId);
          if (target) {
            const currentTs = getSessionTime(target);
            if ((data.timestamp || 0) > currentTs) {
              target.sessionToken = data.sessionToken;
              target.deviceId = data.deviceId || null;
              target.sessionUpdatedAt = data.timestamp;
              this.safeSaveToLocalStorage(this.state);
              this.notify();
            }
          }
        };
      }

      // 2. Supabase Realtime channel for cross-device / cross-browser kicking (<50ms)
      const channelName = 'fmw_global_realtime';
      this.realtimeChannel = client
        .channel(channelName, { config: { broadcast: { self: false } } })
        .on(
          'broadcast',
          { event: 'new_login' },
          (eventPayload: any) => {
            const payload = eventPayload?.payload;
            if (!payload || !payload.userId || !payload.sessionToken) return;
            const target = this.state.users.find(u => u.id === payload.userId);
            if (target) {
              const currentTs = getSessionTime(target);
              if ((payload.timestamp || 0) > currentTs) {
                target.sessionToken = payload.sessionToken;
                target.deviceId = payload.deviceId || null;
                target.sessionUpdatedAt = payload.timestamp;
                this.safeSaveToLocalStorage(this.state);
                this.notify();
              }
            }
          }
        )
        .on(
          'broadcast',
          { event: 'user_created' },
          (eventPayload: any) => {
            const newUser = eventPayload?.payload?.user;
            if (newUser && newUser.id) {
              const exists = this.state.users.some(u => u.id === newUser.id);
              if (!exists) {
                this.state.users.push(newUser);
                this.safeSaveToLocalStorage(this.state);
                this.notify();
              }
            }
          }
        )
        .on(
          'broadcast',
          { event: 'user_approved' },
          (eventPayload: any) => {
            const userId = eventPayload?.payload?.userId;
            if (userId) {
              const target = this.state.users.find(u => u.id === userId);
              if (target) {
                target.isApproved = true;
                this.safeSaveToLocalStorage(this.state);
                this.notify();
              }
            }
          }
        )
        .on(
          'broadcast',
          { event: 'user_deleted' },
          (eventPayload: any) => {
            const userId = eventPayload?.payload?.userId;
            if (userId) {
              this.state.deletedUserIds = Array.from(new Set([...(this.state.deletedUserIds || []), userId]));
              this.state.users = this.state.users.filter(u => u.id !== userId);
              this.safeSaveToLocalStorage(this.state);
              this.notify();
            }
          }
        )
        .on(
          'broadcast',
          { event: 'submission_deleted' },
          (eventPayload: any) => {
            const p = eventPayload?.payload;
            if (p?.kind && p?.submissionId) {
              this.applySubmissionDeletionLocally(p.kind, p.submissionId, p.studentId, p.excludeFromRekap, p.purgedLatsolIds);
            }
          }
        )
        .on(
          'broadcast',
          { event: 'rekap_restored' },
          (eventPayload: any) => {
            const studentId = eventPayload?.payload?.studentId;
            if (studentId) {
              this.state.excludedRekapUserIds = (this.state.excludedRekapUserIds || []).filter(id => id !== studentId);
              this.safeSaveToLocalStorage(this.state);
              this.notify();
            }
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'app_state', filter: 'id=eq.main' },
          async (payload) => {
            // Skip self-echo triggered right after our own Cloud upsert to avoid redundant 4MB+ re-downloads
            if (this.isCloudSyncRunning || Date.now() - this.lastLocalWriteAt < 6000) {
              return;
            }
            const newRow = payload.new as { data?: DatabaseState; updated_at?: string } | undefined;
            if (newRow?.updated_at) {
              this.lastSeenCloudUpdatedAtMs = Math.max(this.lastSeenCloudUpdatedAtMs, parseIsoMs(newRow.updated_at));
            }
            if (newRow && newRow.data) {
              this.applyRemoteState(newRow.data);
              this.lastCloudFetchAt = Date.now();
            } else {
              // Rapid sync meta (~7KB) so deletions & session changes arrive instantly even when payload exceeds 1MB
              await this.pullRemoteUsers();
              this.scheduleFullRemoteSync();
            }
          }
        )
        .subscribe((status) => {
          this.realtimeStatus = status;
          if (status === 'SUBSCRIBED') {
            if (this.realtimeReconnectTimer) {
              window.clearTimeout(this.realtimeReconnectTimer);
              this.realtimeReconnectTimer = null;
            }
            if (this.pendingBroadcast) {
              const pb = this.pendingBroadcast;
              this.pendingBroadcast = null;
              this.broadcastLogin(pb.userId, pb.sessionToken, pb.deviceId, pb.timestamp);
            }
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
            this.realtimeChannel = null;
            if (!this.realtimeReconnectTimer && typeof window !== 'undefined') {
              this.realtimeReconnectTimer = window.setTimeout(() => {
                this.realtimeReconnectTimer = null;
                this.initRealtimeChannel();
              }, 3500);
            }
          }
        });
    } catch (err) {
      console.warn('[StorageService] Realtime channel init warning:', err);
    }
  }

  private async initSupabaseSync() {
    const client = getSupabase();
    if (!checkIsSupabaseConfigured() || !client) {
      this.cloudStatus = 'offline';
      this.notify();
      return;
    }

    try {
      this.cloudStatus = 'checking';
      // 1. Fetch current cloud state
      const { data, error } = await withTimeout(
        client
          .from('app_state')
          .select('data, updated_at')
          .eq('id', 'main')
          .maybeSingle(),
        25000,
        'initSupabaseSync'
      );

      if (error) {
        console.warn('[StorageService] Cloud connection error:', error.message);
        this.cloudStatus = 'offline';
        this.notify();
        return;
      }

      this.cloudStatus = 'connected';

      if (data && data.data) {
        this.applyRemoteState(data.data as DatabaseState);
        this.lastSeenCloudUpdatedAtMs = Math.max(this.lastSeenCloudUpdatedAtMs, parseIsoMs((data as any).updated_at));
        this.lastCloudFetchAt = Date.now();
        this.isInitialSyncDone = true;
      } else {
        // Row doesn't exist yet, insert current local state to cloud
        const writeIso = new Date().toISOString();
        const res = await client.from('app_state').upsert({ id: 'main', data: this.state, updated_at: writeIso });
        if (res.error) {
          console.error('[Supabase RLS Error]', res.error.message);
        } else {
          this.lastSeenCloudUpdatedAtMs = Math.max(this.lastSeenCloudUpdatedAtMs, parseIsoMs(writeIso));
        }
        this.lastCloudFetchAt = Date.now();
        this.isInitialSyncDone = true;
      }
    } catch (err) {
      console.warn('Supabase sync initialization warning:', err);
      this.cloudStatus = 'offline';
      this.notify();
    }
  }

  public applyRemoteState(remoteState: DatabaseState): void {
    if (!remoteState) return;
    const remoteHasValidEvalQuestions = Array.isArray(remoteState.evaluationQuestions) && remoteState.evaluationQuestions.length > 0;
    const remoteHasValidLatsolRooms = Array.isArray(remoteState.latsolRooms) && remoteState.latsolRooms.length > 0;
    const remoteHasValidLKPD = Boolean(remoteState.lkpdList && Array.isArray(remoteState.lkpdList) && remoteState.lkpdList.length > 0);

    const currentDeleted = Array.from(new Set([...(this.state.deletedUserIds || []), ...(remoteState.deletedUserIds || [])]));
    const currentDeletedLkpd = Array.from(new Set([...(this.state.deletedLkpdSubmissionIds || []), ...(remoteState.deletedLkpdSubmissionIds || [])]));
    const currentDeletedEval = Array.from(new Set([...(this.state.deletedEvaluationSubmissionIds || []), ...(remoteState.deletedEvaluationSubmissionIds || [])]));
    const currentDeletedLatsol = Array.from(new Set([...(this.state.deletedLatsolSubmissionIds || []), ...(remoteState.deletedLatsolSubmissionIds || [])]));

    const mergedUsers = mergeUsersList(this.state.users || [], remoteState.users || [], currentDeleted);
    const mergedLkpdSub = mergeSubmissionsList(remoteState.lkpdSubmissions || [], this.state.lkpdSubmissions || [], currentDeletedLkpd);
    const mergedLatsolSub = mergeArrayById(remoteState.latsolSubmissions || [], this.state.latsolSubmissions || [], currentDeletedLatsol);
    const mergedEvalSub = mergeEvaluationSubmissionsList(remoteState.evaluationSubmissions || [], this.state.evaluationSubmissions || [], currentDeletedEval);

    const localLkpdTime = this.state.lkpdUpdatedAt || 0;
    const remoteLkpdTime = remoteState.lkpdUpdatedAt || 0;
    let resolvedLkpdList = this.state.lkpdList;
    let resolvedActiveLkpdId = remoteState.activeLkpdId || this.state.activeLkpdId || defaultDatabaseState.activeLkpdId || 'lkpd_1';
    let resolvedLkpdUpdatedAt = localLkpdTime;

    if (remoteLkpdTime >= localLkpdTime && remoteHasValidLKPD) {
      resolvedLkpdList = remoteState.lkpdList;
      resolvedLkpdUpdatedAt = remoteLkpdTime;
    } else if (remoteHasValidLKPD && (!this.state.lkpdList || this.state.lkpdList.length === 0)) {
      resolvedLkpdList = remoteState.lkpdList;
      resolvedLkpdUpdatedAt = remoteLkpdTime;
    }

    const localContentTime = this.state.contentUpdatedAt || 0;
    const remoteContentTime = remoteState.contentUpdatedAt || 0;
    const useRemoteContent = remoteContentTime >= localContentTime;
    const resolvedContentUpdatedAt = Math.max(localContentTime, remoteContentTime);

    const resolvedLatsolRooms = useRemoteContent
      ? (remoteHasValidLatsolRooms ? remoteState.latsolRooms : (this.state.latsolRooms?.length ? this.state.latsolRooms : defaultDatabaseState.latsolRooms))
      : (this.state.latsolRooms?.length ? this.state.latsolRooms : (remoteHasValidLatsolRooms ? remoteState.latsolRooms : defaultDatabaseState.latsolRooms));

    const resolvedEvaluationQuestions = useRemoteContent
      ? (remoteHasValidEvalQuestions ? remoteState.evaluationQuestions : (this.state.evaluationQuestions?.length ? this.state.evaluationQuestions : defaultDatabaseState.evaluationQuestions))
      : (this.state.evaluationQuestions?.length ? this.state.evaluationQuestions : (remoteHasValidEvalQuestions ? remoteState.evaluationQuestions : defaultDatabaseState.evaluationQuestions));

    const resolvedMaterials = useRemoteContent
      ? ensureMaterialsHaveUrl(remoteState.materials?.length ? remoteState.materials : (this.state.materials?.length ? this.state.materials : defaultDatabaseState.materials))
      : ensureMaterialsHaveUrl(this.state.materials?.length ? this.state.materials : (remoteState.materials?.length ? remoteState.materials : defaultDatabaseState.materials));

    this.state = sanitizeBannedSubtitles(this.sanitizeStudentProgress({
      ...defaultDatabaseState,
      ...remoteState,
      activeLkpdId: resolvedActiveLkpdId,
      lkpdUpdatedAt: resolvedLkpdUpdatedAt,
      contentUpdatedAt: resolvedContentUpdatedAt,
      evaluationDurationMinutes: (useRemoteContent ? remoteState.evaluationDurationMinutes : this.state.evaluationDurationMinutes) || remoteState.evaluationDurationMinutes || this.state.evaluationDurationMinutes || defaultDatabaseState.evaluationDurationMinutes || 30,
      lkpdDurationMinutes: (useRemoteContent ? remoteState.lkpdDurationMinutes : this.state.lkpdDurationMinutes) || remoteState.lkpdDurationMinutes || this.state.lkpdDurationMinutes || defaultDatabaseState.lkpdDurationMinutes || 45,
      users: mergedUsers,
      deletedUserIds: currentDeleted,
      deletedLkpdSubmissionIds: currentDeletedLkpd,
      deletedEvaluationSubmissionIds: currentDeletedEval,
      deletedLatsolSubmissionIds: currentDeletedLatsol,
      excludedRekapUserIds: useRemoteContent
        ? (remoteState.excludedRekapUserIds ?? this.state.excludedRekapUserIds ?? [])
        : (this.state.excludedRekapUserIds ?? remoteState.excludedRekapUserIds ?? []),
      lkpdSubmissions: mergedLkpdSub,
      latsolSubmissions: mergedLatsolSub,
      evaluationSubmissions: mergedEvalSub,
      latsolRooms: resolvedLatsolRooms,
      evaluationQuestions: resolvedEvaluationQuestions,
      materials: resolvedMaterials,
      lkpdList: resolvedLkpdList,
      schedules: defaultDatabaseState.schedules,
      reflections: remoteState.reflections || defaultDatabaseState.reflections,
    }));
    this.safeSaveToLocalStorage(this.state);
    this.notify();
  }

  private fullSyncTimeout: number | null = null;

  public scheduleFullRemoteSync(): void {
    if (this.fullSyncTimeout) window.clearTimeout(this.fullSyncTimeout);
    this.fullSyncTimeout = window.setTimeout(async () => {
      this.fullSyncTimeout = null;
      if (this.isCloudSyncRunning || this.hasPendingCloudSync) return;
      const client = getSupabase();
      if (!checkIsSupabaseConfigured() || !client) return;
      try {
        const { data: cloudRow, error: fetchErr } = await withTimeout(
          client
            .from('app_state')
            .select('data, updated_at')
            .eq('id', 'main')
            .maybeSingle(),
          20000,
          'scheduleFullRemoteSync'
        );
        if (!fetchErr && cloudRow?.data) {
          this.applyRemoteState(cloudRow.data as DatabaseState);
          this.lastSeenCloudUpdatedAtMs = Math.max(this.lastSeenCloudUpdatedAtMs, parseIsoMs((cloudRow as any).updated_at));
          this.lastCloudFetchAt = Date.now();
          this.isInitialSyncDone = true;
        }
      } catch (err) {
        console.warn('[StorageService] Full remote sync warning:', err);
      }
    }, 1200);
  }

  public async pullRemoteUsers(): Promise<User[]> {
    const client = getSupabase();
    if (!checkIsSupabaseConfigured() || !client) return this.state.users;

    // Never fight an active upload; flush any pending local write first
    if (this.isCloudSyncRunning) return this.state.users;
    if (this.hasPendingCloudSync) {
      this.enqueueCloudSync();
      return this.state.users;
    }

    try {
      // Lightweight (~7KB) PostgREST projection instead of downloading the full 4MB+ blob every 3.5s
      const { data, error } = await withTimeout(
        client
          .from('app_state')
          .select(REMOTE_META_SELECT)
          .eq('id', 'main')
          .maybeSingle(),
        6000,
        'pullRemoteMeta'
      );

      if (!error && data) {
        const meta = data as unknown as RemoteMetaRow;
        const isRecentLocalWrite = Date.now() - this.lastLocalWriteAt < 8000;
        const { nextState, changed } = applyRemoteMetaToState(this.state, meta, isRecentLocalWrite);

        if (changed) {
          this.state = nextState;
          this.safeSaveToLocalStorage(this.state);
          this.notify();
        }

        const remoteUpdatedMs = parseIsoMs(meta.updated_at);
        if (remoteUpdatedMs > this.lastSeenCloudUpdatedAtMs) {
          this.lastSeenCloudUpdatedAtMs = remoteUpdatedMs;
          if (!isRecentLocalWrite) {
            this.scheduleFullRemoteSync();
          }
        }
        this.cloudStatus = 'connected';
        return this.state.users;
      }
    } catch (err) {
      console.warn('[StorageService] pullRemoteUsers warning:', err);
    }
    return this.state.users;
  }

  public broadcastLogin(userId: string, sessionToken: string, deviceId?: string, timestamp?: number): void {
    const ts = timestamp || getSessionTimestamp(sessionToken) || Date.now();
    const payload = {
      userId,
      sessionToken,
      deviceId: deviceId || null,
      timestamp: ts
    };

    // 1. Native HTML5 BroadcastChannel for instantaneous same-browser / multi-tab kicking (0ms)
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        if (!this.localBroadcastChannel) {
          this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        }
        this.localBroadcastChannel.postMessage(payload);
      }
    } catch (e) {
      console.warn('[StorageService] Local broadcast warning:', e);
    }

    // 2. Supabase Realtime WebSocket for cross-device / cross-browser kicking (<50ms)
    if (!this.realtimeChannel) {
      this.initRealtimeChannel();
    }

    const doSend = () => {
      if (this.realtimeChannel) {
        try {
          this.realtimeChannel.send({
            type: 'broadcast',
            event: 'new_login',
            payload
          });
        } catch (e) {
          console.warn('[StorageService] WebSocket broadcast warning:', e);
        }
      }
    };

    if (this.realtimeStatus === 'SUBSCRIBED') {
      doSend();
    } else {
      this.pendingBroadcast = payload;
      doSend();
    }

    // Redundant pulses to ensure arrival across mobile network handshakes
    setTimeout(doSend, 300);
    setTimeout(doSend, 800);
  }

  public broadcastUserCreated(user: User): void {
    if (!user || !user.id) return;
    const payload = { user };

    // 1. Native HTML5 BroadcastChannel for instantaneous same-browser cross-tab sync (0ms)
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        if (!this.localBroadcastChannel) {
          this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        }
        this.localBroadcastChannel.postMessage({
          type: 'user_created',
          user
        });
      }
    } catch (e) {
      console.warn('[StorageService] Local broadcast user_created warning:', e);
    }

    // 2. Supabase Realtime WebSocket for cross-device sync (<50ms)
    if (!this.realtimeChannel) {
      this.initRealtimeChannel();
    }

    const doSend = () => {
      if (this.realtimeChannel) {
        try {
          this.realtimeChannel.send({
            type: 'broadcast',
            event: 'user_created',
            payload
          });
        } catch (e) {
          console.warn('[StorageService] WebSocket broadcast user_created warning:', e);
        }
      }
    };

    doSend();
    setTimeout(doSend, 300);
    setTimeout(doSend, 800);
  }

  public async pushUserSessionDirect(userId: string, sessionToken: string, deviceId: string, timestamp: number): Promise<void> {
    const targetUser = this.state.users.find(u => u.id === userId);
    if (targetUser) {
      targetUser.sessionToken = sessionToken;
      targetUser.deviceId = deviceId;
      targetUser.sessionUpdatedAt = timestamp;
    }
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    try {
      await Promise.race([
        this.enqueueCloudSync(),
        new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
      ]);
    } catch (e) {
      console.warn('[StorageService] pushUserSessionDirect warning:', e);
    }
  }

  private sanitizeStudentProgress(state: DatabaseState): DatabaseState {
    if (!state.users) return state;
    state.users = state.users.map(u => {
      if (u.role === 'siswa') {
        const hasLkpd = (state.lkpdSubmissions || []).some(s => s.studentId === u.id);
        const hasLatsol = (state.latsolSubmissions || []).some(s => s.studentId === u.id);
        const hasEval = (state.evaluationSubmissions || []).some(s => s.studentId === u.id);
        if (u.username === 'citra' && !hasLkpd && !hasLatsol && !hasEval) {
          return { ...u, progress: { materi: 0, video: 0, lkpd: 0, latsol: 0, evaluasi: 0 } };
        }
      }
      return u;
    });
    return state;
  }

  public load(): DatabaseState {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        // Fallback to migrate existing users & submissions from V6 if present
        const oldV6 = localStorage.getItem("FUN_MATH_WORLD_SMP7_DB_V6");
        if (oldV6) {
          raw = oldV6;
        }
      }
    } catch (e) {
      console.warn('[StorageService] localStorage.getItem failed:', e);
    }

    if (!raw) {
      this.safeSaveToLocalStorage(defaultDatabaseState);
      return JSON.parse(JSON.stringify(defaultDatabaseState));
    }
    try {
      const parsed: DatabaseState = JSON.parse(raw);
      const hasValidEvalQuestions = Array.isArray(parsed.evaluationQuestions) && parsed.evaluationQuestions.length > 0;
      const hasValidLatsolRooms = Array.isArray(parsed.latsolRooms) && parsed.latsolRooms.length > 0;
      const hasValidLKPD = Boolean(parsed.lkpdList && Array.isArray(parsed.lkpdList) && parsed.lkpdList.length > 0);

      const deletedLkpdSet = new Set(parsed.deletedLkpdSubmissionIds || []);
      const deletedEvalSet = new Set(parsed.deletedEvaluationSubmissionIds || []);
      const deletedLatsolSet = new Set(parsed.deletedLatsolSubmissionIds || []);

      // Merge with defaultDatabaseState without resetting teacher-edited questions on refresh
      const merged: DatabaseState = {
        ...defaultDatabaseState,
        ...parsed,
        activeLkpdId: parsed.activeLkpdId || defaultDatabaseState.activeLkpdId || 'lkpd_1',
        evaluationDurationMinutes: parsed.evaluationDurationMinutes || defaultDatabaseState.evaluationDurationMinutes || 30,
        lkpdDurationMinutes: parsed.lkpdDurationMinutes || defaultDatabaseState.lkpdDurationMinutes || 45,
        deletedUserIds: parsed.deletedUserIds || [],
        deletedLkpdSubmissionIds: parsed.deletedLkpdSubmissionIds || [],
        deletedEvaluationSubmissionIds: parsed.deletedEvaluationSubmissionIds || [],
        deletedLatsolSubmissionIds: parsed.deletedLatsolSubmissionIds || [],
        excludedRekapUserIds: parsed.excludedRekapUserIds || [],
        users: mergeUsersList(parsed.users || [], defaultDatabaseState.users, parsed.deletedUserIds || []),
        latsolRooms: hasValidLatsolRooms ? parsed.latsolRooms : defaultDatabaseState.latsolRooms,
        evaluationQuestions: hasValidEvalQuestions ? parsed.evaluationQuestions : defaultDatabaseState.evaluationQuestions,
        lkpdList: hasValidLKPD ? parsed.lkpdList : defaultDatabaseState.lkpdList,
        materials: ensureMaterialsHaveUrl(parsed.materials?.length ? parsed.materials : defaultDatabaseState.materials),
        lkpdSubmissions: (parsed.lkpdSubmissions || defaultDatabaseState.lkpdSubmissions).filter(s => !deletedLkpdSet.has(s.id)),
        latsolSubmissions: (parsed.latsolSubmissions || defaultDatabaseState.latsolSubmissions).filter(s => !deletedLatsolSet.has(s.id)),
        evaluationSubmissions: (parsed.evaluationSubmissions || defaultDatabaseState.evaluationSubmissions).filter(s => !deletedEvalSet.has(s.id)),
        schedules: defaultDatabaseState.schedules,
        reflections: parsed.reflections?.length ? parsed.reflections : defaultDatabaseState.reflections
      };

      const sanitized = sanitizeBannedSubtitles(this.sanitizeStudentProgress(merged));
      this.safeSaveToLocalStorage(sanitized);
      return sanitized;
    } catch {
      return JSON.parse(JSON.stringify(defaultDatabaseState));
    }
  }

  public save(): void {
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    if (!this.isInitialSyncDone) {
      return;
    }

    // Route debounced saves through the serialized cloud sync queue to prevent concurrent upsert races
    const client = getSupabase();
    if (checkIsSupabaseConfigured() && client) {
      this.hasPendingCloudSync = true;
      if (this.syncTimeout) window.clearTimeout(this.syncTimeout);
      this.syncTimeout = window.setTimeout(() => {
        this.syncTimeout = null;
        this.enqueueCloudSync();
      }, 150);
    }
  }

  public async approveUser(userId: string): Promise<void> {
    const target = this.state.users.find(u => u.id === userId);
    if (target) {
      target.isApproved = true;
    }
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    // 1. Broadcast locally
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        if (!this.localBroadcastChannel) {
          this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        }
        this.localBroadcastChannel.postMessage({
          type: 'user_approved',
          userId
        });
      }
    } catch {}

    // 2. Broadcast via Supabase Realtime (with redundant pulses)
    this.sendRealtimeBroadcast('user_approved', { userId });

    // 3. Persist approval via serialized cloud sync queue with automatic retry
    const syncPromise = this.enqueueCloudSync();
    await Promise.race([
      syncPromise,
      new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
    ]);
  }

  public async removeUser(userId: string): Promise<void> {
    const updatedDeleted = Array.from(new Set([...(this.state.deletedUserIds || []), userId]));
    this.state.deletedUserIds = updatedDeleted;
    this.state.users = this.state.users.filter(u => u.id !== userId);
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    // 1. Broadcast locally
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        if (!this.localBroadcastChannel) {
          this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        }
        this.localBroadcastChannel.postMessage({
          type: 'user_deleted',
          userId
        });
      }
    } catch {}

    // 2. Broadcast via Supabase Realtime (with redundant pulses)
    this.sendRealtimeBroadcast('user_deleted', { userId });

    // 3. Persist deletion & tombstone to Supabase via fast serialized sync with automatic retry
    const syncPromise = this.enqueueCloudSync();
    await Promise.race([
      syncPromise,
      new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
    ]);
  }

  private applySubmissionDeletionLocally(
    kind: 'lkpd' | 'evaluasi' | 'latsol',
    submissionId: string,
    studentId?: string,
    excludeFromRekap?: boolean,
    purgedLatsolIds?: string[]
  ): void {
    if (kind === 'lkpd') {
      this.state.deletedLkpdSubmissionIds = Array.from(new Set([...(this.state.deletedLkpdSubmissionIds || []), submissionId]));
      this.state.lkpdSubmissions = (this.state.lkpdSubmissions || []).filter(s => s.id !== submissionId);
      if (studentId) {
        const user = this.state.users.find(u => u.id === studentId);
        if (user && user.progress) {
          const totalLkpd = Math.max(this.state.lkpdList?.length || 1, 1);
          const remaining = this.state.lkpdSubmissions.filter(s => s.studentId === studentId).length;
          user.progress.lkpd = remaining > 0 ? Math.min(100, Math.round((remaining / totalLkpd) * 100)) : 0;
        }
      }
    } else if (kind === 'evaluasi') {
      this.state.deletedEvaluationSubmissionIds = Array.from(new Set([...(this.state.deletedEvaluationSubmissionIds || []), submissionId]));
      this.state.evaluationSubmissions = (this.state.evaluationSubmissions || []).filter(s => s.id !== submissionId);
      if (studentId) {
        const user = this.state.users.find(u => u.id === studentId);
        if (user && user.progress) {
          const remaining = this.state.evaluationSubmissions.find(s => s.studentId === studentId);
          user.progress.evaluasi = remaining ? (remaining.teacherScore ?? remaining.score ?? 0) : 0;
        }
      }
    } else if (kind === 'latsol') {
      this.state.deletedLatsolSubmissionIds = Array.from(new Set([...(this.state.deletedLatsolSubmissionIds || []), submissionId]));
      this.state.latsolSubmissions = (this.state.latsolSubmissions || []).filter(s => s.id !== submissionId);
      if (studentId) {
        const user = this.state.users.find(u => u.id === studentId);
        if (user && user.progress) {
          const remaining = this.state.latsolSubmissions.filter(s => s.studentId === studentId);
          user.progress.latsol = remaining.length > 0
            ? Math.round(remaining.reduce((acc, s) => acc + (s.score || 0), 0) / remaining.length)
            : 0;
        }
      }
    }

    if (purgedLatsolIds && purgedLatsolIds.length > 0) {
      this.state.deletedLatsolSubmissionIds = Array.from(new Set([...(this.state.deletedLatsolSubmissionIds || []), ...purgedLatsolIds]));
      const purgeSet = new Set(purgedLatsolIds);
      this.state.latsolSubmissions = (this.state.latsolSubmissions || []).filter(s => !purgeSet.has(s.id));
    }

    if (excludeFromRekap && studentId) {
      this.state.excludedRekapUserIds = Array.from(new Set([...(this.state.excludedRekapUserIds || []), studentId]));
      this.state.contentUpdatedAt = Date.now();
    }

    this.safeSaveToLocalStorage(this.state);
    this.notify();
  }

  private broadcastSubmissionDeleted(
    kind: 'lkpd' | 'evaluasi' | 'latsol',
    submissionId: string,
    studentId?: string,
    excludeFromRekap?: boolean,
    purgedLatsolIds?: string[]
  ): void {
    const payload = { kind, submissionId, studentId, excludeFromRekap, purgedLatsolIds };
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        if (!this.localBroadcastChannel) {
          this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        }
        this.localBroadcastChannel.postMessage({ type: 'submission_deleted', ...payload });
      }
    } catch {}

    this.sendRealtimeBroadcast('submission_deleted', payload);
  }

  private scheduleCloudRetry(): void {
    if (this.cloudRetryTimer || this.cloudRetryCount >= 4 || typeof window === 'undefined') return;
    const delays = [2000, 4500, 9000, 15000];
    const delay = delays[Math.min(this.cloudRetryCount, delays.length - 1)];
    this.cloudRetryCount += 1;
    this.cloudRetryTimer = window.setTimeout(() => {
      this.cloudRetryTimer = null;
      if (this.hasPendingCloudSync && !this.isCloudSyncRunning) {
        this.enqueueCloudSync();
      }
    }, delay);
  }

  private enqueueCloudSync(): Promise<boolean> {
    this.hasPendingCloudSync = true;
    if (this.cloudRetryTimer) {
      window.clearTimeout(this.cloudRetryTimer);
      this.cloudRetryTimer = null;
    }

    if (this.isCloudSyncRunning) {
      this.hasQueuedCloudSync = true;
      return Promise.resolve(true);
    }

    this.isCloudSyncRunning = true;
    const runLoop = async (): Promise<boolean> => {
      let lastOk = true;
      try {
        do {
          this.hasQueuedCloudSync = false;
          lastOk = await this.saveImmediately();
        } while (this.hasQueuedCloudSync);
      } finally {
        this.isCloudSyncRunning = false;
      }

      if (lastOk) {
        this.hasPendingCloudSync = false;
        this.cloudRetryCount = 0;
      } else {
        this.hasPendingCloudSync = true;
        this.scheduleCloudRetry();
      }
      return lastOk;
    };

    return runLoop();
  }

  public async removeLkpdSubmission(
    submissionId: string,
    options?: { excludeFromRekap?: boolean; purgeStudentAntiCheat?: boolean }
  ): Promise<boolean> {
    const target = (this.state.lkpdSubmissions || []).find(s => s.id === submissionId);
    const studentId = target?.studentId;
    const purgedLatsolIds = (options?.purgeStudentAntiCheat && studentId)
      ? (this.state.latsolSubmissions || [])
          .filter(s => s.studentId === studentId && (s.antiCheat?.switchCount || 0) > 0)
          .map(s => s.id)
      : [];

    this.applySubmissionDeletionLocally('lkpd', submissionId, studentId, options?.excludeFromRekap, purgedLatsolIds);
    this.broadcastSubmissionDeleted('lkpd', submissionId, studentId, options?.excludeFromRekap, purgedLatsolIds);
    const syncPromise = this.enqueueCloudSync();
    return Promise.race([
      syncPromise,
      new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
    ]);
  }

  public async removeEvaluationSubmission(
    submissionId: string,
    options?: { excludeFromRekap?: boolean; purgeStudentAntiCheat?: boolean }
  ): Promise<boolean> {
    const target = (this.state.evaluationSubmissions || []).find(s => s.id === submissionId);
    const studentId = target?.studentId;
    const purgedLatsolIds = (options?.purgeStudentAntiCheat && studentId)
      ? (this.state.latsolSubmissions || [])
          .filter(s => s.studentId === studentId && (s.antiCheat?.switchCount || 0) > 0)
          .map(s => s.id)
      : [];

    this.applySubmissionDeletionLocally('evaluasi', submissionId, studentId, options?.excludeFromRekap, purgedLatsolIds);
    this.broadcastSubmissionDeleted('evaluasi', submissionId, studentId, options?.excludeFromRekap, purgedLatsolIds);
    const syncPromise = this.enqueueCloudSync();
    return Promise.race([
      syncPromise,
      new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
    ]);
  }

  public async removeLatsolSubmission(submissionId: string): Promise<boolean> {
    const target = (this.state.latsolSubmissions || []).find(s => s.id === submissionId);
    const studentId = target?.studentId;
    this.applySubmissionDeletionLocally('latsol', submissionId, studentId, false);
    this.broadcastSubmissionDeleted('latsol', submissionId, studentId, false);
    const syncPromise = this.enqueueCloudSync();
    return Promise.race([
      syncPromise,
      new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
    ]);
  }

  public async restoreStudentToRekap(studentId: string): Promise<boolean> {
    this.state.excludedRekapUserIds = (this.state.excludedRekapUserIds || []).filter(id => id !== studentId);
    this.state.contentUpdatedAt = Date.now();
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        if (!this.localBroadcastChannel) {
          this.localBroadcastChannel = new BroadcastChannel('fmw_session_sync');
        }
        this.localBroadcastChannel.postMessage({ type: 'rekap_restored', studentId });
      }
    } catch {}

    this.sendRealtimeBroadcast('rekap_restored', { studentId });

    const syncPromise = this.enqueueCloudSync();
    return Promise.race([
      syncPromise,
      new Promise<boolean>(resolve => setTimeout(() => resolve(true), 3500))
    ]);
  }

  public updateEvaluationDuration(minutes: number): void {
    const cleanMin = Math.max(1, Math.min(180, Math.round(minutes)));
    this.update(draft => {
      draft.evaluationDurationMinutes = cleanMin;
    });
  }

  public updateLkpdDuration(minutes: number): void {
    const cleanMin = Math.max(1, Math.min(180, Math.round(minutes)));
    this.update(draft => {
      draft.lkpdDurationMinutes = cleanMin;
    });
  }

  public setActiveLkpd(lkpdId: string): void {
    this.state.activeLkpdId = lkpdId;
    this.state.lkpdUpdatedAt = Date.now();
    this.save();
  }

  public updateLkpdList(list: LKPDItem[]): void {
    this.state.lkpdList = list;
    this.state.lkpdUpdatedAt = Date.now();
    this.save();
  }

  public async saveImmediately(): Promise<boolean> {
    if (this.syncTimeout) {
      window.clearTimeout(this.syncTimeout);
      this.syncTimeout = null;
    }
    if (this.fullSyncTimeout) {
      window.clearTimeout(this.fullSyncTimeout);
      this.fullSyncTimeout = null;
    }
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    const client = getSupabase();
    if (!checkIsSupabaseConfigured() || !client) return true;

    this.lastLocalWriteAt = Date.now();

    try {
      let stateToSave = this.state;
      let needFullFetch = !this.isInitialSyncDone;

      // Step 1: Lightweight (~7KB) meta check to merge tombstones/users and detect whether another device wrote to Cloud
      if (!needFullFetch) {
        try {
          const { data: metaRow, error: metaErr } = await withTimeout(
            client
              .from('app_state')
              .select(REMOTE_META_SELECT)
              .eq('id', 'main')
              .maybeSingle(),
            6000,
            'fastMetaFetch'
          );

          if (!metaErr && metaRow) {
            const m = metaRow as unknown as RemoteMetaRow;
            const remoteUpdatedMs = parseIsoMs(m.updated_at);
            if (remoteUpdatedMs > this.lastSeenCloudUpdatedAtMs) {
              // Another device modified Cloud since our last sync; pull full row once so no new submission/edit is lost
              needFullFetch = true;
            } else {
              const { nextState, changed } = applyRemoteMetaToState(this.state, m, true);
              stateToSave = nextState;
              if (changed) {
                this.state = nextState;
                this.safeSaveToLocalStorage(this.state);
                this.notify();
              }
            }
          }
        } catch (metaErr) {
          console.warn('[StorageService] Fast meta fetch skipped, proceeding with local state:', metaErr);
        }
      }

      if (needFullFetch) {
        const { data: cloudData } = await withTimeout(
          client
            .from('app_state')
            .select('data, updated_at')
            .eq('id', 'main')
            .maybeSingle(),
          18000,
          'fullStateFetch'
        );

        if (cloudData && cloudData.data) {
          const currentDeleted = Array.from(new Set([...(this.state.deletedUserIds || []), ...(cloudData.data.deletedUserIds || [])]));
          const currentDeletedLkpd = Array.from(new Set([...(this.state.deletedLkpdSubmissionIds || []), ...(cloudData.data.deletedLkpdSubmissionIds || [])]));
          const currentDeletedEval = Array.from(new Set([...(this.state.deletedEvaluationSubmissionIds || []), ...(cloudData.data.deletedEvaluationSubmissionIds || [])]));
          const currentDeletedLatsol = Array.from(new Set([...(this.state.deletedLatsolSubmissionIds || []), ...(cloudData.data.deletedLatsolSubmissionIds || [])]));

          const mergedUsers = mergeUsersList(this.state.users || [], cloudData.data.users || [], currentDeleted);
          const mergedLkpd = mergeSubmissionsList(this.state.lkpdSubmissions || [], cloudData.data.lkpdSubmissions || [], currentDeletedLkpd);
          const mergedLatsol = mergeArrayById(this.state.latsolSubmissions || [], cloudData.data.latsolSubmissions || [], currentDeletedLatsol);
          const mergedEval = mergeEvaluationSubmissionsList(this.state.evaluationSubmissions || [], cloudData.data.evaluationSubmissions || [], currentDeletedEval);

          const localLkpdTime = this.state.lkpdUpdatedAt || 0;
          const cloudLkpdTime = cloudData.data.lkpdUpdatedAt || 0;
          let resolvedLkpdList = this.state.lkpdList;
          let resolvedLkpdUpdatedAt = localLkpdTime;
          let resolvedActiveLkpdId = this.state.activeLkpdId || cloudData.data.activeLkpdId || 'lkpd_1';

          if (cloudLkpdTime > localLkpdTime) {
            resolvedLkpdList = cloudData.data.lkpdList || this.state.lkpdList;
            resolvedLkpdUpdatedAt = cloudLkpdTime;
            resolvedActiveLkpdId = cloudData.data.activeLkpdId || resolvedActiveLkpdId;
          } else {
            resolvedLkpdList = (this.state.lkpdList && this.state.lkpdList.length > 0) ? this.state.lkpdList : (cloudData.data.lkpdList || defaultDatabaseState.lkpdList);
          }

          const localContentTime = this.state.contentUpdatedAt || 0;
          const cloudContentTime = cloudData.data.contentUpdatedAt || 0;
          const preferCloudContent = cloudContentTime > localContentTime;
          const resolvedContentUpdatedAt = Math.max(localContentTime, cloudContentTime);

          stateToSave = {
            ...this.state,
            activeLkpdId: resolvedActiveLkpdId,
            lkpdUpdatedAt: resolvedLkpdUpdatedAt,
            contentUpdatedAt: resolvedContentUpdatedAt,
            lkpdList: resolvedLkpdList,
            latsolRooms: preferCloudContent
              ? (cloudData.data.latsolRooms?.length ? cloudData.data.latsolRooms : this.state.latsolRooms)
              : (this.state.latsolRooms?.length ? this.state.latsolRooms : cloudData.data.latsolRooms),
            evaluationQuestions: preferCloudContent
              ? (cloudData.data.evaluationQuestions?.length ? cloudData.data.evaluationQuestions : this.state.evaluationQuestions)
              : (this.state.evaluationQuestions?.length ? this.state.evaluationQuestions : cloudData.data.evaluationQuestions),
            materials: preferCloudContent
              ? (cloudData.data.materials?.length ? cloudData.data.materials : this.state.materials)
              : (this.state.materials?.length ? this.state.materials : cloudData.data.materials),
            announcements: preferCloudContent
              ? (cloudData.data.announcements || this.state.announcements)
              : (this.state.announcements || cloudData.data.announcements),
            evaluationDurationMinutes: (preferCloudContent ? cloudData.data.evaluationDurationMinutes : this.state.evaluationDurationMinutes) || this.state.evaluationDurationMinutes || cloudData.data.evaluationDurationMinutes || 30,
            lkpdDurationMinutes: (preferCloudContent ? cloudData.data.lkpdDurationMinutes : this.state.lkpdDurationMinutes) || this.state.lkpdDurationMinutes || cloudData.data.lkpdDurationMinutes || 45,
            users: mergedUsers,
            deletedUserIds: currentDeleted,
            deletedLkpdSubmissionIds: currentDeletedLkpd,
            deletedEvaluationSubmissionIds: currentDeletedEval,
            deletedLatsolSubmissionIds: currentDeletedLatsol,
            excludedRekapUserIds: preferCloudContent
              ? (cloudData.data.excludedRekapUserIds ?? this.state.excludedRekapUserIds ?? [])
              : (this.state.excludedRekapUserIds ?? cloudData.data.excludedRekapUserIds ?? []),
            lkpdSubmissions: mergedLkpd,
            latsolSubmissions: mergedLatsol,
            evaluationSubmissions: mergedEval
          };
          this.state = stateToSave;
          this.safeSaveToLocalStorage(this.state);
          this.notify();
          this.lastSeenCloudUpdatedAtMs = Math.max(this.lastSeenCloudUpdatedAtMs, parseIsoMs((cloudData as any).updated_at));
          this.lastCloudFetchAt = Date.now();
          this.isInitialSyncDone = true;
        }
      }

      stateToSave = pruneHeavyBlobs(sanitizeBannedSubtitles(stateToSave));
      const writeIso = new Date().toISOString();
      this.lastLocalWriteAt = Date.now();

      const { error: upsertErr } = await withTimeout(
        client
          .from('app_state')
          .upsert({ id: 'main', data: stateToSave, updated_at: writeIso }),
        45000,
        'appStateUpsert'
      );

      if (!upsertErr) {
        this.cloudStatus = 'connected';
        this.lastLocalWriteAt = Date.now();
        this.lastCloudFetchAt = Date.now();
        this.lastSeenCloudUpdatedAtMs = Math.max(this.lastSeenCloudUpdatedAtMs, parseIsoMs(writeIso));
        return true;
      }
      console.warn('[StorageService] Upsert returned error:', upsertErr.message);
      return false;
    } catch (err) {
      console.error('[StorageService] Immediate save failed:', err);
      return false;
    }
  }

  public update(updater: (draft: DatabaseState) => void): void {
    const prevLkpdSnap = JSON.stringify({ list: this.state.lkpdList, active: this.state.activeLkpdId });
    const prevContentSnap = JSON.stringify({
      latsol: this.state.latsolRooms,
      evalQ: this.state.evaluationQuestions,
      materials: this.state.materials,
      announcements: this.state.announcements,
      evalDur: this.state.evaluationDurationMinutes,
      lkpdDur: this.state.lkpdDurationMinutes,
      excludedRekap: this.state.excludedRekapUserIds
    });

    try {
      updater(this.state);
    } catch (e) {
      console.error('[StorageService] update callback warning:', e);
    }

    const now = Date.now();
    const nextLkpdSnap = JSON.stringify({ list: this.state.lkpdList, active: this.state.activeLkpdId });
    if (nextLkpdSnap !== prevLkpdSnap) {
      this.state.lkpdUpdatedAt = now;
    }

    const nextContentSnap = JSON.stringify({
      latsol: this.state.latsolRooms,
      evalQ: this.state.evaluationQuestions,
      materials: this.state.materials,
      announcements: this.state.announcements,
      evalDur: this.state.evaluationDurationMinutes,
      lkpdDur: this.state.lkpdDurationMinutes,
      excludedRekap: this.state.excludedRekapUserIds
    });
    if (nextContentSnap !== prevContentSnap) {
      this.state.contentUpdatedAt = now;
    }

    this.save();
  }

  public async reset(): Promise<void> {
    if (this.syncTimeout) {
      window.clearTimeout(this.syncTimeout);
      this.syncTimeout = null;
    }
    this.state = JSON.parse(JSON.stringify(defaultDatabaseState));
    this.safeSaveToLocalStorage(this.state);
    this.notify();

    const client = getSupabase();
    if (checkIsSupabaseConfigured() && client) {
      try {
        await client
          .from('app_state')
          .upsert({ id: 'main', data: this.state, updated_at: new Date().toISOString() });
      } catch (err) {
        console.error('Failed to reset cloud state in Supabase:', err);
      }
    }
  }

  public getCloudStatus(): 'connected' | 'offline' | 'checking' {
    return this.cloudStatus;
  }

  public async reconnectCloud(): Promise<{ ok: boolean; message: string }> {
    this.cloudStatus = 'checking';
    this.notify();
    const result = await testSupabaseConnection();
    if (result.ok) {
      await this.initSupabaseSync();
      return { ok: true, message: result.message };
    } else {
      this.cloudStatus = 'offline';
      this.notify();
      return { ok: false, message: result.message };
    }
  }

  public async forcePushToCloud(): Promise<{ ok: boolean; message: string }> {
    const client = getSupabase();
    if (!checkIsSupabaseConfigured() || !client) {
      return { ok: false, message: 'Supabase Cloud belum dikonfigurasi.' };
    }
    try {
      const res = await client.from('app_state').upsert({
        id: 'main',
        data: pruneHeavyBlobs(sanitizeBannedSubtitles(this.state)),
        updated_at: new Date().toISOString()
      });
      if (res.error) throw res.error;
      this.cloudStatus = 'connected';
      this.notify();
      return { ok: true, message: 'Data lokal berhasil dikirim ke Supabase Cloud!' };
    } catch (e: any) {
      return { ok: false, message: 'Gagal push ke Cloud: ' + (e?.message || String(e)) };
    }
  }

  public exportDatabaseJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  public importDatabaseJson(jsonStr: string): { ok: boolean; message: string } {
    try {
      const parsed = JSON.parse(jsonStr);
      if (!parsed.users || !parsed.materials) {
        return { ok: false, message: 'Format data JSON tidak valid untuk skema Fun Math World!' };
      }
      this.state = sanitizeBannedSubtitles(this.sanitizeStudentProgress({
        ...defaultDatabaseState,
        ...parsed,
        users: mergeUsersList(parsed.users || [], defaultDatabaseState.users),
        materials: ensureMaterialsHaveUrl(parsed.materials?.length ? parsed.materials : defaultDatabaseState.materials),
      }));
      this.safeSaveToLocalStorage(this.state);
      this.notify();
      this.forcePushToCloud();
      return { ok: true, message: 'Data database berhasil diimpor & disinkronkan!' };
    } catch (err: any) {
      return { ok: false, message: 'Gagal membaca berkas JSON: ' + (err?.message || String(err)) };
    }
  }

  public getCurrentSessionUser(): User | null {
    if (this.memorySessionUser) {
      return this.memorySessionUser;
    }

    let stored: string | null = null;
    try {
      stored = sessionStorage.getItem("FMW_CURRENT_USER") || localStorage.getItem("FMW_CURRENT_USER");
    } catch {}
    if (!stored) return null;
    try {
      const parsed = JSON.parse(stored);
      if (!parsed || !parsed.id) return null;
      const found = this.state.users.find(u => u.id === parsed.id);
      if (found) {
        const fullUser: User = {
          ...found,
          sessionToken: parsed.sessionToken || found.sessionToken || null
        };
        this.memorySessionUser = fullUser;
        return fullUser;
      }
      // If user object has role and name/username directly (complete user record), use it directly
      if (parsed.role && (parsed.name || parsed.username)) {
        this.memorySessionUser = parsed as User;
        return parsed as User;
      }
      return null;
    } catch {
      return null;
    }
  }

  public setCurrentSessionUser(user: User, token: string): void {
    const fullSessionUser: User = {
      ...user,
      sessionToken: token
    };
    this.memorySessionUser = fullSessionUser;

    const payload = JSON.stringify(fullSessionUser);
    try {
      sessionStorage.setItem("FMW_CURRENT_USER", payload);
    } catch {}
    try {
      localStorage.setItem("FMW_CURRENT_USER", payload);
    } catch {}
  }

  public clearCurrentSession(): void {
    this.memorySessionUser = null;
    try {
      sessionStorage.removeItem("FMW_CURRENT_USER");
    } catch {}
    try {
      localStorage.removeItem("FMW_CURRENT_USER");
    } catch {}
  }
}

export const storageService = new StorageService();
