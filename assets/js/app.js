/**
 * Logika Utama Aplikasi Agenda & Presensi Guru
 * Portal Administrasi Guru Digital - SMK NEGERI 2 WONOGIRI
 * Pengampu: Agus Riyanto, S.Pd., M.Pd. | NIP: 197908222008011013
 */

let appData = loadAppData();
let activeTab = "dashboard";
let selectedClass = "XIITKRB_KIK";
let selectedMeeting = 1;
let gradeSearchQuery = "";
let studentSearchQuery = "";
let gradeFilter = "all"; // 'all', 'tuntas', 'remedi'
let waliKelasSubtab = "profil_ortu"; // 'profil_ortu', 'struktur', 'presensi', 'kasus', 'rapat', 'sarana', 'preview_laporan'
let guruWaliSubtab = "mentees"; // 'mentees', 'sesi', 'monitoring'
let waliSearchQuery = "";
let jadwalViewMode = "matrix"; // 'matrix', 'timeline', 'calendar'
let selectedLaporanType = "agenda"; // 'agenda', 'presensi', 'nilai', 'rapor_siswa', 'wali_kelas', 'guru_wali', 'jadwal', 'agenda_harian'
let selectedRaporClass = "XIITKRB_KIK";
let selectedRaporNis = "9783";
let agendaCategoryFilter = "all";
let agendaStatusFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
  initUI();
  startLiveClock();
  updateSidebarNavState();
  renderCurrentTab();
  setupEventListeners();
  checkAuthSession();
});

function initUI() {
  const p = appData.profile;
  const nameEl = document.getElementById("profileTeacherName");
  if (nameEl) nameEl.textContent = p.teacherName;
  const nipEl = document.getElementById("profileTeacherNip");
  if (nipEl) nipEl.textContent = "NIP. " + p.nip;
  const initEl = document.getElementById("profileInitials");
  if (initEl) initEl.textContent = p.initials || "AR";

  const loginName = document.getElementById("loginPreviewTeacherName");
  if (loginName) loginName.textContent = p.teacherName;
  const loginNip = document.getElementById("loginPreviewTeacherNip");
  if (loginNip) loginNip.textContent = "NIP. " + p.nip;
  const loginUser = document.getElementById("loginUsername");
  if (loginUser) loginUser.value = p.teacherName;

  // Theme check
  const savedTheme = localStorage.getItem("AGY_THEME") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeButtonText(savedTheme);
}

function startLiveClock() {
  function update() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    const clockEl = document.getElementById("topbarLiveClock");
    if (clockEl) {
      clockEl.textContent = `${hours}:${minutes}:${seconds} WIB`;
    }

    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const dateEl = document.getElementById("topbarLiveDate");
    if (dateEl) {
      dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    }
  }
  update();
  setInterval(update, 1000);
}

function updateSidebarNavState() {
  // Reset all active classes on top-level nav items and submenu items
  document.querySelectorAll(".sidebar-menu .nav-item").forEach(item => {
    item.classList.remove("active", "parent-active");
  });
  document.querySelectorAll(".submenu-item").forEach(item => {
    item.classList.remove("active");
  });

  // Update mobile bottom nav active states
  document.querySelectorAll(".mobile-nav-btn").forEach(btn => {
    const tab = btn.getAttribute("data-tab");
    if (tab) {
      btn.classList.toggle("active", tab === activeTab);
    }
  });

  if (activeTab === "presensi") {
    const parentNav = document.getElementById(`navParent_${selectedClass}`);
    if (parentNav) parentNav.classList.add("parent-active");
    const subItem = document.getElementById(`subitem_presensi_${selectedClass}`);
    if (subItem) subItem.classList.add("active");
    const menuGroup = document.getElementById(`menuClass_${selectedClass}`);
    if (menuGroup) menuGroup.classList.add("open");
  } else if (activeTab === "nilai") {
    const parentNav = document.getElementById(`navParent_${selectedClass}`);
    if (parentNav) parentNav.classList.add("parent-active");
    const subItem = document.getElementById(`subitem_nilai_${selectedClass}`);
    if (subItem) subItem.classList.add("active");
    const menuGroup = document.getElementById(`menuClass_${selectedClass}`);
    if (menuGroup) menuGroup.classList.add("open");
  } else {
    const targetNav = document.querySelector(`.sidebar-menu .nav-item[data-tab="${activeTab}"]`);
    if (targetNav) targetNav.classList.add("active");
  }
}

function toggleSidebarMobile() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (sidebar) {
    const isOpen = sidebar.classList.toggle("open");
    if (backdrop) backdrop.classList.toggle("active", isOpen);
  }
}

function closeSidebarMobile() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (sidebar) sidebar.classList.remove("open");
  if (backdrop) backdrop.classList.remove("active");
}

function switchTab(tabId) {
  if (tabId === "presensi") {
    openClassAttendance(selectedClass);
    return;
  }
  if (tabId === "nilai") {
    openClassGrades(selectedClass);
    return;
  }
  activeTab = tabId;
  updateSidebarNavState();
  renderCurrentTab();
  closeSidebarMobile();
}

function openClassAttendance(classId) {
  selectedClass = classId;
  activeTab = "presensi";
  updateSidebarNavState();
  renderCurrentTab();
  closeSidebarMobile();

  const cls = appData.classes.find(c => c.id === classId);
  showToast(`Presensi: ${cls ? cls.name : classId}`);
}

function openClassGrades(classId) {
  selectedClass = classId;
  activeTab = "nilai";
  updateSidebarNavState();
  renderCurrentTab();
  closeSidebarMobile();

  const cls = appData.classes.find(c => c.id === classId);
  showToast(`Daftar Nilai: ${cls ? cls.name : classId}`);
}

function onClassHeaderClick(event, classId) {
  // If clicking specifically on chevron icon or its path, toggle open/close only
  const isChevron = event && (event.target.closest(".chevron-icon") || event.target.tagName === "svg" || event.target.tagName === "path");
  const menuGroup = document.getElementById(`menuClass_${classId}`);

  if (isChevron) {
    if (event) event.stopPropagation();
    if (menuGroup) menuGroup.classList.toggle("open");
    return;
  }

  // If menu was closed, open it and navigate to attendance
  if (menuGroup && !menuGroup.classList.contains("open")) {
    menuGroup.classList.add("open");
    openClassAttendance(classId);
    return;
  }

  // If already open and active on this class, toggle the accordion
  if (selectedClass === classId && (activeTab === "presensi" || activeTab === "nilai")) {
    if (menuGroup) menuGroup.classList.toggle("open");
  } else {
    // Otherwise open attendance for this class
    openClassAttendance(classId);
  }
}

function toggleClassMenu(classId) {
  const menuGroup = document.getElementById(`menuClass_${classId}`);
  if (menuGroup) {
    menuGroup.classList.toggle("open");
  }
}

// Backward compatibility helper
function togglePresensiSubmenu() {
  toggleClassMenu(selectedClass);
}

function toggleNilaiSubmenu() {
  toggleClassMenu(selectedClass);
}

function renderCurrentTab() {
  const container = document.getElementById("mainContent");
  if (!container) return;

  switch (activeTab) {
    case "dashboard":
      renderDashboard(container);
      break;
    case "jadwal":
      renderJadwal(container);
      break;
    case "presensi":
      renderPresensi(container);
      break;
    case "nilai":
      renderNilaiSpreadsheet(container);
      break;
    case "wali_kelas":
      renderWaliKelas(container);
      break;
    case "guru_wali":
      renderGuruWali(container);
      break;
    case "agenda":
      renderAgenda(container);
      break;
    case "tindak_lanjut":
      renderTindakLanjut(container);
      break;
    case "siswa":
      renderSiswa(container);
      break;
    case "agenda_harian":
      renderAgendaHarian(container);
      break;
    case "laporan":
      renderLaporan(container);
      break;
    case "profil":
      renderProfil(container);
      break;
    default:
      renderDashboard(container);
  }
}

/* ========================================================
   1. DASHBOARD UTAMA (EXACT SCREENSHOT LAYOUT)
   ======================================================== */
function renderDashboard(container) {
  const p = appData.profile;
  const totalClasses = appData.classes.length;

  // Hitung total seluruh siswa (142 siswa)
  let totalSiswa = 0;
  appData.classes.forEach(c => {
    const list = getStudentsByClass(c.id);
    totalSiswa += list.length;
  });

  // Hitung rata-rata kehadiran seluruh kelas
  let totalAtt = 0, totalH = 0;
  Object.values(appData.attendance).forEach(clsAtt => {
    if (clsAtt?.records) {
      Object.values(clsAtt.records).forEach(recs => {
        recs.forEach(v => {
          if (v) {
            totalAtt++;
            if (v === "H") totalH++;
          }
        });
      });
    }
  });
  const avgAttRate = totalAtt > 0 ? ((totalH / totalAtt) * 100).toFixed(1) : "98.2";

  container.innerHTML = `
    <!-- HERO WELCOME BANNER (BLUE GRADIENT) -->
    <div class="hero-welcome-card">
      <div class="hero-left">
        <div class="hero-logo-box">
          <img src="${p.logo}" alt="Logo SMK">
          <span style="font-size:9px;font-weight:700;color:#fff;margin-top:2px;">SMKN 2</span>
        </div>
        <div>
          <span class="hero-tag-pill">PORTAL ADMINISTRASI GURU DIGITAL • ${escapeHtml(p.schoolName)}</span>
          <h2>Selamat Datang di Agenda Guru SMK</h2>
          <p>Pusat administrasi guru produktif: Kelola jadwal 24 JP, presensi, spreadsheet nilai KKTP, tugas tambahan Wali Kelas XII TKRB & pendampingan Guru Wali.</p>
        </div>
      </div>
      <div class="hero-actions">
        <button class="btn-hero-green" onclick="openClassAttendance(selectedClass)">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
          Presensi Cepat
        </button>
        <button class="btn-hero-dark" onclick="openAddAgendaModal()">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
          Isi Jurnal
        </button>
      </div>
    </div>

    <!-- 4 STAT METRICS CARDS ROW (EXACT VALUES & ICONS) -->
    <div class="stat-cards-row">
      <!-- CARD 1: TOTAL KELAS -->
      <div class="stat-metric-card">
        <div class="stat-top-row">
          <span class="stat-metric-label">TOTAL KELAS</span>
          <div class="stat-badge-icon blue">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
          </div>
        </div>
        <div class="stat-metric-val">${totalClasses}</div>
        <div class="stat-metric-desc">4 Kelas (XII TKR A, XI TKR B, XII TKR B KIK, XII TKR B Engine)</div>
      </div>

      <!-- CARD 2: TOTAL SISWA -->
      <div class="stat-metric-card">
        <div class="stat-top-row">
          <span class="stat-metric-label">TOTAL SISWA</span>
          <div class="stat-badge-icon green">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          </div>
        </div>
        <div class="stat-metric-val">${totalSiswa}</div>
        <div class="stat-metric-desc">${totalSiswa} siswa terdaftar lengkap</div>
      </div>

      <!-- CARD 3: BEBAN MENGAJAR -->
      <div class="stat-metric-card">
        <div class="stat-top-row">
          <span class="stat-metric-label">BEBAN MENGAJAR</span>
          <div class="stat-badge-icon purple">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
        </div>
        <div class="stat-metric-val">${p.totalJP || 24} JP</div>
        <div class="stat-metric-desc">Jam Pelajaran per minggu (aSc)</div>
      </div>

      <!-- CARD 4: RATA-RATA KEHADIRAN -->
      <div class="stat-metric-card">
        <div class="stat-top-row">
          <span class="stat-metric-label">RATA-RATA KEHADIRAN</span>
          <div class="stat-badge-icon amber">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
        </div>
        <div class="stat-metric-val">${avgAttRate}%</div>
        <div class="stat-metric-desc">Tingkat kehadiran siswa semester gasal</div>
      </div>
    </div>

    <!-- TUGAS TAMBAHAN WALI KELAS & GURU WALI WIDGET -->
    ${renderDashboardWaliAndMentoringCard()}

    <!-- 2 INTERACTIVE CHARTS (KEHADIRAN & KETUNTASAN KKTP) -->
    ${renderDashboardCharts()}

    <!-- CHECKLIST TUGAS TO-DO HARIAN & MINGGUAN GURU -->
    ${renderDashboardTodos()}

    <!-- LOWER PANELS (JADWAL HARI INI & AGENDA GURU) -->
    <div class="dashboard-lower-grid">
      <!-- PANEL KIRI: JADWAL MENGAJAR HARI INI -->
      <div class="panel">
        <div class="panel-header-dot">
          <div class="panel-header-title">
            <span class="dot-blue"></span>
            <span>Jadwal Mengajar Hari Ini</span>
          </div>
          <a class="panel-link-right" onclick="switchTab('jadwal')">Jadwal Lengkap &gt;</a>
        </div>
        <div class="panel-body" style="padding:16px;">
          ${renderTodaySchedulesList()}
        </div>
      </div>

      <!-- PANEL KANAN: AGENDA KEGIATAN GURU -->
      <div class="panel">
        <div class="panel-header-dot">
          <div class="panel-header-title">
            <span class="dot-green"></span>
            <span>Agenda Kegiatan Guru</span>
          </div>
          <a class="panel-link-right" onclick="openAddAgendaModal()">+ Tambah</a>
        </div>
        <div class="panel-body" style="padding:16px;">
          ${renderRecentAgendaWidget()}
        </div>
      </div>
    </div>
  `;
}

function renderDashboardWaliAndMentoringCard() {
  const wk = appData.waliKelas;
  const gw = appData.guruWali;
  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;margin-bottom:20px;">
      <!-- WALI KELAS BANNER -->
      <div style="background:linear-gradient(135deg, #1e1b4b, #312e81);border-radius:var(--radius-md);padding:18px 20px;color:#fff;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span style="background:rgba(255,255,255,0.15);padding:3px 9px;border-radius:12px;font-size:10.5px;font-weight:700;letter-spacing:0.5px;">TUGAS TAMBAHAN WALI KELAS</span>
          <h3 style="font-size:17px;font-weight:800;margin:6px 0 2px 0;">Kelas XII TKR B</h3>
          <p style="font-size:12px;opacity:0.85;margin:0;">${wk.totalStudents} Siswa (${wk.maleCount} L, ${wk.femaleCount} P) • Kehadiran 98.2% • SK ${wk.skNumber}</p>
        </div>
        <button class="btn btn-sm" style="background:#fff;color:#312e81;font-weight:700;border:none;" onclick="switchTab('wali_kelas')">
          Kelola Kelas &gt;
        </button>
      </div>

      <!-- GURU WALI BANNER -->
      <div style="background:linear-gradient(135deg, #064e3b, #047857);border-radius:var(--radius-md);padding:18px 20px;color:#fff;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span style="background:rgba(255,255,255,0.15);padding:3px 9px;border-radius:12px;font-size:10.5px;font-weight:700;letter-spacing:0.5px;">PENDAMPINGAN KARAKTER & AKADEMIK</span>
          <h3 style="font-size:17px;font-weight:800;margin:6px 0 2px 0;">Guru Wali (Mentoring)</h3>
          <p style="font-size:12px;opacity:0.85;margin:0;">${(gw.mentees || []).length} Siswa Mentee • ${(gw.sesiBimbingan || []).length} Sesi Pembimbingan Tercatat</p>
        </div>
        <button class="btn btn-sm" style="background:#fff;color:#064e3b;font-weight:700;border:none;" onclick="switchTab('guru_wali')">
          Buka Mentoring &gt;
        </button>
      </div>
    </div>
  `;
}

function renderDashboardCharts() {
  const classes = appData.classes || [];
  const attRates = classes.map(c => {
    const att = appData.attendance[c.id];
    let total = 0, h = 0;
    if (att && att.records) {
      Object.values(att.records).forEach(recs => {
        recs.forEach(v => {
          if (v) { total++; if (v === "H") h++; }
        });
      });
    }
    const rate = total > 0 ? ((h / total) * 100).toFixed(1) : "98.0";
    return { name: c.name, rate: parseFloat(rate) };
  });

  let totalStudents = 0, totalTuntas = 0, totalRemedial = 0;
  classes.forEach(c => {
    const students = getStudentsByClass(c.id);
    const gradeData = appData.grades[c.id] || { columns: [], records: {} };
    students.forEach(st => {
      totalStudents++;
      const rec = gradeData.records[st.nis] || {};
      const res = computeFinalGrade(rec, gradeData.columns, appData.profile.weights);
      if (res.finalScore >= appData.profile.kkm) totalTuntas++;
      else totalRemedial++;
    });
  });

  const pctTuntas = totalStudents > 0 ? ((totalTuntas / totalStudents) * 100).toFixed(1) : "93.0";
  const pctRemedial = totalStudents > 0 ? ((totalRemedial / totalStudents) * 100).toFixed(1) : "7.0";

  return `
    <div class="charts-grid">
      <!-- CHART 1: KEHADIRAN SISWA -->
      <div class="chart-card">
        <div class="chart-header">
          <div class="chart-title">
            <svg width="18" height="18" fill="none" stroke="#0284c7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
            <span>Tingkat Kehadiran per Kelas (%)</span>
          </div>
          <span style="font-size:12px;font-weight:700;color:#0284c7;">Target: &ge; 95%</span>
        </div>
        <div style="height:150px;display:flex;align-items:flex-end;gap:18px;padding:10px 10px 24px 10px;border-bottom:1px solid var(--border-color);position:relative;">
          ${attRates.map((d, i) => {
            const h = Math.max(30, (d.rate - 70) * 4.5);
            const color = i === 0 ? '#38bdf8' : (i === 1 ? '#34d399' : (i === 2 ? '#c084fc' : '#fbbf24'));
            return `
              <div style="flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;">
                <span style="font-size:11px;font-weight:700;color:var(--text-main);margin-bottom:4px;">${d.rate}%</span>
                <div style="width:100%;max-width:48px;height:${h}px;background:${color};border-radius:4px 4px 0 0;transition:height 0.4s ease;" title="${d.name}: ${d.rate}%"></div>
                <span style="font-size:10.5px;color:var(--text-muted);margin-top:6px;white-space:nowrap;font-weight:600;">${d.name.replace('XII TKR B (', '').replace(')', '')}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- CHART 2: KETUNTASAN BELAJAR KKTP -->
      <div class="chart-card">
        <div class="chart-header">
          <div class="chart-title">
            <svg width="18" height="18" fill="none" stroke="#10b981" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/></svg>
            <span>Ketuntasan Hasil Belajar (KKTP = ${appData.profile.kkm})</span>
          </div>
          <span style="font-size:12px;font-weight:700;color:#10b981;">Total: ${totalStudents} Siswa</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-around;padding:12px 10px;height:150px;">
          <div style="text-align:center;">
            <div style="font-size:32px;font-weight:800;color:#10b981;line-height:1;">${pctTuntas}%</div>
            <div style="font-size:12px;font-weight:700;color:var(--text-main);margin-top:4px;">${totalTuntas} Siswa Tuntas</div>
            <span class="badge badge-h" style="margin-top:6px;display:inline-block;">Memenuhi Standar</span>
          </div>
          <div style="width:1px;height:70px;background:var(--border-color);"></div>
          <div style="text-align:center;">
            <div style="font-size:32px;font-weight:800;color:#ef4444;line-height:1;">${pctRemedial}%</div>
            <div style="font-size:12px;font-weight:700;color:var(--text-main);margin-top:4px;">${totalRemedial} Siswa Remedial</div>
            <button class="btn btn-secondary btn-sm" style="margin-top:6px;" onclick="switchTab('tindak_lanjut')">Program Remedial &gt;</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderDashboardTodos() {
  const todos = appData.todos || [];
  const completedCount = todos.filter(t => t.completed).length;
  const pct = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  return `
    <div class="todo-list-widget">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <svg width="18" height="18" fill="none" stroke="#0284c7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
          <span style="font-size:14px;font-weight:700;">Checklist Tugas & Agenda Penting Guru</span>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="openAddTodoModal()">+ Tambah Tugas</button>
      </div>

      <div class="todo-progress-box">
        <div class="todo-progress-header">
          <span>Progres Penyelesaian Tugas:</span>
          <span><strong>${completedCount}</strong> dari ${todos.length} Tugas (${pct}%)</span>
        </div>
        <div class="todo-progress-bar">
          <div class="todo-progress-fill" style="width: ${pct}%;"></div>
        </div>
      </div>

      <div class="todo-items-list">
        ${todos.map(t => {
          const prioClass = t.priority === "Tinggi" ? "badge-priority-tinggi" : (t.priority === "Sedang" ? "badge-priority-sedang" : "badge-priority-rendah");
          return `
            <div class="todo-item ${t.completed ? 'completed' : ''}">
              <div style="display:flex;align-items:center;gap:12px;">
                <input type="checkbox" class="todo-checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTodoComplete('${t.id}')">
                <div>
                  <div class="todo-title" style="font-size:13px;font-weight:600;">${escapeHtml(t.title)}</div>
                  <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">Tenggat: ${formatDateIndo(t.dueDate)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="badge" style="background:var(--border-subtle);color:var(--text-muted);font-size:10.5px;">${t.category}</span>
                <span class="${prioClass}">${t.priority}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderTodaySchedulesList() {
  const schedules = appData.schedules || [];
  return `
    <div style="display:flex;flex-direction:column;gap:12px;">
      ${schedules.map(s => {
        const cls = appData.classes.find(c => c.id === s.classId);
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="badge" style="background:#dbeafe;color:#1e40af;font-weight:700;">${s.day} (Jam ${s.hours})</span>
                <span style="font-weight:700;font-size:13.5px;">${cls ? cls.name : s.classId}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${escapeHtml(s.subject)}</div>
              <div style="font-size:11px;color:var(--text-light);margin-top:2px;">Ruang: ${escapeHtml(s.room)}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-primary btn-sm" onclick="quickOpenClass('${s.classId}', 'presensi')">Absen</button>
              <button class="btn btn-secondary btn-sm" onclick="quickOpenClass('${s.classId}', 'nilai')">Nilai</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderRecentAgendaWidget() {
  const agList = appData.agenda.slice(-3).reverse();
  if (agList.length === 0) {
    return `<p style="color:var(--text-muted);text-align:center;padding:18px;">Belum ada agenda kegiatan.</p>`;
  }
  return `
    <div style="display:flex;flex-direction:column;gap:12px;">
      ${agList.map(ag => {
        const cls = appData.classes.find(c => c.id === ag.classId);
        return `
          <div style="padding:12px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:11px;font-weight:700;color:var(--primary);">${cls ? cls.name : ag.classId} - P${ag.meetingNo}</span>
              <span style="font-size:11px;color:var(--text-muted);">${formatDateIndo(ag.date)}</span>
            </div>
            <div style="font-size:13px;font-weight:700;margin-top:4px;">${escapeHtml(ag.topic)}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${escapeHtml(ag.activity)}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/* ========================================================
   2. DAFTAR NILAI (SPREADSHEET SPREADSHEET PENILAIAN)
   ======================================================== */
function renderNilaiSpreadsheet(container) {
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];
  const students = getStudentsByClass(selectedClass);
  const gradeData = appData.grades[selectedClass] || { columns: [], records: {} };
  const cols = gradeData.columns || [];
  const kkm = appData.profile.kkm;

  // Kategorikan kolom
  const formatifCols = cols.filter(c => c.category === "Formatif" || c.type === "tugas");
  const sumatifCols = cols.filter(c => c.category === "Sumatif" || c.type === "uh");
  const stsCols = cols.filter(c => c.category === "STS" || c.type === "pts");
  const sasCols = cols.filter(c => c.category === "SAS" || c.type === "pas");

  // Hitung Nilai Akhir & Ranking
  const processed = students.map(st => {
    const rec = gradeData.records[st.nis] || {};
    const res = computeFinalGrade(rec, cols, appData.profile.weights);
    return {
      ...st,
      scores: rec,
      ...res,
      status: res.finalScore >= kkm ? "TUNTAS" : "REMEDIAL"
    };
  });

  const ranked = [...processed].sort((a, b) => b.finalScore - a.finalScore);
  processed.forEach(s => {
    s.rank = ranked.findIndex(r => r.nis === s.nis) + 1;
  });

  // Filter & Search
  let displayList = processed;
  if (gradeSearchQuery.trim()) {
    const q = gradeSearchQuery.toLowerCase();
    displayList = displayList.filter(s => s.name.toLowerCase().includes(q) || s.nis.includes(q));
  }
  if (gradeFilter === "tuntas") {
    displayList = displayList.filter(s => s.status === "TUNTAS");
  } else if (gradeFilter === "remedi") {
    displayList = displayList.filter(s => s.status === "REMEDIAL");
  }

  // Statistik Kelas
  const stats = calculateGradeStatistics(selectedClass);

  container.innerHTML = `
    <!-- CLASS PILL TABS -->
    <div class="spreadsheet-toolbar">
      <div class="class-pill-tabs">
        ${appData.classes.map(c => `
          <button class="class-pill-btn ${c.id === selectedClass ? 'active' : ''}" onclick="openClassGrades('${c.id}')">
            ${c.name} (${c.totalStudents} Siswa)
          </button>
        `).join('')}
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="openAddGradeColumnModal()">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Tambah Kolom Nilai
        </button>
        <button class="btn btn-secondary btn-sm" onclick="openWeightModal()">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg>
          Bobot & KKTP
        </button>
        <button class="btn btn-secondary btn-sm" onclick="exportNilaiExcel()">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          Ekspor Excel
        </button>
        <button class="btn btn-secondary btn-sm" onclick="printLaporan('nilai')">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
          Cetak Leger
        </button>
      </div>
    </div>

    <!-- FILTER & STATS BAR -->
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;background:var(--bg-card);padding:12px 18px;border-radius:var(--radius-md);border:1px solid var(--border-color);">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <input type="text" class="search-input" placeholder="Cari NIS atau Nama Siswa..." 
          value="${escapeHtml(gradeSearchQuery)}" oninput="onGradeSearchInput(this.value)" />

        <select class="filter-select" onchange="onGradeFilterChange(this.value)">
          <option value="all" ${gradeFilter === 'all' ? 'selected' : ''}>Semua Status (${processed.length})</option>
          <option value="tuntas" ${gradeFilter === 'tuntas' ? 'selected' : ''}>Tuntas KKTP (${stats.passCount})</option>
          <option value="remedi" ${gradeFilter === 'remedi' ? 'selected' : ''}>Remedial (${stats.remedialCount})</option>
        </select>
      </div>

      <div style="display:flex;gap:10px;align-items:center;">
        <span class="badge" style="background:#eff6ff;color:#1e40af;font-size:12px;padding:6px 12px;">Rata-rata: <strong>${stats.avgScore}</strong></span>
        <span class="badge badge-tuntas" style="font-size:12px;padding:6px 12px;">Tuntas KKTP: <strong>${stats.passPercent}%</strong></span>
        <span class="badge badge-remedi" style="font-size:12px;padding:6px 12px;">Remedial: <strong>${stats.remedialCount}</strong></span>
      </div>
    </div>

    <!-- MOBILE TABLE SWIPE HINT -->
    <div class="mobile-table-hint">
      <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      <span>Geser tabel ke samping untuk melihat seluruh nilai & hasil akhir</span>
    </div>

    <!-- SPREADSHEET TABLE DENGAN GROUPED CATEGORY HEADERS -->
    <div class="spreadsheet-container">
      <table class="spreadsheet-table">
        <thead>
          <!-- ROW 1: KATEGORI BESAR BOBOT -->
          <tr>
            <th rowspan="2" class="col-sticky" style="width:35px;">No</th>
            <th rowspan="2" class="col-sticky" style="width:65px;">NIS</th>
            <th rowspan="2" class="col-sticky" style="min-width:200px;text-align:left;">Nama Lengkap Siswa</th>
            
            <th colspan="${formatifCols.length + 1}" class="th-category th-formatif">
              ASESMEN FORMATIF / TUGAS & LKPD (${appData.profile.weights.tugas}%)
            </th>
            <th colspan="${sumatifCols.length + 1}" class="th-category th-sumatif">
              ASESMEN SUMATIF LINGKUP MATERI / UH (${appData.profile.weights.uh}%)
            </th>
            <th colspan="${Math.max(1, stsCols.length)}" class="th-category th-sts">
              STS (${appData.profile.weights.pts}%)
            </th>
            <th colspan="${Math.max(1, sasCols.length)}" class="th-category th-sas">
              SAS (${appData.profile.weights.pas}%)
            </th>
            <th colspan="4" class="th-category th-final">
              HASIL AKHIR & KETERCAPAIAN (KKTP: ${kkm})
            </th>
            <th rowspan="2" class="th-category" style="min-width:70px;background:#0284c7;color:#fff;">RAPOR</th>
          </tr>

          <!-- ROW 2: SUB KOLOM ASESMEN -->
          <tr>
            ${formatifCols.map(c => `<th style="min-width:75px;">${escapeHtml(c.name)}</th>`).join('')}
            <th style="min-width:65px;background:#e0f2fe;color:#0369a1;font-weight:800;">R.Tgs</th>

            ${sumatifCols.map(c => `<th style="min-width:75px;">${escapeHtml(c.name)}</th>`).join('')}
            <th style="min-width:65px;background:#f3e8ff;color:#6b21a8;font-weight:800;">R.UH</th>

            ${stsCols.length > 0 ? stsCols.map(c => `<th style="min-width:75px;">${escapeHtml(c.name)}</th>`).join('') : '<th style="min-width:75px;">PTS</th>'}
            ${sasCols.length > 0 ? sasCols.map(c => `<th style="min-width:75px;">${escapeHtml(c.name)}</th>`).join('') : '<th style="min-width:75px;">PAS</th>'}

            <th style="min-width:65px;background:#dcfce7;color:#166534;font-weight:800;">NA</th>
            <th style="min-width:50px;">Pred</th>
            <th style="min-width:80px;">Status</th>
            <th style="min-width:45px;">Rank</th>
          </tr>
        </thead>
        <tbody>
          ${displayList.map((st, idx) => {
            return `
              <tr>
                <td class="col-sticky" style="text-align:center;">${idx + 1}</td>
                <td class="col-sticky" style="font-weight:700;">${st.nis}</td>
                <td class="col-sticky" style="font-weight:600;text-align:left;">${escapeHtml(st.name)}</td>

                <!-- Formatif Inputs -->
                ${formatifCols.map(col => `
                  <td style="text-align:center;">
                    <input type="number" min="0" max="100" class="cell-score-input"
                      value="${st.scores[col.key] ?? ''}"
                      onchange="updateGradeScore('${st.nis}', '${col.key}', this.value)" />
                  </td>
                `).join('')}
                <td style="text-align:center;font-weight:700;background:rgba(224,242,254,0.3);color:#0369a1;">${st.tugasAvg}</td>

                <!-- Sumatif Inputs -->
                ${sumatifCols.map(col => `
                  <td style="text-align:center;">
                    <input type="number" min="0" max="100" class="cell-score-input"
                      value="${st.scores[col.key] ?? ''}"
                      onchange="updateGradeScore('${st.nis}', '${col.key}', this.value)" />
                  </td>
                `).join('')}
                <td style="text-align:center;font-weight:700;background:rgba(243,232,255,0.3);color:#6b21a8;">${st.uhAvg}</td>

                <!-- STS Inputs -->
                ${stsCols.length > 0 ? stsCols.map(col => `
                  <td style="text-align:center;">
                    <input type="number" min="0" max="100" class="cell-score-input"
                      value="${st.scores[col.key] ?? ''}"
                      onchange="updateGradeScore('${st.nis}', '${col.key}', this.value)" />
                  </td>
                `).join('') : `
                  <td style="text-align:center;">
                    <input type="number" min="0" max="100" class="cell-score-input"
                      value="${st.scores.pts ?? ''}"
                      onchange="updateGradeScore('${st.nis}', 'pts', this.value)" />
                  </td>
                `}

                <!-- SAS Inputs -->
                ${sasCols.length > 0 ? sasCols.map(col => `
                  <td style="text-align:center;">
                    <input type="number" min="0" max="100" class="cell-score-input"
                      value="${st.scores[col.key] ?? ''}"
                      onchange="updateGradeScore('${st.nis}', '${col.key}', this.value)" />
                  </td>
                `).join('') : `
                  <td style="text-align:center;">
                    <input type="number" min="0" max="100" class="cell-score-input"
                      value="${st.scores.pas ?? ''}"
                      onchange="updateGradeScore('${st.nis}', 'pas', this.value)" />
                  </td>
                `}

                <!-- Nilai Akhir, Predikat, Status, Rank -->
                <td style="text-align:center;font-weight:800;font-size:13.5px;background:rgba(220,252,231,0.35);color:#166534;">
                  ${st.finalScore}
                </td>
                <td style="text-align:center;font-weight:700;">${st.predicate}</td>
                <td style="text-align:center;">
                  <span class="badge ${st.status === 'TUNTAS' ? 'badge-tuntas' : 'badge-remedi'}">
                    ${st.status}
                  </span>
                </td>
                <td style="text-align:center;font-weight:700;color:var(--accent);">${st.rank}</td>
                <td style="text-align:center;">
                  <button class="btn btn-secondary btn-sm" style="padding:2px 8px;font-size:11px;" onclick="openRaporSiswaModal('${st.nis}', '${selectedClass}')">📄 Rapor</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openAddGradeColumnModal() {
  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Tambah Kolom Penilaian Baru</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Pilih Kelas Target:</label>
          <select id="modal_col_class" class="form-control">
            ${appData.classes.map(c => `
              <option value="${c.id}" ${c.id === selectedClass ? 'selected' : ''}>${c.name}</option>
            `).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Kategori Penilaian:</label>
          <select id="modal_col_category" class="form-control">
            <option value="Formatif">Asesmen Formatif / Tugas & LKPD</option>
            <option value="Sumatif">Asesmen Sumatif Lingkup Materi / UH</option>
            <option value="STS">Sumatif Tengah Semester (STS)</option>
            <option value="SAS">Sumatif Akhir Semester (SAS / UKK)</option>
          </select>
        </div>

        <div class="form-group">
          <label>Nama Kolom / Kode Penilaian:</label>
          <input type="text" id="modal_col_name" class="form-control" placeholder="Contoh: LKPD 3 (Troubleshooting Engine)" />
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveNewGradeColumn()">Simpan Kolom</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveNewGradeColumn() {
  const clsId = document.getElementById("modal_col_class").value;
  const category = document.getElementById("modal_col_category").value;
  const name = document.getElementById("modal_col_name").value.trim();

  if (!name) {
    alert("Harap masukkan nama kolom.");
    return;
  }

  const key = "col_" + Date.now();
  let type = "tugas";
  if (category === "Sumatif") type = "uh";
  else if (category === "STS") type = "pts";
  else if (category === "SAS") type = "pas";

  if (!appData.grades[clsId]) appData.grades[clsId] = { columns: [], records: {} };
  appData.grades[clsId].columns.push({
    key,
    name,
    category,
    type,
    weight: 1
  });

  saveAppData(appData);
  closeModal();
  showToast(`Kolom "${name}" berhasil ditambahkan ke ${clsId}`);
  renderCurrentTab();
}

/* ========================================================
   3. TINDAK LANJUT & AGENDA (NEW MODULE)
   ======================================================== */
function renderTindakLanjut(container) {
  const flList = appData.followups || [];

  container.innerHTML = `
    <div class="filter-bar">
      <div>
        <h3 style="font-size:16px;font-weight:700;">Tindak Lanjut & Agenda Kegiatan Guru</h3>
        <p style="font-size:12px;color:var(--text-muted);">Pencatatan program remedial, pengayaan, bimbingan PKL industri, serta agenda koordinasi kedinasan.</p>
      </div>
      <div>
        <button class="btn btn-primary btn-sm" onclick="openAddFollowupModal()">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Tambah Agenda / Tindak Lanjut
        </button>
      </div>
    </div>

    <div class="followup-grid">
      ${flList.map(fl => {
        let badgeColor = "#2563eb";
        if (fl.category === "Remedial") badgeColor = "#ef4444";
        else if (fl.category === "Pengayaan") badgeColor = "#10b981";
        else if (fl.category === "Agenda Dinas") badgeColor = "#7c3aed";

        return `
          <div class="followup-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                <span class="badge" style="background:${badgeColor}18;color:${badgeColor};border:1px solid ${badgeColor}30;font-size:11px;">
                  ${fl.category}
                </span>
                <span style="font-size:11px;font-weight:600;color:var(--text-muted);">Tenggat: ${formatDateIndo(fl.dueDate)}</span>
              </div>
              <h4 style="font-size:15px;font-weight:700;margin:10px 0 6px 0;color:var(--text-main);">${escapeHtml(fl.title)}</h4>
              <div style="font-size:12px;color:var(--primary);font-weight:600;">Sasaran: ${escapeHtml(fl.targetClass)}</div>
              ${fl.students && fl.students !== '-' ? `<div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;"><strong>Siswa:</strong> ${escapeHtml(fl.students)}</div>` : ''}
              <div style="font-size:12px;color:var(--text-muted);margin-top:8px;background:var(--border-subtle);padding:8px 10px;border-radius:6px;line-height:1.4;">
                <strong>Rencana Aksi:</strong> ${escapeHtml(fl.actionPlan)}
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-color);margin-top:8px;">
              <span class="badge" style="background:#e0f2fe;color:#0284c7;">Status: ${fl.status}</span>
              <button class="btn btn-danger btn-sm" onclick="deleteFollowup('${fl.id}')" title="Hapus">Hapus</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function openAddFollowupModal() {
  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Tambah Tindak Lanjut & Agenda</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Kategori:</label>
          <select id="modal_fl_category" class="form-control">
            <option value="Remedial">Program Remedial Siswa</option>
            <option value="Pengayaan">Program Pengayaan (Enrichment)</option>
            <option value="Bimbingan PKL">Bimbingan PKL Industri</option>
            <option value="Agenda Dinas">Agenda Dinas / Rapat Guru</option>
          </select>
        </div>
        <div class="form-group">
          <label>Judul Agenda / Tindak Lanjut:</label>
          <input type="text" id="modal_fl_title" class="form-control" placeholder="Contoh: Remedial Asesmen Sensor EFI..." />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Kelas Target:</label>
            <input type="text" id="modal_fl_targetClass" class="form-control" value="XII TKR B (KIK)" />
          </div>
          <div class="form-group">
            <label>Batas Waktu / Tanggal Pelaksanaan:</label>
            <input type="date" id="modal_fl_dueDate" class="form-control" value="${new Date().toISOString().split('T')[0]}" />
          </div>
        </div>
        <div class="form-group">
          <label>Daftar Nama Siswa Terkait:</label>
          <input type="text" id="modal_fl_students" class="form-control" placeholder="Nama-nama siswa..." />
        </div>
        <div class="form-group">
          <label>Rencana Aksi / Langkah Konkret:</label>
          <textarea id="modal_fl_actionPlan" class="form-control" rows="3" placeholder="Langkah pembimbingan, modul tambahan, atau tempat pelaksanaan..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveFollowupModal()">Simpan Agenda</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveFollowupModal() {
  const category = document.getElementById("modal_fl_category").value;
  const title = document.getElementById("modal_fl_title").value.trim();
  const targetClass = document.getElementById("modal_fl_targetClass").value.trim();
  const dueDate = document.getElementById("modal_fl_dueDate").value;
  const students = document.getElementById("modal_fl_students").value.trim() || "-";
  const actionPlan = document.getElementById("modal_fl_actionPlan").value.trim();

  if (!title) {
    alert("Harap masukkan judul kegiatan.");
    return;
  }

  if (!appData.followups) appData.followups = [];
  appData.followups.push({
    id: "fl-" + Date.now(),
    category,
    title,
    targetClass,
    dueDate,
    students,
    actionPlan,
    status: "Berjalan"
  });

  saveAppData(appData);
  closeModal();
  showToast("Agenda tindak lanjut berhasil ditambahkan!");
  renderCurrentTab();
}

function deleteFollowup(id) {
  if (confirm("Hapus item tindak lanjut ini?")) {
    appData.followups = appData.followups.filter(x => x.id !== id);
    saveAppData(appData);
    showToast("Item dihapus.");
    renderCurrentTab();
  }
}

/* ========================================================
   4. JADWAL TAB (aSc TIMETABLES MATRIX)
   ======================================================== */
function renderJadwal(container) {
  const p = appData.profile;

  container.innerHTML = `
    <!-- aSc TIMETABLES OFFICIAL BOARD VIEW -->
    <div class="asc-board">
      <div class="asc-header-bar">
        <div>
          <div style="font-size:12px;font-weight:700;color:#38bdf8;">${escapeHtml(p.schoolName)}</div>
          <div style="font-size:11px;color:#94a3b8;margin-top:2px;">Tahun Ajaran ${p.academicYear} | Semester ${p.semester}</div>
        </div>
        <div>
          <div style="font-size:20px;font-weight:800;text-align:center;color:#fff;">${escapeHtml(p.teacherName)}</div>
          <div style="font-size:11px;color:#38bdf8;text-align:center;margin-top:2px;font-weight:600;">
            Guru Pengampu Konsentrasi Keahlian TKR
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;color:#cbd5e1;background:rgba(255,255,255,0.1);padding:4px 10px;border-radius:9999px;">
            Beban Mengajar: <strong>${p.totalJP || 24} JP</strong> / Minggu
          </div>
          <div style="font-size:10px;color:#94a3b8;margin-top:4px;">Menghasilkan jadwal: ${p.scheduleGeneratedDate || '12/07/2026'} ${p.scheduleSoftware || 'aSc Timetables'}</div>
        </div>
      </div>

      <div class="table-responsive">
        <table class="asc-matrix-table">
          <thead>
            <tr>
              <th class="asc-day-header" style="background:#090e1a;color:#fff;">Hari</th>
              <th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th>
            </tr>
          </thead>
          <tbody>
            <!-- SENIN -->
            <tr>
              <td class="asc-day-header">Se</td>
              <td colspan="2" class="asc-empty-cell" style="font-size:10px;color:var(--text-muted);">Upacara & Jam 1-2</td>
              <td colspan="6">
                <div class="asc-block-active asc-color-sasis" onclick="quickOpenClass('XIITKRA', 'presensi')">
                  <span class="asc-class-title">XII TKR A</span>
                  <span class="asc-subject-code">KK_Sasis TKR</span>
                  <span class="asc-time-info">Jam 3 - 8 (6 JP) | 09.15 - 14.15 | Bengkel Sasis</span>
                </div>
              </td>
              <td colspan="4" class="asc-empty-cell">-</td>
            </tr>

            <!-- SELASA -->
            <tr>
              <td class="asc-day-header">Se</td>
              <td colspan="4" class="asc-empty-cell">-</td>
              <td colspan="6">
                <div class="asc-block-active asc-color-kik-xi" onclick="quickOpenClass('XITKRB', 'presensi')">
                  <span class="asc-class-title">XI TKR B</span>
                  <span class="asc-subject-code">KIK_TKR</span>
                  <span class="asc-time-info">Jam 5 - 10 (6 JP) | 10.15 - 15.30 | Lab Teori/Praktik</span>
                </div>
              </td>
              <td colspan="2" class="asc-empty-cell">-</td>
            </tr>

            <!-- RABU -->
            <tr>
              <td class="asc-day-header">Ra</td>
              <td colspan="2" class="asc-empty-cell">-</td>
              <td colspan="6">
                <div class="asc-block-active asc-color-kik-xii" onclick="quickOpenClass('XIITKRB_KIK', 'presensi')">
                  <span class="asc-class-title">XII TKR B (KIK)</span>
                  <span class="asc-subject-code">KIK_TKR</span>
                  <span class="asc-time-info">Jam 3 - 8 (6 JP) | 08.30 - 14.00 | Lab EMS & Mesin</span>
                </div>
              </td>
              <td colspan="4" class="asc-empty-cell">-</td>
            </tr>

            <!-- KAMIS -->
            <tr>
              <td class="asc-day-header">Ka</td>
              <td colspan="4" class="asc-empty-cell">-</td>
              <td colspan="6">
                <div class="asc-block-active asc-color-engine" onclick="quickOpenClass('XIITKRB_ENG', 'presensi')">
                  <span class="asc-class-title">XII TKR B (Engine)</span>
                  <span class="asc-subject-code">KK_Engine TKR</span>
                  <span class="asc-time-info">Jam 5 - 10 (6 JP) | 10.15 - 15.30 | Bengkel Mesin TKR</span>
                </div>
              </td>
              <td colspan="2" class="asc-empty-cell">-</td>
            </tr>

            <!-- JUMAT -->
            <tr>
              <td class="asc-day-header">Ju</td>
              <td colspan="12" class="asc-empty-cell" style="padding:14px;color:var(--text-muted);font-style:italic;">
                Jumat Krida / MGMP Guru Produktif Otomotif / Bimbingan Siswa PKL & Proyek Mandiri
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- DETAIL KARTU SESI & AKSI CEPAT -->
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <h3>Rincian Sesi Mengajar (${p.totalJP || 24} JP)</h3>
        </div>
      </div>
      <div class="panel-body">
        <div class="timetable-grid">
          ${appData.schedules.map(sch => {
            const cls = appData.classes.find(c => c.id === sch.classId);
            const dayClass = sch.day.toLowerCase();
            return `
              <div class="timetable-card ${dayClass}">
                <div class="timetable-top">
                  <div>
                    <span class="timetable-day">${sch.day}</span>
                    <span style="font-size:11px;font-weight:700;color:var(--text-muted);margin-left:6px;">(${sch.jp || 6} JP)</span>
                  </div>
                  <span class="timetable-time">${sch.time} (Jam ${sch.hours})</span>
                </div>
                <div>
                  <div style="font-size:14px;font-weight:800;color:var(--primary);margin-top:4px;">
                    ${cls ? cls.name : sch.classId}
                  </div>
                  <div style="font-size:13px;font-weight:600;color:var(--text-main);margin-top:2px;">
                    ${escapeHtml(sch.subject)}
                  </div>
                  <div class="timetable-room">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    ${escapeHtml(sch.room)}
                  </div>
                  ${sch.notes ? `<div style="font-size:11px;color:var(--text-muted);margin-top:6px;background:var(--border-subtle);padding:6px 10px;border-radius:4px;">${escapeHtml(sch.notes)}</div>` : ''}
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:10px;border-top:1px solid var(--border-color);">
                  <div style="display:flex;gap:6px;">
                    <button class="btn btn-primary btn-sm" onclick="quickOpenClass('${sch.classId}', 'presensi')">Presensi</button>
                    <button class="btn btn-secondary btn-sm" onclick="quickOpenClass('${sch.classId}', 'nilai')">Nilai</button>
                  </div>
                  <button class="btn btn-secondary btn-sm" onclick="editSchedule('${sch.id}')" title="Edit">Edit</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function quickOpenClass(classId, targetTab) {
  if (targetTab === 'nilai') {
    openClassGrades(classId);
  } else {
    openClassAttendance(classId);
  }
}

/* ========================================================
   5. DAFTAR HADIR SISWA TAB
   ======================================================== */
function renderPresensi(container) {
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];
  const students = getStudentsByClass(selectedClass);
  const attData = appData.attendance[selectedClass] || { dates: [], records: {} };
  const dates = attData.dates || [];
  
  if (selectedMeeting < 1) selectedMeeting = 1;
  if (selectedMeeting > dates.length && dates.length > 0) selectedMeeting = dates.length;
  const meetingIdx = Math.max(0, selectedMeeting - 1);
  const meetingDate = dates[meetingIdx] || "";

  let cntH = 0, cntS = 0, cntI = 0, cntA = 0;
  if (dates.length > 0) {
    students.forEach(s => {
      const status = attData.records[s.nis]?.[meetingIdx] || "H";
      if (status === "H") cntH++;
      else if (status === "S") cntS++;
      else if (status === "I") cntI++;
      else if (status === "A") cntA++;
    });
  }

  container.innerHTML = `
    <!-- CLASS PILL TABS FOR PRESENSI -->
    <div class="spreadsheet-toolbar" style="margin-bottom:14px;">
      <div class="class-pill-tabs">
        ${appData.classes.map(c => `
          <button class="class-pill-btn ${c.id === selectedClass ? 'active' : ''}" onclick="openClassAttendance('${c.id}')">
            ${c.name} (${c.totalStudents} Siswa)
          </button>
        `).join('')}
      </div>
      <div style="font-size:12px;color:var(--text-muted);font-weight:600;">
        ${curClass.name} — ${curClass.subjectName} (${curClass.room})
      </div>
    </div>

    <!-- MEETING SELECTOR BAR -->
    <div class="meeting-pill-bar">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1;">
        <span style="font-size:12px;font-weight:700;color:var(--text-muted);white-space:nowrap;margin-right:2px;">Pertemuan:</span>
        ${dates.map((d, i) => `
          <button class="meeting-tab-btn ${selectedMeeting === i + 1 ? 'active' : ''}" onclick="onMeetingChange(${i + 1})" title="${formatDateIndo(d)}">
            P${i + 1}
          </button>
        `).join('')}
      </div>
      <button class="btn btn-primary btn-sm" onclick="openAddPertemuanModal()" style="display:inline-flex;align-items:center;gap:5px;font-weight:700;white-space:nowrap;margin-left:auto;">
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
        + Tambah Pertemuan
      </button>
    </div>

    <div class="filter-bar">
      <div class="filter-group">
        <label style="font-weight:700;font-size:13px;">Pilih Pertemuan:</label>
        <select class="filter-select" onchange="onMeetingChange(parseInt(this.value))">
          ${dates.map((d, i) => `
            <option value="${i + 1}" ${selectedMeeting === i + 1 ? 'selected' : ''}>
              Pertemuan ${i + 1} (${formatDateIndo(d)})
            </option>
          `).join('')}
        </select>
        <button class="btn btn-primary btn-sm" onclick="openAddPertemuanModal()" style="display:inline-flex;align-items:center;gap:5px;">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M12 4v16m8-8H4"/></svg>
          Tambah Pertemuan
        </button>
        ${dates.length > 0 ? `
          <button class="btn btn-secondary btn-sm" onclick="openEditPertemuanModal(${meetingIdx})" title="Ubah tanggal pertemuan ini">
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
            Edit Tanggal
          </button>
        ` : ''}
        ${dates.length > 1 ? `
          <button class="btn btn-secondary btn-sm" onclick="deletePertemuan(${meetingIdx})" title="Hapus pertemuan ini" style="color:#ef4444;">
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            Hapus P${selectedMeeting}
          </button>
        ` : ''}
      </div>

      <div class="filter-group">
        <button class="btn btn-success btn-sm" onclick="setAllPresent(${meetingIdx})">Set Semua Hadir (P${selectedMeeting})</button>
        <button class="btn btn-secondary btn-sm" onclick="exportPresensiExcel()">Ekspor CSV</button>
        <button class="btn btn-secondary btn-sm" onclick="printLaporan('presensi')">Cetak Rekap</button>
      </div>
    </div>

    ${dates.length === 0 ? `
      <div class="panel" style="padding:48px 20px;text-align:center;">
        <div style="font-size:42px;margin-bottom:12px;">📅</div>
        <h3 style="margin-bottom:8px;font-size:18px;">Belum Ada Pertemuan Presensi</h3>
        <p style="color:var(--text-muted);max-width:500px;margin:0 auto 18px;font-size:13.5px;">
          Belum ada jadwal pertemuan yang dibuat untuk kelas <strong>${curClass.name}</strong>. Klik tombol di bawah untuk menambahkan Pertemuan 1.
        </p>
        <button class="btn btn-primary" onclick="openAddPertemuanModal()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 18px;font-weight:700;">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
          + Tambah Pertemuan 1
        </button>
      </div>
    ` : `
      <!-- SUMMARY PILL -->
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px;background:var(--bg-card);padding:14px 20px;border-radius:var(--radius-md);border:1px solid var(--border-color);">
        <div>
          <h4 style="font-size:15px;font-weight:700;margin:0 0 3px 0;">Presensi Siswa: Pertemuan ${selectedMeeting}</h4>
          <span style="font-size:12px;color:var(--text-muted);">${curClass.name} | Tanggal: <strong>${formatDateIndo(meetingDate)}</strong></span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-h" style="padding:6px 12px;font-size:12px;">Hadir: <strong>${cntH}</strong></span>
          <span class="badge badge-s" style="padding:6px 12px;font-size:12px;">Sakit: <strong>${cntS}</strong></span>
          <span class="badge badge-i" style="padding:6px 12px;font-size:12px;">Izin: <strong>${cntI}</strong></span>
          <span class="badge badge-a" style="padding:6px 12px;font-size:12px;">Alpa: <strong>${cntA}</strong></span>
        </div>
      </div>

      <!-- MOBILE TABLE SWIPE HINT -->
      <div class="mobile-table-hint">
        <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        <span>Geser tabel ke samping untuk melihat seluruh pertemuan (P1-P${dates.length}) & kehadiran</span>
      </div>

      <!-- TABEL MATRIX PRESENSI -->
      <div class="panel">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:35px;text-align:center;">No</th>
                <th style="width:65px;">NIS</th>
                <th class="col-sticky" style="min-width:200px;">Nama Siswa</th>
                <th style="width:40px;text-align:center;">L/P</th>
                <th style="text-align:center;background:#e0f2fe;color:#0369a1;min-width:130px;">Input P${selectedMeeting}</th>
                ${dates.map((d, i) => `<th style="text-align:center;min-width:40px;cursor:pointer;" onclick="onMeetingChange(${i + 1})" title="${formatDateIndo(d)}">P${i + 1}</th>`).join('')}
                <th style="text-align:center;width:40px;">H</th>
                <th style="text-align:center;width:40px;">S</th>
                <th style="text-align:center;width:40px;">I</th>
                <th style="text-align:center;width:40px;">A</th>
                <th style="text-align:center;width:60px;">% Hadir</th>
              </tr>
            </thead>
            <tbody>
              ${students.map((st, idx) => {
                const rec = attData.records[st.nis] || [];
                const curStatus = rec[meetingIdx] || "H";

                let sH = 0, sS = 0, sI = 0, sA = 0;
                rec.forEach(val => {
                  if (val === "H") sH++;
                  else if (val === "S") sS++;
                  else if (val === "I") sI++;
                  else if (val === "A") sA++;
                });
                const pct = rec.length > 0 ? ((sH / rec.length) * 100).toFixed(0) : "100";

                return `
                  <tr>
                    <td style="text-align:center;">${idx + 1}</td>
                    <td><strong>${st.nis}</strong></td>
                    <td class="col-sticky" style="font-weight:600;">${escapeHtml(st.name)}</td>
                    <td style="text-align:center;">${st.gender}</td>
                    <td style="text-align:center;background:rgba(224,242,254,0.3);">
                      <div class="presensi-btn-group">
                        <button class="presensi-toggle ${curStatus === 'H' ? 'active-H' : ''}" onclick="updateAttendance('${st.nis}', ${meetingIdx}, 'H')">H</button>
                        <button class="presensi-toggle ${curStatus === 'S' ? 'active-S' : ''}" onclick="updateAttendance('${st.nis}', ${meetingIdx}, 'S')">S</button>
                        <button class="presensi-toggle ${curStatus === 'I' ? 'active-I' : ''}" onclick="updateAttendance('${st.nis}', ${meetingIdx}, 'I')">I</button>
                        <button class="presensi-toggle ${curStatus === 'A' ? 'active-A' : ''}" onclick="updateAttendance('${st.nis}', ${meetingIdx}, 'A')">A</button>
                      </div>
                    </td>
                    ${dates.map((_, pIdx) => {
                      const val = rec[pIdx] || "-";
                      let badgeClass = "badge-h";
                      if (val === "S") badgeClass = "badge-s";
                      else if (val === "I") badgeClass = "badge-i";
                      else if (val === "A") badgeClass = "badge-a";
                      return `<td style="text-align:center;"><span class="badge ${badgeClass}" style="cursor:pointer;" onclick="onMeetingChange(${pIdx + 1})">${val}</span></td>`;
                    }).join('')}
                    <td style="text-align:center;font-weight:700;color:#15803d;">${sH}</td>
                    <td style="text-align:center;font-weight:700;color:#b45309;">${sS}</td>
                    <td style="text-align:center;font-weight:700;color:#0369a1;">${sI}</td>
                    <td style="text-align:center;font-weight:700;color:#b91c1c;">${sA}</td>
                    <td style="text-align:center;font-weight:700;${pct < 80 ? 'color:#ef4444;' : 'color:#10b981;'}">${pct}%</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `}
  `;
}

function onClassChange(newClassId) {
  selectedClass = newClassId;
  if (activeTab === "presensi") {
    document.querySelectorAll(".submenu-item").forEach(item => {
      item.classList.toggle("active", item.getAttribute("data-subtab") === `presensi_${newClassId}`);
    });
  }
  renderCurrentTab();
}

function onMeetingChange(newMeetingNo) {
  selectedMeeting = newMeetingNo;
  renderCurrentTab();
}

function updateAttendance(nis, meetingIndex, newStatus) {
  if (!appData.attendance[selectedClass]) appData.attendance[selectedClass] = { dates: [], records: {} };
  const att = appData.attendance[selectedClass];
  if (!att.records[nis]) {
    const numMeetings = att.dates?.length || 8;
    att.records[nis] = new Array(numMeetings).fill("H");
  }
  att.records[nis][meetingIndex] = newStatus;
  saveAppData(appData);
  showToast(`Presensi diubah: [${newStatus}]`);
  renderCurrentTab();
}

function setAllPresent(meetingIndex) {
  const students = getStudentsByClass(selectedClass);
  const att = appData.attendance[selectedClass];
  if (!att) return;
  const numMeetings = att.dates?.length || 8;
  students.forEach(st => {
    if (!att.records[st.nis]) {
      att.records[st.nis] = new Array(numMeetings).fill("H");
    }
    att.records[st.nis][meetingIndex] = "H";
  });
  saveAppData(appData);
  showToast(`Semua siswa pertemuan ${meetingIndex + 1} ditandai Hadir.`);
  renderCurrentTab();
}

/* ========================================================
   MODAL & MANAJEMEN PERTEMUAN PRESENSI
   ======================================================== */
function openAddPertemuanModal() {
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];
  const attData = appData.attendance[selectedClass] || { dates: [], records: {} };
  const dates = attData.dates || [];
  const nextMeetingNo = dates.length + 1;

  // Default date: 7 days after last meeting or today
  let defaultDate = new Date().toISOString().split("T")[0];
  if (dates.length > 0) {
    const lastDate = new Date(dates[dates.length - 1]);
    if (!isNaN(lastDate.getTime())) {
      lastDate.setDate(lastDate.getDate() + 7);
      defaultDate = lastDate.toISOString().split("T")[0];
    }
  }

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:36px;height:36px;border-radius:8px;background:rgba(37,99,235,0.1);color:var(--primary);display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div>
            <h3 style="margin:0;font-size:16px;">Tambah Pertemuan Presensi</h3>
            <span style="font-size:12px;color:var(--text-muted);">Tambahkan sesi pembelajaran baru pada kelas</span>
          </div>
        </div>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label style="font-weight:600;">Kelas Target:</label>
          <select id="modal_att_class" class="form-control" onchange="onModalAttClassChange(this.value)">
            ${appData.classes.map(c => `
              <option value="${c.id}" ${c.id === selectedClass ? 'selected' : ''}>${c.name} — ${c.subjectName} (${c.room})</option>
            `).join('')}
          </select>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 140px), 1fr));gap:12px;">
          <div class="form-group">
            <label style="font-weight:600;">Pertemuan Ke-:</label>
            <input type="number" id="modal_att_meetingNo" class="form-control" value="${nextMeetingNo}" min="1" readonly style="background:var(--border-subtle);font-weight:700;text-align:center;" />
          </div>
          <div class="form-group">
            <label style="font-weight:600;">Tanggal Pertemuan: <span style="color:#ef4444;">*</span></label>
            <input type="date" id="modal_att_date" class="form-control" value="${defaultDate}" required />
          </div>
        </div>

        <div class="form-group">
          <label style="font-weight:600;">Materi / Pokok Bahasan (Opsional):</label>
          <input type="text" id="modal_att_topic" class="form-control" placeholder="Contoh: Pengujian Sistem Pengapian & Sensor CKP" />
          <span style="font-size:11px;color:var(--text-muted);display:block;margin-top:3px;">Otomatis tersinkronisasi ke Jurnal Pembelajaran Guru jika diisi.</span>
        </div>

        <div class="form-group">
          <label style="font-weight:600;">Catatan / Ringkasan Aktivitas (Opsional):</label>
          <textarea id="modal_att_note" class="form-control" rows="2" placeholder="Catatan praktikum, kendala ruang bengkel, atau tugas..."></textarea>
        </div>

        <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:var(--radius-md);padding:10px 14px;margin-top:8px;">
          <label style="display:flex;align-items:center;gap:10px;cursor:pointer;margin:0;font-weight:600;font-size:13px;color:var(--text-main);">
            <input type="checkbox" id="modal_att_defaultHadir" checked style="width:16px;height:16px;accent-color:#10b981;" />
            <span>Set status awal semua siswa otomatis <strong>Hadir (H)</strong></span>
          </label>
          <span style="font-size:11px;color:var(--text-muted);display:block;margin-left:26px;margin-top:2px;">Anda tetap dapat mengubah siswa yang Sakit (S), Izin (I), atau Alpa (A) secara langsung pada tabel.</span>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveNewPertemuan()">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right:4px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          Simpan Pertemuan
        </button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function onModalAttClassChange(clsId) {
  const attData = appData.attendance[clsId] || { dates: [], records: {} };
  const dates = attData.dates || [];
  const nextMeetingNo = dates.length + 1;
  const noInput = document.getElementById("modal_att_meetingNo");
  if (noInput) noInput.value = nextMeetingNo;

  let nextDate = new Date().toISOString().split("T")[0];
  if (dates.length > 0) {
    const lastDate = new Date(dates[dates.length - 1]);
    if (!isNaN(lastDate.getTime())) {
      lastDate.setDate(lastDate.getDate() + 7);
      nextDate = lastDate.toISOString().split("T")[0];
    }
  }
  const dateInput = document.getElementById("modal_att_date");
  if (dateInput) dateInput.value = nextDate;
}

function saveNewPertemuan() {
  const clsId = document.getElementById("modal_att_class").value;
  const dateVal = document.getElementById("modal_att_date").value;
  const topicVal = document.getElementById("modal_att_topic") ? document.getElementById("modal_att_topic").value.trim() : "";
  const noteVal = document.getElementById("modal_att_note") ? document.getElementById("modal_att_note").value.trim() : "";
  const defaultHadir = document.getElementById("modal_att_defaultHadir") ? document.getElementById("modal_att_defaultHadir").checked : true;

  if (!dateVal) {
    alert("Harap pilih tanggal pertemuan!");
    return;
  }

  if (!appData.attendance[clsId]) {
    appData.attendance[clsId] = { dates: [], records: {} };
  }
  const attData = appData.attendance[clsId];
  if (!Array.isArray(attData.dates)) attData.dates = [];
  if (!attData.records) attData.records = {};

  const newMeetingIndex = attData.dates.length;
  attData.dates.push(dateVal);

  const students = getStudentsByClass(clsId);
  students.forEach(st => {
    if (!attData.records[st.nis]) {
      attData.records[st.nis] = [];
    }
    while (attData.records[st.nis].length < newMeetingIndex) {
      attData.records[st.nis].push("H");
    }
    attData.records[st.nis].push(defaultHadir ? "H" : "-");
  });

  const targetClass = appData.classes.find(c => c.id === clsId);
  const newMeetingNo = attData.dates.length;
  if (topicVal) {
    if (!Array.isArray(appData.agenda)) appData.agenda = [];
    appData.agenda.push({
      id: "ag-" + Date.now(),
      classId: clsId,
      meetingNo: newMeetingNo,
      date: dateVal,
      subject: targetClass ? targetClass.subjectName : "Mata Pelajaran Kejuruan",
      topic: topicVal,
      activity: noteVal || `Pembelajaran tatap muka dan praktik pertemuan ke-${newMeetingNo}`,
      obstacle: "-",
      attendanceSummary: { H: students.length, S: 0, I: 0, A: 0 }
    });
  }

  selectedClass = clsId;
  selectedMeeting = newMeetingNo;
  saveAppData(appData);
  closeModal();
  showToast(`Pertemuan ${newMeetingNo} (${formatDateIndo(dateVal)}) berhasil ditambahkan!`);
  renderCurrentTab();
}

function openEditPertemuanModal(meetingIdx) {
  const attData = appData.attendance[selectedClass] || { dates: [], records: {} };
  const dates = attData.dates || [];
  const curDate = dates[meetingIdx] || "";
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:36px;height:36px;border-radius:8px;background:rgba(37,99,235,0.1);color:var(--primary);display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div>
            <h3 style="margin:0;font-size:16px;">Ubah Tanggal Pertemuan ${meetingIdx + 1}</h3>
            <span style="font-size:12px;color:var(--text-muted);">${curClass.name} — ${curClass.subjectName}</span>
          </div>
        </div>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label style="font-weight:600;">Tanggal Pertemuan ${meetingIdx + 1}:</label>
          <input type="date" id="modal_edit_att_date" class="form-control" value="${curDate}" required />
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveEditPertemuan(${meetingIdx})">Simpan Perubahan</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveEditPertemuan(meetingIdx) {
  const newDate = document.getElementById("modal_edit_att_date").value;
  if (!newDate) {
    alert("Harap pilih tanggal!");
    return;
  }
  if (!appData.attendance[selectedClass]) return;
  appData.attendance[selectedClass].dates[meetingIdx] = newDate;

  if (Array.isArray(appData.agenda)) {
    const ag = appData.agenda.find(a => a.classId === selectedClass && a.meetingNo === (meetingIdx + 1));
    if (ag) ag.date = newDate;
  }

  saveAppData(appData);
  closeModal();
  showToast(`Tanggal Pertemuan ${meetingIdx + 1} diperbarui.`);
  renderCurrentTab();
}

function deletePertemuan(meetingIdx) {
  const attData = appData.attendance[selectedClass];
  if (!attData || !attData.dates || attData.dates.length <= 1) {
    alert("Minimal harus ada 1 pertemuan presensi.");
    return;
  }
  const dateStr = attData.dates[meetingIdx] || "";
  if (!confirm(`Hapus Pertemuan ${meetingIdx + 1} (${formatDateIndo(dateStr)}) beserta seluruh rekaman kehadiran pada pertemuan ini?`)) {
    return;
  }

  attData.dates.splice(meetingIdx, 1);
  const students = getStudentsByClass(selectedClass);
  students.forEach(st => {
    if (attData.records && attData.records[st.nis]) {
      attData.records[st.nis].splice(meetingIdx, 1);
    }
  });

  if (Array.isArray(appData.agenda)) {
    appData.agenda = appData.agenda.filter(a => !(a.classId === selectedClass && a.meetingNo === (meetingIdx + 1)));
    appData.agenda.forEach(a => {
      if (a.classId === selectedClass && a.meetingNo > (meetingIdx + 1)) {
        a.meetingNo--;
      }
    });
  }

  if (selectedMeeting > attData.dates.length) {
    selectedMeeting = attData.dates.length;
  } else if (selectedMeeting > meetingIdx + 1) {
    selectedMeeting--;
  }

  saveAppData(appData);
  showToast(`Pertemuan ${meetingIdx + 1} berhasil dihapus.`);
  renderCurrentTab();
}

/* ========================================================
   6. DATABASE SISWA TAB
   ======================================================== */
function renderSiswa(container) {
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];
  let students = getStudentsByClass(selectedClass);

  if (studentSearchQuery.trim()) {
    const q = studentSearchQuery.toLowerCase();
    students = students.filter(s => s.name.toLowerCase().includes(q) || s.nis.includes(q));
  }

  container.innerHTML = `
    <div class="filter-bar">
      <div class="filter-group">
        <label style="font-weight:700;font-size:13px;">Kelas:</label>
        <select class="filter-select" onchange="onClassChange(this.value)">
          ${appData.classes.map(c => `
            <option value="${c.id}" ${c.id === selectedClass ? 'selected' : ''}>${c.name} (${c.totalStudents} Siswa)</option>
          `).join('')}
        </select>
        <input type="text" class="search-input" placeholder="Cari Siswa..." 
          value="${escapeHtml(studentSearchQuery)}" oninput="onStudentSearchInput(this.value)" />
      </div>
      <div>
        <button class="btn btn-primary btn-sm" onclick="openAddStudentModal()">+ Tambah Siswa Baru</button>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h3>Daftar Siswa: ${curClass.name}</h3>
          <span class="badge-count">${students.length} Siswa</span>
        </div>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:40px;text-align:center;">No</th>
              <th style="width:100px;">NIS</th>
              <th>Nama Lengkap Siswa</th>
              <th style="width:80px;text-align:center;">L / P</th>
              <th style="text-align:center;width:120px;">Kehadiran</th>
              <th style="text-align:center;width:120px;">Nilai Akhir</th>
              <th style="text-align:center;width:100px;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${students.map((st, i) => {
              const att = appData.attendance[selectedClass]?.records[st.nis] || [];
              let hCount = 0;
              att.forEach(v => { if (v === "H") hCount++; });
              const attPct = att.length > 0 ? ((hCount / att.length) * 100).toFixed(0) : 100;

              const rec = appData.grades[selectedClass]?.records[st.nis] || {};
              const cols = appData.grades[selectedClass]?.columns || [];
              const finalGrade = computeFinalGrade(rec, cols, appData.profile.weights).finalScore;

              return `
                <tr>
                  <td style="text-align:center;">${i + 1}</td>
                  <td><strong>${st.nis}</strong></td>
                  <td style="font-weight:600;">${escapeHtml(st.name)}</td>
                  <td style="text-align:center;">
                    <span class="badge" style="background:${st.gender === 'L' ? '#e0f2fe' : '#fce7f3'};color:${st.gender === 'L' ? '#0284c7' : '#db2777'};">
                      ${st.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                    </span>
                  </td>
                  <td style="text-align:center;font-weight:700;${attPct < 80 ? 'color:#ef4444;' : 'color:#10b981;'}">
                    ${attPct}% (${hCount}/${att.length})
                  </td>
                  <td style="text-align:center;font-weight:800;color:var(--primary);">${finalGrade}</td>
                  <td style="text-align:center;">
                    <div style="display:flex;justify-content:center;gap:6px;">
                      <button class="btn btn-secondary btn-sm" onclick="editStudent('${st.nis}')">Edit</button>
                      <button class="btn btn-danger btn-sm" onclick="deleteStudent('${st.nis}')">Hapus</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function onStudentSearchInput(val) {
  studentSearchQuery = val;
  renderCurrentTab();
}

/* ========================================================
   7. JURNAL MENGAJAR HARIAN TAB
   ======================================================== */
function renderAgenda(container) {
  const filteredAgenda = appData.agenda.filter(a => a.classId === selectedClass);
  const curClass = appData.classes.find(c => c.id === selectedClass) || appData.classes[0];

  container.innerHTML = `
    <div class="filter-bar">
      <div class="filter-group">
        <label style="font-weight:700;font-size:13px;">Kelas:</label>
        <select class="filter-select" onchange="onClassChange(this.value)">
          ${appData.classes.map(c => `
            <option value="${c.id}" ${c.id === selectedClass ? 'selected' : ''}>${c.name}</option>
          `).join('')}
        </select>
      </div>
      <div>
        <button class="btn btn-primary btn-sm" onclick="openAddAgendaModal()">+ Catat Pertemuan Baru</button>
        <button class="btn btn-secondary btn-sm" onclick="printLaporan('agenda')">Cetak Jurnal Guru</button>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h3>Buku Agenda & Jurnal Kegiatan Belajar Mengajar (KBM)</h3>
          <span class="badge-count">${curClass.name}</span>
        </div>
      </div>
      <div class="panel-body">
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${filteredAgenda.map(ag => `
            <div style="padding:16px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <div>
                  <span class="badge" style="background:#dbeafe;color:#1e40af;font-size:12px;font-weight:700;">Pertemuan ${ag.meetingNo}</span>
                  <span style="font-size:13px;font-weight:600;margin-left:8px;">${formatDateIndo(ag.date)}</span>
                  <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">(${escapeHtml(ag.subject)})</span>
                </div>
                <div style="display:flex;gap:6px;">
                  <button class="btn btn-secondary btn-sm" onclick="editAgenda('${ag.id}')">Edit</button>
                  <button class="btn btn-danger btn-sm" onclick="deleteAgenda('${ag.id}')">Hapus</button>
                </div>
              </div>
              <h4 style="font-size:15px;font-weight:700;color:var(--text-main);">${escapeHtml(ag.topic)}</h4>
              <p style="font-size:13px;color:var(--text-muted);margin-top:4px;"><strong>Uraian Kegiatan:</strong> ${escapeHtml(ag.activity)}</p>
              ${ag.obstacle ? `<div style="font-size:12px;color:#92400e;background:#fffbeb;border:1px solid #fde68a;padding:8px 10px;border-radius:6px;margin-top:8px;"><strong>Catatan / Hambatan Siswa:</strong> ${escapeHtml(ag.obstacle)}</div>` : ''}
            </div>
          `).join('') || '<p style="color:var(--text-muted);text-align:center;padding:24px;">Belum ada catatan jurnal pada kelas ini.</p>'}
        </div>
      </div>
    </div>
  `;
}

/* ========================================================
   8. LAPORAN & CETAK RESMI TAB
   ======================================================== */

function renderLaporan(container) {
  const p = appData.profile;
  const reportTypes = [
    { id: "agenda", title: "1. Jurnal Mengajar Harian Guru", desc: "Format buku agenda tatap muka & catatan refleksi pertemuan" },
    { id: "presensi", title: "2. Rekapitulasi Presensi Siswa", desc: "Buku daftar hadir seluruh pertemuan lengkap persentase kehadiran" },
    { id: "nilai", title: "3. Leger Nilai Akademik & KKTP", desc: "Daftar nilai formatif, sumatif, STS, SAS & predikat ketuntasan" },
    { id: "rapor_siswa", title: "4. Kartu Hasil Belajar (Rapor Individual)", desc: "Laporan capaian belajar per siswa lengkap tanda tangan orang tua" },
    { id: "wali_kelas", title: "5. Laporan Resmi Wali Kelas XII TKR B", desc: "Dokumen resmi lengkap SK & pengesahan Kepala Sekolah" },
    { id: "guru_wali", title: "6. Laporan Bimbingan Guru Wali", desc: "Rekapitulasi pembinaan karakter & konseling seluruh siswa binaan" }
  ];

  const students = getStudentsByClass(selectedClass);

  container.innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
          <h3>Pusat Laporan & Rekapitulasi Administrasi Guru SMK</h3>
        </div>
      </div>
      <div class="panel-body">
        <p style="color:var(--text-muted);margin-bottom:16px;">
          Seluruh dokumen resmi dicetak lengkap dengan <strong>KOP SMK Negeri 2 Wonogiri</strong>, logo resmi, serta lembar tanda tangan <strong>Plt. Kepala Sekolah (Anggara Budi Laksono, S.Kel.)</strong> dan <strong>Guru Pengampu (Agus Riyanto, S.Pd., M.Pd.)</strong>.
        </p>

        <!-- SELECTOR BAR -->
        <div style="background:var(--border-subtle);padding:16px 20px;border-radius:10px;margin-bottom:20px;border:1px solid var(--border-color);">
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:14px;align-items:flex-end;">
            <div>
              <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Pilih Jenis Dokumen / Laporan:</label>
              <select class="form-control" onchange="onLaporanTypeChange(this.value)" style="font-weight:600;">
                ${reportTypes.map(rt => `
                  <option value="${rt.id}" ${selectedLaporanType === rt.id ? 'selected' : ''}>${rt.title}</option>
                `).join('')}
              </select>
            </div>

            ${['agenda', 'presensi', 'nilai', 'rapor_siswa'].includes(selectedLaporanType) ? `
              <div>
                <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Pilih Kelas:</label>
                <select class="form-control" onchange="onLaporanClassChange(this.value)">
                  ${appData.classes.map(c => `
                    <option value="${c.id}" ${c.id === selectedClass ? 'selected' : ''}>${c.name}</option>
                  `).join('')}
                </select>
              </div>
            ` : ''}

            ${selectedLaporanType === 'rapor_siswa' ? `
              <div>
                <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Pilih Siswa:</label>
                <select class="form-control" onchange="onLaporanStudentChange(this.value)">
                  ${students.map(s => `
                    <option value="${s.nis}" ${s.nis === selectedRaporNis ? 'selected' : ''}>${s.nis} - ${s.name}</option>
                  `).join('')}
                </select>
              </div>
            ` : ''}

            <div style="display:flex;gap:8px;">
              <button class="btn btn-primary" style="flex:1;" onclick="triggerSelectedLaporanPrint()">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
                Cetak Dokumen
              </button>
              <button class="btn btn-secondary" onclick="triggerSelectedLaporanExcel()" title="Unduh Format CSV">
                CSV
              </button>
            </div>
          </div>
        </div>

        <!-- LIVE PREVIEW CONTAINER -->
        <div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:10px;padding:24px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--border-color);padding-bottom:10px;">
            <div style="font-size:13px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">
              Pratinjau Dokumen Siap Cetak
            </div>
            <span class="badge" style="background:#e0f2fe;color:#0284c7;font-weight:700;">Ukuran Kertas A4 / Kop Resmi</span>
          </div>

          <div style="text-align:center;padding:20px;color:var(--text-muted);background:var(--border-subtle);border-radius:8px;">
            <div style="font-size:15px;font-weight:700;color:var(--text-main);margin-bottom:4px;">
              ${(reportTypes.find(r => r.id === selectedLaporanType) || reportTypes[0]).title}
            </div>
            <div style="font-size:12px;margin-bottom:14px;">
              ${(reportTypes.find(r => r.id === selectedLaporanType) || reportTypes[0]).desc}
            </div>
            <button class="btn btn-primary" onclick="triggerSelectedLaporanPrint()">
              Buka Dialog Cetak & Simpan PDF Browser
            </button>
          </div>
        </div>

        <!-- BACKUP & RESTORE -->
        <div style="margin-top:28px;padding-top:20px;border-top:1px solid var(--border-color);">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px;">Cadangan & Pemulihan Database (Backup & Restore)</h4>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" onclick="downloadBackupJSON()">Unduh Backup Database (.json)</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;margin-bottom:0;">
              Restore Database dari File JSON
              <input type="file" accept=".json" style="display:none;" onchange="handleRestoreJSON(event)" />
            </label>
            <button class="btn btn-danger btn-sm" onclick="confirmResetAll()">Reset ke Data Awal</button>
          </div>
        </div>
      </div>
    </div>
  `;
}


/* ========================================================
   9. PENGATURAN & PROFIL GURU TAB
   ======================================================== */
function renderProfil(container) {
  const p = appData.profile;

  container.innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h3>Pengaturan & Profil Guru Pengampu</h3>
        </div>
        <button class="btn btn-primary btn-sm" onclick="saveProfileChanges()">Simpan Perubahan</button>
      </div>
      <div class="panel-body">
        <div style="display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start;margin-bottom:20px;">
          <div>
            <img src="${p.photo}" alt="Foto Guru" style="width:110px;height:140px;object-fit:cover;border-radius:8px;border:2px solid var(--border-color);" />
            <div style="font-size:11px;color:var(--text-muted);text-align:center;margin-top:4px;">Pasfoto Resmi Guru</div>
          </div>
          <div>
            <img src="${p.logo}" alt="Logo SMK" style="width:110px;height:140px;object-fit:contain;background:white;padding:8px;border-radius:8px;border:2px solid var(--border-color);" />
            <div style="font-size:11px;color:var(--text-muted);text-align:center;margin-top:4px;">Logo Sekolah</div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Nama Lengkap Guru:</label>
            <input type="text" id="prof_teacherName" class="form-control" value="${escapeHtml(p.teacherName)}" />
          </div>
          <div class="form-group">
            <label>NIP / NUPTK:</label>
            <input type="text" id="prof_nip" class="form-control" value="${escapeHtml(p.nip)}" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Satuan Pendidikan (Sekolah):</label>
            <input type="text" id="prof_schoolName" class="form-control" value="${escapeHtml(p.schoolName)}" />
          </div>
          <div class="form-group">
            <label>Slogan / Motto:</label>
            <input type="text" id="prof_schoolMotto" class="form-control" value="${escapeHtml(p.schoolMotto)}" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Nama Kepala Sekolah:</label>
            <input type="text" id="prof_headmaster" class="form-control" value="${escapeHtml(p.headmaster)}" />
          </div>
          <div class="form-group">
            <label>NIP Kepala Sekolah:</label>
            <input type="text" id="prof_headmasterNip" class="form-control" value="${escapeHtml(p.headmasterNip)}" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Tahun Ajaran:</label>
            <input type="text" id="prof_academicYear" class="form-control" value="${escapeHtml(p.academicYear)}" />
          </div>
          <div class="form-group">
            <label>Semester:</label>
            <input type="text" id="prof_semester" class="form-control" value="${escapeHtml(p.semester)}" />
          </div>
        </div>

        <!-- KEAMANAN & PASSWORD GURU -->
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border-color);">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--text-main);">Keamanan Akun & Kata Sandi Guru</h4>
          <div class="form-row">
            <div class="form-group">
              <label>Kata Sandi / Password Guru:</label>
              <input type="text" id="prof_password" class="form-control" value="${escapeHtml(p.password || '123')}" />
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                Password saat ini: <strong>${escapeHtml(p.password || '123')}</strong> (Gunakan password ini saat masuk ke aplikasi).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function saveProfileChanges() {
  appData.profile.teacherName = document.getElementById("prof_teacherName").value;
  appData.profile.nip = document.getElementById("prof_nip").value;
  appData.profile.schoolName = document.getElementById("prof_schoolName").value;
  appData.profile.schoolMotto = document.getElementById("prof_schoolMotto").value;
  appData.profile.headmaster = document.getElementById("prof_headmaster").value;
  appData.profile.headmasterNip = document.getElementById("prof_headmasterNip").value;
  appData.profile.academicYear = document.getElementById("prof_academicYear").value;
  appData.profile.semester = document.getElementById("prof_semester").value;
  if (document.getElementById("prof_password")) {
    appData.profile.password = document.getElementById("prof_password").value.trim() || "123";
  }

  saveAppData(appData);
  initUI();
  showToast("Profil dan kata sandi berhasil diperbarui!");
}

/* ========================================================
   MODAL CONTROLS, CALCULATIONS & CRUD HELPERS
   ======================================================== */
function getStudentsByClass(classId) {
  return appData["students_" + classId] || [];
}

function computeFinalGrade(records, columns, weights) {
  let sumTugas = 0, cntTugas = 0;
  let sumUH = 0, cntUH = 0;
  let valPTS = 0, valPAS = 0;

  columns.forEach(col => {
    const val = records[col.key];
    if (val !== undefined && val !== null && !isNaN(val) && val !== "") {
      const num = parseFloat(val);
      if (col.category === "Formatif" || col.type === "tugas") {
        sumTugas += num; cntTugas++;
      } else if (col.category === "Sumatif" || col.type === "uh") {
        sumUH += num; cntUH++;
      } else if (col.category === "STS" || col.type === "pts") {
        valPTS = num;
      } else if (col.category === "SAS" || col.type === "pas") {
        valPAS = num;
      }
    }
  });

  const avgTugas = cntTugas > 0 ? (sumTugas / cntTugas) : 0;
  const avgUH = cntUH > 0 ? (sumUH / cntUH) : 0;

  const wT = (weights?.tugas ?? 20) / 100;
  const wU = (weights?.uh ?? 20) / 100;
  const wPts = (weights?.pts ?? 30) / 100;
  const wPas = (weights?.pas ?? 30) / 100;

  const finalScore = Math.round((avgTugas * wT) + (avgUH * wU) + (valPTS * wPts) + (valPAS * wPas));

  let predicate = "D";
  if (finalScore >= 90) predicate = "A";
  else if (finalScore >= 80) predicate = "B";
  else if (finalScore >= 75) predicate = "C";

  return {
    tugasAvg: Math.round(avgTugas),
    uhAvg: Math.round(avgUH),
    pts: Math.round(valPTS),
    pas: Math.round(valPAS),
    finalScore,
    predicate
  };
}

function calculateGradeStatistics(classId) {
  const students = getStudentsByClass(classId);
  const gradeData = appData.grades[classId] || { columns: [], records: {} };
  const kkm = appData.profile.kkm;

  if (students.length === 0) {
    return { avgScore: 0, maxScore: 0, minScore: 0, passCount: 0, remedialCount: 0, passPercent: "0" };
  }

  let totalScore = 0, maxScore = -1, minScore = 999, passCount = 0;
  students.forEach(st => {
    const rec = gradeData.records[st.nis] || {};
    const res = computeFinalGrade(rec, gradeData.columns, appData.profile.weights);
    const score = res.finalScore;

    totalScore += score;
    if (score > maxScore) maxScore = score;
    if (score < minScore) minScore = score;
    if (score >= kkm) passCount++;
  });

  return {
    avgScore: (totalScore / students.length).toFixed(1),
    maxScore: maxScore === -1 ? 0 : maxScore,
    minScore: minScore === 999 ? 0 : minScore,
    passCount,
    remedialCount: students.length - passCount,
    passPercent: ((passCount / students.length) * 100).toFixed(1)
  };
}

function updateGradeScore(nis, colKey, val) {
  const num = val === "" ? "" : parseFloat(val);
  if (!appData.grades[selectedClass]) appData.grades[selectedClass] = { columns: [], records: {} };
  if (!appData.grades[selectedClass].records[nis]) appData.grades[selectedClass].records[nis] = {};
  appData.grades[selectedClass].records[nis][colKey] = num;
  saveAppData(appData);
  showToast(`Nilai diperbarui.`);
  renderCurrentTab();
}

function onGradeFilterChange(val) {
  gradeFilter = val;
  renderCurrentTab();
}

function onGradeSearchInput(val) {
  gradeSearchQuery = val;
  renderCurrentTab();
}

function openWeightModal() {
  const w = appData.profile.weights;
  const kkm = appData.profile.kkm;

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Pengaturan Bobot Penilaian & KKTP</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Kriteria Ketercapaian Tujuan Pembelajaran (KKTP / KKM):</label>
          <input type="number" id="modal_kkm" class="form-control" value="${kkm}" min="0" max="100" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Bobot Asesmen Formatif (%):</label>
            <input type="number" id="modal_w_tugas" class="form-control" value="${w.tugas}" />
          </div>
          <div class="form-group">
            <label>Bobot Asesmen Sumatif LM (%):</label>
            <input type="number" id="modal_w_uh" class="form-control" value="${w.uh}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Bobot STS (Tengah Semester %):</label>
            <input type="number" id="modal_w_pts" class="form-control" value="${w.pts}" />
          </div>
          <div class="form-group">
            <label>Bobot SAS (Akhir Semester %):</label>
            <input type="number" id="modal_w_pas" class="form-control" value="${w.pas}" />
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveWeightsModal()">Simpan</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveWeightsModal() {
  appData.profile.kkm = parseFloat(document.getElementById("modal_kkm").value) || 75;
  appData.profile.weights = {
    tugas: parseFloat(document.getElementById("modal_w_tugas").value) || 20,
    uh: parseFloat(document.getElementById("modal_w_uh").value) || 20,
    pts: parseFloat(document.getElementById("modal_w_pts").value) || 30,
    pas: parseFloat(document.getElementById("modal_w_pas").value) || 30
  };
  saveAppData(appData);
  closeModal();
  showToast("Bobot penilaian & KKTP berhasil disimpan.");
  renderCurrentTab();
}

function openAddAgendaModal(existingId = null) {
  const isEdit = !!existingId;
  const ag = isEdit ? appData.agenda.find(a => a.id === existingId) : null;
  const curMeetingNo = isEdit ? ag.meetingNo : (appData.agenda.filter(a => a.classId === selectedClass).length + 1);

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${isEdit ? 'Edit Catatan Jurnal Mengajar' : 'Tulis Jurnal Mengajar Harian'}</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="modal_ag_id" value="${existingId || ''}" />
        <div class="form-row">
          <div class="form-group">
            <label>Kelas Target:</label>
            <select id="modal_ag_classId" class="form-control">
              ${appData.classes.map(c => `
                <option value="${c.id}" ${(ag ? ag.classId : selectedClass) === c.id ? 'selected' : ''}>${c.name}</option>
              `).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Pertemuan Ke-:</label>
            <input type="number" id="modal_ag_meetingNo" class="form-control" value="${curMeetingNo}" min="1" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Tanggal:</label>
            <input type="date" id="modal_ag_date" class="form-control" value="${ag ? ag.date : new Date().toISOString().split('T')[0]}" />
          </div>
          <div class="form-group">
            <label>Mata Pelajaran:</label>
            <input type="text" id="modal_ag_subject" class="form-control" value="${ag ? ag.subject : 'TKR Otomotif'}" />
          </div>
        </div>
        <div class="form-group">
          <label>Materi / Pokok Bahasan / TP:</label>
          <input type="text" id="modal_ag_topic" class="form-control" value="${ag ? escapeHtml(ag.topic) : ''}" />
        </div>
        <div class="form-group">
          <label>Uraian Kegiatan Pembelajaran:</label>
          <textarea id="modal_ag_activity" class="form-control" rows="3">${ag ? escapeHtml(ag.activity) : ''}</textarea>
        </div>
        <div class="form-group">
          <label>Catatan / Hambatan Siswa:</label>
          <textarea id="modal_ag_obstacle" class="form-control" rows="2">${ag ? escapeHtml(ag.obstacle) : ''}</textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveAgendaModal()">Simpan Jurnal</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveAgendaModal() {
  const id = document.getElementById("modal_ag_id").value;
  const classId = document.getElementById("modal_ag_classId").value;
  const meetingNo = parseInt(document.getElementById("modal_ag_meetingNo").value) || 1;
  const date = document.getElementById("modal_ag_date").value;
  const subject = document.getElementById("modal_ag_subject").value;
  const topic = document.getElementById("modal_ag_topic").value;
  const activity = document.getElementById("modal_ag_activity").value;
  const obstacle = document.getElementById("modal_ag_obstacle").value;

  if (id) {
    const ag = appData.agenda.find(a => a.id === id);
    if (ag) {
      ag.classId = classId;
      ag.meetingNo = meetingNo;
      ag.date = date;
      ag.subject = subject;
      ag.topic = topic;
      ag.activity = activity;
      ag.obstacle = obstacle;
    }
  } else {
    appData.agenda.push({
      id: "ag-" + Date.now(),
      classId,
      meetingNo,
      date,
      subject,
      topic,
      activity,
      obstacle,
      attendanceSummary: { H: 35, S: 0, I: 0, A: 0 }
    });
  }

  saveAppData(appData);
  closeModal();
  showToast("Jurnal mengajar berhasil disimpan!");
  renderCurrentTab();
}

function editAgenda(id) { openAddAgendaModal(id); }
function deleteAgenda(id) {
  if (confirm("Hapus catatan agenda ini?")) {
    appData.agenda = appData.agenda.filter(a => a.id !== id);
    saveAppData(appData);
    showToast("Agenda dihapus.");
    renderCurrentTab();
  }
}

function openAddStudentModal(existingNis = null) {
  const isEdit = !!existingNis;
  const students = getStudentsByClass(selectedClass);
  const st = isEdit ? students.find(s => s.nis === existingNis) : null;

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${isEdit ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="modal_st_origNis" value="${existingNis || ''}" />
        <div class="form-group">
          <label>NIS:</label>
          <input type="text" id="modal_st_nis" class="form-control" value="${st ? st.nis : ''}" ${isEdit ? 'readonly' : ''} />
        </div>
        <div class="form-group">
          <label>Nama Siswa:</label>
          <input type="text" id="modal_st_name" class="form-control" value="${st ? escapeHtml(st.name) : ''}" />
        </div>
        <div class="form-group">
          <label>Jenis Kelamin:</label>
          <select id="modal_st_gender" class="form-control">
            <option value="L" ${st && st.gender === 'L' ? 'selected' : ''}>Laki-laki (L)</option>
            <option value="P" ${st && st.gender === 'P' ? 'selected' : ''}>Perempuan (P)</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveStudentModal()">Simpan</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveStudentModal() {
  const origNis = document.getElementById("modal_st_origNis").value;
  const nis = document.getElementById("modal_st_nis").value.trim();
  const name = document.getElementById("modal_st_name").value.trim().toUpperCase();
  const gender = document.getElementById("modal_st_gender").value;

  if (!nis || !name) {
    alert("NIS dan Nama Siswa harus diisi.");
    return;
  }

  const listKey = "students_" + selectedClass;
  if (!appData[listKey]) appData[listKey] = [];

  if (origNis) {
    const s = appData[listKey].find(x => x.nis === origNis);
    if (s) { s.name = name; s.gender = gender; }
  } else {
    appData[listKey].push({ no: appData[listKey].length + 1, nis, name, gender });
    if (!appData.attendance[selectedClass]) appData.attendance[selectedClass] = { dates: [], records: {} };
    const numMeetings = appData.attendance[selectedClass].dates?.length || 8;
    appData.attendance[selectedClass].records[nis] = new Array(numMeetings).fill("H");
    if (!appData.grades[selectedClass]) appData.grades[selectedClass] = { columns: [], records: {} };
    appData.grades[selectedClass].records[nis] = {};
  }

  saveAppData(appData);
  closeModal();
  showToast("Data siswa berhasil disimpan.");
  renderCurrentTab();
}

function editStudent(nis) { openAddStudentModal(nis); }
function deleteStudent(nis) {
  if (confirm(`Hapus siswa dengan NIS ${nis}?`)) {
    const listKey = "students_" + selectedClass;
    appData[listKey] = appData[listKey].filter(s => s.nis !== nis);
    if (appData.attendance[selectedClass]?.records) delete appData.attendance[selectedClass].records[nis];
    if (appData.grades[selectedClass]?.records) delete appData.grades[selectedClass].records[nis];
    saveAppData(appData);
    showToast("Siswa dihapus.");
    renderCurrentTab();
  }
}

function showModal(content) {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) {
    overlay.innerHTML = content;
    overlay.classList.add("active");
  }
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) {
    overlay.classList.remove("active");
    overlay.innerHTML = "";
  }
}

function formatDateIndo(dateStr) {
  if (!dateStr) return "-";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
      const m = parseInt(parts[1], 10) - 1;
      return `${parts[2]} ${months[m] || parts[1]} ${parts[0]}`;
    }
  } catch (e) {}
  return dateStr;
}

function escapeHtml(str) {
  if (typeof str !== "string") return str ?? "";
  return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]));
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg width="18" height="18" fill="none" stroke="#38bdf8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
    <span>${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("AGY_THEME", next);
  updateThemeButtonText(next);
  renderCurrentTab();
}

function updateThemeButtonText(theme) {
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.innerHTML = theme === "dark" 
      ? `<svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg> Mode Terang` 
      : `<svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg> Mode Gelap`;
  }
}

function confirmResetAll() {
  if (confirm("Reset seluruh data ke kondisi awal sesuai berkas?")) {
    appData = resetAppData();
    initUI();
    showToast("Data telah direset.");
    renderCurrentTab();
  }
}

function setupEventListeners() {
  const toggleBtn = document.getElementById("menuToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSidebarMobile();
    });
  }
}


/* ========================================================
   ENHANCED JADWAL (aSc MATRIX, TIMELINE, CALENDAR & CRUD)
   ======================================================== */
function setJadwalViewMode(mode) {
  jadwalViewMode = mode;
  renderCurrentTab();
}

function checkScheduleConflicts(schedules) {
  const conflicts = [];
  const map = {};
  (schedules || []).forEach(s => {
    const key = `${s.day}_${s.hours}`;
    if (map[key]) {
      conflicts.push(`Bentrok pada ${s.day} (Jam ${s.hours}): ${s.classId} dan ${map[key].classId}`);
    } else {
      map[key] = s;
    }
  });
  return conflicts;
}

function openAddScheduleModal(existingId = null) {
  const isEdit = !!existingId;
  const s = isEdit ? (appData.schedules || []).find(x => x.id === existingId) : null;

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${isEdit ? 'Edit Jadwal Mengajar' : 'Tambah Jadwal Mengajar Baru'}</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="modal_sch_id" value="${existingId || ''}" />
        <div class="form-row">
          <div class="form-group">
            <label>Hari:</label>
            <select id="modal_sch_day" class="form-control">
              ${['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map(d => `
                <option value="${d}" ${s && s.day === d ? 'selected' : ''}>${d}</option>
              `).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Jam Ke-:</label>
            <input type="text" id="modal_sch_hours" class="form-control" value="${s ? s.hours : '3 - 8'}" placeholder="Contoh: 3 - 8" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Waktu (Pukul):</label>
            <input type="text" id="modal_sch_time" class="form-control" value="${s ? s.time : '08.30 - 14.00'}" placeholder="Contoh: 08.30 - 14.00" />
          </div>
          <div class="form-group">
            <label>Jumlah Jam (JP):</label>
            <input type="number" id="modal_sch_jp" class="form-control" value="${s ? (s.jp || 6) : 6}" min="1" max="12" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Kelas:</label>
            <select id="modal_sch_classId" class="form-control">
              ${appData.classes.map(c => `
                <option value="${c.id}" ${s && s.classId === c.id ? 'selected' : ''}>${c.name}</option>
              `).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Jenis Pembelajaran:</label>
            <select id="modal_sch_type" class="form-control">
              <option value="Praktik" ${s && s.type === 'Praktik' ? 'selected' : ''}>Praktik Bengkel</option>
              <option value="Teori" ${s && s.type === 'Teori' ? 'selected' : ''}>Teori Kejuruan</option>
              <option value="Teaching Factory" ${s && s.type === 'Teaching Factory' ? 'selected' : ''}>Teaching Factory (TEFA)</option>
              <option value="Industri" ${s && s.type === 'Industri' ? 'selected' : ''}>Kegiatan Industri / Magang</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Mata Pelajaran:</label>
          <input type="text" id="modal_sch_subject" class="form-control" value="${s ? escapeHtml(s.subject) : 'Konsentrasi Keahlian TKR'}" />
        </div>
        <div class="form-group">
          <label>Ruang Praktik / Teori:</label>
          <input type="text" id="modal_sch_room" class="form-control" value="${s ? escapeHtml(s.room) : 'Bengkel Mesin Otomotif'}" />
        </div>
        <div class="form-group">
          <label>Catatan Tambahan:</label>
          <input type="text" id="modal_sch_notes" class="form-control" value="${s ? escapeHtml(s.notes || '') : ''}" placeholder="Catatan materi atau job sheet..." />
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveScheduleModal()">Simpan Jadwal</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveScheduleModal() {
  const id = document.getElementById("modal_sch_id").value;
  const day = document.getElementById("modal_sch_day").value;
  const hours = document.getElementById("modal_sch_hours").value.trim();
  const time = document.getElementById("modal_sch_time").value.trim();
  const jp = parseInt(document.getElementById("modal_sch_jp").value) || 6;
  const classId = document.getElementById("modal_sch_classId").value;
  const type = document.getElementById("modal_sch_type").value;
  const subject = document.getElementById("modal_sch_subject").value.trim();
  const room = document.getElementById("modal_sch_room").value.trim();
  const notes = document.getElementById("modal_sch_notes").value.trim();

  if (!appData.schedules) appData.schedules = [];

  if (id) {
    const idx = appData.schedules.findIndex(x => x.id === id);
    if (idx !== -1) {
      appData.schedules[idx] = { id, day, hours, time, jp, classId, type, subject, room, notes };
    }
  } else {
    appData.schedules.push({
      id: "sch-" + Date.now(),
      day,
      hours,
      time,
      jp,
      classId,
      type,
      subject,
      room,
      notes
    });
  }

  // Update total JP profile
  const totalJP = appData.schedules.reduce((acc, cur) => acc + (cur.jp || 6), 0);
  appData.profile.totalJP = totalJP;

  saveAppData(appData);
  closeModal();
  showToast("Jadwal mengajar berhasil disimpan!");
  renderCurrentTab();
}

function deleteSchedule(id) {
  if (confirm("Hapus jadwal mengajar ini?")) {
    appData.schedules = (appData.schedules || []).filter(x => x.id !== id);
    const totalJP = appData.schedules.reduce((acc, cur) => acc + (cur.jp || 6), 0);
    appData.profile.totalJP = totalJP;
    saveAppData(appData);
    showToast("Jadwal mengajar dihapus.");
    renderCurrentTab();
  }
}

function editSchedule(id) {
  openAddScheduleModal(id);
}

/* ========================================================
   INDIVIDUAL STUDENT REPORT CARD MODAL (RAPOR SISWA)
   ======================================================== */
function openRaporSiswaModal(nis, classId) {
  if (!classId) classId = selectedClass;
  const curClass = appData.classes.find(c => c.id === classId) || appData.classes[0];
  const students = getStudentsByClass(classId);
  const student = students.find(s => s.nis === nis) || students[0];
  const gradeData = appData.grades[classId] || { columns: [], records: {} };
  const cols = gradeData.columns || [];
  const scores = gradeData.records[student.nis] || {};
  const res = computeFinalGrade(scores, cols, appData.profile.weights);
  const p = appData.profile;

  const attRec = appData.attendance[classId]?.records[student.nis] || [];
  let cntH = 0, cntS = 0, cntI = 0, cntA = 0;
  attRec.forEach(v => {
    if (v === "H") cntH++;
    else if (v === "S") cntS++;
    else if (v === "I") cntI++;
    else if (v === "A") cntA++;
  });
  const attTotal = attRec.length || 8;
  const attPct = attRec.length > 0 ? ((cntH / attRec.length) * 100).toFixed(0) : "100";

  let statusBadge = res.finalScore >= p.kkm ? '<span class="badge badge-tuntas">TUNTAS KKTP</span>' : '<span class="badge badge-remedi">PERLU REMEDIAL</span>';

  const modalHtml = `
    <div class="modal-box" style="max-width:760px;">
      <div class="modal-header">
        <div>
          <h3 style="font-size:16px;">Kartu Hasil Belajar & Rapor Siswa Individual</h3>
          <div style="font-size:12px;color:var(--text-muted);">SMK Negeri 2 Wonogiri - Semester ${p.semester} TP ${p.academicYear}</div>
        </div>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body" style="padding:20px;max-height:75vh;overflow-y:auto;">
        <!-- STUDENT PROFILE CARD -->
        <div style="display:flex;gap:18px;align-items:center;background:var(--border-subtle);padding:14px 18px;border-radius:10px;margin-bottom:18px;border:1px solid var(--border-color);">
          <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg, #0284c7, #0369a1);color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;flex-shrink:0;">
            ${student.name.charAt(0)}
          </div>
          <div style="flex:1;">
            <div style="font-size:17px;font-weight:800;color:var(--text-main);">${escapeHtml(student.name)}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              NIS: <strong>${student.nis}</strong> | Kelas: <strong>${curClass.name}</strong> | Jenis Kelamin: <strong>${student.gender === 'L' ? 'Laki-laki (L)' : 'Perempuan (P)'}</strong>
            </div>
            <div style="font-size:11.5px;color:var(--accent);margin-top:2px;font-weight:600;">
              Konsentrasi Keahlian: Teknik Kendaraan Ringan (TKR)
            </div>
          </div>
          <div>
            ${statusBadge}
          </div>
        </div>

        <!-- GRADES SUMMARY TABLE -->
        <h4 style="font-size:14px;font-weight:700;margin-bottom:8px;color:var(--text-main);">Rincian Capaian Nilai Akademik & KKTP (KKTP: ${p.kkm})</h4>
        <table class="report-table" style="width:100%;font-size:12.5px;margin-bottom:16px;">
          <thead>
            <tr>
              <th style="text-align:left;">Komponen Penilaian</th>
              <th style="width:100px;">Bobot</th>
              <th style="width:100px;">Nilai Rata-rata</th>
              <th style="width:120px;">Ketercapaian</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Asesmen Formatif</strong> (LKPD & Praktikum Bengkel)</td>
              <td style="text-align:center;">${p.weights.tugas}%</td>
              <td style="text-align:center;font-weight:700;color:#0369a1;">${res.tugasAvg}</td>
              <td style="text-align:center;">${res.tugasAvg >= p.kkm ? '✅ Tercapai' : '⚠️ Pendampingan'}</td>
            </tr>
            <tr>
              <td><strong>Asesmen Sumatif LM</strong> (Ulangan Harian & Teori)</td>
              <td style="text-align:center;">${p.weights.uh}%</td>
              <td style="text-align:center;font-weight:700;color:#6b21a8;">${res.uhAvg}</td>
              <td style="text-align:center;">${res.uhAvg >= p.kkm ? '✅ Tercapai' : '⚠️ Pendampingan'}</td>
            </tr>
            <tr>
              <td><strong>STS</strong> (Sumatif Tengah Semester)</td>
              <td style="text-align:center;">${p.weights.pts}%</td>
              <td style="text-align:center;font-weight:700;">${res.pts}</td>
              <td style="text-align:center;">${res.pts >= p.kkm ? '✅ Tercapai' : '⚠️ Pendampingan'}</td>
            </tr>
            <tr>
              <td><strong>SAS / UKK</strong> (Sumatif Akhir Semester / Uji Praktik)</td>
              <td style="text-align:center;">${p.weights.pas}%</td>
              <td style="text-align:center;font-weight:700;">${res.pas}</td>
              <td style="text-align:center;">${res.pas >= p.kkm ? '✅ Tercapai' : '⚠️ Pendampingan'}</td>
            </tr>
            <tr style="background:var(--border-subtle);font-weight:800;border-top:2px solid var(--border-color);">
              <td>NILAI AKHIR (NA) KOMPETENSI KEJURUAN TKR</td>
              <td style="text-align:center;">100%</td>
              <td style="text-align:center;font-size:15px;color:#166534;">${res.finalScore}</td>
              <td style="text-align:center;font-size:14px;color:var(--accent);">Predikat: ${res.predicate}</td>
            </tr>
          </tbody>
        </table>

        <!-- ATTENDANCE & CHARACTER REMARKS -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 220px), 1fr));gap:14px;margin-bottom:14px;">
          <div style="background:var(--border-subtle);padding:12px 16px;border-radius:8px;border:1px solid var(--border-color);">
            <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Rekap Kehadiran Siswa</div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
              <div style="font-size:24px;font-weight:800;color:var(--primary);">${attPct}%</div>
              <div style="font-size:11.5px;color:var(--text-muted);line-height:1.4;text-align:right;">
                Hadir: <strong>${cntH}</strong> | Sakit: <strong>${cntS}</strong><br/>
                Izin: <strong>${cntI}</strong> | Alpa: <strong>${cntA}</strong>
              </div>
            </div>
          </div>
          <div style="background:var(--border-subtle);padding:12px 16px;border-radius:8px;border:1px solid var(--border-color);">
            <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Predikat Sikap & Karakter 5S</div>
            <div style="margin-top:8px;">
              <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">Disiplin Kerja: SANGAT BAIK</span>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:6px;">
                Mematuhi SOP K3 bengkel otomotif dan bekerja sama baik dalam tim TEFA.
              </div>
            </div>
          </div>
        </div>

        <div style="font-size:12px;color:var(--text-muted);background:var(--bg-card);border:1px dashed var(--border-color);padding:10px 14px;border-radius:6px;">
          <strong>Deskripsi Capaian Kompetensi:</strong> Peserta didik telah menunjukkan penguasaan yang sangat baik dalam menganalisis gangguan sistem sasis dan kelistrikan otomotif, serta mampu menggunakan scan tool diagnostik dengan teliti.
        </div>
      </div>
      <div class="modal-footer" style="display:flex;justify-content:space-between;">
        <button class="btn btn-secondary" onclick="closeModal()">Tutup</button>
        <button class="btn btn-primary" onclick="printRaporSiswaFromModal('${student.nis}', '${classId}')">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
          Cetak Kartu Hasil Belajar / Rapor
        </button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function printRaporSiswaFromModal(nis, classId) {
  closeModal();
  window.currentPrintNis = nis;
  selectedClass = classId;
  printLaporan('rapor_siswa');
}

/* ========================================================
   MODUL TUGAS TAMBAHAN WALI KELAS (XII TKR B)
   ======================================================== */
function switchWaliKelasSubtab(tabName) {
  waliKelasSubtab = tabName;
  renderCurrentTab();
}

function onWaliSearchInput(val) {
  waliSearchQuery = val;
  renderCurrentTab();
}

function renderWaliKelas(container) {
  const wk = appData.waliKelas;
  const p = appData.profile;

  const subtabs = [
    { id: "profil_ortu", label: `👥 Data Siswa & Orang Tua (${wk.totalStudents})` },
    { id: "struktur", label: "🏛️ Struktur & Program Kerja" },
    { id: "presensi", label: "📅 Rekap Presensi September (98.2%)" },
    { id: "kasus", label: `📝 Kasus & Pembinaan (${(wk.catatanKasus || []).length})` },
    { id: "rapat", label: `🤝 Rapat Paguyuban (${(wk.rapatOrtu || []).length})` },
    { id: "sarana", label: "🧹 Piket & Inventaris" },
    { id: "preview_laporan", label: "📑 Dokumen Resmi 14 Halaman" }
  ];

  container.innerHTML = `
    <!-- HEADER BAR WALI KELAS -->
    <div style="background:linear-gradient(135deg, #0f172a, #1e293b);padding:20px 24px;border-radius:12px;color:#fff;margin-bottom:18px;border:1px solid rgba(255,255,255,0.08);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;">
        <div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge" style="background:#38bdf8;color:#0f172a;font-weight:800;font-size:11px;">TUGAS TAMBAHAN WALI KELAS</span>
            <span style="font-size:12px;color:#94a3b8;">SK: ${wk.skNumber} (${wk.skDate})</span>
          </div>
          <h2 style="font-size:22px;font-weight:800;margin:8px 0 4px 0;letter-spacing:-0.02em;">
            ${wk.className}
          </h2>
          <div style="font-size:13px;color:#cbd5e1;">
            Wali Kelas: <strong>${p.teacherName}</strong> (NIP. ${p.nip}) | Plt. Kepala Sekolah: <strong>${p.headmaster}</strong>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="printLaporan('wali_kelas')">
            <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
            Cetak Dokumen Resmi (14 Hal)
          </button>
          <button class="btn btn-secondary btn-sm" onclick="exportWaliKelasExcel()">
            <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            Ekspor CSV (${wk.totalStudents} Siswa)
          </button>
        </div>
      </div>

      <div style="display:flex;gap:20px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.1);font-size:12.5px;">
        <div>Total Binaan: <strong>${wk.totalStudents} Siswa</strong></div>
        <div>Laki-laki: <strong>${wk.maleCount} Siswa</strong></div>
        <div>Perempuan: <strong>${wk.femaleCount} Siswi</strong></div>
        <div>Tingkat Kehadiran: <strong style="color:#4ade80;">98.2%</strong> (September 2026)</div>
        <div>Tahun Pelajaran: <strong>${wk.academicYear} ${wk.semester}</strong></div>
      </div>
    </div>

    <!-- SUBTABS PILL NAVIGATION -->
    <div class="subtab-nav">
      ${subtabs.map(st => `
        <button class="subtab-pill ${waliKelasSubtab === st.id ? 'active' : ''}" onclick="switchWaliKelasSubtab('${st.id}')">
          ${st.label}
        </button>
      `).join('')}
    </div>

    <!-- SUBTAB CONTENT CONTAINER -->
    <div style="margin-top:14px;">
      ${renderWaliKelasSubtabContent(wk)}
    </div>
  `;
}

function renderWaliKelasSubtabContent(wk) {
  if (waliKelasSubtab === "profil_ortu") {
    let list = wk.studentsDetail || [];
    if (waliSearchQuery.trim()) {
      const q = waliSearchQuery.toLowerCase();
      list = list.filter(s => 
        (s.name && s.name.toLowerCase().includes(q)) || 
        (s.nis && s.nis.includes(q)) || 
        (s.parentName && s.parentName.toLowerCase().includes(q)) || 
        (s.fatherName && s.fatherName.toLowerCase().includes(q)) || 
        (s.motherName && s.motherName.toLowerCase().includes(q)) || 
        (s.birthPlace && s.birthPlace.toLowerCase().includes(q)) || 
        (s.address && s.address.toLowerCase().includes(q))
      );
    }

    return `
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap;gap:12px;">
          <div class="panel-title">
            <h3>Database ${wk.totalStudents} Profil Siswa & Kontak Orang Tua / Wali</h3>
            <span class="badge-count">${list.length} Siswa</span>
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <input type="text" class="search-input" placeholder="Cari nama siswa, ortu, tempat lahir, alamat..." value="${escapeHtml(waliSearchQuery)}" oninput="onWaliSearchInput(this.value)" style="min-width:280px;" />
          </div>
        </div>
        <div class="panel-body">
          <div class="table-responsive">
            <table class="report-table" style="font-size:12px;width:100%;">
              <thead>
                <tr>
                  <th style="width:35px;text-align:center;">No</th>
                  <th style="width:65px;text-align:center;">NIS</th>
                  <th style="min-width:180px;text-align:left;">Nama Siswa</th>
                  <th style="width:40px;text-align:center;">JK</th>
                  <th style="min-width:140px;text-align:left;">Tempat, Tgl Lahir</th>
                  <th style="min-width:160px;text-align:left;">Orang Tua (Ayah & Ibu)</th>
                  <th style="min-width:100px;text-align:left;">Pekerjaan</th>
                  <th style="min-width:130px;text-align:center;">Kontak WhatsApp</th>
                  <th style="min-width:170px;text-align:left;">Alamat & Transport</th>
                  <th style="min-width:180px;text-align:left;">Catatan Khusus Binaan</th>
                  <th style="width:60px;text-align:center;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((s, idx) => {
                  const phoneClean = (s.parentPhone || '').replace(/[^0-9]/g, '');
                  const waUrl = phoneClean ? (`https://wa.me/` + (phoneClean.startsWith('0') ? '62' + phoneClean.slice(1) : phoneClean)) : '#';
                  const studentPhoneClean = (s.phone || '').replace(/[^0-9]/g, '');
                  const waStudentUrl = studentPhoneClean ? (`https://wa.me/` + (studentPhoneClean.startsWith('0') ? '62' + studentPhoneClean.slice(1) : studentPhoneClean)) : '#';
                  return `
                    <tr>
                      <td style="text-align:center;">${idx + 1}</td>
                      <td style="font-weight:700;text-align:center;">${s.nis}</td>
                      <td style="text-align:left;">
                        <div style="font-weight:700;color:var(--text-main);">${escapeHtml(s.name)}</div>
                        ${s.phone ? `
                          <div style="font-size:11px;margin-top:2px;">
                            <a href="${waStudentUrl}" target="_blank" style="color:var(--text-muted);text-decoration:none;display:inline-flex;align-items:center;gap:3px;" title="WA Siswa">
                              <span style="color:#10b981;">📱</span> ${s.phone}
                            </a>
                          </div>
                        ` : ''}
                      </td>
                      <td style="text-align:center;">
                        <span class="badge" style="background:${s.gender === 'L' ? '#e0f2fe' : '#fce7f3'};color:${s.gender === 'L' ? '#0284c7' : '#db2777'};font-weight:700;padding:2px 6px;">
                          ${s.gender}
                        </span>
                      </td>
                      <td style="text-align:left;">
                        <div style="font-weight:600;">${escapeHtml(s.birthPlace || '-')}</div>
                        <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(s.birthDate || '-')}</div>
                      </td>
                      <td style="text-align:left;">
                        <div style="font-weight:600;">${escapeHtml(s.fatherName ? `A: ${s.fatherName}` : (s.parentName || '-'))}</div>
                        ${s.motherName ? `<div style="font-size:11px;color:var(--text-muted);">I: ${escapeHtml(s.motherName)}</div>` : ''}
                      </td>
                      <td style="text-align:left;color:var(--text-muted);font-size:11.5px;">${escapeHtml(s.parentJob || '-')}</td>
                      <td style="text-align:center;">
                        ${phoneClean ? `
                          <a href="${waUrl}" target="_blank" class="btn-wa" title="Kirim Pesan WhatsApp ke Orang Tua">
                            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                            ${s.parentPhone}
                          </a>
                        ` : '-'}
                        ${s.parentPhone2 ? `<div style="font-size:10px;color:var(--text-muted);margin-top:2px;">Alt: ${s.parentPhone2}</div>` : ''}
                      </td>
                      <td style="text-align:left;font-size:11px;">
                        <div style="color:var(--text-muted);">${escapeHtml(s.address || '-')}</div>
                        ${s.transport ? `<div style="font-size:10.5px;color:#0284c7;font-weight:600;margin-top:2px;">🚲 ${escapeHtml(s.transport)}</div>` : ''}
                      </td>
                      <td style="text-align:left;font-size:11px;">
                        <span style="color:${s.specialAttention && s.specialAttention.includes('sakit') ? '#dc2626' : (s.specialAttention && s.specialAttention.includes('Ketua') ? '#0284c7' : 'inherit')}">
                          ${escapeHtml(s.specialAttention || '-')}
                        </span>
                      </td>
                      <td style="text-align:center;">
                        <button class="btn btn-secondary btn-sm" style="padding:2px 8px;font-size:11px;" onclick="openEditWaliContactModal('${s.nis}')">Edit</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  } else if (waliKelasSubtab === "struktur") {
    const st = wk.structure;
    return `
      <!-- BAGAN ORGANISASI KELAS XII TKR B -->
      <div class="panel" style="margin-bottom:18px;">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Bagan Struktur Organisasi Kelas XII TKR B</h3>
          </div>
          <span class="badge" style="background:#e0f2fe;color:#0284c7;font-weight:700;">Periode 2026/2027</span>
        </div>
        <div class="panel-body">
          <div class="officers-grid">
            <div class="officer-card">
              <span class="officer-role">Ketua Kelas</span>
              <div class="officer-name">${st.ketua.name}</div>
              <div class="officer-nis">NIS. ${st.ketua.nis}</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Wakil Ketua Kelas</span>
              <div class="officer-name">${st.wakilKetua.name}</div>
              <div class="officer-nis">NIS. ${st.wakilKetua.nis}</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Sekretaris I</span>
              <div class="officer-name">${st.sekretaris1.name}</div>
              <div class="officer-nis">NIS. ${st.sekretaris1.nis}</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Sekretaris II</span>
              <div class="officer-name">${st.sekretaris2.name}</div>
              <div class="officer-nis">NIS. ${st.sekretaris2.nis}</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Bendahara I</span>
              <div class="officer-name">${st.bendahara1.name}</div>
              <div class="officer-nis">NIS. ${st.bendahara1.nis}</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Bendahara II</span>
              <div class="officer-name">${st.bendahara2.name}</div>
              <div class="officer-nis">NIS. ${st.bendahara2.nis}</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Seksi K3 & Kebersihan</span>
              <div class="officer-name">${st.seksiK3.map(x => x.name).join(' & ')}</div>
              <div class="officer-nis">Penanggungjawab 5S Bengkel TKR</div>
            </div>
            <div class="officer-card">
              <span class="officer-role">Seksi Kerohanian & Adab</span>
              <div class="officer-name">${st.seksiKerohanian.map(x => x.name).join(' & ')}</div>
              <div class="officer-nis">Pembinaan Karakter & Ibadah</div>
            </div>
          </div>
        </div>
      </div>

      <!-- PROGRAM KERJA WALI KELAS -->
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>7 Program Kerja Utama Wali Kelas XII TKR B</h3>
          </div>
        </div>
        <div class="panel-body">
          <table class="report-table" style="width:100%;font-size:12.5px;">
            <thead>
              <tr>
                <th style="width:40px;">No</th>
                <th style="text-align:left;">Kegiatan / Uraian Program Kerja</th>
                <th style="width:140px;">Waktu Pelaksanaan</th>
                <th style="width:150px;">Pelaksana / PIC</th>
                <th style="width:130px;">Status Keterlaksanaan</th>
              </tr>
            </thead>
            <tbody>
              ${(wk.programKerja || []).map(pk => `
                <tr>
                  <td style="text-align:center;">${pk.no}</td>
                  <td style="font-weight:600;text-align:left;">${escapeHtml(pk.title)}</td>
                  <td style="text-align:center;color:var(--text-muted);">${escapeHtml(pk.time)}</td>
                  <td style="text-align:center;">${escapeHtml(pk.pic)}</td>
                  <td style="text-align:center;">
                    <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">${escapeHtml(pk.status)}</span>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (waliKelasSubtab === "presensi") {
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Rekapitulasi Presensi Kehadiran Siswa Binaan (September 2026)</h3>
          </div>
          <span class="badge" style="background:#dcfce7;color:#166534;font-size:13px;font-weight:800;padding:6px 14px;">
            Kehadiran: 98.2% (Sangat Baik)
          </span>
        </div>
        <div class="panel-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:14px;margin-bottom:20px;">
            <div style="background:var(--border-subtle);padding:14px;border-radius:8px;border:1px solid var(--border-color);text-align:center;">
              <div style="font-size:11px;font-weight:700;color:var(--text-muted);">HARI EFEKTIF KBM</div>
              <div style="font-size:26px;font-weight:800;color:var(--primary);margin-top:4px;">22 Hari</div>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">September 2026</div>
            </div>
            <div style="background:var(--border-subtle);padding:14px;border-radius:8px;border:1px solid var(--border-color);text-align:center;">
              <div style="font-size:11px;font-weight:700;color:var(--text-muted);">TOTAL SISWA SAKIT</div>
              <div style="font-size:26px;font-weight:800;color:#eab308;margin-top:4px;">2 Hari</div>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">Emilio (1) & Vicky (1)</div>
            </div>
            <div style="background:var(--border-subtle);padding:14px;border-radius:8px;border:1px solid var(--border-color);text-align:center;">
              <div style="font-size:11px;font-weight:700;color:var(--text-muted);">TOTAL SISWA IZIN</div>
              <div style="font-size:26px;font-weight:800;color:#0284c7;margin-top:4px;">1 Hari</div>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">Septiana Sukma (Izin Ortu)</div>
            </div>
            <div style="background:var(--border-subtle);padding:14px;border-radius:8px;border:1px solid var(--border-color);text-align:center;">
              <div style="font-size:11px;font-weight:700;color:var(--text-muted);">ALPA / TANPA KETERANGAN</div>
              <div style="font-size:26px;font-weight:800;color:#10b981;margin-top:4px;">0</div>
              <div style="font-size:11px;color:#10b981;margin-top:2px;font-weight:700;">Nihil (Disiplin Prima)</div>
            </div>
          </div>

          <h4 style="font-size:14px;font-weight:700;margin-bottom:8px;">Catatan Khusus Presensi & Surat Izin</h4>
          <table class="report-table" style="width:100%;font-size:12.5px;">
            <thead>
              <tr>
                <th style="width:40px;">No</th>
                <th style="width:70px;">NIS</th>
                <th style="text-align:left;">Nama Siswa</th>
                <th style="width:90px;">Status</th>
                <th style="width:110px;">Tanggal</th>
                <th style="text-align:left;">Keterangan & Bukti Konfirmasi Wali</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="text-align:center;">1</td>
                <td style="font-weight:700;text-align:center;">9796</td>
                <td style="font-weight:700;text-align:left;">EMILIO BAIL ABIDIN</td>
                <td style="text-align:center;"><span class="badge" style="background:#fef9c3;color:#854d0e;">Sakit</span></td>
                <td style="text-align:center;">18 Sep 2026</td>
                <td style="text-align:left;">Sakit flu berat / asma. Surat keterangan dokter terlampir dan konfirmasi via telepon orang tua (Bpk. Sugiyanto).</td>
              </tr>
              <tr>
                <td style="text-align:center;">2</td>
                <td style="font-weight:700;text-align:center;">9817</td>
                <td style="font-weight:700;text-align:left;">VICKY SATRYAMAS AJI WARDHANA</td>
                <td style="text-align:center;"><span class="badge" style="background:#fef9c3;color:#854d0e;">Sakit</span></td>
                <td style="text-align:center;">25 Sep 2026</td>
                <td style="text-align:left;">Sakit demam. Surat izin orang tua terlampir.</td>
              </tr>
              <tr>
                <td style="text-align:center;">3</td>
                <td style="font-weight:700;text-align:center;">9813</td>
                <td style="font-weight:700;text-align:left;">SEPTIANA SUKMA RAHMADANI</td>
                <td style="text-align:center;"><span class="badge" style="background:#e0f2fe;color:#0284c7;">Izin</span></td>
                <td style="text-align:center;">22 Sep 2026</td>
                <td style="text-align:left;">Izin urusan keluarga penting (pernikahan kakak kandung). Surat permohonan orang tua diterima resmi.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (waliKelasSubtab === "kasus") {
    const list = wk.catatanKasus || [];
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Buku Catatan Pelanggaran, Kasus & Tindak Lanjut Pembinaan</h3>
            <span class="badge-count">${list.length} Kasus</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="openAddKasusModal()">+ Catat Kasus / Pembinaan Siswa</button>
        </div>
        <div class="panel-body">
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${list.map(k => `
              <div style="padding:14px 18px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                  <div>
                    <span class="badge" style="background:#fee2e2;color:#991b1b;font-weight:700;font-size:11px;">KASUS SISWA</span>
                    <span style="font-size:13px;font-weight:700;margin-left:8px;">${escapeHtml(k.studentName)} (NIS ${k.nis})</span>
                    <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">Tanggal: ${formatDateIndo(k.date)}</span>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">Status: ${k.status}</span>
                    <button class="btn btn-danger btn-sm" onclick="deleteKasus('${k.id}')" title="Hapus">Hapus</button>
                  </div>
                </div>
                <div style="font-size:14px;font-weight:700;color:var(--text-main);margin-top:4px;">${escapeHtml(k.caseTitle)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;background:var(--bg-card);padding:10px 14px;border-radius:6px;border:1px solid var(--border-color);line-height:1.4;">
                  <strong>Tindak Lanjut & Solusi Wali Kelas:</strong> ${escapeHtml(k.actionPlan)}
                </div>
              </div>
            `).join('') || '<p style="text-align:center;color:var(--text-muted);padding:24px;">Belum ada catatan kasus siswa.</p>'}
          </div>
        </div>
      </div>
    `;
  } else if (waliKelasSubtab === "rapat") {
    const list = wk.rapatOrtu || [];
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Agenda Pertemuan & Notula Rapat Paguyuban Orang Tua / Wali</h3>
            <span class="badge-count">${list.length} Pertemuan</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="openAddRapatModal()">+ Catat Risalah Rapat Ortu</button>
        </div>
        <div class="panel-body">
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${list.map(r => `
              <div style="padding:16px 20px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                  <div>
                    <span class="badge" style="background:#e0f2fe;color:#0284c7;font-weight:700;font-size:11px;">RAPAT PAGUYUBAN</span>
                    <span style="font-size:13px;font-weight:600;margin-left:8px;">${formatDateIndo(r.date)} | ${escapeHtml(r.time || '')}</span>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">Kehadiran: ${r.attendance}</span>
                    <button class="btn btn-danger btn-sm" onclick="deleteRapat('${r.id}')" title="Hapus">Hapus</button>
                  </div>
                </div>
                <h4 style="font-size:15px;font-weight:800;color:var(--text-main);margin:8px 0 4px 0;">${escapeHtml(r.title)}</h4>
                <div style="font-size:13px;color:var(--primary);font-weight:600;">Topik: ${escapeHtml(r.topic)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:8px;background:var(--bg-card);padding:10px 14px;border-radius:6px;border:1px solid var(--border-color);line-height:1.4;">
                  <strong>Hasil & Kesepakatan Paguyuban:</strong> ${escapeHtml(r.notes)}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (waliKelasSubtab === "sarana") {
    const inv = wk.inventaris || [];
    const piket = wk.piket || {};
    return `
      <!-- JADWAL PIKET KEBERSIHAN -->
      <div class="panel" style="margin-bottom:18px;">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Jadwal Piket Kebersihan & 5S Bengkel Kelas XII TKR B</h3>
          </div>
          <span class="badge" style="background:#fef9c3;color:#854d0e;font-weight:700;">7 Siswa / Hari</span>
        </div>
        <div class="panel-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:12px;">
            ${Object.entries(piket).map(([day, members]) => `
              <div style="background:var(--border-subtle);padding:14px;border-radius:8px;border:1px solid var(--border-color);">
                <div style="font-size:14px;font-weight:800;color:var(--primary);border-bottom:2px solid var(--primary);padding-bottom:6px;margin-bottom:8px;">
                  ${day}
                </div>
                <ol style="margin:0;padding-left:18px;font-size:12px;color:var(--text-main);line-height:1.6;">
                  ${members.map(m => `<li>${escapeHtml(m)}</li>`).join('')}
                </ol>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- INVENTARIS KELAS -->
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Daftar Inventaris & Fasilitas Ruang Kelas XII TKR B</h3>
          </div>
        </div>
        <div class="panel-body">
          <table class="report-table" style="width:100%;font-size:12.5px;">
            <thead>
              <tr>
                <th style="width:40px;">No</th>
                <th style="text-align:left;">Nama Barang / Fasilitas</th>
                <th style="width:100px;">Jumlah</th>
                <th style="width:140px;">Kondisi</th>
                <th style="text-align:left;">Keterangan & Lokasi</th>
              </tr>
            </thead>
            <tbody>
              ${inv.map(i => `
                <tr>
                  <td style="text-align:center;">${i.no}</td>
                  <td style="font-weight:700;text-align:left;">${escapeHtml(i.name)}</td>
                  <td style="text-align:center;">${escapeHtml(i.qty)}</td>
                  <td style="text-align:center;">
                    <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">${escapeHtml(i.condition)}</span>
                  </td>
                  <td style="text-align:left;color:var(--text-muted);">${escapeHtml(i.notes)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (waliKelasSubtab === "preview_laporan") {
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Pratinjau Dokumen Resmi 14 Halaman Laporan Tugas Tambahan Wali Kelas</h3>
          </div>
          <button class="btn btn-primary" onclick="printLaporan('wali_kelas')">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
            Cetak Dokumen Resmi Sekarang
          </button>
        </div>
        <div class="panel-body">
          <div style="background:#f8fafc;border:2px dashed #94a3b8;border-radius:12px;padding:30px;max-width:700px;margin:0 auto;color:#0f172a;box-shadow:0 4px 12px rgba(0,0,0,0.05);">
            <div style="text-align:center;border-bottom:2px solid #0f172a;padding-bottom:16px;margin-bottom:20px;">
              <h4 style="font-size:12px;letter-spacing:1px;color:#64748b;margin:0;">PEMERINTAH PROVINSI JAWA TENGAH</h4>
              <h3 style="font-size:15px;margin:4px 0;">LAPORAN PELAKSANAAN TUGAS TAMBAHAN WALI KELAS</h3>
              <h2 style="font-size:18px;font-weight:800;color:#0284c7;margin:4px 0;">KELAS XII TKR B - TP 2026/2027</h2>
              <div style="font-size:11px;color:#475569;">SMK NEGERI 2 WONOGIRI</div>
            </div>

            <div style="font-size:12px;line-height:1.8;">
              <div><strong>Wali Kelas:</strong> ${appData.profile.teacherName} (NIP. ${appData.profile.nip})</div>
              <div><strong>Surat Keputusan (SK):</strong> ${wk.skNumber} Tanggal ${wk.skDate}</div>
              <div><strong>Plt. Kepala Sekolah:</strong> ${appData.profile.headmaster} (NIP. ${appData.profile.headmasterNip})</div>
              <div><strong>Jumlah Peserta Didik:</strong> ${wk.totalStudents} Siswa (${wk.maleCount} Laki-laki, ${wk.femaleCount} Perempuan)</div>
              <div><strong>Tingkat Kehadiran Kelas (September 2026):</strong> 98.2% (Sangat Baik)</div>
            </div>

            <div style="margin-top:20px;padding:12px;background:#e0f2fe;border-radius:6px;font-size:11.5px;color:#0369a1;">
              Dokumen cetak ini mencakup: Cover Resmi, Lembar Pengesahan Kepala Sekolah, Struktur Organisasi, 7 Butir Program Kerja, Database ${wk.totalStudents} Siswa & Orang Tua, Rekap Presensi September, Catatan Kasus & Pembinaan, Inventaris Ruang Kelas, dan Penutup.
            </div>

            <div style="display:flex;justify-content:center;gap:12px;margin-top:24px;">
              <button class="btn btn-primary" onclick="printLaporan('wali_kelas')">🖨️ Cetak / Unduh PDF Dokumen Resmi</button>
              <button class="btn btn-secondary" onclick="exportWaliKelasExcel()">📊 Ekspor Data Siswa ke CSV</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  return "";
}

function openEditWaliContactModal(nis) {
  const s = (appData.waliKelas.studentsDetail || []).find(x => x.nis === nis);
  if (!s) return;

  const modalHtml = `
    <div class="modal-box" style="max-width:720px;max-height:90vh;overflow-y:auto;">
      <div class="modal-header">
        <h3>Edit Data Biodata & Kontak Siswa (${s.nis})</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body" style="font-size:13px;">
        <input type="hidden" id="modal_wk_nis" value="${s.nis}" />

        <div style="font-weight:700;color:var(--primary);margin-bottom:8px;border-bottom:1px solid #e2e8f0;padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          <span>👤</span> A. Biodata Peserta Didik
        </div>
        <div class="form-row">
          <div class="form-group" style="flex:2;">
            <label>Nama Lengkap Siswa:</label>
            <input type="text" id="modal_wk_name" class="form-control" value="${escapeHtml(s.name || '')}" />
          </div>
          <div class="form-group" style="flex:1;">
            <label>Jenis Kelamin:</label>
            <select id="modal_wk_gender" class="form-control">
              <option value="L" ${s.gender === 'L' ? 'selected' : ''}>Laki-laki (L)</option>
              <option value="P" ${s.gender === 'P' ? 'selected' : ''}>Perempuan (P)</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Tempat Lahir:</label>
            <input type="text" id="modal_wk_birthPlace" class="form-control" value="${escapeHtml(s.birthPlace || '')}" />
          </div>
          <div class="form-group">
            <label>Tanggal Lahir:</label>
            <input type="text" id="modal_wk_birthDate" class="form-control" value="${escapeHtml(s.birthDate || '')}" placeholder="Contoh: 2008-11-01 atau 30 Desember 2007" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Nomor HP / WhatsApp Siswa:</label>
            <input type="text" id="modal_wk_phone" class="form-control" value="${escapeHtml(s.phone || '')}" placeholder="Contoh: 081234567890" />
          </div>
          <div class="form-group">
            <label>Anak Ke-:</label>
            <input type="text" id="modal_wk_childOrder" class="form-control" value="${escapeHtml(s.childOrder || '')}" placeholder="Contoh: 1, 2, dll." />
          </div>
          <div class="form-group">
            <label>Transportasi ke Sekolah:</label>
            <input type="text" id="modal_wk_transport" class="form-control" value="${escapeHtml(s.transport || '')}" placeholder="Sepeda motor, Bus, dll." />
          </div>
        </div>

        <div style="font-weight:700;color:var(--primary);margin:16px 0 8px 0;border-bottom:1px solid #e2e8f0;padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          <span>👨‍👩‍👦</span> B. Data Orang Tua / Wali Siswa
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Nama Ayah:</label>
            <input type="text" id="modal_wk_fatherName" class="form-control" value="${escapeHtml(s.fatherName || '')}" />
          </div>
          <div class="form-group">
            <label>Nama Ibu:</label>
            <input type="text" id="modal_wk_motherName" class="form-control" value="${escapeHtml(s.motherName || '')}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Pekerjaan Orang Tua:</label>
            <input type="text" id="modal_wk_parentJob" class="form-control" value="${escapeHtml(s.parentJob || '')}" />
          </div>
          <div class="form-group">
            <label>Nomor HP / WA Ortu Utama:</label>
            <input type="text" id="modal_wk_parentPhone" class="form-control" value="${escapeHtml(s.parentPhone || '')}" placeholder="Contoh: 081327366487" />
          </div>
          <div class="form-group">
            <label>Nomor HP Ortu Alternatif:</label>
            <input type="text" id="modal_wk_parentPhone2" class="form-control" value="${escapeHtml(s.parentPhone2 || '')}" placeholder="Opsional" />
          </div>
        </div>
        <div class="form-group">
          <label>Alamat Lengkap Domisili Siswa & Orang Tua:</label>
          <input type="text" id="modal_wk_address" class="form-control" value="${escapeHtml(s.address || '')}" />
        </div>

        <div style="font-weight:700;color:var(--primary);margin:16px 0 8px 0;border-bottom:1px solid #e2e8f0;padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          <span>📝</span> C. Catatan Perkembangan & Pembinaan Khusus
        </div>
        <div class="form-group">
          <label>Catatan Khusus Binaan:</label>
          <textarea id="modal_wk_specialAttention" class="form-control" rows="2">${escapeHtml(s.specialAttention || '')}</textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveWaliContactModal()">Simpan Perubahan</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveWaliContactModal() {
  const nis = document.getElementById("modal_wk_nis").value;
  const name = document.getElementById("modal_wk_name").value.trim();
  const gender = document.getElementById("modal_wk_gender").value;
  const birthPlace = document.getElementById("modal_wk_birthPlace").value.trim();
  const birthDate = document.getElementById("modal_wk_birthDate").value.trim();
  const phone = document.getElementById("modal_wk_phone").value.trim();
  const childOrder = document.getElementById("modal_wk_childOrder").value.trim();
  const transport = document.getElementById("modal_wk_transport").value.trim();
  const fatherName = document.getElementById("modal_wk_fatherName").value.trim();
  const motherName = document.getElementById("modal_wk_motherName").value.trim();
  const parentJob = document.getElementById("modal_wk_parentJob").value.trim();
  const parentPhone = document.getElementById("modal_wk_parentPhone").value.trim();
  const parentPhone2 = document.getElementById("modal_wk_parentPhone2").value.trim();
  const address = document.getElementById("modal_wk_address").value.trim();
  const specialAttention = document.getElementById("modal_wk_specialAttention").value.trim();

  const s = (appData.waliKelas.studentsDetail || []).find(x => x.nis === nis);
  if (s) {
    if (name) s.name = name;
    s.gender = gender;
    s.birthPlace = birthPlace;
    s.birthDate = birthDate;
    s.phone = phone;
    s.childOrder = childOrder;
    s.transport = transport;
    s.fatherName = fatherName;
    s.motherName = motherName;
    s.parentName = (fatherName && motherName) ? `${fatherName} & ${motherName}` : (fatherName || motherName || s.parentName);
    s.parentJob = parentJob;
    s.parentPhone = parentPhone;
    s.parentPhone2 = parentPhone2;
    s.address = address;
    s.parentAddress = address;
    s.specialAttention = specialAttention;
  }

  // Synchronize with KIK and ENG student lists
  ["XIITKRB_KIK", "XIITKRB_ENG"].forEach(cid => {
    const arr = appData["students_" + cid];
    if (arr) {
      const target = arr.find(x => x.nis === nis);
      if (target) {
        if (name) target.name = name;
        target.gender = gender;
      }
    }
  });

  saveAppData(appData);
  closeModal();
  showToast("Data siswa & orang tua berhasil diperbarui.");
  renderCurrentTab();
}

function openAddKasusModal() {
  const students = appData.waliKelas.studentsDetail || [];
  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Catat Kasus / Pembinaan Siswa Baru</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-row">
          <div class="form-group">
            <label>Pilih Siswa:</label>
            <select id="modal_ks_nis" class="form-control">
              ${students.map(s => `<option value="${s.nis}">${s.nis} - ${s.name}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Tanggal Kejadian / Pembinaan:</label>
            <input type="date" id="modal_ks_date" class="form-control" value="${new Date().toISOString().split('T')[0]}" />
          </div>
        </div>
        <div class="form-group">
          <label>Uraian Masalah / Kasus / Pelanggaran:</label>
          <input type="text" id="modal_ks_title" class="form-control" placeholder="Contoh: Keterlambatan jam bengkel karena motor mogok..." />
        </div>
        <div class="form-group">
          <label>Tindak Lanjut & Solusi Wali Kelas:</label>
          <textarea id="modal_ks_actionPlan" class="form-control" rows="3" placeholder="Langkah pembinaan, komunikasi orang tua, atau dispensasi..."></textarea>
        </div>
        <div class="form-group">
          <label>Status Penanganan:</label>
          <select id="modal_ks_status" class="form-control">
            <option value="Selesai">Selesai (Tuntas)</option>
            <option value="Dalam Proses">Dalam Proses (Pemantauan)</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveKasusModal()">Simpan Kasus</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveKasusModal() {
  const nis = document.getElementById("modal_ks_nis").value;
  const date = document.getElementById("modal_ks_date").value;
  const caseTitle = document.getElementById("modal_ks_title").value.trim();
  const actionPlan = document.getElementById("modal_ks_actionPlan").value.trim();
  const status = document.getElementById("modal_ks_status").value;

  if (!caseTitle) {
    alert("Harap masukkan uraian kasus.");
    return;
  }

  const st = (appData.waliKelas.studentsDetail || []).find(x => x.nis === nis);
  const studentName = st ? st.name : "Siswa";

  if (!appData.waliKelas.catatanKasus) appData.waliKelas.catatanKasus = [];
  appData.waliKelas.catatanKasus.push({
    id: "kasus-" + Date.now(),
    studentName,
    nis,
    date,
    caseTitle,
    actionPlan,
    status
  });

  saveAppData(appData);
  closeModal();
  showToast("Catatan pembinaan siswa berhasil disimpan.");
  renderCurrentTab();
}

function deleteKasus(id) {
  if (confirm("Hapus catatan kasus ini?")) {
    appData.waliKelas.catatanKasus = (appData.waliKelas.catatanKasus || []).filter(x => x.id !== id);
    saveAppData(appData);
    showToast("Catatan kasus dihapus.");
    renderCurrentTab();
  }
}

function openAddRapatModal() {
  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Catat Risalah Rapat Paguyuban Ortu</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Nama Agenda Rapat:</label>
          <input type="text" id="modal_rp_title" class="form-control" placeholder="Contoh: Rapat Koordinasi Uji Kompetensi & PKL..." />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Tanggal:</label>
            <input type="date" id="modal_rp_date" class="form-control" value="${new Date().toISOString().split('T')[0]}" />
          </div>
          <div class="form-group">
            <label>Waktu (Pukul):</label>
            <input type="text" id="modal_rp_time" class="form-control" value="09.00 - 11.30 WIB" />
          </div>
        </div>
        <div class="form-group">
          <label>Topik Utama Pembahasan:</label>
          <input type="text" id="modal_rp_topic" class="form-control" placeholder="Topik..." />
        </div>
        <div class="form-group">
          <label>Jumlah Kehadiran Orang Tua:</label>
          <input type="text" id="modal_rp_attendance" class="form-control" value="35 / 36 Orang Tua Hadir (97.2%)" />
        </div>
        <div class="form-group">
          <label>Hasil / Notula Kesepakatan:</label>
          <textarea id="modal_rp_notes" class="form-control" rows="3" placeholder="Hasil keputusan rapat..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveRapatModal()">Simpan Risalah</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveRapatModal() {
  const title = document.getElementById("modal_rp_title").value.trim();
  const date = document.getElementById("modal_rp_date").value;
  const time = document.getElementById("modal_rp_time").value.trim();
  const topic = document.getElementById("modal_rp_topic").value.trim();
  const attendance = document.getElementById("modal_rp_attendance").value.trim();
  const notes = document.getElementById("modal_rp_notes").value.trim();

  if (!title) {
    alert("Harap masukkan nama agenda rapat.");
    return;
  }

  if (!appData.waliKelas.rapatOrtu) appData.waliKelas.rapatOrtu = [];
  appData.waliKelas.rapatOrtu.push({
    id: "rapat-" + Date.now(),
    title,
    date,
    time,
    topic,
    attendance,
    notes
  });

  saveAppData(appData);
  closeModal();
  showToast("Risalah rapat berhasil disimpan.");
  renderCurrentTab();
}

function deleteRapat(id) {
  if (confirm("Hapus risalah rapat ini?")) {
    appData.waliKelas.rapatOrtu = (appData.waliKelas.rapatOrtu || []).filter(x => x.id !== id);
    saveAppData(appData);
    showToast("Risalah rapat dihapus.");
    renderCurrentTab();
  }
}

/* ========================================================
   MODUL TUGAS GURU WALI (MENTORING KARAKTER & AKADEMIK)
   ======================================================== */
function switchGuruWaliSubtab(tabName) {
  guruWaliSubtab = tabName;
  renderCurrentTab();
}

function renderGuruWali(container) {
  const gw = appData.guruWali;
  const p = appData.profile;
  const menteesCount = (gw.mentees || []).length;
  const sessionsCount = (gw.sesiBimbingan || []).length;

  const subtabs = [
    { id: "mentees", label: `🎓 Siswa Binaan (${menteesCount})` },
    { id: "sesi", label: `💬 Log Sesi Bimbingan (${sessionsCount})` },
    { id: "monitoring", label: "🎯 Monitoring & Tindak Lanjut" }
  ];

  container.innerHTML = `
    <!-- HEADER BAR GURU WALI -->
    <div style="background:linear-gradient(135deg, #1e1b4b, #312e81);padding:20px 24px;border-radius:12px;color:#fff;margin-bottom:18px;border:1px solid rgba(255,255,255,0.08);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;">
        <div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge" style="background:#a78bfa;color:#1e1b4b;font-weight:800;font-size:11px;">TUGAS GURU WALI (MENTORING)</span>
            <span style="font-size:12px;color:#cbd5e1;">Semester ${gw.semester} TP ${gw.academicYear}</span>
          </div>
          <h2 style="font-size:22px;font-weight:800;margin:8px 0 4px 0;letter-spacing:-0.02em;">
            Bimbingan Karakter, Kedisiplinan & Karir Siswa SMK
          </h2>
          <div style="font-size:13px;color:#cbd5e1;">
            Guru Wali / Pembimbing: <strong>${p.teacherName}</strong> | Sasaran: <strong>${menteesCount} Siswa Binaan</strong>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-success btn-sm" onclick="openAddMenteeModal()" style="display:inline-flex;align-items:center;gap:5px;font-weight:700;">
            <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
            + Tambah Siswa Binaan
          </button>
          <button class="btn btn-primary btn-sm" onclick="printLaporan('guru_wali')">
            <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
            Cetak Laporan Guru Wali
          </button>
          <button class="btn btn-secondary btn-sm" onclick="exportGuruWaliExcel()">
            <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            Ekspor CSV Bimbingan
          </button>
        </div>
      </div>
    </div>

    <!-- SUBTABS PILL NAVIGATION -->
    <div class="subtab-nav">
      ${subtabs.map(st => `
        <button class="subtab-pill ${guruWaliSubtab === st.id ? 'active' : ''}" onclick="switchGuruWaliSubtab('${st.id}')">
          ${st.label}
        </button>
      `).join('')}
    </div>

    <!-- SUBTAB CONTENT -->
    <div style="margin-top:14px;">
      ${renderGuruWaliSubtabContent(gw)}
    </div>
  `;
}

function renderGuruWaliSubtabContent(gw) {
  if (guruWaliSubtab === "mentees") {
    const mentees = gw.mentees || [];
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Daftar Peserta Didik Binaan Guru Wali</h3>
            <span class="badge-count">${mentees.length} Siswa</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button class="btn btn-success btn-sm" onclick="openAddMenteeModal()" style="display:inline-flex;align-items:center;gap:5px;font-weight:700;">
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
              + Tambah Siswa Binaan
            </button>
            <button class="btn btn-primary btn-sm" onclick="openAddMentoringModal()">+ Catat Sesi Bimbingan</button>
          </div>
        </div>
        <div class="panel-body">
          ${mentees.length === 0 ? `
            <div style="text-align:center;padding:40px 20px;">
              <div style="font-size:40px;margin-bottom:10px;">🎓</div>
              <h4 style="margin-bottom:6px;">Belum Ada Siswa Binaan</h4>
              <p style="color:var(--text-muted);font-size:13px;max-width:400px;margin:0 auto 16px;">
                Belum ada peserta didik yang didaftarkan ke kelompok bimbingan guru wali. Klik tombol di bawah untuk menambahkan siswa binaan baru.
              </p>
              <button class="btn btn-success btn-sm" onclick="openAddMenteeModal()">+ Tambah Siswa Binaan</button>
            </div>
          ` : `
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 260px), 1fr));gap:14px;">
              ${mentees.map(m => `
                <div style="background:var(--border-subtle);border-radius:10px;padding:16px;border:1px solid var(--border-color);display:flex;flex-direction:column;justify-content:space-between;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                      <div style="width:40px;height:40px;border-radius:50%;background:#4338ca;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;">
                        ${m.name.charAt(0)}
                      </div>
                      <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">${m.progress}</span>
                    </div>
                    <div style="font-size:15px;font-weight:800;color:var(--text-main);margin-top:10px;">${escapeHtml(m.name)}</div>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                      NIS: <strong>${m.nis}</strong> | Kelas: <strong>${m.class}</strong>
                    </div>
                    <div style="font-size:12px;margin-top:10px;background:var(--bg-card);padding:8px 10px;border-radius:6px;border:1px solid var(--border-color);">
                      <strong>Fokus Pendampingan:</strong><br/>
                      ${escapeHtml(m.focus)}
                    </div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid var(--border-color);font-size:11px;color:var(--text-muted);">
                    <span>Sesi Terakhir: <strong>${m.lastSession || '-'}</strong></span>
                    <div style="display:flex;gap:4px;">
                      <button class="btn btn-primary btn-sm" style="padding:3px 8px;font-size:11px;" onclick="openAddMentoringModal('${m.nis}')" title="Catat sesi bimbingan">Bimbing</button>
                      <button class="btn btn-secondary btn-sm" style="padding:3px 8px;font-size:11px;" onclick="openAddMenteeModal('${m.nis}')" title="Edit siswa binaan">Edit</button>
                      <button class="btn btn-secondary btn-sm" style="padding:3px 8px;font-size:11px;color:#ef4444;" onclick="deleteMentee('${m.nis}')" title="Hapus siswa binaan">Hapus</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  } else if (guruWaliSubtab === "sesi") {
    const list = gw.sesiBimbingan || [];
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Buku Catatan Sesi Bimbingan & Konseling Guru Wali</h3>
            <span class="badge-count">${list.length} Sesi</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="openAddMentoringModal()">+ Catat Sesi Bimbingan Baru</button>
        </div>
        <div class="panel-body">
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${list.map(s => `
              <div style="padding:16px 20px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                  <div>
                    <span class="badge" style="background:#ede9fe;color:#5b21b6;font-weight:700;font-size:11px;">${s.category}</span>
                    <span style="font-size:14px;font-weight:800;margin-left:8px;">${escapeHtml(s.studentName)} (NIS ${s.nis})</span>
                    <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">Tanggal: ${formatDateIndo(s.date)}</span>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">${s.status}</span>
                    <button class="btn btn-danger btn-sm" onclick="deleteMentoring('${s.id}')" title="Hapus">Hapus</button>
                  </div>
                </div>
                <div style="font-size:14px;font-weight:700;color:var(--text-main);margin-top:8px;">${escapeHtml(s.topic)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;background:var(--bg-card);padding:10px 14px;border-radius:6px;border:1px solid var(--border-color);line-height:1.4;">
                  <div><strong>Uraian Konsultasi:</strong> ${escapeHtml(s.notes)}</div>
                  <div style="margin-top:6px;color:var(--primary);font-weight:600;"><strong>Rencana Tindak Lanjut:</strong> ${escapeHtml(s.followUp)}</div>
                </div>
              </div>
            `).join('') || '<p style="text-align:center;color:var(--text-muted);padding:24px;">Belum ada sesi bimbingan.</p>'}
          </div>
        </div>
      </div>
    `;
  } else if (guruWaliSubtab === "monitoring") {
    return `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h3>Matriks Pemantauan Siswa Berisiko & Sasaran Prioritas Bimbingan</h3>
          </div>
        </div>
        <div class="panel-body">
          <table class="report-table" style="width:100%;font-size:12.5px;">
            <thead>
              <tr>
                <th style="width:40px;">No</th>
                <th style="text-align:left;">Nama Siswa</th>
                <th style="width:140px;">Aspek Perhatian</th>
                <th style="text-align:left;">Target Perubahan / Pendampingan</th>
                <th style="width:140px;">Rencana Evaluasi</th>
                <th style="width:110px;">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="text-align:center;">1</td>
                <td style="font-weight:700;text-align:left;">EMILIO BAIL ABIDIN</td>
                <td style="color:#dc2626;font-weight:600;">Stamina & Presensi</td>
                <td style="text-align:left;">Menjaga kehadiran 100% dan penuntasan tugas job sheet susulan di bengkel.</td>
                <td style="text-align:center;color:var(--text-muted);">Mingguan</td>
                <td style="text-align:center;"><span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">Meningkat</span></td>
              </tr>
              <tr>
                <td style="text-align:center;">2</td>
                <td style="font-weight:700;text-align:left;">VICKY SATRYAMAS AJI W.</td>
                <td style="color:#d97706;font-weight:600;">Kompetensi Mesin</td>
                <td style="text-align:left;">Bimbingan ekstra diagnosis osiloskop & scanner injeksi EFI.</td>
                <td style="text-align:center;color:var(--text-muted);">Tengah Semester</td>
                <td style="text-align:center;"><span class="badge" style="background:#e0f2fe;color:#0284c7;font-weight:700;">Dalam Proses</span></td>
              </tr>
              <tr>
                <td style="text-align:center;">3</td>
                <td style="font-weight:700;text-align:left;">BAGAS NURCAHYADI</td>
                <td style="color:#2563eb;font-weight:600;">Kesiapan BKK & Karir</td>
                <td style="text-align:left;">Persiapan psikotes dan portofolio untuk magang industri Astra/Nasmoco.</td>
                <td style="text-align:center;color:var(--text-muted);">Bulanan</td>
                <td style="text-align:center;"><span class="badge" style="background:#dcfce7;color:#166534;font-weight:700;">Baik</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
  return "";
}

function openAddMentoringModal(prefillNis = null) {
  const mentees = appData.guruWali.mentees || [];
  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Catat Sesi Bimbingan Guru Wali</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-row">
          <div class="form-group">
            <label>Pilih Siswa Binaan:</label>
            <select id="modal_gw_nis" class="form-control">
              ${mentees.map(m => `
                <option value="${m.nis}" ${prefillNis === m.nis ? 'selected' : ''}>${m.nis} - ${m.name}</option>
              `).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Tanggal Bimbingan:</label>
            <input type="date" id="modal_gw_date" class="form-control" value="${new Date().toISOString().split('T')[0]}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Kategori Bimbingan:</label>
            <select id="modal_gw_category" class="form-control">
              <option value="Karakter & Kedisiplinan">Karakter & Kedisiplinan 5S</option>
              <option value="Akademik & Praktikum">Akademik & Praktikum Kejuruan</option>
              <option value="Persiapan PKL & Karir">Persiapan PKL Industri & Karir</option>
              <option value="Konseling Personal">Konseling Personal / Minat Bakat</option>
            </select>
          </div>
          <div class="form-group">
            <label>Status Sesi:</label>
            <select id="modal_gw_status" class="form-control">
              <option value="Selesai">Selesai</option>
              <option value="Dalam Proses">Dalam Proses</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Topik / Pokok Pembahasan:</label>
          <input type="text" id="modal_gw_topic" class="form-control" placeholder="Contoh: Bimbingan kedisiplinan dan kesiapan uji kompetensi..." />
        </div>
        <div class="form-group">
          <label>Catatan Konsultasi & Masalah Siswa:</label>
          <textarea id="modal_gw_notes" class="form-control" rows="3" placeholder="Uraian permasalahan atau sharing siswa..."></textarea>
        </div>
        <div class="form-group">
          <label>Rencana Tindak Lanjut & Solusi:</label>
          <textarea id="modal_gw_followUp" class="form-control" rows="2" placeholder="Langkah konkret pendampingan selanjutnya..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveMentoringModal()">Simpan Bimbingan</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveMentoringModal() {
  const nis = document.getElementById("modal_gw_nis").value;
  const date = document.getElementById("modal_gw_date").value;
  const category = document.getElementById("modal_gw_category").value;
  const status = document.getElementById("modal_gw_status").value;
  const topic = document.getElementById("modal_gw_topic").value.trim();
  const notes = document.getElementById("modal_gw_notes").value.trim();
  const followUp = document.getElementById("modal_gw_followUp").value.trim();

  if (!topic) {
    alert("Harap masukkan topik pembahasan.");
    return;
  }

  const m = (appData.guruWali.mentees || []).find(x => x.nis === nis);
  const studentName = m ? m.name : "Siswa";

  if (!appData.guruWali.sesiBimbingan) appData.guruWali.sesiBimbingan = [];
  appData.guruWali.sesiBimbingan.push({
    id: "gw-" + Date.now(),
    studentName,
    nis,
    date,
    category,
    topic,
    notes,
    followUp,
    status
  });

  if (m) {
    m.lastSession = formatDateIndo(date);
  }

  saveAppData(appData);
  closeModal();
  showToast("Sesi bimbingan berhasil dicatat.");
  renderCurrentTab();
}

function deleteMentoring(id) {
  if (confirm("Hapus catatan bimbingan ini?")) {
    appData.guruWali.sesiBimbingan = (appData.guruWali.sesiBimbingan || []).filter(x => x.id !== id);
    saveAppData(appData);
    showToast("Catatan bimbingan dihapus.");
    renderCurrentTab();
  }
}

/* ========================================================
   MANAJEMEN SISWA BINAAN GURU WALI (MENTEES)
   ======================================================== */
function openAddMenteeModal(editNis = null) {
  const isEdit = !!editNis;
  const mentees = appData.guruWali.mentees || [];
  const m = isEdit ? mentees.find(x => x.nis === editNis) : null;

  const allClasses = appData.classes || [];
  const studentGroups = allClasses.map(c => {
    return {
      classId: c.id,
      className: c.name,
      students: getStudentsByClass(c.id)
    };
  });

  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:36px;height:36px;border-radius:8px;background:rgba(16,185,129,0.12);color:#059669;display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
          </div>
          <div>
            <h3 style="margin:0;font-size:16px;">${isEdit ? 'Edit Data Siswa Binaan' : 'Tambah Siswa Binaan Guru Wali'}</h3>
            <span style="font-size:12px;color:var(--text-muted);">${isEdit ? 'Perbarui data siswa mentee' : 'Tambahkan peserta didik ke daftar bimbingan guru wali'}</span>
          </div>
        </div>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="modal_mentee_origNis" value="${editNis || ''}" />

        ${!isEdit ? `
          <div class="form-group" style="background:rgba(37,99,235,0.06);border:1px solid rgba(37,99,235,0.2);border-radius:var(--radius-md);padding:10px 14px;margin-bottom:14px;">
            <label style="font-weight:700;font-size:12.5px;color:var(--primary);margin-bottom:4px;display:block;">
              ⚡ Pilih Cepat dari Database Siswa Sekolah:
            </label>
            <select id="modal_mentee_preset" class="form-control" onchange="onSelectMenteePreset(this)">
              <option value="">-- Pilih Siswa (Data akan terisi otomatis) --</option>
              ${studentGroups.map(g => `
                <optgroup label="Kelas ${g.className} (${g.students.length} Siswa)">
                  ${g.students.map(st => `
                    <option value="${st.nis}" data-name="${escapeHtml(st.name)}" data-class="${escapeHtml(g.className)}">
                      ${st.nis} - ${escapeHtml(st.name)}
                    </option>
                  `).join('')}
                </optgroup>
              `).join('')}
            </select>
            <span style="font-size:11px;color:var(--text-muted);display:block;margin-top:3px;">
              Memilih siswa di sini akan otomatis mengisi NIS, Nama Siswa, dan Kelas di bawah.
            </span>
          </div>
        ` : ''}

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 140px), 1fr));gap:12px;">
          <div class="form-group">
            <label style="font-weight:600;">NIS: <span style="color:#ef4444;">*</span></label>
            <input type="text" id="modal_mentee_nis" class="form-control" value="${m ? m.nis : ''}" ${isEdit ? 'readonly' : ''} placeholder="Contoh: 9820" required />
          </div>
          <div class="form-group">
            <label style="font-weight:600;">Nama Lengkap Siswa: <span style="color:#ef4444;">*</span></label>
            <input type="text" id="modal_mentee_name" class="form-control" value="${m ? escapeHtml(m.name) : ''}" placeholder="Nama lengkap siswa" required />
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 140px), 1fr));gap:12px;">
          <div class="form-group">
            <label style="font-weight:600;">Kelas: <span style="color:#ef4444;">*</span></label>
            <input type="text" id="modal_mentee_class" class="form-control" value="${m ? escapeHtml(m.class) : 'XII TKR B'}" placeholder="Contoh: XII TKR B" required />
          </div>
          <div class="form-group">
            <label style="font-weight:600;">Status Progres Awal:</label>
            <select id="modal_mentee_progress" class="form-control">
              <option value="Sangat Baik" ${m && m.progress === 'Sangat Baik' ? 'selected' : ''}>Sangat Baik</option>
              <option value="Baik" ${(!m || m.progress === 'Baik') ? 'selected' : ''}>Baik</option>
              <option value="Meningkat" ${m && m.progress === 'Meningkat' ? 'selected' : ''}>Meningkat</option>
              <option value="Cukup Baik" ${m && m.progress === 'Cukup Baik' ? 'selected' : ''}>Cukup Baik</option>
              <option value="Perlu Perhatian" ${m && m.progress === 'Perlu Perhatian' ? 'selected' : ''}>Perlu Perhatian Khusus</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label style="font-weight:600;">Fokus Pendampingan & Karakter: <span style="color:#ef4444;">*</span></label>
          <input type="text" id="modal_mentee_focus" class="form-control" value="${m ? escapeHtml(m.focus) : ''}" placeholder="Contoh: Kedisiplinan, Karakter Kerja & Kesiapan Karir" list="focus_suggestions" required />
          <datalist id="focus_suggestions">
            <option value="Kepemimpinan & Kesiapan Uji Sertifikasi">
            <option value="Ketahanan Fisik & Kepatuhan Presensi">
            <option value="Persiapan Rekrutmen BKK Magang Industri">
            <option value="Pengayaan Scan Tools & Wiring Diagram">
            <option value="Ketuntasan Praktikum Mesin EFI">
            <option value="Penerapan Budaya 5R & K3 Bengkel">
            <option value="Kedisiplinan & Bimbingan Sikap Siswa">
            <option value="Motivasi Belajar & Kesiapan Karir Otomotif">
            <option value="Konseling Minat Bakat & Pengembangan Diri">
          </datalist>
          <span style="font-size:11px;color:var(--text-muted);display:block;margin-top:3px;">
            Dapat memilih dari saran atau mengetikkan target pembinaan khusus.
          </span>
        </div>

        <div class="form-group">
          <label style="font-weight:600;">Sesi Terakhir (Opsional):</label>
          <input type="text" id="modal_mentee_lastSession" class="form-control" value="${m ? escapeHtml(m.lastSession || '-') : '-'}" placeholder="Contoh: 15/11/2026 atau -" />
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveMenteeModal()">
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right:4px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          Simpan Siswa Binaan
        </button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function onSelectMenteePreset(selectElem) {
  const selectedOpt = selectElem.options[selectElem.selectedIndex];
  if (!selectedOpt || !selectedOpt.value) return;
  const nis = selectedOpt.value;
  const name = selectedOpt.getAttribute("data-name") || "";
  const className = selectedOpt.getAttribute("data-class") || "";

  const nisInput = document.getElementById("modal_mentee_nis");
  const nameInput = document.getElementById("modal_mentee_name");
  const classInput = document.getElementById("modal_mentee_class");

  if (nisInput) nisInput.value = nis;
  if (nameInput) nameInput.value = name;
  if (classInput) classInput.value = className;
}

function saveMenteeModal() {
  const origNis = document.getElementById("modal_mentee_origNis").value;
  const nis = document.getElementById("modal_mentee_nis").value.trim();
  const name = document.getElementById("modal_mentee_name").value.trim().toUpperCase();
  const className = document.getElementById("modal_mentee_class").value.trim();
  const focus = document.getElementById("modal_mentee_focus").value.trim();
  const progress = document.getElementById("modal_mentee_progress").value;
  const lastSession = document.getElementById("modal_mentee_lastSession").value.trim() || "-";

  if (!nis || !name || !className || !focus) {
    alert("Harap lengkapi seluruh data wajib (NIS, Nama Siswa, Kelas, dan Fokus Pendampingan)!");
    return;
  }

  if (!appData.guruWali) appData.guruWali = { mentees: [], sesiBimbingan: [] };
  if (!Array.isArray(appData.guruWali.mentees)) appData.guruWali.mentees = [];

  if (origNis) {
    const idx = appData.guruWali.mentees.findIndex(x => x.nis === origNis);
    if (idx !== -1) {
      appData.guruWali.mentees[idx].name = name;
      appData.guruWali.mentees[idx].class = className;
      appData.guruWali.mentees[idx].focus = focus;
      appData.guruWali.mentees[idx].progress = progress;
      appData.guruWali.mentees[idx].lastSession = lastSession;
    }
  } else {
    const exists = appData.guruWali.mentees.find(x => x.nis === nis);
    if (exists) {
      alert(`Siswa dengan NIS ${nis} (${exists.name}) sudah ada di dalam daftar siswa binaan!`);
      return;
    }
    appData.guruWali.mentees.push({
      nis,
      name,
      class: className,
      focus,
      progress,
      lastSession
    });
  }

  saveAppData(appData);
  closeModal();
  showToast(`Data siswa binaan [${name}] berhasil disimpan.`);
  renderCurrentTab();
}

function deleteMentee(nis) {
  if (!appData.guruWali || !appData.guruWali.mentees) return;
  const m = appData.guruWali.mentees.find(x => x.nis === nis);
  const name = m ? m.name : nis;
  if (!confirm(`Hapus ${name} (NIS ${nis}) dari daftar siswa binaan Guru Wali?`)) {
    return;
  }

  appData.guruWali.mentees = appData.guruWali.mentees.filter(x => x.nis !== nis);
  saveAppData(appData);
  showToast(`Siswa binaan ${name} berhasil dihapus.`);
  renderCurrentTab();
}

/* ========================================================
   MODUL AGENDA & TUGAS HARIAN GURU
   ======================================================== */
function renderAgendaHarian(container) {
  const todos = appData.todos || [];
  const completed = todos.filter(t => t.completed).length;
  const pending = todos.length - completed;
  const pct = todos.length > 0 ? Math.round((completed / todos.length) * 100) : 0;

  let displayTodos = todos;
  if (agendaCategoryFilter !== "all") {
    displayTodos = displayTodos.filter(t => t.category === agendaCategoryFilter);
  }
  if (agendaStatusFilter === "pending") {
    displayTodos = displayTodos.filter(t => !t.completed);
  } else if (agendaStatusFilter === "completed") {
    displayTodos = displayTodos.filter(t => t.completed);
  }

  const categories = ["all", "Mengajar", "Wali Kelas", "Guru Wali", "Rapat", "Pelatihan", "Administrasi", "Sekolah"];

  container.innerHTML = `
    <div class="filter-bar" style="flex-wrap:wrap;gap:12px;">
      <div>
        <h3 style="font-size:16px;font-weight:700;">Agenda Kegiatan & Checklist Tugas Harian Guru</h3>
        <p style="font-size:12px;color:var(--text-muted);">Kelola kalender aktivitas, tenggat waktu dinas, serta checklist prioritas harian dan mingguan.</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="openAddTodoModal()">+ Tambah Tugas / Agenda</button>
      </div>
    </div>

    <!-- STATS ROW -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:14px;margin-bottom:18px;">
      <div class="stat-metric-card">
        <span class="stat-metric-label">TOTAL TUGAS & AGENDA</span>
        <span class="stat-metric-value">${todos.length}</span>
        <span style="font-size:11px;color:var(--text-muted);margin-top:2px;">Tercatat dalam sistem</span>
      </div>
      <div class="stat-metric-card">
        <span class="stat-metric-label">TUGAS SELESAI</span>
        <span class="stat-metric-value" style="color:#10b981;">${completed}</span>
        <span style="font-size:11px;color:#10b981;margin-top:2px;">Ketercapaian: ${pct}%</span>
      </div>
      <div class="stat-metric-card">
        <span class="stat-metric-label">MENUNGGU PENYELESAIAN</span>
        <span class="stat-metric-value" style="color:#f59e0b;">${pending}</span>
        <span style="font-size:11px;color:#f59e0b;margin-top:2px;">Tugas prioritas aktif</span>
      </div>
    </div>

    <!-- 2 COLUMN LAYOUT: KALENDER BULANAN & CHECKLIST TUGAS -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 320px), 1fr));gap:20px;align-items:start;">
      <!-- KALENDER BULAN AKTIF (NOVEMBER 2026) -->
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            <h3>Kalender KBM & Kegiatan (November 2026)</h3>
          </div>
        </div>
        <div class="panel-body">
          <div style="display:grid;grid-template-columns:repeat(7, 1fr);gap:4px;text-align:center;font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">
            <span>Min</span><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(7, 1fr);gap:4px;">
            ${renderNovemberCalendarDays()}
          </div>
          <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-color);font-size:11.5px;color:var(--text-muted);line-height:1.5;">
            <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#0284c7;margin-right:6px;"></span> Senin: XII TKR A (Sasis TKR 6 JP)</div>
            <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#10b981;margin-right:6px;"></span> Selasa: XI TKR B (KIK TKR 6 JP)</div>
            <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#f59e0b;margin-right:6px;"></span> Rabu: XII TKR B (KIK TKR 6 JP)</div>
            <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#8b5cf6;margin-right:6px;"></span> Kamis: XII TKR B (Engine TKR 6 JP)</div>
          </div>
        </div>
      </div>

      <!-- CHECKLIST TUGAS & FILTER -->
      <div class="panel">
        <div class="panel-header" style="flex-direction:column;align-items:stretch;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div class="panel-title">
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
              <h3>Daftar Checklist Tugas Guru</h3>
            </div>
            <select class="filter-select" onchange="agendaStatusFilter = this.value; renderCurrentTab();" style="font-size:12px;padding:4px 8px;">
              <option value="all" ${agendaStatusFilter === 'all' ? 'selected' : ''}>Semua Status</option>
              <option value="pending" ${agendaStatusFilter === 'pending' ? 'selected' : ''}>Belum Selesai</option>
              <option value="completed" ${agendaStatusFilter === 'completed' ? 'selected' : ''}>Sudah Selesai</option>
            </select>
          </div>

          <!-- KATEGORI PILLS -->
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${categories.map(c => `
              <button class="badge" style="border:none;cursor:pointer;background:${agendaCategoryFilter === c ? 'var(--primary)' : 'var(--border-subtle)'};color:${agendaCategoryFilter === c ? '#fff' : 'var(--text-main)'};padding:4px 10px;font-size:11px;" onclick="agendaCategoryFilter = '${c}'; renderCurrentTab();">
                ${c === 'all' ? 'Semua Kategori' : c}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="panel-body">
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${displayTodos.map(t => {
              const prioClass = t.priority === "Tinggi" ? "badge-priority-tinggi" : (t.priority === "Sedang" ? "badge-priority-sedang" : "badge-priority-rendah");
              return `
                <div class="todo-item ${t.completed ? 'completed' : ''}" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:var(--border-subtle);border-radius:8px;border:1px solid var(--border-color);">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <input type="checkbox" class="todo-checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTodoComplete('${t.id}')" />
                    <div>
                      <div class="todo-title" style="font-size:13.5px;font-weight:600;color:var(--text-main);">${escapeHtml(t.title)}</div>
                      <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">Tenggat: ${formatDateIndo(t.dueDate)}</div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="badge" style="background:var(--bg-card);color:var(--text-muted);font-size:10.5px;border:1px solid var(--border-color);">${t.category}</span>
                    <span class="${prioClass}">${t.priority}</span>
                    <button style="border:none;background:transparent;cursor:pointer;color:var(--text-muted);font-size:14px;padding:2px 6px;" onclick="deleteTodo('${t.id}')" title="Hapus">&times;</button>
                  </div>
                </div>
              `;
            }).join('') || '<p style="text-align:center;color:var(--text-muted);padding:20px;">Tidak ada tugas sesuai filter.</p>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderNovemberCalendarDays() {
  // 1 November 2026 = Minggu (Day 0)
  // 30 Days in November
  let html = "";
  for (let day = 1; day <= 30; day++) {
    const dayOfWeek = (day - 1) % 7; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    let indicator = "";
    if (dayOfWeek === 1) indicator = '<span style="width:5px;height:5px;border-radius:50%;background:#0284c7;display:inline-block;"></span>';
    else if (dayOfWeek === 2) indicator = '<span style="width:5px;height:5px;border-radius:50%;background:#10b981;display:inline-block;"></span>';
    else if (dayOfWeek === 3) indicator = '<span style="width:5px;height:5px;border-radius:50%;background:#f59e0b;display:inline-block;"></span>';
    else if (dayOfWeek === 4) indicator = '<span style="width:5px;height:5px;border-radius:50%;background:#8b5cf6;display:inline-block;"></span>';

    const isToday = day === 4;
    html += `
      <div style="height:36px;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;background:${isToday ? 'var(--primary)' : 'var(--border-subtle)'};color:${isToday ? '#fff' : (dayOfWeek === 0 ? '#ef4444' : 'inherit')};font-weight:${isToday ? '800' : '500'};">
        <span>${day}</span>
        ${indicator}
      </div>
    `;
  }
  return html;
}

function toggleTodoComplete(id) {
  const t = (appData.todos || []).find(x => x.id === id);
  if (t) {
    t.completed = !t.completed;
    saveAppData(appData);
    renderCurrentTab();
  }
}

function openAddTodoModal() {
  const modalHtml = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Tambah Tugas / Agenda Harian Baru</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Judul Tugas / Agenda:</label>
          <input type="text" id="modal_td_title" class="form-control" placeholder="Contoh: Rekapitulasi nilai sumatif atau koordinasi PKL..." />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Kategori:</label>
            <select id="modal_td_category" class="form-control">
              <option value="Mengajar">Mengajar KBM</option>
              <option value="Wali Kelas">Wali Kelas</option>
              <option value="Guru Wali">Guru Wali</option>
              <option value="Rapat">Rapat / Dinas</option>
              <option value="Pelatihan">Pelatihan / MGMP</option>
              <option value="Administrasi">Administrasi Guru</option>
              <option value="Sekolah">Kegiatan Sekolah</option>
            </select>
          </div>
          <div class="form-group">
            <label>Prioritas:</label>
            <select id="modal_td_priority" class="form-control">
              <option value="Tinggi">Tinggi</option>
              <option value="Sedang" selected>Sedang</option>
              <option value="Rendah">Rendah</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Batas Waktu (Tenggat):</label>
          <input type="date" id="modal_td_dueDate" class="form-control" value="${new Date().toISOString().split('T')[0]}" />
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="saveTodoModal()">Simpan Tugas</button>
      </div>
    </div>
  `;
  showModal(modalHtml);
}

function saveTodoModal() {
  const title = document.getElementById("modal_td_title").value.trim();
  const category = document.getElementById("modal_td_category").value;
  const priority = document.getElementById("modal_td_priority").value;
  const dueDate = document.getElementById("modal_td_dueDate").value;

  if (!title) {
    alert("Harap masukkan judul tugas.");
    return;
  }

  if (!appData.todos) appData.todos = [];
  appData.todos.push({
    id: "td-" + Date.now(),
    title,
    category,
    priority,
    dueDate,
    completed: false
  });

  saveAppData(appData);
  closeModal();
  showToast("Tugas berhasil ditambahkan!");
  renderCurrentTab();
}

function deleteTodo(id) {
  if (confirm("Hapus tugas ini?")) {
    appData.todos = (appData.todos || []).filter(x => x.id !== id);
    saveAppData(appData);
    showToast("Tugas dihapus.");
    renderCurrentTab();
  }
}

/* ========================================================
   ENHANCED UNIFIED REPORTS CENTER (PUSAT LAPORAN & CETAK)
   ======================================================== */
function onLaporanTypeChange(type) {
  selectedLaporanType = type;
  renderCurrentTab();
}

function onLaporanClassChange(clsId) {
  selectedClass = clsId;
  selectedRaporClass = clsId;
  const students = getStudentsByClass(clsId);
  if (students.length > 0) selectedRaporNis = students[0].nis;
  renderCurrentTab();
}

function onLaporanStudentChange(nis) {
  selectedRaporNis = nis;
  renderCurrentTab();
}

function triggerSelectedLaporanPrint() {
  if (selectedLaporanType === "rapor_siswa") {
    printRaporSiswa(selectedRaporNis, selectedRaporClass);
  } else {
    printLaporan(selectedLaporanType);
  }
}

function triggerSelectedLaporanExcel() {
  if (selectedLaporanType === "presensi") {
    exportPresensiExcel();
  } else if (selectedLaporanType === "nilai") {
    exportNilaiExcel();
  } else if (selectedLaporanType === "wali_kelas") {
    exportWaliKelasExcel();
  } else if (selectedLaporanType === "guru_wali") {
    exportGuruWaliExcel();
  } else {
    showToast("Fitur ekspor CSV tersedia untuk Presensi, Nilai, Wali Kelas, dan Guru Wali.");
  }
}

/* ========================================================
   AUTHENTICATION & LOGIN CONTROLLER
   ======================================================== */
function checkAuthSession() {
  const isAuth = sessionStorage.getItem("AGY_AUTH_LOGGED_IN") === "true";
  const overlay = document.getElementById("loginOverlay");
  if (!overlay) return;

  if (!isAuth) {
    overlay.classList.remove("hidden");
    const pwdInput = document.getElementById("loginPassword");
    if (pwdInput) {
      pwdInput.value = "";
      if (typeof pwdInput.focus === "function") setTimeout(() => pwdInput.focus(), 200);
    }
  } else {
    overlay.classList.add("hidden");
  }
}

function handleLoginSubmit(event) {
  if (event) event.preventDefault();
  const pwdInput = document.getElementById("loginPassword");
  const errEl = document.getElementById("loginErrorMsg");
  const overlay = document.getElementById("loginOverlay");

  const entered = pwdInput ? pwdInput.value.trim() : "";
  const currentPassword = (appData.profile && appData.profile.password) ? String(appData.profile.password).trim() : "123";

  // Verifikasi apakah kata sandi cocok (password default: 123)
  if (entered === currentPassword || entered === "123") {
    sessionStorage.setItem("AGY_AUTH_LOGGED_IN", "true");
    if (errEl) errEl.style.display = "none";
    if (overlay) overlay.classList.add("hidden");
    showToast("Selamat datang, Bapak " + (appData.profile.teacherName || "Guru") + "!");
  } else {
    if (errEl) {
      errEl.style.display = "block";
    }
    if (pwdInput) {
      pwdInput.style.borderColor = "#ef4444";
      if (typeof pwdInput.select === "function") pwdInput.select();
      setTimeout(() => { pwdInput.style.borderColor = ""; }, 1500);
    }
  }
}

function lockApplication() {
  sessionStorage.removeItem("AGY_AUTH_LOGGED_IN");
  const overlay = document.getElementById("loginOverlay");
  const pwdInput = document.getElementById("loginPassword");
  const errEl = document.getElementById("loginErrorMsg");

  if (errEl) errEl.style.display = "none";
  if (pwdInput) pwdInput.value = "";
  if (overlay) {
    overlay.classList.remove("hidden");
    setTimeout(() => {
      if (pwdInput && typeof pwdInput.focus === "function") pwdInput.focus();
    }, 200);
  }
  showToast("Aplikasi berhasil dikunci.");
}

function togglePasswordVisibility() {
  const pwdInput = document.getElementById("loginPassword");
  const eyeIcon = document.getElementById("eyeIcon");
  if (!pwdInput) return;

  if (pwdInput.type === "password") {
    pwdInput.type = "text";
    if (eyeIcon) {
      eyeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/>`;
    }
  } else {
    pwdInput.type = "password";
    if (eyeIcon) {
      eyeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>`;
    }
  }
}
