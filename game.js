// LÄÄNEMERI: BALTIC SEA PIXEL FISH ROGUELITE (1-3 PLAYERS)
// Estonian Sinimustvalge UI + Surrounding Baltic Nations Species Art + Challenging Roguelite Balance

(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  let VIEW_W = 480;
  let VIEW_H = 270;
  const WORLD_W = 1400;
  const WORLD_H = 820;
  const crtWrap = document.getElementById('crt-wrapper');

  const SAVE_KEY = 'laanemeri_baltic_roguelite_v2';

  // Püsivad uuendused ("Hõbevalge Pühamu") — 100% eesti keeles
  const PERM_UPGRADES = [
    {
      id: 'startSize',
      est: 'ALUSKASV',
      shortDesc: '+7% ALGSUURUS',
      desc: '+7% SUUREM KALA MÄNGU ALGUSES',
      maxLevel: 5,
      baseCost: 18,
      costMult: 1.85
    },
    {
      id: 'swimSpeed',
      est: 'TERAVAD UIMED',
      shortDesc: '+4% UJUMISKIIRUS',
      desc: '+4% PÜSIV UJUMISKIIRUS',
      maxLevel: 5,
      baseCost: 16,
      costMult: 1.80
    },
    {
      id: 'jawSize',
      est: 'RÖÖVLÕUAD',
      shortDesc: '+3% SUUREM SAAK',
      desc: 'NEELA +3% SUUREMAID KALU',
      maxLevel: 5,
      baseCost: 22,
      costMult: 1.90
    },
    {
      id: 'hydroDash',
      est: 'SÖÖSTU JÕUD',
      shortDesc: '-6% SÖÖSTU AEG',
      desc: '-6% SÖÖSTU TAASTUMINE & PIKEM HÜPE',
      maxLevel: 5,
      baseCost: 20,
      costMult: 1.85
    },
    {
      id: 'maxHearts',
      est: 'SOOMUSKILP',
      shortDesc: '+1 LISAELU',
      desc: '+1 PÜSIV MAKSIMAALNE SÜDA',
      maxLevel: 3,
      baseCost: 35,
      costMult: 2.20
    },
    {
      id: 'growthRate',
      est: 'TOITUMINE',
      shortDesc: '+8% KIIREM KASV',
      desc: '+8% KIIREM KASV IGALT SAAGILT',
      maxLevel: 5,
      baseCost: 18,
      costMult: 1.80
    },
    {
      id: 'magnet',
      est: 'HOOVUSE MAGNET',
      shortDesc: '+20PX MAGNET',
      desc: '+20PX PÄRLITE JA MÜSIIDIDE TÕMME',
      maxLevel: 5,
      baseCost: 15,
      costMult: 1.75
    },
    {
      id: 'pearlLuck',
      est: 'PÄRLIKÜTT',
      shortDesc: '+12% PÄRLIÕNN',
      desc: '+12% SUUREM PÄRLITE LEIDMISE VÕIMALUS',
      maxLevel: 5,
      baseCost: 24,
      costMult: 1.90
    }
  ];

  // Retkesisesed mutatsioonid (100% eesti keeles)
  const RUN_MUTATIONS = [
    {
      id: 'vortex',
      est: 'KEERISLÕUAD',
      desc: 'SÖÖST TÕMBAB VÄIKSEMA SAAGI SUU POOLE',
      apply: (run) => { run.vortexGulp = (run.vortexGulp || 0) + 1; }
    },
    {
      id: 'spiny',
      est: 'OGAUIMED',
      desc: 'KISKJAD SAAVAD SIND HAMMUSTADES KAHJU',
      apply: (run) => { run.spinyDorsal = (run.spinyDorsal || 0) + 1; }
    },
    {
      id: 'frenzy',
      est: 'VEREJANU',
      desc: 'SÖÖMINE ANNAB +20% KIIRUST 1.8 SEKUNDIKS',
      apply: (run) => { run.frenzy = (run.frenzy || 0) + 1; }
    },
    {
      id: 'razorTail',
      est: 'HABEMENOAD',
      desc: '+35% SÖÖSTU SABAHAMMUSTUSE KAHJU',
      apply: (run) => { run.razorFangs = (run.razorFangs || 0) + 1; }
    },
    {
      id: 'schooling',
      est: 'KALAPARV',
      desc: '+10% KIIREM KASV & +8% UJUMISKIIRUS',
      apply: (run) => { run.schooling = (run.schooling || 0) + 1; }
    },
    {
      id: 'shockwave',
      est: 'HÜDROLAINE',
      desc: 'SÖÖST TEKITAB UIMASTAVA RÕHULAINE',
      apply: (run) => { run.shockwave = (run.shockwave || 0) + 1; }
    },
    {
      id: 'feastHeal',
      est: 'TURSAMAKS',
      desc: 'TAASTAB KOHE +2 SÜDANT',
      apply: (_run, players) => {
        players.forEach(p => {
          if (p.alive) p.hp = Math.min(p.maxHp, p.hp + 2);
        });
      }
    },
    {
      id: 'pearlBurst',
      est: 'MEREVAIK',
      desc: '+4 PÄRLIT KOHE & +20% PÄRLIÕNNE SEL RETKEL',
      apply: (run) => {
        run.pearlChanceBonus = (run.pearlChanceBonus || 0) + 0.20;
        bankRawPearls(4);
      }
    }
  ];

  // 5-etapiline Läänemere teekonnakaart (100% eesti keeles)
  const ROUTE_STAGES = [
    [
      {
        id: 'parnu',
        stage: 0,
        est: 'PÄRNU LAHT',
        sub: 'MADAL LAHEVESI',
        flagId: 'estonia',
        depth: '5M',
        quota: 145,
        danger: 1,
        preyRatio: 0.64,
        groves: 12,
        wrecks: 2,
        predSpeedMult: 0.88,
        maxApex: 1,
        maxRelRatio: 1.32,
        chaseLimit: 2.8,
        pearlWaveMult: 1.0,
        entryHeal: 0,
        entryPearls: 0,
        bonusDesc: 'RAHULIK MADALIK * ROHKELT VETIKAPEIDIKUID',
        topCol: '#0072CE',
        midCol: '#004A8F',
        botCol: '#001D3D',
        currentX: 4,
        mapX: 54,
        mapY: 96,
        next: [0, 1]
      }
    ],
    [
      {
        id: 'vainameri',
        stage: 1,
        est: 'VÄINAMERI',
        sub: 'SAARTE VAHELINE VÄIN',
        flagId: 'estonia',
        depth: '14M',
        quota: 235,
        danger: 2,
        preyRatio: 0.56,
        groves: 11,
        wrecks: 3,
        predSpeedMult: 0.96,
        maxApex: 2,
        maxRelRatio: 1.44,
        chaseLimit: 3.3,
        pearlWaveMult: 1.0,
        entryHeal: 1,
        entryPearls: 0,
        bonusDesc: 'KAITSTUD VETIKAD (+1 SÜDA SAABUDES)',
        topCol: '#0062B8',
        midCol: '#003C78',
        botCol: '#001630',
        currentX: -9,
        mapX: 146,
        mapY: 64,
        next: [0, 1]
      },
      {
        id: 'riga',
        stage: 1,
        est: 'LIIVI LAHT',
        sub: 'PÄRLIMADALIK',
        flagId: 'latvia',
        depth: '20M',
        quota: 255,
        danger: 3,
        preyRatio: 0.49,
        groves: 7,
        wrecks: 4,
        predSpeedMult: 1.02,
        maxApex: 2,
        maxRelRatio: 1.54,
        chaseLimit: 3.6,
        pearlWaveMult: 1.35,
        entryHeal: 0,
        entryPearls: 2,
        bonusDesc: 'OHTLIK MADALIK (+2 PÄRLIT & +35% PÄRLISAAGIST)',
        topCol: '#00529E',
        midCol: '#002E5D',
        botCol: '#001126',
        currentX: 12,
        mapX: 146,
        mapY: 128,
        next: [1, 2]
      }
    ],
    [
      {
        id: 'finland_gulf',
        stage: 2,
        est: 'SOOME LAHT',
        sub: 'JÄINE HOOVUS',
        flagId: 'finland',
        depth: '34M',
        quota: 350,
        danger: 3,
        preyRatio: 0.48,
        groves: 8,
        wrecks: 4,
        predSpeedMult: 1.05,
        maxApex: 2,
        maxRelRatio: 1.58,
        chaseLimit: 3.8,
        pearlWaveMult: 1.10,
        entryHeal: 2,
        entryPearls: 0,
        bonusDesc: 'HAPNIKURIKAS VESI (+2 SÜDANT SAABUDES)',
        topCol: '#004385',
        midCol: '#00244A',
        botCol: '#040D1C',
        currentX: 17,
        mapX: 240,
        mapY: 50,
        next: [0]
      },
      {
        id: 'saaremaa',
        stage: 2,
        est: 'SAAREMAA RIFF',
        sub: 'VRAGIRAHU',
        flagId: 'estonia',
        depth: '38M',
        quota: 370,
        danger: 3,
        preyRatio: 0.45,
        groves: 7,
        wrecks: 7,
        predSpeedMult: 1.08,
        maxApex: 3,
        maxRelRatio: 1.64,
        chaseLimit: 4.0,
        pearlWaveMult: 1.20,
        entryHeal: 1,
        entryPearls: 3,
        bonusDesc: 'UPPUNUD LAEVAD (+3 PÄRLIT & +1 SÜDA)',
        topCol: '#003B73',
        midCol: '#001D38',
        botCol: '#050B14',
        currentX: -14,
        mapX: 240,
        mapY: 96,
        next: [0, 1]
      },
      {
        id: 'curonian',
        stage: 2,
        est: 'KURA SÜGAVIK',
        sub: 'MEREVAIGU NÕLV',
        flagId: 'lithuania',
        depth: '44M',
        quota: 390,
        danger: 4,
        preyRatio: 0.41,
        groves: 5,
        wrecks: 4,
        predSpeedMult: 1.12,
        maxApex: 3,
        maxRelRatio: 1.72,
        chaseLimit: 4.2,
        pearlWaveMult: 1.50,
        entryHeal: 0,
        entryPearls: 3,
        bonusDesc: 'HAUGIDE JAHIMAA (+3 PÄRLIT & +50% PÄRLISAAGIST)',
        topCol: '#003566',
        midCol: '#001933',
        botCol: '#030811',
        currentX: 15,
        mapX: 240,
        mapY: 142,
        next: [1]
      }
    ],
    [
      {
        id: 'aland',
        stage: 3,
        est: 'AHVENAMAA SÜVIK',
        sub: 'AVAMERE HOOVUS',
        flagId: 'sweden',
        depth: '62M',
        quota: 480,
        danger: 4,
        preyRatio: 0.43,
        groves: 6,
        wrecks: 4,
        predSpeedMult: 1.13,
        maxApex: 3,
        maxRelRatio: 1.72,
        chaseLimit: 4.3,
        pearlWaveMult: 1.20,
        entryHeal: 2,
        entryPearls: 2,
        bonusDesc: 'TUGEV HOOVUS (+2 SÜDANT & +2 PÄRLIT)',
        topCol: '#002B54',
        midCol: '#00152B',
        botCol: '#02060D',
        currentX: -21,
        mapX: 334,
        mapY: 64,
        next: [0]
      },
      {
        id: 'gdansk',
        stage: 3,
        est: 'GDANSKI NÕGU',
        sub: 'SÜVAMERE NÕGU',
        flagId: 'poland',
        depth: '70M',
        quota: 510,
        danger: 5,
        preyRatio: 0.38,
        groves: 4,
        wrecks: 5,
        predSpeedMult: 1.18,
        maxApex: 4,
        maxRelRatio: 1.80,
        chaseLimit: 4.6,
        pearlWaveMult: 1.65,
        entryHeal: 0,
        entryPearls: 5,
        bonusDesc: 'TIPPKISKJATE ALA (+5 PÄRLIT & +65% PÄRLISAAGIST)',
        topCol: '#002447',
        midCol: '#050F1E',
        botCol: '#010308',
        currentX: 19,
        mapX: 334,
        mapY: 128,
        next: [0]
      }
    ],
    [
      {
        id: 'gotland',
        stage: 4,
        est: 'GOTLANDI SÜGAVIK',
        sub: 'SÜVIKU PÕHI',
        flagId: 'sweden',
        depth: '95M',
        quota: 620,
        danger: 5,
        preyRatio: 0.41,
        groves: 5,
        wrecks: 6,
        predSpeedMult: 1.16,
        maxApex: 3,
        maxRelRatio: 1.76,
        chaseLimit: 4.5,
        pearlWaveMult: 1.40,
        entryHeal: 1,
        entryPearls: 0,
        isBossWave: true,
        bonusDesc: 'HIIDTUURA KOOBAS (SÜVIKU VALITSEJA!)',
        topCol: '#001E3C',
        midCol: '#050D1A',
        botCol: '#000000',
        currentX: -10,
        mapX: 426,
        mapY: 96,
        next: []
      }
    ]
  ];

  const PLAYER_LABELS = ['M1', 'M2', 'M3'];

  // Persistent Save State
  let saveData = loadSave();

  function loadSave() {
    const fallback = {
      pearls: 0,
      totalRuns: 0,
      bestMass: 0,
      victories: 0,
      upgrades: {},
      discovered: { herring: true, sprat: true, mysid: true }
    };
    PERM_UPGRADES.forEach(u => { fallback.upgrades[u.id] = 0; });
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        ...fallback,
        ...parsed,
        upgrades: { ...fallback.upgrades, ...(parsed.upgrades || {}) },
        discovered: { ...fallback.discovered, ...(parsed.discovered || {}) }
      };
    } catch (_) {
      return fallback;
    }
  }

  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (_) {}
  }

  function getUpgradeLevel(id) {
    return (saveData.upgrades && saveData.upgrades[id]) || 0;
  }

  function getUpgradeCost(upg) {
    const lvl = getUpgradeLevel(upg.id);
    return Math.round(upg.baseCost * Math.pow(upg.costMult, lvl));
  }

  // Input Handling (Keyboard + Mouse + Multi-Touch Mobile + 3 Gamepads)
  const keys = {};
  const justPressed = {};
  const mouse = { x: VIEW_W / 2, y: VIEW_H / 2, down: false, clicked: false };
  let isTouchDevice = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches && Math.min(window.innerWidth, window.innerHeight) <= 960);
  let isMobileUI = false;
  let isRotatedLandscape = false;
  let shrinePage = 0;
  let codexPage = 0;

  function syncViewport() {
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const smallSide = Math.min(window.innerWidth, window.innerHeight);
    isMobileUI = isTouchDevice || (coarse && smallSide <= 960) || smallSide <= 560 || window.innerWidth <= 820;

    if (isMobileUI) {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      // Mobiilis sunnitud rõhtpaigutus (landscape) — isegi kui telefon on püstiasendis lukus!
      isRotatedLandscape = h > w;
      if (crtWrap) {
        crtWrap.classList.add('mobile-full');
        crtWrap.classList.toggle('force-landscape', isRotatedLandscape);
      }
      const landW = Math.max(w, h);
      const landH = Math.min(w, h);
      const shortSide = 184;
      VIEW_H = shortSide;
      VIEW_W = Math.max(280, Math.min(430, Math.round((landW / landH) * shortSide)));
    } else {
      isRotatedLandscape = false;
      if (crtWrap) {
        crtWrap.classList.remove('mobile-full');
        crtWrap.classList.remove('force-landscape');
      }
      VIEW_W = 480;
      VIEW_H = 270;
    }

    if (canvas.width !== VIEW_W || canvas.height !== VIEW_H) {
      canvas.width = VIEW_W;
      canvas.height = VIEW_H;
      ctx.imageSmoothingEnabled = false;
    }
  }

  window.addEventListener('resize', syncViewport);
  window.addEventListener('orientationchange', () => setTimeout(syncViewport, 60));
  const touchJoy = {
    active: false,
    id: null,
    startX: 64,
    startY: 214,
    curX: 64,
    curY: 214,
    dx: 0,
    dy: 0,
    dashPressed: false,
    dashHeld: false,
    dashId: null
  };
  let p3MouseMode = false;
  let crtEnabled = true;

  function clientToView(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (isRotatedLandscape) {
      return {
        x: ((clientY - rect.top) / Math.max(1, rect.height)) * VIEW_W,
        y: ((rect.right - clientX) / Math.max(1, rect.width)) * VIEW_H
      };
    }
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * VIEW_W,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * VIEW_H
    };
  }

  window.addEventListener('keydown', (e) => {
    window.audio.init();
    if (window.innerWidth > 900) {
      isTouchDevice = false;
      syncViewport();
    }
    const code = e.code;
    if (!keys[code]) justPressed[code] = true;
    keys[code] = true;

    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
      e.preventDefault();
    }

    if (code === 'KeyM') {
      window.audio.toggleMute();
    }
    if (code === 'KeyC' && state !== 'playing') {
      crtEnabled = !crtEnabled;
      const wrap = document.getElementById('crt-wrapper');
      if (wrap) wrap.classList.toggle('crt-on', crtEnabled);
      window.audio.sfxClick();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener('mousemove', (e) => {
    const pt = clientToView(e.clientX, e.clientY);
    mouse.x = pt.x;
    mouse.y = pt.y;
  });

  canvas.addEventListener('mousedown', (e) => {
    window.audio.init();
    const pt = clientToView(e.clientX, e.clientY);
    mouse.x = pt.x;
    mouse.y = pt.y;
    mouse.down = true;
    mouse.clicked = true;
  });

  window.addEventListener('mouseup', () => {
    mouse.down = false;
  });

  // Mobile Single-Player Multi-Touch Controls (Floating Left Thumbstick + Right Dash + Menu Tap)
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    isTouchDevice = true;
    syncViewport();
    window.audio.init();
    if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
      window.screen.orientation.lock('landscape').catch(() => {});
    }

    if (state !== 'playing' || showMapOverlay) {
      const t = e.changedTouches[0];
      if (t) {
        const pt = clientToView(t.clientX, t.clientY);
        mouse.x = pt.x;
        mouse.y = pt.y;
        mouse.clicked = true;
      }
      if (showMapOverlay) {
        showMapOverlay = false;
        mouse.clicked = false;
        window.audio.sfxClick();
      }
      return;
    }

    // Active Gameplay Multi-Touch (Responsive to Portrait & Landscape VIEW_W x VIEW_H!)
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      const pt = clientToView(t.clientX, t.clientY);

      // Top HUD Touch Zones: [MAP] (center), [EXIT] (top-right)
      if (pt.y <= 28) {
        if (pt.x > VIEW_W - 28) {
          touchJoy.active = false;
          touchJoy.dx = 0;
          touchJoy.dy = 0;
          state = 'title';
          window.audio.setMode('menu');
          window.audio.sfxClick();
          continue;
        }
        if (pt.x >= VIEW_W * 0.36 && pt.x <= VIEW_W - 28) {
          showMapOverlay = true;
          touchJoy.active = false;
          touchJoy.dx = 0;
          touchJoy.dy = 0;
          window.audio.sfxClick();
          continue;
        }
      }

      // Bottom-Right Hydro-Dash Button Zone
      if (pt.x >= VIEW_W - 76 && pt.y >= VIEW_H - 74) {
        touchJoy.dashPressed = true;
        touchJoy.dashHeld = true;
        touchJoy.dashId = t.identifier;
        continue;
      }

      // Floating Virtual Joystick Zone (Left / Anywhere outside Dash)
      if (!touchJoy.active && pt.y > 28) {
        const ax = Math.max(32, Math.min(Math.max(40, VIEW_W - 84), pt.x));
        const ay = Math.max(58, Math.min(VIEW_H - 32, pt.y));
        touchJoy.active = true;
        touchJoy.id = t.identifier;
        touchJoy.startX = ax;
        touchJoy.startY = ay;
        touchJoy.curX = pt.x;
        touchJoy.curY = pt.y;
        touchJoy.dx = 0;
        touchJoy.dy = 0;
      }
    }
  }, { passive: false });

  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (touchJoy.active && t.identifier === touchJoy.id) {
        const pt = clientToView(t.clientX, t.clientY);
        const rdx = pt.x - touchJoy.startX;
        const rdy = pt.y - touchJoy.startY;
        const dist = Math.hypot(rdx, rdy);
        const maxR = 28;
        if (dist > 0) {
          const clamped = Math.min(maxR, dist);
          touchJoy.curX = touchJoy.startX + (rdx / dist) * clamped;
          touchJoy.curY = touchJoy.startY + (rdy / dist) * clamped;
          if (dist > 3.5) {
            const mag = Math.min(1, (dist - 3.5) / (maxR - 5));
            touchJoy.dx = (rdx / dist) * mag;
            touchJoy.dy = (rdy / dist) * mag;
          } else {
            touchJoy.dx = 0;
            touchJoy.dy = 0;
          }
        }
      }
    }
  }, { passive: false });

  const endTouchHandler = (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (touchJoy.active && t.identifier === touchJoy.id) {
        touchJoy.active = false;
        touchJoy.id = null;
        touchJoy.dx = 0;
        touchJoy.dy = 0;
      }
      if (touchJoy.dashHeld && t.identifier === touchJoy.dashId) {
        touchJoy.dashHeld = false;
        touchJoy.dashId = null;
      }
    }
  };
  canvas.addEventListener('touchend', endTouchHandler, { passive: false });
  canvas.addEventListener('touchcancel', endTouchHandler, { passive: false });

  function consumeKey(...codes) {
    for (const c of codes) {
      if (justPressed[c]) {
        justPressed[c] = false;
        return true;
      }
    }
    return false;
  }

  // Game State Machine
  let state = 'title';
  let titleCursor = 0;
  let playerCount = 1;
  let playerChoices = [0, 1, 2]; // Species index per player
  let playerSkins = [0, 1, 5];   // Baltic Nation Palette index (P1=Estonia, P2=Native, P3=Sweden)
  let shrineCursor = 0;
  let draftChoices = [];
  let draftCursor = 0;
  let mapCursor = 0;
  let showMapOverlay = false;
  let confirmReset = false;

  // Active Run Entities
  let players = [];
  let wildFish = [];
  let pearls = [];
  let particles = [];
  let floatTexts = [];
  let shockwaves = [];
  let bubbleClouds = []; // Dash decoy wakes that blind chasing predators!
  let scenery = { rocks: [], kelps: [], groves: [], wrecks: [], shells: [], bubbles: [], snow: [] };
  let run = {};
  let cam = { x: WORLD_W / 2 - VIEW_W / 2, y: WORLD_H / 2 - VIEW_H / 2, shake: 0 };
  let animClock = 0;

  let uiButtons = [];
  function registerBtn(x, y, w, h, onClick) {
    uiButtons.push({ x, y, w, h, onClick });
  }

  function pointInRect(px, py, r) {
    return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
  }

  function bankRawPearls(count) {
    saveData.pearls += count;
    run.pearlsEarned = (run.pearlsEarned || 0) + count;
    writeSave();
    return count;
  }

  // Build Detailed Underwater Baltic Scenery scaled to the chosen Route Node!
  function generateScenery(zone) {
    scenery.rocks = [];
    scenery.kelps = [];
    scenery.groves = [];
    scenery.wrecks = [];
    scenery.shells = [];
    scenery.bubbles = [];
    scenery.snow = [];

    const groveCount = zone ? zone.groves : 9;
    const wreckCount = zone ? zone.wrecks : 4;

    // Mid-water Stealth Kelp Groves (Fewer groves in deeper, deadlier routes!)
    for (let i = 0; i < groveCount; i++) {
      const cols = Math.ceil(groveCount / 2);
      const colIdx = i % cols;
      const rowIdx = Math.floor(i / cols);
      const spacingX = (WORLD_W - 220) / Math.max(1, cols - 1);
      scenery.groves.push({
        x: 110 + colIdx * spacingX + (Math.random() - 0.5) * 65,
        y: (rowIdx === 0 ? 235 : 535) + (Math.random() - 0.5) * 95,
        r: 34,
        phase: Math.random() * Math.PI * 2,
        col: i % 2 === 0 ? PALETTE.LTU_GREEN : PALETTE.SWE_TEAL
      });
    }

    // Shaded Glacial Erratic Boulders (Rändrahnud)
    for (let x = 0; x < WORLD_W; x += 42 + Math.random() * 44) {
      scenery.rocks.push({
        x,
        w: 34 + Math.floor(Math.random() * 52),
        h: 16 + Math.floor(Math.random() * 34),
        moss: Math.random() < 0.55 ? PALETTE.LTU_GREEN : PALETTE.DEEP_BLUE,
        shade: Math.random() < 0.5 ? PALETTE.DARK_NAVY : PALETTE.BLACK
      });
    }

    // Sunken Baltic Ship Timber Ribs along the seafloor
    for (let i = 0; i < wreckCount; i++) {
      scenery.wrecks.push({
        x: 120 + i * Math.floor((WORLD_W - 240) / Math.max(1, wreckCount)) + Math.random() * 65,
        ribs: 4 + Math.floor(Math.random() * 3),
        h: 24 + Math.floor(Math.random() * 14)
      });
    }

    // Baltic Seashells & Amber Pebbles
    for (let i = 0; i < 28; i++) {
      scenery.shells.push({
        x: 20 + Math.random() * (WORLD_W - 40),
        col: i % 4 === 0 ? PALETTE.SWE_GOLD : (i % 2 === 0 ? PALETTE.OFF_WHITE : PALETTE.LAT_CARMINE)
      });
    }

    // Multi-species Baltic Seaweed: Bladderwrack (Green/Teal) & Baltic Red Algae (Carmine)
    const kelpColors = [PALETTE.LTU_GREEN, PALETTE.SWE_TEAL, PALETTE.BLUE, PALETTE.LAT_CARMINE];
    for (let i = 0; i < 48; i++) {
      scenery.kelps.push({
        x: 24 + Math.random() * (WORLD_W - 48),
        segments: 5 + Math.floor(Math.random() * 7),
        phase: Math.random() * Math.PI * 2,
        col: kelpColors[i % kelpColors.length],
        bladders: i % 4 !== 3
      });
    }

    for (let i = 0; i < 55; i++) {
      scenery.bubbles.push({
        x: Math.random() * WORLD_W,
        y: Math.random() * WORLD_H,
        spd: 12 + Math.random() * 20,
        r: Math.random() < 0.75 ? 1 : 2
      });
    }
    for (let i = 0; i < 85; i++) {
      scenery.snow.push({
        x: Math.random() * WORLD_W,
        y: Math.random() * WORLD_H,
        drift: (Math.random() - 0.5) * 8
      });
    }
  }

  // Start a New Roguelite Run -> Opens Baltic Sea Route Map for Stage 1!
  function startNewRun() {
    run = {
      waveIndex: 0,
      stageIndex: 0,
      nodeIndex: 0,
      loopCount: 0,
      routeHistory: [], // Array of { stage, nodeIndex, id }
      availableNodes: [0],
      waveProgress: 0,
      pearlsEarned: 0,
      fishEaten: 0,
      bossSpawned: false,
      bossDefeated: false,
      pearlChanceBonus: 0,
      bannerTimer: 3.0
    };

    saveData.totalRuns = (saveData.totalRuns || 0) + 1;
    writeSave();

    const baseSize = 12.0 * (1 + getUpgradeLevel('startSize') * 0.07);
    const baseHearts = 3 + getUpgradeLevel('maxHearts');

    players = [];
    for (let i = 0; i < playerCount; i++) {
      const spec = PLAYABLE_SPECIES[playerChoices[i] % PLAYABLE_SPECIES.length];
      const skin = BALTIC_SKINS[playerSkins[i] % BALTIC_SKINS.length];
      saveData.discovered[spec.id] = true;
      const maxHp = baseHearts + spec.hpBonus;
      players.push({
        index: i,
        species: spec,
        skin: skin,
        x: WORLD_W / 2 + (i - (playerCount - 1) / 2) * 44,
        y: WORLD_H / 2,
        vx: 0,
        vy: 0,
        facing: 1,
        size: baseSize,
        tier: 1,
        hp: maxHp,
        maxHp: maxHp,
        alive: true,
        reviveProgress: 0,
        dashCd: 0,
        dashMaxCd: 1.55 * spec.dashCdMult * Math.pow(0.94, getUpgradeLevel('hydroDash')),
        dashTimer: 0,
        invuln: 1.5,
        frenzyTimer: 0,
        chompAnim: 0,
        eatenCount: 0
      });
    }

    openRouteMap(0, [0]);
  }

  function openRouteMap(nextStageIdx, allowedNodes) {
    if (nextStageIdx >= ROUTE_STAGES.length) {
      // Completed all 5 stages -> Start next Endless Loop+ map at Stage 1!
      run.loopCount += 1;
      run.routeHistory = [];
      nextStageIdx = 0;
      allowedNodes = [0];
    }
    run.pendingStage = nextStageIdx;
    run.availableNodes = allowedNodes;
    mapCursor = 0;
    showMapOverlay = false;
    state = 'map';
    window.audio.setMode('menu');
  }

  function getCurrentZone() {
    const st = Math.min(ROUTE_STAGES.length - 1, run.stageIndex || 0);
    const stageNodes = ROUTE_STAGES[st];
    return stageNodes[Math.min(stageNodes.length - 1, run.nodeIndex || 0)];
  }

  function startWaveNode(stageIdx, nodeIdx) {
    run.stageIndex = stageIdx;
    run.nodeIndex = nodeIdx;
    run.waveIndex = run.loopCount * ROUTE_STAGES.length + stageIdx;
    const zone = getCurrentZone();

    run.routeHistory.push({ stage: stageIdx, nodeIndex: nodeIdx, id: zone.id });
    run.waveProgress = 0;
    run.bossSpawned = false;
    run.bossDefeated = false;
    run.bannerTimer = 3.0;
    showMapOverlay = false;

    wildFish = [];
    pearls = [];
    particles = [];
    floatTexts = [];
    shockwaves = [];
    bubbleClouds = [];
    generateScenery(zone);

    // Apply Route Entry Rewards (Pearls & Healing Springs!) + Co-op Revive
    if (zone.entryPearls > 0) {
      bankRawPearls(zone.entryPearls);
    }
    const healAmt = (stageIdx > 0 ? 1 : 0) + (zone.entryHeal || 0);

    players.forEach((p, i) => {
      if (!p.alive) {
        p.alive = true;
        p.hp = Math.max(1, Math.ceil(p.maxHp * 0.4) + (zone.entryHeal || 0));
      } else if (healAmt > 0) {
        p.hp = Math.min(p.maxHp, p.hp + healAmt);
      }
      p.reviveProgress = 0;
      p.invuln = 1.6;
      p.x = WORLD_W / 2 + (i - (playerCount - 1) / 2) * 48;
      p.y = WORLD_H * 0.48;
    });

    cam.x = WORLD_W / 2 - VIEW_W / 2;
    cam.y = WORLD_H * 0.48 - VIEW_H / 2;

    if (zone.entryPearls > 0 || zone.entryHeal > 0) {
      const bonusMsg = zone.entryPearls > 0 ? `BOONUS +${zone.entryPearls} PÄRLIT!` : `+${zone.entryHeal} ELU!`;
      addFloatText(WORLD_W / 2, WORLD_H * 0.42, bonusMsg, PALETTE.SWE_GOLD);
    }

    const initialCount = 36 + stageIdx * 2 + playerCount * 5;
    for (let i = 0; i < initialCount; i++) {
      spawnWildFish(true);
    }

    if (zone.isBossWave) {
      spawnBossSturgeon();
      window.audio.setMode('boss');
      window.audio.sfxBossWarn();
    } else {
      window.audio.setMode('sea');
    }

    state = 'playing';
  }

  function getAvgPlayerSize() {
    const alive = players.filter(p => p.alive);
    const list = alive.length ? alive : players;
    return list.reduce((sum, p) => sum + p.size, 0) / list.length;
  }

  function spawnWildFish(anywhere = false) {
    const zone = getCurrentZone();
    const stageIdx = run.stageIndex || 0;
    const zoneNum = stageIdx + 1;
    const loopScale = 1 + run.loopCount * 0.35;
    const avgSize = getAvgPlayerSize();

    // Progressive difficulty: prey ratio shrinks & apex cap rises across Stages 1 -> 5!
    const effPreyRatio = Math.max(0.32, zone.preyRatio - run.loopCount * 0.04);
    const wantEdible = Math.random() < effPreyRatio;
    const eligible = WILD_SPECIES.filter(s => !s.isBoss && s.minWave <= zoneNum + run.loopCount);

    let chosen;
    let size;

    if (wantEdible) {
      const ediblePool = eligible.filter(s => s.minSize * loopScale <= avgSize * 0.94);
      if (ediblePool.length > 0) {
        chosen = ediblePool[Math.floor(Math.random() * ediblePool.length)];
        const maxAllowed = Math.min(chosen.maxSize * loopScale, avgSize * 0.94);
        const minAllowed = Math.min(chosen.minSize * loopScale, maxAllowed * 0.72);
        size = minAllowed + Math.random() * Math.max(1, maxAllowed - minAllowed);
      } else {
        chosen = WILD_SPECIES[0];
        size = Math.max(5, avgSize * 0.65);
      }
    } else {
      // Progressive Predator Scaling by Stage & Route Danger!
      const maxApexAllowed = (zone.maxApex || 2) + run.loopCount;
      const currentApexCount = wildFish.filter(f => !f.isBoss && f.size > avgSize * 1.38).length;
      const allowApex = currentApexCount < maxApexAllowed && Math.random() < (0.18 + stageIdx * 0.05);
      const rivalCap = 1.25 + stageIdx * 0.045;
      const maxRelRatio = allowApex ? (zone.maxRelRatio || 1.55) : rivalCap;

      const predatorPool = eligible.filter(
        s => s.maxSize * loopScale >= avgSize * 1.05
          && s.minSize <= avgSize * maxRelRatio * 1.08
          && s.aggro >= 0.25
      );
      if (predatorPool.length > 0) {
        chosen = predatorPool[Math.floor(Math.random() * predatorPool.length)];
        const minThreat = Math.max(chosen.minSize * 0.9, avgSize * 1.06);
        const maxThreat = Math.min(chosen.maxSize * loopScale, avgSize * maxRelRatio);
        size = minThreat + Math.random() * Math.max(1.5, maxThreat - minThreat);
      } else {
        chosen = eligible[Math.min(eligible.length - 1, 4)];
        size = avgSize * (1.07 + Math.random() * 0.22);
      }
    }

    let x, y;
    if (anywhere) {
      x = 40 + Math.random() * (WORLD_W - 80);
      y = 45 + Math.random() * (WORLD_H - 95);
      if (size >= avgSize * 0.95 && Math.hypot(x - WORLD_W / 2, y - WORLD_H / 2) < 200) {
        x = x < WORLD_W / 2 ? 65 : WORLD_W - 65;
      }
    } else {
      const fromLeft = Math.random() < 0.5;
      x = fromLeft ? cam.x - 55 - Math.random() * 65 : cam.x + VIEW_W + 55 + Math.random() * 65;
      x = Math.max(20, Math.min(WORLD_W - 20, x));
      y = 45 + Math.random() * (WORLD_H - 95);
    }

    const dir = x < WORLD_W / 2 ? 1 : -1;
    const maxHp = Math.max(2, Math.round(size / (11.5 - stageIdx * 0.35)));
    const spdMult = ( size > avgSize ? (zone.predSpeedMult || 1.0) : 1.0 ) * (1 + run.loopCount * 0.08);

    wildFish.push({
      species: chosen,
      x,
      y,
      vx: dir * chosen.speed * spdMult * (0.75 + Math.random() * 0.40),
      vy: (Math.random() - 0.5) * 18,
      facing: dir,
      size,
      spawnSize: size,
      speedMult: spdMult,
      wildMeals: 0,
      satietyTimer: 3.5 + Math.random() * 6.5,
      hp: maxHp,
      maxHp,
      isHunter: Math.random() < chosen.aggro,
      aiTimer: 0.5 + Math.random() * 1.4,
      lungeCd: 1.8 + Math.random() * 2.2,
      coilTimer: 0,
      lungeTimer: 0,
      lungeAng: 0,
      chaseTime: 0,
      giveUpTimer: 0,
      stunTimer: 0,
      hurtFlash: 0,
      isBoss: false
    });
  }

  function spawnBossSturgeon() {
    run.bossSpawned = true;
    const bossSpec = WILD_SPECIES.find(s => s.isBoss);
    const loopScale = 1 + run.loopCount * 0.45;
    const avgSize = getAvgPlayerSize();
    const bossSize = Math.max(avgSize * 1.75, 70 * loopScale);
    const bossHp = (26 + playerCount * 10) * (1 + run.loopCount);

    wildFish.push({
      species: bossSpec,
      x: WORLD_W / 2 + 250,
      y: WORLD_H * 0.5,
      vx: -40,
      vy: 0,
      facing: -1,
      size: bossSize,
      hp: bossHp,
      maxHp: bossHp,
      isHunter: true,
      aiTimer: 1.0,
      lungeCd: 2.5,
      coilTimer: 0,
      lungeTimer: 0,
      lungeAng: 0,
      stunTimer: 0,
      hurtFlash: 0,
      isBoss: true
    });
  }

  function spawnParticles(x, y, count, colors, speed = 55) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.3 + Math.random() * 0.9) * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 8,
        col: colors[Math.floor(Math.random() * colors.length)],
        life: 0.25 + Math.random() * 0.45,
        maxLife: 0.7,
        size: Math.random() < 0.7 ? 2 : 3
      });
    }
  }

  function addFloatText(x, y, text, color = PALETTE.WHITE) {
    floatTexts.push({ x, y, text, color, life: 0.95 });
  }

  function rollAndDropPearls(x, y, species) {
    const zone = getCurrentZone();
    const chanceMult = (1 + getUpgradeLevel('pearlLuck') * 0.12 + (run.pearlChanceBonus || 0)) * (zone.pearlWaveMult || 1.0);
    const effectiveChance = species.pearlChance * chanceMult;
    let drops = 0;
    if (Math.random() < effectiveChance) {
      drops = species.pearls;
      // Small overflow chance if effectiveChance > 1.0 on big predators
      if (effectiveChance > 1.15 && Math.random() < (effectiveChance - 1.0) * 0.5) {
        drops += 1;
      }
    }
    for (let i = 0; i < drops; i++) {
      pearls.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 35,
        vy: -16 - Math.random() * 24,
        bob: Math.random() * Math.PI * 2,
        life: 16
      });
    }
  }

  // Read Per-Player Movement & Dash Inputs
  function getPlayerInput(idx, player) {
    let dx = 0;
    let dy = 0;
    let dash = false;

    if (idx === 0) {
      if (keys['KeyW'] || (playerCount === 1 && keys['ArrowUp'])) dy -= 1;
      if (keys['KeyS'] || (playerCount === 1 && keys['ArrowDown'])) dy += 1;
      if (keys['KeyA'] || (playerCount === 1 && keys['ArrowLeft'])) dx -= 1;
      if (keys['KeyD'] || (playerCount === 1 && keys['ArrowRight'])) dx += 1;
      if (touchJoy.active && (Math.abs(touchJoy.dx) > 0.01 || Math.abs(touchJoy.dy) > 0.01)) {
        dx = touchJoy.dx;
        dy = touchJoy.dy;
      }
      if (justPressed['Space'] || justPressed['ShiftLeft'] || touchJoy.dashPressed) {
        dash = true;
        justPressed['Space'] = false;
        justPressed['ShiftLeft'] = false;
        touchJoy.dashPressed = false;
      }
    } else if (idx === 1) {
      if (keys['ArrowUp']) dy -= 1;
      if (keys['ArrowDown']) dy += 1;
      if (keys['ArrowLeft']) dx -= 1;
      if (keys['ArrowRight']) dx += 1;
      if (justPressed['Enter'] || justPressed['ShiftRight'] || justPressed['Slash']) {
        dash = true;
        justPressed['Enter'] = false;
        justPressed['ShiftRight'] = false;
        justPressed['Slash'] = false;
      }
    } else if (idx === 2) {
      if (keys['KeyI'] || keys['Numpad8']) dy -= 1;
      if (keys['KeyK'] || keys['Numpad5']) dy += 1;
      if (keys['KeyJ'] || keys['Numpad4']) dx -= 1;
      if (keys['KeyL'] || keys['Numpad6']) dx += 1;
      if (justPressed['KeyU'] || justPressed['KeyO'] || justPressed['Numpad0']) {
        dash = true;
        justPressed['KeyU'] = false;
        justPressed['KeyO'] = false;
        justPressed['Numpad0'] = false;
      }
      if (p3MouseMode && dx === 0 && dy === 0) {
        const wx = cam.x + mouse.x;
        const wy = cam.y + mouse.y;
        const mdx = wx - player.x;
        const mdy = wy - player.y;
        const dist = Math.hypot(mdx, mdy);
        if (dist > 10) {
          dx = mdx / dist;
          dy = mdy / dist;
        }
        if (mouse.clicked) {
          dash = true;
          mouse.clicked = false;
        }
      }
    }

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[idx];
    if (pad) {
      const ax = pad.axes[0] || 0;
      const ay = pad.axes[1] || 0;
      if (Math.hypot(ax, ay) > 0.22) {
        dx = ax;
        dy = ay;
      }
      if (pad.buttons[12] && pad.buttons[12].pressed) dy = -1;
      if (pad.buttons[13] && pad.buttons[13].pressed) dy = 1;
      if (pad.buttons[14] && pad.buttons[14].pressed) dx = -1;
      if (pad.buttons[15] && pad.buttons[15].pressed) dx = 1;
      if ((pad.buttons[0] && pad.buttons[0].pressed) || (pad.buttons[2] && pad.buttons[2].pressed)) {
        if (!player._padDashHeld) {
          dash = true;
          player._padDashHeld = true;
        }
      } else {
        player._padDashHeld = false;
      }
    }

    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    return { dx, dy, dash };
  }

  // Eat fish slightly smaller than you (0.98x base), expandable via Predator Jaws!
  function getPlayerEatRatio(p) {
    return 0.98 * p.species.biteMult + getUpgradeLevel('jawSize') * 0.03;
  }

  // Check if player is concealed inside a Mid-Water Kelp Grove, Seafloor Kelp, or Shipwreck!
  function checkPlayerCover(p) {
    for (const g of scenery.groves) {
      if (Math.hypot(p.x - g.x, p.y - g.y) < g.r + 6) return true;
    }
    if (p.y > WORLD_H - 68) {
      for (const k of scenery.kelps) {
        if (Math.abs(p.x - k.x) < 16) return true;
      }
      for (const wr of scenery.wrecks) {
        if (p.x >= wr.x - 8 && p.x <= wr.x + wr.ribs * 11 + 8) return true;
      }
    }
    return false;
  }

  // Main Gameplay Update
  function updatePlaying(dt) {
    const zone = getCurrentZone();
    if (run.bannerTimer > 0) run.bannerTimer -= dt;
    if (cam.shake > 0) cam.shake = Math.max(0, cam.shake - dt * 18);

    if (consumeKey('Tab', 'KeyP')) {
      showMapOverlay = !showMapOverlay;
      window.audio.sfxClick();
    }
    if (consumeKey('Escape')) {
      if (showMapOverlay) {
        showMapOverlay = false;
        window.audio.sfxClick();
        return;
      }
      state = 'title';
      window.audio.setMode('menu');
      return;
    }
    if (showMapOverlay) {
      if (consumeKey('Space', 'Enter')) {
        showMapOverlay = false;
        window.audio.sfxClick();
      }
      return;
    }

    // Dynamic surging currents in deeper Baltic Sea stages!
    const surgeFactor = (run.stageIndex || 0) >= 2 ? (0.82 + 0.42 * Math.sin(animClock * 0.55)) : 1.0;
    const liveCurrentX = zone.currentX * surgeFactor;

    scenery.bubbles.forEach(b => {
      b.y -= b.spd * dt;
      b.x += Math.sin(animClock * 2 + b.y * 0.05) * 6 * dt;
      if (b.y < 18) {
        b.y = WORLD_H - 25;
        b.x = Math.random() * WORLD_W;
      }
    });
    scenery.snow.forEach(s => {
      s.x += (liveCurrentX * 0.4 + s.drift) * dt;
      s.y += 4 * dt;
      if (s.x < 0) s.x += WORLD_W;
      if (s.x > WORLD_W) s.x -= WORLD_W;
      if (s.y > WORLD_H) s.y = 20;
    });

    const alivePlayers = players.filter(p => p.alive);
    const hasSchoolAura = (run.schooling || 0) > 0;

    // Update Players
    players.forEach(p => {
      if (!p.alive) {
        p.y += Math.sin(animClock * 3 + p.index) * 8 * dt;
        let beingRevived = false;
        alivePlayers.forEach(ally => {
          if (Math.hypot(ally.x - p.x, ally.y - p.y) < 28 + ally.size * 0.45) {
            beingRevived = true;
            p.reviveProgress += dt * 0.55;
          }
        });
        if (!beingRevived) {
          p.reviveProgress = Math.max(0, p.reviveProgress - dt * 0.25);
        }
        if (p.reviveProgress >= 1) {
          p.alive = true;
          p.hp = Math.max(1, Math.ceil(p.maxHp * 0.4));
          p.reviveProgress = 0;
          p.invuln = 1.8;
          window.audio.sfxRevive();
          spawnParticles(p.x, p.y, 16, [PALETTE.WHITE, PALETTE.ICE_BLUE, PALETTE.BLUE], 75);
          addFloatText(p.x, p.y - 14, `${PLAYER_LABELS[p.index]} PÄÄSTETUD!`, PALETTE.WHITE);
        }
        return;
      }

      if (p.dashCd > 0) p.dashCd = Math.max(0, p.dashCd - dt);
      if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (p.frenzyTimer > 0) p.frenzyTimer = Math.max(0, p.frenzyTimer - dt);
      if (p.chompAnim > 0) p.chompAnim = Math.max(0, p.chompAnim - dt * 5);

      const inp = getPlayerInput(p.index, p);
      if (Math.abs(inp.dx) > 0.08) {
        p.facing = inp.dx >= 0 ? 1 : -1;
      }

      let speed = 84 * p.species.speedMult * (1 + getUpgradeLevel('swimSpeed') * 0.04);
      speed *= Math.max(0.80, 1.05 - (p.size - 12) * 0.0026);
      if (p.frenzyTimer > 0) speed *= 1.20 + (run.frenzy - 1) * 0.07;
      if (hasSchoolAura) speed *= 1 + run.schooling * 0.08;

      if (inp.dash && p.dashCd <= 0) {
        p.dashCd = p.dashMaxCd;
        p.dashTimer = 0.22;
        const dashDirX = (inp.dx === 0 && inp.dy === 0) ? p.facing : inp.dx;
        const dashDirY = (inp.dx === 0 && inp.dy === 0) ? 0 : inp.dy;
        const dashBoost = 228 * (1 + getUpgradeLevel('hydroDash') * 0.05);
        const wakeX = p.x - dashDirX * p.size * 0.35;
        const wakeY = p.y - dashDirY * p.size * 0.35;
        p.vx = dashDirX * dashBoost;
        p.vy = dashDirY * dashBoost;
        window.audio.sfxDash();
        spawnParticles(wakeX, wakeY, 10, [PALETTE.WHITE, PALETTE.ICE_BLUE], 55);

        // Spawn a Swirling Bubble Decoy Cloud that blinds & shakes off pursuing predators!
        bubbleClouds.push({
          x: wakeX,
          y: wakeY,
          r: 34,
          life: 1.55
        });
        wildFish.forEach(wf => {
          if (!wf.isBoss && Math.hypot(wf.x - wakeX, wf.y - wakeY) < 68) {
            wf.giveUpTimer = Math.max(wf.giveUpTimer || 0, 2.8);
            wf.chaseTime = 0;
            wf.coilTimer = 0;
            wf.lungeTimer = 0;
            wf.vx *= 0.45;
            wf.vy *= 0.45;
          }
        });

        if (run.shockwave) {
          const ringR = 38 + run.shockwave * 12;
          shockwaves.push({
            x: p.x,
            y: p.y,
            r: 8,
            maxR: ringR,
            life: 0.28
          });
          wildFish.forEach(wf => {
            if (Math.hypot(wf.x - p.x, wf.y - p.y) < ringR + wf.size * 0.3) {
              wf.stunTimer = Math.max(wf.stunTimer, wf.isBoss ? 0.30 : 0.65);
              wf.coilTimer = 0;
              wf.lungeTimer = 0;
            }
          });
        }
      }

      if (p.dashTimer > 0) {
        if (run.vortexGulp) {
          const pullR = 42 + run.vortexGulp * 14;
          wildFish.forEach(wf => {
            if (!wf.isBoss && wf.size <= p.size * getPlayerEatRatio(p)) {
              const d = Math.hypot(p.x - wf.x, p.y - wf.y);
              if (d > 4 && d < pullR) {
                wf.x += ((p.x - wf.x) / d) * 95 * dt;
                wf.y += ((p.y - wf.y) / d) * 95 * dt;
              }
            }
          });
        }
        p.vx *= Math.pow(0.25, dt);
        p.vy *= Math.pow(0.25, dt);
      } else {
        const accel = 9.2;
        p.vx += (inp.dx * speed + liveCurrentX * 0.38 - p.vx) * Math.min(1, accel * dt);
        p.vy += (inp.dy * speed - p.vy) * Math.min(1, accel * dt);
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const padX = p.size * 0.52;
      const padY = p.size * 0.34;
      p.x = Math.max(padX, Math.min(WORLD_W - padX, p.x));
      p.y = Math.max(24 + padY, Math.min(WORLD_H - 26 - padY, p.y));
      p.hidden = checkPlayerCover(p);
    });

    // Update Dash Bubble Decoy Clouds
    for (let i = bubbleClouds.length - 1; i >= 0; i--) {
      const bc = bubbleClouds[i];
      bc.life -= dt;
      if (bc.life <= 0) {
        bubbleClouds.splice(i, 1);
      } else {
        wildFish.forEach(wf => {
          if (!wf.isBoss && (wf.giveUpTimer || 0) <= 0 && Math.hypot(wf.x - bc.x, wf.y - bc.y) < bc.r + wf.size * 0.25) {
            wf.giveUpTimer = 2.6;
            wf.chaseTime = 0;
            wf.coilTimer = 0;
            wf.lungeTimer = 0;
          }
        });
      }
    }

    // Camera follow & co-op soft screen tether
    const activeAlive = players.filter(p => p.alive);
    if (activeAlive.length > 0) {
      const cx = activeAlive.reduce((s, p) => s + p.x, 0) / activeAlive.length;
      const cy = activeAlive.reduce((s, p) => s + p.y, 0) / activeAlive.length;
      const targetCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, cx - VIEW_W / 2));
      const targetCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, cy - VIEW_H / 2));
      cam.x += (targetCamX - cam.x) * Math.min(1, 7 * dt);
      cam.y += (targetCamY - cam.y) * Math.min(1, 7 * dt);

      if (playerCount > 1) {
        players.forEach(p => {
          p.x = Math.max(cam.x + 16, Math.min(cam.x + VIEW_W - 16, p.x));
          p.y = Math.max(cam.y + 24, Math.min(cam.y + VIEW_H - 16, p.y));
        });
      }
    }

    const targetPop = 36 + playerCount * 5;
    if (wildFish.length < targetPop && Math.random() < 0.16) {
      spawnWildFish(false);
    }

    // Update Wild Fish AI (Fair Vision Cone, Stamina Limit, Lunge Overshoot & Kelp Stealth!)
    for (let i = wildFish.length - 1; i >= 0; i--) {
      const wf = wildFish[i];
      if (wf.hurtFlash > 0) wf.hurtFlash = Math.max(0, wf.hurtFlash - dt);
      if (wf.lungeCd > 0) wf.lungeCd = Math.max(0, wf.lungeCd - dt);
      if (wf.giveUpTimer > 0) wf.giveUpTimer = Math.max(0, wf.giveUpTimer - dt);
      if (wf.satietyTimer > 0) wf.satietyTimer = Math.max(0, wf.satietyTimer - dt);

      if (wf.stunTimer > 0) {
        wf.stunTimer = Math.max(0, wf.stunTimer - dt);
        wf.coilTimer = 0;
        wf.lungeTimer = 0;
        wf.vx *= Math.pow(0.1, dt);
        wf.vy *= Math.pow(0.1, dt);
      } else {
        wf.aiTimer -= dt;

        // Find nearest detectable alive player
        let nearest = null;
        let nearDist = Infinity;
        activeAlive.forEach(p => {
          const d = Math.hypot(p.x - wf.x, p.y - wf.y);
          // Hidden players in Kelp Groves/Wrecks are nearly invisible to predators!
          const effectiveDist = p.hidden ? d * 3.4 : d;
          if (effectiveDist < nearDist) {
            nearDist = d;
            nearest = p;
          }
        });

        // Mysid shrimp gentle magnet pull
        const magLvl = getUpgradeLevel('magnet');
        if (wf.species.id === 'mysid' && nearest && magLvl > 0 && nearDist < 24 + magLvl * 20) {
          wf.x += ((nearest.x - wf.x) / Math.max(1, nearDist)) * (48 + magLvl * 14) * dt;
          wf.y += ((nearest.y - wf.y) / Math.max(1, nearDist)) * (48 + magLvl * 14) * dt;
        }

        // Handle Active Ambush Coil -> Short Telegraphed Lunge -> Overshoot Fatigue!
        if (wf.coilTimer > 0) {
          wf.coilTimer -= dt;
          wf.vx *= Math.pow(0.06, dt);
          wf.vy *= Math.pow(0.06, dt);
          // Do not perfectly re-aim during last 0.12s so player side-steps dodge cleanly!
          if (nearest && wf.coilTimer > 0.12 && !nearest.hidden) {
            wf.lungeAng = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
            wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
          }
          if (wf.coilTimer <= 0) {
            wf.lungeTimer = wf.isBoss ? 0.54 : 0.34;
            const burst = wf.species.lungeSpd * (wf.isBoss && wf.hp < wf.maxHp * 0.5 ? 1.14 : 1.0);
            wf.vx = Math.cos(wf.lungeAng) * burst;
            wf.vy = Math.sin(wf.lungeAng) * burst;
            wf.facing = wf.vx >= 0 ? 1 : -1;
            spawnParticles(wf.x - wf.facing * wf.size * 0.4, wf.y, 7, [PALETTE.WHITE, PALETTE.ICE_BLUE], 55);
          }
        } else if (wf.lungeTimer > 0) {
          wf.lungeTimer -= dt;
          if (Math.random() < 0.35) {
            particles.push({
              x: wf.x - wf.facing * wf.size * 0.35,
              y: wf.y + (Math.random() - 0.5) * 6,
              vx: -wf.vx * 0.15,
              vy: -6,
              col: PALETTE.ICE_BLUE,
              life: 0.2,
              maxLife: 0.2,
              size: 2
            });
          }
          // When a non-boss predator misses a lunge, it gets winded & loses lock!
          if (wf.lungeTimer <= 0 && !wf.isBoss) {
            wf.giveUpTimer = 2.4;
            wf.chaseTime = 0;
            wf.vx *= 0.55;
            wf.vy *= 0.55;
          }
        } else if (wf.isBoss && nearest) {
          const enraged = wf.hp < wf.maxHp * 0.5;
          if (wf.lungeCd <= 0 && nearDist < 240 && !nearest.hidden) {
            wf.coilTimer = enraged ? 0.32 : 0.40;
            wf.lungeCd = enraged ? 2.6 : 3.5;
            wf.lungeAng = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
            wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
            window.audio.sfxPredatorLunge();
          } else {
            const ang = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
            const chaseSpd = wf.species.speed * (enraged ? 1.15 : 0.98);
            wf.vx += (Math.cos(ang) * chaseSpd - wf.vx) * 2.0 * dt;
            wf.vy += (Math.sin(ang) * chaseSpd - wf.vy) * 2.0 * dt;
            wf.facing = wf.vx >= 0 ? 1 : -1;
          }
        } else if (nearest) {
          // Scan nearby wild fish so AI predators also threaten/distract each other!
          let wildThreat = null;
          let wildThreatDist = 78;
          let wildPrey = null;
          let wildPreyDist = 86;
          if (!wf.isBoss && wf.species.id !== 'mysid') {
            for (let k = 0; k < wildFish.length; k++) {
              const other = wildFish[k];
              if (other === wf) continue;
              const wd = Math.hypot(other.x - wf.x, other.y - wf.y);
              if (wd < wildThreatDist && other.isHunter && other.size >= wf.size * 1.24) {
                wildThreat = other;
                wildThreatDist = wd;
              } else if (
                wf.isHunter &&
                (wf.satietyTimer || 0) <= 0 &&
                (wf.wildMeals || 0) < 2 &&
                !other.isBoss &&
                other.species.id !== 'mysid' &&
                other.size <= wf.size * 0.78 &&
                wd < wildPreyDist &&
                wf.facing * (other.x - wf.x) > -8
              ) {
                wildPrey = other;
                wildPreyDist = wd;
              }
            }
          }

          const canBeEaten = wf.size <= nearest.size * getPlayerEatRatio(nearest);
          const inFront = wf.facing * (nearest.x - wf.x) >= -12;
          // Directional Vision Cone: 145px ahead, only 52px behind, & 28px if player is hidden in kelp!
          let sightRange = inFront ? (135 + wf.size * 0.65) : 52;
          if (nearest.hidden) sightRange = 28;

          if (wildThreat) {
            // Even a predator chasing the player panics & flees if kited near a much bigger predator!
            wf.chaseTime = 0;
            const ang = Math.atan2(wf.y - wildThreat.y, wf.x - wildThreat.x);
            wf.vx += (Math.cos(ang) * wf.species.speed * 1.10 - wf.vx) * 3.0 * dt;
            wf.vy += (Math.sin(ang) * wf.species.speed * 0.95 - wf.vy) * 3.0 * dt;
          } else if (canBeEaten && nearDist < 120 && wf.species.id !== 'mysid') {
            const ang = Math.atan2(wf.y - nearest.y, wf.x - nearest.x);
            wf.vx += (Math.cos(ang) * wf.species.speed * 1.12 - wf.vx) * 3.2 * dt;
            wf.vy += (Math.sin(ang) * wf.species.speed * 0.96 - wf.vy) * 3.2 * dt;
          } else if (wildPrey && (wildPreyDist < nearDist * 0.85 || nearest.hidden || (wf.giveUpTimer || 0) > 0)) {
            // Distracted by nearby smaller AI fish — steers gently after AI prey instead of tunneling player!
            const turnRate = Math.max(1.3, 2.2 - wf.size * 0.015);
            const ang = Math.atan2(wildPrey.y - wf.y, wildPrey.x - wf.x);
            wf.vx += (Math.cos(ang) * wf.species.speed * 0.90 - wf.vx) * turnRate * dt;
            wf.vy += (Math.sin(ang) * wf.species.speed * 0.85 - wf.vy) * turnRate * dt;
          } else if (!canBeEaten && wf.isHunter && (wf.giveUpTimer || 0) <= 0 && (nearDist < sightRange || (wf.chaseTime > 0 && nearDist < 175 && !nearest.hidden))) {
            // Track pursuit stamina — predators give up after 3.6s of chasing or if prey ducks into kelp!
            wf.chaseTime = (wf.chaseTime || 0) + dt;
            if (nearest.hidden) wf.chaseTime += dt * 4.5;

            const chaseLimit = zone.chaseLimit || 3.6;
            if (wf.chaseTime >= chaseLimit) {
              wf.giveUpTimer = Math.max(2.4, 3.8 - (run.stageIndex || 0) * 0.25);
              wf.chaseTime = 0;
              wf.vx = wf.facing * wf.species.speed * 0.75;
              wf.vy = (Math.random() - 0.5) * 24;
            } else {
              const lungeRange = 88 + wf.size * 0.55 + (run.stageIndex || 0) * 6;
              if (wf.species.lungeSpd > 0 && wf.lungeCd <= 0 && nearDist < lungeRange && inFront) {
                wf.coilTimer = Math.max(0.26, 0.36 - (run.stageIndex || 0) * 0.02);
                wf.lungeCd = Math.max(2.2, 3.4 - (run.stageIndex || 0) * 0.22) + Math.random() * 1.3;
                wf.lungeAng = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
                wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
                if (nearDist < 165) window.audio.sfxPredatorLunge();
              } else {
                // Larger fish turn slower (wider turn radius) so nimble players can out-juke them!
                const turnRate = Math.max(1.35, 2.45 - wf.size * 0.016) * (1 + (run.stageIndex || 0) * 0.04);
                const ang = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
                const stalkSpd = wf.species.speed * (wf.speedMult || 1.0) * 1.02;
                wf.vx += (Math.cos(ang) * stalkSpd - wf.vx) * turnRate * dt;
                wf.vy += (Math.sin(ang) * stalkSpd * 0.92 - wf.vy) * turnRate * dt;
              }
            }
          } else {
            wf.chaseTime = Math.max(0, (wf.chaseTime || 0) - dt * 1.5);
            if (wf.aiTimer <= 0) {
              wf.aiTimer = 1.2 + Math.random() * 2.0;
              const dir = Math.random() < 0.2 ? -wf.facing : wf.facing;
              wf.vx = dir * wf.species.speed * (0.7 + Math.random() * 0.45);
              wf.vy = (Math.random() - 0.5) * wf.species.speed * 0.50;
            }
          }
        }
      }

      if (wf.coilTimer <= 0 && Math.abs(wf.vx) > 2) wf.facing = wf.vx >= 0 ? 1 : -1;
      wf.x += (wf.vx + liveCurrentX * 0.28) * dt;
      wf.y += wf.vy * dt;

      if (wf.isBoss) {
        wf.x = Math.max(50, Math.min(WORLD_W - 50, wf.x));
        wf.y = Math.max(45, Math.min(WORLD_H - 45, wf.y));
      } else {
        if (wf.y < 28) { wf.y = 28; wf.vy = Math.abs(wf.vy); }
        if (wf.y > WORLD_H - 30) { wf.y = WORLD_H - 30; wf.vy = -Math.abs(wf.vy); }
        if (wf.x < -100 || wf.x > WORLD_W + 100) {
          wildFish.splice(i, 1);
          continue;
        }
      }

      // Balanced Wild Fish vs Wild Fish Interactions:
      // - Hungry larger AI predators occasionally snack on smaller AI fish (strictly capped at +12% spawnSize & 2 meals -> ZERO mega-fish!)
      // - Similar-sized rival predators exchange territorial nips (chip dmg + knockback + lose player aggro) without wiping out the sea!
      if (!wf.isBoss && wf.isHunter && (wf.satietyTimer || 0) <= 0 && wf.stunTimer <= 0) {
        let selfKilledInSkirmish = false;
        for (let j = wildFish.length - 1; j >= 0; j--) {
          if (j === i) continue;
          const other = wildFish[j];
          if (other.isBoss || other.species.id === 'mysid') continue;

          const touchX = (wf.size + other.size) * 0.38;
          const touchY = (wf.size + other.size) * 0.25;
          if (Math.abs(other.x - wf.x) < touchX && Math.abs(other.y - wf.y) < touchY) {
            if (other.size <= wf.size * 0.78 && (wf.wildMeals || 0) < 2) {
              // Eat smaller wild fish, go on long satiety cooldown, & break chase on player!
              const maxAllowedSize = (wf.spawnSize || wf.size) * 1.12;
              wf.size = Math.min(maxAllowedSize, wf.size + 0.45);
              wf.wildMeals = (wf.wildMeals || 0) + 1;
              wf.satietyTimer = 10.0 + Math.random() * 4.0;
              wf.giveUpTimer = Math.max(wf.giveUpTimer || 0, 3.0);
              wf.chaseTime = 0;

              spawnParticles(other.x, other.y, 6, [PALETTE.SILVER, PALETTE.ICE_BLUE, PALETTE.WHITE], 40);
              // Occasional stray pearl scrap players can scavenge if nearby
              if (Math.random() < 0.30 && Math.abs(other.x - cam.x - VIEW_W / 2) < VIEW_W * 0.7) {
                pearls.push({
                  x: other.x,
                  y: other.y,
                  vx: (Math.random() - 0.5) * 24,
                  vy: -12,
                  bob: Math.random() * Math.PI * 2,
                  life: 14
                });
              }
              wildFish.splice(j, 1);
              if (j < i) i--;
              break;
            } else if (
              other.isHunter &&
              (other.satietyTimer || 0) <= 0 &&
              other.size > wf.size * 0.82 &&
              other.size < wf.size * 1.22
            ) {
              // Territorial Rival Skirmish! Both predators nip each other, recoil, & lose player lock!
              wf.hp = Math.max(1, wf.hp - 0.8);
              other.hp = Math.max(1, other.hp - 0.8);
              wf.hurtFlash = 0.16;
              other.hurtFlash = 0.16;
              wf.satietyTimer = 8.5 + Math.random() * 3.5;
              other.satietyTimer = 8.5 + Math.random() * 3.5;
              wf.giveUpTimer = Math.max(wf.giveUpTimer || 0, 2.4);
              other.giveUpTimer = Math.max(other.giveUpTimer || 0, 2.4);
              wf.chaseTime = 0;
              other.chaseTime = 0;

              const sepAng = Math.atan2(wf.y - other.y, wf.x - other.x);
              wf.vx = Math.cos(sepAng) * 75;
              wf.vy = Math.sin(sepAng) * 60;
              other.vx = -Math.cos(sepAng) * 75;
              other.vy = -Math.sin(sepAng) * 60;
              spawnParticles((wf.x + other.x) * 0.5, (wf.y + other.y) * 0.5, 5, [PALETTE.WHITE, PALETTE.SWE_GOLD], 45);
              break;
            }
          }
        }
        if (selfKilledInSkirmish) continue;
      }

      // Check Player <-> Wild Fish Collisions
      let eatenOrKilled = false;
      for (const p of activeAlive) {
        const dx = wf.x - p.x;
        const dy = wf.y - p.y;
        const reachX = (p.size + wf.size) * 0.44;
        const reachY = (p.size + wf.size) * 0.29;

        if (Math.abs(dx) < reachX && Math.abs(dy) < reachY) {
          const edible = !wf.isBoss && wf.size <= p.size * getPlayerEatRatio(p);

          if (edible) {
            // Swallow smaller prey whole!
            eatenOrKilled = true;
            saveData.discovered[wf.species.id] = true;
            p.chompAnim = 1.0;
            p.eatenCount++;
            run.fishEaten++;

            const growthMult = p.species.massMult
              * (1 + getUpgradeLevel('growthRate') * 0.08)
              * (1 + (run.schooling || 0) * 0.10);
            const sizeGain = (wf.species.xp * 0.043 * growthMult) / Math.max(1, Math.sqrt(p.size / 13));
            const oldTier = Math.floor(p.size / 12);
            p.size = Math.min(94, p.size + sizeGain);
            const newTier = Math.floor(p.size / 12);

            if (p.size > (saveData.bestMass || 0)) {
              saveData.bestMass = Math.round(p.size * 10) / 10;
            }

            if (newTier > oldTier) {
              p.tier = newTier;
              window.audio.sfxGrowTier();
              addFloatText(p.x, p.y - p.size * 0.5 - 8, 'KASVASID!', PALETTE.SWE_GOLD);
            } else {
              window.audio.sfxEat(wf.size / p.size);
            }

            if (run.frenzy) {
              p.frenzyTimer = 1.8;
            }

            if (p.eatenCount % 22 === 0 && p.hp < p.maxHp) {
              p.hp++;
              addFloatText(p.x, p.y - 12, '+1 SÜDA', PALETTE.WHITE);
            }

            run.waveProgress += wf.species.xp;
            rollAndDropPearls(wf.x, wf.y, wf.species);
            spawnParticles(wf.x, wf.y, 10, [PALETTE.WHITE, PALETTE.ICE_BLUE, PALETTE.SILVER], 65);
            cam.shake = Math.min(3.0, cam.shake + 1.0);
            break;
          } else {
            // DANGEROUS LARGER PREDATOR OR BOSS COLLISION!
            // Determine whether player is in front of predator's jaws or striking its rear/flank!
            const relFront = wf.facing * (p.x - wf.x);
            const inPredatorJaws = wf.stunTimer <= 0 && (relFront > wf.size * 0.08 || wf.lungeTimer > 0);
            const canTailBite = !inPredatorJaws && (p.dashTimer > 0 || (wf.stunTimer > 0 && relFront < 0));

            if (canTailBite) {
              // Skillful Flank/Tail Dash Strike!
              const biteDmg = (1 + (p.species.id === 'pike' ? 0.45 : 0)) * (1 + (run.razorFangs || 0) * 0.35);
              wf.hp -= biteDmg;
              wf.hurtFlash = 0.20;
              wf.stunTimer = Math.max(wf.stunTimer, wf.isBoss ? 0.25 : 0.48);
              if (!wf.isBoss) {
                wf.size = Math.max(9, wf.size * 0.96);
              }
              p.dashTimer = 0;
              p.invuln = Math.max(p.invuln, 0.32);
              p.vx = -p.facing * 105;
              window.audio.sfxBiteTail();
              cam.shake = 3.5;
              spawnParticles(wf.x, wf.y, 12, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.CRIMSON], 80);
              addFloatText(wf.x, wf.y - 10, 'SABAHAMMUSTUS!', PALETTE.SWE_GOLD);

              if (wf.hp <= 0) {
                eatenOrKilled = true;
                saveData.discovered[wf.species.id] = true;
                run.waveProgress += wf.species.xp;
                run.fishEaten++;
                p.size = Math.min(94, p.size + (wf.isBoss ? 4.0 : 1.3));
                rollAndDropPearls(wf.x, wf.y, wf.species);
                spawnParticles(wf.x, wf.y, 26, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.CRIMSON], 110);
                window.audio.sfxGrowTier();
                if (wf.isBoss) {
                  run.bossDefeated = true;
                  addFloatText(wf.x, wf.y - 16, 'HIIDTUUR ALISTATUD!', PALETTE.SWE_GOLD);
                }
                break;
              }
            } else if (p.invuln <= 0 && wf.stunTimer <= 0) {
              const isCrushingBite = (wf.isBoss && wf.lungeTimer > 0) || wf.size >= p.size * 1.85;
              const dmg = isCrushingBite ? 2 : 1;

              p.hp = Math.max(0, p.hp - dmg);
              p.dashTimer = 0;
              p.invuln = 1.35;
              if (!wf.isBoss) {
                wf.giveUpTimer = 2.6;
                wf.chaseTime = 0;
              }
              const knockAng = Math.atan2(p.y - wf.y, p.x - wf.x);
              p.vx = Math.cos(knockAng) * 165;
              p.vy = Math.sin(knockAng) * 165;
              cam.shake = isCrushingBite ? 7.0 : 4.8;
              window.audio.sfxHurt();
              spawnParticles(p.x, p.y, 16, [PALETTE.CRIMSON, PALETTE.WHITE, PALETTE.BLACK], 95);
              addFloatText(p.x, p.y - 12, isCrushingBite ? 'PURUSTUS! -2 ELU' : 'HAMMUSTUS! -1 ELU', PALETTE.CORAL);

              if (run.spinyDorsal) {
                wf.hp -= run.spinyDorsal * 0.75;
                wf.hurtFlash = 0.22;
                if (wf.hp <= 0 && !wf.isBoss) {
                  eatenOrKilled = true;
                  rollAndDropPearls(wf.x, wf.y, wf.species);
                }
              }

              if (p.hp <= 0) {
                p.alive = false;
                p.reviveProgress = 0;
                window.audio.sfxDeath();
                addFloatText(p.x, p.y - 22, isMobileUI ? 'SIND SÖÖDI ÄRA!' : `${PLAYER_LABELS[p.index]} SÖÖDI ÄRA!`, PALETTE.WHITE);
              }
              break;
            }
          }
        }
      }

      if (eatenOrKilled) {
        wildFish.splice(i, 1);
      }
    }

    // Update Baltic Pearls
    const pullRadius = 18 + getUpgradeLevel('magnet') * 20 + (players.some(p => p.species.id === 'flounder') ? 18 : 0);
    for (let i = pearls.length - 1; i >= 0; i--) {
      const pr = pearls[i];
      pr.life -= dt;
      pr.vx *= Math.pow(0.12, dt);
      pr.vy += 18 * dt;
      pr.vy = Math.min(pr.vy, 16);

      let picked = false;
      for (const p of activeAlive) {
        const d = Math.hypot(p.x - pr.x, p.y - pr.y);
        if (d < 11 + p.size * 0.38) {
          picked = true;
          bankRawPearls(1);
          window.audio.sfxPearl();
          addFloatText(pr.x, pr.y - 6, '+1 PÄRL', PALETTE.ICE_BLUE);
          break;
        } else if (d < pullRadius) {
          pr.vx += ((p.x - pr.x) / d) * 235 * dt;
          pr.vy += ((p.y - pr.y) / d) * 235 * dt;
        }
      }

      pr.x += pr.vx * dt;
      pr.y = Math.min(WORLD_H - 22, pr.y + pr.vy * dt);

      if (picked || pr.life <= 0) {
        pearls.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      sw.r += (sw.maxR - sw.r) * 10 * dt;
      if (sw.life <= 0) shockwaves.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      ft.y -= 18 * dt;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }

    // Check Team Wipe -> Game Over
    if (players.every(p => !p.alive)) {
      writeSave();
      state = 'gameover';
      window.audio.setMode('menu');
      return;
    }

    // Check Wave / Boss Clear!
    const quota = zone.quota * (1 + run.loopCount * 0.50) * (1 + (playerCount - 1) * 0.28);
    const waveDone = zone.isBossWave ? run.bossDefeated : (run.waveProgress >= quota);
    if (waveDone) {
      writeSave();
      if (zone.isBossWave && run.loopCount === 0 && !run.victoryShown) {
        run.victoryShown = true;
        saveData.victories = (saveData.victories || 0) + 1;
        bankRawPearls(10);
        writeSave();
        state = 'victory';
        window.audio.sfxUpgrade();
        window.audio.setMode('menu');
      } else {
        openDraftScreen();
      }
    }
  }

  function openDraftScreen() {
    const shuffled = [...RUN_MUTATIONS].sort(() => Math.random() - 0.5);
    draftChoices = shuffled.slice(0, 3);
    draftCursor = 0;
    state = 'draft';
    window.audio.sfxGrowTier();
  }

  // Rendering Helpers
  function drawPanel(x, y, w, h, bg = PALETTE.ABYSS, borderOuter = PALETTE.WHITE, borderInner = PALETTE.BLUE) {
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = borderOuter;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.strokeStyle = borderInner;
    ctx.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5);
  }

  function drawFishEntity(spriteId, x, y, size, facing, animFrame, paletteOverride = null, flashWhite = false) {
    const frames = FISH_SPRITES[spriteId] || FISH_SPRITES.herring;
    const grid = frames[animFrame % frames.length];
    let spriteCanvas;
    if (flashWhite) {
      const whiteMap = {};
      Object.keys(SPRITE_COLORS).forEach(k => {
        if (k !== '.') whiteMap[k] = PALETTE.WHITE;
      });
      spriteCanvas = getSpriteCanvas(`${spriteId}_flash_${animFrame}`, grid, whiteMap);
    } else {
      spriteCanvas = getSpriteCanvas(`${spriteId}_${animFrame}`, grid, paletteOverride);
    }

    const drawW = Math.max(8, Math.round(size * 1.15));
    const drawH = Math.max(5, Math.round((drawW * spriteCanvas.height) / spriteCanvas.width));

    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (facing < 0) ctx.scale(-1, 1);
    ctx.drawImage(spriteCanvas, -Math.round(drawW / 2), -Math.round(drawH / 2), drawW, drawH);
    ctx.restore();
  }

  // Render Detailed Underwater Scene
  function renderPlaying() {
    const zone = getCurrentZone();
    const sx = cam.shake > 0 ? Math.round((Math.random() - 0.5) * cam.shake * 2) : 0;
    const sy = cam.shake > 0 ? Math.round((Math.random() - 0.5) * cam.shake * 2) : 0;
    const cx = Math.round(cam.x) + sx;
    const cy = Math.round(cam.y) + sy;

    // Pixel Dithered Baltic Depth Gradient (Adapts to Portrait, Landscape & Desktop!)
    const band1H = Math.round(VIEW_H * 0.33);
    const band2H = Math.round(VIEW_H * 0.35);
    ctx.fillStyle = zone.topCol;
    ctx.fillRect(0, 0, VIEW_W, band1H);
    ctx.fillStyle = zone.midCol;
    ctx.fillRect(0, band1H, VIEW_W, band2H);
    ctx.fillStyle = zone.botCol;
    ctx.fillRect(0, band1H + band2H, VIEW_W, VIEW_H - band1H - band2H);

    // Sunrays in upper water
    if (cy < 180) {
      ctx.fillStyle = 'rgba(138, 200, 255, 0.06)';
      for (let i = 0; i < 5; i++) {
        const rx = ((i * 115 - Math.round(cx * 0.25)) % (VIEW_W + 80)) - 40;
        ctx.fillRect(rx, 0, 22, Math.round(VIEW_H * 0.5));
      }
    }

    for (let x = 0; x < VIEW_W; x += 4) {
      ctx.fillStyle = zone.midCol;
      ctx.fillRect(x + ((x / 4) % 2) * 2, band1H - 4, 2, 4);
      ctx.fillStyle = zone.botCol;
      ctx.fillRect(x + ((x / 4) % 2) * 2, band1H + band2H - 4, 2, 4);
    }

    // Surface Baltic Waves
    const surfY = 20 - cy;
    if (surfY > -15 && surfY < VIEW_H) {
      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(0, 0, VIEW_W, Math.max(0, surfY - 3));
      for (let x = 0; x < VIEW_W; x += 8) {
        const wy = surfY + Math.round(Math.sin((x + cx) * 0.06 + animClock * 3) * 2);
        ctx.fillStyle = PALETTE.WHITE;
        ctx.fillRect(x, wy, 6, 2);
        ctx.fillStyle = PALETTE.ICE_BLUE;
        ctx.fillRect(x + 2, wy + 2, 5, 2);
      }
    }

    // Marine Snow & Rising Pixel Bubbles
    ctx.fillStyle = PALETTE.ICE_BLUE;
    scenery.snow.forEach(s => {
      const px = Math.round(s.x - cx);
      const py = Math.round(s.y - cy);
      if (px >= 0 && px < VIEW_W && py >= 0 && py < VIEW_H) {
        ctx.fillRect(px, py, 1, 1);
      }
    });
    ctx.fillStyle = PALETTE.WHITE;
    scenery.bubbles.forEach(b => {
      const px = Math.round(b.x - cx);
      const py = Math.round(b.y - cy);
      if (px >= 0 && px < VIEW_W && py >= 0 && py < VIEW_H) {
        ctx.fillRect(px, py, b.r, b.r);
      }
    });

    // Mid-Water Stealth Kelp Groves (Swim inside to hide & shake off larger predators!)
    scenery.groves.forEach(g => {
      const gx = Math.round(g.x - cx);
      const gy = Math.round(g.y - cy);
      if (gx > -50 && gx < VIEW_W + 50 && gy > -50 && gy < VIEW_H + 50) {
        // Reef rock anchor base
        ctx.fillStyle = PALETTE.DARK_NAVY;
        ctx.fillRect(gx - 20, gy + 16, 40, 8);
        ctx.fillStyle = PALETTE.SILVER;
        ctx.fillRect(gx - 16, gy + 16, 12, 1);
        for (let f = -2; f <= 2; f++) {
          const baseX = gx + f * 8;
          for (let s = 0; s < 7; s++) {
            const sway = Math.round(Math.sin(animClock * 2.3 + g.phase + f + s * 0.45) * (s * 0.7));
            const sySeg = gy + 14 - s * 6;
            ctx.fillStyle = PALETTE.BLACK;
            ctx.fillRect(baseX + sway - 1, sySeg, 5, 6);
            ctx.fillStyle = g.col;
            ctx.fillRect(baseX + sway, sySeg, 3, 5);
            if (s % 2 === 1) {
              ctx.fillStyle = PALETTE.SWE_GOLD;
              ctx.fillRect(baseX + sway + 3, sySeg + 1, 2, 2);
            }
          }
        }
      }
    });

    // Render Dash Bubble Decoy Clouds
    bubbleClouds.forEach(bc => {
      const bx = Math.round(bc.x - cx);
      const by = Math.round(bc.y - cy);
      if (bx > -40 && bx < VIEW_W + 40 && by > -40 && by < VIEW_H + 40) {
        ctx.strokeStyle = PALETTE.ICE_BLUE;
        ctx.strokeRect(bx - 14.5, by - 10.5, 29, 21);
        for (let b = 0; b < 6; b++) {
          const ang = animClock * 4 + b * 1.05;
          const ox = Math.round(Math.cos(ang) * 11 * (bc.life / 1.55));
          const oy = Math.round(Math.sin(ang) * 8 * (bc.life / 1.55));
          ctx.fillStyle = b % 2 === 0 ? PALETTE.WHITE : PALETTE.ICE_BLUE;
          ctx.fillRect(bx + ox - 1, by + oy - 1, 3, 3);
        }
      }
    });

    // Detailed Seafloor: Sunken Ship Ribs, Glacial Boulders, Baltic Kelp & Shells
    const floorY = WORLD_H - 20 - cy;
    if (floorY < VIEW_H + 45) {
      // Sunken timber ship ribs
      scenery.wrecks.forEach(wr => {
        const wx = Math.round(wr.x - cx);
        if (wx > -60 && wx < VIEW_W + 60) {
          ctx.fillStyle = PALETTE.UMBER;
          ctx.fillRect(wx - 4, floorY + 2, wr.ribs * 11 + 8, 4);
          for (let r = 0; r < wr.ribs; r++) {
            const ribX = wx + r * 11;
            ctx.fillStyle = PALETTE.BLACK;
            ctx.fillRect(ribX - 1, floorY - wr.h + (r % 2) * 3, 5, wr.h + 4);
            ctx.fillStyle = PALETTE.UMBER;
            ctx.fillRect(ribX, floorY - wr.h + (r % 2) * 3, 3, wr.h + 3);
          }
        }
      });

      // Shaded Glacial Erratic Boulders
      scenery.rocks.forEach(r => {
        const rx = Math.round(r.x - cx);
        if (rx + r.w > 0 && rx < VIEW_W) {
          ctx.fillStyle = PALETTE.BLACK;
          ctx.fillRect(rx - 1, floorY - r.h + 9, r.w + 2, r.h + 20);
          ctx.fillStyle = r.shade;
          ctx.fillRect(rx, floorY - r.h + 10, r.w, r.h + 20);
          ctx.fillStyle = r.moss;
          ctx.fillRect(rx + 3, floorY - r.h + 10, r.w - 6, 3);
          ctx.fillStyle = PALETTE.SILVER;
          ctx.fillRect(rx + 5, floorY - r.h + 10, Math.max(4, Math.floor(r.w * 0.25)), 1);
        }
      });

      // Swaying Bladderwrack & Red Baltic Algae
      scenery.kelps.forEach(k => {
        const kx = Math.round(k.x - cx);
        if (kx > -16 && kx < VIEW_W + 16) {
          for (let s = 0; s < k.segments; s++) {
            const sway = Math.round(Math.sin(animClock * 2.2 + k.phase + s * 0.5) * (s * 0.8));
            const sySeg = floorY - s * 7;
            ctx.fillStyle = PALETTE.BLACK;
            ctx.fillRect(kx + sway - 1, sySeg, 5, 7);
            ctx.fillStyle = k.col;
            ctx.fillRect(kx + sway, sySeg, 3, 6);
            if (k.bladders && s % 2 === 1) {
              ctx.fillStyle = PALETTE.SWE_GOLD;
              ctx.fillRect(kx + sway + 3, sySeg + 2, 2, 2);
            }
          }
        }
      });

      // Sand bed & shells
      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(0, floorY + 6, VIEW_W, VIEW_H);
      ctx.fillStyle = PALETTE.BLUE;
      ctx.fillRect(0, floorY + 5, VIEW_W, 2);

      scenery.shells.forEach(sh => {
        const sxSh = Math.round(sh.x - cx);
        if (sxSh >= 0 && sxSh < VIEW_W) {
          ctx.fillStyle = sh.col;
          ctx.fillRect(sxSh, floorY + 3, 3, 2);
        }
      });
    }

    // Pearls
    const pearlSprite = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
    pearls.forEach(pr => {
      const px = Math.round(pr.x - cx);
      const py = Math.round(pr.y - cy + Math.sin(animClock * 5 + pr.bob) * 1.5);
      if (px > -12 && px < VIEW_W + 12 && py > -12 && py < VIEW_H + 12) {
        ctx.drawImage(pearlSprite, px - 5, py - 5);
      }
    });

    const alivePlayers = players.filter(p => p.alive);
    const minPlayerSize = alivePlayers.length ? Math.min(...alivePlayers.map(p => p.size)) : 12;
    const maxEatSize = alivePlayers.length
      ? Math.max(...alivePlayers.map(p => p.size * getPlayerEatRatio(p)))
      : 0;
    const jawIcon = getSpriteCanvas('ui_jaw', UI_SPRITES.dangerJaw);

    // Render Wild Baltic Fish (in full Baltic Sea Nations colors!)
    wildFish.forEach(wf => {
      const px = wf.x - cx;
      const py = wf.y - cy;
      if (px < -85 || px > VIEW_W + 85 || py < -60 || py > VIEW_H + 60) return;

      const animSpd = wf.lungeTimer > 0 ? 18 : wf.species.speed * 0.14;
      const anim = Math.floor(animClock * animSpd) % 2;
      const coilFlash = wf.coilTimer > 0 && Math.floor(animClock * 24) % 2 === 0;
      drawFishEntity(wf.species.sprite, px, py, wf.size, wf.facing, anim, null, wf.hurtFlash > 0 || coilFlash);

      const tagY = py - wf.size * 0.32 - 9;
      if (wf.stunTimer > 0) {
        drawPixelText(ctx, '*', px, tagY, 1, PALETTE.SWE_GOLD, 'center');
      } else if ((wf.giveUpTimer || 0) > 0) {
        // Confused / Winded Predator — player shook it off!
        drawPixelText(ctx, '?', px, tagY, 1, PALETTE.ICE_BLUE, 'center');
      } else if (wf.coilTimer > 0) {
        // Urgent Lunge Telegraph!
        drawPixelText(ctx, '!!', px, tagY - 2, 1, PALETTE.CRIMSON, 'center');
      } else if (wf.isBoss) {
        drawPixelText(ctx, 'HIIDTUUR', px, tagY - 2, 1, PALETTE.SWE_GOLD, 'center');
      } else if (wf.size > maxEatSize) {
        const nearAny = alivePlayers.some(p => Math.hypot(p.x - wf.x, p.y - wf.y) < 145);
        if (nearAny) {
          if (wf.size >= minPlayerSize * 1.85) {
            ctx.drawImage(jawIcon, Math.round(px - 4), Math.round(tagY));
          } else {
            drawPixelText(ctx, '!', px, tagY, 1, PALETTE.CORAL, 'center');
          }
        }
      }
    });

    // Render Players (1-3)
    players.forEach(p => {
      const px = Math.round(p.x - cx);
      const py = Math.round(p.y - cy);

      if (!p.alive) {
        ctx.strokeStyle = PALETTE.WHITE;
        ctx.strokeRect(px - 10.5, py - 10.5, 21, 21);
        ctx.strokeStyle = PALETTE.BLUE;
        ctx.strokeRect(px - 8.5, py - 8.5, 17, 17);
        const skull = getSpriteCanvas('ui_skull', UI_SPRITES.skull);
        ctx.drawImage(skull, px - 4, py - 4);
        drawPixelText(ctx, `${PLAYER_LABELS[p.index]} APPI!`, px, py - 20, 1, PALETTE.WHITE, 'center');
        if (p.reviveProgress > 0) {
          ctx.fillStyle = PALETTE.BLACK;
          ctx.fillRect(px - 12, py + 13, 24, 4);
          ctx.fillStyle = PALETTE.WHITE;
          ctx.fillRect(px - 11, py + 14, Math.round(22 * p.reviveProgress), 2);
        }
        return;
      }

      if (p.invuln > 0 && Math.floor(animClock * 16) % 2 === 0) return;

      const anim = Math.floor(animClock * (p.dashTimer > 0 ? 16 : 7)) % 2;
      const drawSize = p.size * (1 + p.chompAnim * 0.14);
      ctx.save();
      if (p.hidden) ctx.globalAlpha = 0.68;
      drawFishEntity(p.species.sprite, px, py, drawSize, p.facing, anim, p.skin.map, false);
      ctx.restore();

      const labelY = py - Math.round(drawSize * 0.34) - 9;
      if (p.hidden) {
        drawPixelText(ctx, 'PEIDUS', px, labelY, 1, PALETTE.MOSS_GREEN, 'center');
      } else if (!isMobileUI && (playerCount > 1 || run.bannerTimer > 0)) {
        drawPixelText(ctx, PLAYER_LABELS[p.index], px, labelY, 1, p.skin.badge, 'center');
      }

      if (p.dashCd > 0) {
        const ratio = 1 - p.dashCd / p.dashMaxCd;
        ctx.fillStyle = PALETTE.BLACK;
        ctx.fillRect(px - 7, py + Math.round(drawSize * 0.3) + 3, 14, 3);
        ctx.fillStyle = PALETTE.ICE_BLUE;
        ctx.fillRect(px - 6, py + Math.round(drawSize * 0.3) + 4, Math.round(12 * ratio), 1);
      }
    });

    shockwaves.forEach(sw => {
      ctx.strokeStyle = PALETTE.WHITE;
      ctx.beginPath();
      ctx.arc(Math.round(sw.x - cx), Math.round(sw.y - cy), Math.round(sw.r), 0, Math.PI * 2);
      ctx.stroke();
    });

    particles.forEach(pt => {
      ctx.fillStyle = pt.col;
      ctx.fillRect(Math.round(pt.x - cx), Math.round(pt.y - cy), pt.size, pt.size);
    });
    floatTexts.forEach(ft => {
      drawPixelText(ctx, ft.text, ft.x - cx, ft.y - cy, 1, ft.color, 'center');
    });

    // Deep Baltic Trench Darkness Vignette on Stages 4 & 5
    if ((run.stageIndex || 0) >= 3) {
      const darkAlpha = (run.stageIndex === 4) ? 0.24 : 0.14;
      ctx.fillStyle = `rgba(0, 0, 0, ${darkAlpha})`;
      ctx.fillRect(0, 0, VIEW_W, 32);
      ctx.fillRect(0, VIEW_H - 28, VIEW_W, 28);
      ctx.fillRect(0, 32, 24, VIEW_H - 60);
      ctx.fillRect(VIEW_W - 24, 32, 24, VIEW_H - 60);
    }

    renderHUD(zone);

    if ((isTouchDevice || isMobileUI) && playerCount === 1 && !showMapOverlay) {
      renderTouchControls();
    }

    if (showMapOverlay) {
      ctx.fillStyle = 'rgba(0, 5, 14, 0.90)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      drawPanel(8, 8, VIEW_W - 16, 24, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, `TEEKONNAKAART - ETAPP ${(run.stageIndex || 0) + 1}/5`, VIEW_W / 2, 17, 1, PALETTE.WHITE, 'center');
      drawBalticRouteGraph(false, 8, 36, VIEW_W - 16, VIEW_H - 72);
      drawPanel(12, VIEW_H - 32, VIEW_W - 24, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, isMobileUI ? 'PUUDUTA JÄTKAMISEKS' : '[TAB / TÜHIK] JÄTKA UJUMIST', VIEW_W / 2, VIEW_H - 23, 1, PALETTE.WHITE, 'center');
    }
  }

  // Puutetundlik juhtkang ja sööstunupp mobiilile (sunnitud rõhtpaigutus)
  function renderTouchControls() {
    const p1 = players[0];
    if (!p1) return;

    const jx = Math.round(touchJoy.active ? touchJoy.startX : 38);
    const jy = Math.round(touchJoy.active ? touchJoy.startY : VIEW_H - 38);
    const nx = Math.round(touchJoy.active ? touchJoy.curX : jx);
    const ny = Math.round(touchJoy.active ? touchJoy.curY : jy);

    ctx.save();
    ctx.globalAlpha = touchJoy.active ? 0.72 : 0.36;
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(jx - 24, jy - 24, 48, 48);
    ctx.strokeStyle = PALETTE.BLUE;
    ctx.lineWidth = 2;
    ctx.strokeRect(jx - 24, jy - 24, 48, 48);
    ctx.fillStyle = PALETTE.ICE_BLUE;
    ctx.fillRect(jx - 1, jy - 20, 2, 4);
    ctx.fillRect(jx - 1, jy + 16, 2, 4);
    ctx.fillRect(jx - 20, jy - 1, 4, 2);
    ctx.fillRect(jx + 16, jy - 1, 4, 2);

    ctx.fillStyle = PALETTE.BLUE;
    ctx.fillRect(nx - 9, ny - 9, 18, 18);
    ctx.strokeStyle = PALETTE.WHITE;
    ctx.lineWidth = 1;
    ctx.strokeRect(nx - 8.5, ny - 8.5, 17, 17);
    ctx.restore();

    const bw = 50;
    const bh = 42;
    const bx = VIEW_W - bw - 8;
    const by = VIEW_H - bh - 8;
    const dx = bx + bw / 2;
    const dy = by + bh / 2;
    const ready = p1.dashCd <= 0;
    const cdRatio = ready ? 1 : Math.max(0, 1 - p1.dashCd / p1.dashMaxCd);

    ctx.save();
    ctx.globalAlpha = touchJoy.dashHeld ? 0.92 : (ready ? 0.78 : 0.50);
    ctx.fillStyle = PALETTE.BLACK;
    ctx.fillRect(bx, by, bw, bh);
    const fillH = Math.round((bh - 4) * cdRatio);
    ctx.fillStyle = ready ? PALETTE.BLUE : PALETTE.DARK_NAVY;
    ctx.fillRect(bx + 2, by + bh - 2 - fillH, bw - 4, fillH);
    ctx.strokeStyle = ready ? PALETTE.WHITE : PALETTE.ICE_BLUE;
    ctx.lineWidth = ready ? 2 : 1;
    ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
    drawPixelText(ctx, 'SÖÖST', dx, dy - 3, 1, PALETTE.WHITE, 'center');
    ctx.restore();
  }

  function renderHUD(zone) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.86)';
    ctx.fillRect(0, 0, VIEW_W, 25);
    ctx.fillStyle = PALETTE.BLUE;
    ctx.fillRect(0, 24, VIEW_W, 1);

    const heartFull = getSpriteCanvas('ui_hfull', UI_SPRITES.heartFull);
    const heartEmpty = getSpriteCanvas('ui_hempty', UI_SPRITES.heartEmpty);
    const pearlIcon = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
    const boss = wildFish.find(f => f.isBoss);

    if (isMobileUI) {
      const p1 = players[0] || { size: 12, hp: 3, maxHp: 3 };
      drawPixelText(ctx, `${Math.round(p1.size)}SM`, 5, 3, 1, PALETTE.SWE_GOLD);
      const shownHearts = Math.min(6, p1.maxHp);
      for (let h = 0; h < shownHearts; h++) {
        ctx.drawImage(h < p1.hp ? heartFull : heartEmpty, 5 + h * 10, 13);
      }

      const midX = Math.round(VIEW_W * 0.50);
      const barW = Math.max(64, Math.min(110, VIEW_W - 140));
      const barX = Math.round(midX - barW / 2);
      if (zone.isBossWave && boss) {
        drawPixelText(ctx, 'HIIDTUUR - KAART', midX, 3, 1, PALETTE.SWE_GOLD, 'center');
        ctx.fillStyle = PALETTE.BLACK;
        ctx.fillRect(barX, 13, barW, 7);
        ctx.strokeStyle = PALETTE.WHITE;
        ctx.strokeRect(barX + 0.5, 13.5, barW - 1, 6);
        const hpRatio = Math.max(0, boss.hp / boss.maxHp);
        ctx.fillStyle = PALETTE.CRIMSON;
        ctx.fillRect(barX + 2, 15, Math.round((barW - 4) * hpRatio), 3);
      } else {
        const quota = zone.quota * (1 + run.loopCount * 0.50);
        const pct = Math.min(1, run.waveProgress / quota);
        drawPixelText(ctx, `ETAPP ${(run.stageIndex || 0) + 1}/5 - KAART`, midX, 3, 1, PALETTE.ICE_BLUE, 'center');
        ctx.fillStyle = PALETTE.BLACK;
        ctx.fillRect(barX, 13, barW, 7);
        ctx.strokeStyle = PALETTE.BLUE;
        ctx.strokeRect(barX + 0.5, 13.5, barW - 1, 6);
        ctx.fillStyle = PALETTE.WHITE;
        ctx.fillRect(barX + 2, 15, Math.round((barW - 4) * pct), 3);
      }

      ctx.drawImage(pearlIcon, VIEW_W - 56, 3);
      drawPixelText(ctx, `${saveData.pearls}`, VIEW_W - 44, 5, 1, PALETTE.WHITE);
      drawPanel(VIEW_W - 22, 3, 19, 19, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, 'X', VIEW_W - 12, 9, 1, PALETTE.WHITE, 'center');

      if (run.bannerTimer > 0) {
        const bw = Math.min(236, VIEW_W - 16);
        const bx = Math.round((VIEW_W - bw) / 2);
        drawPanel(bx, 32, bw, 36, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
        drawBalticFlag(ctx, zone.flagId || 'estonia', bx + 8, 38, 14, 10);
        drawPixelText(ctx, `${zone.est} (${zone.depth})`, VIEW_W / 2 + 6, 40, 1, PALETTE.WHITE, 'center');
        drawPixelText(ctx, `ETAPP ${(run.stageIndex || 0) + 1}/5   OHT: ${'*'.repeat(zone.danger)}`, VIEW_W / 2, 54, 1, PALETTE.SWE_GOLD, 'center');
      }
      return;
    }

    // Arvuti 1-3 mängija ülariba
    players.forEach((p, idx) => {
      const hx = 5 + idx * 92;
      drawPixelText(ctx, `${PLAYER_LABELS[idx]}:${Math.round(p.size)}SM`, hx, 3, 1, p.skin.badge);
      const shownHearts = Math.min(7, p.maxHp);
      for (let h = 0; h < shownHearts; h++) {
        ctx.drawImage(h < p.hp ? heartFull : heartEmpty, hx + h * 9, 13);
      }
    });

    const trackX = 280;
    drawPixelText(ctx, '[TAB]KAART', trackX + 22, 3, 1, PALETTE.SILVER, 'center');
    for (let st = 0; st < ROUTE_STAGES.length; st++) {
      const nx = trackX + st * 10;
      const ny = 14;
      if (st < ROUTE_STAGES.length - 1) {
        ctx.fillStyle = st < (run.stageIndex || 0) ? PALETTE.WHITE : PALETTE.DEEP_BLUE;
        ctx.fillRect(nx + 6, ny + 2, 4, 2);
      }
      if (st < (run.stageIndex || 0)) {
        ctx.fillStyle = PALETTE.BLUE;
        ctx.fillRect(nx, ny, 6, 6);
        ctx.fillStyle = PALETTE.WHITE;
        ctx.fillRect(nx + 2, ny + 2, 2, 2);
      } else if (st === (run.stageIndex || 0)) {
        ctx.fillStyle = Math.floor(animClock * 6) % 2 === 0 ? PALETTE.SWE_GOLD : PALETTE.WHITE;
        ctx.fillRect(nx, ny, 6, 6);
      } else {
        ctx.fillStyle = st === ROUTE_STAGES.length - 1 ? PALETTE.LAT_CARMINE : PALETTE.DARK_NAVY;
        ctx.fillRect(nx, ny, 6, 6);
      }
    }

    const barX = 338;
    const barW = 80;
    if (zone.isBossWave && boss) {
      drawPixelText(ctx, 'HIIDTUUR', barX + barW / 2, 3, 1, PALETTE.SWE_GOLD, 'center');
      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(barX, 13, barW, 7);
      ctx.strokeStyle = PALETTE.WHITE;
      ctx.strokeRect(barX + 0.5, 13.5, barW - 1, 6);
      const hpRatio = Math.max(0, boss.hp / boss.maxHp);
      ctx.fillStyle = PALETTE.CRIMSON;
      ctx.fillRect(barX + 2, 15, Math.round((barW - 4) * hpRatio), 3);
    } else {
      const quota = zone.quota * (1 + run.loopCount * 0.50) * (1 + (playerCount - 1) * 0.28);
      const pct = Math.min(1, run.waveProgress / quota);
      drawPixelText(ctx, `ETP ${(run.stageIndex || 0) + 1}/5 (${zone.depth})`, barX + barW / 2, 3, 1, PALETTE.ICE_BLUE, 'center');
      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(barX, 13, barW, 7);
      ctx.strokeStyle = PALETTE.BLUE;
      ctx.strokeRect(barX + 0.5, 13.5, barW - 1, 6);
      ctx.fillStyle = PALETTE.WHITE;
      ctx.fillRect(barX + 2, 15, Math.round((barW - 4) * pct), 3);
    }

    ctx.drawImage(pearlIcon, 422, 7);
    drawPixelText(ctx, `${saveData.pearls}`, 434, 9, 1, PALETTE.WHITE);

    if (run.bannerTimer > 0) {
      drawPanel(92, 40, 296, 44, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawBalticFlag(ctx, zone.flagId || 'estonia', 102, 52, 18, 13);
      drawBalticFlag(ctx, zone.flagId || 'estonia', 360, 52, 18, 13);
      drawPixelText(ctx, `ETAPP ${(run.stageIndex || 0) + 1}/5: ${zone.est}`, 240, 46, 1, PALETTE.WHITE, 'center');
      drawPixelText(ctx, `${zone.sub} (${zone.depth})`, 240, 58, 1, PALETTE.ICE_BLUE, 'center');
      drawPixelText(ctx, `OHT: ${'*'.repeat(zone.danger)}   [TAB] VAATA KAARTI`, 240, 70, 1, PALETTE.SWE_GOLD, 'center');
    }
  }

  function drawWrappedText(text, cx, startY, maxChars, lineH, col) {
    const words = String(text).split(' ');
    let line = '';
    let ly = startY;
    words.forEach(w => {
      if ((line + ' ' + w).trim().length > maxChars && line.length > 0) {
        drawPixelText(ctx, line.trim(), cx, ly, 1, col, 'center');
        ly += lineH;
        line = w;
      } else {
        line = (line + ' ' + w).trim();
      }
    });
    if (line) drawPixelText(ctx, line, cx, ly, 1, col, 'center');
  }

  // 5-etapiline Läänemere teekonnakaart (rõhtpaigutus)
  function drawBalticRouteGraph(interactive, gx = 12, gy = 36, gw = 456, gh = 126) {
    drawPanel(gx, gy, gw, gh, '#030A14', PALETTE.BLUE, PALETTE.DARK_NAVY);

    const bandCols = ['#002D5A', '#002347', '#001A36', '#001124', '#040812'];
    const bandW = Math.floor((gw - 6) / 5);
    for (let b = 0; b < 5; b++) {
      ctx.fillStyle = bandCols[b];
      ctx.fillRect(gx + 3 + b * bandW, gy + 3, bandW, gh - 6);
      if (!isMobileUI) {
        const stLabel = b === 4 ? 'SÜVIK 95M' : `ETAPP ${b + 1}`;
        drawPixelText(ctx, stLabel, gx + 3 + b * bandW + bandW / 2, gy + 6, 1, b === 4 ? PALETTE.CORAL : PALETTE.ICE_BLUE, 'center');
      }
    }

    const getPos = (st, nIdx) => {
      const count = ROUTE_STAGES[st].length;
      const fracStage = (st + 0.5) / ROUTE_STAGES.length;
      const fracBranch = count === 1 ? 0.5 : (count === 2 ? (nIdx === 0 ? 0.27 : 0.73) : (0.17 + nIdx * 0.33));
      return {
        x: Math.round(gx + 8 + fracStage * (gw - 16)),
        y: Math.round(gy + (isMobileUI ? 5 : 14) + fracBranch * (gh - (isMobileUI ? 10 : 20)))
      };
    };

    const visitedMap = {};
    (run.routeHistory || []).forEach(h => {
      visitedMap[`${h.stage}_${h.nodeIndex}`] = h;
    });
    const lastVisited = (run.routeHistory && run.routeHistory.length > 0)
      ? run.routeHistory[run.routeHistory.length - 1]
      : null;

    for (let st = 0; st < ROUTE_STAGES.length - 1; st++) {
      const nodes = ROUTE_STAGES[st];
      const nextNodes = ROUTE_STAGES[st + 1];
      nodes.forEach((nd, nIdx) => {
        const pFrom = getPos(st, nIdx);
        const fromVisited = !!visitedMap[`${st}_${nIdx}`];
        const isCurrentOrigin = lastVisited && lastVisited.stage === st && lastVisited.nodeIndex === nIdx;

        nd.next.forEach(targetIdx => {
          if (!nextNodes[targetIdx]) return;
          const pTo = getPos(st + 1, targetIdx);
          const toVisited = !!visitedMap[`${st + 1}_${targetIdx}`];
          const isTraveledEdge = fromVisited && toVisited;
          const isAvailableEdge = interactive
            && run.pendingStage === st + 1
            && isCurrentOrigin
            && (run.availableNodes || []).includes(targetIdx);

          ctx.save();
          if (isTraveledEdge) {
            ctx.strokeStyle = PALETTE.WHITE;
            ctx.lineWidth = 2;
          } else if (isAvailableEdge) {
            ctx.strokeStyle = Math.floor(animClock * 6) % 2 === 0 ? PALETTE.SWE_GOLD : PALETTE.BRIGHT_BLUE;
            ctx.lineWidth = 2;
          } else {
            ctx.strokeStyle = PALETTE.DEEP_BLUE;
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 3]);
          }
          ctx.beginPath();
          ctx.moveTo(pFrom.x, pFrom.y);
          ctx.lineTo(pTo.x, pTo.y);
          ctx.stroke();
          ctx.restore();
        });
      });
    }

    const jawIcon = getSpriteCanvas('ui_jaw', UI_SPRITES.dangerJaw);
    const compactNode = gh < 105;
    const nw = isMobileUI ? 54 : 58;
    const nh = compactNode ? 17 : 26;

    for (let st = 0; st < ROUTE_STAGES.length; st++) {
      ROUTE_STAGES[st].forEach((nd, nIdx) => {
        const pos = getPos(st, nIdx);
        const visited = !!visitedMap[`${st}_${nIdx}`];
        const isCurrentActive = !interactive && run.stageIndex === st && run.nodeIndex === nIdx;
        const availIdx = interactive && run.pendingStage === st ? (run.availableNodes || []).indexOf(nIdx) : -1;
        const isSelectable = availIdx !== -1;
        const isSelected = isSelectable && mapCursor === availIdx;

        const nx = Math.round(pos.x - nw / 2);
        const ny = Math.round(pos.y - nh / 2);

        let bg = PALETTE.BLACK;
        let outer = PALETTE.DEEP_BLUE;
        if (isSelected) {
          bg = PALETTE.BLUE;
          outer = Math.floor(animClock * 8) % 2 === 0 ? PALETTE.WHITE : PALETTE.SWE_GOLD;
        } else if (isSelectable) {
          bg = PALETTE.DARK_NAVY;
          outer = PALETTE.SWE_GOLD;
        } else if (isCurrentActive) {
          bg = PALETTE.BLUE;
          outer = PALETTE.SWE_GOLD;
        } else if (visited) {
          bg = '#002B52';
          outer = PALETTE.WHITE;
        } else if (nd.isBossWave) {
          bg = '#1A050A';
          outer = PALETTE.CRIMSON;
        }

        ctx.fillStyle = bg;
        ctx.fillRect(nx, ny, nw, nh);
        ctx.strokeStyle = outer;
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.strokeRect(nx + 0.5, ny + 0.5, nw - 1, nh - 1);

        drawBalticFlag(ctx, nd.flagId || 'estonia', nx + 3, compactNode ? ny + 5 : ny + 3, 9, 6);
        if (!compactNode) {
          drawPixelText(ctx, nd.depth, nx + nw - 2, ny + 3, 1, isSelected ? PALETTE.WHITE : PALETTE.ICE_BLUE, 'right');
        }

        const shortName = nd.est.split(' ')[0].slice(0, compactNode ? 6 : 8);
        drawPixelText(
          ctx,
          shortName,
          compactNode ? nx + 15 : pos.x,
          compactNode ? ny + 5 : ny + nh - 9,
          1,
          (isSelected || visited || isCurrentActive) ? PALETTE.WHITE : PALETTE.SILVER,
          compactNode ? 'left' : 'center'
        );

        if (nd.isBossWave && !compactNode) {
          ctx.drawImage(jawIcon, nx + 15, ny + 2);
        }

        if (isSelectable) {
          registerBtn(nx - 4, ny - 4, nw + 8, nh + 8, () => {
            if (mapCursor === availIdx) {
              window.audio.sfxSelect();
              startWaveNode(run.pendingStage, nIdx);
            } else {
              mapCursor = availIdx;
              window.audio.sfxClick();
            }
          });
        }
      });
    }
  }

  // Teekonna valimise ekraan
  function updateAndRenderMap() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const avail = run.availableNodes || [0];
    if (mapCursor >= avail.length) mapCursor = 0;

    if (consumeKey('ArrowUp', 'KeyW', 'ArrowLeft', 'KeyA')) {
      mapCursor = (mapCursor + avail.length - 1) % avail.length;
      window.audio.sfxClick();
    }
    if (consumeKey('ArrowDown', 'KeyS', 'ArrowRight', 'KeyD')) {
      mapCursor = (mapCursor + 1) % avail.length;
      window.audio.sfxClick();
    }
    if (consumeKey('Digit1') && avail.length >= 1) { mapCursor = 0; window.audio.sfxClick(); }
    if (consumeKey('Digit2') && avail.length >= 2) { mapCursor = 1; window.audio.sfxClick(); }
    if (consumeKey('Digit3') && avail.length >= 3) { mapCursor = 2; window.audio.sfxClick(); }

    const chosenNodeIdx = avail[mapCursor];
    const selectedZone = ROUTE_STAGES[run.pendingStage][chosenNodeIdx];

    if (isMobileUI) {
      drawPanel(6, 4, VIEW_W - 12, 20, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, `ETAPP ${run.pendingStage + 1}/5 - VALI TEEKOND`, VIEW_W / 2, 11, 1, PALETTE.WHITE, 'center');

      const infoH = 30;
      const btnH = 24;
      const graphH = VIEW_H - 28 - infoH - btnH - 8;
      drawBalticRouteGraph(true, 6, 26, VIEW_W - 12, graphH);

      const infoY = 26 + graphH + 2;
      drawPanel(6, infoY, VIEW_W - 12, infoH, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawBalticFlag(ctx, selectedZone.flagId || 'estonia', 12, infoY + 4, 14, 9);
      drawPixelText(ctx, `${selectedZone.est} (${selectedZone.depth})`, 30, infoY + 5, 1, PALETTE.SWE_GOLD);
      drawPixelText(ctx, `OHT:${'*'.repeat(selectedZone.danger)}`, VIEW_W - 12, infoY + 5, 1, PALETTE.CORAL, 'right');
      drawPixelText(ctx, selectedZone.bonusDesc, VIEW_W / 2, infoY + 18, 1, PALETTE.ICE_BLUE, 'center');

      const btnY = VIEW_H - btnH - 4;
      if (avail.length > 1) {
        const switchW = 74;
        drawPanel(6, btnY, switchW, btnH, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, 'VAHETA', 6 + switchW / 2, btnY + 9, 1, PALETTE.WHITE, 'center');
        registerBtn(6, btnY, switchW, btnH, () => {
          mapCursor = (mapCursor + 1) % avail.length;
          window.audio.sfxClick();
        });

        drawPanel(84, btnY, VIEW_W - 90, btnH, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, 'SUKELDU!', 84 + (VIEW_W - 90) / 2, btnY + 5, 2, PALETTE.WHITE, 'center');
        registerBtn(84, btnY, VIEW_W - 90, btnH, () => {
          window.audio.sfxSelect();
          startWaveNode(run.pendingStage, chosenNodeIdx);
        });
      } else {
        drawPanel(6, btnY, VIEW_W - 12, btnH, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, 'SUKELDU!', VIEW_W / 2, btnY + 5, 2, PALETTE.WHITE, 'center');
        registerBtn(6, btnY, VIEW_W - 12, btnH, () => {
          window.audio.sfxSelect();
          startWaveNode(run.pendingStage, chosenNodeIdx);
        });
      }
      return;
    }

    // Arvuti teekonnakaart
    drawPanel(12, 6, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 20, 11, 20, 5);
    const loopTxt = run.loopCount > 0 ? ` (RING +${run.loopCount})` : '';
    drawPixelText(ctx, `VALI LÄÄNEMERE TEEKOND - ETAPP ${run.pendingStage + 1}/5${loopTxt}`, VIEW_W / 2 + 6, 15, 1, PALETTE.WHITE, 'center');

    drawBalticRouteGraph(true, 12, 36, 456, 126);

    drawPanel(12, 166, 456, 62, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawBalticFlag(ctx, selectedZone.flagId || 'estonia', 22, 173, 18, 12);
    drawPixelText(ctx, `${selectedZone.est} (${selectedZone.sub}) - ${selectedZone.depth}`, 46, 174, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, `OHT:${'*'.repeat(selectedZone.danger)}`, 460, 174, 1, selectedZone.danger >= 4 ? PALETTE.CORAL : PALETTE.WHITE, 'right');

    const curStrength = Math.abs(selectedZone.currentX) >= 16 ? 'TUGEV' : (Math.abs(selectedZone.currentX) >= 9 ? 'KESKMINE' : 'VAIKNE');
    drawPixelText(ctx, `VETIKAD: ${selectedZone.groves} PUHMAST   HOOVUS: ${curStrength}   SIHT: ${selectedZone.quota} PKT`, 22, 191, 1, PALETTE.ICE_BLUE);
    drawPixelText(ctx, `OMADUS: ${selectedZone.bonusDesc}`, 22, 207, 1, PALETTE.WHITE);

    drawPanel(12, 233, 152, 28, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, avail.length > 1 ? `[^/V] ${avail.length} HARU` : '[ESC] KATKESTA', 88, 243, 1, PALETTE.SILVER, 'center');
    registerBtn(12, 233, 152, 28, () => {
      if (avail.length > 1) {
        mapCursor = (mapCursor + 1) % avail.length;
        window.audio.sfxClick();
      } else {
        state = 'title';
        window.audio.sfxClick();
      }
    });

    drawPanel(172, 233, 296, 28, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, `[TÜHIK / ENTER] SUKELDU: ${selectedZone.est}!`, 320, 243, 1, PALETTE.WHITE, 'center');
    registerBtn(172, 233, 296, 28, () => {
      window.audio.sfxSelect();
      startWaveNode(run.pendingStage, chosenNodeIdx);
    });

    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); return; }
    if (consumeKey('Space', 'Enter')) { window.audio.sfxSelect(); startWaveNode(run.pendingStage, chosenNodeIdx); }
  }

  // Avamenüü (100% eesti keeles)
  function updateAndRenderTitle() {
    uiButtons = [];

    const b1 = Math.round(VIEW_H * 0.40);
    const b2 = Math.round(VIEW_H * 0.34);
    ctx.fillStyle = PALETTE.DEEP_BLUE;
    ctx.fillRect(0, 0, VIEW_W, b1);
    ctx.fillStyle = PALETTE.DARK_NAVY;
    ctx.fillRect(0, b1, VIEW_W, b2);
    ctx.fillStyle = PALETTE.BLACK;
    ctx.fillRect(0, b1 + b2, VIEW_W, VIEW_H - b1 - b2);

    const showcase = ['herring', 'perch', 'flounder', 'garfish', 'cod', 'pike', 'salmon', 'stickleback'];
    for (let i = 0; i < showcase.length; i++) {
      const fx = ((animClock * (22 + (i % 4) * 9) + i * 72) % (VIEW_W + 80)) - 40;
      const fy = 26 + (i * 25) % Math.max(80, VIEW_H - 70);
      drawFishEntity(showcase[i], fx, fy, 20 + (i % 4) * 5, 1, Math.floor(animClock * 6 + i) % 2);
    }

    if (isMobileUI) {
      drawPanel(8, 6, VIEW_W - 16, 44, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawEstonianFlag(ctx, 18, 15, 22, 4);
      drawEstonianFlag(ctx, VIEW_W - 40, 15, 22, 4);
      drawPixelText(ctx, 'LÄÄNEMERI', VIEW_W / 2, 13, 2, PALETTE.WHITE, 'center', PALETTE.BLUE);
      drawPixelText(ctx, 'SÖÖ VÄIKSEMAID KALU JA KASVA SUUREKS!', VIEW_W / 2, 34, 1, PALETTE.ICE_BLUE, 'center');

      const mobItems = [
        { label: 'MÄNGI', action: () => { playerCount = 1; state = 'lobby'; window.audio.sfxSelect(); } },
        { label: 'PÜHAMU', action: () => { shrinePage = 0; state = 'shrine'; window.audio.sfxSelect(); } },
        { label: 'KALAD', action: () => { codexPage = 0; state = 'codex'; window.audio.sfxSelect(); } }
      ];

      const btnW = Math.min(220, VIEW_W - 24);
      const btnH = 26;
      const gap = 6;
      const startY = 56;

      mobItems.forEach((it, idx) => {
        const bx = Math.round((VIEW_W - btnW) / 2);
        const by = startY + idx * (btnH + gap);
        drawPanel(bx, by, btnW, btnH, idx === 0 ? PALETTE.BLUE : PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);
        drawPixelText(ctx, it.label, VIEW_W / 2, by + 6, 2, PALETTE.WHITE, 'center');
        registerBtn(bx, by, btnW, btnH, it.action);
      });

      drawPanel(8, VIEW_H - 28, VIEW_W - 16, 23, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.BLACK);
      const pearlSprite = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
      ctx.drawImage(pearlSprite, 15, VIEW_H - 21);
      drawPixelText(ctx, `${saveData.pearls} PÄRLIT   REKORD:${saveData.bestMass || 0}SM`, 28, VIEW_H - 19, 1, PALETTE.SWE_GOLD);
      drawPixelText(ctx, `HELI:${window.audio.muted ? 'MAAS' : 'SEES'}`, VIEW_W - 15, VIEW_H - 19, 1, PALETTE.ICE_BLUE, 'right');
      registerBtn(VIEW_W - 88, VIEW_H - 28, 80, 23, () => { window.audio.toggleMute(); });
      return;
    }

    // Arvuti avamenüü (1-3 mängijat)
    drawPanel(48, 16, 384, 76, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 62, 28, 30, 6);
    drawEstonianFlag(ctx, 388, 28, 30, 6);

    drawPixelText(ctx, 'LÄÄNEMERI', VIEW_W / 2, 26, 3, PALETTE.WHITE, 'center', PALETTE.BLUE);
    drawPixelText(ctx, 'EESTI PIKSLIKALA SEIKLUS (1-3 MÄNGIJAT)', VIEW_W / 2, 56, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, 'SÖÖ VÄIKSEMAID KALU * PEITU VETIKATESSE * SÖÖSTA SABASSE!', VIEW_W / 2, 71, 1, PALETTE.SWE_GOLD, 'center');

    const items = [
      { label: 'SUKELDU MÄNGIMA (1-3M)', action: () => { state = 'lobby'; window.audio.sfxSelect(); } },
      { label: `HÕBEVALGE PÜHAMU [${saveData.pearls} PÄRLIT]`, action: () => { state = 'shrine'; window.audio.sfxSelect(); } },
      { label: 'LÄÄNEMERE KALAD', action: () => { state = 'codex'; window.audio.sfxSelect(); } }
    ];

    if (consumeKey('ArrowUp', 'KeyW')) { titleCursor = (titleCursor + items.length - 1) % items.length; window.audio.sfxClick(); }
    if (consumeKey('ArrowDown', 'KeyS')) { titleCursor = (titleCursor + 1) % items.length; window.audio.sfxClick(); }
    if (consumeKey('Enter', 'Space')) { items[titleCursor].action(); }

    items.forEach((it, idx) => {
      const bx = 110;
      const by = 108 + idx * 34;
      const bw = 260;
      const bh = 26;
      const sel = idx === titleCursor;
      drawPanel(bx, by, bw, bh, sel ? PALETTE.BLUE : PALETTE.ABYSS, sel ? PALETTE.WHITE : PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, sel ? `> ${it.label} <` : it.label, VIEW_W / 2, by + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, by, bw, bh, () => {
        titleCursor = idx;
        it.action();
      });
    });

    drawPanel(20, 226, 440, 34, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.BLACK);
    const pearlSprite = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
    ctx.drawImage(pearlSprite, 29, 233);
    drawPixelText(ctx, `PÄRLID:${saveData.pearls}   REKORD:${saveData.bestMass || 0}SM   VÕIDUD:${saveData.victories || 0}`, 43, 235, 1, PALETTE.WHITE);
    drawPixelText(ctx, `[M] HELI:${window.audio.muted ? 'MAAS' : 'SEES'}   [C] PILT:${crtEnabled ? 'KINESKOOP' : 'PUHAS'}   HIIR VÕI KLAVIATUUR`, 43, 248, 1, PALETTE.ICE_BLUE);
    registerBtn(20, 226, 210, 34, () => { window.audio.toggleMute(); });
    registerBtn(230, 226, 230, 34, () => {
      crtEnabled = !crtEnabled;
      if (crtWrap) crtWrap.classList.toggle('crt-on', crtEnabled);
      window.audio.sfxClick();
    });
  }

  // Kala ja lipuvärvide valik (Mobiilis 1 mängija rõhtpaigutus; arvutis 1-3 mängijat)
  function updateAndRenderLobby() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (isMobileUI) {
      playerCount = 1;
      const spec = PLAYABLE_SPECIES[playerChoices[0]];
      const skin = BALTIC_SKINS[playerSkins[0] % BALTIC_SKINS.length];

      drawPanel(6, 5, VIEW_W - 12, 21, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, 'VALI OMA KALA JA LIPUVÄRVID', VIEW_W / 2, 12, 1, PALETTE.WHITE, 'center');

      const cardX = 6;
      const cardY = 29;
      const cardW = VIEW_W - 12;
      const cardH = VIEW_H - 62;
      drawPanel(cardX, cardY, cardW, cardH, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLUE);

      // Left half: animated fish + < > buttons; Right half: name, flag, stats!
      const fishCX = Math.round(cardX + cardW * 0.30);
      const fishCY = Math.round(cardY + cardH * 0.46);
      drawFishEntity(spec.sprite, fishCX, fishCY, 54, 1, Math.floor(animClock * 6) % 2, skin.map);

      drawPanel(cardX + 8, fishCY - 16, 28, 32, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, '<', cardX + 22, fishCY - 7, 2, PALETTE.WHITE, 'center');
      registerBtn(cardX + 6, fishCY - 18, 32, 36, () => {
        playerChoices[0] = (playerChoices[0] + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length;
        window.audio.sfxClick();
      });

      const rightArrowX = Math.round(cardX + cardW * 0.52);
      drawPanel(rightArrowX, fishCY - 16, 28, 32, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, '>', rightArrowX + 14, fishCY - 7, 2, PALETTE.WHITE, 'center');
      registerBtn(rightArrowX - 2, fishCY - 18, 32, 36, () => {
        playerChoices[0] = (playerChoices[0] + 1) % PLAYABLE_SPECIES.length;
        window.audio.sfxClick();
      });

      drawPixelText(ctx, spec.desc, VIEW_W / 2, cardY + cardH - 13, 1, PALETTE.SILVER, 'center');

      const infoCX = Math.round(cardX + cardW * 0.77);
      drawPixelText(ctx, spec.estName, infoCX, cardY + 12, 2, PALETTE.WHITE, 'center');
      drawPixelText(ctx, spec.subName, infoCX, cardY + 30, 1, PALETTE.ICE_BLUE, 'center');

      const flagBtnW = Math.min(138, Math.round(cardW * 0.40));
      const flagBtnX = Math.round(infoCX - flagBtnW / 2);
      const flagBtnY = cardY + 44;
      drawPanel(flagBtnX, flagBtnY, flagBtnW, 24, PALETTE.BLACK, PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawBalticFlag(ctx, skin.id, flagBtnX + 7, flagBtnY + 5, 18, 13);
      drawPixelText(ctx, `${skin.name} >`, flagBtnX + 31, flagBtnY + 9, 1, PALETTE.SWE_GOLD);
      registerBtn(flagBtnX, flagBtnY, flagBtnW, 24, () => {
        playerSkins[0] = (playerSkins[0] + 1) % BALTIC_SKINS.length;
        window.audio.sfxClick();
      });

      const spdTxt = `KIIRUS:${Math.round(spec.speedMult * 100)}%`;
      const jawTxt = `LÕUAD:${Math.round(spec.biteMult * 100)}%`;
      drawPixelText(ctx, `${spdTxt} ${jawTxt}`, infoCX, flagBtnY + 33, 1, PALETTE.ICE_BLUE, 'center');

      const botY = VIEW_H - 30;
      drawPanel(6, botY, 70, 25, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, 'TAGASI', 41, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, 70, 25, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(82, botY, VIEW_W - 88, 25, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, 'SUKELDU!', 82 + (VIEW_W - 88) / 2, botY + 5, 2, PALETTE.WHITE, 'center');
      registerBtn(82, botY, VIEW_W - 88, 25, () => { window.audio.sfxSelect(); startNewRun(); });
      return;
    }

    // Arvuti 1-3 mängija valik
    drawPanel(14, 8, 452, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 22, 13, 20, 5);
    drawPixelText(ctx, 'VALI MÄNGIJAD (1-3), KALA JA LÄÄNEMERE LIPUVÄRVID', VIEW_W / 2 + 6, 17, 1, PALETTE.WHITE, 'center');

    for (let n = 1; n <= 3; n++) {
      const bx = 102 + (n - 1) * 96;
      const by = 39;
      const active = playerCount === n;
      drawPanel(bx, by, 84, 19, active ? PALETTE.BLUE : PALETTE.BLACK, active ? PALETTE.WHITE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, `${n} MÄNGIJA${n > 1 ? 'T' : ''}`, bx + 42, by + 6, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, by, 84, 19, () => {
        playerCount = n;
        window.audio.sfxClick();
      });
    }

    if (consumeKey('Digit1')) { playerCount = 1; window.audio.sfxClick(); }
    if (consumeKey('Digit2')) { playerCount = 2; window.audio.sfxClick(); }
    if (consumeKey('Digit3')) { playerCount = 3; window.audio.sfxClick(); }
    if (consumeKey('KeyT')) { p3MouseMode = !p3MouseMode; window.audio.sfxClick(); }

    if (consumeKey('KeyA')) { playerChoices[0] = (playerChoices[0] + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
    if (consumeKey('KeyD')) { playerChoices[0] = (playerChoices[0] + 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
    if (consumeKey('KeyW')) { playerSkins[0] = (playerSkins[0] + 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
    if (consumeKey('KeyS')) { playerSkins[0] = (playerSkins[0] + BALTIC_SKINS.length - 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }

    if (playerCount >= 2) {
      if (consumeKey('ArrowLeft')) { playerChoices[1] = (playerChoices[1] + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
      if (consumeKey('ArrowRight')) { playerChoices[1] = (playerChoices[1] + 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
      if (consumeKey('ArrowUp')) { playerSkins[1] = (playerSkins[1] + 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
      if (consumeKey('ArrowDown')) { playerSkins[1] = (playerSkins[1] + BALTIC_SKINS.length - 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
    } else {
      if (consumeKey('ArrowLeft')) { playerChoices[0] = (playerChoices[0] + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
      if (consumeKey('ArrowRight')) { playerChoices[0] = (playerChoices[0] + 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
      if (consumeKey('ArrowUp')) { playerSkins[0] = (playerSkins[0] + 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
      if (consumeKey('ArrowDown')) { playerSkins[0] = (playerSkins[0] + BALTIC_SKINS.length - 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
    }

    if (playerCount >= 3) {
      if (consumeKey('KeyJ', 'Numpad4')) { playerChoices[2] = (playerChoices[2] + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
      if (consumeKey('KeyL', 'Numpad6')) { playerChoices[2] = (playerChoices[2] + 1) % PLAYABLE_SPECIES.length; window.audio.sfxClick(); }
      if (consumeKey('KeyI', 'Numpad8')) { playerSkins[2] = (playerSkins[2] + 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
      if (consumeKey('KeyK', 'Numpad5')) { playerSkins[2] = (playerSkins[2] + BALTIC_SKINS.length - 1) % BALTIC_SKINS.length; window.audio.sfxClick(); }
    }

    const controlsText = [
      'WASD + TÜHIK SÖÖST',
      'NOOLED + ENTER SÖÖST',
      p3MouseMode ? 'HIIR + KLÕPS SÖÖST' : 'IJKL + U/O SÖÖST'
    ];
    const cycleHint = [
      '[A/D] KALA [W/S] LIPP',
      '[</>] KALA [^/V] LIPP',
      '[J/L] KALA [I/K] LIPP'
    ];

    for (let i = 0; i < 3; i++) {
      const cardX = 14 + i * 152;
      const cardY = 63;
      const cardW = 148;
      const cardH = 162;
      const active = i < playerCount;

      drawPanel(cardX, cardY, cardW, cardH, active ? PALETTE.DARK_NAVY : PALETTE.BLACK, active ? PALETTE.WHITE : PALETTE.DEEP_BLUE, active ? PALETTE.BLUE : PALETTE.BLACK);

      if (!active) {
        drawPixelText(ctx, `MÄNGIJA ${i + 1}`, cardX + cardW / 2, cardY + 56, 1, PALETTE.DEEP_BLUE, 'center');
        drawPixelText(ctx, `VAJUTA [${i + 1}] VÕI KLÕPSA`, cardX + cardW / 2, cardY + 76, 1, PALETTE.ICE_BLUE, 'center');
        drawPixelText(ctx, 'LIITUMISEKS!', cardX + cardW / 2, cardY + 90, 1, PALETTE.ICE_BLUE, 'center');
        registerBtn(cardX, cardY, cardW, cardH, () => {
          playerCount = i + 1;
          window.audio.sfxSelect();
        });
      } else {
        const spec = PLAYABLE_SPECIES[playerChoices[i]];
        const skin = BALTIC_SKINS[playerSkins[i] % BALTIC_SKINS.length];

        drawPixelText(ctx, `MÄNGIJA ${i + 1}`, cardX + cardW / 2, cardY + 6, 1, skin.badge, 'center');
        drawPixelText(ctx, cycleHint[i], cardX + cardW / 2, cardY + 17, 1, PALETTE.SILVER, 'center');

        drawFishEntity(spec.sprite, cardX + cardW / 2, cardY + 46, 42, 1, Math.floor(animClock * 6) % 2, skin.map);

        drawPixelText(ctx, '<', cardX + 10, cardY + 40, 2, PALETTE.WHITE);
        drawPixelText(ctx, '>', cardX + cardW - 20, cardY + 40, 2, PALETTE.WHITE);
        registerBtn(cardX + 4, cardY + 28, 28, 34, () => {
          playerChoices[i] = (playerChoices[i] + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length;
          window.audio.sfxClick();
        });
        registerBtn(cardX + cardW - 32, cardY + 28, 28, 34, () => {
          playerChoices[i] = (playerChoices[i] + 1) % PLAYABLE_SPECIES.length;
          window.audio.sfxClick();
        });

        drawPixelText(ctx, `${spec.estName} - ${spec.subName}`, cardX + cardW / 2, cardY + 72, 1, PALETTE.WHITE, 'center');

        drawPanel(cardX + 8, cardY + 83, cardW - 16, 18, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
        drawBalticFlag(ctx, skin.id, cardX + 14, cardY + 87, 14, 10);
        drawPixelText(ctx, skin.name, cardX + 34, cardY + 89, 1, PALETTE.SWE_GOLD);
        registerBtn(cardX + 8, cardY + 83, cardW - 16, 18, () => {
          playerSkins[i] = (playerSkins[i] + 1) % BALTIC_SKINS.length;
          window.audio.sfxClick();
        });

        const spdTxt = `KIIR:${Math.round(spec.speedMult * 100)}%`;
        const jawTxt = `LÕUG:${Math.round(spec.biteMult * 100)}%`;
        drawPixelText(ctx, `${spdTxt} ${jawTxt} ELU:+${spec.hpBonus}`, cardX + cardW / 2, cardY + 107, 1, PALETTE.ICE_BLUE, 'center');
        drawPixelText(ctx, controlsText[i], cardX + cardW / 2, cardY + 123, 1, PALETTE.WHITE, 'center');

        if (i === 2) {
          drawPixelText(ctx, '[T] HIIR M3 JAOKS', cardX + cardW / 2, cardY + 139, 1, PALETTE.ICE_BLUE, 'center');
          registerBtn(cardX + 10, cardY + 135, cardW - 20, 16, () => {
            p3MouseMode = !p3MouseMode;
            window.audio.sfxClick();
          });
        }
      }
    }

    drawPanel(14, 233, 118, 27, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, '[ESC] TAGASI', 73, 243, 1, PALETTE.WHITE, 'center');
    registerBtn(14, 233, 118, 27, () => { state = 'title'; window.audio.sfxClick(); });

    drawPanel(144, 233, 322, 27, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, '[TÜHIK / ENTER] SUKELDU LÄÄNEMERRE!', 305, 243, 1, PALETTE.WHITE, 'center');
    registerBtn(144, 233, 322, 27, () => { window.audio.sfxSelect(); startNewRun(); });

    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); }
    if (consumeKey('Space', 'Enter')) { window.audio.sfxSelect(); startNewRun(); }
  }

  // Hõbevalge Pühamu — Püsivad uuendused (100% eesti keeles)
  function updateAndRenderShrine() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const pearlSprite = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
    const tryBuy = (idx) => {
      const upg = PERM_UPGRADES[idx];
      const lvl = getUpgradeLevel(upg.id);
      if (lvl >= upg.maxLevel) return;
      const cost = getUpgradeCost(upg);
      if (saveData.pearls >= cost) {
        saveData.pearls -= cost;
        saveData.upgrades[upg.id] = lvl + 1;
        writeSave();
        window.audio.sfxUpgrade();
      } else {
        window.audio.sfxHurt();
      }
    };

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, 'HÕBEVALGE PÜHAMU', 14, 13, 1, PALETTE.WHITE);
      ctx.drawImage(pearlSprite, VIEW_W - 76, 11);
      drawPixelText(ctx, `${saveData.pearls} PÄRLIT`, VIEW_W - 63, 13, 1, PALETTE.SWE_GOLD);

      const pageItems = PERM_UPGRADES.slice(shrinePage * 4, shrinePage * 4 + 4);
      const areaY = 31;
      const areaH = VIEW_H - 64;

      pageItems.forEach((upg, localIdx) => {
        const realIdx = shrinePage * 4 + localIdx;
        const col = localIdx % 2;
        const row = Math.floor(localIdx / 2);
        const bw = Math.floor((VIEW_W - 16) / 2);
        const bh = Math.floor((areaH - 4) / 2);
        const bx = 6 + col * (bw + 4);
        const by = areaY + row * (bh + 4);

        const lvl = getUpgradeLevel(upg.id);
        const maxed = lvl >= upg.maxLevel;
        const cost = getUpgradeCost(upg);
        const canAfford = !maxed && saveData.pearls >= cost;

        drawPanel(bx, by, bw, bh, canAfford ? PALETTE.DARK_NAVY : PALETTE.BLACK, canAfford ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
        drawPixelText(ctx, upg.est, bx + 6, by + 6, 1, PALETTE.WHITE);
        drawPixelText(ctx, upg.shortDesc, bx + 6, by + 18, 1, PALETTE.ICE_BLUE);

        const pipY = by + bh - 13;
        for (let r = 0; r < upg.maxLevel; r++) {
          ctx.fillStyle = r < lvl ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE;
          ctx.fillRect(bx + 6 + r * 11, pipY, 8, 6);
        }
        drawPixelText(ctx, maxed ? 'MAKS' : `HIND:${cost}`, bx + bw - 6, pipY, 1, maxed ? PALETTE.SILVER : (canAfford ? PALETTE.SWE_GOLD : PALETTE.BLUE), 'right');

        registerBtn(bx, by, bw, bh, () => { tryBuy(realIdx); });
      });

      const botY = VIEW_H - 29;
      const w3 = Math.floor((VIEW_W - 20) / 3);
      drawPanel(6, botY, w3, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, 'TAGASI', 6 + w3 / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, w3, 24, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + w3, botY, w3, 24, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, `LK ${shrinePage + 1}/2 >`, 10 + w3 + w3 / 2, botY + 9, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(10 + w3, botY, w3, 24, () => { shrinePage = (shrinePage + 1) % 2; window.audio.sfxClick(); });

      drawPanel(14 + w3 * 2, botY, VIEW_W - 20 - w3 * 2, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, 'MÄNGIMA', 14 + w3 * 2 + (VIEW_W - 20 - w3 * 2) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(14 + w3 * 2, botY, VIEW_W - 20 - w3 * 2, 24, () => { playerCount = 1; state = 'lobby'; window.audio.sfxSelect(); });
      return;
    }

    // Arvuti Pühamu
    drawPanel(12, 8, 456, 28, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 20, 14, 20, 5);
    drawPixelText(ctx, 'HÕBEVALGE PÜHAMU - PÜSIVAD VÕIMED', 48, 18, 1, PALETTE.WHITE);

    ctx.drawImage(pearlSprite, 372, 17);
    drawPixelText(ctx, `${saveData.pearls} PÄRLIT`, 386, 18, 1, PALETTE.ICE_BLUE);

    if (consumeKey('ArrowUp', 'KeyW')) { shrineCursor = (shrineCursor + 6) % 8; window.audio.sfxClick(); }
    if (consumeKey('ArrowDown', 'KeyS')) { shrineCursor = (shrineCursor + 2) % 8; window.audio.sfxClick(); }
    if (consumeKey('ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD')) {
      shrineCursor = shrineCursor % 2 === 0 ? shrineCursor + 1 : shrineCursor - 1;
      window.audio.sfxClick();
    }

    if (consumeKey('Enter', 'Space')) { tryBuy(shrineCursor); }
    if (consumeKey('Escape')) { confirmReset = false; state = 'title'; window.audio.sfxClick(); }

    PERM_UPGRADES.forEach((upg, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 12 + col * 230;
      const by = 42 + row * 46;
      const bw = 226;
      const bh = 42;
      const lvl = getUpgradeLevel(upg.id);
      const maxed = lvl >= upg.maxLevel;
      const cost = getUpgradeCost(upg);
      const canAfford = !maxed && saveData.pearls >= cost;
      const sel = idx === shrineCursor;

      drawPanel(
        bx, by, bw, bh,
        sel ? PALETTE.DARK_NAVY : PALETTE.BLACK,
        sel ? PALETTE.WHITE : (canAfford ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE),
        sel ? PALETTE.BLUE : PALETTE.BLACK
      );

      drawPixelText(ctx, upg.est, bx + 7, by + 6, 1, PALETTE.WHITE);
      drawPixelText(ctx, upg.desc, bx + 7, by + 17, 1, PALETTE.ICE_BLUE);

      for (let r = 0; r < upg.maxLevel; r++) {
        ctx.fillStyle = r < lvl ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE;
        ctx.fillRect(bx + 7 + r * 11, by + 29, 8, 6);
      }

      const costLabel = maxed ? 'MAKSIMUM' : `HIND:${cost}`;
      drawPixelText(ctx, costLabel, bx + bw - 8, by + 29, 1, maxed ? PALETTE.SILVER : (canAfford ? PALETTE.SWE_GOLD : PALETTE.BLUE), 'right');

      registerBtn(bx, by, bw, bh, () => {
        shrineCursor = idx;
        tryBuy(idx);
      });
    });

    drawPanel(12, 232, 128, 28, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, '[ESC] PEAMENÜÜ', 76, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(12, 232, 128, 28, () => { confirmReset = false; state = 'title'; window.audio.sfxClick(); });

    drawPanel(148, 232, 198, 28, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, 'SUKELDU MÄNGIMA >', 247, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(148, 232, 198, 28, () => { confirmReset = false; state = 'lobby'; window.audio.sfxSelect(); });

    drawPanel(354, 232, 114, 28, PALETTE.BLACK, PALETTE.DEEP_BLUE, PALETTE.BLACK);
    drawPixelText(ctx, confirmReset ? 'KINDEL? KLÕPSA!' : 'NULLI SEIS', 411, 242, 1, confirmReset ? PALETTE.CRIMSON : PALETTE.SILVER, 'center');
    registerBtn(354, 232, 114, 28, () => {
      if (!confirmReset) {
        confirmReset = true;
        window.audio.sfxClick();
      } else {
        localStorage.removeItem(SAVE_KEY);
        saveData = loadSave();
        confirmReset = false;
        window.audio.sfxDeath();
      }
    });
  }

  // Läänemere kalade välimääraja (100% eesti keeles)
  function updateAndRenderCodex() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, `LÄÄNEMERE KALAD (${codexPage + 1}/3)`, VIEW_W / 2, 13, 1, PALETTE.WHITE, 'center');

      const slice = WILD_SPECIES.slice(codexPage * 4, codexPage * 4 + 4);
      const areaY = 31;
      const areaH = VIEW_H - 64;

      slice.forEach((sp, localIdx) => {
        const col = localIdx % 2;
        const row = Math.floor(localIdx / 2);
        const bw = Math.floor((VIEW_W - 16) / 2);
        const bh = Math.floor((areaH - 4) / 2);
        const bx = 6 + col * (bw + 4);
        const by = areaY + row * (bh + 4);
        const known = !!saveData.discovered[sp.id];

        drawPanel(bx, by, bw, bh, PALETTE.BLACK, known ? PALETTE.BLUE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
        drawFishEntity(sp.sprite, bx + 28, by + Math.round(bh / 2), 34, 1, Math.floor(animClock * 5) % 2, null, false);
        drawPixelText(ctx, known ? sp.estName : '???', bx + 56, by + 7, 1, PALETTE.WHITE);
        drawPixelText(ctx, known ? sp.roleName : 'AVASTAMATA', bx + 56, by + 19, 1, PALETTE.ICE_BLUE);
        drawBalticFlag(ctx, sp.flagId, bx + 56, by + 31, 12, 8);
        drawPixelText(ctx, `${sp.minSize}-${sp.maxSize}SM`, bx + 73, by + 32, 1, PALETTE.SWE_GOLD);
      });

      const botY = VIEW_H - 29;
      const halfW = Math.floor((VIEW_W - 16) / 2);
      drawPanel(6, botY, halfW, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, 'TAGASI', 6 + halfW / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, halfW, 24, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + halfW, botY, VIEW_W - 16 - halfW, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, 'JÄRGMINE LK >', 10 + halfW + (VIEW_W - 16 - halfW) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(10 + halfW, botY, VIEW_W - 16 - halfW, 24, () => { codexPage = (codexPage + 1) % 3; window.audio.sfxClick(); });
      return;
    }

    // Arvuti kalade välimääraja
    drawPanel(12, 8, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 20, 13, 20, 5);
    drawPixelText(ctx, 'LÄÄNEMERE KALAD - LIIKIDE VÄLIMÄÄRAJA', VIEW_W / 2 + 6, 17, 1, PALETTE.WHITE, 'center');

    WILD_SPECIES.forEach((sp, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const bx = 12 + col * 154;
      const by = 40 + row * 47;
      const bw = 148;
      const bh = 43;
      const known = !!saveData.discovered[sp.id];

      drawPanel(bx, by, bw, bh, PALETTE.BLACK, known ? PALETTE.BLUE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
      drawFishEntity(sp.sprite, bx + 26, by + 22, Math.min(34, 15 + idx * 1.9), 1, Math.floor(animClock * 5) % 2, null, false);
      drawPixelText(ctx, known ? sp.estName : '???', bx + 51, by + 6, 1, PALETTE.WHITE);
      drawPixelText(ctx, known ? sp.roleName : 'AVASTAMATA', bx + 51, by + 17, 1, PALETTE.ICE_BLUE);
      drawBalticFlag(ctx, sp.flagId, bx + 51, by + 28, 11, 7);
      drawPixelText(ctx, `${sp.minSize}-${sp.maxSize}SM`, bx + 66, by + 28, 1, PALETTE.SWE_GOLD);
    });

    drawPanel(160, 234, 160, 26, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, '[ESC / KLÕPS] TAGASI', VIEW_W / 2, 244, 1, PALETTE.WHITE, 'center');
    registerBtn(160, 234, 160, 26, () => { state = 'title'; window.audio.sfxClick(); });
    if (consumeKey('Escape', 'Enter', 'Space')) { state = 'title'; window.audio.sfxClick(); }
  }

  // Etappidevaheline mutatsiooni valik (100% eesti keeles)
  function updateAndRenderDraft() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const pickMutation = (idx) => {
      const mut = draftChoices[idx];
      mut.apply(run, players);
      window.audio.sfxUpgrade();
      const curZone = getCurrentZone();
      openRouteMap((run.stageIndex || 0) + 1, curZone.next && curZone.next.length ? curZone.next : [0]);
    };

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, `ETAPP ${(run.stageIndex || 0) + 1}/5 LÄBITUD! VALI MUTATSIOON`, VIEW_W / 2, 13, 1, PALETTE.WHITE, 'center');

      const areaY = 32;
      const areaH = VIEW_H - 38;
      const cw = Math.floor((VIEW_W - 20) / 3);

      draftChoices.forEach((mut, idx) => {
        const cx = 6 + idx * (cw + 4);
        const cy = areaY;
        drawPanel(cx, cy, cw, areaH, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLUE);
        drawPixelText(ctx, mut.est, cx + cw / 2, cy + 12, 1, PALETTE.SWE_GOLD, 'center');
        drawWrappedText(mut.desc, cx + cw / 2, cy + 34, Math.max(14, Math.floor((cw - 10) / 6)), 12, PALETTE.WHITE);
        drawPixelText(ctx, 'PUUDUTA', cx + cw / 2, cy + areaH - 16, 1, PALETTE.ICE_BLUE, 'center');
        registerBtn(cx, cy, cw, areaH, () => { pickMutation(idx); });
      });
      return;
    }

    // Arvuti mutatsioonivalik
    drawPanel(30, 14, 420, 34, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 40, 22, 22, 5);
    drawPixelText(ctx, `ETAPP ${(run.stageIndex || 0) + 1}/5 LÄBITUD! VALI MUTATSIOON`, VIEW_W / 2, 22, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, 'JÄRGMISEKS: VALI TEEKOND LÄÄNEMERE KAARDIL', VIEW_W / 2, 35, 1, PALETTE.ICE_BLUE, 'center');

    if (consumeKey('ArrowLeft', 'KeyA')) { draftCursor = (draftCursor + 2) % 3; window.audio.sfxClick(); }
    if (consumeKey('ArrowRight', 'KeyD')) { draftCursor = (draftCursor + 1) % 3; window.audio.sfxClick(); }
    if (consumeKey('Enter', 'Space')) { pickMutation(draftCursor); return; }

    draftChoices.forEach((mut, idx) => {
      const cx = 18 + idx * 150;
      const cy = 62;
      const cw = 144;
      const ch = 158;
      const sel = idx === draftCursor;

      drawPanel(cx, cy, cw, ch, sel ? PALETTE.BLUE : PALETTE.BLACK, sel ? PALETTE.WHITE : PALETTE.BLUE, PALETTE.DARK_NAVY);
      drawPixelText(ctx, `[VALIK ${idx + 1}]`, cx + cw / 2, cy + 14, 1, PALETTE.ICE_BLUE, 'center');
      drawPixelText(ctx, mut.est, cx + cw / 2, cy + 40, 1, PALETTE.SWE_GOLD, 'center');
      drawWrappedText(mut.desc, cx + cw / 2, cy + 72, 18, 12, PALETTE.OFF_WHITE);

      drawPixelText(ctx, sel ? '> VALI <' : 'KLÕPSA', cx + cw / 2, cy + 138, 1, PALETTE.WHITE, 'center');
      registerBtn(cx, cy, cw, ch, () => {
        draftCursor = idx;
        pickMutation(idx);
      });
    });

    if (consumeKey('Digit1')) pickMutation(0);
    if (consumeKey('Digit2')) pickMutation(1);
    if (consumeKey('Digit3')) pickMutation(2);
  }

  // Mängu lõpu ja võidu ekraan (100% eesti keeles)
  function updateAndRenderEndScreen(isVictory) {
    uiButtons = [];
    ctx.fillStyle = PALETTE.BLACK;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const maxPlayerSize = Math.round(Math.max(...players.map(p => p.size)));

    if (isMobileUI) {
      drawPanel(8, 6, VIEW_W - 16, VIEW_H - 12, PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);
      drawEstonianFlag(ctx, 18, 14, 22, 4);
      drawEstonianFlag(ctx, VIEW_W - 40, 14, 22, 4);
      drawPixelText(ctx, isVictory ? 'VÕIT! LÄÄNEMERE VALITSEJA!' : 'MÄNG LÄBI!', VIEW_W / 2, 14, 2, isVictory ? PALETTE.SWE_GOLD : PALETTE.WHITE, 'center', PALETTE.BLUE);

      drawPixelText(ctx, `ETAPP: ${(run.stageIndex || 0) + 1}/5   KALU SÖÖDUD: ${run.fishEaten}`, VIEW_W / 2, 46, 1, PALETTE.WHITE, 'center');
      drawPixelText(ctx, `SUURUS: ${maxPlayerSize} SM   PÄRLID: +${run.pearlsEarned} (PANK: ${saveData.pearls})`, VIEW_W / 2, 62, 1, PALETTE.SWE_GOLD, 'center');

      const bw = Math.min(260, VIEW_W - 32);
      const bx = Math.round((VIEW_W - bw) / 2);
      drawPanel(bx, 86, bw, 28, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, isVictory ? 'JÄTKA LÕPMATUSSE+' : 'AVA PÜHAMU', VIEW_W / 2, 96, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, 86, bw, 28, () => {
        if (isVictory) openDraftScreen();
        else { shrinePage = 0; state = 'shrine'; window.audio.sfxSelect(); }
      });

      const half = Math.floor((bw - 8) / 2);
      drawPanel(bx, 122, half, 26, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, 'UUESTI', bx + half / 2, 131, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, 122, half, 26, () => { window.audio.sfxSelect(); startNewRun(); });

      drawPanel(bx + half + 8, 122, bw - half - 8, 26, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, 'PEAMENÜÜ', bx + half + 8 + (bw - half - 8) / 2, 131, 1, PALETTE.WHITE, 'center');
      registerBtn(bx + half + 8, 122, bw - half - 8, 26, () => { state = 'title'; window.audio.sfxClick(); });
      return;
    }

    // Arvuti lõpuekraan
    drawPanel(56, 22, 368, 226, PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);
    drawEstonianFlag(ctx, 72, 34, 30, 6);
    drawEstonianFlag(ctx, 378, 34, 30, 6);

    drawPixelText(ctx, isVictory ? 'VÕIT! MERE VALITSEJA!' : 'LANGESID SÜGAVIKUS', VIEW_W / 2, 36, 2, isVictory ? PALETTE.SWE_GOLD : PALETTE.WHITE, 'center', PALETTE.BLUE);
    drawPixelText(ctx, isVictory ? 'ALISTASID LÄÄNEMERE HIIDTUURA!' : 'SINU PÄRLID ON PÜHAMUS ALLES!', VIEW_W / 2, 62, 1, PALETTE.ICE_BLUE, 'center');

    drawPixelText(ctx, `JÕUDSID ETAPINI: ${run.waveIndex + 1}`, VIEW_W / 2, 88, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, `SÖÖDUD KALU: ${run.fishEaten}`, VIEW_W / 2, 104, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, `SUURIM PIKKUS: ${maxPlayerSize} SM`, VIEW_W / 2, 120, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, `TEENITUD PÄRLID: +${run.pearlsEarned} (PANK: ${saveData.pearls})`, VIEW_W / 2, 136, 1, PALETTE.SWE_GOLD, 'center');

    if (isVictory) {
      drawPanel(82, 162, 316, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, '[TÜHIK] JÄTKA LÕPUTUSSE SÜGAVIKKU+', VIEW_W / 2, 171, 1, PALETTE.WHITE, 'center');
      registerBtn(82, 162, 316, 24, () => { openDraftScreen(); });
      if (consumeKey('Space', 'Enter')) { openDraftScreen(); return; }
    } else {
      drawPanel(82, 162, 316, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, '[TÜHIK] KÜLASTA HÕBEVALGET PÜHAMUT', VIEW_W / 2, 171, 1, PALETTE.WHITE, 'center');
      registerBtn(82, 162, 316, 24, () => { state = 'shrine'; window.audio.sfxSelect(); });
      if (consumeKey('Space', 'Enter')) { state = 'shrine'; window.audio.sfxSelect(); return; }
    }

    drawPanel(82, 194, 152, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, '[R] UUS KATSE', 158, 203, 1, PALETTE.WHITE, 'center');
    registerBtn(82, 194, 152, 24, () => { window.audio.sfxSelect(); startNewRun(); });

    drawPanel(246, 194, 152, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, '[ESC] PEAMENÜÜ', 322, 203, 1, PALETTE.WHITE, 'center');
    registerBtn(246, 194, 152, 24, () => { state = 'title'; window.audio.sfxClick(); });

    if (consumeKey('KeyR')) { window.audio.sfxSelect(); startNewRun(); }
    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); }
  }

  syncViewport();

  // Main Frame Loop
  let lastTime = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    animClock += dt;

    if (state === 'playing') {
      updatePlaying(dt);
      renderPlaying();
    } else if (state === 'title') {
      updateAndRenderTitle();
    } else if (state === 'lobby') {
      updateAndRenderLobby();
    } else if (state === 'shrine') {
      updateAndRenderShrine();
    } else if (state === 'codex') {
      updateAndRenderCodex();
    } else if (state === 'map') {
      updateAndRenderMap();
    } else if (state === 'draft') {
      updateAndRenderDraft();
    } else if (state === 'gameover') {
      updateAndRenderEndScreen(false);
    } else if (state === 'victory') {
      updateAndRenderEndScreen(true);
    }

    if (mouse.clicked && state !== 'playing') {
      for (const btn of uiButtons) {
        if (pointInRect(mouse.x, mouse.y, btn)) {
          mouse.clicked = false;
          btn.onClick();
          break;
        }
      }
      mouse.clicked = false;
    }

    for (const k in justPressed) {
      justPressed[k] = false;
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
