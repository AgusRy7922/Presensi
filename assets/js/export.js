/**
 * Modul Ekspor, Cetak Laporan Resmi & Backup Data
 * Portal Administrasi Guru Digital - SMK NEGERI 2 WONOGIRI
 */

// EXPORT PRESENSI KE CSV (EXCEL COMPATIBLE)
function exportPresensiExcel() {
  const curClass = appData.classes.find(c => c.id === selectedClass);
  const students = getStudentsByClass(selectedClass);
  const attData = appData.attendance[selectedClass] || { dates: [], records: {} };
  const dates = attData.dates || [];

  let csvContent = "\uFEFF"; // BOM untuk UTF-8 Excel
  csvContent += `DAFTAR PRESENSI KEHADIRAN SISWA\r\n`;
  csvContent += `Satuan Pendidikan: ${appData.profile.schoolName}\r\n`;
  csvContent += `Mata Pelajaran: ${curClass.subjectName} | Kelas: ${curClass.name}\r\n`;
  csvContent += `Tahun Ajaran: ${appData.profile.academicYear} | Semester: ${appData.profile.semester}\r\n\r\n`;

  const headers = ["No", "NIS", "Nama Siswa", "L/P"];
  dates.forEach((d, i) => headers.push(`P${i + 1} (${d})`));
  headers.push("H", "S", "I", "A", "% Hadir");
  csvContent += headers.map(h => `"${h}"`).join(",") + "\r\n";

  students.forEach((st, idx) => {
    const rec = attData.records[st.nis] || [];
    let sH = 0, sS = 0, sI = 0, sA = 0;
    rec.forEach(v => {
      if (v === "H") sH++;
      else if (v === "S") sS++;
      else if (v === "I") sI++;
      else if (v === "A") sA++;
    });
    const pct = rec.length > 0 ? ((sH / rec.length) * 100).toFixed(0) : "100";

    const row = [
      idx + 1,
      `'${st.nis}`,
      st.name,
      st.gender,
      ...dates.map((_, i) => rec[i] || "-"),
      sH,
      sS,
      sI,
      sA,
      `${pct}%`
    ];
    csvContent += row.map(val => `"${val}"`).join(",") + "\r\n";
  });

  downloadCSV(csvContent, `Presensi_${curClass.name}_${curClass.subjectCode}_2026.csv`);
  showToast("File Presensi berhasil diunduh (Excel CSV)!");
}

// EXPORT NILAI KE CSV (EXCEL COMPATIBLE)
function exportNilaiExcel() {
  const curClass = appData.classes.find(c => c.id === selectedClass);
  const students = getStudentsByClass(selectedClass);
  const gradeData = appData.grades[selectedClass] || { columns: [], records: {} };
  const cols = gradeData.columns || [];
  const kkm = appData.profile.kkm;

  let csvContent = "\uFEFF";
  csvContent += `LEGER DAFTAR NILAI SISWA\r\n`;
  csvContent += `Satuan Pendidikan: ${appData.profile.schoolName}\r\n`;
  csvContent += `Mata Pelajaran: ${curClass.subjectName} | Kelas: ${curClass.name}\r\n`;
  csvContent += `KKM: ${kkm} | Bobot: Tugas ${appData.profile.weights.tugas}%, UH ${appData.profile.weights.uh}%, PTS ${appData.profile.weights.pts}%, PAS ${appData.profile.weights.pas}%\r\n`;
  csvContent += `Tahun Ajaran: ${appData.profile.academicYear} | Semester: ${appData.profile.semester}\r\n\r\n`;

  const headers = ["No", "NIS", "Nama Siswa"];
  cols.forEach(c => headers.push(c.name));
  headers.push("Rata Tugas", "Rata UH", "Nilai Akhir", "Predikat", "Keterangan", "Ranking");
  csvContent += headers.map(h => `"${h}"`).join(",") + "\r\n";

  const processed = students.map(st => {
    const rec = gradeData.records[st.nis] || {};
    const res = computeFinalGrade(rec, cols, appData.profile.weights);
    return { ...st, scores: rec, ...res, status: res.finalScore >= kkm ? "TUNTAS" : "REMEDIAL" };
  });
  const ranked = [...processed].sort((a, b) => b.finalScore - a.finalScore);

  processed.forEach((st, idx) => {
    const rank = ranked.findIndex(r => r.nis === st.nis) + 1;
    const row = [
      idx + 1,
      `'${st.nis}`,
      st.name,
      ...cols.map(c => st.scores[c.key] ?? ""),
      st.tugasAvg,
      st.uhAvg,
      st.finalScore,
      st.predicate,
      st.status,
      rank
    ];
    csvContent += row.map(val => `"${val}"`).join(",") + "\r\n";
  });

  downloadCSV(csvContent, `Nilai_${curClass.name}_${curClass.subjectCode}_2026.csv`);
  showToast("File Nilai berhasil diunduh (Excel CSV)!");
}

// EXPORT DATA WALI KELAS (PROFIL LENGKAP SISWA & ORTU)
function exportWaliKelasExcel() {
  const wk = appData.waliKelas;
  let csvContent = "\uFEFF";
  csvContent += `DATA SISWA & ORANG TUA/WALI KELAS XII TKR B\r\n`;
  csvContent += `SMK NEGERI 2 WONOGIRI | TP 2026/2027\r\n`;
  csvContent += `Wali Kelas: ${appData.profile.teacherName} (NIP. ${appData.profile.nip})\r\n\r\n`;

  const headers = [
    "No",
    "NIS",
    "Nama Lengkap Siswa",
    "L/P",
    "Tempat Lahir",
    "Tanggal Lahir",
    "Alamat Siswa",
    "Nomor HP Siswa",
    "Anak Ke-",
    "Nama Ayah",
    "Nama Ibu",
    "Alamat Orang Tua",
    "Pekerjaan Orang Tua",
    "Nomor HP Ortu 1",
    "Nomor HP Ortu 2",
    "Transportasi",
    "Catatan Khusus Binaan"
  ];
  csvContent += headers.map(h => `"${h}"`).join(",") + "\r\n";

  (wk.studentsDetail || []).forEach(st => {
    const row = [
      st.no,
      `'${st.nis}`,
      st.name,
      st.gender,
      st.birthPlace || "",
      st.birthDate || "",
      st.address || "",
      st.phone ? `'${st.phone}` : "",
      st.childOrder || "",
      st.fatherName || "",
      st.motherName || "",
      st.parentAddress || st.address || "",
      st.parentJob || "",
      st.parentPhone ? `'${st.parentPhone}` : "",
      st.parentPhone2 ? `'${st.parentPhone2}` : "",
      st.transport || "",
      st.specialAttention || ""
    ];
    csvContent += row.map(val => `"${(val + '').replace(/"/g, '""')}"`).join(",") + "\r\n";
  });

  downloadCSV(csvContent, `Data_Wali_Kelas_XII_TKRB_SMKN2_Wonogiri.csv`);
  showToast(`File Data Wali Kelas (${(wk.studentsDetail || []).length} Siswa) berhasil diunduh (Excel CSV)!`);
}

// EXPORT LOG GURU WALI
function exportGuruWaliExcel() {
  const gw = appData.guruWali;
  let csvContent = "\uFEFF";
  csvContent += `LOG KEGIATAN PEMBINAAN GURU WALI\r\n`;
  csvContent += `SMK NEGERI 2 WONOGIRI | TP 2026/2027\r\n`;
  csvContent += `Guru Pembina: ${appData.profile.teacherName} (NIP. ${appData.profile.nip})\r\n\r\n`;

  const headers = ["No", "Tanggal", "Nama Siswa", "NIS", "Kategori Pembinaan", "Topik / Permasalahan", "Rencana Tindak Lanjut", "Status Progres"];
  csvContent += headers.map(h => `"${h}"`).join(",") + "\r\n";

  gw.sesiBimbingan.forEach((s, idx) => {
    const row = [
      idx + 1,
      s.date,
      s.studentName,
      `'${s.nis}`,
      s.category,
      s.topic,
      s.followUp,
      s.status
    ];
    csvContent += row.map(val => `"${val}"`).join(",") + "\r\n";
  });

  downloadCSV(csvContent, `Log_Kegiatan_Guru_Wali_SMKN2_Wonogiri.csv`);
  showToast("File Log Guru Wali berhasil diunduh (Excel CSV)!");
}

function downloadCSV(csvContent, fileName) {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// CETAK LAPORAN DENGAN KOP RESMI SEKOLAH & TANDA TANGAN
function printLaporan(type) {
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];
  const p = appData.profile;
  const printArea = document.getElementById("printSection");
  if (!printArea) return;

  const kopHtml = `
    <div class="kop-surat">
      <img src="${p.logo}" class="kop-logo" alt="Logo SMK" />
      <div class="kop-text">
        <h2>PEMERINTAH PROVINSI JAWA TENGAH</h2>
        <h2>DINAS PENDIDIKAN DAN KEBUDAYAAN</h2>
        <h1>${p.schoolName}</h1>
        <div class="kop-motto">"${p.schoolMotto}"</div>
        <p>${p.schoolAddress}</p>
        <p>Website: www.smkn2wonogiri.sch.id | Email: info@smkn2wonogiri.sch.id</p>
      </div>
    </div>
  `;

  const today = new Date();
  const tglCetak = `${today.getDate()} ${["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"][today.getMonth()]} ${today.getFullYear()}`;

  const sigBlockHtml = `
    <div class="signature-block">
      <div class="sig-col">
        <div>Mengetahui,</div>
        <div>${p.headmasterTitle}</div>
        <div class="sig-space"></div>
        <div class="sig-name">${p.headmaster}</div>
        <div>NIP. ${p.headmasterNip}</div>
      </div>
      <div class="sig-col">
        <div>Wonogiri, ${tglCetak}</div>
        <div>Guru Pengampu / Wali Kelas</div>
        <div class="sig-space"></div>
        <div class="sig-name">${p.teacherName}</div>
        <div>NIP. ${p.nip}</div>
      </div>
    </div>
  `;

  let bodyHtml = "";

  if (type === "agenda") {
    const list = appData.agenda.filter(a => a.classId === selectedClass);
    bodyHtml = `
      <div class="print-title">JURNAL AGENDA PEMBELAJARAN GURU</div>
      <div class="print-metadata">
        <div>Mata Pelajaran: <strong>${curClass.subjectName} (${curClass.subjectCode})</strong></div>
        <div>Kelas: <strong>${curClass.name}</strong></div>
        <div>Semester: <strong>${p.semester} / ${p.academicYear}</strong></div>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:35px;text-align:center;">P#</th>
            <th style="width:85px;">Tanggal</th>
            <th style="width:200px;">Materi / Tujuan Pembelajaran</th>
            <th>Uraian Kegiatan Pembelajaran</th>
            <th style="width:75px;text-align:center;">Kehadiran</th>
            <th style="width:140px;">Catatan / Hambatan</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(ag => `
            <tr>
              <td style="text-align:center;font-weight:700;">${ag.meetingNo}</td>
              <td>${formatDateIndo(ag.date)}</td>
              <td style="font-weight:600;">${escapeHtml(ag.topic)}</td>
              <td>${escapeHtml(ag.activity)}</td>
              <td style="text-align:center;font-size:8pt;">
                H:${ag.attendanceSummary?.H ?? '-'}<br>
                S:${ag.attendanceSummary?.S ?? '-'}|I:${ag.attendanceSummary?.I ?? '-'}|A:${ag.attendanceSummary?.A ?? '-'}
              </td>
              <td>${escapeHtml(ag.obstacle || '-')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === "presensi") {
    const students = getStudentsByClass(selectedClass);
    const attData = appData.attendance[selectedClass] || { dates: [], records: {} };
    const dates = attData.dates || [];

    bodyHtml = `
      <div class="print-title">DAFTAR HADIR / REKAPITULASI PRESENSI SISWA</div>
      <div class="print-metadata">
        <div>Mata Pelajaran: <strong>${curClass.subjectName}</strong></div>
        <div>Kelas: <strong>${curClass.name}</strong></div>
        <div>Tahun Ajaran: <strong>${p.academicYear} (Semester ${p.semester})</strong></div>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:25px;text-align:center;">No</th>
            <th style="width:50px;">NIS</th>
            <th>Nama Lengkap Siswa</th>
            <th style="width:25px;text-align:center;">L/P</th>
            ${dates.map((d, i) => `<th style="text-align:center;width:25px;">P${i + 1}</th>`).join('')}
            <th style="width:25px;text-align:center;">H</th>
            <th style="width:25px;text-align:center;">S</th>
            <th style="width:25px;text-align:center;">I</th>
            <th style="width:25px;text-align:center;">A</th>
            <th style="width:35px;text-align:center;">%</th>
          </tr>
        </thead>
        <tbody>
          ${students.map((st, i) => {
            const rec = attData.records[st.nis] || [];
            let sH = 0, sS = 0, sI = 0, sA = 0;
            rec.forEach(v => {
              if (v === "H") sH++;
              else if (v === "S") sS++;
              else if (v === "I") sI++;
              else if (v === "A") sA++;
            });
            const pct = rec.length > 0 ? ((sH / rec.length) * 100).toFixed(0) : "100";

            return `
              <tr>
                <td style="text-align:center;">${i + 1}</td>
                <td>${st.nis}</td>
                <td>${escapeHtml(st.name)}</td>
                <td style="text-align:center;">${st.gender}</td>
                ${dates.map((_, pIdx) => `<td style="text-align:center;">${rec[pIdx] || '-'}</td>`).join('')}
                <td style="text-align:center;font-weight:700;">${sH}</td>
                <td style="text-align:center;">${sS}</td>
                <td style="text-align:center;">${sI}</td>
                <td style="text-align:center;">${sA}</td>
                <td style="text-align:center;font-weight:700;">${pct}%</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  } else if (type === "nilai") {
    const students = getStudentsByClass(selectedClass);
    const gradeData = appData.grades[selectedClass] || { columns: [], records: {} };
    const cols = gradeData.columns || [];
    const kkm = appData.profile.kkm;

    const processed = students.map(st => {
      const rec = gradeData.records[st.nis] || {};
      const res = computeFinalGrade(rec, cols, appData.profile.weights);
      return { ...st, scores: rec, ...res, status: res.finalScore >= kkm ? "TUNTAS" : "REMEDIAL" };
    });
    const ranked = [...processed].sort((a, b) => b.finalScore - a.finalScore);

    bodyHtml = `
      <div class="print-title">LEGER DAFTAR NILAI CAPAIAN HASIL BELAJAR SISWA</div>
      <div class="print-metadata">
        <div>Mata Pelajaran: <strong>${curClass.subjectName}</strong></div>
        <div>Kelas: <strong>${curClass.name} | KKM: ${kkm}</strong></div>
        <div>Semester: <strong>${p.semester} / ${p.academicYear}</strong></div>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:25px;text-align:center;">No</th>
            <th style="width:50px;">NIS</th>
            <th>Nama Lengkap Siswa</th>
            ${cols.map(c => `<th style="text-align:center;width:45px;">${c.name}</th>`).join('')}
            <th style="text-align:center;width:40px;">R.TGS</th>
            <th style="text-align:center;width:40px;">R.UH</th>
            <th style="text-align:center;width:45px;">NA</th>
            <th style="text-align:center;width:30px;">Pred</th>
            <th style="text-align:center;width:60px;">Ket</th>
            <th style="text-align:center;width:35px;">Rank</th>
          </tr>
        </thead>
        <tbody>
          ${processed.map((st, i) => {
            const rank = ranked.findIndex(r => r.nis === st.nis) + 1;
            return `
              <tr>
                <td style="text-align:center;">${i + 1}</td>
                <td>${st.nis}</td>
                <td>${escapeHtml(st.name)}</td>
                ${cols.map(c => `<td style="text-align:center;">${st.scores[c.key] ?? '-'}</td>`).join('')}
                <td style="text-align:center;">${st.tugasAvg}</td>
                <td style="text-align:center;">${st.uhAvg}</td>
                <td style="text-align:center;font-weight:700;">${st.finalScore}</td>
                <td style="text-align:center;font-weight:700;">${st.predicate}</td>
                <td style="text-align:center;font-size:8pt;">${st.status}</td>
                <td style="text-align:center;font-weight:700;">${rank}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  } else if (type === "wali_kelas") {
    const wk = appData.waliKelas;
    bodyHtml = `
      <div style="text-align:center;margin-bottom:25px;page-break-after:always;">
        <div style="font-size:16pt;font-weight:800;letter-spacing:1px;margin-bottom:6px;">LAPORAN TUGAS TAMBAHAN WALI KELAS</div>
        <div style="font-size:14pt;font-weight:700;color:#1e3a8a;margin-bottom:4px;">KELAS XII TKRB (TEKNIK KENDARAAN RINGAN B)</div>
        <div style="font-size:12pt;font-weight:600;margin-bottom:20px;">TAHUN PELAJARAN 2026/2027 • SEMESTER GASAL</div>
        <div style="margin:40px auto;width:120px;height:120px;">
          <img src="${p.logo}" style="width:100%;height:100%;object-fit:contain;" alt="Logo SMK" />
        </div>
        <div style="margin-top:60px;font-size:11pt;">Disusun Oleh:</div>
        <div style="font-size:13pt;font-weight:800;margin-top:4px;">${p.teacherName}</div>
        <div style="font-size:11pt;color:#475569;">NIP. ${p.nip}</div>
        <div style="margin-top:60px;font-size:10pt;font-weight:700;">
          PEMERINTAH PROVINSI JAWA TENGAH<br>
          DINAS PENDIDIKAN DAN KEBUDAYAAN<br>
          ${p.schoolName}<br>
          ${p.schoolAddress}
        </div>
      </div>

      <!-- LEMBAR PENGESAHAN -->
      <div style="page-break-after:always;padding-top:20px;">
        <div style="text-align:center;font-size:13pt;font-weight:800;margin-bottom:20px;border-bottom:2px solid #000;padding-bottom:8px;">LEMBAR PENGESAHAN LAPORAN WALI KELAS</div>
        <p style="text-align:justify;line-height:1.6;font-size:10pt;">
          Laporan Tugas Tambahan Guru sebagai Wali Kelas XII TKRB Semester Gasal Tahun Pelajaran 2026/2027 di SMK Negeri 2 Wonogiri ini telah diperiksa, disetujui, dan disahkan pada:
        </p>
        <table style="width:100%;margin:15px 0;font-size:10pt;">
          <tr><td style="width:140px;font-weight:600;">Hari / Tanggal</td><td>: Kamis, 2 Juli 2026</td></tr>
          <tr><td style="font-weight:600;">Tempat</td><td>: SMK Negeri 2 Wonogiri</td></tr>
          <tr><td style="font-weight:600;">Materi Laporan</td><td>: Laporan Pembinaan & Pengelolaan Kelas XII TKRB (${wk.totalStudents} Siswa)</td></tr>
          <tr><td style="font-weight:600;">Dasar SK Penugasan</td><td>: Surat Keputusan Kepala SMK Negeri 2 Wonogiri Nomor ${wk.skNumber}</td></tr>
        </table>
        <div style="margin-top:50px;display:flex;justify-content:space-between;text-align:center;">
          <div style="width:45%;">
            <div>Mengetahui,</div>
            <div style="font-weight:700;">${p.headmasterTitle}</div>
            <div style="height:65px;"></div>
            <div style="font-weight:800;text-decoration:underline;">${p.headmaster}</div>
            <div>NIP. ${p.headmasterNip}</div>
          </div>
          <div style="width:45%;">
            <div>Wonogiri, 2 Juli 2026</div>
            <div style="font-weight:700;">Wali Kelas XII TKRB</div>
            <div style="height:65px;"></div>
            <div style="font-weight:800;text-decoration:underline;">${p.teacherName}</div>
            <div>NIP. ${p.nip}</div>
          </div>
        </div>
      </div>

      <!-- KATA PENGANTAR & PROGRAM KERJA -->
      <div style="page-break-after:always;">
        <div class="print-title">PROGRAM KERJA & PENGELOLAAN KELAS XII TKRB</div>
        <p style="text-align:justify;line-height:1.5;font-size:9.5pt;margin-bottom:12px;">
          Puji syukur kehadirat Allah SWT, Laporan Tugas Tambahan Wali Kelas XII TKRB disusun sebagai wujud akuntabilitas profesional dalam mendukung Kurikulum Merdeka dan Model Pembelajaran Teaching Factory (TEFA) di SMK Negeri 2 Wonogiri.
        </p>
        <div style="font-weight:700;margin:10px 0 6px 0;font-size:10pt;">A. Struktur Kepengurusan Kelas XII TKRB</div>
        <table class="data-table" style="margin-bottom:14px;font-size:9pt;">
          <thead>
            <tr>
              <th style="width:40px;text-align:center;">No</th>
              <th style="width:200px;">Jabatan Pengurus</th>
              <th>Nama Siswa Terpilih</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="text-align:center;">1</td><td>Ketua Kelas</td><td><strong>${wk.structure.ketua.name}</strong> (NIS: ${wk.structure.ketua.nis})</td></tr>
            <tr><td style="text-align:center;">2</td><td>Wakil Ketua Kelas</td><td><strong>${wk.structure.wakilKetua.name}</strong> (NIS: ${wk.structure.wakilKetua.nis})</td></tr>
            <tr><td style="text-align:center;">3</td><td>Sekretaris 1 & 2</td><td>${wk.structure.sekretaris1.name} & ${wk.structure.sekretaris2.name}</td></tr>
            <tr><td style="text-align:center;">4</td><td>Bendahara 1 & 2</td><td>${wk.structure.bendahara1.name} & ${wk.structure.bendahara2.name}</td></tr>
            <tr><td style="text-align:center;">5</td><td>Seksi Kebersihan & K3 Bengkel</td><td>${wk.structure.seksiK3.map(s => s.name).join(' & ')}</td></tr>
            <tr><td style="text-align:center;">6</td><td>Seksi Kerohanian & Kedisiplinan</td><td>${wk.structure.seksiKerohanian.map(s => s.name).join(' & ')}</td></tr>
          </tbody>
        </table>

        <div style="font-weight:700;margin:12px 0 6px 0;font-size:10pt;">B. Rencana Program Kerja Semester Gasal 2026/2027</div>
        <table class="data-table" style="font-size:8.5pt;">
          <thead>
            <tr>
              <th style="width:30px;text-align:center;">No</th>
              <th>Jenis Kegiatan Pengelolaan Kelas</th>
              <th style="width:120px;">Waktu Pelaksanaan</th>
              <th style="width:130px;">Penanggung Jawab</th>
              <th style="width:90px;text-align:center;">Ketercapaian</th>
            </tr>
          </thead>
          <tbody>
            ${wk.programKerja.map(pk => `
              <tr>
                <td style="text-align:center;">${pk.no}</td>
                <td>${escapeHtml(pk.title)}</td>
                <td>${pk.time}</td>
                <td>${pk.pic}</td>
                <td style="text-align:center;font-weight:700;">${pk.status}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <!-- DATA KEADAAN SISWA & REKAP KEHADIRAN -->
      <div style="page-break-after:always;">
        <div class="print-title">DATA SISWA & REKAPITULASI PRESENSI KELAS XII TKRB</div>
        <div style="display:flex;justify-content:space-between;font-size:9pt;margin-bottom:8px;">
          <div>Total Siswa: <strong>${wk.totalStudents} Orang</strong> (Laki-laki: ${wk.maleCount}, Perempuan: ${wk.femaleCount})</div>
          <div>Persentase Kehadiran September 2026: <strong>98.2%</strong> (S: 2, I: 1, A: 0)</div>
        </div>
        <table class="data-table" style="font-size:8pt;">
          <thead>
            <tr>
              <th style="width:25px;text-align:center;">No</th>
              <th style="width:50px;">NIS</th>
              <th>Nama Lengkap Siswa</th>
              <th style="width:25px;text-align:center;">L/P</th>
              <th>Nama Orang Tua / Wali</th>
              <th style="width:90px;">No. HP/WA Ortu</th>
              <th>Alamat Domisili</th>
            </tr>
          </thead>
          <tbody>
            ${wk.studentsDetail.map(st => `
              <tr>
                <td style="text-align:center;">${st.no}</td>
                <td>${st.nis}</td>
                <td style="font-weight:600;">${escapeHtml(st.name)}</td>
                <td style="text-align:center;">${st.gender}</td>
                <td>${escapeHtml(st.parentName)} (${st.parentJob})</td>
                <td>${st.parentPhone}</td>
                <td>${escapeHtml(st.address)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div style="font-weight:700;margin:14px 0 6px 0;font-size:10pt;">Inventarisasi Sarana Ruang Kelas XII TKRB</div>
        <table class="data-table" style="font-size:8.5pt;">
          <thead>
            <tr>
              <th style="width:25px;text-align:center;">No</th>
              <th>Nama Barang Inventaris Ruang</th>
              <th style="width:80px;text-align:center;">Jumlah</th>
              <th style="width:100px;text-align:center;">Kondisi</th>
              <th>Keterangan Pemanfaatan</th>
            </tr>
          </thead>
          <tbody>
            ${wk.inventaris.map(inv => `
              <tr>
                <td style="text-align:center;">${inv.no}</td>
                <td>${escapeHtml(inv.name)}</td>
                <td style="text-align:center;font-weight:700;">${inv.qty}</td>
                <td style="text-align:center;">${inv.condition}</td>
                <td>${escapeHtml(inv.notes)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (type === "rapor_siswa") {
    const studentNis = window.currentPrintNis || "9783";
    const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];
    const students = getStudentsByClass(selectedClass);
    const student = students.find(s => s.nis === studentNis) || students[0];
    const gradeData = appData.grades[selectedClass] || { columns: [], records: {} };
    const cols = gradeData.columns || [];
    const scores = gradeData.records[student.nis] || {};
    const res = computeFinalGrade(scores, cols, appData.profile.weights);
    const attRec = appData.attendance[selectedClass]?.records[student.nis] || [];
    let cntH = 0, cntS = 0, cntI = 0, cntA = 0;
    attRec.forEach(v => {
      if (v === "H") cntH++;
      else if (v === "S") cntS++;
      else if (v === "I") cntI++;
      else if (v === "A") cntA++;
    });
    const attPct = attRec.length > 0 ? ((cntH / attRec.length) * 100).toFixed(0) : "100";

    bodyHtml = `
      <div style="text-align:center;margin-bottom:16px;">
        <div style="font-size:14pt;font-weight:800;letter-spacing:0.5px;">KARTU LAPORAN HASIL BELAJAR SISWA (RAPOR INDIVIDUAL)</div>
        <div style="font-size:11pt;color:#1e3a8a;font-weight:700;">PROGRAM KEAHLIAN TEKNIK KENDARAAN RINGAN (TKR)</div>
        <div style="font-size:10pt;color:#475569;">Tahun Ajaran ${p.academicYear} • Semester ${p.semester}</div>
      </div>

      <div style="border:1px solid #cbd5e1;padding:12px;border-radius:6px;margin-bottom:14px;background:#f8fafc;font-size:9.5pt;display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <div>Nama Lengkap: <strong>${escapeHtml(student.name)}</strong></div>
        <div>Nomor Induk Siswa (NIS): <strong>${student.nis}</strong></div>
        <div>Kelas / Rombel: <strong>${curClass.name}</strong></div>
        <div>Konsentrasi: <strong>Teknik Kendaraan Ringan Otomotif</strong></div>
        <div>Guru Pengampu / Wali: <strong>${p.teacherName}</strong></div>
        <div>KKM / KKTP Satuan: <strong>${p.kkm}</strong></div>
      </div>

      <div style="font-weight:700;margin-bottom:6px;font-size:10pt;">A. Capaian Kompetensi & Rincian Nilai Akademik</div>
      <table class="data-table" style="font-size:9pt;margin-bottom:14px;">
        <thead>
          <tr>
            <th style="width:30px;text-align:center;">No</th>
            <th>Komponen Asesmen & Materi Pokok</th>
            <th style="width:80px;text-align:center;">Kategori</th>
            <th style="width:60px;text-align:center;">Skor</th>
            <th style="width:60px;text-align:center;">KKTP</th>
            <th style="width:90px;text-align:center;">Ketuntasan</th>
          </tr>
        </thead>
        <tbody>
          ${cols.map((c, i) => {
            const score = scores[c.key] ?? "-";
            const isPass = typeof score === "number" && score >= p.kkm;
            return `
              <tr>
                <td style="text-align:center;">${i + 1}</td>
                <td><strong>${escapeHtml(c.name)}</strong></td>
                <td style="text-align:center;">${c.category}</td>
                <td style="text-align:center;font-weight:700;">${score}</td>
                <td style="text-align:center;">${p.kkm}</td>
                <td style="text-align:center;font-weight:700;color:${isPass ? '#16a34a' : '#dc2626'};">
                  ${typeof score === "number" ? (isPass ? 'TUNTAS' : 'REMEDIAL') : '-'}
                </td>
              </tr>
            `;
          }).join('')}
          <tr style="background:#e0f2fe;font-weight:700;">
            <td colspan="3" style="text-align:right;">NILAI AKHIR (NA) & PREDIKAT:</td>
            <td style="text-align:center;font-size:11pt;color:#0284c7;">${res.finalScore}</td>
            <td style="text-align:center;font-size:11pt;color:#0284c7;">Predikat: ${res.predicate}</td>
            <td style="text-align:center;color:${res.finalScore >= p.kkm ? '#16a34a' : '#dc2626'};">${res.finalScore >= p.kkm ? 'TUNTAS' : 'BELUM TUNTAS'}</td>
          </tr>
        </tbody>
      </table>

      <div style="font-weight:700;margin-bottom:6px;font-size:10pt;">B. Rekapitulasi Presensi & Kehadiran Pembelajaran</div>
      <table class="data-table" style="font-size:9pt;margin-bottom:14px;">
        <thead>
          <tr>
            <th style="text-align:center;width:25%;">Hadir (H)</th>
            <th style="text-align:center;width:25%;">Sakit (S)</th>
            <th style="text-align:center;width:25%;">Izin (I)</th>
            <th style="text-align:center;width:25%;">Alpa (A)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align:center;font-weight:700;color:#16a34a;font-size:11pt;">${cntH} Hari</td>
            <td style="text-align:center;font-weight:700;color:#eab308;font-size:11pt;">${cntS} Hari</td>
            <td style="text-align:center;font-weight:700;color:#0284c7;font-size:11pt;">${cntI} Hari</td>
            <td style="text-align:center;font-weight:700;color:#dc2626;font-size:11pt;">${cntA} Hari</td>
          </tr>
          <tr>
            <td colspan="4" style="text-align:center;background:#f8fafc;font-weight:600;">
              Persentase Kehadiran: <strong style="color:#0284c7;">${attPct}%</strong> (Kondisi Kehadiran Sangat Baik & Disiplin)
            </td>
          </tr>
        </tbody>
      </table>

      <div style="font-weight:700;margin-bottom:6px;font-size:10pt;">C. Catatan Perkembangan Karakter & Rekomendasi Guru</div>
      <div style="border:1px solid #cbd5e1;padding:10px 14px;border-radius:4px;font-size:9pt;line-height:1.5;background:#fff;margin-bottom:20px;">
        Peserta didik menunjukkan motivasi dan ketekunan yang sangat baik dalam mengikuti setiap job sheet praktikum kejuruan Teknik Kendaraan Ringan. Disiplin menggunakan wearpack K3, memelihara kebersihan area kerja bengkel (5R), serta aktif berkolaborasi dalam tim Teaching Factory.
      </div>
    `;
  } else if (type === "guru_wali") {
    const gw = appData.guruWali;
    bodyHtml = `
      <div class="print-title">LAPORAN KEGIATAN PEMBINAAN GURU WALI</div>
      <div class="print-metadata">
        <div>Satuan Pendidikan: <strong>${p.schoolName}</strong></div>
        <div>Guru Pembimbing: <strong>${p.teacherName} (NIP. ${p.nip})</strong></div>
        <div>Tahun Pelajaran: <strong>${p.academicYear} (${p.semester})</strong></div>
      </div>

      <div style="font-weight:700;margin:12px 0 6px 0;font-size:10pt;">A. Daftar Siswa Binaan (Mentee)</div>
      <table class="data-table" style="font-size:8.5pt;margin-bottom:14px;">
        <thead>
          <tr>
            <th style="width:30px;text-align:center;">No</th>
            <th style="width:60px;">NIS</th>
            <th>Nama Siswa Mentee</th>
            <th style="width:80px;text-align:center;">Kelas</th>
            <th>Fokus Pendampingan & Karakter</th>
            <th style="width:80px;text-align:center;">Status Progres</th>
          </tr>
        </thead>
        <tbody>
          ${gw.mentees.map((m, i) => `
            <tr>
              <td style="text-align:center;">${i + 1}</td>
              <td>${m.nis}</td>
              <td style="font-weight:600;">${escapeHtml(m.name)}</td>
              <td style="text-align:center;">${m.class}</td>
              <td>${escapeHtml(m.focus)}</td>
              <td style="text-align:center;font-weight:700;color:#16a34a;">${m.progress}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div style="font-weight:700;margin:12px 0 6px 0;font-size:10pt;">B. Log Sesi Bimbingan & Konsultasi Karakter / Akademik</div>
      <table class="data-table" style="font-size:8pt;">
        <thead>
          <tr>
            <th style="width:25px;text-align:center;">No</th>
            <th style="width:75px;">Tanggal</th>
            <th>Nama Siswa</th>
            <th style="width:100px;">Kategori</th>
            <th>Uraian Permasalahan / Topik</th>
            <th>Rencana Tindak Lanjut</th>
            <th style="width:75px;text-align:center;">Status</th>
          </tr>
        </thead>
        <tbody>
          ${gw.sesiBimbingan.map((s, i) => `
            <tr>
              <td style="text-align:center;">${i + 1}</td>
              <td>${formatDateIndo(s.date)}</td>
              <td style="font-weight:600;">${escapeHtml(s.studentName)}</td>
              <td>${escapeHtml(s.category)}</td>
              <td>${escapeHtml(s.topic)}</td>
              <td>${escapeHtml(s.followUp)}</td>
              <td style="text-align:center;font-weight:700;">${s.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  printArea.innerHTML = kopHtml + bodyHtml + sigBlockHtml;
  window.print();
}

// BACKUP & RESTORE JSON
function downloadBackupJSON() {
  const jsonStr = JSON.stringify(appData, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const dateStr = new Date().toISOString().split("T")[0];
  a.href = url;
  a.download = `Backup_Agenda_Guru_SMKN2_Wonogiri_${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("File backup JSON berhasil diunduh!");
}

function handleRestoreJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.classes && parsed.attendance && parsed.grades) {
        appData = parsed;
        saveAppData(appData);
        initUI();
        showToast("Database berhasil dipulihkan dari file backup!");
        renderCurrentTab();
      } else {
        alert("Format file JSON tidak sesuai struktur data aplikasi.");
      }
    } catch (err) {
      alert("Gagal membaca file JSON: " + err.message);
    }
  };
  reader.readAsText(file);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    exportPresensiExcel,
    exportNilaiExcel,
    exportWaliKelasExcel,
    exportGuruWaliExcel,
    downloadCSV,
    printLaporan,
    downloadBackupJSON,
    handleRestoreJSON
  };
}
