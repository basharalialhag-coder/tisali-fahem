(function () {
  'use strict';

  const MENU = [
    {
      id: 'batat-plate',
      name: 'صحن بطاط فاهم',
      cat: 'batat',
      img: './assets/item-01-batat-plate.webp',
      meta: 'صغير • وسط • كبير',
      desc: 'مكعبات بطاط يمني دافئة ومتبّلة على أصولها — الطبق الأشهر في تسالي فاهم.',
      optLabel: 'اختر الحجم:',
      options: ['صغير', 'وسط', 'كبير']
    },
    {
      id: 'chips',
      name: 'شبس فاهم',
      cat: 'batat',
      img: './assets/item-02-chips.webp',
      meta: 'مقرمش وساخن',
      desc: 'بطاطس ذهبية مقرمشة وساخنة، مثالية كوجبة خفيفة في أي وقت.',
      options: []
    },
    {
      id: 'boiled-egg',
      name: 'بيض مسلوق فاهم',
      cat: 'batat',
      img: './assets/item-03-boiled-egg.webp',
      meta: 'طازج يومياً',
      desc: 'بيض مسلوق طازج يكمّل صحن البطاط أو فطور الصباح الخفيف.',
      options: []
    },
    {
      id: 'batat-egg-sandwich',
      name: 'ساندويتش بطاط وبيض',
      cat: 'batat',
      img: './assets/item-04-batat-egg-sandwich.webp',
      meta: 'روتي أو خبز',
      desc: 'مزيج البطاط الطري مع البيض الطازج في روتي ساخن أو خبز على اختيارك.',
      optLabel: 'اختر نوع الخبز:',
      options: ['روتي', 'خبز']
    },
    {
      id: 'batat-sandwich',
      name: 'ساندويتش بطاط',
      cat: 'batat',
      img: './assets/item-05-batat-sandwich.webp',
      meta: 'سريع ومشبع',
      desc: 'ساندويتش بطاط فاهم الدافئ — خيار سريع ومضبوط في أي وقت.',
      options: []
    },
    {
      id: 'egg-sandwich',
      name: 'ساندويتش بيض',
      cat: 'batat',
      img: './assets/item-06-egg-sandwich.webp',
      meta: 'طازج ودافئ',
      desc: 'ساندويتش بيض طازج ومحضّر بحب لبداية يوم خفيفة ومشبعة.',
      options: []
    },
    {
      id: 'tawah',
      name: 'خبز طاوة',
      cat: 'pastries',
      img: './assets/item-07-tawah.webp',
      meta: 'عادي • جبن • بيض',
      desc: 'خبز طاوة يمني مقمّر ومورّق يطلع لك حار من الصاج مباشرة.',
      optLabel: 'اختر الحشوة:',
      options: ['عادي', 'جبن', 'بيض']
    },
    {
      id: 'mutabbaq',
      name: 'مطبّق',
      cat: 'pastries',
      img: './assets/item-08-mutabbaq.webp',
      meta: 'خضار • جبن',
      desc: 'مطبّق مقرمش من برا ومحشي بغنى من جوا — خضار أو جبن.',
      optLabel: 'اختر النوع:',
      options: ['خضار', 'جبن']
    },
    {
      id: 'bakhmari',
      name: 'باخمري',
      cat: 'pastries',
      img: './assets/item-09-bakhmari.webp',
      meta: 'هش وذهبي',
      desc: 'باخمري يمني طازج بنكهة الهيل، الرفيق الأول للشاي العدني.',
      options: []
    },
    {
      id: 'areekah',
      name: 'عريكة فاهم',
      cat: 'sweets-tea',
      img: './assets/item-10-areekah.webp',
      meta: 'بالتمر والعسل',
      desc: 'عريكة دافئة وغنية بالتمر والزبدة والعسل الطبيعي على أصولها.',
      options: []
    },
    {
      id: 'masoub',
      name: 'معصوب فاهم',
      cat: 'sweets-tea',
      img: './assets/item-11-masoub.webp',
      meta: 'بالموز والعسل',
      desc: 'معصوب دافئ بالموز الطازج والعسل، طعم كريمي يرضي خاطرك.',
      options: []
    },
    {
      id: 'tea',
      name: 'شاي أحمر وشاي عدني',
      cat: 'sweets-tea',
      img: './assets/item-12-tea.webp',
      meta: 'شاي عدني • شاي أحمر',
      desc: 'شاي عدني مبهر ومخدّر على الأصول، أو شاي أحمر ثقيل يروّق مزاجك.',
      optLabel: 'اختر الشاي:',
      options: ['شاي عدني', 'شاي أحمر']
    }
  ];

  const HERO_IDS = ['batat-plate', 'bakhmari', 'masoub', 'tea'];

  const STORY = [
    {
      headline: 'تسالي محل أكل يمني، لأن الجوع ما له وقت.',
      copy: 'بدأنا بفكرة بسيطة وواضحة: أكل يمني أصيل وسريع يلقاك جاهز في أي وقت من اليوم — من ٤ الفجر حتى ١ بعد منتصف الليل.',
      img: './assets/item-01-batat-plate.webp',
      caption: 'صحن بطاط فاهم',
      sub: 'طعم يمني أصيل في كل وقت'
    },
    {
      headline: 'سمّيناه «فاهم» لأننا نبيه يفهمك: أكل سريع وطعمه يوصل من أول لقمة.',
      copy: 'اخترنا ١٢ صنفاً مضبوطة بعناية بدون تعقيد، عشان تطلب وأنت واثق إن الطعم دايماً على مزاجك.',
      img: './assets/logo.png',
      caption: 'تسالي فاهم',
      sub: 'فاهم... يفهمك'
    },
    {
      headline: 'أبوابنا مفتوحة لكم دايماً، وحيّاكم في تسالي فاهم.',
      copy: 'سواءً جاي بعد الفجر للباخمري والشاي العدني، أو في سهرة آخر الليل للمطبّق والبطاط — المحل محلك.',
      img: './assets/item-12-tea.webp',
      caption: 'شاي عدني وشاي أحمر',
      sub: 'نستقبلكم يومياً من ٤ص حتى ١ص'
    }
  ];

  const toAr = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

  /* ---------------- Theme Switcher ---------------- */
  const themeBtns = document.querySelectorAll('[data-set-theme]');
  const themeMeta = document.getElementById('theme-color-meta');

  function setTheme(theme, persist) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    if (themeMeta) themeMeta.setAttribute('content', mode === 'dark' ? '#110905' : '#F9F4EC');
    themeBtns.forEach((btn) => {
      const active = btn.dataset.setTheme === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (persist) {
      try { localStorage.setItem('tisali_fahem_theme', mode); } catch (e) {}
    }
  }

  setTheme(document.documentElement.getAttribute('data-theme') || 'light', false);
  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(btn.dataset.setTheme, true);
      showToast(btn.dataset.setTheme === 'dark' ? 'الوضع الليلي' : 'الوضع العادي');
    });
  });

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function showToast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------------- Live Saudi Open Status ---------------- */
  function syncRiyadhStatus() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Riyadh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const h = parseInt(parts.find((p) => p.type === 'hour').value, 10) % 24;
    const isOpen = h >= 4 || h < 1;

    const timeStr = new Intl.DateTimeFormat('ar-SA', {
      timeZone: 'Asia/Riyadh',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(now);

    const dot = document.getElementById('hero-status-dot');
    if (dot) dot.classList.toggle('closed', !isOpen);

    document.getElementById('hero-status-text').textContent = isOpen
      ? 'مفتوح الآن • يومياً من ٤ فجراً إلى ١ ليلاً'
      : 'مغلق حالياً • نفتح ٤:٠٠ فجراً';

    document.getElementById('visit-status-line').textContent = isOpen
      ? `مفتوح الآن (السعودية ${timeStr}) — نستقبلكم حتى ١:٠٠ بعد منتصف الليل.`
      : `مغلق حالياً (السعودية ${timeStr}) — نفتح يومياً الساعة ٤:٠٠ فجراً.`;
  }

  syncRiyadhStatus();
  setInterval(syncRiyadhStatus, 30000);

  /* ---------------- Hero Dish Showcase ---------------- */
  let heroActiveId = HERO_IDS[0];
  const heroImg = document.getElementById('hero-dish-img');
  const heroName = document.getElementById('hero-dish-name');
  const heroSub = document.getElementById('hero-dish-sub');
  const heroSwitcher = document.getElementById('hero-switcher');

  function setHeroDish(id, animate) {
    const dish = MENU.find((m) => m.id === id);
    if (!dish) return;
    heroActiveId = id;
    const apply = () => {
      heroImg.src = dish.img;
      heroImg.alt = dish.name;
      heroName.textContent = dish.name;
      heroSub.textContent = dish.meta;
    };
    if (animate) {
      heroImg.classList.add('switching');
      setTimeout(() => { apply(); heroImg.classList.remove('switching'); }, 170);
    } else {
      apply();
    }
    heroSwitcher.querySelectorAll('.hero-switch-btn').forEach((b) => {
      const active = b.dataset.hid === id;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
  }

  heroSwitcher.innerHTML = HERO_IDS.map((id) => {
    const d = MENU.find((m) => m.id === id);
    const label = d.name.replace('صحن ', '').replace(' فاهم', '').replace('شاي أحمر و', '');
    return `<button type="button" class="hero-switch-btn" data-hid="${id}" role="tab">${label}</button>`;
  }).join('');

  heroSwitcher.querySelectorAll('.hero-switch-btn').forEach((b) => {
    b.addEventListener('click', () => setHeroDish(b.dataset.hid, true));
  });

  document.getElementById('hero-plate-stage').addEventListener('click', () => openModal(heroActiveId));
  setHeroDish(heroActiveId, false);

  /* ---------------- Menu Grid & Filter ---------------- */
  let currentCat = 'all';
  const menuGrid = document.getElementById('menu-grid');

  function renderMenu() {
    menuGrid.innerHTML = MENU.map((item) => {
      const hidden = currentCat !== 'all' && item.cat !== currentCat;
      return `
        <article class="dish-card ${hidden ? 'hidden' : ''}" data-open="${item.id}">
          <div class="dish-visual">
            <img src="${item.img}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="dish-info">
            <div class="dish-text">
              <h3 class="dish-name">${item.name}</h3>
              <p class="dish-meta">${item.meta}</p>
            </div>
            <button type="button" class="dish-plus-btn" data-quick="${item.id}" aria-label="إضافة ${item.name}">+</button>
          </div>
        </article>
      `;
    }).join('');

    menuGrid.querySelectorAll('[data-open]').forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.open));
    });

    menuGrid.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const dish = MENU.find((m) => m.id === btn.dataset.quick);
        if (dish && dish.options.length) {
          openModal(dish.id);
        } else if (dish) {
          addToTray(dish.id, '', 1);
        }
      });
    });
  }

  document.getElementById('menu-tabs').querySelectorAll('.menu-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentCat = tab.dataset.filter;
      renderMenu();
    });
  });

  renderMenu();

  /* ---------------- Interactive Story ---------------- */
  let storyIdx = 0;

  function setStory(idx, animate) {
    storyIdx = (idx + STORY.length) % STORY.length;
    const ch = STORY[storyIdx];
    const bodyEl = document.getElementById('story-body');
    const imgEl = document.getElementById('story-img');

    const apply = () => {
      document.getElementById('story-headline').textContent = ch.headline;
      document.getElementById('story-copy').textContent = ch.copy;
      imgEl.src = ch.img;
      imgEl.alt = ch.caption;
      document.getElementById('story-caption').textContent = ch.caption;
      document.getElementById('story-sub').textContent = ch.sub;
    };

    document.querySelectorAll('[data-story]').forEach((t) => {
      const active = Number(t.dataset.story) === storyIdx;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (animate) {
      bodyEl.classList.add('switching');
      imgEl.classList.add('switching');
      setTimeout(() => {
        apply();
        bodyEl.classList.remove('switching');
        imgEl.classList.remove('switching');
      }, 170);
    } else {
      apply();
    }
  }

  document.querySelectorAll('[data-story]').forEach((t) => {
    t.addEventListener('click', () => setStory(Number(t.dataset.story), true));
  });
  document.getElementById('story-prev').addEventListener('click', () => setStory(storyIdx - 1, true));
  document.getElementById('story-next').addEventListener('click', () => setStory(storyIdx + 1, true));
  setStory(0, false);

  /* ---------------- Modal ---------------- */
  const modal = document.getElementById('dish-modal');
  let modalDish = null;
  let modalOpt = '';
  let modalQty = 1;

  function openModal(id) {
    modalDish = MENU.find((m) => m.id === id);
    if (!modalDish) return;
    modalQty = 1;
    modalOpt = modalDish.options.length ? modalDish.options[0] : '';

    document.getElementById('modal-img').src = modalDish.img;
    document.getElementById('modal-img').alt = modalDish.name;
    document.getElementById('modal-title').textContent = modalDish.name;
    document.getElementById('modal-desc').textContent = modalDish.desc;
    document.getElementById('modal-qty').textContent = toAr(modalQty);

    const optWrap = document.getElementById('modal-opt-wrap');
    const optRow = document.getElementById('modal-opt-row');
    if (modalDish.options.length) {
      optWrap.style.display = 'block';
      document.getElementById('modal-opt-label').textContent = modalDish.optLabel || 'اختر النوع:';
      optRow.innerHTML = modalDish.options.map((o) => `
        <button type="button" class="opt-pill ${o === modalOpt ? 'active' : ''}" data-mopt="${o}">${o}</button>
      `).join('');
      optRow.querySelectorAll('[data-mopt]').forEach((b) => {
        b.addEventListener('click', () => {
          modalOpt = b.dataset.mopt;
          optRow.querySelectorAll('[data-mopt]').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        });
      });
    } else {
      optWrap.style.display = 'none';
    }

    modal.classList.add('open');
  }

  function closeModal() {
    modal.classList.remove('open');
  }

  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.getElementById('modal-minus').addEventListener('click', () => {
    if (modalQty > 1) { modalQty--; document.getElementById('modal-qty').textContent = toAr(modalQty); }
  });
  document.getElementById('modal-plus').addEventListener('click', () => {
    modalQty++; document.getElementById('modal-qty').textContent = toAr(modalQty);
  });
  document.getElementById('modal-add').addEventListener('click', () => {
    if (!modalDish) return;
    addToTray(modalDish.id, modalOpt, modalQty);
    closeModal();
  });

  /* ---------------- Order Tray Drawer ---------------- */
  let tray = [];
  const drawer = document.getElementById('tray-drawer');

  function addToTray(id, opt, qty) {
    const item = MENU.find((m) => m.id === id);
    if (!item) return;
    const chosen = opt || (item.options.length ? item.options[0] : '');
    const key = `${id}__${chosen}`;
    const existing = tray.find((t) => t.key === key);
    if (existing) existing.qty += qty;
    else tray.push({ key, id, name: item.name, img: item.img, opt: chosen, qty });
    renderTray();
    showToast(`أُضيف «${item.name}${chosen ? ' - ' + chosen : ''}»`);
  }

  function renderTray() {
    const total = tray.reduce((s, t) => s + t.qty, 0);
    const badge = document.getElementById('tray-count');
    badge.textContent = toAr(total);
    badge.classList.toggle('empty', total === 0);

    const list = document.getElementById('tray-items');
    if (!tray.length) {
      list.innerHTML = `
        <div class="drawer-empty">
          <strong>قائمة طلبك فاضية</strong>
          <span>اختر أي صنف من المنيو لتجهيز طلبك قبل توصل المحل.</span>
        </div>
      `;
      return;
    }

    list.innerHTML = tray.map((t) => `
      <div class="tray-row">
        <img src="${t.img}" alt="${t.name}" />
        <div class="tray-row-info">
          <strong>${t.name}</strong>
          ${t.opt ? `<span>${t.opt}</span>` : ''}
        </div>
        <div class="tray-row-qty">
          <button type="button" data-tm="${t.key}" aria-label="إنقاص">−</button>
          <span>${toAr(t.qty)}</span>
          <button type="button" data-tp="${t.key}" aria-label="زيادة">+</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-tm]').forEach((b) => {
      b.addEventListener('click', () => {
        const entry = tray.find((x) => x.key === b.dataset.tm);
        if (entry) {
          entry.qty--;
          if (entry.qty <= 0) tray = tray.filter((x) => x.key !== b.dataset.tm);
          renderTray();
        }
      });
    });

    list.querySelectorAll('[data-tp]').forEach((b) => {
      b.addEventListener('click', () => {
        const entry = tray.find((x) => x.key === b.dataset.tp);
        if (entry) { entry.qty++; renderTray(); }
      });
    });
  }

  renderTray();

  document.getElementById('open-tray-btn').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('tray-close').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
  document.getElementById('tray-clear').addEventListener('click', () => { tray = []; renderTray(); showToast('تم مسح القائمة'); });

  function copySafe(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(okMsg); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.getElementById('tray-copy').addEventListener('click', () => {
    if (!tray.length) return showToast('أضف أصناف أولاً');
    const lines = ['طلبي من تسالي فاهم:'];
    tray.forEach((t) => lines.push(`• ${t.name}${t.opt ? ` (${t.opt})` : ''} × ${toAr(t.qty)}`));
    const note = document.getElementById('tray-note').value.trim();
    if (note) lines.push(`ملاحظة: ${note}`);
    copySafe(lines.join('\n'), 'تم نسخ قائمة الطلب');
  });

  document.getElementById('copy-map-btn').addEventListener('click', () => {
    copySafe('https://maps.app.goo.gl/LyjX2GS75ZqVzBYx5?g_st=ic', 'تم نسخ رابط الموقع');
  });

  /* ---------------- Reveal on Scroll & Mobile Nav ---------------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  const mobileNav = document.getElementById('mobile-nav');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  mobileBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      drawer.classList.remove('open');
    }
  });
})();
