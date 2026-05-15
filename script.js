/* ═══════════════════════════════════════
   PROYECTO MUSEOS — script.js
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  // ─── TAB NAVIGATION ───────────────────
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function activateTab(targetId) {
    tabBtns.forEach(function (btn) {
      if (btn.getAttribute('data-tab') === targetId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    tabPanels.forEach(function (panel) {
      if (panel.id === 'tab-' + targetId) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    revealPanelCards('tab-' + targetId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.getAttribute('data-tab'));
    });
  });


  // ─── SCROLL REVEAL ─────────────────────
  const revealedPanels = {};

  function revealPanelCards(panelId) {
    if (revealedPanels[panelId]) return;
    revealedPanels[panelId] = true;

    const panel = document.getElementById(panelId);
    if (!panel) return;

    const cards = panel.querySelectorAll(
      '.museum-card, .sheet-card, .fn-card, .macro-card, ' +
      '.col-card, .guide-card, .chk-group, .step-item'
    );

    cards.forEach(function (el, i) {
      el.style.opacity   = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition =
        'opacity 0.4s ease ' + (i * 0.05) + 's, ' +
        'transform 0.4s ease ' + (i * 0.05) + 's';

      setTimeout(function () {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      }, 30 + i * 50);
    });
  }

  const firstActive = document.querySelector('.tab-panel.active');
  if (firstActive) revealPanelCards(firstActive.id);


  // ─── EXCEL SHEET TABS (widget de preview) ──
  const xlBtns     = document.querySelectorAll('.xl-tab-btn');
  const xlSheetIds = ['xl-datos', 'xl-bd', 'xl-taquilla', 'xl-dash'];

  function activateSheet(sheetId) {
    // sheetId viene del data-sheet: 'datos', 'bd', 'taquilla', 'dash'
    // xlSheetIds tiene el prefijo 'xl-': 'xl-datos', 'xl-bd', etc.
    // Por eso comparamos 'xl-' + sheetId con cada id del array

    xlBtns.forEach(function (btn) {
      if (btn.getAttribute('data-sheet') === sheetId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    xlSheetIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === 'xl-' + sheetId) {   // FIX: comparar con prefijo correcto
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  }

  xlBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateSheet(btn.getAttribute('data-sheet'));
    });
  });


  // ─── CHECKLIST PROGRESS ───────────────
  const checkboxes  = document.querySelectorAll('.chk-box');
  const countEl     = document.getElementById('checkCount');
  const totalEl     = document.getElementById('checkTotal');
  const fillEl      = document.getElementById('progressFill');
  const completeMsg = document.getElementById('checkComplete');

  if (checkboxes.length && totalEl) totalEl.textContent = checkboxes.length;

  function updateProgress() {
    const checked = document.querySelectorAll('.chk-box:checked').length;
    const pct = checkboxes.length > 0
      ? Math.round((checked / checkboxes.length) * 100) : 0;
    if (countEl)     countEl.textContent = checked;
    if (fillEl)      fillEl.style.width  = pct + '%';
    if (completeMsg) {
      if (checked >= checkboxes.length) {
        completeMsg.classList.remove('hidden');
      } else {
        completeMsg.classList.add('hidden');
      }
    }
  }

  checkboxes.forEach(function (cb) {
    cb.addEventListener('change', updateProgress);
  });
  updateProgress();


  // ─── STICKY NAV SHADOW ─────────────────
  const nav = document.querySelector('.tab-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.style.boxShadow = window.scrollY > 60
        ? '0 4px 20px rgba(45,24,0,0.20)'
        : '0 2px 12px rgba(45,24,0,0.10)';
    }, { passive: true });
  }


  // ─── FORMULA BLOCK COPY ────────────────
  document.querySelectorAll('.formula-block').forEach(function (block) {
    block.style.position = 'relative';
    block.style.cursor   = 'pointer';
    block.title          = 'Clic para copiar';

    const tooltip = document.createElement('span');
    tooltip.textContent = '📋 Copiar';
    Object.assign(tooltip.style, {
      position: 'absolute', top: '0.4rem', right: '0.6rem',
      fontSize: '0.7rem', background: 'rgba(255,255,255,0.12)',
      color: '#9CDCFE', padding: '0.15rem 0.5rem',
      borderRadius: '4px', userSelect: 'none', pointerEvents: 'none',
    });
    block.appendChild(tooltip);

    block.addEventListener('click', function () {
      const code = block.querySelector('code');
      const text = (code ? code.innerText : block.innerText)
        .replace('📋 Copiar', '').trim();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          tooltip.textContent = '✅ Copiado!';
          setTimeout(function () { tooltip.textContent = '📋 Copiar'; }, 2000);
        });
      }
    });
  });

}); // end DOMContentLoaded