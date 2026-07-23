import { Slide } from '../types';

export const slides: Slide[] = [
  // PERMULAAN
  {
    type: 'intro',
    chapter: "Permulaan",
    title: "Selamat Datang Ke Modul Pembelajaran",
    subtitle: "Jabatan Kesihatan Negeri Kedah"
  },
  {
    type: 'form',
    chapter: "Permulaan",
    title: "Pendaftaran Kakitangan",
    subtitle: "Sila isi maklumat rasmi anda untuk rekod persijilan JKN Kedah"
  },
  {
    type: 'dashboard',
    chapter: "Permulaan",
    title: "Papan Pemuka Modul",
    subtitle: "Pantau kemajuan pembelajaran, skor ujian pra & pos"
  },
  {
    id: 'pretest',
    type: 'quiz',
    chapter: "Permulaan",
    title: "Ujian Pra (Pre-Test)",
    subtitle: "Penilaian awal 15 soalan kefahaman mengenai kesihatan mental di tempat kerja"
  },

  // BAB 1: DEFINISI
  {
    type: 'header',
    chapter: "Bab 1",
    title: "DEFINISI & KONSEP KESIHATAN MENTAL",
    content: "Kesihatan mental adalah satu daripada dimensi kesihatan yang penting seperti mana pentingnya kesihatan fizikal dalam penyampaian perkhidmatan kesihatan."
  },
  {
    type: 'content',
    chapter: "Bab 1",
    title: "Apa Itu Kesihatan Mental?",
    subtitle: "Landasan Kesejahteraan Diri & Organisasi"
  },
  {
    type: 'content',
    chapter: "Bab 1",
    title: "Ciri-ciri Kesihatan Mental Yang Baik",
    subtitle: "3 Asas Utama: Selesa dengan diri, selesa dengan orang lain, dan berupaya menangani cabaran"
  },

  // BAB 2: SPEKTRUM & STATISTIK
  {
    type: 'header',
    chapter: "Bab 2",
    title: "SPEKTRUM & STATISTIK KESIHATAN MENTAL",
    content: "Memahami spektrum masalah mental dan pendedahan statistik bebanan emosi di Malaysia & Peringkat Global."
  },
  {
    type: 'eustress-distress',
    chapter: "Bab 2",
    title: "Spektrum Kesihatan Mental",
    subtitle: "Daripada Tahap Optimum, Masalah Mental Sementara, sehingga Diagnosis Penyakit Mental Klinikal"
  },
  {
    type: 'content',
    chapter: "Bab 2",
    title: "Statistik Beban Masalah Mental",
    subtitle: "Dapatan Tinjauan Kebangsaan NHMS 2023 & Laporan WHO Global"
  },

  // BAB 3: MITOS, FAKTA & IMPAK
  {
    type: 'header',
    chapter: "Bab 3",
    title: "MITOS, FAKTA & IMPAK ORGANISASI",
    content: "Membongkar salah faham masyarakat terhadap pesakit mental dan kesan persekitaran kerja toksik terhadap perkhidmatan."
  },
  {
    type: 'mitos-fakta',
    chapter: "Bab 3",
    title: "Mitos & Fakta Kesihatan Mental",
    subtitle: "Tekan kad di bawah untuk membuka fakta sebenar dan membasmi stigma"
  },
  {
    type: 'content',
    chapter: "Bab 3",
    title: "Impak Toksik Terhadap Tempat Kerja",
    subtitle: "Risiko Psikososial & 5 Tanda Keruntuhan Organisasi"
  },

  // BAB 4: STRES DI TEMPAT KERJA
  {
    type: 'header',
    chapter: "Bab 4",
    title: "STRES DI TEMPAT KERJA",
    content: "Mendalami maksud Eustress (stres positif) vs Distress (stres negatif), mengenal pasti punca, dan petanda amaran fizikal & emosi."
  },
  {
    type: 'eustress-distress',
    chapter: "Bab 4",
    title: "Eustress vs Distress",
    subtitle: "Sempadan antara tekanan yang mendorong produktiviti dan kelesuan jiwa (Burnout)"
  },
  {
    type: 'content',
    chapter: "Bab 4",
    title: "Punca dan Tanda-Tanda Amaran Stres",
    subtitle: "Faktor Dalaman, Luaran, dan Manifestasi Fizikal pada Kakitangan"
  },

  // BAB 5: PENGURUSAN DIRI & PERANAN
  {
    type: 'header',
    chapter: "Bab 5",
    title: "PENGURUSAN DIRI & PERANAN BERSAMA",
    content: "Mempraktikkan 10 Tips Daya Tindak, latihan relaksasi pernafasan, serta memikul tanggungjawab sebagai rakan sekerja dan majikan."
  },
  {
    type: 'interactive-breathing',
    chapter: "Bab 5",
    title: "Sesi Praktikal: Teknik Pernafasan 4-7-8",
    subtitle: "Latihan relaksasi minda interaktif untuk mengurangkan keresahan serta-merta"
  },
  {
    type: 'ten-tips',
    chapter: "Bab 5",
    title: "10 Kemahiran Pengurusan Stres Pekerja",
    subtitle: "Panduan praktikal daya tindak (coping skills) di pejabat dan klinik"
  },
  {
    type: 'interactive-scenarios',
    chapter: "Bab 5",
    title: "Simulasi Dilema & Bantuan Rakan Sekerja",
    subtitle: "Skenario situasi klinikal/pejabat dan latihan membuat keputusan berempati"
  },
  {
    type: 'content',
    chapter: "Bab 5",
    title: "Panduan Peranan Pengurusan Bersama",
    subtitle: "Sinergi antara Majikan / Ketua Jabatan dan Kakitangan / Subordinat"
  },

  // BAB 6: STRATEGI & BANTUAN
  {
    type: 'header',
    chapter: "Bab 6",
    title: "STRATEGI INTERVENSI & BANTUAN KRISIS",
    content: "Polisi rasmi intervensi persekitaran tempat kerja, kempen Let's TALK dan Talian Krisis Kebangsaan HEAL 15555."
  },
  {
    type: 'content',
    chapter: "Bab 6",
    title: "Strategi Sokongan Intervensi KKM",
    subtitle: "Pencegahan, Promosi Kesedaran, dan Program Return-to-Work (RTW)"
  },
  {
    type: 'lets-talk',
    chapter: "Bab 6",
    title: "Kempen Let's TALK & Talian HEAL 15555",
    subtitle: "Inisiatif Pusat Kecemerlangan Kesihatan Mental Kebangsaan (NCEMH)"
  },

  // PENUTUP & UJIAN
  {
    type: 'content',
    chapter: "Penutup",
    title: "Kesimpulan & Minda Sihat",
    subtitle: "Peringatan Mesra Untuk Semua Kakitangan Kesihatan"
  },
  {
    type: 'rujukan',
    chapter: "Rujukan",
    title: "Bahan Rujukan Rasmi",
    subtitle: "Nota Poket Kesihatan Mental di Tempat Kerja (NCEMH, 2024)"
  },
  {
    id: 'posttest',
    type: 'quiz',
    chapter: "Penilaian",
    title: "Ujian Penilaian (Post-Test)",
    subtitle: "Penilaian 15 soalan objektif. Markah minimum lulus: 80%"
  },
  {
    type: 'result',
    chapter: "Penilaian",
    title: "Keputusan Akhir & Pengesahan",
    subtitle: "Penghantaran rekod ke pangkalan data rasmi JKN Kedah"
  }
];
