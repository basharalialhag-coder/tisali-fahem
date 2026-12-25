(function () {
  'use strict';

  const MENU_ITEMS = [
    {
      id: 'batat-plate',
      name: 'صحن بطاط فاهم',
      category: 'batat',
      img: './assets/item-01-batat-plate.webp',
      badge: 'الأشهر',
      desc: 'مكعبات بطاط يمني دافئة ومتبّلة على أصولها — الطبق اللي سمّينا المحل عشانه.',
      optionLabel: 'اختر الحجم:',
      options: ['صغير', 'وسط', 'كبير']
    },
    {
      id: 'chips',
      name: 'شبس فاهم',
      category: 'batat',
      img: './assets/item-02-chips.webp',
      badge: '',
      desc: 'بطاطس مقرمشة ذهبية ساخنة وتذوب في الفم، مثالية كسناك سريع.',
      options: []
    },
    {
      id: 'boiled-egg',
      name: 'بيض مسلوق فاهم',
      category: 'batat',
      img: './assets/item-03-boiled-egg.webp',
      badge: '',
      desc: 'بيض مسلوق طازج يكمّل صحن البطاط أو وجبة الفجر الخفيفة.',
      options: []
    },
    {
      id: 'batat-egg-sandwich',
      name: 'ساندويتش بطاط وبيض',
      category: 'batat',
      img: './assets/item-04-batat-egg-sandwich.webp',
      badge: 'الأكثر طلباً',
      desc: 'مزيج البطاط الطري مع البيض الطازج في روتي ساخن أو خبز على اختيارك.',
      optionLabel: 'اختر نوع الخبز:',
      options: ['روتي', 'خبز']
    },
    {
      id: 'batat-sandwich',
      name: 'ساندويتش بطاط',
      category: 'batat',
      img: './assets/item-05-batat-sandwich.webp',
      badge: '',
      desc: 'ساندويتش بطاط فاهم السريع، مشبع وخفيف وينفع لأي وقت.',
      options: []
    },
    {
      id: 'egg-sandwich',
      name: 'ساندويتش بيض',
      category: 'batat',
      img: './assets/item-06-egg-sandwich.webp',
      badge: '',
      desc: 'ساندويتش بيض طازج ومحضّر بحب لبداية يوم مليان نشاط.',
      options: []
    },
    {
      id: 'tawah',
      name: 'خبز طاوة',
      category: 'pastries',
      img: './assets/item-07-tawah.webp',
      badge: 'حار من الصاج',
      desc: 'خبز طاوة يمني مقمّر ومورّق يطلع لك حار من الصاج مباشرة.',
      optionLabel: 'اختر الحشوة:',
      options: ['عادي', 'جبن', 'بيض']
    },
    {
      id: 'mutabbaq',
      name: 'مطبّق',
      category: 'pastries',
      img: './assets/item-08-mutabbaq.webp',
      badge: 'خيار السهرة',
      desc: 'مطبّق مقرمش من برا ومحشي بغنى من جوا — خضار أو جبن.',
      optionLabel: 'اختر النوع:',
      options: ['خضار', 'جبن']
    },
    {
      id: 'bakhmari',
      name: 'باخمري',
      category: 'pastries',
      img: './assets/item-09-bakhmari.webp',
      badge: 'نجم الفطور',
      desc: 'باخمري يمني هش وذهبي بنكهة الهيل، رفيق الشاي العدني الأول.',
      options: []
    },
    {
      id: 'areekah',
      name: 'عريكة فاهم',
      category: 'sweets-tea',
      img: './assets/item-10-areekah.webp',
      badge: 'على الأصول',
      desc: 'عريكة دافئة وغنية بالتمر والزبدة والعسل، تعطيك طاقة ومزاج عالي.',
      options: []
    },
    {
      id: 'masoub',
      name: 'معصوب فاهم',
      category: 'sweets-tea',
      img: './assets/item-11-masoub.webp',
      badge: 'الأكثر طلباً',
      desc: 'معصوب بالموز الطازج والعسل، طعم كريمي دافئ يرضي خاطرك.',
      options: []
    },
    {
      id: 'tea',
      name: 'شاي أحمر وشاي عدني',
      category: 'sweets-tea',
      img: './assets/item-12-tea.webp',
      badge: 'يضبط الراس',
      desc: 'شاي عدني مبهر ومخدّر على الأصول، أو شاي أحمر ثقيل يروّق مزاجك.',
      optionLabel: 'اختر الشاي:',
      options: ['شاي عدني', 'شاي أحمر']
    }
  ];

  const HERO_SPOTLIGHT = ['batat-plate', 'bakhmari', 'areekah', 'tea'];

  const MOODS = [
    {
      id: 'morning',
      time: '٤:٠٠ ص — ١١:٠٠ ص',
      name: 'فطور الفجر والصباح',
      hint: 'بداية يوم دافئة ومضبوطة',
      title: 'تشكيلة الصباح العدنية من فاهم',
      copy: 'باخمري ساخن مع ساندويتش بطاط وبيض وكوب شاي عدني يصحصحك من أول رشفة.',
      items: [
        { id: 'bakhmari', option: '' },
        { id: 'batat-egg-sandwich', option: 'روتي' },
        { id: 'tea', option: 'شاي عدني' }
      ]
    },
    {
      id: 'midday',
      time: '١١:٠٠ ص — ٥:٠٠ م',
      name: 'جوع الظهر السريع',
      hint: 'مشبع وخفيف بنفس الوقت',
      title: 'تشكيلة الجوع السريع',
      copy: 'صحن بطاط فاهم وسط مع شبس مقرمش وخبز طاوة بالجبن يطلع حار من الصاج.',
      items: [
        { id: 'batat-plate', option: 'وسط' },
        { id: 'chips', option: '' },
        { id: 'tawah', option: 'جبن' }
      ]
    },
    {
      id: 'evening',
      time: '٥:٠٠ م — ١٠:٠٠ م',
      name: 'تحلية ومزاج العصر',
      hint: 'حلا دافئ وشاي يروّقك',
      title: 'تشكيلة المزاج والتحلية',
      copy: 'عريكة فاهم ومعصوب فاهم بالعسل مع كوب شاي أحمر مضبوط.',
      items: [
        { id: 'areekah', option: '' },
        { id: 'masoub', option: '' },
        { id: 'tea', option: 'شاي أحمر' }
      ]
    },
    {
      id: 'latenight',
      time: '١٠:٠٠ م — ١:٠٠ ص',
      name: 'سهرة آخر الليل',
      hint: 'مطبّق وبطاط لين ١ بالليل',
      title: 'تشكيلة السهرة الليلية',
      copy: 'مطبّق خضار ساخن وساندويتش بطاط مع شاي عدني يكمّل السهرة.',
      items: [
        { id: 'mutabbaq', option: 'خضار' },
        { id: 'batat-sandwich', option: '' },
        { id: 'tea', option: 'شاي عدني' }
      ]
    }
  ];

  const STEP_CHOICES = {
    step1: ['batat-plate', 'batat-egg-sandwich', 'chips'],
    step2: ['bakhmari', 'tawah', 'mutabbaq'],
    step3: ['tea', 'areekah', 'masoub']
  };

  const STORY_CHAPTERS = [
    {
      quote: 'تسالي محل أكل يمني، لأن الجوع ما له وقت.',
      detail: 'بدأنا بفكرة بسيطة وقريبة من الناس: أكل يمني أصيل وسريع يلقاك جاهز من ٤ الفجر لين ١ بعد منتصف الليل.',
      img: './assets/item-01-batat-plate.webp',
      title: 'صحن بطاط فاهم',
      sub: 'بداية الحكاية — طعم يمني أصيل'
    },
    {
      quote: 'سمّيناه «فاهم» لأننا نبيه يفهمك: أكل سريع وطعمه يوصل من أول لقمة.',
      detail: 'كل صنف في المنيو مختار بعناية — ١٢ صنف مضبوطة بدون تعقيد، عشان تطلب وأنت واثق إن الطعم على مزاجك.',
      img: './assets/logo.png',
      title: 'تسالي فاهم',
      sub: 'فاهم... يفهمك'
    },
    {
      quote: 'فتحنا أبوابنا، وحيّاكم في تسالي فاهم.',
      detail: 'سواءً جاي بعد الفجر للباخمري والشاي العدني، أو في سهرة آخر الليل للمطبّق والبطاط — المحل محلك.',
      img: './assets/item-12-tea.webp',
      title: 'شاي عدني وشاي أحمر',
      sub: 'حيّاكم الله يومياً ٤ص — ١ص'
    }
  ];

  const toArabicDigits = (num) => String(num).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

  /* ---------------- Dual Theme Engine ---------------- */
  const themeButtons = document.querySelectorAll('[data-set-theme]');
  const themeMeta = document.getElementById('theme-color-meta');

  function applyTheme(theme, persist) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    if (themeMeta) {
      themeMeta.setAttribute('content', mode === 'dark' ? '#130904' : '#FAF4EA');
    }
    themeButtons.forEach((btn) => {
      const active = btn.dataset.setTheme === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (persist) {
      try {
        localStorage.setItem('tisali_fahem_theme', mode);
      } catch (e) {}
    }
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme, false);

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.setTheme;
      applyTheme(target, true);
      showToast(target === 'dark' ? 'تم تفعيل الوضع الليلي «سهرة تسالي»' : 'تم تفعيل الوضع العادي «الأصالة الدافئة»');
    });
  });

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  /* ---------------- Live Saudi Time, Countdown & Timeline Marker ---------------- */
  function updateRiyadhStatus() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Riyadh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const hour = parseInt(parts.find((p) => p.type === 'hour').value, 10) % 24;
    const minute = parseInt(parts.find((p) => p.type === 'minute').value, 10);
    const totalMin = hour * 60 + minute;

    // Open 04:00 -> 01:00 next day (21 hours = 1260 mins)
    const isOpen = hour >= 4 || hour < 1;

    const formattedTime = new Intl.DateTimeFormat('ar-SA', {
      timeZone: 'Asia/Riyadh',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(now);

    const statusLabel = isOpen ? 'مفتوح الآن' : 'مغلق حالياً';
    const statusSub = isOpen ? 'يغلق ١:٠٠ بعد منتصف الليل' : 'يفتح ٤:٠٠ فجراً';

    ['header-status-chip', 'card-status-chip'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle('open', isOpen);
      el.classList.toggle('closed', !isOpen);
    });

    const liveDot = document.getElementById('live-dot');
    if (liveDot) liveDot.classList.toggle('closed', !isOpen);

    document.getElementById('header-status-text').textContent = statusLabel;
    document.getElementById('card-status-text').textContent = `${statusLabel} • ${statusSub}`;
    document.getElementById('hero-status-short').innerHTML = isOpen
      ? 'مفتوح <span>الآن</span>'
      : 'يفتح <span>٤ فجراً</span>';
    document.getElementById('hero-clock-sub').textContent = `السعودية الآن ${formattedTime}`;
    document.getElementById('riyadh-clock-text').textContent = `الوقت الآن في السعودية: ${formattedTime}`;
    document.getElementById('live-clock').textContent = `السعودية الآن ${formattedTime} • يومياً ٤ص — ١ص`;

    // Position the live marker along the 24-hour cycle starting at 4:00 AM (RTL right -> left)
    const marker = document.getElementById('timeline-now-marker');
    if (marker) {
      const minsSince4AM = (totalMin - 240 + 1440) % 1440;
      const pct = Math.min(98, Math.max(2, (minsSince4AM / 1440) * 100));
      marker.style.right = `${pct}%`;
    }

    if (isOpen) {
      const minsLeft = hour < 1 ? (60 - totalMin) : ((25 * 60) - totalMin);
      const hrs = Math.floor(minsLeft / 60);
      const rem = minsLeft % 60;
      document.getElementById('live-title').textContent = 'مفتوح الآن — حيّاكم في تسالي فاهم';
      document.getElementById('live-countdown').textContent = `باقي ${toArabicDigits(hrs)} س و ${toArabicDigits(rem)} د للإغلاق`;
    } else {
      const minsLeft = (4 * 60) - totalMin;
      const hrs = Math.floor(minsLeft / 60);
      const rem = minsLeft % 60;
      document.getElementById('live-title').textContent = 'مغلق حالياً — نفتح ٤:٠٠ فجراً';
      document.getElementById('live-countdown').textContent = `نفتح خلال ${toArabicDigits(hrs)} س و ${toArabicDigits(rem)} د`;
    }

    return hour;
  }

  const currentRiyadhHour = updateRiyadhStatus();
  setInterval(updateRiyadhStatus, 30000);

  /* ---------------- Favorites State (localStorage) ---------------- */
  let favorites = [];
  try {
    const rawFavs = JSON.parse(localStorage.getItem('tisali_fahem_favs') || '[]');
    if (Array.isArray(rawFavs)) favorites = rawFavs;
  } catch (e) {}

  function saveFavorites() {
    try {
      localStorage.setItem('tisali_fahem_favs', JSON.stringify(favorites));
    } catch (e) {}
  }

  function updateFavFilterLabel() {
    const btn = document.getElementById('favorites-filter-btn');
    if (btn) btn.textContent = `المفضلة (${toArabicDigits(favorites.length)})`;
  }

  function toggleFavorite(id) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    if (favorites.includes(id)) {
      favorites = favorites.filter((f) => f !== id);
      showToast(`تمت إزالة «${item.name}» من المفضلة`);
    } else {
      favorites.push(id);
      showToast(`تم حفظ «${item.name}» في المفضلة`);
    }
    saveFavorites();
    updateFavFilterLabel();
    renderMenu();
  }

  updateFavFilterLabel();

  /* ---------------- Order Tray State ---------------- */
  let tray = [];

  function pulseTrayButton() {
    const btn = document.getElementById('open-tray-btn');
    if (!btn) return;
    btn.classList.remove('pop');
    void btn.offsetWidth;
    btn.classList.add('pop');
  }

  function addToTray(itemId, option = '', qty = 1, silent = false) {
    const item = MENU_ITEMS.find((m) => m.id === itemId);
    if (!item) return;
    const chosenOption = option || (item.options.length ? item.options[0] : '');
    const key = `${item.id}__${chosenOption}`;
    const existing = tray.find((t) => t.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      tray.push({
        key,
        id: item.id,
        name: item.name,
        img: item.img,
        option: chosenOption,
        qty
      });
    }
    renderTray();
    pulseTrayButton();
    if (!silent) {
      const label = chosenOption ? `${item.name} (${chosenOption})` : item.name;
      showToast(`تمت إضافة «${label}» لقائمة طلبك`);
    }
  }

  function updateTrayQty(key, delta) {
    const entry = tray.find((t) => t.key === key);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      tray = tray.filter((t) => t.key !== key);
    }
    renderTray();
  }

  function renderTray() {
    const totalItems = tray.reduce((sum, t) => sum + t.qty, 0);
    document.getElementById('tray-count').textContent = toArabicDigits(totalItems);

    // Sync floating bottom quick-order dock
    const dock = document.getElementById('floating-tray-bar');
    if (dock) {
      dock.classList.toggle('visible', totalItems > 0);
      document.getElementById('floating-tray-count').textContent = toArabicDigits(totalItems);
      const previewNames = tray.slice(0, 2).map((t) => t.name).join('، ') + (tray.length > 2 ? '...' : '');
      document.getElementById('floating-tray-preview').textContent = previewNames || 'اضغط لمراجعة الطلب ونسخه';
    }

    const body = document.getElementById('tray-body');
    if (!tray.length) {
      body.innerHTML = `
        <div class="tray-empty">
          <strong>قائمة طلبك فاضية حالياً</strong>
          <span>اختر أي صنف من المنيو أو من ترشيحات فاهم عشان تجهّز طلبك بسهولة.</span>
        </div>
      `;
      return;
    }

    body.innerHTML = tray.map((t) => `
      <div class="tray-item">
        <img src="${t.img}" alt="${t.name}" />
        <div class="tray-item-info">
          <strong>${t.name}</strong>
          ${t.option ? `<span>${t.option}</span>` : ''}
        </div>
        <div class="tray-qty">
          <button type="button" data-tray-minus="${t.key}" aria-label="إنقاص">−</button>
          <span>${toArabicDigits(t.qty)}</span>
          <button type="button" data-tray-plus="${t.key}" aria-label="زيادة">+</button>
        </div>
      </div>
    `).join('');

    body.querySelectorAll('[data-tray-minus]').forEach((btn) => {
      btn.addEventListener('click', () => updateTrayQty(btn.dataset.trayMinus, -1));
    });
    body.querySelectorAll('[data-tray-plus]').forEach((btn) => {
      btn.addEventListener('click', () => updateTrayQty(btn.dataset.trayPlus, 1));
    });
  }

  /* ---------------- Hero Interactive Stage ---------------- */
  let activeHeroId = HERO_SPOTLIGHT[0];
  const stageThumbsEl = document.getElementById('stage-thumbs');
  const stageImgEl = document.getElementById('stage-main-img');
  const stageTitleEl = document.getElementById('stage-main-title');
  const stageDescEl = document.getElementById('stage-main-desc');

  function setHeroDish(id, animate = true) {
    const dish = MENU_ITEMS.find((m) => m.id === id);
    if (!dish) return;
    activeHeroId = id;

    const apply = () => {
      stageImgEl.src = dish.img;
      stageImgEl.alt = dish.name;
      stageTitleEl.textContent = dish.name;
      stageDescEl.textContent = dish.desc;
    };

    if (animate) {
      stageImgEl.classList.add('switching');
      setTimeout(() => {
        apply();
        stageImgEl.classList.remove('switching');
      }, 160);
    } else {
      apply();
    }

    stageThumbsEl.querySelectorAll('.stage-thumb').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.heroId === id);
    });
  }

  stageThumbsEl.innerHTML = HERO_SPOTLIGHT.map((id) => {
    const dish = MENU_ITEMS.find((m) => m.id === id);
    const shortName = dish.name.replace('صحن ', '').replace(' فاهم', '').replace('شاي أحمر و', '');
    return `
      <button type="button" class="stage-thumb ${id === activeHeroId ? 'active' : ''}" data-hero-id="${id}">
        <img src="${dish.img}" alt="${dish.name}" />
        <span>${shortName}</span>
      </button>
    `;
  }).join('');

  stageThumbsEl.querySelectorAll('.stage-thumb').forEach((btn) => {
    btn.addEventListener('click', () => setHeroDish(btn.dataset.heroId, true));
  });

  document.getElementById('stage-add-btn').addEventListener('click', () => {
    const dish = MENU_ITEMS.find((m) => m.id === activeHeroId);
    if (dish && dish.options.length) {
      openDishModal(dish.id);
    } else {
      addToTray(activeHeroId);
    }
  });

  setHeroDish(activeHeroId, false);

  /* ---------------- Studio Mode Switcher (Mood / Builder / Roulette) ---------------- */
  document.querySelectorAll('[data-studio-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.studioTab;
      document.querySelectorAll('[data-studio-tab]').forEach((b) => {
        const active = b.dataset.studioTab === target;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      ['mood', 'builder', 'roulette'].forEach((pane) => {
        const el = document.getElementById(`pane-${pane}`);
        if (el) el.classList.toggle('active', pane === target);
      });
    });
  });

  /* ---------------- Pane 1: Mood Recommender ---------------- */
  function getDefaultMoodId(hour) {
    if (hour >= 4 && hour < 11) return 'morning';
    if (hour >= 11 && hour < 17) return 'midday';
    if (hour >= 17 && hour < 22) return 'evening';
    return 'latenight';
  }

  let activeMoodId = getDefaultMoodId(currentRiyadhHour);
  const moodTabsEl = document.getElementById('mood-tabs');

  function renderMood() {
    const mood = MOODS.find((m) => m.id === activeMoodId) || MOODS[0];
    moodTabsEl.innerHTML = MOODS.map((m) => `
      <button type="button" class="mood-tab ${m.id === mood.id ? 'active' : ''}" data-mood="${m.id}" role="tab" aria-selected="${m.id === mood.id}">
        <span class="mood-time">${m.time}</span>
        <span class="mood-name">${m.name}</span>
        <span class="mood-hint">${m.hint}</span>
      </button>
    `).join('');

    moodTabsEl.querySelectorAll('.mood-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMoodId = btn.dataset.mood;
        renderMood();
      });
    });

    document.getElementById('mood-result-title').textContent = mood.title;
    document.getElementById('mood-result-copy').textContent = mood.copy;

    const grid = document.getElementById('mood-dishes-grid');
    grid.innerHTML = mood.items.map((entry) => {
      const dish = MENU_ITEMS.find((d) => d.id === entry.id);
      return `
        <div class="mood-dish-card">
          <div class="mood-dish-img">
            <img src="${dish.img}" alt="${dish.name}" loading="lazy" />
          </div>
          <div class="mood-dish-meta">
            <h4>${dish.name}</h4>
            <p>${entry.option ? `الخيار المقترح: ${entry.option}` : dish.desc.slice(0, 48) + '...'}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('add-combo-btn').addEventListener('click', () => {
    const mood = MOODS.find((m) => m.id === activeMoodId);
    if (!mood) return;
    mood.items.forEach((entry) => addToTray(entry.id, entry.option, 1, true));
    showToast(`تمت إضافة «${mood.title}» لقائمة طلبك!`);
  });

  renderMood();

  /* ---------------- Pane 2: 3-Step Meal Builder ---------------- */
  const builderState = {
    step1: 'batat-plate',
    step2: 'bakhmari',
    step3: 'tea'
  };

  function renderBuilder() {
    ['step1', 'step2', 'step3'].forEach((stepKey, idx) => {
      const container = document.getElementById(`step-${idx + 1}-grid`);
      container.innerHTML = STEP_CHOICES[stepKey].map((id) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        const sel = builderState[stepKey] === id;
        return `
          <button type="button" class="choice-card ${sel ? 'selected' : ''}" data-step="${stepKey}" data-id="${id}">
            <img src="${item.img}" alt="${item.name}" loading="lazy" />
            <strong>${item.name}</strong>
          </button>
        `;
      }).join('');
      container.querySelectorAll('.choice-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          builderState[btn.dataset.step] = btn.dataset.id;
          renderBuilder();
        });
      });
    });

    const summary = document.getElementById('builder-summary-list');
    const labels = ['الأساسي', 'المعجنات والخبز', 'الشاي والحلا'];
    summary.innerHTML = ['step1', 'step2', 'step3'].map((k, i) => {
      const item = MENU_ITEMS.find((m) => m.id === builderState[k]);
      return `
        <div class="summary-row">
          <img src="${item.img}" alt="${item.name}" />
          <div>
            <span>${labels[i]}</span>
            <strong>${item.name}</strong>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('add-built-meal-btn').addEventListener('click', () => {
    ['step1', 'step2', 'step3'].forEach((k) => {
      const item = MENU_ITEMS.find((m) => m.id === builderState[k]);
      addToTray(item.id, item.options[0] || '', 1, true);
    });
    showToast('تمت إضافة وجبتك الكاملة لقائمة طلبك!');
  });

  renderBuilder();

  /* ---------------- Pane 3: Interactive Surprise Roulette ---------------- */
  const roulettePools = [
    MENU_ITEMS.filter((i) => i.category === 'batat'),
    MENU_ITEMS.filter((i) => i.category === 'pastries'),
    MENU_ITEMS.filter((i) => i.category === 'sweets-tea')
  ];
  const rouletteSlotLabels = ['الطبق الأساسي', 'المعجنات والخبز', 'الشاي أو الحلا'];

  function pickRandomEntry(pool) {
    const item = pool[Math.floor(Math.random() * pool.length)];
    const opt = item.options.length ? item.options[Math.floor(Math.random() * item.options.length)] : '';
    return { item, opt };
  }

  let rouletteSelection = roulettePools.map(pickRandomEntry);

  function renderRoulette() {
    const container = document.getElementById('roulette-slots');
    if (!container) return;
    container.innerHTML = rouletteSelection.map((entry, idx) => `
      <div class="roulette-slot">
        <span class="roulette-slot-label">${rouletteSlotLabels[idx]}</span>
        <img src="${entry.item.img}" alt="${entry.item.name}" />
        <strong>${entry.item.name}</strong>
        <span class="slot-opt">${entry.opt ? `اختيار فاهم: ${entry.opt}` : 'جاهز على الأصول'}</span>
      </div>
    `).join('');
  }

  renderRoulette();

  const spinBtn = document.getElementById('spin-roulette-btn');
  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      const slotsEl = document.getElementById('roulette-slots');
      slotsEl.classList.add('spinning');
      let ticks = 0;
      const interval = setInterval(() => {
        rouletteSelection = roulettePools.map(pickRandomEntry);
        renderRoulette();
        ticks++;
        if (ticks >= 7) {
          clearInterval(interval);
          slotsEl.classList.remove('spinning');
          showToast('فاهم اختار لك هذه التشكيلة!');
        }
      }, 75);
    });
  }

  const addRouletteBtn = document.getElementById('add-roulette-btn');
  if (addRouletteBtn) {
    addRouletteBtn.addEventListener('click', () => {
      rouletteSelection.forEach((entry) => addToTray(entry.item.id, entry.opt, 1, true));
      showToast('تمت إضافة تشكيلة المفاجأة لقائمة طلبك!');
    });
  }

  /* ---------------- Interactive Story Chapters ---------------- */
  let currentStoryIdx = 0;

  function setStoryChapter(idx, animate = true) {
    currentStoryIdx = (idx + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;
    const ch = STORY_CHAPTERS[currentStoryIdx];

    const card = document.getElementById('story-chapter-card');
    const img = document.getElementById('story-visual-img');

    const apply = () => {
      document.getElementById('story-quote').textContent = ch.quote;
      document.getElementById('story-detail').textContent = ch.detail;
      document.getElementById('story-step-indicator').textContent = `الفصل ${toArabicDigits(currentStoryIdx + 1)} من ${toArabicDigits(STORY_CHAPTERS.length)}`;
      img.src = ch.img;
      img.alt = ch.title;
      document.getElementById('story-visual-title').textContent = ch.title;
      document.getElementById('story-visual-sub').textContent = ch.sub;
    };

    document.querySelectorAll('[data-story-idx]').forEach((btn) => {
      const active = Number(btn.dataset.storyIdx) === currentStoryIdx;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (animate) {
      card.classList.add('switching');
      img.classList.add('switching');
      setTimeout(() => {
        apply();
        card.classList.remove('switching');
        img.classList.remove('switching');
      }, 170);
    } else {
      apply();
    }
  }

  document.querySelectorAll('[data-story-idx]').forEach((btn) => {
    btn.addEventListener('click', () => setStoryChapter(Number(btn.dataset.storyIdx), true));
  });
  document.getElementById('story-prev-btn').addEventListener('click', () => setStoryChapter(currentStoryIdx - 1, true));
  document.getElementById('story-next-btn').addEventListener('click', () => setStoryChapter(currentStoryIdx + 1, true));
  setStoryChapter(0, false);

  /* ---------------- Full Menu Grid + Inline Option Chips + Favorites + Search ---------------- */
  const selectedCardOpts = {};
  MENU_ITEMS.forEach((m) => {
    if (m.options.length) selectedCardOpts[m.id] = m.options[0];
  });

  let currentFilter = 'all';
  let currentQuery = '';
  const menuGridEl = document.getElementById('menu-grid');
  const emptyStateEl = document.getElementById('empty-menu-state');

  function renderMenu() {
    const q = currentQuery.trim();
    let visibleCount = 0;

    menuGridEl.innerHTML = MENU_ITEMS.map((item) => {
      const isFav = favorites.includes(item.id);
      const catMatch =
        currentFilter === 'all' ||
        (currentFilter === 'favorites' ? isFav : item.category === currentFilter);
      const searchMatch = !q || item.name.includes(q) || item.desc.includes(q) || item.options.some((o) => o.includes(q));
      const show = catMatch && searchMatch;
      if (show) visibleCount++;

      return `
        <article class="menu-card ${show ? '' : 'hidden'}">
          ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
          <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${item.id}" aria-label="${isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}" aria-pressed="${isFav}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
          <div class="card-stage" data-open-modal="${item.id}">
            <img src="${item.img}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="card-body">
            <h3 class="card-title" data-open-modal="${item.id}">${item.name}</h3>
            <p class="card-desc">${item.desc}</p>
            ${item.options.length ? `
              <div class="card-options-list">
                ${item.options.map((o) => `
                  <button type="button" class="option-chip ${selectedCardOpts[item.id] === o ? 'active' : ''}" data-card-opt="${item.id}" data-val="${o}">${o}</button>
                `).join('')}
              </div>
            ` : ''}
            <div class="card-footer">
              <button type="button" class="card-detail-btn" data-open-modal="${item.id}">التفاصيل</button>
              <button type="button" class="card-add-btn" data-quick-add="${item.id}">أضف لطلبي +</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    emptyStateEl.style.display = visibleCount === 0 ? 'block' : 'none';
    if (visibleCount === 0) {
      emptyStateEl.textContent = currentFilter === 'favorites'
        ? 'قائمة المفضلة فاضية حالياً — اضغط على القلب ♡ فوق أي صنف تحبه عشان تحفظه هنا.'
        : 'ما لقينا صنف بهذا الاسم — جرّب تكتب «بطاط» أو «شاي» أو «معصوب».';
    }

    menuGridEl.querySelectorAll('[data-fav-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId);
      });
    });

    menuGridEl.querySelectorAll('[data-card-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCardOpts[btn.dataset.cardOpt] = btn.dataset.val;
        renderMenu();
      });
    });

    menuGridEl.querySelectorAll('[data-open-modal]').forEach((el) => {
      el.addEventListener('click', () => openDishModal(el.dataset.openModal));
    });

    menuGridEl.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.quickAdd;
        addToTray(id, selectedCardOpts[id] || '');
      });
    });
  }

  document.getElementById('filter-pills').querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentFilter = btn.dataset.filter;
      renderMenu();
    });
  });

  document.getElementById('menu-search').addEventListener('input', (e) => {
    currentQuery = e.target.value;
    renderMenu();
  });

  renderMenu();
  renderTray();

  /* ---------------- Dish Quick-View Modal ---------------- */
  const modalBackdrop = document.getElementById('dish-modal');
  let modalDish = null;
  let modalSelectedOption = '';
  let modalQty = 1;

  function openDishModal(id) {
    modalDish = MENU_ITEMS.find((m) => m.id === id);
    if (!modalDish) return;
    modalQty = 1;
    modalSelectedOption = selectedCardOpts[modalDish.id] || (modalDish.options.length ? modalDish.options[0] : '');

    document.getElementById('modal-img').src = modalDish.img;
    document.getElementById('modal-img').alt = modalDish.name;
    document.getElementById('modal-title').textContent = modalDish.name;
    document.getElementById('modal-desc').textContent = modalDish.desc;
    document.getElementById('modal-qty-val').textContent = toArabicDigits(modalQty);

    const optWrap = document.getElementById('modal-options-wrap');
    const optContainer = document.getElementById('modal-options');
    if (modalDish.options.length) {
      optWrap.style.display = 'block';
      document.getElementById('modal-option-label').textContent = modalDish.optionLabel || 'اختر الإضافة:';
      optContainer.innerHTML = modalDish.options.map((opt) => `
        <button type="button" class="option-pill-btn ${opt === modalSelectedOption ? 'active' : ''}" data-opt="${opt}">${opt}</button>
      `).join('');
      optContainer.querySelectorAll('.option-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalSelectedOption = btn.dataset.opt;
          selectedCardOpts[modalDish.id] = modalSelectedOption;
          optContainer.querySelectorAll('.option-pill-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderMenu();
        });
      });
    } else {
      optWrap.style.display = 'none';
    }

    modalBackdrop.classList.add('open');
  }

  function closeDishModal() {
    modalBackdrop.classList.remove('open');
  }

  document.getElementById('modal-close-btn').addEventListener('click', closeDishModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeDishModal();
  });

  document.getElementById('modal-qty-minus').addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty--;
      document.getElementById('modal-qty-val').textContent = toArabicDigits(modalQty);
    }
  });

  document.getElementById('modal-qty-plus').addEventListener('click', () => {
    modalQty++;
    document.getElementById('modal-qty-val').textContent = toArabicDigits(modalQty);
  });

  document.getElementById('modal-add-btn').addEventListener('click', () => {
    if (!modalDish) return;
    addToTray(modalDish.id, modalSelectedOption, modalQty);
    closeDishModal();
  });

  /* ---------------- Order Tray Drawer ---------------- */
  const trayDrawer = document.getElementById('tray-drawer');
  const openDrawer = () => trayDrawer.classList.add('open');
  const closeDrawer = () => trayDrawer.classList.remove('open');

  document.getElementById('open-tray-btn').addEventListener('click', openDrawer);
  const floatOpen = document.getElementById('floating-tray-open');
  if (floatOpen) floatOpen.addEventListener('click', openDrawer);
  document.getElementById('close-tray-btn').addEventListener('click', closeDrawer);
  trayDrawer.addEventListener('click', (e) => {
    if (e.target === trayDrawer) closeDrawer();
  });

  document.getElementById('clear-tray-btn').addEventListener('click', () => {
    tray = [];
    renderTray();
    showToast('تم مسح قائمة الطلب');
  });

  function copyTextSafe(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast('تعذّر النسخ تلقائياً');
    }
    document.body.removeChild(ta);
  }

  document.getElementById('copy-order-btn').addEventListener('click', () => {
    if (!tray.length) {
      showToast('أضف أصناف أولاً عشان تنسخ القائمة');
      return;
    }
    const lines = ['طلبي من تسالي فاهم:'];
    tray.forEach((t) => {
      const opt = t.option ? ` (${t.option})` : '';
      lines.push(`• ${t.name}${opt} × ${toArabicDigits(t.qty)}`);
    });
    const note = document.getElementById('tray-note').value.trim();
    if (note) lines.push(`ملاحظة: ${note}`);
    copyTextSafe(lines.join('\n'), 'تم نسخ قائمة الطلب — تقدر تلصقها في واتساب!');
  });

  document.getElementById('copy-map-btn').addEventListener('click', () => {
    copyTextSafe('https://maps.app.goo.gl/LyjX2GS75ZqVzBYx5?g_st=ic', 'تم نسخ رابط موقع تسالي فاهم!');
  });

  /* ---------------- Scroll Reveal & Back-to-Top ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('visible', window.scrollY > 420);
    }, { passive: true });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- Mobile Menu & Keyboard ---------------- */
  const mobileNav = document.getElementById('mobile-nav');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  mobileBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDishModal();
      closeDrawer();
    }
  });
})();
