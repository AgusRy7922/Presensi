/**
 * Database Awal Aplikasi Agenda & Presensi Guru
 * SMK NEGERI 2 WONOGIRI
 * Tahun Ajaran 2026/2027 | Semester Ganjil
 */

const DEFAULT_DATA = {
  profile: {
    teacherName: "Agus Riyanto, S.Pd., M.Pd.",
    nip: "19780512 200604 1 012",
    initials: "AR",
    schoolName: "SMK NEGERI 2 WONOGIRI",
    schoolMotto: "Asta Tanpa Sepi Hing Kridha",
    schoolAddress: "Jl. Jabres, Sidojiro, Wonoboyo, Kec. Wonogiri, Kab. Wonogiri, Jawa Tengah 57615",
    headmaster: "Anggara Budi Laksono, S.Kel.",
    headmasterNip: "19830422 200903 1 008",
    headmasterTitle: "Plt. Kepala SMK Negeri 2 Wonogiri",
    department: "Teknik Otomotif (Teknik Kendaraan Ringan)",
    photo: "assets/img/foto_guru.jpg",
    logo: "assets/img/logo_smkn2_wonogiri.png",
    academicYear: "2026/2027",
    semester: "Gasal",
    skWaliKelas: "Nomor 400.3.8/1177/2026 Tanggal 1 Juli 2026",
    scheduleGeneratedDate: "12/07/2026",
    scheduleSoftware: "aSc Timetables",
    totalJP: 24,
    kkm: 75,
    weights: {
      tugas: 20,
      uh: 20,
      pts: 30,
      pas: 30
    },
    password: "123"
  },

  // 4 Kelas Sesuai Berkas Excel & Screenshot
  classes: [
    {
      id: "XIITKRA",
      name: "XII TKR A",
      subjectCode: "KK_Sasis TKR",
      subjectName: "Pemeliharaan Sasis & Pemindah Tenaga (SASIS)",
      program: "Teknik Kendaraan Ringan",
      totalStudents: 36,
      room: "Bengkel Sasis Kendaraan Ringan",
      scheduleDay: "Senin (Jam 3 - 8)"
    },
    {
      id: "XITKRB",
      name: "XI TKR B",
      subjectCode: "KIK_TKR",
      subjectName: "Kelompok Instruksional Kejuruan TKR",
      program: "Teknik Kendaraan Ringan",
      totalStudents: 35,
      room: "Lab Teori & Praktik Kejuruan",
      scheduleDay: "Selasa (Jam 5 - 10)"
    },
    {
      id: "XIITKRB_KIK",
      name: "XII TKR B (KIK)",
      subjectCode: "KIK_TKR",
      subjectName: "KIK Engine Management System (EMS)",
      program: "Teknik Kendaraan Ringan",
      totalStudents: 35,
      room: "Lab Engine Management System",
      scheduleDay: "Rabu (Jam 3 - 8)"
    },
    {
      id: "XIITKRB_ENG",
      name: "XII TKR B (Engine)",
      subjectCode: "KK_Engine TKR",
      subjectName: "Konsentrasi Keahlian Engine TKR",
      program: "Teknik Kendaraan Ringan",
      totalStudents: 35,
      room: "Bengkel Mesin Kendaraan Ringan",
      scheduleDay: "Kamis (Jam 5 - 10)"
    }
  ],

  // Total 24 JP per Minggu (aSc Timetables)
  schedules: [
    {
      id: "sch-1",
      day: "Senin",
      dayCode: "Se",
      time: "09.15 - 14.15",
      hours: "3 - 8",
      startHour: 3,
      endHour: 8,
      jp: 6,
      classId: "XIITKRA",
      className: "XII TKR A",
      subjectCode: "KK_Sasis TKR",
      subject: "KK_Sasis TKR (Sasis Kendaraan Ringan)",
      room: "Bengkel Sasis Kendaraan Ringan",
      type: "Praktik",
      semester: "Gasal",
      notes: "Sistem Kemudi EPS, Sistem Rem ABS, Bleeding & Spooring Roda"
    },
    {
      id: "sch-2",
      day: "Selasa",
      dayCode: "Se",
      time: "10.15 - 15.30",
      hours: "5 - 10",
      startHour: 5,
      endHour: 10,
      jp: 6,
      classId: "XITKRB",
      className: "XI TKR B",
      subjectCode: "KIK_TKR",
      subject: "KIK_TKR (Kelompok Instruksional Kejuruan)",
      room: "Lab Teori & Praktik Kejuruan TKR",
      type: "Teori",
      semester: "Gasal",
      notes: "Dasar Sistem Kelistrikan & Komponen Otomotif"
    },
    {
      id: "sch-3",
      day: "Rabu",
      dayCode: "Ra",
      time: "08.30 - 14.00",
      hours: "3 - 8",
      startHour: 3,
      endHour: 8,
      jp: 6,
      classId: "XIITKRB_KIK",
      className: "XII TKR B (KIK)",
      subjectCode: "KIK_TKR",
      subject: "KIK_TKR (Engine Management System - Wiring & Scan Tools)",
      room: "Lab Engine Management System (EMS)",
      type: "Teaching Factory (TEFA)",
      semester: "Gasal",
      notes: "Diagnostik Sensor Injeksi, DTC Scanner OBD-II & Uji LKPD"
    },
    {
      id: "sch-4",
      day: "Kamis",
      dayCode: "Ka",
      time: "10.15 - 15.30",
      hours: "5 - 10",
      startHour: 5,
      endHour: 10,
      jp: 6,
      classId: "XIITKRB_ENG",
      className: "XII TKR B (Engine)",
      subjectCode: "KK_Engine TKR",
      subject: "KK_Engine TKR (Konsentrasi Keahlian Engine TKR)",
      room: "Bengkel Mesin Kendaraan Ringan",
      type: "Praktik",
      semester: "Gasal",
      notes: "Praktik Live Data Scanner OBD-II, Tune Up Mesin & Uji Emisi Gas Buang"
    }
  ],

  // Jurnal Pembelajaran
  agenda: [
    {
      id: "ag-1",
      classId: "XIITKRB_KIK",
      meetingNo: 1,
      date: "2026-09-02",
      subject: "KIK_TKR (EMS)",
      topic: "Pengenalan Engine Management System (EMS) & Komponen Sensor Utama",
      activity: "Pemaparan modul sensor MAP, MAF, IAT, TPS. Pengamatan langsung pada unit engine stand Toyota Avanza Dual VVT-i.",
      obstacle: "Dua siswa butuh penguatan dasar membaca multitester digital.",
      attendanceSummary: { H: 34, S: 1, I: 0, A: 0 }
    },
    {
      id: "ag-2",
      classId: "XIITKRB_KIK",
      meetingNo: 2,
      date: "2026-09-09",
      subject: "KIK_TKR (EMS)",
      topic: "Karakteristik Sinyal Sensor CKP, CMP dan Sistem Pengapian Elektronik",
      activity: "Pengukuran resistansi sensor induktif dan hall effect menggunakan osiloskop serta multimeter.",
      obstacle: "Vicky Satryamas izin sakit; materi susulan dijadwalkan.",
      attendanceSummary: { H: 34, S: 1, I: 0, A: 0 }
    },
    {
      id: "ag-3",
      classId: "XIITKRB_ENG",
      meetingNo: 1,
      date: "2026-09-03",
      subject: "KK_Engine TKR",
      topic: "Analisis Sistem Bahan Bakar Injeksi Elektronik (EFI) & Fuel Pressure",
      activity: "Pengukuran pressure fuel rail, pengujian semprotan injektor dan pembersihan ultrasonik injector.",
      obstacle: "Emilio Bail Abidin sakit, tugas diberikan via Google Classroom.",
      attendanceSummary: { H: 35, S: 1, I: 0, A: 0 }
    },
    {
      id: "ag-4",
      classId: "XIITKRA",
      meetingNo: 1,
      date: "2026-09-07",
      subject: "KK_Sasis TKR",
      topic: "Prinsip Kerja & Diagnosis Electric Power Steering (EPS)",
      activity: "Pembongkaran kolom kemudi EPS, pemeriksaan motor assist, torque sensor, dan ECU EPS.",
      obstacle: "Seluruh siswa hadir lengkap dan aktif dalam tim praktikum.",
      attendanceSummary: { H: 36, S: 0, I: 0, A: 0 }
    },
    {
      id: "ag-5",
      classId: "XITKRB",
      meetingNo: 1,
      date: "2026-09-08",
      subject: "KIK_TKR",
      topic: "Dasar Kelistrikan Bodi Otomotif & Wiring Diagram",
      activity: "Identifikasi relay, fuse box, saklar kombinasi dan instalasi lampu kepala halogen/LED.",
      obstacle: "Siswa perlu pendampingan saat membaca simbol kelistrikan wiring diagram.",
      attendanceSummary: { H: 34, S: 1, I: 0, A: 0 }
    }
  ],

  // Program Tindak Lanjut, Remedial & Agenda Guru
  followups: [
    {
      id: "fl-1",
      title: "Remedial Uji Kompetensi K.I.K Paket 2 (Sensor & Scan Tools)",
      targetClass: "XII TKR B (KIK)",
      category: "Remedial",
      dueDate: "2026-11-10",
      students: "Shela Amelia, Muhammad Faturrisad, Nazriel Ilham",
      actionPlan: "Bimbingan khusus pembacaan DTC scanner OBD-II di Lab EMS jam ke-9.",
      status: "Berjalan"
    },
    {
      id: "fl-2",
      title: "Pengayaan Proyek Diagnosis EFI Dual VVT-i Lanjutan",
      targetClass: "XII TKR B (Engine)",
      category: "Pengayaan",
      dueDate: "2026-11-14",
      students: "Aditya Dafa, Affan Maulana, Miftah Farid, Soerya Dhayaji",
      actionPlan: "Pemberian modul analisis grafik osiloskop live data fuel trim & O2 sensor.",
      status: "Berjalan"
    },
    {
      id: "fl-3",
      title: "Supervisi Perangkat Pembelajaran oleh Pengawas SMK",
      targetClass: "Semua Kelas",
      category: "Agenda Dinas",
      dueDate: "2026-11-18",
      students: "-",
      actionPlan: "Persiapan cetak Modul Ajar, Buku Agenda, Daftar Hadir, dan Leger Nilai.",
      status: "Persiapan"
    },
    {
      id: "fl-4",
      title: "Koordinasi Pembimbingan PKL Industri (Nasmoco & Auto2000)",
      targetClass: "XII TKR A & B",
      category: "Bimbingan PKL",
      dueDate: "2026-11-20",
      students: "Seluruh Siswa Kelas XII",
      actionPlan: "Pengecekan logbook mingguan dan penempatan sertifikasi uji kompetensi.",
      status: "Terjadwal"
    }
  ],

  // ========================================================
  // TUGAS TAMBAHAN WALI KELAS (KELAS XII TKR B)
  // SK No: 400.3.8/1177/2026 Tanggal 1 Juli 2026
  // ========================================================
  waliKelas: {
    classId: "XIITKRB_KIK",
    className: "XII TKR B (Teknik Kendaraan Ringan B)",
    academicYear: "2026/2027",
    semester: "Gasal",
    skNumber: "400.3.8/1177/2026",
    skDate: "1 Juli 2026",
    totalStudents: 35,
    maleCount: 27,
    femaleCount: 8,
    structure: {
      ketua: { name: "Abi Prapma Robika", nis: "9783" },
      wakilKetua: { name: "Affan Maulana Wabarik", nis: "9786" },
      sekretaris1: { name: "Anastasya Dewi", nis: "9789" },
      sekretaris2: { name: "Arumi Virginia Listyani", nis: "9791" },
      bendahara1: { name: "Charysma Dwi Retnoningrum", nis: "9794" },
      bendahara2: { name: "Aulia Putri", nis: "9792" },
      seksiK3: [
        { name: "Gunawan", nis: "9800" },
        { name: "Effan Galang Pratama", nis: "9795" }
      ],
      seksiKerohanian: [
        { name: "Miftah Farid Alfaruqi", nis: "9804" },
        { name: "Muhammad Aziz Al Fatih", nis: "9805" }
      ]
    },
    programKerja: [
      { no: 1, title: "Pengarahan Awal KBM & Pembentukan Kepengurusan Kelas XII TKRB", time: "Juli Pekan I 2026", pic: "Wali Kelas & Siswa", status: "Terlaksana (100%)" },
      { no: 2, title: "Penataan Sarana Ruang Kelas & Inventarisasi Kelengkapan K3", time: "Juli Pekan II 2026", pic: "Wali Kelas & Ketua Kelas", status: "Terlaksana (100%)" },
      { no: 3, title: "Penyusunan Jadwal Piket Kebersihan, Denah Duduk, & Struktur Kelas", time: "Juli Pekan II 2026", pic: "Pengurus Kelas", status: "Terlaksana (100%)" },
      { no: 4, title: "Rekapitulasi Presensi Kehadiran Siswa & Pemantauan Kedisiplinan", time: "Tiap Akhir Bulan", pic: "Wali Kelas & Sekretaris", status: "Rutin Berjalan" },
      { no: 5, title: "Layanan Bimbingan Karakter, Konseling Kasus, & Home Visit", time: "Insidental / Rutin", pic: "Wali Kelas & Guru BK", status: "Aktif Terlaksana" },
      { no: 6, title: "Koordinasi Penilaian Pembelajaran, Sumatif, & TEFA Otomotif", time: "Nopember - Des 2026", pic: "Wali Kelas & Guru Mapel", status: "Dalam Proses" },
      { no: 7, title: "Pengisian Leger, e-Rapor, & Pembagian Rapor Semester Gasal", time: "Desember 2026", pic: "Wali Kelas", status: "Terjadwal" }
    ],
    studentsDetail: [
    {
        "no": 1,
        "nis": "9783",
        "name": "ABI PRAPMA ROBIKA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-11-01",
        "address": "Bulusulur RT 03 RW 10",
        "phone": "081315712483",
        "childOrder": "1",
        "fatherName": "Sukarman",
        "motherName": "Supraptini",
        "parentName": "Sukarman & Supraptini",
        "parentAddress": "Bulusulur RT 03 RW 10",
        "parentJob": "ASN",
        "parentPhone": "081327366487",
        "parentPhone2": "085229436845",
        "transport": "Lain -lain",
        "specialAttention": "Ketua Kelas XII TKRB, kepemimpinan & kedisiplinan sangat aktif."
    },
    {
        "no": 2,
        "nis": "9784",
        "name": "ADISTYAN TRIS JUNIANTO",
        "gender": "L",
        "birthPlace": "Karanganyar",
        "birthDate": "2008-06-05",
        "address": "Payungan,jatiwarno,jatipuro",
        "phone": "081234664124",
        "childOrder": "1",
        "fatherName": "Sutrisno",
        "motherName": "Suyanti",
        "parentName": "Sutrisno & Suyanti",
        "parentAddress": "payungan,jatiwano,jatipuro",
        "parentJob": "wirausaha",
        "parentPhone": "0831-3484-1395",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Disiplin dan aktif dalam setiap job sheet praktikum bengkel."
    },
    {
        "no": 3,
        "nis": "9785",
        "name": "ADITYA DAFA KHOLIS NURDIN",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-11-22",
        "address": "Dusun Sukorejo, desa Sembukan, kecamatan Sidoharjo, kabupaten Wonogiri",
        "phone": "62 851-3454-7686",
        "childOrder": "1",
        "fatherName": "Widodo",
        "motherName": "Wahyuni",
        "parentName": "Widodo & Wahyuni",
        "parentAddress": "Dusun Sukorejo, desa Sembukan, kecamatan Sidoharjo, kabupaten Wonogiri",
        "parentJob": "pegawai swasta, ibu rumah tangga",
        "parentPhone": "0815-1357-9210",
        "parentPhone2": "085887815367",
        "transport": "Sepeda motor",
        "specialAttention": "Kemampuan analisis diagram kelistrikan di atas rata-rata."
    },
    {
        "no": 4,
        "nis": "9786",
        "name": "AFFAN MAULANA WABARIK",
        "gender": "L",
        "birthPlace": "PURBALINGGA",
        "birthDate": "2009-09-14",
        "address": "JOHO LOR RT 3 RW 5 GIRIWONO WONOGIRI",
        "phone": "0895422707080",
        "childOrder": "3",
        "fatherName": "SUTARNO",
        "motherName": "SODRIYAH",
        "parentName": "SUTARNO & SODRIYAH",
        "parentAddress": "JOHO LOR RT 3 RW 5 GIRIWONO WONOGIRI",
        "parentJob": "serabutan, ibu rumah tangga",
        "parentPhone": "087783908667",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Wakil Ketua Kelas, sigap membantu pengawalan piket harian."
    },
    {
        "no": 5,
        "nis": "9787",
        "name": "AHLUL YUA MAFASA",
        "gender": "L",
        "birthPlace": "WONOGIRI",
        "birthDate": "2008-11-09",
        "address": "Bulusari RT 02/RW 07,Kasihan,Ngadirojo,Wonogiri",
        "phone": "082138177542",
        "childOrder": "1",
        "fatherName": "JOKO PURNOMO",
        "motherName": "SUWARNI",
        "parentName": "JOKO PURNOMO & SUWARNI",
        "parentAddress": "Bulusari RT 02/RW 07,Kasihan,Ngadirojo,Wonogiri",
        "parentJob": "Pedagang,Ibu rumah tangga",
        "parentPhone": "0812-4561-3220",
        "parentPhone2": "081391858031",
        "transport": "Sepeda motor",
        "specialAttention": "Aktif dalam pembinaan kerohanian dan ketertiban ibadah."
    },
    {
        "no": 6,
        "nis": "9788",
        "name": "ALVARO CHIKO ARDIAN",
        "gender": "L",
        "birthPlace": "Bekasi",
        "birthDate": "2009-06-15",
        "address": "Pelem, purwosari, wonogiri",
        "phone": "085939118486",
        "childOrder": "1",
        "fatherName": "Suyanto",
        "motherName": "Dyah sulistyani",
        "parentName": "Suyanto & Dyah sulistyani",
        "parentAddress": "Pelem, purwosari wonogiri",
        "parentJob": "Peternak dan petani",
        "parentPhone": "082137319025",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Keterampilan membaca multitester & scanner OBD-II sangat baik."
    },
    {
        "no": 7,
        "nis": "9789",
        "name": "ANASTASYA DEWI",
        "gender": "P",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-04-11",
        "address": "Jatinom rt 01/06 Sonoharjo Wonogiri",
        "phone": "082136304475",
        "childOrder": "1",
        "fatherName": "Sutrisno",
        "motherName": "Dwi Purwati",
        "parentName": "Sutrisno & Dwi Purwati",
        "parentAddress": "Jatinom rt 01/06 Sonoharjo Wonogiri",
        "parentJob": "Wiraswasta",
        "parentPhone": "0813-9324-2283",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Sekretaris 1, teliti dalam pengarsipan notulen dan presensi."
    },
    {
        "no": 8,
        "nis": "9790",
        "name": "ANGGA WIDYO SAPUTRO",
        "gender": "L",
        "birthPlace": "Klaten",
        "birthDate": "2009-12-14",
        "address": "Jatibedug RT 05 RW 07",
        "phone": "085867888376",
        "childOrder": "1",
        "fatherName": "Agung",
        "motherName": "Sri Subekti",
        "parentName": "Agung & Sri Subekti",
        "parentAddress": "Wonogiri",
        "parentJob": "Buruh pabrik",
        "parentPhone": "0815-7580-0317",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Kepatuhan atribut dan SOP K3 bengkel sangat baik."
    },
    {
        "no": 9,
        "nis": "9791",
        "name": "ARUMI VIRGINIA LISTYANI",
        "gender": "P",
        "birthPlace": "WONOGIRI",
        "birthDate": "2009-06-27",
        "address": "TEBON KERJO KIDUL RT/01 RW/05 NGADIROJO WONOGIRI",
        "phone": "085870995322",
        "childOrder": "1",
        "fatherName": "YANTO",
        "motherName": "MISRI",
        "parentName": "YANTO & MISRI",
        "parentAddress": "TEBON KERJO KIDUL RT/01 RW/05 NGADIROJO WONOGIRI",
        "parentJob": "AYAH : SWASTA IBU : BURUH PABRIK",
        "parentPhone": "085288886734",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Sekretaris 2, komunikasi santun dan pendataan tertib."
    },
    {
        "no": 10,
        "nis": "9792",
        "name": "AULIA PUTRI",
        "gender": "P",
        "birthPlace": "WONOGIRI",
        "birthDate": "2009-01-30",
        "address": "SIDOHARJO, WIDORO, WIDORO RT:03/RW:05, WONOGIRI",
        "phone": "085877266072",
        "childOrder": "1",
        "fatherName": "TARMIN",
        "motherName": "SITI KHOLIJAH",
        "parentName": "TARMIN & SITI KHOLIJAH",
        "parentAddress": "SIDOHARJO, WIDORO, WIDORO RT:03/RW:05, WONOGIRI",
        "parentJob": "AYAH:WIRASWASTA , IBU:IBU RUMAH TANGGA",
        "parentPhone": "0881-0111-67405",
        "parentPhone2": "0882006050210",
        "transport": "Sepeda motor",
        "specialAttention": "Bendahara 2, cermat dan transparan dalam keuangan kelas."
    },
    {
        "no": 11,
        "nis": "9793",
        "name": "BAGAS NURCAHYADI",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-08-14",
        "address": "Sempon RT1/RW2",
        "phone": "085159742095",
        "childOrder": "2",
        "fatherName": "Sugimin",
        "motherName": "Sulastri",
        "parentName": "Sugimin & Sulastri",
        "parentAddress": "Sempon RT1/RW2",
        "parentJob": "Petani",
        "parentPhone": "0812-2977-0540",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Motivasi tinggi untuk mengikuti tes rekrutmen kerja industri BKK."
    },
    {
        "no": 12,
        "nis": "9794",
        "name": "CHARYSMA DWI RETNONINGRUM",
        "gender": "P",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-03-21",
        "address": "Jatirejo rt 02/07 Ngadirojo Kidul,Ngadirojo,Wonogiri",
        "phone": "0882-1637-1705",
        "childOrder": "2",
        "fatherName": "Tino",
        "motherName": "Mulat Ningsih",
        "parentName": "Tino & Mulat Ningsih",
        "parentAddress": "Jatirejo rt 02/07 Ngadirojo Kidul, Ngadirojo,Wonogiri",
        "parentJob": "Petani,Art",
        "parentPhone": "0897-0233-043",
        "parentPhone2": "0895423299380",
        "transport": "Bus",
        "specialAttention": "Bendahara 1, disiplin pembukuan uang kas bulanan."
    },
    {
        "no": 13,
        "nis": "9795",
        "name": "EFFAN GALANG PRATAMA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-07-12",
        "address": "LALUNG PANTUK,NGADIROJO",
        "phone": "085702853786",
        "childOrder": "1",
        "fatherName": "Joko Warigono",
        "motherName": "Susianti",
        "parentName": "Joko Warigono & Susianti",
        "parentAddress": "LALUNG PANTUK,NGADIROJO",
        "parentJob": "Sopir,ibu rumah tangga",
        "parentPhone": "0858-7629-8940",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Seksi Kebersihan & K3, aktif merawat perlengkapan bengkel."
    },
    {
        "no": 14,
        "nis": "9796",
        "name": "EMILIO BAIL ABIDIN",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-03-03",
        "address": "Donoharjo RT 5 RW 2 wuryorejo wonogiri",
        "phone": "62 822-4120-1853",
        "childOrder": "1",
        "fatherName": "Adi Sabto Subyantoro",
        "motherName": "Susilowati",
        "parentName": "Adi Sabto Subyantoro & Susilowati",
        "parentAddress": "Donoharjo RT 5 RW 2 wuryorejo wonogiri",
        "parentJob": "guru",
        "parentPhone": "081380251639",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Catatan izin sakit flu/asma (September: 2 hari). Terjadwal bimbingan materi susulan & pemantauan stamina."
    },
    {
        "no": 15,
        "nis": "9797",
        "name": "ERLANGGA SATRIA WIBAWA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-07-17",
        "address": "Brajan 01/05, Kaliancar, Selogiri, Wonogiri",
        "phone": "08978670067",
        "childOrder": "1",
        "fatherName": "Juniari Karunia Setiyabudi",
        "motherName": "Sri Purwantiningsih",
        "parentName": "Juniari Karunia Setiyabudi & Sri Purwantiningsih",
        "parentAddress": "Brajan 01/05, Kaliancar, Selogiri, Wonogiri",
        "parentJob": "Karyawan Swasta, Ibu rumah tangga",
        "parentPhone": "081389018123,0821",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Terampil dalam pemeliharaan sistem transmisi dan diferensial."
    },
    {
        "no": 16,
        "nis": "9798",
        "name": "FAHDHIM ZIDAN FAUZI",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-11-13",
        "address": "sumbersari rt02 rw06",
        "phone": "083171044449",
        "childOrder": "1",
        "fatherName": "sukadi",
        "motherName": "fika",
        "parentName": "sukadi & fika",
        "parentAddress": "sumbersari rt02 rw06",
        "parentJob": "pengusaha bakso",
        "parentPhone": "0881011253356",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Penguasaan scanner injeksi EFI cepat dan akurat."
    },
    {
        "no": 17,
        "nis": "9799",
        "name": "FAJRI TIAN NUGROHO",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-08-25",
        "address": "Losari Rt 01 Rw 06 Jendi Girimarto",
        "phone": "081227205232",
        "childOrder": "1",
        "fatherName": "Suyanto",
        "motherName": "Sumiyati",
        "parentName": "Suyanto & Sumiyati",
        "parentAddress": "Losari Rt 01 Rw 06 Jendi Girimarto",
        "parentJob": "Wiraswasta, Ibu Rumah Tangga",
        "parentPhone": "082324229089",
        "parentPhone2": "",
        "transport": "Lain -lain",
        "specialAttention": "Karakter tenang, fokus tinggi saat tugas perakitan komponen."
    },
    {
        "no": 18,
        "nis": "9800",
        "name": "GUNAWAN",
        "gender": "L",
        "birthPlace": "wonogiri",
        "birthDate": "2007-11-24",
        "address": "NGOLEH, SIDOREJO, JATISRONO",
        "phone": "081226273907",
        "childOrder": "6",
        "fatherName": "sarijo",
        "motherName": "kinem",
        "parentName": "sarijo & kinem",
        "parentAddress": "NGOLEH, sidorejo, Jatisrono",
        "parentJob": "petani",
        "parentPhone": "0851-3454-7679",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Seksi Kebersihan, memastikan area kerja bengkel 5R tertata rapi."
    },
    {
        "no": 19,
        "nis": "9801",
        "name": "ILHAM RIZKI RAMADHAN",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-09-15",
        "address": "Cabakan Badran rt:03 rw:05 Bayakprodo Tirtomoyo Wonogiri",
        "phone": "85729153886",
        "childOrder": "1",
        "fatherName": "Wijiatmoko",
        "motherName": "Istikaroh",
        "parentName": "Wijiatmoko & Istikaroh",
        "parentAddress": "Badran banyakprodo",
        "parentJob": "ibu: penjual online",
        "parentPhone": "0857-2585-6382",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Minat kuat pada sistem rem hidrolik & ABS otomotif."
    },
    {
        "no": 20,
        "nis": "9802",
        "name": "LIAH ANINDITA",
        "gender": "P",
        "birthPlace": "Lampung Barat",
        "birthDate": "2009-08-27",
        "address": "Gayam pondok RT 04 RW 01 Ngadirojo, Wonogiri",
        "phone": "081910527591",
        "childOrder": "1",
        "fatherName": "Midi",
        "motherName": "Gresia Putri Harsanti",
        "parentName": "Midi & Gresia Putri Harsanti",
        "parentAddress": "Gayam pondok RT 04 RW 01, Ngadirojo Wonogiri",
        "parentJob": "Ibu rumah tangga",
        "parentPhone": "082245419302 ( ibu )",
        "parentPhone2": "",
        "transport": "Lain -lain",
        "specialAttention": "Tingkat kehadiran 100%, tugas LKPD dikerjakan tepat waktu."
    },
    {
        "no": 21,
        "nis": "9803",
        "name": "LUSIANA",
        "gender": "P",
        "birthPlace": "wonogiri",
        "birthDate": "2009-05-31",
        "address": "brono rt:01/rw:04,ngadirojo lor, ngadirojo wonogiri",
        "phone": "0857-0282-3374",
        "childOrder": "2",
        "fatherName": "sigit purnomo",
        "motherName": "ningsih",
        "parentName": "sigit purnomo & ningsih",
        "parentAddress": "brono rt:01/rw:04,ngadirojo lor, ngadirojo wonogiri",
        "parentJob": "swasta",
        "parentPhone": "085691142447",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Sikap tekun, aktif bertanya dalam diskusi materi kejuruan."
    },
    {
        "no": 22,
        "nis": "9804",
        "name": "MIFTAH FARID ALFARUQI",
        "gender": "L",
        "birthPlace": "Karanganyar",
        "birthDate": "24 Oktober 2008",
        "address": "Nglarangan Rt1/1, Jendi, Girimarto, Wonogiri",
        "phone": "085869774724",
        "childOrder": "1",
        "fatherName": "Sarno",
        "motherName": "Triwahyuni",
        "parentName": "Sarno & Triwahyuni",
        "parentAddress": "Nglarangan Rt1/1, Jendi, Girimarto, Wonogiri",
        "parentJob": "Sopir,ibu buruh pabrik",
        "parentPhone": "082225125600",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Seksi Kerohanian, teladan disiplin waktu dan adab siswa."
    },
    {
        "no": 23,
        "nis": "9805",
        "name": "MUHAMMAD AZIZ AL FATIH",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-04-09",
        "address": "Ngadirojo",
        "phone": "085292898946",
        "childOrder": "1",
        "fatherName": "supar",
        "motherName": "isna",
        "parentName": "supar & isna",
        "parentAddress": "Ngadirojo",
        "parentJob": "Guru",
        "parentPhone": "085293276215",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Seksi Kerohanian & Kedisiplinan, tanggap membantu teman."
    },
    {
        "no": 24,
        "nis": "9806",
        "name": "MUHAMMAD FATURRISAD",
        "gender": "L",
        "birthPlace": "karanganyar",
        "birthDate": "2008-10-31",
        "address": "pencil, jatikuwung, jatipuro",
        "phone": "085725957151",
        "childOrder": "3",
        "fatherName": "SUKIMAN",
        "motherName": "SRI MULYANI",
        "parentName": "SUKIMAN & SRI MULYANI",
        "parentAddress": "pencil, jatikuwung, jatipuro",
        "parentJob": "pedagang",
        "parentPhone": "085725957151",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Perlu bimbingan penguatan pembacaan osiloskop sensor CKP/CMP."
    },
    {
        "no": 25,
        "nis": "9807",
        "name": "MUHAMMAD ZAKY ALFAJAR",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-02-19",
        "address": "Jarum Sidoharjo Rt02/Rw01",
        "phone": "08988240855",
        "childOrder": "1",
        "fatherName": "Dede Rustandi",
        "motherName": "Winarti",
        "parentName": "Dede Rustandi & Winarti",
        "parentAddress": "Jarum Sidoharjo Rt02/Rw01",
        "parentJob": "Swasta",
        "parentPhone": "0857-4228-4320",
        "parentPhone2": "085727997250",
        "transport": "Sepeda motor",
        "specialAttention": "Konsultasi penempatan PKL industri resmi Nasmoco / Astra."
    },
    {
        "no": 26,
        "nis": "9808",
        "name": "NAZRIEL ILHAM SAPUTRA",
        "gender": "L",
        "birthPlace": "WONOGIRI",
        "birthDate": "2009-06-09",
        "address": "Tambakan RT1/RW4,Waleng,Girimarto,Wonogiri",
        "phone": "089505333547",
        "childOrder": "1",
        "fatherName": "SUGENG RIYANTO",
        "motherName": "ENDAH NUR AENI",
        "parentName": "SUGENG RIYANTO & ENDAH NUR AENI",
        "parentAddress": "Tambakan RT1/RW4,Waleng,Girimarto",
        "parentJob": "Wiraswasta",
        "parentPhone": "0896-5522-4036",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Diberi remedial modul sensor temperatur cairan pendingin (ECT)."
    },
    {
        "no": 27,
        "nis": "9809",
        "name": "RAKKA GILANG PRAKOSO",
        "gender": "L",
        "birthPlace": "Jakarta selatan",
        "birthDate": "2009-07-03",
        "address": "Jetis RT02/03 sendang ijo, Selogiri, wonogiri",
        "phone": "087765659423",
        "childOrder": "1",
        "fatherName": "Robiyanto",
        "motherName": "Sirwanti",
        "parentName": "Robiyanto & Sirwanti",
        "parentAddress": "Sendang ijo RT/W 02/03 Selogiri, wonogiri, Jawa Tengah",
        "parentJob": "Pegawai BUMN",
        "parentPhone": "087871273484",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Keahlian tune-up mesin injeksi dan uji gas buang memuaskan."
    },
    {
        "no": 28,
        "nis": "9810",
        "name": "REIHAN JALU PRAKOSO",
        "gender": "L",
        "birthPlace": "Klaten",
        "birthDate": "2009-07-13",
        "address": "Gembuk RT 02 RW 06, Sumberejo, batuwarno",
        "phone": "082138718276",
        "childOrder": "2",
        "fatherName": "Istiyanto",
        "motherName": "Suwanti",
        "parentName": "Istiyanto & Suwanti",
        "parentAddress": "Gembuk RT 02 RW 06, Sumberejo, batuwarno",
        "parentJob": "Ayah: buruh ibu:ibu rumah tangga",
        "parentPhone": "0821-3621-7321",
        "parentPhone2": "085227811141",
        "transport": "Lain -lain",
        "specialAttention": "Disiplin tinggi, selalu hadir sebelum bel masuk KBM berbunyi."
    },
    {
        "no": 29,
        "nis": "9811",
        "name": "REVANDRA CAHYA PRATAMA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-10-07",
        "address": "sobokerto rt 2 rw 6, giriwarno, girimarto, wonogiri",
        "phone": "081238302089",
        "childOrder": "1",
        "fatherName": "endra setiawan",
        "motherName": "nia listyaningsih",
        "parentName": "endra setiawan & nia listyaningsih",
        "parentAddress": "sobokerto rt 2 rw 6, giriwarno, girimarto, wonogiri",
        "parentJob": "wiraswasta",
        "parentPhone": "0812-2611-5600",
        "parentPhone2": "0852-9111-9773",
        "transport": "Sepeda motor",
        "specialAttention": "Kerja sama dalam kelompok TEFA Teaching Factory sangat solid."
    },
    {
        "no": 30,
        "nis": "9813",
        "name": "SEPTIANA SUKMA RAHMADANI",
        "gender": "P",
        "birthPlace": "WONOGIRI",
        "birthDate": "2008-09-10",
        "address": "GAYAM DOHO RT 02 RW 03, GIRIMARTO, WONOGIRI",
        "phone": "081380621175",
        "childOrder": "3",
        "fatherName": "SUKIMIN",
        "motherName": "MARMI",
        "parentName": "SUKIMIN & MARMI",
        "parentAddress": "GAYAM DOHO RT 02 RW 03, GIRIMARTO, WONOGIRI",
        "parentJob": "PETANI",
        "parentPhone": "08818775223",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Catatan izin keluarga 1 hari September (terkonfirmasi). Prestasi akademik unggul."
    },
    {
        "no": 31,
        "nis": "9814",
        "name": "SHELA AMELIA",
        "gender": "P",
        "birthPlace": "Boyolali",
        "birthDate": "2008-09-03",
        "address": "Karangjoho, nogosari,boyolali",
        "phone": "085712249033",
        "childOrder": "2",
        "fatherName": "Agus Sugiyanto",
        "motherName": "Alm.Tutik Widayati",
        "parentName": "Agus Sugiyanto & Alm.Tutik Widayati",
        "parentAddress": "Karangjoho, nogosari, boyolali",
        "parentJob": "Kuli bangunan",
        "parentPhone": "",
        "parentPhone2": "",
        "transport": "Lain -lain",
        "specialAttention": "Rapi dalam penulisan laporan praktikum dan modul kejuruan."
    },
    {
        "no": 32,
        "nis": "9815",
        "name": "SOERYA DHAYAJI",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2009-05-16",
        "address": "Sanggrahan, RT. 03/08 Ngadirojo Kidul, Ngadirojo.",
        "phone": "62 813-3623-2204",
        "childOrder": "1",
        "fatherName": "Lilik Darmadi",
        "motherName": "Nur Cahaya Handayani",
        "parentName": "Lilik Darmadi & Nur Cahaya Handayani",
        "parentAddress": "Sidokriyo, RT.01, Kerjo Lor.",
        "parentJob": "Wiraswasta",
        "parentPhone": "0823-2468-9599",
        "parentPhone2": "",
        "transport": "Bus",
        "specialAttention": "Peringkat teratas kompetensi tune-up & scanner engine otomotif."
    },
    {
        "no": 33,
        "nis": "9816",
        "name": "SURYA ERNANDA ABDHIGARA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-12-06",
        "address": "dusun mandan rt001/003 Desa Sumberejo jatisrono",
        "phone": "082322116705",
        "childOrder": "1",
        "fatherName": "Rudi Prasetyo",
        "motherName": "Ernawati",
        "parentName": "Rudi Prasetyo & Ernawati",
        "parentAddress": "Dusun mandan rt001/003 Desa Sumberejo jatisrono",
        "parentJob": "ibu rumah tangga",
        "parentPhone": "082136788703",
        "parentPhone2": "",
        "transport": "Lain -lain",
        "specialAttention": "Mahir dalam diagnosis DTC dan live data sensor oksigen O2."
    },
    {
        "no": 34,
        "nis": "9817",
        "name": "VICKY SATRYAMAS AJI WARDHANA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-10-30",
        "address": "Pojok, Ngadiroyo rt 01 rw 06 Nguntoronadi Wonogiri",
        "phone": "081353029561",
        "childOrder": "1",
        "fatherName": "Eko Wardoyo",
        "motherName": "Eny Wulandari",
        "parentName": "Eko Wardoyo & Eny Wulandari",
        "parentAddress": "Pojok, Ngadiroyo rt 01 rw 06 Nguntoronadi Wonogiri",
        "parentJob": "Ayah=Wiraswasta,ibu rumah tangga",
        "parentPhone": "082136695565",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Catatan izin sakit demam September (1 hari). Diberikan bimbingan mandiri dan job sheet susulan."
    },
    {
        "no": 35,
        "nis": "9818",
        "name": "VINO GHAIHSAN SURYA PRATAMA",
        "gender": "L",
        "birthPlace": "Wonogiri",
        "birthDate": "2008-12-29",
        "address": "Pagersari,Waleng,Girimarto,Wonogiri",
        "phone": "081233991227",
        "childOrder": "1",
        "fatherName": "Heru Siswanto",
        "motherName": "Heny Purwaningsih",
        "parentName": "Heru Siswanto & Heny Purwaningsih",
        "parentAddress": "Pagersari,Waleng,Girimarto,Wonogiri",
        "parentJob": "wiraswasta",
        "parentPhone": "wiraswasta",
        "parentPhone2": "",
        "transport": "Sepeda motor",
        "specialAttention": "Pencapaian kompetensi praktik sasis & pemindah tenaga tuntas."
    }
],
    piket: {
      Senin: ["Abi Prapma Robika", "Adistyan Tris Junianto", "Aditya Dafa", "Affan Maulana", "Ahlul Yua Mafasa", "Alvaro Chiko", "Anastasya Dewi"],
      Selasa: ["Angga Widyo", "Arumi Virginia", "Aulia Putri", "Bagas Nurcahyadi", "Charysma Dwi", "Effan Galang", "Emilio Bail Abidin"],
      Rabu: ["Erlangga Satria", "Fahdhim Zidan", "Fajri Tian", "Gunawan", "Ilham Rizki", "Liah Anindita", "Lusiana"],
      Kamis: ["Miftah Farid", "Muhammad Aziz", "Muhammad Faturrisad", "Muhammad Zaky", "Nazriel Ilham", "Rakka Gilang", "Reihan Jalu"],
      Jumat: ["Revandra Cahya", "Septiana Sukma", "Shela Amelia", "Soerya Dhayaji", "Surya Ernanda", "Vicky Satryamas", "Vino Ghaihsan"]
    },
    inventaris: [
      { no: 1, name: "Meja & Kursi Peserta Didik", qty: "35 Set", condition: "Baik (Lengkap)", notes: "Digunakan aktif di ruang teori & penunjang bengkel XII TKRB." },
      { no: 2, name: "Meja & Kursi Guru Utama", qty: "1 Set", condition: "Baik", notes: "Lengkap dengan taplak meja dan kotak spidol whiteboard." },
      { no: 3, name: "Papan Tulis Whiteboard & Spidol", qty: "1 Set", condition: "Baik", notes: "Kondisi prima untuk pemaparan diagram kelistrikan dan wiring." },
      { no: 4, name: "Gambar Presiden, Wapres, & Garuda", qty: "1 Set", condition: "Baik", notes: "Terpasang rapi, presisi, dan sesuai standar kenegaraan." },
      { no: 5, name: "Perangkat Kebersihan (Sapu, Tempat Sampah, Kemoceng)", qty: "1 Set", condition: "Baik", notes: "Lengkap & bersih untuk pelaksanaan piket kebersihan harian." },
      { no: 6, name: "Papan Mading, Struktur Organisasi, & Denah Duduk", qty: "1 Set", condition: "Baik", notes: "Terpajang lengkap di dinding ruang kelas XII TKRB." }
    ],
    catatanKasus: [
      {
        id: "kasus-1",
        studentName: "Emilio Bail Abidin",
        nis: "9796",
        date: "2026-09-18",
        caseTitle: "Sakit 2 Hari Berturut-turut pada Jam Praktikum Kelistrikan",
        actionPlan: "Komunikasi intensif via WhatsApp dengan wali murid (Bapak Sugiyanto), surat dokter terlampir. Diberikan bimbingan materi susulan di bengkel.",
        status: "Selesai"
      },
      {
        id: "kasus-2",
        studentName: "Vicky Satryamas Aji Wardhana",
        nis: "9817",
        date: "2026-09-25",
        caseTitle: "Izin Sakit Demam dan Terlambat Mengumpulkan Job Sheet",
        actionPlan: "Pemberian dispensasi waktu penyelesaian tugas resume SOP sistem pengisian dan bimbingan praktik mandiri.",
        status: "Selesai"
      },
      {
        id: "kasus-3",
        studentName: "Muhammad Zaky Alfajar",
        nis: "9807",
        date: "2026-10-05",
        caseTitle: "Konsultasi Persiapan Seleksi Magang Industri Otomotif Nasmoco",
        actionPlan: "Bimbingan karir mandiri, pemetaan keahlian servis berkala, dan persiapan berkas portofolio kejuruan.",
        status: "Selesai"
      }
    ],
    rapatOrtu: [
      {
        id: "rapat-1",
        title: "Rapat Pleno Paguyuban Orang Tua/Wali Murid XII TKRB",
        date: "2026-07-25",
        time: "09.00 - 11.30 WIB",
        topic: "Sosialisasi Program Pembelajaran TEFA, Tata Tertib Sekolah, & Pembentukan Pengurus Paguyuban",
        attendance: "34 / 35 Orang Tua Hadir (97.1%)",
        notes: "Orang tua mendukung penuh program bimbingan karakter dan kedisiplinan jam kerja bengkel."
      },
      {
        id: "rapat-2",
        title: "Pertemuan Evaluasi Tengah Semester & Persiapan UKK / BKK",
        date: "2026-10-10",
        time: "08.30 - 11.00 WIB",
        topic: "Evaluasi Hasil STS, Bimbingan Karakter Siswa, dan Kesiapan Sertifikasi Kompetensi BNSP",
        attendance: "33 / 35 Orang Tua Hadir (94.3%)",
        notes: "Orang tua bersepakat mengawal jam belajar malam di rumah dan mendampingi kesehatan siswa."
      }
    ]
  },

  // ========================================================
  // TUGAS GURU WALI (MENTORING KARAKTER & AKADEMIK SISWA)
  // ========================================================
  guruWali: {
    academicYear: "2026/2027",
    semester: "Gasal",
    mentees: [
      { nis: "9783", name: "ABI PRAPMA ROBIKA", class: "XII TKR B", focus: "Kepemimpinan & Kesiapan Uji Sertifikasi", lastSession: "12/09/2026", progress: "Sangat Baik" },
      { nis: "9796", name: "EMILIO BAIL ABIDIN", class: "XII TKR B", focus: "Ketahanan Fisik & Kepatuhan Presensi", lastSession: "04/09/2026", progress: "Meningkat" },
      { nis: "9817", name: "VICKY SATRYAMAS AJI WARDHANA", class: "XII TKR B", focus: "Ketuntasan Praktikum Mesin EFI", lastSession: "15/10/2026", progress: "Cukup Baik" },
      { nis: "9813", name: "SEPTIANA SUKMA RAHMADANI", class: "XII TKR B", focus: "Pengayaan Scan Tools & Wiring Diagram", lastSession: "22/09/2026", progress: "Sangat Baik" },
      { nis: "9793", name: "BAGAS NURCAHYADI", class: "XII TKR B", focus: "Persiapan Rekrutmen BKK Magang Industri", lastSession: "02/10/2026", progress: "Baik" },
      { nis: "9789", name: "ANASTASYA DEWI", class: "XII TKR B", focus: "Manajemen Administrasi & Portofolio TEFA", lastSession: "18/09/2026", progress: "Sangat Baik" },
      { nis: "9800", name: "GUNAWAN", class: "XII TKR B", focus: "Penerapan Budaya 5R & K3 Bengkel", lastSession: "25/09/2026", progress: "Baik" },
      { nis: "9804", name: "MIFTAH FARID ALFARUQI", class: "XII TKR B", focus: "Kedisiplinan & Bimbingan Ibadah Siswa", lastSession: "08/10/2026", progress: "Sangat Baik" },
      { nis: "9805", name: "MUHAMMAD AZIZ AL FATIH", class: "XII TKR B", focus: "Etika Komunikasi & Teamwork Bengkel", lastSession: "08/10/2026", progress: "Baik" },
      { nis: "9809", name: "RAKKA GILANG PRAKOSO", class: "XII TKR B", focus: "Penguasaan Alat Ukur Mikrometer & Dial Gauge", lastSession: "19/10/2026", progress: "Baik" },
      { nis: "9811", name: "REVANDRA CAHYA PRATAMA", class: "XII TKR B", focus: "Penyusunan Laporan Proyek TEFA", lastSession: "23/10/2026", progress: "Baik" },
      { nis: "9818", name: "VINO GHAIHSAN SURYA PRATAMA", class: "XII TKR B", focus: "Motivasi Belajar & Persiapan Karir Otomotif", lastSession: "28/10/2026", progress: "Baik" }
    ],
    sesiBimbingan: [
      {
        id: "gw-1",
        studentName: "Emilio Bail Abidin",
        nis: "9796",
        date: "2026-09-04",
        category: "Karakter & Kedisiplinan",
        topic: "Peningkatan motivasi belajar & manajemen stamina saat praktikum bengkel",
        notes: "Siswa menunjukkan komitmen menjaga kesehatan dan aktif mencatat prosedur K3.",
        followUp: "Pemantauan rutin mingguan bersama wali kelas.",
        status: "Selesai"
      },
      {
        id: "gw-2",
        studentName: "Abi Prapma Robika",
        nis: "9783",
        date: "2026-09-12",
        category: "Kepemimpinan & Organisasi",
        topic: "Koordinasi kepengurusan kelas dan pengawalan kedisiplinan piket",
        notes: "Ketua kelas mampu membagi tugas dengan adil dan disegani teman-temannya.",
        followUp: "Diberi arahan untuk terus memotivasi anggota piket Jumat.",
        status: "Selesai"
      },
      {
        id: "gw-3",
        studentName: "Septiana Sukma Rahmadani",
        nis: "9813",
        date: "2026-09-22",
        category: "Akademik & Minat Kejuruan",
        topic: "Kesiapan menghadapi uji kompetensi Engine Management System",
        notes: "Sangat tekun dalam pembacaan wiring diagram kelistrikan otomotif.",
        followUp: "Diberikan modul pengayaan simulasi scanner injeksi.",
        status: "Selesai"
      },
      {
        id: "gw-4",
        studentName: "Bagas Nurcahyadi",
        nis: "9793",
        date: "2026-10-02",
        category: "Persiapan Karir & PKL",
        topic: "Rencana seleksi magang industri otomotif di Astra Honda / Daihatsu",
        notes: "Menanyakan persyaratan fisik dan kelengkapan portofolio kejuruan.",
        followUp: "Diarahkan ke BKK sekolah untuk cek jadwal rekrutmen.",
        status: "Dalam Proses"
      },
      {
        id: "gw-5",
        studentName: "Vicky Satryamas Aji Wardhana",
        nis: "9817",
        date: "2026-10-15",
        category: "Akademik & Sikap Kerja",
        topic: "Pemantauan ketuntasan tugas praktikum sistem starter & pengisian",
        notes: "Tugas teori sudah lengkap, tinggal job sheet praktikum bengkel.",
        followUp: "Jadwalkan uji ulang kompetensi di ruang praktik kelistrikan.",
        status: "Dalam Proses"
      }
    ]
  },

  // ========================================================
  // CHECKLIST TO-DO & TUGAS HARIAN GURU
  // ========================================================
  todos: [
    { id: "td-1", title: "Rekapitulasi Presensi Kehadiran Siswa Bulan Oktober", category: "Wali Kelas", priority: "Tinggi", completed: true, dueDate: "2026-10-31" },
    { id: "td-2", title: "Input Nilai Asesmen Sumatif P4 XII TKR A (Sasis)", category: "Mengajar", priority: "Tinggi", completed: false, dueDate: "2026-11-06" },
    { id: "td-3", title: "Home Visit & Konsultasi Ortu Siswa", category: "Wali Kelas", priority: "Sedang", completed: true, dueDate: "2026-10-20" },
    { id: "td-4", title: "Pendampingan Karakter Mentee Guru Wali", category: "Guru Wali", priority: "Sedang", completed: false, dueDate: "2026-11-08" },
    { id: "td-5", title: "Penyusunan Modul Ajar TEFA Pemeliharaan Sasis Otomotif", category: "Administrasi", priority: "Sedang", completed: false, dueDate: "2026-11-10" },
    { id: "td-6", title: "Koordinasi Pembagian Tugas Piket K3 Bengkel XII TKRB", category: "Wali Kelas", priority: "Rendah", completed: true, dueDate: "2026-10-15" }
  ],

  // 1. Data Murid XII TKR A (36 Siswa)
  students_XIITKRA: [
    { no: 1, nis: "9747", name: "AHMAD CHAIRU FARDHANA", gender: "L" },
    { no: 2, nis: "9748", name: "ALFREDA TEVANO HARYANTO", gender: "L" },
    { no: 3, nis: "9749", name: "ALVINO CHOIRUL UMAM", gender: "L" },
    { no: 4, nis: "9750", name: "ANNISA DWI WULANDARI", gender: "P" },
    { no: 5, nis: "9751", name: "AZJELIA NURVIANA KHASNAH", gender: "P" },
    { no: 6, nis: "9752", name: "AZKA NURRIFAI", gender: "L" },
    { no: 7, nis: "9753", name: "DANANG WIBOWO", gender: "L" },
    { no: 8, nis: "9754", name: "DELLA AMANDA ESTERINA", gender: "P" },
    { no: 9, nis: "9755", name: "DIMAS SURYA PRASETYA", gender: "L" },
    { no: 10, nis: "9756", name: "ERIC FAISOL", gender: "L" },
    { no: 11, nis: "9757", name: "ERIKO MUHAMAD IQBAL", gender: "L" },
    { no: 12, nis: "9758", name: "FAHRI SHELA PRATAMA", gender: "L" },
    { no: 13, nis: "9759", name: "FAIZAL VIKY RAMADANI", gender: "L" },
    { no: 14, nis: "9760", name: "FIO PUTRA FAREL VALENTINO", gender: "L" },
    { no: 15, nis: "9761", name: "FIRSYA KURNIA SARI", gender: "P" },
    { no: 16, nis: "9762", name: "GHANI RADITYA", gender: "L" },
    { no: 17, nis: "9763", name: "MAYSALVA EGA ARSTELLA", gender: "P" },
    { no: 18, nis: "9764", name: "MOCHAMMAD WAHYU NUR AZIIZ", gender: "L" },
    { no: 19, nis: "9765", name: "MUHAMMAD NIZAR FAZARI", gender: "L" },
    { no: 20, nis: "9766", name: "MUHAMMAD RAMADAN", gender: "L" },
    { no: 21, nis: "9767", name: "MUHAMMAD YASIN ADLAN", gender: "L" },
    { no: 22, nis: "9768", name: "NATASYA NUR ALIFAH", gender: "P" },
    { no: 23, nis: "9769", name: "NAZ'RIEL PUTRA PRASTYA", gender: "L" },
    { no: 24, nis: "9770", name: "NICOLA EZA WIJAYA", gender: "L" },
    { no: 25, nis: "9771", name: "PASHA ARFIANTO KUNCORO", gender: "L" },
    { no: 26, nis: "9772", name: "RANDI WIJAYA", gender: "L" },
    { no: 27, nis: "9773", name: "RIZKI RAMADHAN", gender: "L" },
    { no: 28, nis: "9774", name: "RIZKY YULI YANTI", gender: "P" },
    { no: 29, nis: "9775", name: "ROSSY SURYA LAKSANA", gender: "L" },
    { no: 30, nis: "9776", name: "SATRIA HELMI MANDALA", gender: "L" },
    { no: 31, nis: "9777", name: "SEBASTIAN BASKARA ARDI", gender: "L" },
    { no: 32, nis: "9778", name: "SHARIF HIDAYATULLAH", gender: "L" },
    { no: 33, nis: "9779", name: "SINGGALANG KANGSAE", gender: "L" },
    { no: 34, nis: "9780", name: "VALIAN NOVAL SAPUTRA", gender: "L" },
    { no: 35, nis: "9781", name: "WOGIR SENO ABDUL GHANI", gender: "L" },
    { no: 36, nis: "9782", name: "ZIVANNA OCTHAVYA PUTRI PAMUNGKAS", gender: "P" }
  ],

  // 2. Data Murid XI TKR B (35 Siswa)
  students_XITKRB: [
    { no: 1, nis: "10121", name: "ADITYA BAGUS PANGESTU", gender: "L" },
    { no: 2, nis: "10122", name: "AFRIZAL NUR PRATAMA", gender: "L" },
    { no: 3, nis: "10123", name: "AHMAD DHANI SAPUTRA", gender: "L" },
    { no: 4, nis: "10124", name: "ALFINO RIZKY HIDAYAT", gender: "L" },
    { no: 5, nis: "10125", name: "ANANDA PUTRI LESTARI", gender: "P" },
    { no: 6, nis: "10126", name: "ANDIKA PRATAMA", gender: "L" },
    { no: 7, nis: "10127", name: "ARDHIKA BAYU AJI", gender: "L" },
    { no: 8, nis: "10128", name: "BAGAS WICAKSONO", gender: "L" },
    { no: 9, nis: "10129", name: "BINTANG RAMADHAN", gender: "L" },
    { no: 10, nis: "10130", name: "CANDRA KURNIAWAN", gender: "L" },
    { no: 11, nis: "10131", name: "DAVA ARYA MAULANA", gender: "L" },
    { no: 12, nis: "10132", name: "DESTA FAJAR SAPUTRO", gender: "L" },
    { no: 13, nis: "10133", name: "DIMAS SATRIA PAMUNGKAS", gender: "L" },
    { no: 14, nis: "10134", name: "DONI SETIAWAN", gender: "L" },
    { no: 15, nis: "10135", name: "ERLANGGA DWI SAPUTRA", gender: "L" },
    { no: 16, nis: "10136", name: "FADIL AHMAD FAUZI", gender: "L" },
    { no: 17, nis: "10137", name: "GALANG GILANG RAMADHAN", gender: "L" },
    { no: 18, nis: "10138", name: "HAFIDZ NUR ROHMAN", gender: "L" },
    { no: 19, nis: "10139", name: "ILHAM TEGAR PRATAMA", gender: "L" },
    { no: 20, nis: "10140", name: "IRFAN MAULANA", gender: "L" },
    { no: 21, nis: "10141", name: "MAHENDRA YUDA PRATAMA", gender: "L" },
    { no: 22, nis: "10142", name: "MUHAMMAD ALIF NUGROHO", gender: "L" },
    { no: 23, nis: "10143", name: "MUHAMMAD DAFFA RAMADHAN", gender: "L" },
    { no: 24, nis: "10144", name: "MUHAMMAD FARHAN SAPUTRA", gender: "L" },
    { no: 25, nis: "10145", name: "MUHAMMAD RIZKY FIRMANSYAH", gender: "L" },
    { no: 26, nis: "10146", name: "NOVAN ARDIANSYAH", gender: "L" },
    { no: 27, nis: "10147", name: "OKKY CANDRA WIJAYA", gender: "L" },
    { no: 28, nis: "10148", name: "RAFI AHMAD FAUZAN", gender: "L" },
    { no: 29, nis: "10149", name: "RENDI DWI KURNIAWAN", gender: "L" },
    { no: 30, nis: "10150", name: "RIZAL ADI SAPUTRA", gender: "L" },
    { no: 31, nis: "10151", name: "SATRIA BAGUS PAMUNGKAS", gender: "L" },
    { no: 32, nis: "10152", name: "TEGAR WAHYU SETIAWAN", gender: "L" },
    { no: 33, nis: "10153", name: "TIARA NUR ANGGRAENI", gender: "P" },
    { no: 34, nis: "10154", name: "YOGA PRATAMA PUTRA", gender: "L" },
    { no: 35, nis: "10155", name: "ZULFIKAR ARYA PRATAMA", gender: "L" }
  ],

  // 3. Data Murid XII TKR B - KIK (35 Siswa)
  students_XIITKRB_KIK: [
    {
        "no": 1,
        "nis": "9783",
        "name": "ABI PRAPMA ROBIKA",
        "gender": "L"
    },
    {
        "no": 2,
        "nis": "9784",
        "name": "ADISTYAN TRIS JUNIANTO",
        "gender": "L"
    },
    {
        "no": 3,
        "nis": "9785",
        "name": "ADITYA DAFA KHOLIS NURDIN",
        "gender": "L"
    },
    {
        "no": 4,
        "nis": "9786",
        "name": "AFFAN MAULANA WABARIK",
        "gender": "L"
    },
    {
        "no": 5,
        "nis": "9787",
        "name": "AHLUL YUA MAFASA",
        "gender": "L"
    },
    {
        "no": 6,
        "nis": "9788",
        "name": "ALVARO CHIKO ARDIAN",
        "gender": "L"
    },
    {
        "no": 7,
        "nis": "9789",
        "name": "ANASTASYA DEWI",
        "gender": "P"
    },
    {
        "no": 8,
        "nis": "9790",
        "name": "ANGGA WIDYO SAPUTRO",
        "gender": "L"
    },
    {
        "no": 9,
        "nis": "9791",
        "name": "ARUMI VIRGINIA LISTYANI",
        "gender": "P"
    },
    {
        "no": 10,
        "nis": "9792",
        "name": "AULIA PUTRI",
        "gender": "P"
    },
    {
        "no": 11,
        "nis": "9793",
        "name": "BAGAS NURCAHYADI",
        "gender": "L"
    },
    {
        "no": 12,
        "nis": "9794",
        "name": "CHARYSMA DWI RETNONINGRUM",
        "gender": "P"
    },
    {
        "no": 13,
        "nis": "9795",
        "name": "EFFAN GALANG PRATAMA",
        "gender": "L"
    },
    {
        "no": 14,
        "nis": "9796",
        "name": "EMILIO BAIL ABIDIN",
        "gender": "L"
    },
    {
        "no": 15,
        "nis": "9797",
        "name": "ERLANGGA SATRIA WIBAWA",
        "gender": "L"
    },
    {
        "no": 16,
        "nis": "9798",
        "name": "FAHDHIM ZIDAN FAUZI",
        "gender": "L"
    },
    {
        "no": 17,
        "nis": "9799",
        "name": "FAJRI TIAN NUGROHO",
        "gender": "L"
    },
    {
        "no": 18,
        "nis": "9800",
        "name": "GUNAWAN",
        "gender": "L"
    },
    {
        "no": 19,
        "nis": "9801",
        "name": "ILHAM RIZKI RAMADHAN",
        "gender": "L"
    },
    {
        "no": 20,
        "nis": "9802",
        "name": "LIAH ANINDITA",
        "gender": "P"
    },
    {
        "no": 21,
        "nis": "9803",
        "name": "LUSIANA",
        "gender": "P"
    },
    {
        "no": 22,
        "nis": "9804",
        "name": "MIFTAH FARID ALFARUQI",
        "gender": "L"
    },
    {
        "no": 23,
        "nis": "9805",
        "name": "MUHAMMAD AZIZ AL FATIH",
        "gender": "L"
    },
    {
        "no": 24,
        "nis": "9806",
        "name": "MUHAMMAD FATURRISAD",
        "gender": "L"
    },
    {
        "no": 25,
        "nis": "9807",
        "name": "MUHAMMAD ZAKY ALFAJAR",
        "gender": "L"
    },
    {
        "no": 26,
        "nis": "9808",
        "name": "NAZRIEL ILHAM SAPUTRA",
        "gender": "L"
    },
    {
        "no": 27,
        "nis": "9809",
        "name": "RAKKA GILANG PRAKOSO",
        "gender": "L"
    },
    {
        "no": 28,
        "nis": "9810",
        "name": "REIHAN JALU PRAKOSO",
        "gender": "L"
    },
    {
        "no": 29,
        "nis": "9811",
        "name": "REVANDRA CAHYA PRATAMA",
        "gender": "L"
    },
    {
        "no": 30,
        "nis": "9813",
        "name": "SEPTIANA SUKMA RAHMADANI",
        "gender": "P"
    },
    {
        "no": 31,
        "nis": "9814",
        "name": "SHELA AMELIA",
        "gender": "P"
    },
    {
        "no": 32,
        "nis": "9815",
        "name": "SOERYA DHAYAJI",
        "gender": "L"
    },
    {
        "no": 33,
        "nis": "9816",
        "name": "SURYA ERNANDA ABDHIGARA",
        "gender": "L"
    },
    {
        "no": 34,
        "nis": "9817",
        "name": "VICKY SATRYAMAS AJI WARDHANA",
        "gender": "L"
    },
    {
        "no": 35,
        "nis": "9818",
        "name": "VINO GHAIHSAN SURYA PRATAMA",
        "gender": "L"
    }
],

  // 4. Data Murid XII TKR B - Engine (36 Siswa)
  students_XIITKRB_ENG: [
    {
        "no": 1,
        "nis": "9783",
        "name": "ABI PRAPMA ROBIKA",
        "gender": "L"
    },
    {
        "no": 2,
        "nis": "9784",
        "name": "ADISTYAN TRIS JUNIANTO",
        "gender": "L"
    },
    {
        "no": 3,
        "nis": "9785",
        "name": "ADITYA DAFA KHOLIS NURDIN",
        "gender": "L"
    },
    {
        "no": 4,
        "nis": "9786",
        "name": "AFFAN MAULANA WABARIK",
        "gender": "L"
    },
    {
        "no": 5,
        "nis": "9787",
        "name": "AHLUL YUA MAFASA",
        "gender": "L"
    },
    {
        "no": 6,
        "nis": "9788",
        "name": "ALVARO CHIKO ARDIAN",
        "gender": "L"
    },
    {
        "no": 7,
        "nis": "9789",
        "name": "ANASTASYA DEWI",
        "gender": "P"
    },
    {
        "no": 8,
        "nis": "9790",
        "name": "ANGGA WIDYO SAPUTRO",
        "gender": "L"
    },
    {
        "no": 9,
        "nis": "9791",
        "name": "ARUMI VIRGINIA LISTYANI",
        "gender": "P"
    },
    {
        "no": 10,
        "nis": "9792",
        "name": "AULIA PUTRI",
        "gender": "P"
    },
    {
        "no": 11,
        "nis": "9793",
        "name": "BAGAS NURCAHYADI",
        "gender": "L"
    },
    {
        "no": 12,
        "nis": "9794",
        "name": "CHARYSMA DWI RETNONINGRUM",
        "gender": "P"
    },
    {
        "no": 13,
        "nis": "9795",
        "name": "EFFAN GALANG PRATAMA",
        "gender": "L"
    },
    {
        "no": 14,
        "nis": "9796",
        "name": "EMILIO BAIL ABIDIN",
        "gender": "L"
    },
    {
        "no": 15,
        "nis": "9797",
        "name": "ERLANGGA SATRIA WIBAWA",
        "gender": "L"
    },
    {
        "no": 16,
        "nis": "9798",
        "name": "FAHDHIM ZIDAN FAUZI",
        "gender": "L"
    },
    {
        "no": 17,
        "nis": "9799",
        "name": "FAJRI TIAN NUGROHO",
        "gender": "L"
    },
    {
        "no": 18,
        "nis": "9800",
        "name": "GUNAWAN",
        "gender": "L"
    },
    {
        "no": 19,
        "nis": "9801",
        "name": "ILHAM RIZKI RAMADHAN",
        "gender": "L"
    },
    {
        "no": 20,
        "nis": "9802",
        "name": "LIAH ANINDITA",
        "gender": "P"
    },
    {
        "no": 21,
        "nis": "9803",
        "name": "LUSIANA",
        "gender": "P"
    },
    {
        "no": 22,
        "nis": "9804",
        "name": "MIFTAH FARID ALFARUQI",
        "gender": "L"
    },
    {
        "no": 23,
        "nis": "9805",
        "name": "MUHAMMAD AZIZ AL FATIH",
        "gender": "L"
    },
    {
        "no": 24,
        "nis": "9806",
        "name": "MUHAMMAD FATURRISAD",
        "gender": "L"
    },
    {
        "no": 25,
        "nis": "9807",
        "name": "MUHAMMAD ZAKY ALFAJAR",
        "gender": "L"
    },
    {
        "no": 26,
        "nis": "9808",
        "name": "NAZRIEL ILHAM SAPUTRA",
        "gender": "L"
    },
    {
        "no": 27,
        "nis": "9809",
        "name": "RAKKA GILANG PRAKOSO",
        "gender": "L"
    },
    {
        "no": 28,
        "nis": "9810",
        "name": "REIHAN JALU PRAKOSO",
        "gender": "L"
    },
    {
        "no": 29,
        "nis": "9811",
        "name": "REVANDRA CAHYA PRATAMA",
        "gender": "L"
    },
    {
        "no": 30,
        "nis": "9813",
        "name": "SEPTIANA SUKMA RAHMADANI",
        "gender": "P"
    },
    {
        "no": 31,
        "nis": "9814",
        "name": "SHELA AMELIA",
        "gender": "P"
    },
    {
        "no": 32,
        "nis": "9815",
        "name": "SOERYA DHAYAJI",
        "gender": "L"
    },
    {
        "no": 33,
        "nis": "9816",
        "name": "SURYA ERNANDA ABDHIGARA",
        "gender": "L"
    },
    {
        "no": 34,
        "nis": "9817",
        "name": "VICKY SATRYAMAS AJI WARDHANA",
        "gender": "L"
    },
    {
        "no": 35,
        "nis": "9818",
        "name": "VINO GHAIHSAN SURYA PRATAMA",
        "gender": "L"
    }
],

  // Presensi Kehadiran
  attendance: {
    XIITKRA: {
      dates: ["2026-09-01", "2026-09-08", "2026-09-15", "2026-09-22", "2026-09-29", "2026-10-06", "2026-10-13", "2026-10-20"],
      records: {}
    },
    XITKRB: {
      dates: ["2026-09-01", "2026-09-08", "2026-09-15", "2026-09-22", "2026-09-29", "2026-10-06", "2026-10-13", "2026-10-20"],
      records: {}
    },
    XIITKRB_KIK: {
      dates: ["2026-09-02", "2026-09-09", "2026-09-16", "2026-09-23", "2026-09-30", "2026-10-07", "2026-10-14", "2026-10-21"],
      records: {
        "9796": ["H", "H", "S", "H", "H", "H", "H", "H"],
        "9814": ["H", "H", "H", "H", "S", "H", "H", "H"],
        "9817": ["H", "S", "H", "H", "H", "H", "H", "H"]
      }
    },
    XIITKRB_ENG: {
      dates: ["2026-09-03", "2026-09-10", "2026-09-17", "2026-09-24", "2026-10-01", "2026-10-08", "2026-10-15", "2026-10-22"],
      records: {
        "9802": ["S", "H", "H", "H", "S", "H", "H", "H"],
        "9817": ["H", "S", "H", "H", "H", "H", "H", "H"]
      }
    }
  },

  // Modul Daftar Nilai (Spreadsheet) Lengkap
  grades: {
    XIITKRA: {
      columns: [
        { key: "t1_eps", name: "Formatif 1 (EPS)", category: "Formatif", type: "tugas", weight: 1 },
        { key: "t2_abs", name: "Formatif 2 (ABS)", category: "Formatif", type: "tugas", weight: 1 },
        { key: "uh1_sasis", name: "Sumatif 1 (Sasis Rem)", category: "Sumatif", type: "uh", weight: 1 },
        { key: "uh2_to", name: "Sumatif 2 (Tune Up TO)", category: "Sumatif", type: "uh", weight: 1 },
        { key: "pts", name: "STS Ganjil", category: "STS", type: "pts", weight: 1 },
        { key: "pas", name: "SAS Ganjil", category: "SAS", type: "pas", weight: 1 }
      ],
      records: {
        "9747": { t1_eps: 82, t2_abs: 80, uh1_sasis: 82, uh2_to: 84, pts: 80, pas: 84 },
        "9748": { t1_eps: 78, t2_abs: 76, uh1_sasis: 78, uh2_to: 80, pts: 78, pas: 80 },
        "9749": { t1_eps: 80, t2_abs: 78, uh1_sasis: 80, uh2_to: 82, pts: 82, pas: 82 },
        "9750": { t1_eps: 84, t2_abs: 82, uh1_sasis: 85, uh2_to: 86, pts: 85, pas: 88 },
        "9751": { t1_eps: 85, t2_abs: 84, uh1_sasis: 86, uh2_to: 88, pts: 86, pas: 88 },
        "9754": { t1_eps: 82, t2_abs: 80, uh1_sasis: 82, uh2_to: 84, pts: 84, pas: 86 },
        "9755": { t1_eps: 82, t2_abs: 80, uh1_sasis: 82, uh2_to: 84, pts: 82, pas: 85 },
        "9758": { t1_eps: 80, t2_abs: 80, uh1_sasis: 82, uh2_to: 82, pts: 80, pas: 83 },
        "9759": { t1_eps: 80, t2_abs: 80, uh1_sasis: 82, uh2_to: 84, pts: 82, pas: 84 },
        "9761": { t1_eps: 80, t2_abs: 82, uh1_sasis: 84, uh2_to: 86, pts: 85, pas: 88 },
        "9769": { t1_eps: 82, t2_abs: 80, uh1_sasis: 82, uh2_to: 84, pts: 82, pas: 84 },
        "9770": { t1_eps: 80, t2_abs: 80, uh1_sasis: 82, uh2_to: 84, pts: 82, pas: 84 },
        "9776": { t1_eps: 82, t2_abs: 80, uh1_sasis: 80, uh2_to: 82, pts: 82, pas: 84 },
        "9779": { t1_eps: 82, t2_abs: 80, uh1_sasis: 80, uh2_to: 82, pts: 82, pas: 84 }
      }
    },

    XITKRB: {
      columns: [
        { key: "t1_listrik", name: "Formatif 1 (Wiring)", category: "Formatif", type: "tugas", weight: 1 },
        { key: "t2_komponen", name: "Formatif 2 (Komponen)", category: "Formatif", type: "tugas", weight: 1 },
        { key: "uh1_dasar", name: "Sumatif 1 (Sistem Starter)", category: "Sumatif", type: "uh", weight: 1 },
        { key: "uh2_sensor", name: "Sumatif 2 (Pengisian)", category: "Sumatif", type: "uh", weight: 1 },
        { key: "pts", name: "STS Ganjil", category: "STS", type: "pts", weight: 1 },
        { key: "pas", name: "SAS Ganjil", category: "SAS", type: "pas", weight: 1 }
      ],
      records: {}
    },

    XIITKRB_KIK: {
      columns: [
        { key: "t1_lkpd", name: "LKPD", category: "Formatif", type: "tugas", weight: 1 },
        { key: "uh1_kik", name: "K.I.K Paket 2", category: "Sumatif", type: "uh", weight: 1 },
        { key: "uh2_tka", name: "Lat TKA 15", category: "Sumatif", type: "uh", weight: 1 },
        { key: "pts", name: "STS Ganjil", category: "STS", type: "pts", weight: 1 },
        { key: "pas", name: "SAS Ganjil", category: "SAS", type: "pas", weight: 1 }
      ],
      records: {
        "9783": { t1_lkpd: 85, uh1_kik: 80, uh2_tka: 80, pts: 82, pas: 84 },
        "9784": { t1_lkpd: 85, uh1_kik: 90, uh2_tka: 80, pts: 85, pas: 88 },
        "9785": { t1_lkpd: 95, uh1_kik: 100, uh2_tka: 100, pts: 92, pas: 95 },
        "9786": { t1_lkpd: 95, uh1_kik: 100, uh2_tka: 100, pts: 94, pas: 96 },
        "9787": { t1_lkpd: "", uh1_kik: "", uh2_tka: 67, pts: 72, pas: 74 },
        "9788": { t1_lkpd: 85, uh1_kik: 100, uh2_tka: 80, pts: 86, pas: 88 },
        "9789": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 93, pts: 92, pas: 94 },
        "9790": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 93, pts: 90, pas: 92 },
        "9791": { t1_lkpd: 85, uh1_kik: 90, uh2_tka: 87, pts: 88, pas: 89 },
        "9792": { t1_lkpd: 85, uh1_kik: 90, uh2_tka: 73, pts: 80, pas: 82 },
        "9793": { t1_lkpd: 80, uh1_kik: 70, uh2_tka: 73, pts: 76, pas: 78 },
        "9794": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 87, pts: 90, pas: 92 },
        "9795": { t1_lkpd: "", uh1_kik: "", uh2_tka: "", pts: "", pas: "" },
        "9796": { t1_lkpd: "", uh1_kik: 100, uh2_tka: 93, pts: 88, pas: 90 },
        "9797": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 87, pts: 90, pas: 92 },
        "9798": { t1_lkpd: "", uh1_kik: "", uh2_tka: "", pts: "", pas: "" },
        "9799": { t1_lkpd: "", uh1_kik: "", uh2_tka: "", pts: "", pas: "" },
        "9800": { t1_lkpd: "", uh1_kik: "", uh2_tka: "", pts: "", pas: "" },
        "9801": { t1_lkpd: "", uh1_kik: 90, uh2_tka: 93, pts: 88, pas: 90 },
        "9802": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 93, pts: 92, pas: 94 },
        "9803": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 87, pts: 90, pas: 92 },
        "9804": { t1_lkpd: 95, uh1_kik: 100, uh2_tka: 100, pts: 95, pas: 98 },
        "9805": { t1_lkpd: 85, uh1_kik: 80, uh2_tka: 87, pts: 85, pas: 88 },
        "9806": { t1_lkpd: 80, uh1_kik: 50, uh2_tka: 80, pts: 75, pas: 76 },
        "9807": { t1_lkpd: 85, uh1_kik: 90, uh2_tka: 87, pts: 86, pas: 88 },
        "9808": { t1_lkpd: 80, uh1_kik: 70, uh2_tka: 60, pts: 72, pas: 74 },
        "9809": { t1_lkpd: "", uh1_kik: 100, uh2_tka: 100, pts: 92, pas: 94 },
        "9810": { t1_lkpd: 85, uh1_kik: 90, uh2_tka: 80, pts: 85, pas: 88 },
        "9811": { t1_lkpd: 85, uh1_kik: 90, uh2_tka: 67, pts: 78, pas: 80 },
        "9813": { t1_lkpd: 85, uh1_kik: 80, uh2_tka: 80, pts: 84, pas: 86 },
        "9814": { t1_lkpd: 85, uh1_kik: "", uh2_tka: 80, pts: 80, pas: 82 },
        "9815": { t1_lkpd: 95, uh1_kik: 90, uh2_tka: 100, pts: 94, pas: 96 },
        "9816": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 87, pts: 90, pas: 92 },
        "9817": { t1_lkpd: "", uh1_kik: 90, uh2_tka: 87, pts: 85, pas: 87 },
        "9818": { t1_lkpd: 90, uh1_kik: 100, uh2_tka: 93, pts: 92, pas: 95 }
      }
    },

    XIITKRB_ENG: {
      columns: [
        { key: "t1_scan", name: "Formatif 1 (Scan Tools)", category: "Formatif", type: "tugas", weight: 1 },
        { key: "t2_tuneup", name: "Formatif 2 (Tune Up EFI)", category: "Formatif", type: "tugas", weight: 1 },
        { key: "uh1_engine", name: "Sumatif 1 (Engine Stand)", category: "Sumatif", type: "uh", weight: 1 },
        { key: "uh2_emisi", name: "Sumatif 2 (Uji Emisi Gas)", category: "Sumatif", type: "uh", weight: 1 },
        { key: "pts", name: "STS Ganjil", category: "STS", type: "pts", weight: 1 },
        { key: "pas", name: "SAS Ganjil", category: "SAS", type: "pas", weight: 1 }
      ],
      records: {}
    }
  }
};

// Auto-fill records jika kosong
function initAutoFill() {
  // XI TKR B default
  DEFAULT_DATA.students_XITKRB.forEach((st, i) => {
    DEFAULT_DATA.attendance.XITKRB.records[st.nis] = ["H","H","H","H","H","H","H","H"];
    const base = 78 + (i % 15);
    DEFAULT_DATA.grades.XITKRB.records[st.nis] = {
      t1_listrik: base,
      t2_komponen: base + 2,
      uh1_dasar: base - 2,
      uh2_sensor: base + 1,
      pts: base + 3,
      pas: base + 4
    };
  });

  // XII TKR A default attendance
  DEFAULT_DATA.students_XIITKRA.forEach(st => {
    if (!DEFAULT_DATA.attendance.XIITKRA.records[st.nis]) {
      DEFAULT_DATA.attendance.XIITKRA.records[st.nis] = ["H","H","H","H","H","H","H","H"];
    }
    if (!DEFAULT_DATA.grades.XIITKRA.records[st.nis]) {
      DEFAULT_DATA.grades.XIITKRA.records[st.nis] = {
        t1_eps: 80,
        t2_abs: 80,
        uh1_sasis: 82,
        uh2_to: 82,
        pts: 80,
        pas: 82
      };
    }
  });

  // XII TKR B Engine default
  DEFAULT_DATA.students_XIITKRB_ENG.forEach((st, i) => {
    if (!DEFAULT_DATA.attendance.XIITKRB_ENG.records[st.nis]) {
      DEFAULT_DATA.attendance.XIITKRB_ENG.records[st.nis] = ["H","H","H","H","H","H","H","H"];
    }
    const scoreKIK = DEFAULT_DATA.grades.XIITKRB_KIK.records[st.nis];
    if (scoreKIK) {
      DEFAULT_DATA.grades.XIITKRB_ENG.records[st.nis] = {
        t1_scan: scoreKIK.t1_lkpd,
        t2_tuneup: scoreKIK.t2_wiring,
        uh1_engine: scoreKIK.uh1_kik,
        uh2_emisi: scoreKIK.uh2_tka,
        pts: scoreKIK.pts,
        pas: scoreKIK.pas
      };
    } else {
      DEFAULT_DATA.grades.XIITKRB_ENG.records[st.nis] = {
        t1_scan: 82,
        t2_tuneup: 84,
        uh1_engine: 80,
        uh2_emisi: 85,
        pts: 84,
        pas: 86
      };
    }
  });

  // XII TKR B KIK default attendance
  DEFAULT_DATA.students_XIITKRB_KIK.forEach(st => {
    if (!DEFAULT_DATA.attendance.XIITKRB_KIK.records[st.nis]) {
      DEFAULT_DATA.attendance.XIITKRB_KIK.records[st.nis] = ["H","H","H","H","H","H","H","H"];
    }
  });
}

initAutoFill();

// Storage Key
const STORAGE_KEY = "AGY_AGENDA_GURU_SMKN2_WONOGIRI_V8";

function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.classes && parsed.classes.length === 4 && parsed.grades && parsed.profile && parsed.waliKelas && parsed.guruWali && parsed.todos) {
        if (!parsed.profile.password) parsed.profile.password = "123";
        if (!parsed.waliKelas.studentsDetail || parsed.waliKelas.studentsDetail.length !== 35 || parsed.waliKelas.studentsDetail.find(s => s.nis === '9812')) {
          saveAppData(DEFAULT_DATA);
          return JSON.parse(JSON.stringify(DEFAULT_DATA));
        }
        return parsed;
      }
    }
  } catch (err) {
    console.error("Gagal membaca LocalStorage:", err);
  }
  saveAppData(DEFAULT_DATA);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    console.error("Gagal menyimpan ke LocalStorage:", err);
    return false;
  }
}

function resetAppData() {
  saveAppData(DEFAULT_DATA);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { DEFAULT_DATA, loadAppData, saveAppData, resetAppData };
}
