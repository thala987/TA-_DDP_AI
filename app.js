(() => {
  'use strict';

  const STORAGE_KEY = 'kalkuipk_state_v1';

  const SCALE_PRESETS = {
    umum: {
      id: 'umum',
      name: 'Umum (A, A-, B+, B, B-, C+, C, D, E)',
      grades: [
        { label: 'A',  weight: 4.00, minScore: 85, passed: true },
        { label: 'A-', weight: 3.75, minScore: 80, passed: true },
        { label: 'B+', weight: 3.50, minScore: 75, passed: true },
        { label: 'B',  weight: 3.00, minScore: 70, passed: true },
        { label: 'B-', weight: 2.75, minScore: 65, passed: true },
        { label: 'C+', weight: 2.50, minScore: 60, passed: true },
        { label: 'C',  weight: 2.00, minScore: 55, passed: true },
        { label: 'D',  weight: 1.00, minScore: 40, passed: true },
        { label: 'E',  weight: 0.00, minScore: 0,  passed: false }
      ]
    },
    itb_its: {
      id: 'itb_its',
      name: 'Sistem AB / BC (ITB, ITS, Unair)',
      grades: [
        { label: 'A',  weight: 4.00, minScore: 80, passed: true },
        { label: 'AB', weight: 3.50, minScore: 73, passed: true },
        { label: 'B',  weight: 3.00, minScore: 65, passed: true },
        { label: 'BC', weight: 2.50, minScore: 57, passed: true },
        { label: 'C',  weight: 2.00, minScore: 50, passed: true },
        { label: 'D',  weight: 1.00, minScore: 35, passed: true },
        { label: 'E',  weight: 0.00, minScore: 0,  passed: false }
      ]
    },
    ui_ugm: {
      id: 'ui_ugm',
      name: 'Sistem UI / UGM (A-, B+, B-, C+)',
      grades: [
        { label: 'A',  weight: 4.00, minScore: 85, passed: true },
        { label: 'A-', weight: 3.70, minScore: 80, passed: true },
        { label: 'B+', weight: 3.30, minScore: 75, passed: true },
        { label: 'B',  weight: 3.00, minScore: 70, passed: true },
        { label: 'B-', weight: 2.70, minScore: 65, passed: true },
        { label: 'C+', weight: 2.30, minScore: 60, passed: true },
        { label: 'C',  weight: 2.00, minScore: 55, passed: true },
        { label: 'D',  weight: 1.00, minScore: 40, passed: true },
        { label: 'E',  weight: 0.00, minScore: 0,  passed: false }
      ]
    },
    sederhana: {
      id: 'sederhana',
      name: 'Standar 5 Huruf (A, B, C, D, E)',
      grades: [
        { label: 'A', weight: 4.00, minScore: 80, passed: true },
        { label: 'B', weight: 3.00, minScore: 70, passed: true },
        { label: 'C', weight: 2.00, minScore: 60, passed: true },
        { label: 'D', weight: 1.00, minScore: 45, passed: true },
        { label: 'E', weight: 0.00, minScore: 0,  passed: false }
      ]
    }
  };

  function uid() {
    return 'id_' + Math.random().toString(36).slice(2, 9);
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function defaultState() {
    return {
      theme: 'light',
      activeTab: 'menu',
      scaleId: 'umum',
      customGrades: clone(SCALE_PRESETS.umum.grades),
      ipsScoreMode: false,
      quickIpk: {
        oldIpk: 3.50,
        oldSks: 60,
        newIps: 3.75,
        newSks: 20
      },
      ipsCourses: [
        { id: uid(), name: 'Algoritma & Pemrograman', sks: 4, score: 86, grade: 'A' },
        { id: uid(), name: 'Kalkulus II', sks: 3, score: 78, grade: 'B+' },
        { id: uid(), name: 'Basis Data', sks: 3, score: 82, grade: 'A-' },
        { id: uid(), name: 'Sistem Operasi', sks: 3, score: 72, grade: 'B' },
        { id: uid(), name: 'Bahasa Inggris Akademik', sks: 2, score: 88, grade: 'A' }
      ],
      ipkIncludeFailed: true,
      semesters: [
        {
          id: uid(),
          name: 'Semester 1',
          mode: 'detail',
          courses: [
            { id: uid(), name: 'Dasar Pemrograman', sks: 4, grade: 'A', status: 'normal' },
            { id: uid(), name: 'Kalkulus I', sks: 3, grade: 'B', status: 'normal' },
            { id: uid(), name: 'Logika Informatika', sks: 3, grade: 'A-', status: 'normal' },
            { id: uid(), name: 'Fisika Dasar', sks: 3, grade: 'C', status: 'retake_replaced' },
            { id: uid(), name: 'Pendidikan Pancasila', sks: 2, grade: 'A', status: 'normal' }
          ]
        },
        {
          id: uid(),
          name: 'Semester 2',
          mode: 'detail',
          courses: [
            { id: uid(), name: 'Struktur Data', sks: 4, grade: 'A', status: 'normal' },
            { id: uid(), name: 'Aljabar Linear', sks: 3, grade: 'B+', status: 'normal' },
            { id: uid(), name: 'Fisika Dasar (Perbaikan)', sks: 3, grade: 'A-', status: 'normal' },
            { id: uid(), name: 'Arsitektur Komputer', sks: 3, grade: 'B', status: 'normal' },
            { id: uid(), name: 'Kewarganegaraan', sks: 2, grade: 'A', status: 'normal' }
          ]
        }
      ],
      sim: {
        currentIpk: 3.67,
        currentSks: 27,
        targetIpk: 3.75,
        remainingSks: 117,
        planSksA: 85,
        planSksB: 32,
        retakeSks: 3,
        retakeOldGrade: 'C',
        retakeNewGrade: 'A',
        whatIfCourses: [
          { id: uid(), name: 'Pemrograman Web', sks: 3, grade: 'A' },
          { id: uid(), name: 'Jaringan Komputer', sks: 3, grade: 'B+' },
          { id: uid(), name: 'Kecerdasan Buatan', sks: 3, grade: 'A-' },
          { id: uid(), name: 'Rekayasa Perangkat Lunak', sks: 3, grade: 'B+' }
        ]
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        quickIpk: { ...base.quickIpk, ...(parsed.quickIpk || {}) },
        sim: { ...base.sim, ...(parsed.sim || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let modalDraftGrades = [];
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function getActiveGrades() {
    if (state.scaleId === 'custom') {
      return (state.customGrades && state.customGrades.length) ? state.customGrades : SCALE_PRESETS.umum.grades;
    }
    return (SCALE_PRESETS[state.scaleId] || SCALE_PRESETS.umum).grades;
  }

  function findGradeObj(label) {
    const grades = getActiveGrades();
    const exact = grades.find(g => g.label === label);
    if (exact) return exact;

    const aliasMap = {
      'AB': ['B+', 'A-'],
      'B+': ['AB'],
      'BC': ['C+', 'B-'],
      'C+': ['BC'],
      'A-': ['AB', 'A'],
      'B-': ['BC', 'B']
    };
    const aliases = aliasMap[label] || [];
    for (const alt of aliases) {
      const found = grades.find(g => g.label === alt);
      if (found) return found;
    }
    return grades[grades.length - 1] || { label: 'E', weight: 0, passed: false };
  }

  function scoreToGradeLabel(score) {
    const num = Number(score);
    if (!Number.isFinite(num)) return getActiveGrades()[0].label;
    const sorted = [...getActiveGrades()].sort((a, b) => (b.minScore ?? 0) - (a.minScore ?? 0));
    for (const g of sorted) {
      if (num >= (g.minScore ?? 0)) return g.label;
    }
    return sorted[sorted.length - 1].label;
  }

  function fmt(n, decimals = 2) {
    return Number.isFinite(n) ? n.toFixed(decimals) : '0.00';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Fungsi sesuai alur flowchart: konversi_nilai() dan tentukan_status_ipk(hasil)
  function konversi_nilai(nilaiHuruf) {
    return findGradeObj(nilaiHuruf).weight;
  }

  function tentukan_status_ipk(hasil, totalSks = 1) {
    if (totalSks <= 0) return { text: 'Belum ada data', cls: 'status-neutral' };
    if (hasil >= 3.51) return { text: 'Dengan Pujian (Cum Laude)*', cls: 'status-success' };
    if (hasil >= 3.01) return { text: 'Sangat Memuaskan', cls: 'status-primary' };
    if (hasil >= 2.76) return { text: 'Memuaskan', cls: 'status-warning' };
    if (hasil >= 2.00) return { text: 'Cukup / Lulus', cls: 'status-warning' };
    return { text: 'Perlu Perbaikan / Di Bawah Standar', cls: 'status-danger' };
  }

  function getIpsPredicate(ips, totalSks) {
    return tentukan_status_ipk(ips, totalSks);
  }

  function getIpkPredicate(ipk, totalSks) {
    return tentukan_status_ipk(ipk, totalSks);
  }

  function estimateNextMaxSks(ips, totalSks) {
    if (totalSks <= 0) return '-';
    if (ips >= 3.00) return '24 SKS';
    if (ips >= 2.50) return '22 SKS';
    if (ips >= 2.00) return '20 SKS';
    if (ips >= 1.50) return '16 SKS';
    return '12 SKS';
  }

  /* ==================== THEME & NAVIGATION ==================== */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
      const active = panel.id === `tab-${tabId}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    saveState();
  }

  function populateScaleSelects() {
    const globalSel = document.getElementById('globalScaleSelect');
    const modalSel = document.getElementById('modalScalePreset');
    const options = [
      ...Object.values(SCALE_PRESETS).map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`),
      `<option value="custom">Kustom (Atur Sendiri)</option>`
    ].join('');
    globalSel.innerHTML = options;
    globalSel.value = state.scaleId;

    modalSel.innerHTML = Object.values(SCALE_PRESETS)
      .map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`)
      .join('') + `<option value="custom">Kustom Saat Ini</option>`;
  }

  /* ==================== TAB 1: IPS CALCULATOR ==================== */
  function renderIpsTab() {
    const tbody = document.getElementById('ipsTbody');
    const grades = getActiveGrades();
    const scoreMode = Boolean(state.ipsScoreMode);
    document.getElementById('ipsScoreModeToggle').checked = scoreMode;
    document.querySelectorAll('.ips-score-col').forEach(th => {
      th.hidden = !scoreMode;
    });

    if (state.ipsCourses.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="${scoreMode ? 8 : 7}" style="text-align:center; padding:24px; color:var(--text-muted);">
            Belum ada mata kuliah. Klik <strong>+ Tambah Matkul</strong> untuk mulai menghitung IPS.
          </td>
        </tr>`;
    } else {
      tbody.innerHTML = state.ipsCourses.map((c, idx) => {
        const gObj = findGradeObj(c.grade);
        const sks = Math.max(0, Number(c.sks) || 0);
        const mutu = sks * gObj.weight;
        const gradeOpts = grades.map(g =>
          `<option value="${escapeHtml(g.label)}" ${g.label === gObj.label ? 'selected' : ''}>${escapeHtml(g.label)}</option>`
        ).join('');

        return `
          <tr data-ips-id="${c.id}">
            <td class="col-no mono">${idx + 1}</td>
            <td><input type="text" class="ips-name-input" value="${escapeHtml(c.name)}" placeholder="Nama mata kuliah" /></td>
            <td><input type="number" class="ips-sks-input" min="0" max="20" step="1" value="${sks}" /></td>
            <td class="ips-score-col" ${scoreMode ? '' : 'hidden'}>
              <input type="number" class="ips-score-input" min="0" max="100" step="0.5" value="${c.score ?? ''}" placeholder="0-100" />
            </td>
            <td><select class="ips-grade-select">${gradeOpts}</select></td>
            <td class="td-num ips-row-weight">${fmt(gObj.weight)}</td>
            <td class="td-num ips-row-mutu">${fmt(mutu)}</td>
            <td class="col-act no-print">
              <button type="button" class="btn-del-row ips-del-btn" title="Hapus baris" aria-label="Hapus mata kuliah">&times;</button>
            </td>
          </tr>`;
      }).join('');
    }

    updateIpsSummary();
  }

  function updateIpsSummary() {
    let totalSks = 0;
    let totalMutu = 0;
    state.ipsCourses.forEach(c => {
      const sks = Math.max(0, Number(c.sks) || 0);
      const bobot = konversi_nilai(c.grade);
      const mutu = sks * bobot;
      totalSks += sks;
      totalMutu += mutu;

      const row = document.querySelector(`tr[data-ips-id="${c.id}"]`);
      if (row) {
        const wEl = row.querySelector('.ips-row-weight');
        const mEl = row.querySelector('.ips-row-mutu');
        const gEl = row.querySelector('.ips-grade-select');
        if (wEl) wEl.textContent = fmt(bobot);
        if (mEl) mEl.textContent = fmt(mutu);
        if (gEl && gEl.value !== findGradeObj(c.grade).label) gEl.value = findGradeObj(c.grade).label;
      }
    });

    const ips = totalSks > 0 ? totalMutu / totalSks : 0;
    const pred = getIpsPredicate(ips, totalSks);

    document.getElementById('ipsValue').textContent = fmt(ips);
    document.getElementById('ipsTotalSks').textContent = totalSks;
    document.getElementById('ipsTotalMutu').textContent = fmt(totalMutu);
    document.getElementById('ipsCourseCount').textContent = state.ipsCourses.length;
    document.getElementById('ipsMaxSksNext').textContent = estimateNextMaxSks(ips, totalSks);
    document.getElementById('ipsProgressBar').style.width = `${Math.min(100, (ips / 4) * 100)}%`;

    const badge = document.getElementById('ipsStatusBadge');
    badge.textContent = pred.text;
    badge.className = `status-pill ${pred.cls}`;

    // Reference Grid
    document.getElementById('ipsScaleReference').innerHTML = getActiveGrades().map(g => `
      <div class="scale-ref-item">
        <strong>${escapeHtml(g.label)}</strong>
        <span class="mono">${fmt(g.weight)}</span>
      </div>
    `).join('');
  }

  /* ==================== TAB 2: IPK KUMULATIF ==================== */
  function computeIpkStats() {
    let cumSks = 0;
    let cumMutu = 0;
    let retakeIgnoredCount = 0;
    let retakeIgnoredSks = 0;
    const semesterSnapshots = [];
    const gradeDist = {};

    state.semesters.forEach((sem, idx) => {
      if (sem.mode === 'summary') {
        const sks = Math.max(0, Number(sem.summarySks) || 0);
        const ips = Math.min(4, Math.max(0, Number(sem.summaryIps) || 0));
        const mutu = sks * ips;
        cumSks += sks;
        cumMutu += mutu;
        const cumIpk = cumSks > 0 ? cumMutu / cumSks : 0;
        semesterSnapshots.push({
          id: sem.id,
          name: sem.name || `Smt ${idx + 1}`,
          sks,
          ips,
          mutu,
          cumIpk,
          cumSks
        });
      } else {
        let semRawSks = 0;
        let semRawMutu = 0;

        (sem.courses || []).forEach(c => {
          const sks = Math.max(0, Number(c.sks) || 0);
          const gObj = findGradeObj(c.grade);
          semRawSks += sks;
          semRawMutu += sks * gObj.weight;

          if (c.status === 'retake_replaced') {
            retakeIgnoredCount += 1;
            retakeIgnoredSks += sks;
            return;
          }

          if (!state.ipkIncludeFailed && !gObj.passed) {
            return;
          }

          cumSks += sks;
          cumMutu += sks * gObj.weight;
          gradeDist[gObj.label] = (gradeDist[gObj.label] || 0) + sks;
        });

        const semIps = semRawSks > 0 ? semRawMutu / semRawSks : 0;
        const cumIpk = cumSks > 0 ? cumMutu / cumSks : 0;
        semesterSnapshots.push({
          id: sem.id,
          name: sem.name || `Smt ${idx + 1}`,
          sks: semRawSks,
          ips: semIps,
          mutu: semRawMutu,
          cumIpk,
          cumSks
        });
      }
    });

    const ipk = cumSks > 0 ? cumMutu / cumSks : 0;
    return {
      ipk,
      cumSks,
      cumMutu,
      retakeIgnoredCount,
      retakeIgnoredSks,
      semesterSnapshots,
      gradeDist
    };
  }

  function renderTrendChart(snapshots) {
    const box = document.getElementById('trendChartContainer');
    if (!snapshots.length) {
      box.innerHTML = `<p class="empty-chart-msg">Tambahkan minimal 1 semester untuk melihat grafik tren.</p>`;
      return;
    }

    const width = 320;
    const height = 190;
    const padL = 32;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const n = snapshots.length;
    const xAt = i => n === 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW;
    const yAt = val => padT + plotH - (Math.min(4, Math.max(0, val)) / 4) * plotH;

    const gridLines = [0, 1, 2, 3, 4].map(v => {
      const y = yAt(v);
      return `
        <line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />
        <text x="${padL - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="var(--text-muted)" class="mono">${v.toFixed(1)}</text>
      `;
    }).join('');

    const ipsPts = snapshots.map((s, i) => `${xAt(i)},${yAt(s.ips)}`).join(' ');
    const ipkPts = snapshots.map((s, i) => `${xAt(i)},${yAt(s.cumIpk)}`).join(' ');

    const xLabels = snapshots.map((s, i) => {
      const shortName = s.name.replace(/Semester\s*/i, 'S').slice(0, 7);
      return `<text x="${xAt(i)}" y="${height - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">${escapeHtml(shortName)}</text>`;
    }).join('');

    const dots = snapshots.map((s, i) => `
      <g>
        <circle cx="${xAt(i)}" cy="${yAt(s.ips)}" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5">
          <title>${escapeHtml(s.name)} — IPS: ${fmt(s.ips)} (${s.sks} SKS)</title>
        </circle>
        <circle cx="${xAt(i)}" cy="${yAt(s.cumIpk)}" r="4.5" fill="var(--primary)" stroke="var(--surface)" stroke-width="1.5">
          <title>${escapeHtml(s.name)} — IPK Kumulatif: ${fmt(s.cumIpk)}</title>
        </circle>
        <text x="${xAt(i)}" y="${Math.max(10, yAt(s.cumIpk) - 8)}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--primary)" class="mono">${fmt(s.cumIpk)}</text>
      </g>
    `).join('');

    box.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Grafik tren IPS dan IPK per semester">
        ${gridLines}
        ${n > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3" points="${ipsPts}" />` : ''}
        ${n > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${ipkPts}" />` : ''}
        ${xLabels}
        ${dots}
      </svg>
    `;
  }

  function renderGradeDistribution(gradeDist) {
    const container = document.getElementById('gradeDistContainer');
    const grades = getActiveGrades();
    const total = Object.values(gradeDist).reduce((a, b) => a + b, 0);

    if (total <= 0) {
      container.innerHTML = `<p class="empty-chart-msg">Distribusi nilai muncul dari semester mode detail mata kuliah.</p>`;
      return;
    }

    const rows = grades
      .filter(g => (gradeDist[g.label] || 0) > 0)
      .map(g => {
        const sks = gradeDist[g.label] || 0;
        const pct = Math.round((sks / total) * 100);
        return `
          <div class="dist-row">
            <strong class="mono">${escapeHtml(g.label)}</strong>
            <div class="dist-track"><div class="dist-fill" style="width:${pct}%"></div></div>
            <span class="mono" style="text-align:right; color:var(--text-secondary);">${sks} SKS</span>
          </div>
        `;
      }).join('');

    container.innerHTML = rows;
  }

  function updateIpkSummary() {
    const stats = computeIpkStats();
    document.getElementById('badgeSemesterCount').textContent = `${state.semesters.length} Smt`;
    document.getElementById('ipkValue').textContent = fmt(stats.ipk);
    document.getElementById('ipkTotalSks').textContent = stats.cumSks;
    document.getElementById('ipkTotalMutu').textContent = fmt(stats.cumMutu);
    document.getElementById('ipkSksDetail').textContent = `${state.semesters.length} semester tercatat`;
    document.getElementById('ipkRetakeInfo').textContent = stats.retakeIgnoredCount > 0
      ? `${stats.retakeIgnoredCount} matkul lama (${stats.retakeIgnoredSks} SKS) diganti`
      : 'Tidak ada matkul mengulang';

    const pred = getIpkPredicate(stats.ipk, stats.cumSks);
    const predBadge = document.getElementById('ipkPredicateBadge');
    predBadge.textContent = pred.text;
    predBadge.className = `status-pill ${pred.cls}`;

    const lastSnap = stats.semesterSnapshots[stats.semesterSnapshots.length - 1];
    const bestSnap = stats.semesterSnapshots.reduce((best, cur) => (!best || cur.ips > best.ips ? cur : best), null);
    document.getElementById('ipkLastIps').textContent = lastSnap ? fmt(lastSnap.ips) : '-';
    document.getElementById('ipkBestIps').textContent = bestSnap ? fmt(bestSnap.ips) : '-';

    if (stats.semesterSnapshots.length >= 2) {
      const prev = stats.semesterSnapshots[stats.semesterSnapshots.length - 2];
      const diff = lastSnap.ips - prev.ips;
      const sign = diff >= 0 ? '+' : '';
      document.getElementById('ipkTrendNote').textContent = `IPS ${sign}${fmt(diff)} dibanding semester sebelumnya`;
    } else {
      document.getElementById('ipkTrendNote').textContent = 'Pantau tren tiap semester';
    }

    state.semesters.forEach((sem, sIdx) => {
      const snap = stats.semesterSnapshots[sIdx];
      const card = document.querySelector(`.semester-card[data-sem-id="${sem.id}"]`);
      if (!card || !snap) return;
      const sksEl = card.querySelector('.sem-metric-sks');
      const ipsEl = card.querySelector('.sem-metric-ips');
      const ipkEl = card.querySelector('.sem-metric-ipk');
      if (sksEl) sksEl.textContent = snap.sks;
      if (ipsEl) ipsEl.textContent = fmt(snap.ips);
      if (ipkEl) ipkEl.textContent = fmt(snap.cumIpk);

      if (sem.mode === 'summary') {
        const mutuInput = card.querySelector('.sem-sum-mutu');
        if (mutuInput) mutuInput.value = fmt(snap.mutu);
      } else {
        (sem.courses || []).forEach(c => {
          const tr = card.querySelector(`tr[data-course-id="${c.id}"]`);
          if (!tr) return;
          const mEl = tr.querySelector('.sem-c-mutu');
          if (mEl) mEl.textContent = fmt((Math.max(0, Number(c.sks) || 0)) * findGradeObj(c.grade).weight);
        });
      }
    });

    renderTrendChart(stats.semesterSnapshots);
    renderGradeDistribution(stats.gradeDist);
  }

  function renderIpkTab() {
    const stats = computeIpkStats();
    const grades = getActiveGrades();
    document.getElementById('ipkIncludeFailedToggle').checked = Boolean(state.ipkIncludeFailed);

    const listEl = document.getElementById('semestersList');
    if (state.semesters.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p>Belum ada riwayat semester. Tambahkan semester baru atau simpan dari tab Kalkulator IPS.</p>
          <button type="button" class="btn btn-primary btn-sm" id="btnEmptyAddSem">+ Tambah Semester 1</button>
        </div>
      `;
    } else {
      listEl.innerHTML = state.semesters.map((sem, sIdx) => {
        const snap = stats.semesterSnapshots[sIdx];
        if (sem.mode === 'summary') {
          return `
            <div class="semester-card" data-sem-id="${sem.id}">
              <div class="semester-head">
                <div class="semester-title-group">
                  <input type="text" class="semester-name-input" value="${escapeHtml(sem.name)}" />
                  <span class="semester-type-tag">Input Ringkas</span>
                </div>
                <div class="semester-metrics-pill">
                  <span>SKS: <strong class="mono sem-metric-sks">${snap.sks}</strong></span>
                  <span>IPS: <strong class="mono sem-metric-ips">${fmt(snap.ips)}</strong></span>
                  <span>IPK s/d ini: <strong class="mono sem-metric-ipk">${fmt(snap.cumIpk)}</strong></span>
                  <button type="button" class="btn-del-row sem-del-btn no-print" title="Hapus semester">&times;</button>
                </div>
              </div>
              <div class="semester-body">
                <div class="summary-sem-grid">
                  <div class="field">
                    <label>Total SKS Semester</label>
                    <input type="number" class="sem-sum-sks" min="0" max="40" step="1" value="${sem.summarySks ?? 20}" />
                  </div>
                  <div class="field">
                    <label>IPS Semester</label>
                    <input type="number" class="sem-sum-ips" min="0" max="4" step="0.01" value="${sem.summaryIps ?? 3.5}" />
                  </div>
                  <div class="field">
                    <label>Total Mutu (Otomatis)</label>
                    <input type="text" class="mono sem-sum-mutu" value="${fmt(snap.mutu)}" readonly style="background:var(--surface-subtle);" />
                  </div>
                </div>
              </div>
            </div>
          `;
        }

        const rowsHtml = (sem.courses || []).map((c, cIdx) => {
          const gObj = findGradeObj(c.grade);
          const sks = Math.max(0, Number(c.sks) || 0);
          const mutu = sks * gObj.weight;
          const isIgnored = c.status === 'retake_replaced';
          const gradeOpts = grades.map(g =>
            `<option value="${escapeHtml(g.label)}" ${g.label === gObj.label ? 'selected' : ''}>${escapeHtml(g.label)}</option>`
          ).join('');

          return `
            <tr data-course-id="${c.id}" class="${isIgnored ? 'is-retake-ignored' : ''}">
              <td class="col-no mono">${cIdx + 1}</td>
              <td><input type="text" class="sem-c-name" value="${escapeHtml(c.name)}" placeholder="Nama mata kuliah" /></td>
              <td><input type="number" class="sem-c-sks" min="0" max="20" step="1" value="${sks}" /></td>
              <td><select class="sem-c-grade">${gradeOpts}</select></td>
              <td class="td-num sem-c-mutu">${fmt(mutu)}</td>
              <td class="col-status">
                <select class="sem-c-status">
                  <option value="normal" ${!isIgnored ? 'selected' : ''}>Aktif (Dihitung)</option>
                  <option value="retake_replaced" ${isIgnored ? 'selected' : ''}>Mengulang (Diganti)</option>
                </select>
              </td>
              <td class="col-act no-print">
                <button type="button" class="btn-del-row sem-c-del" title="Hapus mata kuliah">&times;</button>
              </td>
            </tr>
          `;
        }).join('');

        return `
          <div class="semester-card" data-sem-id="${sem.id}">
            <div class="semester-head">
              <div class="semester-title-group">
                <input type="text" class="semester-name-input" value="${escapeHtml(sem.name)}" />
                <span class="semester-type-tag">${(sem.courses || []).length} Matkul</span>
              </div>
              <div class="semester-metrics-pill">
                <span>SKS: <strong class="mono sem-metric-sks">${snap.sks}</strong></span>
                <span>IPS: <strong class="mono sem-metric-ips">${fmt(snap.ips)}</strong></span>
                <span>IPK s/d ini: <strong class="mono sem-metric-ipk">${fmt(snap.cumIpk)}</strong></span>
                <button type="button" class="btn btn-ghost btn-sm sem-add-course no-print">+ Matkul</button>
                <button type="button" class="btn-del-row sem-del-btn no-print" title="Hapus semester">&times;</button>
              </div>
            </div>
            <div class="semester-body">
              <div class="table-wrap">
                <table class="course-table compact-table">
                  <thead>
                    <tr>
                      <th class="col-no">#</th>
                      <th class="col-name">Mata Kuliah</th>
                      <th class="col-sks">SKS</th>
                      <th class="col-grade">Nilai</th>
                      <th class="col-mutu">Mutu</th>
                      <th class="col-status">Status di IPK</th>
                      <th class="col-act no-print"></th>
                    </tr>
                  </thead>
                  <tbody>${rowsHtml}</tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    updateIpkSummary();
  }

  /* ==================== TAB 3: SIMULASI TARGET IPK ==================== */
  function setInputIfUnfocused(id, val) {
    const el = document.getElementById(id);
    if (el && document.activeElement !== el) el.value = val;
  }

  function renderSimulationTab() {
    const s = state.sim;
    const grades = getActiveGrades();

    setInputIfUnfocused('simCurrentIpk', s.currentIpk);
    setInputIfUnfocused('simCurrentSks', s.currentSks);
    setInputIfUnfocused('simTargetIpk', s.targetIpk);
    setInputIfUnfocused('simRemainingSks', s.remainingSks);

    const curIpk = Math.min(4, Math.max(0, Number(s.currentIpk) || 0));
    const curSks = Math.max(0, Number(s.currentSks) || 0);
    const targetIpk = Math.min(4, Math.max(0, Number(s.targetIpk) || 0));
    const remSks = Math.max(1, Number(s.remainingSks) || 1);

    const totalEndSks = curSks + remSks;
    const curMutu = curIpk * curSks;
    const neededTotalMutu = targetIpk * totalEndSks;
    const neededRemMutu = neededTotalMutu - curMutu;
    const reqIps = neededRemMutu / remSks;
    const maxPossibleIpk = (curMutu + remSks * 4.0) / totalEndSks;

    const resultBox = document.getElementById('simTargetResult');
    let badge = { text: 'Realistis', cls: 'status-success' };
    let desc = '';
    let altHtml = '';

    if (reqIps <= 0) {
      badge = { text: 'Target Sudah Terlampaui', cls: 'status-success' };
      desc = `Dengan IPK saat ini (${fmt(curIpk)}), target ${fmt(targetIpk)} sudah aman bahkan dengan nilai minimal di sisa SKS.`;
    } else if (reqIps <= 3.25) {
      badge = { text: 'Sangat Realistis', cls: 'status-success' };
      const sksA = Math.min(remSks, Math.max(0, Math.ceil((reqIps - 3.0) * remSks)));
      const sksB = remSks - sksA;
      desc = `Untuk mencapai IPK <strong>${fmt(targetIpk)}</strong> setelah total ${totalEndSks} SKS, kamu perlu rata-rata IPS minimal <strong>${fmt(reqIps)}</strong> pada ${remSks} SKS tersisa.`;
      altHtml = `<div class="sim-alt-box"><strong>Contoh strategi:</strong> ${sksA > 0 ? `Raih nilai <strong>A (4.0)</strong> pada sekitar <strong>${sksA} SKS</strong> dan sisanya <strong>${sksB} SKS</strong> minimal nilai <strong>B (3.0)</strong>.` : `Pertahankan mayoritas nilai <strong>B (3.0)</strong> atau lebih baik di sisa SKS.`}</div>`;
    } else if (reqIps <= 3.75) {
      badge = { text: 'Menantang tapi Memungkinkan', cls: 'status-primary' };
      const sksA = Math.min(remSks, Math.ceil((reqIps - 3.0) * remSks));
      const sksB = remSks - sksA;
      desc = `Target IPK <strong>${fmt(targetIpk)}</strong> membutuhkan rata-rata IPS minimal <strong>${fmt(reqIps)}</strong> selama ${remSks} SKS tersisa.`;
      altHtml = `<div class="sim-alt-box"><strong>Contoh strategi:</strong> Minimal <strong>${sksA} SKS</strong> mendapat nilai <strong>A (4.0)</strong> dan maksimal <strong>${sksB} SKS</strong> bernilai <strong>B (3.0)</strong> (hindari nilai C/D).</div>`;
    } else if (reqIps <= 4.00) {
      badge = { text: 'Sangat Ketat (Nyaris Sempurna)', cls: 'status-warning' };
      const sksA = Math.min(remSks, Math.ceil((reqIps - 3.0) * remSks));
      desc = `Kamu wajib meraih rata-rata IPS <strong>${fmt(reqIps)}</strong> dari ${remSks} SKS sisa—hampir seluruh mata kuliah harus bernilai A.`;
      altHtml = `<div class="sim-alt-box"><strong>Saran:</strong> Minimal <strong>${sksA} dari ${remSks} SKS</strong> harus nilai A (4.00). Pertimbangkan juga mengulang mata kuliah bernilai C/D jika aturan kampus mengizinkan.</div>`;
    } else {
      badge = { text: 'Peringatan: Target Mustahil Dicapai', cls: 'status-danger' };
      desc = `Minimal IPS yang dibutuhkan adalah <strong>${fmt(reqIps)}</strong> (&gt; 4.00). Jika semua ${remSks} SKS tersisa mendapat nilai A (4.00), IPK maksimalmu adalah <strong class="mono">${fmt(maxPossibleIpk)}</strong>.`;
      if (targetIpk < 4.0) {
        const extraSksA = Math.ceil((targetIpk * totalEndSks - curMutu - 4 * remSks) / (4 - targetIpk));
        altHtml = `<div class="sim-alt-box"><strong>Opsi Alternatif:</strong> Untuk mengejar IPK ${fmt(targetIpk)}, kamu perlu mengambil tambahan sekitar <strong>${Math.max(1, extraSksA)} SKS</strong> bernilai A (di luar ${remSks} SKS sisa), atau mengulang mata kuliah lama bernilai rendah.</div>`;
      }
    }

    const reqLabel = reqIps > 4.00
      ? 'Minimal IPS yang Dibutuhkan (&gt; 4.00)'
      : 'Minimal IPS yang Wajib Diraih (≤ 4.00)';

    resultBox.innerHTML = `
      <div class="sim-result-top">
        <div>
          <span class="kpi-label">${reqLabel}</span>
          <div class="sim-big-ips mono" style="color:${reqIps > 4 ? 'var(--danger)' : 'var(--primary)'}">
            ${reqIps <= 0 ? '0.00' : fmt(reqIps)}
          </div>
        </div>
        <span class="status-pill ${badge.cls}">${badge.text}</span>
      </div>
      <p class="sim-result-desc">${desc}</p>
      ${altHtml}
    `;

    // Interactive Planner Sliders
    document.getElementById('plannerTotalSksLabel').textContent = remSks;
    const sliderA = document.getElementById('planSksA');
    const sliderB = document.getElementById('planSksB');
    sliderA.max = remSks;
    let planA = Math.min(remSks, Math.max(0, Number(s.planSksA) || 0));
    let planB = Math.min(remSks - planA, Math.max(0, Number(s.planSksB) || 0));
    let planC = Math.max(0, remSks - planA - planB);
    s.planSksA = planA;
    s.planSksB = planB;

    sliderA.value = planA;
    sliderB.max = remSks - planA;
    sliderB.value = planB;

    document.getElementById('planSksAVal').textContent = `${planA} SKS`;
    document.getElementById('planSksBVal').textContent = `${planB} SKS`;
    document.getElementById('planSksCVal').textContent = `${planC} SKS`;
    document.getElementById('planSksCBar').style.width = `${(planC / remSks) * 100}%`;

    const planMutu = planA * 4.0 + planB * 3.0 + planC * 2.0;
    const planIps = planMutu / remSks;
    const planFinalIpk = (curMutu + planMutu) / totalEndSks;
    document.getElementById('planProjectedIps').textContent = fmt(planIps);
    document.getElementById('planProjectedIpk').textContent = fmt(planFinalIpk);

    // Retake Simulator
    const oldSel = document.getElementById('retakeOldGrade');
    const newSel = document.getElementById('retakeNewGrade');
    const gradeOptions = grades.map(g => `<option value="${escapeHtml(g.label)}">${escapeHtml(g.label)} (${fmt(g.weight)})</option>`).join('');
    oldSel.innerHTML = gradeOptions;
    newSel.innerHTML = gradeOptions;
    oldSel.value = findGradeObj(s.retakeOldGrade).label;
    newSel.value = findGradeObj(s.retakeNewGrade).label;
    document.getElementById('retakeSks').value = s.retakeSks;

    const rSks = Math.max(1, Number(s.retakeSks) || 1);
    const oldW = findGradeObj(oldSel.value).weight;
    const newW = findGradeObj(newSel.value).weight;
    const retakeBox = document.getElementById('retakeSimResult');

    if (curSks <= 0) {
      retakeBox.innerHTML = `<span class="text-muted">Isi SKS sudah ditempuh (&gt; 0) untuk melihat dampak perbaikan nilai.</span>`;
    } else if (rSks > curSks) {
      retakeBox.innerHTML = `<span class="text-danger">SKS matkul yang diulang (${rSks}) tidak bisa melebihi SKS sudah ditempuh (${curSks}).</span>`;
    } else {
      const updatedMutu = curMutu - rSks * oldW + rSks * newW;
      const updatedIpk = Math.min(4, Math.max(0, updatedMutu / curSks));
      const delta = updatedIpk - curIpk;
      const sign = delta >= 0 ? '+' : '';
      retakeBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <div>
            <span class="kpi-label">Proyeksi IPK Setelah Mengulang</span>
            <div style="font-size:1.5rem; font-weight:700;" class="mono">${fmt(updatedIpk)}</div>
          </div>
          <span class="status-pill ${delta > 0 ? 'status-success' : delta < 0 ? 'status-danger' : 'status-neutral'} mono">
            ${sign}${fmt(delta, 3)} poin IPK
          </span>
        </div>
        <p class="footnote" style="margin-top:8px;">Asumsi nilai lama (${escapeHtml(oldSel.value)}) diganti penuh oleh nilai baru (${escapeHtml(newSel.value)}) pada ${rSks} SKS tanpa menambah beban total SKS lulus.</p>
      `;
    }

    // What-If Next Semester Sandbox
    const whatIfEl = document.getElementById('whatIfList');
    if (s.whatIfCourses.length === 0) {
      whatIfEl.innerHTML = `<p class="empty-chart-msg">Tambahkan rencana mata kuliah semester depan untuk simulasi.</p>`;
    } else {
      whatIfEl.innerHTML = s.whatIfCourses.map(c => {
        const gObj = findGradeObj(c.grade);
        const opts = grades.map(g =>
          `<option value="${escapeHtml(g.label)}" ${g.label === gObj.label ? 'selected' : ''}>${escapeHtml(g.label)}</option>`
        ).join('');
        return `
          <div class="whatif-row" data-whatif-id="${c.id}">
            <input type="text" class="whatif-name" value="${escapeHtml(c.name)}" placeholder="Nama matkul" />
            <input type="number" class="whatif-sks" min="1" max="12" value="${c.sks}" />
            <select class="whatif-grade">${opts}</select>
            <button type="button" class="btn-del-row whatif-del" title="Hapus">&times;</button>
          </div>
        `;
      }).join('');
    }

    updateWhatIfMetrics();
  }

  function updateWhatIfMetrics() {
    const s = state.sim;
    const curIpk = Math.min(4, Math.max(0, Number(s.currentIpk) || 0));
    const curSks = Math.max(0, Number(s.currentSks) || 0);
    const curMutu = curIpk * curSks;

    let wiSks = 0;
    let wiMutu = 0;
    s.whatIfCourses.forEach(c => {
      const sks = Math.max(0, Number(c.sks) || 0);
      wiSks += sks;
      wiMutu += sks * findGradeObj(c.grade).weight;
    });
    const wiIps = wiSks > 0 ? wiMutu / wiSks : 0;
    const wiNewIpk = (curSks + wiSks) > 0 ? (curMutu + wiMutu) / (curSks + wiSks) : 0;
    const wiDelta = wiNewIpk - curIpk;

    document.getElementById('whatIfIps').textContent = fmt(wiIps);
    document.getElementById('whatIfNewIpk').textContent = fmt(wiNewIpk);
    const deltaEl = document.getElementById('whatIfDelta');
    deltaEl.textContent = `${wiDelta >= 0 ? '+' : ''}${fmt(wiDelta, 3)}`;
    deltaEl.style.color = wiDelta > 0 ? 'var(--success)' : wiDelta < 0 ? 'var(--danger)' : 'var(--text)';
  }

  /* ==================== SCALE MODAL ==================== */
  function openScaleModal() {
    modalDraftGrades = clone(getActiveGrades());
    document.getElementById('modalScalePreset').value = state.scaleId;
    renderScaleModalRows();
    document.getElementById('scaleModal').hidden = false;
  }

  function closeScaleModal() {
    document.getElementById('scaleModal').hidden = true;
  }

  function renderScaleModalRows() {
    const tbody = document.getElementById('scaleEditorTbody');
    tbody.innerHTML = modalDraftGrades.map((g, idx) => `
      <tr data-scale-idx="${idx}">
        <td><input type="text" class="sc-label" maxlength="5" value="${escapeHtml(g.label)}" /></td>
        <td><input type="number" class="sc-weight" min="0" max="4" step="0.05" value="${g.weight}" /></td>
        <td><input type="number" class="sc-min" min="0" max="100" step="1" value="${g.minScore ?? 0}" /></td>
        <td style="text-align:center;"><input type="checkbox" class="sc-passed" ${g.passed ? 'checked' : ''} /></td>
        <td><button type="button" class="btn-del-row sc-del">&times;</button></td>
      </tr>
    `).join('');
  }

  /* ==================== EXPORT / IMPORT / PRINT ==================== */
  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kalkuipk-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh.');
  }

  function exportCsv() {
    const lines = ['Semester,Mode,Mata Kuliah,SKS,Nilai,Bobot,Mutu,Status'];
    state.semesters.forEach(sem => {
      if (sem.mode === 'summary') {
        const sks = Number(sem.summarySks) || 0;
        const ips = Number(sem.summaryIps) || 0;
        lines.push(`"${sem.name.replace(/"/g, '""')}",Ringkas,"Ringkasan Semester",${sks},-,${fmt(ips)},${fmt(sks * ips)},Aktif`);
      } else {
        (sem.courses || []).forEach(c => {
          const w = findGradeObj(c.grade).weight;
          const sks = Number(c.sks) || 0;
          const status = c.status === 'retake_replaced' ? 'Mengulang (Diganti)' : 'Aktif';
          lines.push(`"${sem.name.replace(/"/g, '""')}",Detail,"${(c.name || '').replace(/"/g, '""')}",${sks},${c.grade},${fmt(w)},${fmt(sks * w)},${status}`);
        });
      }
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kalkuipk-transkrip-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File CSV transkrip berhasil diunduh.');
  }

  function renderQuickIpkCard() {
    const q = state.quickIpk;
    setInputIfUnfocused('quickOldIpk', q.oldIpk);
    setInputIfUnfocused('quickOldSks', q.oldSks);
    setInputIfUnfocused('quickNewIps', q.newIps);
    setInputIfUnfocused('quickNewSks', q.newSks);

    const oldIpk = Math.min(4, Math.max(0, Number(q.oldIpk) || 0));
    const oldSks = Math.max(0, Number(q.oldSks) || 0);
    const newIps = Math.min(4, Math.max(0, Number(q.newIps) || 0));
    const newSks = Math.max(0, Number(q.newSks) || 0);

    const totalMutuKumulatif = (oldIpk * oldSks) + (newIps * newSks);
    const totalSksKumulatif = oldSks + newSks;
    const hasil = totalSksKumulatif > 0 ? totalMutuKumulatif / totalSksKumulatif : 0;
    const status = tentukan_status_ipk(hasil, totalSksKumulatif);

    document.getElementById('quickIpkResultVal').textContent = fmt(hasil);
    const badge = document.getElementById('quickIpkStatusBadge');
    badge.textContent = status.text;
    badge.className = `status-pill ${status.cls}`;
    document.getElementById('quickIpkFormulaDetail').textContent =
      `Mutu Kumulatif: ${fmt(totalMutuKumulatif)} / ${totalSksKumulatif} SKS`;
  }

  function renderEndScreen() {
    const stats = computeIpkStats();
    let ipsSks = 0;
    let ipsMutu = 0;
    state.ipsCourses.forEach(c => {
      const sks = Math.max(0, Number(c.sks) || 0);
      ipsSks += sks;
      ipsMutu += sks * konversi_nilai(c.grade);
    });
    const ips = ipsSks > 0 ? ipsMutu / ipsSks : 0;
    document.getElementById('endSummaryBox').innerHTML = `
      <div><span class="kpi-label">IPS Terakhir (Menu 1)</span><div class="mono" style="font-size:1.3rem;font-weight:700;">${fmt(ips)}</div></div>
      <div><span class="kpi-label">IPK Kumulatif (Menu 2)</span><div class="mono" style="font-size:1.3rem;font-weight:700;">${fmt(stats.ipk)}</div></div>
      <div><span class="kpi-label">Target IPK (Menu 3)</span><div class="mono" style="font-size:1.3rem;font-weight:700;">${fmt(Number(state.sim.targetIpk) || 0)}</div></div>
    `;
  }

  function renderAll() {
    applyTheme();
    populateScaleSelects();
    switchTab(state.activeTab || 'menu');
    renderIpsTab();
    renderQuickIpkCard();
    renderIpkTab();
    renderSimulationTab();
    renderEndScreen();
    saveState();
  }

  /* ==================== EVENT WIRING ==================== */
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Menu Utama cards
    document.querySelectorAll('.menu-choice-card[data-goto-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.gotoTab));
    });

    // Hitung Lagi? Loop buttons & END screen restart
    document.querySelectorAll('[data-loop-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.loopAction === 'yes') {
          switchTab('menu');
        } else {
          renderEndScreen();
          switchTab('end');
        }
      });
    });
    document.getElementById('btnRestartFromEnd').addEventListener('click', () => switchTab('menu'));

    // Quick IPK (Menu 2) inputs
    ['quickOldIpk', 'quickOldSks', 'quickNewIps', 'quickNewSks'].forEach(id => {
      document.getElementById(id).addEventListener('input', e => {
        const val = Number(e.target.value) || 0;
        if (id === 'quickOldIpk') state.quickIpk.oldIpk = Math.min(4, Math.max(0, val));
        if (id === 'quickOldSks') state.quickIpk.oldSks = Math.max(0, val);
        if (id === 'quickNewIps') state.quickIpk.newIps = Math.min(4, Math.max(0, val));
        if (id === 'quickNewSks') state.quickIpk.newSks = Math.max(0, val);
        renderQuickIpkCard();
        saveState();
      });
    });

    document.getElementById('btnUseIpsFromMenu1').addEventListener('click', () => {
      let totalSks = 0;
      let totalMutu = 0;
      state.ipsCourses.forEach(c => {
        const sks = Math.max(0, Number(c.sks) || 0);
        totalSks += sks;
        totalMutu += sks * konversi_nilai(c.grade);
      });
      const ips = totalSks > 0 ? totalMutu / totalSks : 0;
      state.quickIpk.newIps = Number(ips.toFixed(2));
      state.quickIpk.newSks = totalSks;
      renderQuickIpkCard();
      saveState();
      showToast(`Diambil dari Menu 1: IPS ${fmt(ips)} (${totalSks} SKS).`);
    });

    // Theme
    document.getElementById('btnThemeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    // Global scale selector
    document.getElementById('globalScaleSelect').addEventListener('change', e => {
      state.scaleId = e.target.value;
      renderAll();
      showToast('Skala bobot nilai diperbarui.');
    });

    // Demo Data
    document.getElementById('btnLoadDemo').addEventListener('click', () => {
      const currentTheme = state.theme;
      const currentTab = state.activeTab;
      state = defaultState();
      state.theme = currentTheme;
      state.activeTab = currentTab;
      renderAll();
      showToast('Contoh data mahasiswa berhasil dimuat.');
    });

    // Dropdown Data Menu
    const dataMenu = document.getElementById('dataMenu');
    const btnDataMenu = document.getElementById('btnDataMenu');
    btnDataMenu.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = dataMenu.hidden;
      dataMenu.hidden = !willOpen;
      btnDataMenu.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
    document.addEventListener('click', () => {
      dataMenu.hidden = true;
      btnDataMenu.setAttribute('aria-expanded', 'false');
    });

    document.getElementById('btnExportJson').addEventListener('click', exportJson);
    document.getElementById('btnExportCsv').addEventListener('click', exportCsv);
    document.getElementById('btnPrintReport').addEventListener('click', () => {
      const stats = computeIpkStats();
      document.getElementById('printMeta').textContent =
        `Dicetak pada ${new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })} • IPK Kumulatif: ${fmt(stats.ipk)} (${stats.cumSks} SKS)`;
      window.print();
    });

    document.getElementById('btnImportJson').addEventListener('click', () => {
      document.getElementById('importJsonInput').click();
    });
    document.getElementById('importJsonInput').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.semesters)) {
            throw new Error('Format JSON tidak valid');
          }
          state = { ...defaultState(), ...parsed };
          renderAll();
          showToast('Data backup berhasil diimpor.');
        } catch {
          showToast('Gagal mengimpor file JSON. Pastikan format valid.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btnResetAll').addEventListener('click', () => {
      if (!confirm('Hapus semua mata kuliah dan riwayat semester?')) return;
      state.ipsCourses = [];
      state.semesters = [];
      state.sim.currentIpk = 0;
      state.sim.currentSks = 0;
      renderAll();
      showToast('Semua data telah dikosongkan.');
    });

    // Tab 1: IPS Events
    document.getElementById('ipsScoreModeToggle').addEventListener('change', e => {
      state.ipsScoreMode = e.target.checked;
      renderIpsTab();
      saveState();
    });

    const addIpsCourse = () => {
      const topGrade = getActiveGrades()[0]?.label || 'A';
      state.ipsCourses.push({ id: uid(), name: '', sks: 3, score: 85, grade: topGrade });
      renderIpsTab();
      saveState();
    };
    document.getElementById('btnAddIpsCourse').addEventListener('click', addIpsCourse);
    document.getElementById('btnAddIpsCourseFooter').addEventListener('click', addIpsCourse);

    document.getElementById('btnClearIps').addEventListener('click', () => {
      state.ipsCourses = [];
      renderIpsTab();
      saveState();
    });

    document.getElementById('ipsTbody').addEventListener('input', e => {
      const tr = e.target.closest('tr[data-ips-id]');
      if (!tr) return;
      const course = state.ipsCourses.find(c => c.id === tr.dataset.ipsId);
      if (!course) return;

      if (e.target.classList.contains('ips-name-input')) {
        course.name = e.target.value;
        saveState();
      } else if (e.target.classList.contains('ips-sks-input')) {
        course.sks = Math.max(0, Number(e.target.value) || 0);
        updateIpsSummary();
        saveState();
      } else if (e.target.classList.contains('ips-score-input')) {
        const val = e.target.value;
        course.score = val === '' ? '' : Math.min(100, Math.max(0, Number(val)));
        if (val !== '') {
          course.grade = scoreToGradeLabel(course.score);
        }
        updateIpsSummary();
        saveState();
      }
    });

    document.getElementById('ipsTbody').addEventListener('change', e => {
      const tr = e.target.closest('tr[data-ips-id]');
      if (!tr) return;
      const course = state.ipsCourses.find(c => c.id === tr.dataset.ipsId);
      if (!course) return;
      if (e.target.classList.contains('ips-grade-select')) {
        course.grade = e.target.value;
        renderIpsTab();
        saveState();
      }
    });

    document.getElementById('ipsTbody').addEventListener('click', e => {
      if (!e.target.classList.contains('ips-del-btn')) return;
      const tr = e.target.closest('tr[data-ips-id]');
      if (!tr) return;
      state.ipsCourses = state.ipsCourses.filter(c => c.id !== tr.dataset.ipsId);
      renderIpsTab();
      saveState();
    });

    document.getElementById('btnSaveIpsToHistory').addEventListener('click', () => {
      if (state.ipsCourses.length === 0) {
        showToast('Tambahkan minimal 1 mata kuliah terlebih dahulu.');
        return;
      }
      const label = document.getElementById('ipsSaveLabel').value.trim() || `Semester ${state.semesters.length + 1}`;
      state.semesters.push({
        id: uid(),
        name: label,
        mode: 'detail',
        courses: state.ipsCourses.map(c => ({
          id: uid(),
          name: c.name || 'Mata Kuliah',
          sks: Math.max(0, Number(c.sks) || 0),
          grade: c.grade,
          status: 'normal'
        }))
      });
      renderIpkTab();
      saveState();
      showToast(`"${label}" disimpan ke Riwayat IPK Kumulatif!`);
    });

    // Tab 2: IPK Events
    document.getElementById('ipkIncludeFailedToggle').addEventListener('change', e => {
      state.ipkIncludeFailed = e.target.checked;
      renderIpkTab();
      saveState();
    });

    const addDetailSemester = () => {
      const topGrade = getActiveGrades()[0]?.label || 'A';
      state.semesters.push({
        id: uid(),
        name: `Semester ${state.semesters.length + 1}`,
        mode: 'detail',
        courses: [
          { id: uid(), name: 'Mata Kuliah 1', sks: 3, grade: topGrade, status: 'normal' },
          { id: uid(), name: 'Mata Kuliah 2', sks: 3, grade: topGrade, status: 'normal' }
        ]
      });
      renderIpkTab();
      saveState();
    };
    document.getElementById('btnAddDetailSemester').addEventListener('click', addDetailSemester);

    document.getElementById('btnAddSummarySemester').addEventListener('click', () => {
      state.semesters.push({
        id: uid(),
        name: `Semester ${state.semesters.length + 1}`,
        mode: 'summary',
        summarySks: 20,
        summaryIps: 3.50
      });
      renderIpkTab();
      saveState();
    });

    const semestersList = document.getElementById('semestersList');
    semestersList.addEventListener('click', e => {
      if (e.target.id === 'btnEmptyAddSem') {
        addDetailSemester();
        return;
      }
      const card = e.target.closest('.semester-card');
      if (!card) return;
      const sem = state.semesters.find(x => x.id === card.dataset.semId);
      if (!sem) return;

      if (e.target.classList.contains('sem-del-btn')) {
        state.semesters = state.semesters.filter(x => x.id !== sem.id);
        renderIpkTab();
        saveState();
      } else if (e.target.classList.contains('sem-add-course')) {
        const topGrade = getActiveGrades()[0]?.label || 'A';
        sem.courses.push({ id: uid(), name: '', sks: 3, grade: topGrade, status: 'normal' });
        renderIpkTab();
        saveState();
      } else if (e.target.classList.contains('sem-c-del')) {
        const tr = e.target.closest('tr[data-course-id]');
        if (!tr) return;
        sem.courses = sem.courses.filter(c => c.id !== tr.dataset.courseId);
        renderIpkTab();
        saveState();
      }
    });

    semestersList.addEventListener('input', e => {
      const card = e.target.closest('.semester-card');
      if (!card) return;
      const sem = state.semesters.find(x => x.id === card.dataset.semId);
      if (!sem) return;

      if (e.target.classList.contains('semester-name-input')) {
        sem.name = e.target.value;
        saveState();
        return;
      }
      if (e.target.classList.contains('sem-sum-sks')) {
        sem.summarySks = Math.max(0, Number(e.target.value) || 0);
        updateIpkSummary();
        saveState();
        return;
      }
      if (e.target.classList.contains('sem-sum-ips')) {
        sem.summaryIps = Math.min(4, Math.max(0, Number(e.target.value) || 0));
        updateIpkSummary();
        saveState();
        return;
      }

      const tr = e.target.closest('tr[data-course-id]');
      if (!tr) return;
      const course = sem.courses.find(c => c.id === tr.dataset.courseId);
      if (!course) return;

      if (e.target.classList.contains('sem-c-name')) {
        course.name = e.target.value;
        saveState();
      } else if (e.target.classList.contains('sem-c-sks')) {
        course.sks = Math.max(0, Number(e.target.value) || 0);
        updateIpkSummary();
        saveState();
      }
    });

    semestersList.addEventListener('change', e => {
      const card = e.target.closest('.semester-card');
      if (!card) return;
      const sem = state.semesters.find(x => x.id === card.dataset.semId);
      const tr = e.target.closest('tr[data-course-id]');
      if (!sem || !tr) return;
      const course = sem.courses.find(c => c.id === tr.dataset.courseId);
      if (!course) return;

      if (e.target.classList.contains('sem-c-grade')) {
        course.grade = e.target.value;
        renderIpkTab();
        saveState();
      } else if (e.target.classList.contains('sem-c-status')) {
        course.status = e.target.value;
        renderIpkTab();
        saveState();
      }
    });

    // Tab 3: Simulation Events
    document.getElementById('btnSyncFromIpk').addEventListener('click', () => {
      const stats = computeIpkStats();
      state.sim.currentIpk = Number(stats.ipk.toFixed(2));
      state.sim.currentSks = stats.cumSks;
      renderSimulationTab();
      saveState();
      showToast(`Disinkronkan: IPK ${fmt(stats.ipk)} (${stats.cumSks} SKS).`);
    });

    ['simCurrentIpk', 'simCurrentSks', 'simTargetIpk', 'simRemainingSks'].forEach(id => {
      document.getElementById(id).addEventListener('input', e => {
        const val = Number(e.target.value) || 0;
        if (id === 'simCurrentIpk') state.sim.currentIpk = Math.min(4, Math.max(0, val));
        if (id === 'simCurrentSks') state.sim.currentSks = Math.max(0, val);
        if (id === 'simTargetIpk') state.sim.targetIpk = Math.min(4, Math.max(0, val));
        if (id === 'simRemainingSks') state.sim.remainingSks = Math.max(1, val);
        renderSimulationTab();
        saveState();
      });
    });

    document.querySelectorAll('.chip-btn[data-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.sim.targetIpk = Number(btn.dataset.target);
        renderSimulationTab();
        saveState();
      });
    });

    document.getElementById('planSksA').addEventListener('input', e => {
      state.sim.planSksA = Number(e.target.value) || 0;
      renderSimulationTab();
      saveState();
    });
    document.getElementById('planSksB').addEventListener('input', e => {
      state.sim.planSksB = Number(e.target.value) || 0;
      renderSimulationTab();
      saveState();
    });

    document.getElementById('retakeSks').addEventListener('input', e => {
      state.sim.retakeSks = Math.max(1, Number(e.target.value) || 1);
      renderSimulationTab();
      saveState();
    });
    document.getElementById('retakeOldGrade').addEventListener('change', e => {
      state.sim.retakeOldGrade = e.target.value;
      renderSimulationTab();
      saveState();
    });
    document.getElementById('retakeNewGrade').addEventListener('change', e => {
      state.sim.retakeNewGrade = e.target.value;
      renderSimulationTab();
      saveState();
    });

    document.getElementById('btnAddWhatIfCourse').addEventListener('click', () => {
      const topGrade = getActiveGrades()[0]?.label || 'A';
      state.sim.whatIfCourses.push({ id: uid(), name: 'Mata Kuliah Rencana', sks: 3, grade: topGrade });
      renderSimulationTab();
      saveState();
    });

    document.querySelectorAll('.chip-btn[data-whatif-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.whatifPreset;
        const grades = getActiveGrades();
        let targetLabel = grades[0]?.label || 'A';
        if (mode === 'realistis') {
          targetLabel = (grades.find(g => g.weight >= 3.3 && g.weight < 3.8) || grades[1] || grades[0]).label;
        } else if (mode === 'aman') {
          targetLabel = (grades.find(g => g.weight === 3.0) || grades[2] || grades[0]).label;
        }
        state.sim.whatIfCourses.forEach(c => { c.grade = targetLabel; });
        renderSimulationTab();
        saveState();
      });
    });

    const whatIfList = document.getElementById('whatIfList');
    whatIfList.addEventListener('input', e => {
      const row = e.target.closest('.whatif-row');
      if (!row) return;
      const item = state.sim.whatIfCourses.find(c => c.id === row.dataset.whatifId);
      if (!item) return;
      if (e.target.classList.contains('whatif-name')) {
        item.name = e.target.value;
        saveState();
      } else if (e.target.classList.contains('whatif-sks')) {
        item.sks = Math.max(1, Number(e.target.value) || 1);
        updateWhatIfMetrics();
        saveState();
      }
    });
    whatIfList.addEventListener('change', e => {
      const row = e.target.closest('.whatif-row');
      if (!row) return;
      const item = state.sim.whatIfCourses.find(c => c.id === row.dataset.whatifId);
      if (!item) return;
      if (e.target.classList.contains('whatif-grade')) {
        item.grade = e.target.value;
        renderSimulationTab();
        saveState();
      }
    });
    whatIfList.addEventListener('click', e => {
      if (!e.target.classList.contains('whatif-del')) return;
      const row = e.target.closest('.whatif-row');
      if (!row) return;
      state.sim.whatIfCourses = state.sim.whatIfCourses.filter(c => c.id !== row.dataset.whatifId);
      renderSimulationTab();
      saveState();
    });

    // Scale Modal Events
    document.getElementById('btnOpenScaleModal').addEventListener('click', openScaleModal);
    document.getElementById('btnCloseScaleModal').addEventListener('click', closeScaleModal);
    document.getElementById('scaleModal').addEventListener('click', e => {
      if (e.target.id === 'scaleModal') closeScaleModal();
    });
    document.getElementById('modalScalePreset').addEventListener('change', e => {
      const val = e.target.value;
      if (val === 'custom') {
        modalDraftGrades = clone(state.customGrades);
      } else if (SCALE_PRESETS[val]) {
        modalDraftGrades = clone(SCALE_PRESETS[val].grades);
      }
      renderScaleModalRows();
    });
    document.getElementById('btnAddScaleRow').addEventListener('click', () => {
      modalDraftGrades.push({ label: 'X', weight: 0, minScore: 0, passed: true });
      renderScaleModalRows();
    });
    document.getElementById('scaleEditorTbody').addEventListener('input', e => {
      const tr = e.target.closest('tr[data-scale-idx]');
      if (!tr) return;
      const item = modalDraftGrades[Number(tr.dataset.scaleIdx)];
      if (!item) return;
      if (e.target.classList.contains('sc-label')) item.label = e.target.value.trim().toUpperCase();
      if (e.target.classList.contains('sc-weight')) item.weight = Math.min(4, Math.max(0, Number(e.target.value) || 0));
      if (e.target.classList.contains('sc-min')) item.minScore = Math.min(100, Math.max(0, Number(e.target.value) || 0));
    });
    document.getElementById('scaleEditorTbody').addEventListener('change', e => {
      const tr = e.target.closest('tr[data-scale-idx]');
      if (!tr) return;
      const item = modalDraftGrades[Number(tr.dataset.scaleIdx)];
      if (!item) return;
      if (e.target.classList.contains('sc-passed')) item.passed = e.target.checked;
    });
    document.getElementById('scaleEditorTbody').addEventListener('click', e => {
      if (!e.target.classList.contains('sc-del')) return;
      const tr = e.target.closest('tr[data-scale-idx]');
      if (!tr || modalDraftGrades.length <= 2) return;
      modalDraftGrades.splice(Number(tr.dataset.scaleIdx), 1);
      renderScaleModalRows();
    });
    document.getElementById('btnResetScaleDefault').addEventListener('click', () => {
      modalDraftGrades = clone(SCALE_PRESETS.umum.grades);
      document.getElementById('modalScalePreset').value = 'umum';
      renderScaleModalRows();
    });
    document.getElementById('btnSaveCustomScale').addEventListener('click', () => {
      const cleaned = modalDraftGrades
        .filter(g => g.label && g.label.trim().length > 0)
        .sort((a, b) => b.weight - a.weight);
      if (cleaned.length < 2) {
        showToast('Minimal harus ada 2 tingkat nilai.');
        return;
      }
      state.customGrades = cleaned;
      state.scaleId = 'custom';
      closeScaleModal();
      renderAll();
      showToast('Skala nilai kustom berhasil disimpan & diterapkan.');
    });
  }

  bindEvents();
  renderAll();
})();
