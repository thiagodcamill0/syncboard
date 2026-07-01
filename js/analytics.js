/* ─── Sample data (replace with your API) ───────── */

const PERIODS = {
  'hoje': {
    label: 'hoje',
    data: [
      { label: '00h', visits:  820, sessions:  3, errors: 0, avgMs:  980 },
      { label: '02h', visits:  340, sessions:  1, errors: 0, avgMs: 1020 },
      { label: '04h', visits:  110, sessions:  0, errors: 0, avgMs:    0 },
      { label: '06h', visits:  490, sessions:  2, errors: 0, avgMs:  870 },
      { label: '08h', visits: 2840, sessions: 11, errors: 1, avgMs: 1140 },
      { label: '10h', visits: 4720, sessions: 18, errors: 1, avgMs: 1210 },
      { label: '12h', visits: 3980, sessions: 15, errors: 0, avgMs: 1090 },
      { label: '14h', visits: 5310, sessions: 20, errors: 2, avgMs: 1280 },
      { label: '16h', visits: 4100, sessions: 16, errors: 1, avgMs: 1150 },
      { label: '18h', visits: 2760, sessions: 10, errors: 0, avgMs: 1060 },
      { label: '20h', visits: 1940, sessions:  7, errors: 0, avgMs: 1030 },
      { label: '22h', visits:  980, sessions:  4, errors: 0, avgMs:  990 },
    ],
  },
  '7d': {
    label: 'últimos 7 dias',
    data: [
      { label: 'Seg', visits: 18400, sessions: 72,  errors: 3, avgMs: 1180 },
      { label: 'Ter', visits: 24100, sessions: 89,  errors: 1, avgMs: 1240 },
      { label: 'Qua', visits: 31200, sessions: 114, errors: 5, avgMs: 1090 },
      { label: 'Qui', visits: 27800, sessions: 98,  errors: 2, avgMs: 1320 },
      { label: 'Sex', visits: 35600, sessions: 131, errors: 4, avgMs: 1150 },
      { label: 'Sáb', visits: 19200, sessions: 67,  errors: 1, avgMs:  980 },
      { label: 'Dom', visits: 22900, sessions: 84,  errors: 2, avgMs: 1060 },
    ],
  },
  '30d': {
    label: 'últimos 30 dias',
    data: Array.from({ length: 30 }, (_, i) => {
      const base = 18000 + Math.round(Math.sin(i / 3) * 8000 + i * 350);
      return {
        label: `${i + 1}`,
        visits: base,
        sessions: Math.round(base / 265),
        errors: (i % 6 === 0) ? 4 : (i % 3 === 0 ? 2 : 1),
        avgMs: 1000 + (i % 5) * 90,
      };
    }),
  },
  '3m': {
    label: 'últimos 3 meses',
    data: Array.from({ length: 12 }, (_, i) => {
      const base = 98000 + Math.round(i * 9200 + Math.sin(i / 2) * 12000);
      return {
        label: `Sem ${i + 1}`,
        visits: base,
        sessions: Math.round(base / 263),
        errors: 12 + i,
        avgMs: 1120 + (i % 6) * 60,
      };
    }),
  },
};

const SOURCES = [
  { name: 'Busca orgânica', value: 89400 },
  { name: 'Acesso direto',  value: 67200 },
  { name: 'Redes sociais',  value: 52800 },
  { name: 'Referência',     value: 38100 },
  { name: 'E-mail',         value: 31600 },
];

/* ─── State ─────────────────────────────────────── */
let currentPeriod = '7d';

/* ─── Helpers ───────────────────────────────────── */
function fmtNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'k';
  return n.toString();
}

function fmtMs(ms) {
  return (ms / 1000).toFixed(1) + 's';
}

/* ─── Stats cards ───────────────────────────────── */
function renderStats(period) {
  const data = PERIODS[period].data;
  const totalVisits   = data.reduce((s, d) => s + d.visits, 0);
  const totalSessions = data.reduce((s, d) => s + d.sessions, 0);
  const totalErrors   = data.reduce((s, d) => s + d.errors, 0);
  const avgMs         = Math.round(data.reduce((s, d) => s + d.avgMs, 0) / data.length);

  document.getElementById('anStats').innerHTML = `
    <div class="an-stat">
      <div class="an-stat-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
        </svg>
        Visitas
      </div>
      <div class="an-stat-value">${fmtNum(totalVisits)}</div>
      <div class="an-stat-sub">no período selecionado</div>
    </div>

    <div class="an-stat">
      <div class="an-stat-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
        Sessões
      </div>
      <div class="an-stat-value">${totalSessions.toLocaleString('pt-BR')}</div>
      <div class="an-stat-sub">interações registradas</div>
    </div>

    <div class="an-stat">
      <div class="an-stat-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
        Duração média
      </div>
      <div class="an-stat-value">${fmtMs(avgMs)}</div>
      <div class="an-stat-sub">por sessão</div>
    </div>

    <div class="an-stat">
      <div class="an-stat-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        Erros
      </div>
      <div class="an-stat-value">${totalErrors}</div>
      <div class="an-stat-sub">falhas registradas</div>
    </div>
  `;
}

/* ─── Chart ─────────────────────────────────────── */

function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)} ${cp2x.toFixed(2)} ${cp2y.toFixed(2)} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

function renderChart(period) {
  const svg     = document.getElementById('mainChart');
  const tooltip = document.getElementById('chartTooltip');
  const data    = PERIODS[period].data;

  const W   = svg.clientWidth  || svg.parentElement.clientWidth;
  const H   = svg.clientHeight || 272;
  const PAD = { top: 20, right: 28, bottom: 38, left: 60 };
  const cW  = W - PAD.left - PAD.right;
  const cH  = H - PAD.top  - PAD.bottom;

  const values = data.map(d => d.visits);
  const maxV   = Math.max(...values);
  const rawMin = Math.min(...values);
  const minV   = rawMin - (maxV - rawMin) * 0.12;
  const range  = maxV - minV;

  const xScale = i => PAD.left + (i / (data.length - 1)) * cW;
  const yScale = v => PAD.top  + (1 - (v - minV) / range) * cH;

  const pts = data.map((d, i) => ({ x: xScale(i), y: yScale(d.visits), d }));

  const linePath = smoothPath(pts);
  const last = pts[pts.length - 1];
  const fillPath = `${linePath} L ${last.x.toFixed(2)} ${(PAD.top + cH).toFixed(2)} L ${pts[0].x.toFixed(2)} ${(PAD.top + cH).toFixed(2)} Z`;

  /* ── Grid lines & Y labels ── */
  const TICK_COUNT = 4;
  let gridLines = '';
  let yLabels   = '';
  for (let i = 0; i <= TICK_COUNT; i++) {
    const v = minV + (range * i / TICK_COUNT);
    const y = yScale(v).toFixed(1);
    gridLines += `<line x1="${PAD.left}" y1="${y}" x2="${PAD.left + cW}" y2="${y}" stroke="#1e1e1e" stroke-width="1"/>`;
    if (i > 0) {
      yLabels += `<text x="${PAD.left - 10}" y="${y}" text-anchor="end" dominant-baseline="middle" fill="#444" font-size="10" font-family="Inter,sans-serif">${fmtNum(Math.round(v))}</text>`;
    }
  }

  /* ── X labels (max ~8 evenly spaced) ── */
  const step = Math.max(1, Math.ceil(data.length / 8));
  let xLabels = '';
  data.forEach((d, i) => {
    if (i % step === 0 || i === data.length - 1) {
      xLabels += `<text x="${xScale(i).toFixed(1)}" y="${PAD.top + cH + 22}" text-anchor="middle" fill="#444" font-size="10" font-family="Inter,sans-serif">${d.label}</text>`;
    }
  });

  /* ── Dot markers ── */
  const dots = pts.map((p, i) =>
    `<circle class="chart-dot" cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="4"
      fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2"
      opacity="0" data-i="${i}" style="transition:opacity 0.1s ease"/>`
  ).join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="chartGrad${period}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%"   stop-color="#6366f1" stop-opacity="0.22"/>
        <stop offset="85%"  stop-color="#6366f1" stop-opacity="0.03"/>
        <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
      </linearGradient>
      <clipPath id="chartClip${period}">
        <rect x="${PAD.left}" y="${PAD.top}" width="${cW}" height="${cH + 2}"/>
      </clipPath>
    </defs>
    ${gridLines}
    <g clip-path="url(#chartClip${period})">
      <path class="chart-fill" d="${fillPath}" fill="url(#chartGrad${period})"/>
      <path class="chart-line" d="${linePath}" fill="none" stroke="#6366f1" stroke-width="1.75"
        stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${yLabels}
    ${xLabels}
    ${dots}
    <line class="chart-vline" x1="-200" y1="${PAD.top}" x2="-200" y2="${PAD.top + cH}"
      stroke="#2e2e2e" stroke-width="1" stroke-dasharray="4 3"/>
  `;

  /* ── Draw animation ── */
  const line = svg.querySelector('.chart-line');
  const len  = line.getTotalLength();
  line.style.strokeDasharray  = len;
  line.style.strokeDashoffset = len;
  line.style.transition = 'none';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    line.style.transition     = 'stroke-dashoffset 1.1s cubic-bezier(0.16,1,0.3,1)';
    line.style.strokeDashoffset = '0';
  }));

  const fill = svg.querySelector('.chart-fill');
  fill.style.opacity    = '0';
  fill.style.transition = 'none';
  setTimeout(() => {
    fill.style.transition = 'opacity 0.7s ease 0.45s';
    fill.style.opacity    = '1';
  }, 30);

  /* ── Interaction ── */
  const vline = svg.querySelector('.chart-vline');

  svg.addEventListener('mousemove', e => {
    const rect = svg.getBoundingClientRect();
    const mx   = e.clientX - rect.left;
    if (mx < PAD.left || mx > PAD.left + cW) {
      hideCursor();
      return;
    }

    let closest = 0, minDist = Infinity;
    pts.forEach((p, i) => {
      const dist = Math.abs(p.x - mx);
      if (dist < minDist) { minDist = dist; closest = i; }
    });

    const p = pts[closest];
    const d = data[closest];

    vline.setAttribute('x1', p.x.toFixed(2));
    vline.setAttribute('x2', p.x.toFixed(2));

    svg.querySelectorAll('.chart-dot').forEach((dot, i) =>
      dot.setAttribute('opacity', i === closest ? '1' : '0')
    );

    const tooltipW  = 152;
    const tipX = p.x + 14 + tooltipW > W ? p.x - tooltipW - 10 : p.x + 14;
    const tipY = Math.max(4, p.y - 68);
    tooltip.style.transform = `translate(${tipX.toFixed(1)}px, ${tipY.toFixed(1)}px)`;
    tooltip.classList.remove('hidden');
    tooltip.innerHTML = `
      <div class="tooltip-label">${d.label}</div>
      <div class="tooltip-row">
        <span class="tooltip-key">Visitas</span>
        <span class="tooltip-val">${fmtNum(d.visits)}</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-key">Sessões</span>
        <span class="tooltip-val">${d.sessions}</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-key">Erros</span>
        <span class="tooltip-val">${d.errors}</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-key">Duração</span>
        <span class="tooltip-val">${fmtMs(d.avgMs)}</span>
      </div>
    `;
  });

  svg.addEventListener('mouseleave', hideCursor);

  function hideCursor() {
    tooltip.classList.add('hidden');
    vline.setAttribute('x1', '-200');
    vline.setAttribute('x2', '-200');
    svg.querySelectorAll('.chart-dot').forEach(dot => dot.setAttribute('opacity', '0'));
  }
}

/* ─── Sources breakdown ─────────────────────────── */
function renderSources(period) {
  const scale = period === '7d' ? 1 : period === '30d' ? 4.3 : 12.8;
  const rows = SOURCES.map(s => ({ ...s, total: Math.round(s.value * scale) }));
  const sum  = rows.reduce((a, r) => a + r.total, 0);
  const max  = rows[0].total;

  const list = document.getElementById('sourcesList');
  list.innerHTML = rows.map(r => `
    <div class="an-row">
      <span class="an-row-name">${r.name}</span>
      <div class="an-row-bar-wrap">
        <div class="an-row-bar" data-w="${(r.total / max * 100).toFixed(1)}"></div>
      </div>
      <span class="an-row-value">${fmtNum(r.total)}</span>
      <span class="an-row-pct">${(r.total / sum * 100).toFixed(0)}%</span>
    </div>
  `).join('');

  requestAnimationFrame(() => {
    list.querySelectorAll('.an-row-bar').forEach((bar, i) => {
      setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, i * 70);
    });
  });
}

/* ─── Period selector ───────────────────────────── */
document.getElementById('periodTabs').addEventListener('click', e => {
  const btn = e.target.closest('.period-tab');
  if (!btn) return;

  currentPeriod = btn.dataset.period;
  document.querySelectorAll('.period-tab').forEach(b =>
    b.classList.toggle('active', b === btn)
  );
  document.getElementById('periodLabel').textContent = PERIODS[currentPeriod].label;

  renderStats(currentPeriod);
  renderChart(currentPeriod);
  renderSources(currentPeriod);
});

/* ─── Init ──────────────────────────────────────── */
function init() {
  renderStats(currentPeriod);
  renderSources(currentPeriod);

  requestAnimationFrame(() => {
    renderChart(currentPeriod);
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderChart(currentPeriod), 120);
  });
}

init();
