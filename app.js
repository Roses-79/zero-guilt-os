(() => {
  // 1. Hero 7-Property Focus vs 40-Property Bloat toggle
  const segButtons = document.querySelectorAll('.seg-btn');
  const focusPanel = document.getElementById('demo-focus-panel');
  const bloatPanel = document.getElementById('demo-bloat-panel');

  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      segButtons.forEach((b) => {
        const active = b.dataset.mode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      const showFocus = mode === 'focus';
      focusPanel.classList.toggle('is-hidden', !showFocus);
      focusPanel.hidden = !showFocus;
      bloatPanel.classList.toggle('is-hidden', showFocus);
      bloatPanel.hidden = showFocus;
    });
  });

  // 2. Hero task completion, Low-Energy filter & 10-second reset
  const taskList = document.getElementById('focus-task-list');
  const lowEnergyToggle = document.getElementById('low-energy-toggle');
  const resetDemoBtn = document.getElementById('reset-demo-btn');
  const statusLabel = document.getElementById('demo-status-label');
  const resetFeedback = document.getElementById('reset-feedback');
  let isResetState = false;

  const updateTaskStatus = () => {
    if (isResetState) {
      statusLabel.textContent = "Today's 3 · 0 of 3 active (reset)";
      return;
    }
    const rows = Array.from(taskList.querySelectorAll('.task-row'));
    const remaining = rows.filter((r) => !r.classList.contains('is-done')).length;
    statusLabel.textContent = `Today's 3 · ${remaining} of 3 active (sample)`;
  };

  taskList.addEventListener('click', (event) => {
    const check = event.target.closest('.task-check');
    if (!check) return;
    const row = check.closest('.task-row');
    const nextDone = !row.classList.contains('is-done');
    row.classList.toggle('is-done', nextDone);
    check.setAttribute('aria-pressed', String(nextDone));
    updateTaskStatus();
  });

  lowEnergyToggle.addEventListener('change', () => {
    const onlyLow = lowEnergyToggle.checked;
    taskList.querySelectorAll('.task-row').forEach((row) => {
      const match = !onlyLow || row.dataset.energy === 'low';
      row.hidden = !match;
    });
  });

  resetDemoBtn.addEventListener('click', () => {
    if (!isResetState) {
      isResetState = true;
      taskList.hidden = true;
      resetDemoBtn.querySelector('span').textContent = 'Restore sample';
      resetFeedback.textContent =
        '10-second reset complete: unfinished items returned to backlog. 0 overdue guilt.';
    } else {
      isResetState = false;
      taskList.hidden = false;
      taskList.querySelectorAll('.task-row').forEach((row) => {
        row.classList.remove('is-done');
        row.querySelector('.task-check').setAttribute('aria-pressed', 'false');
      });
      resetDemoBtn.querySelector('span').textContent = '10-second reset';
      resetFeedback.textContent =
        'Sample workspace. Click "10-second reset" to clear missed items back to backlog without guilt.';
    }
    updateTaskStatus();
  });

  // 3. Edition Tabs (Free Focus OS vs Pro Bundle)
  const editionTabs = document.querySelectorAll('.edition-tab');
  const editionPanels = document.querySelectorAll('.edition-panel');

  editionTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      editionTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      editionPanels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.classList.toggle('is-hidden', !active);
        panel.hidden = !active;
      });
    });
  });

  // 4. Free Edition screenshot switcher
  const deviceButtons = document.querySelectorAll('.device-btn');
  const previewImg = document.getElementById('free-preview-img');
  const previewCaption = document.getElementById('free-preview-caption');

  const mediaMap = {
    desktop: {
      src: 'assets/notion_desktop_2048x1280.png',
      alt: 'Zero-Guilt Solo-Operator Focus OS in Notion desktop view',
      caption: "Notion desktop workspace — Today's 3 and Low-Energy Wins.",
      w: 2048,
      h: 1280,
    },
    mobile: {
      src: 'assets/notion_mobile_750x1500.png',
      alt: 'Zero-Guilt Solo-Operator Focus OS in Notion mobile view',
      caption: 'Notion mobile workspace — built for quick daily check-ins.',
      w: 750,
      h: 1500,
    },
    cover: {
      src: 'assets/free_cover_1280x720.png',
      alt: 'Zero-Guilt Solo-Operator Focus OS Free Edition cover',
      caption: 'Free Edition cover — 7-property Notion Focus OS ($0+ PWYW).',
      w: 1280,
      h: 720,
    },
  };

  deviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.device;
      const item = mediaMap[key];
      if (!item) return;

      deviceButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      previewImg.src = item.src;
      previewImg.alt = item.alt;
      previewImg.width = item.w;
      previewImg.height = item.h;
      previewCaption.textContent = item.caption;
    });
  });

  // 5. Pro Bundle overdue-invoice highlighter & SAVE5 copy
  const overdueBtn = document.getElementById('highlight-overdue-btn');
  const overdueRows = document.querySelectorAll('.is-overdue-row');
  let overdueOn = true;

  const syncOverdue = () => {
    overdueRows.forEach((row) => row.classList.toggle('is-highlighted', overdueOn));
    overdueBtn.setAttribute('aria-pressed', String(overdueOn));
    overdueBtn.textContent = overdueOn ? 'Overdue Nudge: On' : 'Overdue Nudge: Off';
  };
  syncOverdue();

  overdueBtn.addEventListener('click', () => {
    overdueOn = !overdueOn;
    syncOverdue();
  });

  const copyBtn = document.getElementById('copy-code-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('SAVE5');
      copyFeedback.textContent = 'Copied SAVE5 — apply at Gumroad checkout for $5 off ($14).';
    } catch {
      copyFeedback.textContent = 'Use code SAVE5 at checkout for $5 off ($14).';
    }
  });
})();
