// Scanify — Obsidian Bento & Workbench Controller (Pure Vanilla JS)

document.addEventListener('DOMContentLoaded', () => {
  initWebsiteVersion();
  initDockMenu();
  initSpotlight();
  initWorkbenchRail();
  renderBentoTools('all');
  initToolFilters();
  renderPipeline();
  initIdMergerDemo();
  initQrStudioDemo();
  initCardOcrDemo();
  initModal();
  initWelcomeModal();
});

/* ==========================================================================
   0. Centralized Website Version Injection
   ========================================================================== */
function initWebsiteVersion() {
  if (typeof WEBSITE_CONFIG === 'undefined') return;
  document.querySelectorAll('[data-web-version]').forEach(el => {
    el.textContent = WEBSITE_CONFIG.websiteVersion;
  });
  document.querySelectorAll('[data-web-updated]').forEach(el => {
    el.textContent = WEBSITE_CONFIG.websiteUpdated;
  });
  document.querySelectorAll('[data-app-version]').forEach(el => {
    el.textContent = WEBSITE_CONFIG.appVersion;
  });
}

/* ==========================================================================
   1. Floating Dock Mobile Menu
   ========================================================================== */
function initDockMenu() {
  const burger = document.getElementById('dockBurger');
  const links = document.getElementById('dockLinks');

  burger.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ==========================================================================
   2. Hero Rotating Spotlight Tile
   ========================================================================== */
function initSpotlight() {
  const nameEl = document.getElementById('spotlightName');
  const subEl = document.getElementById('spotlightSub');
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % SCANIFY_TOOLS.length;
    const t = SCANIFY_TOOLS[idx];
    nameEl.textContent = `${t.icon} ${t.title}`;
    subEl.textContent = t.subtitle;
  }, 3200);
}

/* ==========================================================================
   3. Split-Screen Workbench Rail
   ========================================================================== */
function initWorkbenchRail() {
  const buttons = document.querySelectorAll('#workbenchRail .rail-btn');
  const panes = document.querySelectorAll('.stage-pane');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.pane).classList.add('active');
    });
  });
}

/* ==========================================================================
   4. Bento Tools Matrix (11 Modules)
   ========================================================================== */
function renderBentoTools(filter) {
  const grid = document.getElementById('toolsGrid');
  const list = filter === 'all'
    ? SCANIFY_TOOLS
    : SCANIFY_TOOLS.filter(t => t.category === filter);

  grid.innerHTML = list.map((tool, i) => {
    const num = String(i + 1).padStart(2, '0');
    return `
      <article class="bento-tool" data-tool-id="${tool.id}">
        <div class="bento-tool-top">
          <span class="tool-index">${num}</span>
          <span class="tool-tag" style="background:${tool.accent}22; color:${tool.accent}; border:1px solid ${tool.accent}55;">
            ${tool.badge}
          </span>
        </div>
        <div>
          <h3>${tool.title}</h3>
          <p>${tool.subtitle}</p>
        </div>
        <div class="tool-glyph">${tool.icon}</div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.bento-tool').forEach(card => {
    card.addEventListener('click', () => {
      const tool = SCANIFY_TOOLS.find(t => t.id === card.dataset.toolId);
      if (tool) openToolModal(tool);
    });
  });
}

function initToolFilters() {
  const pills = document.querySelectorAll('#toolFilters .f-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderBentoTools(pill.dataset.filter);
    });
  });
}

/* ==========================================================================
   5. 4-Stage Pipeline
   ========================================================================== */
function renderPipeline() {
  const grid = document.getElementById('pipelineGrid');
  grid.innerHTML = SCANIFY_PIPELINE.map(p => `
    <div class="pipe-step">
      <span class="pipe-num">${p.step}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   6. Workbench 01: ID Card to A4 PDF Merger
   ========================================================================== */
function initIdMergerDemo() {
  const frontInput = document.getElementById('idFrontInput');
  const backInput = document.getElementById('idBackInput');
  const frontName = document.getElementById('idFrontName');
  const backName = document.getElementById('idBackName');
  const frontSlot = document.getElementById('a4FrontSlot');
  const backSlot = document.getElementById('a4BackSlot');
  const officialToggle = document.getElementById('officialModeToggle');
  const a4Header = document.getElementById('a4Header');
  const a4Watermark = document.getElementById('a4Watermark');

  function bindUpload(input, nameEl, slotEl) {
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      nameEl.textContent = file.name;
      const reader = new FileReader();
      reader.onload = (ev) => {
        slotEl.innerHTML = `<img src="${ev.target.result}" alt="ID side" />`;
      };
      reader.readAsDataURL(file);
    });
  }

  bindUpload(frontInput, frontName, frontSlot);
  bindUpload(backInput, backName, backSlot);

  const syncClean = () => {
    const clean = officialToggle.checked;
    a4Header.classList.toggle('hidden', clean);
    a4Watermark.classList.toggle('hidden', clean);
  };
  officialToggle.addEventListener('change', syncClean);
  syncClean();

  document.getElementById('loadSampleIdBtn').addEventListener('click', () => {
    frontName.textContent = 'Sample_Front.svg';
    backName.textContent = 'Sample_Back.svg';
    frontSlot.innerHTML = createSampleCardSvg('FRONT • SAMPLE ID', '#2563EB', 'AARAV MEHTA', 'ID: XXXX-XXXX-4829');
    backSlot.innerHTML = createSampleCardSvg('BACK • ADDRESS & QR', '#0284C7', 'AHMEDABAD, GUJARAT', 'PIN: 380015 • VERIFIED');
  });

  document.getElementById('printA4Btn').addEventListener('click', () => window.print());
}

function createSampleCardSvg(header, color, line1, line2) {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" width="100%" height="100%">
      <rect width="320" height="190" rx="12" fill="#F8FAFC" stroke="${color}" stroke-width="2"/>
      <rect width="320" height="36" rx="10" fill="${color}"/>
      <text x="16" y="23" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="800">${header}</text>
      <rect x="18" y="54" width="64" height="76" rx="8" fill="#E2E8F0"/>
      <text x="98" y="78" fill="#0F172A" font-family="sans-serif" font-size="13" font-weight="800">${line1}</text>
      <text x="98" y="102" fill="#475569" font-family="sans-serif" font-size="11" font-weight="600">${line2}</text>
      <rect x="98" y="118" width="140" height="10" rx="5" fill="#DBEAFE"/>
    </svg>
  `;
}

/* ==========================================================================
   7. Workbench 02: Custom QR Code Studio
   ========================================================================== */
function initQrStudioDemo() {
  const preset = document.getElementById('qrPresetSelect');
  const textInput = document.getElementById('qrTextInput');
  const color1 = document.getElementById('qrColor1');
  const color2 = document.getElementById('qrColor2');
  const dotStyle = document.getElementById('qrDotStyle');
  const canvas = document.getElementById('qrCanvas');
  const caption = document.getElementById('qrCaption');

  preset.addEventListener('change', () => {
    textInput.value = preset.value;
    drawQr();
  });

  [textInput, color1, color2, dotStyle].forEach(el => el.addEventListener('input', drawQr));

  function drawQr() {
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const data = textInput.value.trim() || 'https://wemakepdf.com';
    caption.textContent = data;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    const grid = 21;
    const pad = 18;
    const cell = (size - pad * 2) / grid;

    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, color1.value);
    grad.addColorStop(1, color2.value);
    ctx.fillStyle = grad;

    let seed = 2166136261;
    for (let i = 0; i < data.length; i++) {
      seed ^= data.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    const isFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= grid - 7) || (r >= grid - 7 && c < 7);

    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        if (r >= 8 && r <= 12 && c >= 8 && c <= 12) continue;

        let filled = false;
        if (isFinder(r, c)) {
          const lr = r >= grid - 7 ? r - (grid - 7) : r;
          const lc = c >= grid - 7 ? c - (grid - 7) : c;
          filled = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
        } else {
          filled = (((seed >>> ((r * 7 + c * 13) % 24)) ^ (r * 31 + c * 17)) & 1) === 1;
        }

        if (filled) {
          const x = pad + c * cell;
          const y = pad + r * cell;
          if (dotStyle.value === 'rounded') {
            ctx.beginPath();
            ctx.arc(x + cell / 2, y + cell / 2, cell * 0.42, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
          }
        }
      }
    }

    const box = cell * 4.2;
    const cx = (size - box) / 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(cx - 4, cx - 4, box + 8, box + 8, 10);
    ctx.fill();

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(cx, cx, box, box, 8);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('S', size / 2, size / 2 + 1);
  }

  document.getElementById('downloadQrBtn').addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = 'scanify-custom-qr.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  });

  drawQr();
}

/* ==========================================================================
   8. Workbench 03: Visiting Card OCR & CSV Export
   ========================================================================== */
function initCardOcrDemo() {
  let activeIdx = 0;
  const chips = document.querySelectorAll('.dark-chip');
  const mockup = document.getElementById('businessCardMockup');
  const output = document.getElementById('ocrFieldsOutput');
  const waLink = document.getElementById('whatsappTestLink');

  function render(idx) {
    activeIdx = idx;
    const c = SAMPLE_CARDS[idx];
    mockup.innerHTML = `
      <div class="mono-tag" style="margin-bottom:8px;">${c.company}</div>
      <div style="font-size:1.2rem; font-weight:700;">${c.name}</div>
      <div style="font-size:0.84rem; color:#93C5FD; margin-bottom:10px;">${c.role}</div>
      <div style="font-size:0.78rem; color:#94A3B8;">${c.phone} • ${c.email}</div>
    `;

    output.innerHTML = `
      <div class="ocr-field-row"><span class="ocr-field-label">name</span><span class="ocr-field-val">"${c.name}"</span></div>
      <div class="ocr-field-row"><span class="ocr-field-label">role</span><span class="ocr-field-val">"${c.role}"</span></div>
      <div class="ocr-field-row"><span class="ocr-field-label">company</span><span class="ocr-field-val">"${c.company}"</span></div>
      <div class="ocr-field-row"><span class="ocr-field-label">phone</span><span class="ocr-field-val">"${c.phone}"</span></div>
      <div class="ocr-field-row"><span class="ocr-field-label">email</span><span class="ocr-field-val">"${c.email}"</span></div>
    `;

    waLink.href = `https://wa.me/${c.phone.replace(/\D/g, '')}`;
  }

  chips.forEach(ch => {
    ch.addEventListener('click', () => {
      chips.forEach(x => x.classList.remove('active'));
      ch.classList.add('active');
      render(Number(ch.dataset.sample));
    });
  });

  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    const c = SAMPLE_CARDS[activeIdx];
    const csv = `Name,Role,Company,Phone,Email,Address\n"${c.name}","${c.role}","${c.company}","${c.phone}","${c.email}","${c.address}"`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${c.name.toLowerCase().replace(/\s+/g, '-')}-scanify.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  render(0);
}

/* ==========================================================================
   9. Glassmorphic Tool Modal
   ========================================================================== */
let openToolModal;

function initModal() {
  const overlay = document.getElementById('toolModal');
  const closeBtn = document.getElementById('modalClose');
  const actionBtn = document.getElementById('modalActionBtn');

  openToolModal = (tool) => {
    document.getElementById('modalBadge').textContent = tool.badge.toUpperCase();
    document.getElementById('modalTitle').textContent = `${tool.icon} ${tool.title}`;
    document.getElementById('modalDesc').textContent = tool.subtitle;
    document.getElementById('modalBullets').innerHTML = tool.bullets.map(b => `<li>${b}</li>`).join('');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
  };

  const close = () => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  };

  closeBtn.addEventListener('click', close);
  actionBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ==========================================================================
   10. Welcome Dialogue (When arriving via ?ref=wemakepdf)
   ========================================================================== */
function initWelcomeModal() {
  const overlay = document.getElementById('welcomeModal');
  if (!overlay) return;

  const closeBtn = document.getElementById('welcomeClose');
  const continueBtn = document.getElementById('welcomeContinueBtn');

  const params = new URLSearchParams(window.location.search);
  const isFromWeMakePdf =
    params.get('ref') === 'wemakepdf' ||
    document.referrer.toLowerCase().includes('wemakepdf.com');

  const alreadySeen = sessionStorage.getItem('scanify_welcome_seen') === '1';

  if (isFromWeMakePdf && !alreadySeen) {
    setTimeout(() => {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
    }, 250);
  }

  const closeWelcome = () => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    sessionStorage.setItem('scanify_welcome_seen', '1');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeWelcome);
  if (continueBtn) continueBtn.addEventListener('click', closeWelcome);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeWelcome();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeWelcome();
    }
  });
}
