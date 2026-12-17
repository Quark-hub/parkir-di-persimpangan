/* Data 10 skenario */
const ALL_SCENARIOS = [
  /* -------------------- 5 SKENARIO UTAMA LAPORAN -------------------- */
  {
    id: 1,
    isCore: true,
    topic: "Integritas & Aturan",
    location: "Tepi Jalan Komersial Kota Medan — Pukul 10.15",
    title: "Juru Parkir Tanpa Rompi & Karcis Meminta Rp5.000",
    description:
      "Sebagai mahasiswa yang hendak membeli perlengkapan kuliah, kamu memarkir motor di tepi jalan Kota Medan. Saat hendak pergi, seorang pria tanpa rompi resmi, tanda pengenal, maupun karcis menyodorkan tangan dan meminta Rp5.000.",
    choices: [
      {
        label: "Membayar Rp5.000 begitu saja agar cepat pergi dan tidak ribut.",
        outcomeType: "warn",
        outcomeTitle: "Mengalah Demi Praktis, Pungli Terus Hidup",
        ethicsNote:
          "Kamu menghemat waktu dan menghindari perdebatan sesaat, namun membiarkan pungutan tidak resmi terus berulang karena dianggap wajar oleh pengguna jalan.",
        lawNote:
          "Berdasarkan Perda Kota Medan No. 1 Tahun 2024 tentang Pajak Daerah dan Retribusi Daerah, pemungutan retribusi parkir tepi jalan wajib sesuai tarif resmi dan disertai bukti pungutan resmi dari petugas berwenang.",
        effects: { time: 20, money: -5000, integrity: -12 }
      },
      {
        label: "Menolak dengan sopan karena tidak ada atribut dan karcis resmi Dishub.",
        outcomeType: "good",
        outcomeTitle: "Tegas Menolak Pungutan Tanpa Dasar",
        ethicsNote:
          "Kamu berani mempertahankan hak warga secara santun tanpa memicu keributan, sehingga tidak ikut menormalisasi praktik parkir liar.",
        lawNote:
          "Perda Kota Medan No. 1 Tahun 2024 menegaskan bahwa retribusi hanya sah jika dipungut sesuai ketentuan daerah. Warga berhak menanyakan karcis/tanda pengenal resmi.",
        effects: { time: -45, money: 0, integrity: 15 }
      },
      {
        label: "Menolak membayar dan melaporkan titik pungli ke kanal resmi Dishub / Saber Pungli.",
        outcomeType: "good",
        outcomeTitle: "Partisipasi Aktif Menertibkan Ruang Publik",
        ethicsNote:
          "Kamu meluangkan waktu demi perbaikan jangka panjang agar mahasiswa dan warga lain tidak terus dirugikan di titik tersebut.",
        lawNote:
          "Sejalan dengan Perpres No. 87 Tahun 2016 tentang Satgas Saber Pungli dan Perda Kota Medan No. 1 Tahun 2024 terkait pengawasan dan penertiban retribusi parkir.",
        effects: { time: -120, money: 0, integrity: 20 }
      }
    ]
  },
  {
    id: 2,
    isCore: true,
    topic: "Empati & Aturan",
    location: "Sudut Jalan Kuliner Medan — Pukul 13.00",
    title: "Bapak Tua Penjaga Motor Meminta Rp2.000 Tanpa Karcis",
    description:
      "Seorang bapak lanjut usia tanpa seragam resmi membantumu menarik motor dari barisan parkir yang sempit di bawah terik matahari, lalu meminta uang Rp2.000 dengan suara pelan. Kamu dihadapkan pada dilema antara rasa iba dan kepatuhan aturan.",
    choices: [
      {
        label: "Langsung membayar Rp2.000 sebagai ongkos parkir karena merasa kasihan.",
        outcomeType: "warn",
        outcomeTitle: "Empati Tulus, Namun Mengaburkan Batas Aturan",
        ethicsNote:
          "Niat membantu sesama sangat manusiawi, tetapi menyamakan bantuan informal dengan tarif parkir resmi membuat pengelolaan ruang publik tetap abu-abu.",
        lawNote:
          "Menurut Perda Kota Medan No. 1 Tahun 2024, pemungutan retribusi tanpa penunjukan dan karcis resmi tetap tidak termasuk retribusi daerah yang sah.",
        effects: { time: 20, money: -2000, integrity: -4 }
      },
      {
        label: "Menolak mentah-mentah dengan nada ketus karena ia tidak berseragam.",
        outcomeType: "warn",
        outcomeTitle: "Patuh Aturan, Kurang Kepekaan Sosial",
        ethicsNote:
          "Secara administratif kamu benar menolak pungutan tanpa karcis, namun sikap kasar mengabaikan martabat dan kondisi ekonomi warga rentan.",
        lawNote:
          "Penegakan aturan Perda Kota Medan No. 1 Tahun 2024 tetap perlu dijalankan secara bermartabat tanpa merendahkan martabat manusia.",
        effects: { time: -15, money: 0, integrity: 2 }
      },
      {
        label: "Memberi Rp2.000 sebagai bentuk empati bantuan pribadi, sambil bertanya titik parkir resmi terdekat.",
        outcomeType: "good",
        outcomeTitle: "Menyeimbangkan Empati Kemanusiaan & Kesadaran Hukum",
        ethicsNote:
          "Kamu membedakan antara bantuan sukarela atas jasa membantu mengeluarkan motor dengan kewajiban retribusi resmi, sekaligus mengedukasi dengan santun.",
        lawNote:
          "Tetap menghormati Perda Kota Medan No. 1 Tahun 2024 dengan tidak melegitimasi pungutan liar sebagai retribusi parkir resmi Dishub Kota Medan.",
        effects: { time: -40, money: -2000, integrity: 16 }
      }
    ]
  },
  {
    id: 3,
    isCore: true,
    topic: "Keselamatan & Hukum",
    location: "Simpang Jalan Sepi Malam Hari — Pukul 21.15",
    title: "Juru Parkir Mengancam Keselamatan Kendaraan",
    description:
      "Usai mengerjakan tugas kelompok hingga malam, kamu hendak pulang dan menolak membayar pungutan tanpa karcis. Oknum jukir berujar mengancam: 'Kalau motor ini lecet atau hilang nanti jangan salahkan siapa-siapa.'",
    choices: [
      {
        label: "Membayar Rp5.000 sesuai permintaannya demi menghindari konflik fisik di lokasi sepi.",
        outcomeType: "warn",
        outcomeTitle: "Menghindari Bahaya Sesaat di Bawah Tekanan",
        ethicsNote:
          "Dalam situasi terancam, menjaga keselamatan jiwa adalah hal wajar, meski secara sistemik pelaku berhasil memaksakan kehendaknya.",
        lawNote:
          "Tindakan meminta uang disertai ancaman termasuk unsur pemerasan dalam Pasal 368 KUHP (Pasal 482 UU No. 1 Tahun 2023 tentang KUHP).",
        effects: { time: 15, money: -5000, integrity: -5 }
      },
      {
        label: "Segera memindahkan kendaraan ke area parkir resmi terdekat yang terang (tarif Rp2.000) tanpa berdebat.",
        outcomeType: "good",
        outcomeTitle: "Prioritas Keselamatan Diri Tanpa Tunduk pada Pemerasan",
        ethicsNote:
          "Kamu tidak membiarkan diri diperas dan tidak memancing kekerasan, sambil melindungi keselamatan diri serta kendaraan dengan langkah bijak.",
        lawNote:
          "Ancaman tersebut memenuhi unsur pemerasan Pasal 368 KUHP / Pasal 482 UU No. 1 Tahun 2023. Menjauh dari potensi bahaya adalah langkah perlindungan diri yang tepat.",
        effects: { time: -60, money: -2000, integrity: 14 }
      },
      {
        label: "Menjauh ke titik aman terlebih dahulu, lalu melaporkan ancaman tersebut ke polisi / Call Center 110.",
        outcomeType: "good",
        outcomeTitle: "Keselamatan Terjaga & Keberanian Menempuh Jalur Hukum",
        ethicsNote:
          "Kamu menempatkan keselamatan diri sebagai prioritas pertama sebelum menggunakan hak warga negara untuk melaporkan tindak intimidasi.",
        lawNote:
          "Pemerasan dengan ancaman dijerat Pasal 368 KUHP / Pasal 482 UU No. 1 Tahun 2023 serta dapat ditindak melalui Kepolisian dan Satgas Saber Pungli (Perpres No. 87 Tahun 2016).",
        effects: { time: -150, money: 0, integrity: 20 }
      }
    ]
  },
  {
    id: 4,
    isCore: true,
    topic: "Penyalahgunaan Wewenang",
    location: "Persimpangan Protokol Medan — Pukul 16.20",
    title: "Petugas Berseragam Meminta Uang Tanpa Karcis",
    description:
      "Saat berhenti di dekat simpang jalan protokol Medan, seorang petugas berseragam menghampiri dan meminta 'uang koordinasi' Rp10.000 dengan alasan penertiban, namun tanpa memberikan karcis resmi maupun surat bukti pelanggaran.",
    choices: [
      {
        label: "Langsung menyerahkan Rp10.000 karena segan melihat seragam yang dikenakan.",
        outcomeType: "bad",
        outcomeTitle: "Menyuburkan Penyalahgunaan Wewenang",
        ethicsNote:
          "Rasa takut atau ingin cepat selesai membuat praktik pungli oleh oknum aparatur terus dianggap lumrah di jalan raya.",
        lawNote:
          "Pegawai negeri/penyelenggara negara yang menyalahgunakan kekuasaan untuk memaksa pembayaran tidak sah dijerat Pasal 12 huruf e UU No. 20 Tahun 2001 (UU Tipikor).",
        effects: { time: 20, money: -10000, integrity: -18 }
      },
      {
        label: "Meminta dengan sopan surat tugas, identitas petugas, serta karcis/bukti resmi sebelum membayar.",
        outcomeType: "good",
        outcomeTitle: "Kritis & Transparan di Hadapan Otoritas",
        ethicsNote:
          "Kamu tetap bersikap sopan namun menuntut akuntabilitas publik agar setiap pungutan memiliki dasar hukum yang jelas.",
        lawNote:
          "Mengacu Pasal 12 huruf e UU No. 20 Tahun 2001 tentang Tipikor dan Perda Kota Medan No. 1 Tahun 2024, setiap pungutan resmi wajib memiliki dasar hukum dan bukti sah.",
        effects: { time: -60, money: 0, integrity: 16 }
      },
      {
        label: "Menolak pembayaran tidak sah, mencatat identitas/lokasi, dan melapor ke Satgas Saber Pungli.",
        outcomeType: "good",
        outcomeTitle: "Integritas Tinggi Melawan Pungli Aparatur",
        ethicsNote:
          "Keberanianmu melaporkan penyimpangan membantu menjaga marwah institusi publik dan melindungi warga lain dari pemerasan serupa.",
        lawNote:
          "Ditindak melalui Pasal 12 huruf e UU No. 20 Tahun 2001 tentang Pemberantasan Tipikor serta Perpres No. 87 Tahun 2016 tentang Satgas Saber Pungli.",
        effects: { time: -150, money: 0, integrity: 22 }
      }
    ]
  },
  {
    id: 5,
    isCore: true,
    topic: "Privasi & Praduga Tak Bersalah",
    location: "Kantin Kampus Medan — Pukul 14.40",
    title: "Teman Meminta Video Pungli Diunggah Beserta Wajah Pelaku",
    description:
      "Kamu memiliki rekaman video saat dimintai pungutan liar di persimpangan. Temanmu mendesak agar video tersebut segera diunggah ke media sosial dengan wajah pelaku terlihat jelas agar viral dan mendapat hukuman sosial.",
    choices: [
      {
        label: "Langsung mengunggah video mentah ke media sosial beserta wajah jelas pelaku.",
        outcomeType: "bad",
        outcomeTitle: "Penghakiman Massa & Risiko Pelanggaran Hukum Digital",
        ethicsNote:
          "Viralitas sering memicu persekusi daring terhadap keluarga pelaku sebelum ada proses pembuktian hukum yang adil.",
        lawNote:
          "Bertentangan dengan asas praduga tak bersalah, UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), serta berisiko melanggar UU No. 1 Tahun 2024 (UU ITE).",
        effects: { time: 15, money: 0, integrity: -15 }
      },
      {
        label: "Mengaburkan (blur) wajah pelaku jika diunggah untuk edukasi, lalu mengirim video utuh ke kanal resmi.",
        outcomeType: "good",
        outcomeTitle: "Edukasi Publik yang Bertanggung Jawab",
        ethicsNote:
          "Kamu menjaga keseimbangan antara keterbukaan informasi publik dengan penghormatan terhadap privasi serta martabat manusia.",
        lawNote:
          "Mematuhi UU No. 27 Tahun 2022 (UU PDP), UU No. 1 Tahun 2024 (UU ITE), serta asas praduga tak bersalah sembari meneruskan bukti ke Satgas Saber Pungli (Perpres No. 87/2016).",
        effects: { time: -90, money: 0, integrity: 16 }
      },
      {
        label: "Tidak mengunggah ke media sosial, melainkan langsung menyerahkan rekaman utuh ke SP4N-LAPOR! / Dishub.",
        outcomeType: "good",
        outcomeTitle: "Menempuh Jalur Resmi Tanpa Main Hakim Sendiri",
        ethicsNote:
          "Kamu menahan dorongan mencari sensasi media sosial dan menyerahkan penanganan bukti kepada lembaga yang berwenang memverifikasi.",
        lawNote:
          "Selaras dengan Perpres No. 87 Tahun 2016 tentang Satgas Saber Pungli, asas praduga tak bersalah, dan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.",
        effects: { time: -100, money: 0, integrity: 20 }
      }
    ]
  },

  /* -------------------- 5 SKENARIO TAMBAHAN KONTEKS MEDAN -------------------- */
  {
    id: 6,
    isCore: false,
    topic: "Rambu & Kelancaran Lalu Lintas",
    location: "Simpang Tiga Dekat Gerbang Kampus — Pukul 07.55",
    title: "Parkir di Tikungan Rambu 'S' Corek Karena Takut Terlambat Kuliah",
    description:
      "Kuliah dimulai sebentar lagi dan parkir resmi di dalam area sudah penuh. Bahu jalan tepat di tikungan persimpangan luar gerbang terlihat kosong meski berdiri rambu Dilarang Parkir ('S' corek).",
    choices: [
      {
        label: "Tetap mencari kantong parkir resmi (tarif Rp2.000) di blok sebelah lalu berjalan cepat ke kelas.",
        outcomeType: "good",
        outcomeTitle: "Disiplin Meski Waktu Terbatas",
        ethicsNote:
          "Kamu menanggung risiko berjalan kaki lebih lama daripada mengorbankan keselamatan pengendara lain di tikungan persimpangan.",
        lawNote:
          "Sesuai UU No. 22 Tahun 2009 tentang LLAJ (Pasal 106 ayat 4 & Pasal 287 ayat 1), setiap pengendara wajib mematuhi rambu larangan parkir dan tidak menghambat pandangan di tikungan.",
        effects: { time: -120, money: -2000, integrity: 16 }
      },
      {
        label: "Memarkir motor di bahu tikungan rambu 'S' corek secara gratis karena merasa hanya satu mata kuliah.",
        outcomeType: "bad",
        outcomeTitle: "Titik Buta Persimpangan Membahayakan Pengguna Jalan",
        ethicsNote:
          "Kendaraan yang berbelok kehilangan jarak pandang sehingga memicu kemacetan dan potensi senggolan di jam berangkat kerja.",
        lawNote:
          "Melanggar rambu larangan parkir dalam Pasal 287 ayat (1) UU No. 22 Tahun 2009 tentang LLAJ yang dapat dikenai sanksi tilang maupun penderekan.",
        effects: { time: 30, money: 0, integrity: -16 }
      },
      {
        label: "Meminta izin pemilik rumah/toko di luar zona larangan untuk menitipkan motor (Rp2.000).",
        outcomeType: "good",
        outcomeTitle: "Solusi Kreatif Tanpa Melanggar Marka Jalan",
        ethicsNote:
          "Kamu menghormati ruang milik orang lain dengan meminta izin terlebih dahulu sekaligus menjaga kelancaran arus persimpangan.",
        lawNote:
          "Menghindari pelanggaran rambu lalu lintas UU No. 22 Tahun 2009 Pasal 287 dan menjaga ketertiban lingkungan sekitar.",
        effects: { time: -50, money: -2000, integrity: 12 }
      }
    ]
  },
  {
    id: 7,
    isCore: false,
    topic: "Hak Pejalan Kaki & Difabel",
    location: "Trotoar Jalan Protokol Pusat Kota Medan — Pukul 14.10",
    title: "Jukir Liar Mengarahkan Motor Naik ke Atas Trotoar & Guiding Block",
    description:
      "Saat hendak mengambil cetakan tugas di pusat kota Medan, seorang jukir liar melambai menyuruhmu naik ke atas trotoar yang teduh, tepat di atas ubin kuning pemandu tunanetra (guiding block).",
    choices: [
      {
        label: "Naik ke trotoar mengikuti arahan jukir liar (Rp2.000) karena banyak motor lain juga parkir di situ.",
        outcomeType: "bad",
        outcomeTitle: "Merampas Hak Pejalan Kaki & Penyandang Disabilitas",
        ethicsNote:
          "Pejalan kaki dan penyandang tunanetra terpaksa turun ke badan jalan yang padat kendaraan karena trotoar tertutup motor.",
        lawNote:
          "Melanggar Pasal 131 ayat (1) UU No. 22 Tahun 2009 tentang LLAJ (hak pejalan kaki atas trotoar) serta UU No. 8 Tahun 2016 tentang Penyandang Disabilitas.",
        effects: { time: 25, money: -2000, integrity: -18 }
      },
      {
        label: "Menolak naik ke trotoar dan memarkir di lahan resmi (Rp2.000) meski harus berjalan kaki 150 meter.",
        outcomeType: "good",
        outcomeTitle: "Menjaga Trotoar Tetap Inklusif & Aman",
        ethicsNote:
          "Kamu menjaga martabat ruang publik agar tetap ramah bagi pejalan kaki, lansia, dan penyandang disabilitas.",
        lawNote:
          "Mendukung perlindungan hak pejalan kaki (Pasal 131 UU No. 22 Tahun 2009) dan aksesibilitas publik (UU No. 8 Tahun 2016 tentang Penyandang Disabilitas).",
        effects: { time: -90, money: -2000, integrity: 18 }
      },
      {
        label: "Berhenti di atas trotoar tanpa turun dari motor sambil menunggu teman mengambil berkas.",
        outcomeType: "warn",
        outcomeTitle: "Tetap Menghalangi Jalur Pemandu Difabel",
        ethicsNote:
          "Meskipun mesin menyala dan hanya sebentar, posisi kendaraan tetap menutup alur guiding block bagi tunanetra.",
        lawNote:
          "Trotoar diperuntukkan eksklusif bagi pejalan kaki berdasarkan Pasal 131 UU No. 22 Tahun 2009 tentang LLAJ.",
        effects: { time: 15, money: 0, integrity: -10 }
      }
    ]
  },
  {
    id: 8,
    isCore: false,
    topic: "Tarif Getok & Ketertiban",
    location: "Persimpangan Area Acara Malam Minggu Medan — Pukul 20.00",
    title: "Tarif Parkir 'Getok' Rp10.000 dengan Tali Rafia di Bahu Jalan",
    description:
      "Saat menghadiri pameran komunitas di pusat Kota Medan, sekelompok pemuda menutup bahu jalan persimpangan dengan tali rafia dan mematok tarif parkir motor Rp10.000 di muka tanpa karcis resmi.",
    choices: [
      {
        label: "Membayar Rp10.000 karena malas mencari tempat lain di tengah keramaian.",
        outcomeType: "warn",
        outcomeTitle: "Membiarkan Pungutan Liar Berkedok Acara",
        ethicsNote:
          "Kamu mengorbankan uang saku mahasiswa dan ikut memperkuat praktik penguasaan jalan umum secara sepihak.",
        lawNote:
          "Bertentangan dengan Perda Kota Medan No. 1 Tahun 2024 tentang tarif retribusi parkir resmi serta Perpres No. 87 Tahun 2016 tentang Satgas Saber Pungli.",
        effects: { time: 20, money: -10000, integrity: -10 }
      },
      {
        label: "Memutar balik dan parkir di gedung parkir resmi (Rp3.000) lalu berjalan kaki ke lokasi.",
        outcomeType: "good",
        outcomeTitle: "Cerdas Menghindari Pungli & Melindungi Kendaraan",
        ethicsNote:
          "Selain menghemat uang dari tarif getok, kendaraanmu jauh lebih aman di lokasi resmi dibandingkan bahu persimpangan yang rawan penertiban.",
        lawNote:
          "Mendukung tata kelola retribusi resmi sesuai Perda Kota Medan No. 1 Tahun 2024 dan menghindari pelanggaran parkir di badan jalan.",
        effects: { time: -90, money: -3000, integrity: 16 }
      },
      {
        label: "Berteriak memarahi kelompok tersebut di tengah persimpangan hingga memicu kemacetan.",
        outcomeType: "bad",
        outcomeTitle: "Reaksi Emosional yang Merugikan Pengguna Jalan Lain",
        ethicsNote:
          "Menolak pungli adalah hal benar, namun melakukannya dengan kemarahan di badan jalan justru mengganggu ketertiban umum dan membahayakan diri.",
        lawNote:
          "Pelaporan pungutan liar sebaiknya disampaikan secara tertib melalui kanal pengaduan Dishub Kota Medan atau Satgas Saber Pungli (Perpres No. 87 Tahun 2016).",
        effects: { time: -120, money: 0, integrity: -6 }
      }
    ]
  },
  {
    id: 9,
    isCore: false,
    topic: "Pungutan Ganda & Transparansi",
    location: "Kawasan Parkir Non-Tunai Dishub Medan — Pukul 11.40",
    title: "Sudah Bayar Parkir Resmi Non-Tunai, Masih Diminta Uang Tunai Rp3.000",
    description:
      "Kamu memarkir motor di lokasi parkir resmi Dishub Kota Medan dan sudah membayar Rp2.000 lewat kanal non-tunai resmi. Namun saat hendak keluar, oknum lain menghampiri dan tetap meminta uang tunai Rp3.000.",
    choices: [
      {
        label: "Membayar tunai Rp3.000 lagi agar tidak berdebat.",
        outcomeType: "warn",
        outcomeTitle: "Terkena Pungutan Ganda Tanpa Dasar",
        ethicsNote:
          "Membayar dua kali untuk objek yang sama merugikan konsumen dan melemahkan upaya digitalisasi parkir resmi kota.",
        lawNote:
          "Perda Kota Medan No. 1 Tahun 2024 melarang pungutan ganda atas satu pelayanan retribusi parkir yang telah dibayar secara sah.",
        effects: { time: 15, money: -3000, integrity: -8 }
      },
      {
        label: "Menunjukkan bukti pembayaran resmi dengan sopan dan menolak pungutan tunai tambahan.",
        outcomeType: "good",
        outcomeTitle: "Menegakkan Transparansi Pembayaran Resmi",
        ethicsNote:
          "Sikap tenang disertai bukti transaksi membantu mengedukasi lingkungan bahwa pembayaran resmi sudah sah tanpa pungutan tambahan.",
        lawNote:
          "Sesuai Perda Kota Medan No. 1 Tahun 2024 tentang Retribusi Daerah dan Perpres No. 87 Tahun 2016 dalam mencegah pungutan liar tambahan.",
        effects: { time: -35, money: 0, integrity: 18 }
      },
      {
        label: "Di lain waktu sengaja tidak membayar lewat sistem resmi dan memilih bayar tunai Rp2.000 ke oknum liar.",
        outcomeType: "bad",
        outcomeTitle: "Meninggalkan Sistem Resmi Demi Jalan Pintas",
        ethicsNote:
          "Menghindari sistem resmi membuat pendapatan daerah bocor dan memperkuat praktik parkir liar.",
        lawNote:
          "Mengabaikan mekanisme pembayaran resmi yang ditetapkan dalam Perda Kota Medan No. 1 Tahun 2024 dan ketentuan Dishub Kota Medan.",
        effects: { time: 20, money: -2000, integrity: -16 }
      }
    ]
  },
  {
    id: 10,
    isCore: false,
    topic: "Zona Darurat & Empati Medis",
    location: "Persimpangan Klinik Pratama Medan — Pukul 17.30",
    title: "Zona Merah Hidran & Jalur Ambulans Saat Mengantar Teman Sakit",
    description:
      "Hujan deras turun saat kamu mengantar teman kuliah yang demam tinggi ke klinik di dekat persimpangan. Satu-satunya ruang kosong di depan klinik adalah zona merah hidran pemadam kebakaran dan akses ambulans.",
    choices: [
      {
        label: "Menurunkan teman tepat di teras klinik selama 30 detik, lalu memindahkan motor ke parkir resmi (Rp2.000).",
        outcomeType: "good",
        outcomeTitle: "Tanggap Darurat Medis Tanpa Menutup Jalur Vital",
        ethicsNote:
          "Kamu menunjukkan kepedulian penuh kepada teman yang sakit sekaligus memastikan jalur ambulans dan hidran tetap terbuka bagi pasien darurat lain.",
        lawNote:
          "Mematuhi UU No. 22 Tahun 2009 tentang LLAJ mengenai larangan memarkir kendaraan di depan hidran dan akses fasilitas darurat.",
        effects: { time: -75, money: -2000, integrity: 20 }
      },
      {
        label: "Memarkir dan mengunci motor di depan hidran selama menemani teman diperiksa karena hujan deras.",
        outcomeType: "bad",
        outcomeTitle: "Menutup Akses Keselamatan Nyawa Orang Lain",
        ethicsNote:
          "Kenyamanan berteduh tidak sebanding dengan risiko fatal jika mobil pemadam atau ambulans membutuhkan akses detik itu juga.",
        lawNote:
          "Melanggar ketentuan larangan parkir di zona darurat/hidran dalam UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan.",
        effects: { time: 25, money: 0, integrity: -18 }
      },
      {
        label: "Memarkir motor melintang menutup sebagian pintu pagar rumah warga di samping klinik.",
        outcomeType: "warn",
        outcomeTitle: "Menghindari Zona Merah, Merugikan Penghuni Sekitar",
        ethicsNote:
          "Kamu menjaga jalur ambulans tetap bebas, tetapi menghalangi hak akses keluar-masuk penghuni lain di saat darurat.",
        lawNote:
          "Setiap pengendara wajib memarkir kendaraan tanpa menghalangi akses keluar-masuk pekarangan orang lain (UU No. 22 Tahun 2009).",
        effects: { time: 15, money: 0, integrity: -8 }
      }
    ]
  }
];
