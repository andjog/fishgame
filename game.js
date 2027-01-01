// KALAMÄNG: PIKSLIKALA ROGUELITE SEIKLUS (LÄÄNEMERI -> PÕHJAMERI -> ATLANDI OOKEAN)

(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  let VIEW_W = 480;
  let VIEW_H = 270;
  const WORLD_W = 1400;
  const WORLD_H = 820;
  const crtWrap = document.getElementById('crt-wrapper');

  const SAVE_KEY = 'kalamang_save_v1';
  const LEGACY_SAVE_KEY = 'laanemeri_baltic_roguelite_v2';
  const RUN_SAVE_KEY = 'kalamang_active_run_v1';
  const GAME_VERSION = 'V0.7.1';

  // Safe GA4 Cookieless Event Helper (no-op if offline or blocked by ad blockers)
  function track(eventName, params = {}) {
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', eventName, { app_version: GAME_VERSION, ...params });
      }
    } catch (_) {}
  }

  // Spoiler-free bilingual Patch Notes (beta versioning, newest first)
  const PATCH_NOTES = [
    {
      version: 'V0.7.1',
      title: '24 ACHIEVEMENTS (10 NEW TROPHIES)',
      etTitle: '24 SAAVUTUST (10 UUT TROFEED)',
      items: [
        'EXTENDED EAT, SIZE & TAIL-BITE LADDERS',
        'ADDED FULL CODEX & PALETTE TROPHIES',
        'ADDED ENDLESS DEEP+ & SHRINE TROPHIES',
        'ADDED HERRING HERO & ALL-BOSS SWALLOW'
      ],
      etItems: [
        'LAIENDATUD SÖÖMISE, SUURUSE & SABA TASUMED',
        'KÕIGI KALADE, VÄRVIDE & KOODEKSI TROFEED',
        'LÕPMATU SÜGAVIKU & PÜHAMU SAAVUTUSED',
        'RÄIME KANGELANE & KÕIGI BOSSIDE NEELAMINE'
      ]
    },
    {
      version: 'V0.7',
      title: 'SYNC FIX, ENDLESS+, BALANCE & ACHIEV.',
      etTitle: 'SÜNK, LÕPMATU+, TASAKAAL & SAAVUTUSED',
      items: [
        'LIVE CROSS-DEVICE CLOUD SYNC FIX',
        'SINGLE-STAGE UNCAPPED ENDLESS DEEP+',
        'ANTI-SNOWBALL STAGE GROWTH CURVE',
        '2 NEW ACHIEVEMENTS (NO PEARL CLUTTER)'
      ],
      etItems: [
        'PARANDATUD REAALAJAS PILVESÜNK',
        'ÜHE ETAPI PIIRAMATU LÕPMATU SÜGAVIK+',
        'TASAKAALUSTATUD ALGUSE KASVUKÕVER',
        '2 UUT SAAVUTUST (ILMA PÄRLIBOONUSETA)'
      ]
    },
    {
      version: 'V0.6.3',
      title: 'UNIFIED DESKTOP MENU & BETA BANNER',
      etTitle: 'ÜHTNE ARVUTIMENÜÜ & BEETASILT',
      items: [
        'MATCHED DESKTOP TITLE TO MOBILE 2X2 GRID',
        'ADDED CORNER BETA BANNER TO TITLE BAR',
        'FULL 2D ARROW NAVIGATION ON TITLE MENU',
        'TOP 10 & CLOUD TILE IN MAIN MENU GRID'
      ],
      etItems: [
        'ARVUTI AVAMENÜÜ ÜHTLUSTATUD 2X2 PAIGUTUSEKS',
        'LISATUD BEETASILT PEALKIRJARIBA NURKA',
        '2D NOOLTEGA LIIKUMINE KOGU AVAMENÜÜS',
        'EDETABEL & PILV NÜÜD PEAMENÜÜ RUUDUSTIKUS'
      ]
    },
    {
      version: 'V0.6.2',
      title: 'CLEANER MOBILE MENU & PLAY LOBBY',
      etTitle: 'SELGE MOBIILIMENÜÜ & MÄNGUVALIK',
      items: [
        'CLEAN MOBILE TITLE WITH BIG PLAY BTN',
        'ONLINE (2-4P) MOVED UNDER PLAY LOBBY',
        'CHOOSE FISH ONCE IN LOBBY FOR ALL MODES',
        'STREAMLINED HOST / JOIN ONLINE FLOW'
      ],
      etItems: [
        'PUHTAM MOBIILIMENÜÜ SUURE MÄNGINUPUGA',
        'VÕRGUMÄNG (2-4M) NÜÜD MÄNGI ALL',
        'KALA VALIK TOIMUB ÜHES KOHAS FUOJEES',
        'LIHTSAM RUUMI LOOMISE JA LIITUMISE VOOG'
      ]
    },
    {
      version: 'V0.6.1',
      title: 'BOSS GROWTH & SIZE CAP BALANCE',
      etTitle: 'BOSSI KASVU & SUURUSPIIRI TASAKAAL',
      items: [
        'CAPPED WILD FISH GROWTH IN BOSS WAVES',
        'FEWER DISTRACTION FISH IN BOSS ARENAS',
        'SEA SIZE CAPS: 76 / 99 / 124 CM',
        'SMOOTHER HIGH-SIZE GROWTH CURVE'
      ],
      etItems: [
        'PIIRATUD KASV BOSSI ETAPPIDE AJAL',
        'VÄHEM KÕRVALKALU BOSSI AREENIDEL',
        'MEREDE SUURUSPIIRID: 76 / 99 / 124 CM',
        'ÜHTLASEM SUURE KALA KASVUKÕVER'
      ]
    },
    {
      version: 'V0.6',
      title: 'ONLINE MULTIPLAYER (2-4P)',
      etTitle: 'VÕRGUMÄNG (2-4 MÄNGIJAT)',
      items: [
        'P2P ONLINE ROOMS (2-4 PLAYERS)',
        'CO-OP 3-SEA ADVENTURE & PVP ARENA',
        '4-LETTER ROOM CODES & INVITE LINKS',
        'OWN CAMERA & OFF-SCREEN POINTERS'
      ],
      etItems: [
        'P2P VÕRGURUUMID (2-4 MÄNGIJAT)',
        'KOOSTÖÖ 3 MERD & PVP AREENIREŽIIM',
        '4-TÄHELISED RUUMIKOODID & KUTSELINK',
        'OMA KAAMERA & KAASLASTE NOOLED'
      ]
    },
    {
      version: 'V0.5',
      title: 'CLOUD SAVES & GLOBAL TOP 10',
      etTitle: 'PILVESALVESTUS & TOP 10 EDETABEL',
      items: [
        'GOOGLE SIGN-IN & CROSS-DEVICE SAVES',
        'GLOBAL TOP 10 LEADERBOARD [T]',
        'CUSTOM ARCADE TAG & ANTI-CHEAT',
        'FASTER CLOUDFLARE HOSTING & CACHING'
      ],
      etItems: [
        'GOOGLE SISSELOGIMINE & PILVESALVESTUS',
        'ÜLEMAAILMNE TOP 10 EDETABEL [T]',
        'OMA EDETABELI NIMI & PETTUSEKAITSE',
        'KIIREM CLOUDFLARE MAJUTUS & VAHEMÄLU'
      ]
    },
    {
      version: 'V0.4',
      title: 'TUTORIAL, MUSIC, ARROWS & BALANCE',
      etTitle: 'JUHEND, MUUSIKA, NOOLED & TASAKAAL',
      items: [
        'FIRST-RUN TUTORIAL & HELP SCREEN [H]',
        'ARROW-KEY NAVIGATION IN ALL MENUS',
        'MULTI-SECTION EVOLVING SEA MUSIC',
        'NATURAL PREDATOR CAPS & BALTIC S4 FIX'
      ],
      etItems: [
        'ESMAKÄIVITUSE JUHEND & ABIEKRAAN [H]',
        'NOOLTEGA LIIKUMINE KÕIGIS MENÜÜDES',
        'MITMEOSALINE MUUTUV TAUSTAMUUSIKA',
        'LOODUSLIKUD KISKJA PIIRID & LÄÄNEMERI 4'
      ]
    },
    {
      version: 'V0.3',
      title: 'PAUSE, RESUME & TRANSITIONS',
      etTitle: 'PAUS, JÄTKAMINE & ÜLEMINEKUD',
      items: [
        'TOP-RIGHT PAUSE BUTTON & PAUSE MENU',
        'RESUME PAUSED RUN AFTER TAB CLOSE',
        '2S IN-WORLD END & STAGE TRANSITIONS',
        'PERCH UNLOCK LOWERED TO 50 EATEN'
      ],
      etItems: [
        'ÜLAL PAREMAL PAUSINUPP JA MENÜÜ',
        'PAUSIL MÄNGU JÄTKAMINE PEALE SULGEMIST',
        '2S KAARDIVAADE ENNE LÕPU- JA ETAPIMENÜÜD',
        'AHVENA AVAMINE ALANDATUD 50 KALANI'
      ]
    },
    {
      version: 'V0.2',
      title: 'ENGLISH, DASH LOCK & UNLOCKS',
      etTitle: 'INGLISE KEEL, SÖÖST & AVAMISED',
      items: [
        'ENGLISH DEFAULT + ESTONIAN TOGGLE [L]',
        'LOCKED FISH DIRECTION DURING DASH',
        'MILESTONE EAT COUNTS FOR NEW FISH',
        'FIXED STARTUP BLANK-SCREEN BUG'
      ],
      etItems: [
        'INGLISE KEEL VAIKIMISI + EESTI KEEL [L]',
        'KALA EI MUUDA SÖÖSTU AJAL SUUNDA',
        'UUTE KALADE AVAMINE SÖÖMISE ARVU JÄRGI',
        'PARANDATUD KÄIVITUSE TÜHJA EKRAANI VIGA'
      ]
    },
    {
      version: 'V0.1',
      title: '3 SEAS, ACHIEVEMENTS & COLORS',
      etTitle: '3 MERD, SAAVUTUSED & VÄRVID',
      items: [
        'ADDED NORTH SEA & ATLANTIC LEVELS',
        'NEW REGIONAL FISH & 2 NEW BOSSES',
        '12 ACHIEVEMENTS + 8 OCEAN PALETTES',
        'SWALLOW OUTGROWN BOSSES IN ONE BITE'
      ],
      etItems: [
        'LISATUD PÕHJAMERE JA ATLANDI TASEMED',
        'UUS PIIRKONNA KALASTIK & 2 UUT BOSSI',
        '12 SAAVUTUST + 8 OOKEANI VÄRVIPALETTI',
        'BOSSI SAAB ÜLEKASVANULT TERVELT NEELATA'
      ]
    }
  ];

  // Localization (English default; auto-selects Estonian if system/browser locale is Estonian, toggleable anytime)
  function detectSystemLang() {
    try {
      const primary = (typeof navigator !== 'undefined' && ((Array.isArray(navigator.languages) && navigator.languages[0]) || navigator.language)) || '';
      if (String(primary).toLowerCase().startsWith('et')) return 'et';
      if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
        const sysLoc = Intl.DateTimeFormat().resolvedOptions().locale || '';
        if (String(sysLoc).toLowerCase().startsWith('et')) return 'et';
      }
    } catch (_) {}
    return 'en';
  }

  function isEt() {
    return currentLang === 'et';
  }

  function L(en, et) {
    return currentLang === 'et' ? et : en;
  }

  function applyDocumentLang() {
    try {
      if (typeof document !== 'undefined') {
        if (document.documentElement) document.documentElement.lang = currentLang;
        document.title = currentLang === 'et'
          ? 'KALAMÄNG — Pikslikala Seiklus'
          : 'FISH GAME — Pixel Fish Adventure';
      }
    } catch (_) {}
  }

  function setLang(lang, persist = true) {
    currentLang = lang === 'et' ? 'et' : 'en';
    if (persist && saveData) {
      saveData.lang = currentLang;
      writeSave();
    }
    applyDocumentLang();
  }

  function toggleLang() {
    setLang(currentLang === 'et' ? 'en' : 'et', true);
    track('language_switch', { lang: currentLang });
    window.audio.sfxClick();
  }

  const rarityLabel = (r) => {
    const info = RARITY_INFO[r] || RARITY_INFO.common;
    return isEt() ? info.etLabel : info.label;
  };
  const palName = (pal) => (isEt() ? pal.etName : pal.name);
  const fishName = (sp) => (isEt() ? sp.estName : sp.enName);
  const fishSub = (sp) => (isEt() ? sp.subName : sp.enSubName);
  const fishDesc = (sp) => (isEt() ? sp.desc : sp.enDesc);
  const fishRole = (sp) => (isEt() ? sp.roleName : sp.enRoleName);
  const upgName = (u) => (isEt() ? u.est : u.en);
  const upgShort = (u) => (isEt() ? u.shortDesc : u.enShortDesc);
  const upgDesc = (u) => (isEt() ? u.desc : u.enDesc);
  const mutName = (m) => (isEt() ? m.est : m.en);
  const mutDesc = (m) => (isEt() ? m.desc : m.enDesc);
  const lvlName = (lv) => (isEt() ? lv.est : lv.en);
  const lvlSub = (lv) => (isEt() ? lv.sub : lv.enSub);
  const lvlBoss = (lv) => (isEt() ? lv.bossName : lv.enBossName);
  const zoneName = (z) => (isEt() ? z.est : z.en);
  const zoneSub = (z) => (isEt() ? z.sub : z.enSub);
  const zoneBonus = (z, seen) => {
    if (z.isBossWave && seen && z.seenBonusDesc) {
      return isEt() ? z.seenBonusDesc : z.enSeenBonusDesc;
    }
    return isEt() ? z.bonusDesc : z.enBonusDesc;
  };
  const achName = (a) => (isEt() ? a.etName : a.name);
  const achDesc = (a) => (isEt() ? a.etDesc : a.desc);

  // Permanent Upgrades (Pearl Shrine)
  const PERM_UPGRADES = [
    {
      id: 'startSize',
      en: 'START SIZE',
      est: 'ALUSKASV',
      enShortDesc: '+5% START SIZE',
      shortDesc: '+5% ALGSUURUS',
      enDesc: '+5% BIGGER FISH AT RUN START',
      desc: '+5% SUUREM KALA MÄNGU ALGUSES',
      maxLevel: 5,
      baseCost: 18,
      costMult: 1.85
    },
    {
      id: 'swimSpeed',
      en: 'SHARP FINS',
      est: 'TERAVAD UIMED',
      enShortDesc: '+4% SWIM SPEED',
      shortDesc: '+4% UJUMISKIIRUS',
      enDesc: '+4% PERMANENT SWIM SPEED',
      desc: '+4% PÜSIV UJUMISKIIRUS',
      maxLevel: 5,
      baseCost: 16,
      costMult: 1.80
    },
    {
      id: 'jawSize',
      en: 'PREDATOR JAWS',
      est: 'RÖÖVLÕUAD',
      enShortDesc: '+3% BIGGER PREY',
      shortDesc: '+3% SUUREM SAAK',
      enDesc: 'SWALLOW +3% LARGER FISH',
      desc: 'NEELA +3% SUUREMAID KALU',
      maxLevel: 5,
      baseCost: 22,
      costMult: 1.90
    },
    {
      id: 'hydroDash',
      en: 'HYDRO DASH',
      est: 'SÖÖSTU JÕUD',
      enShortDesc: '-6% DASH TIME',
      shortDesc: '-6% SÖÖSTU AEG',
      enDesc: '-6% DASH COOLDOWN & LONGER BURST',
      desc: '-6% SÖÖSTU TAASTUMINE & PIKEM HÜPE',
      maxLevel: 5,
      baseCost: 20,
      costMult: 1.85
    },
    {
      id: 'maxHearts',
      en: 'SCALE ARMOR',
      est: 'SOOMUSKILP',
      enShortDesc: '+1 MAX HEART',
      shortDesc: '+1 LISAELU',
      enDesc: '+1 PERMANENT MAX HEART',
      desc: '+1 PÜSIV MAKSIMAALNE SÜDA',
      maxLevel: 3,
      baseCost: 35,
      costMult: 2.20
    },
    {
      id: 'growthRate',
      en: 'METABOLISM',
      est: 'TOITUMINE',
      enShortDesc: '+8% GROWTH',
      shortDesc: '+8% KIIREM KASV',
      enDesc: '+8% FASTER GROWTH FROM EVERY MEAL',
      desc: '+8% KIIREM KASV IGALT SAAGILT',
      maxLevel: 5,
      baseCost: 18,
      costMult: 1.80
    },
    {
      id: 'magnet',
      en: 'CURRENT MAGNET',
      est: 'HOOVUSE MAGNET',
      enShortDesc: '+20PX MAGNET',
      shortDesc: '+20PX MAGNET',
      enDesc: '+20PX PEARL & TINY PREY PULL',
      desc: '+20PX PÄRLITE JA MÜSIIDIDE TÕMME',
      maxLevel: 5,
      baseCost: 15,
      costMult: 1.75
    },
    {
      id: 'pearlLuck',
      en: 'PEARL HUNTER',
      est: 'PÄRLIKÜTT',
      enShortDesc: '+12% PEARL LUCK',
      shortDesc: '+12% PÄRLIÕNN',
      enDesc: '+12% HIGHER PEARL DROP CHANCE',
      desc: '+12% SUUREM PÄRLITE LEIDMISE ÕNN',
      maxLevel: 5,
      baseCost: 24,
      costMult: 1.90
    }
  ];

  // In-Run Mutations
  const RUN_MUTATIONS = [
    {
      id: 'vortex',
      en: 'VORTEX JAWS',
      est: 'KEERISLÕUAD',
      enDesc: 'DASH PULLS SMALLER PREY TO YOUR MOUTH',
      desc: 'SÖÖST TÕMBAB VÄIKSEMA SAAGI SUU POOLE',
      apply: (run) => { run.vortexGulp = (run.vortexGulp || 0) + 1; }
    },
    {
      id: 'spiny',
      en: 'SPINY FINS',
      est: 'OGAUIMED',
      enDesc: 'PREDATORS TAKE DAMAGE WHEN BITING YOU',
      desc: 'KISKJAD SAAVAD SIND HAMMUSTADES KAHJU',
      apply: (run) => { run.spinyDorsal = (run.spinyDorsal || 0) + 1; }
    },
    {
      id: 'frenzy',
      en: 'FEEDING FRENZY',
      est: 'VEREJANU',
      enDesc: 'EATING GRANTS +20% SPEED FOR 1.8 SECONDS',
      desc: 'SÖÖMINE ANNAB +20% KIIRUST 1.8 SEKUNDIKS',
      apply: (run) => { run.frenzy = (run.frenzy || 0) + 1; }
    },
    {
      id: 'razorTail',
      en: 'RAZOR FANGS',
      est: 'HABEMENOAD',
      enDesc: '+35% DASH TAIL-BITE DAMAGE',
      desc: '+35% SÖÖSTU SABA HAMMUSTUSE KAHJU',
      apply: (run) => { run.razorFangs = (run.razorFangs || 0) + 1; }
    },
    {
      id: 'schooling',
      en: 'SCHOOL AURA',
      est: 'KALAPARV',
      enDesc: '+10% FASTER GROWTH & +8% SWIM SPEED',
      desc: '+10% KIIREM KASV & +8% UJUMISKIIRUS',
      apply: (run) => { run.schooling = (run.schooling || 0) + 1; }
    },
    {
      id: 'shockwave',
      en: 'HYDRO WAVE',
      est: 'HÜDROLAINE',
      enDesc: 'DASH RELEASES A STUNNING SHOCKWAVE',
      desc: 'SÖÖST TEKITAB UIMASTAVA RÕHULAINE',
      apply: (run) => { run.shockwave = (run.shockwave || 0) + 1; }
    },
    {
      id: 'feastHeal',
      en: 'COD LIVER',
      est: 'TURSAMAKS',
      enDesc: 'INSTANTLY RESTORES +2 HEARTS',
      desc: 'TAASTAB KOHE +2 SÜDANT',
      apply: (_run, players) => {
        players.forEach(p => {
          if (p.alive) p.hp = Math.min(p.maxHp, p.hp + 2);
        });
      }
    },
    {
      id: 'pearlBurst',
      en: 'SEA AMBER',
      est: 'MEREVAIK',
      enDesc: '+4 PEARLS NOW & +20% PEARL LUCK THIS RUN',
      desc: '+4 PÄRLIT KOHE & +20% PÄRLIÕNNE SEL RETKEL',
      apply: (run) => {
        run.pearlChanceBonus = (run.pearlChanceBonus || 0) + 0.20;
        bankRawPearls(4);
      }
    }
  ];

  // 3 erineva kujunduse ja bossiga taset (igaüks 5-etapiline hargnev teekonnakaart)
  const LEVELS = [
    {
      index: 0,
      id: 'baltic',
      theme: 'baltic',
      en: 'BALTIC SEA',
      est: 'LÄÄNEMERI',
      enSub: 'COASTAL WATERS & GOTLAND DEEP',
      sub: 'RANNAVEED JA GOTLANDI SÜGAVIK',
      bossId: 'sturgeon',
      enBossName: 'STURGEON',
      bossName: 'HIIDTUUR',
      bossClearPearls: 8,
      mapBandCols: ['#002D5A', '#002347', '#001A36', '#001124', '#040812'],
      stages: [
        [
          {
            id: 'parnu',
            stage: 0,
            en: 'PARNU BAY',
            est: 'PÄRNU LAHT',
            enSub: 'SHALLOW BAY',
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
            enBonusDesc: 'CALM SHALLOWS * PLENTY OF KELP COVER',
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
            en: 'VAINAMERI',
            est: 'VÄINAMERI',
            enSub: 'ISLAND STRAIT',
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
            enBonusDesc: 'SHELTERED KELP (+1 HEART ON ENTRY)',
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
            en: 'GULF OF RIGA',
            est: 'LIIVI LAHT',
            enSub: 'PEARL SHOALS',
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
            enBonusDesc: 'RISKY SHOALS (+2 PEARLS & +35% PEARLS)',
            bonusDesc: 'OHTLIK MADALIK (+2 PÄRLIT & +35% PÄRLEID)',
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
            en: 'FINLAND GULF',
            est: 'SOOME LAHT',
            enSub: 'COLD CURRENT',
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
            enBonusDesc: 'FRESH WATERS (+2 HEARTS ON ENTRY)',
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
            en: 'SAAREMAA REEF',
            est: 'SAAREMAA RIFF',
            enSub: 'WRECK SHOAL',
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
            enBonusDesc: 'SUNKEN SHIPS (+3 PEARLS & +1 HEART)',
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
            en: 'CURONIAN DEEP',
            est: 'KURA SÜGAVIK',
            enSub: 'AMBER SLOPE',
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
            enBonusDesc: 'PIKE GROUNDS (+3 PEARLS & +50% PEARLS)',
            bonusDesc: 'HAUGIDE JAHIMAA (+3 PÄRLIT & +50% PÄRLEID)',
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
            en: 'ALAND DEEP',
            est: 'AHVENAMAA SÜVIK',
            enSub: 'OPEN CURRENT',
            sub: 'AVAMERE HOOVUS',
            flagId: 'sweden',
            depth: '62M',
            quota: 480,
            danger: 4,
            preyRatio: 0.48,
            groves: 6,
            wrecks: 4,
            predSpeedMult: 1.08,
            maxApex: 2,
            maxRelRatio: 1.56,
            chaseLimit: 3.8,
            pearlWaveMult: 1.20,
            entryHeal: 2,
            entryPearls: 2,
            enBonusDesc: 'STRONG FLOW (+2 HEARTS & +2 PEARLS)',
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
            en: 'GDANSK BASIN',
            est: 'GDANSKI NÕGU',
            enSub: 'DEEP SEA BASIN',
            sub: 'SÜVAMERE NÕGU',
            flagId: 'poland',
            depth: '70M',
            quota: 510,
            danger: 5,
            preyRatio: 0.44,
            groves: 4,
            wrecks: 5,
            predSpeedMult: 1.12,
            maxApex: 3,
            maxRelRatio: 1.62,
            chaseLimit: 4.0,
            pearlWaveMult: 1.65,
            entryHeal: 0,
            entryPearls: 5,
            enBonusDesc: 'APEX HUNTERS (+5 PEARLS & +65% PEARLS)',
            bonusDesc: 'TIPPKISKJAD (+5 PÄRLIT & +65% PÄRLEID)',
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
            en: 'GOTLAND DEEP',
            est: 'GOTLANDI SÜGAVIK',
            enSub: 'TRENCH FLOOR',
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
            enBonusDesc: 'TRENCH LAIR (LEVEL 1 BOSS)',
            bonusDesc: 'SÜVIKU KOOBAS (1. TASEME BOSS)',
            enSeenBonusDesc: 'STURGEON LAIR (LEVEL 1 BOSS!)',
            seenBonusDesc: 'HIIDTUURA KOOBAS (1. TASEME BOSS!)',
            topCol: '#001E3C',
            midCol: '#050D1A',
            botCol: '#000000',
            currentX: -10,
            mapX: 426,
            mapY: 96,
            next: []
          }
        ]
      ]
    },
    {
      index: 1,
      id: 'northsea',
      theme: 'northsea',
      en: 'NORTH SEA',
      est: 'PÕHJAMERI',
      enSub: 'GRANITE SKERRIES, UPWELLINGS & REEFS',
      sub: 'GRANIITKARID, TÕUSUVOOLUD & RAHUD',
      bossId: 'seal',
      enBossName: 'GREY SEAL',
      bossName: 'HALLHÜLJES',
      bossClearPearls: 12,
      mapBandCols: ['#0E3C46', '#0B323C', '#082730', '#061D26', '#04121A'],
      stages: [
        [
          {
            id: 'kattegat',
            stage: 0,
            en: 'KATTEGAT',
            est: 'KATTEGAT',
            enSub: 'NORTH SEA GATE',
            sub: 'PÕHJAMERE VÄRAV',
            flagId: 'denmark',
            depth: '18M',
            quota: 255,
            danger: 2,
            preyRatio: 0.56,
            groves: 8,
            wrecks: 3,
            reefs: 5,
            upwellings: 3,
            predSpeedMult: 1.00,
            maxApex: 2,
            maxRelRatio: 1.46,
            chaseLimit: 3.4,
            pearlWaveMult: 1.15,
            entryHeal: 2,
            entryPearls: 2,
            enBonusDesc: 'GRANITE REEFS & FLOW (+2 HP, +2 PEARLS)',
            bonusDesc: 'GRANIITKARID & VOOL (+2 ELU, +2 PÄRLIT)',
            topCol: '#176670',
            midCol: '#0E4452',
            botCol: '#06202B',
            currentX: -8,
            next: [0, 1]
          }
        ],
        [
          {
            id: 'skagerrak',
            stage: 1,
            en: 'SKAGERRAK',
            est: 'SKAGERRAK',
            enSub: 'DEEP STRAIT',
            sub: 'SÜGAV VÄINAVOOL',
            flagId: 'sweden',
            depth: '34M',
            quota: 345,
            danger: 3,
            preyRatio: 0.50,
            groves: 7,
            wrecks: 4,
            reefs: 7,
            upwellings: 4,
            predSpeedMult: 1.06,
            maxApex: 2,
            maxRelRatio: 1.56,
            chaseLimit: 3.7,
            pearlWaveMult: 1.25,
            entryHeal: 1,
            entryPearls: 2,
            enBonusDesc: 'ROCK TUNNELS & 4 FLOWS (+1 HP, +2 PRLS)',
            bonusDesc: 'KALJUTUNNELID & 4 VOOLU (+1 ELU, +2 PÄRLIT)',
            topCol: '#145866',
            midCol: '#0B3A48',
            botCol: '#051A24',
            currentX: 12,
            next: [0, 1]
          },
          {
            id: 'dogger_bank',
            stage: 1,
            en: 'DOGGER BANK',
            est: 'DOGGERI PANK',
            enSub: 'RICH SHOALS',
            sub: 'KALARIKAS MADALIK',
            flagId: 'scotland',
            depth: '26M',
            quota: 365,
            danger: 3,
            preyRatio: 0.46,
            groves: 6,
            wrecks: 4,
            reefs: 6,
            upwellings: 3,
            predSpeedMult: 1.10,
            maxApex: 3,
            maxRelRatio: 1.62,
            chaseLimit: 3.9,
            pearlWaveMult: 1.45,
            entryHeal: 0,
            entryPearls: 4,
            enBonusDesc: 'MACKEREL SCHOOLS (+4 PRLS & +45% PRLS)',
            bonusDesc: 'MAKRELLIPARVED (+4 PÄRLIT & +45% PÄRLEID)',
            topCol: '#12505E',
            midCol: '#093440',
            botCol: '#04161F',
            currentX: -14,
            next: [0, 1]
          }
        ],
        [
          {
            id: 'norwegian_trench',
            stage: 2,
            en: 'NORWAY TRENCH',
            est: 'NORRA RENN',
            enSub: 'COLD TRENCH',
            sub: 'KÜLM RANNIKUSÜVIK',
            flagId: 'norway',
            depth: '60M',
            quota: 455,
            danger: 4,
            preyRatio: 0.45,
            groves: 7,
            wrecks: 5,
            reefs: 8,
            upwellings: 5,
            predSpeedMult: 1.13,
            maxApex: 3,
            maxRelRatio: 1.68,
            chaseLimit: 4.1,
            pearlWaveMult: 1.35,
            entryHeal: 2,
            entryPearls: 2,
            enBonusDesc: 'STRONG UPWELLINGS (+2 HP & +2 PEARLS)',
            bonusDesc: 'TUGEVAD TÕUSUVOOLUD (+2 ELU & +2 PÄRLIT)',
            topCol: '#0F4756',
            midCol: '#082E3B',
            botCol: '#03131C',
            currentX: 15,
            next: [0, 1]
          },
          {
            id: 'scottish_cliffs',
            stage: 2,
            en: 'SCOT CLIFFS',
            est: 'ŠOTI KALJUD',
            enSub: 'STORMY REEFS',
            sub: 'TORMISED RAHUD',
            flagId: 'scotland',
            depth: '48M',
            quota: 485,
            danger: 4,
            preyRatio: 0.41,
            groves: 5,
            wrecks: 4,
            reefs: 6,
            upwellings: 4,
            predSpeedMult: 1.16,
            maxApex: 3,
            maxRelRatio: 1.74,
            chaseLimit: 4.3,
            pearlWaveMult: 1.60,
            entryHeal: 0,
            entryPearls: 5,
            enBonusDesc: 'WOLFFISH LAIR (+5 PRLS & +60% PEARLS)',
            bonusDesc: 'MERIHUNDID (+5 PÄRLIT & +60% PÄRLEID)',
            topCol: '#0D3F4E',
            midCol: '#062733',
            botCol: '#020F17',
            currentX: -20,
            next: [1, 2]
          }
        ],
        [
          {
            id: 'shetland_skerries',
            stage: 3,
            en: 'SHETLAND',
            est: 'SHETLANDI KARID',
            enSub: 'GRANITE ISLES',
            sub: 'GRANIITSAARED',
            flagId: 'scotland',
            depth: '75M',
            quota: 575,
            danger: 4,
            preyRatio: 0.42,
            groves: 6,
            wrecks: 5,
            reefs: 8,
            upwellings: 5,
            predSpeedMult: 1.18,
            maxApex: 3,
            maxRelRatio: 1.76,
            chaseLimit: 4.4,
            pearlWaveMult: 1.40,
            entryHeal: 2,
            entryPearls: 3,
            enBonusDesc: 'TALL GRANITE REEFS (+2 HP & +3 PEARLS)',
            bonusDesc: 'KÕRGED KALJUKARID (+2 ELU & +3 PÄRLIT)',
            topCol: '#0B3544',
            midCol: '#051E2B',
            botCol: '#020B12',
            currentX: 16,
            next: [0]
          },
          {
            id: 'north_current',
            stage: 3,
            en: 'NORTH DRIFT',
            est: 'PÕHJAHOOVUS',
            enSub: 'OPEN SEA EDGE',
            sub: 'AVAMERE PIIR',
            flagId: 'norway',
            depth: '88M',
            quota: 595,
            danger: 5,
            preyRatio: 0.39,
            groves: 5,
            wrecks: 5,
            reefs: 7,
            upwellings: 5,
            predSpeedMult: 1.21,
            maxApex: 4,
            maxRelRatio: 1.82,
            chaseLimit: 4.6,
            pearlWaveMult: 1.65,
            entryHeal: 1,
            entryPearls: 4,
            enBonusDesc: 'DOGFISH DRIFT (+1 HP & +4 PEARLS)',
            bonusDesc: 'OGAHAIDE VOOL (+1 ELU & +4 PÄRLIT)',
            topCol: '#092D3B',
            midCol: '#041924',
            botCol: '#01080E',
            currentX: -18,
            next: [0]
          },
          {
            id: 'orkney_strait',
            stage: 3,
            en: 'ORKNEY STRAIT',
            est: 'ORKNEY VÄIN',
            enSub: 'TIDAL STRAIT',
            sub: 'LOODETE VÄIN',
            flagId: 'scotland',
            depth: '82M',
            quota: 620,
            danger: 5,
            preyRatio: 0.36,
            groves: 4,
            wrecks: 6,
            reefs: 6,
            upwellings: 4,
            predSpeedMult: 1.24,
            maxApex: 4,
            maxRelRatio: 1.85,
            chaseLimit: 4.8,
            pearlWaveMult: 1.85,
            entryHeal: 0,
            entryPearls: 6,
            enBonusDesc: 'TRAWLER WRECKS (+6 PRLS & +85% PRLS)',
            bonusDesc: 'TRAALERID (+6 PÄRLIT & +85% PÄRLEID)',
            topCol: '#082533',
            midCol: '#04131D',
            botCol: '#01060A',
            currentX: 22,
            next: [0]
          }
        ],
        [
          {
            id: 'seal_reef',
            stage: 4,
            en: 'NORTH REEF',
            est: 'PÕHJARAHU',
            enSub: 'NORTH SEA DEEP',
            sub: 'PÕHJAMERE SÜVIK',
            flagId: 'norway',
            depth: '110M',
            quota: 700,
            danger: 5,
            preyRatio: 0.40,
            groves: 4,
            wrecks: 4,
            reefs: 6,
            upwellings: 4,
            predSpeedMult: 1.20,
            maxApex: 3,
            maxRelRatio: 1.78,
            chaseLimit: 4.6,
            pearlWaveMult: 1.60,
            entryHeal: 2,
            entryPearls: 0,
            isBossWave: true,
            enBonusDesc: 'NORTH SEA APEX! (LEVEL 2 BOSS)',
            bonusDesc: 'PÕHJAMERE TIPPKISKJA! (2. TASEME BOSS)',
            enSeenBonusDesc: 'GREY SEAL HUNT REEF (LEVEL 2 BOSS!)',
            seenBonusDesc: 'HALLHÜLGE JAHIRAHU (2. TASEME BOSS!)',
            topCol: '#0C3240',
            midCol: '#051A24',
            botCol: '#01060A',
            currentX: -8,
            next: []
          }
        ]
      ]
    },
    {
      index: 2,
      id: 'atlantic',
      theme: 'atlantic',
      en: 'ATLANTIC OCEAN',
      est: 'ATLANDI OOKEAN',
      enSub: 'SEAMOUNTS, GULF STREAM & EDDIES',
      sub: 'VEEALUSED MÄED, GOLFIVOOG & KEERISED',
      bossId: 'swordfish',
      enBossName: 'SWORDFISH',
      bossName: 'MÕÕKKALA',
      bossClearPearls: 20,
      mapBandCols: ['#0B2852', '#082145', '#061A38', '#041229', '#020A1A'],
      stages: [
        [
          {
            id: 'faroe_channel',
            stage: 0,
            en: 'FAROE PASS',
            est: 'FÄÄRI VÄIN',
            enSub: 'ATLANTIC GATE',
            sub: 'ATLANDI VÄRAV',
            flagId: 'denmark',
            depth: '45M',
            quota: 330,
            danger: 3,
            preyRatio: 0.50,
            groves: 6,
            wrecks: 3,
            seamounts: 4,
            jetstreams: 2,
            eddies: 3,
            predSpeedMult: 1.12,
            maxApex: 2,
            maxRelRatio: 1.58,
            chaseLimit: 3.9,
            pearlWaveMult: 1.35,
            entryHeal: 2,
            entryPearls: 3,
            enBonusDesc: 'SPIRES & GULF FLOW (+2 HP & +3 PEARLS)',
            bonusDesc: 'MÄED & GOLFIVOOG (+2 ELU & +3 PÄRLIT)',
            topCol: '#0F4D8C',
            midCol: '#082E5E',
            botCol: '#03132B',
            currentX: 12,
            next: [0, 1, 2]
          }
        ],
        [
          {
            id: 'gulf_stream',
            stage: 1,
            en: 'GULF STREAM',
            est: 'GOLFIVOOG',
            enSub: 'WARM JETSTREAM',
            sub: 'SOE OOKEANIVOOL',
            flagId: 'ireland',
            depth: '70M',
            quota: 430,
            danger: 4,
            preyRatio: 0.45,
            groves: 6,
            wrecks: 4,
            seamounts: 6,
            jetstreams: 3,
            eddies: 3,
            predSpeedMult: 1.16,
            maxApex: 3,
            maxRelRatio: 1.66,
            chaseLimit: 4.1,
            pearlWaveMult: 1.45,
            entryHeal: 2,
            entryPearls: 2,
            enBonusDesc: 'GULF STREAM & SPIRES (+2 HP, +2 PRLS)',
            bonusDesc: 'GOLFIVOOG & KALJUSAMBAD (+2 ELU, +2 PÄRLIT)',
            topCol: '#0D4580',
            midCol: '#072852',
            botCol: '#031024',
            currentX: 16,
            next: [0]
          },
          {
            id: 'irish_shelf',
            stage: 1,
            en: 'IRISH SHELF',
            est: 'IIRI NÕLV',
            enSub: 'SHELF SLOPE',
            sub: 'MANDRINÕLV',
            flagId: 'ireland',
            depth: '82M',
            quota: 455,
            danger: 4,
            preyRatio: 0.43,
            groves: 5,
            wrecks: 3,
            seamounts: 5,
            jetstreams: 2,
            eddies: 4,
            predSpeedMult: 1.20,
            maxApex: 3,
            maxRelRatio: 1.72,
            chaseLimit: 4.3,
            pearlWaveMult: 1.60,
            entryHeal: 1,
            entryPearls: 4,
            enBonusDesc: 'HAKE & BONITO ZONE (+1 HP, +4 PEARLS)',
            bonusDesc: 'HEIKIDE & PELAMIIDIDE ALA (+1 ELU, +4 PÄRL)',
            topCol: '#0B3E75',
            midCol: '#06234A',
            botCol: '#020E20',
            currentX: -14,
            next: [0, 1]
          },
          {
            id: 'biscay_edge',
            stage: 1,
            en: 'BISCAY EDGE',
            est: 'BISKAIA SERV',
            enSub: 'STORMY SEA',
            sub: 'TORMINE AVAMERI',
            flagId: 'scotland',
            depth: '90M',
            quota: 475,
            danger: 4,
            preyRatio: 0.39,
            groves: 5,
            wrecks: 4,
            seamounts: 5,
            jetstreams: 2,
            eddies: 5,
            predSpeedMult: 1.22,
            maxApex: 3,
            maxRelRatio: 1.76,
            chaseLimit: 4.4,
            pearlWaveMult: 1.75,
            entryHeal: 0,
            entryPearls: 6,
            enBonusDesc: '5 OCEAN EDDIES (+6 PRLS & +75% PRLS)',
            bonusDesc: '5 MEREKEERIST (+6 PÄRLIT & +75% PÄRLEID)',
            topCol: '#0A376A',
            midCol: '#051F42',
            botCol: '#020C1C',
            currentX: -16,
            next: [1]
          }
        ],
        [
          {
            id: 'atlantic_ridge',
            stage: 2,
            en: 'MID-ATLANTIC',
            est: 'ATLANDI SELJAK',
            enSub: 'SEAMOUNT RIDGE',
            sub: 'VEEALUNE MÄEAHELIK',
            flagId: 'iceland',
            depth: '125M',
            quota: 560,
            danger: 5,
            preyRatio: 0.41,
            groves: 5,
            wrecks: 4,
            seamounts: 6,
            jetstreams: 3,
            eddies: 4,
            predSpeedMult: 1.24,
            maxApex: 4,
            maxRelRatio: 1.80,
            chaseLimit: 4.6,
            pearlWaveMult: 1.70,
            entryHeal: 2,
            entryPearls: 4,
            enBonusDesc: 'TUNA SEAMOUNT RIDGE (+2 HP & +4 PRLS)',
            bonusDesc: 'TUUNIKALADE MÄEAHELIK (+2 ELU & +4 PÄRLIT)',
            topCol: '#08305E',
            midCol: '#041A38',
            botCol: '#010A17',
            currentX: 16,
            next: [0, 1]
          },
          {
            id: 'sunken_fleet',
            stage: 2,
            en: 'SUNKEN FLEET',
            est: 'LAEVAKALMISTU',
            enSub: 'OCEAN WRECKS',
            sub: 'ATLANDI VRAGID',
            flagId: 'ireland',
            depth: '135M',
            quota: 585,
            danger: 5,
            preyRatio: 0.38,
            groves: 4,
            wrecks: 7,
            seamounts: 5,
            jetstreams: 3,
            eddies: 4,
            predSpeedMult: 1.26,
            maxApex: 4,
            maxRelRatio: 1.84,
            chaseLimit: 4.7,
            pearlWaveMult: 1.85,
            entryHeal: 1,
            entryPearls: 6,
            enBonusDesc: 'SUNKEN LINERS (+1 HP & +6 PEARLS)',
            bonusDesc: 'UPPUNUD OOKEANILAEVAD (+1 ELU & +6 PÄRLIT)',
            topCol: '#072A54',
            midCol: '#041630',
            botCol: '#010814',
            currentX: -20,
            next: [0, 1]
          }
        ],
        [
          {
            id: 'iceland_current',
            stage: 3,
            en: 'ICELAND FLOW',
            est: 'ISLANDI HOOVUS',
            enSub: 'JET CORRIDOR',
            sub: 'KIIRVOOLU KORIDOR',
            flagId: 'iceland',
            depth: '165M',
            quota: 670,
            danger: 5,
            preyRatio: 0.38,
            groves: 5,
            wrecks: 5,
            seamounts: 6,
            jetstreams: 3,
            eddies: 4,
            predSpeedMult: 1.28,
            maxApex: 4,
            maxRelRatio: 1.86,
            chaseLimit: 4.8,
            pearlWaveMult: 1.80,
            entryHeal: 2,
            entryPearls: 5,
            enBonusDesc: 'STRONG GULF FLOW (+2 HP & +5 PEARLS)',
            bonusDesc: 'TUGEV GOLFIVOOG (+2 ELU & +5 PÄRLIT)',
            topCol: '#06244A',
            midCol: '#031229',
            botCol: '#01060F',
            currentX: -24,
            next: [0]
          },
          {
            id: 'open_abyss',
            stage: 3,
            en: 'OPEN ABYSS',
            est: 'AVAMERE SÜVIK',
            enSub: 'SHARK WATERS',
            sub: 'SINIHAIDE VEEALA',
            flagId: 'iceland',
            depth: '185M',
            quota: 700,
            danger: 5,
            preyRatio: 0.35,
            groves: 4,
            wrecks: 5,
            seamounts: 6,
            jetstreams: 3,
            eddies: 5,
            predSpeedMult: 1.32,
            maxApex: 4,
            maxRelRatio: 1.90,
            chaseLimit: 5.0,
            pearlWaveMult: 2.00,
            entryHeal: 0,
            entryPearls: 8,
            enBonusDesc: 'DOUBLE PEARLS (+8 PEARLS & 2X LUCK)',
            bonusDesc: 'KAHEKORDSED PÄRLID (+8 PÄRLIT & 2X ÕNN)',
            topCol: '#051E3F',
            midCol: '#020F22',
            botCol: '#00040B',
            currentX: 22,
            next: [0]
          }
        ],
        [
          {
            id: 'sword_grounds',
            stage: 4,
            en: 'ATLANTIC CORE',
            est: 'ATLANDI SÜDA',
            enSub: 'OPEN SEA RULER',
            sub: 'AVAMERE VALITSEJA',
            flagId: 'iceland',
            depth: '220M',
            quota: 800,
            danger: 5,
            preyRatio: 0.38,
            groves: 4,
            wrecks: 4,
            seamounts: 5,
            jetstreams: 2,
            eddies: 4,
            predSpeedMult: 1.26,
            maxApex: 3,
            maxRelRatio: 1.82,
            chaseLimit: 4.8,
            pearlWaveMult: 1.90,
            entryHeal: 2,
            entryPearls: 0,
            isBossWave: true,
            enBonusDesc: 'ATLANTIC APEX! (LEVEL 3 BOSS)',
            bonusDesc: 'ATLANDI TIPPKISKJA! (3. TASEME BOSS)',
            enSeenBonusDesc: 'BAIT BLADE INTO ROCK! (LEVEL 3 BOSS!)',
            seenBonusDesc: 'MEELITA MÕÕK SAMBASSE! (3. TASEME BOSS!)',
            topCol: '#051C3A',
            midCol: '#020D1F',
            botCol: '#000308',
            currentX: 10,
            next: []
          }
        ]
      ]
    }
  ];

  // Achievements (spoiler-free, bilingual EN/ET)
  const ACHIEVEMENTS = [
    {
      id: 'first_meal',
      name: 'FIRST BITE',
      etName: 'ESIMENE SUUTÄIS',
      desc: 'EAT YOUR FIRST FISH',
      etDesc: 'SÖÖ OMA ESIMENE KALA',
      pearls: 2,
      check: (s) => (s.totalEaten || 0) >= 1
    },
    {
      id: 'eater_50',
      name: 'HUNGRY SWIMMER',
      etName: 'ISUKAS UJUJA',
      desc: 'EAT 50 FISH IN TOTAL',
      etDesc: 'SÖÖ KOKKU 50 KALA',
      pearls: 5,
      check: (s) => (s.totalEaten || 0) >= 50
    },
    {
      id: 'eater_250',
      name: 'OCEAN DEVOURER',
      etName: 'MEREDE ÕGIJA',
      desc: 'EAT 250 FISH IN TOTAL',
      etDesc: 'SÖÖ KOKKU 250 KALA',
      pearls: 12,
      check: (s) => (s.totalEaten || 0) >= 250
    },
    {
      id: 'size_40',
      name: 'BIG FISH',
      etName: 'SUUR KALA',
      desc: 'GROW TO 40 CM LONG',
      etDesc: 'KASVA 40 CM PIKKUSEKS',
      pearls: 5,
      check: (s) => (s.bestMass || 0) >= 40
    },
    {
      id: 'size_75',
      name: 'OCEAN GIANT',
      etName: 'OOKEANI HIIGLANE',
      desc: 'GROW TO 75 CM LONG',
      etDesc: 'KASVA 75 CM PIKKUSEKS',
      pearls: 12,
      check: (s) => (s.bestMass || 0) >= 75
    },
    {
      id: 'tail_biter',
      name: 'TAIL HUNTER',
      etName: 'SABAKÜTT',
      desc: 'LAND 15 TAIL-BITES IN TOTAL',
      etDesc: 'TEE KOKKU 15 SABAHAMMUSTUST',
      pearls: 6,
      check: (s) => (s.totalTailBites || 0) >= 15
    },
    {
      id: 'collector_fish',
      name: 'FISH COLLECTOR',
      etName: 'KALAKOGUJA',
      desc: 'UNLOCK 4 PLAYABLE FISH',
      etDesc: 'AVA 4 MÄNGITAVAT KALA',
      pearls: 8,
      check: (s) => Object.keys(s.unlockedFish || {}).filter(k => s.unlockedFish[k]).length >= 4
    },
    {
      id: 'collector_palettes',
      name: 'COLOR MASTER',
      etName: 'VÄRVIMEISTER',
      desc: 'UNLOCK 4 COLOR PALETTES',
      etDesc: 'AVA 4 VÄRVIPALETTI',
      pearls: 8,
      check: (s) => Object.keys(s.unlockedPalettes || {}).filter(k => s.unlockedPalettes[k]).length >= 4
    },
    {
      id: 'codex_half',
      name: 'SEA EXPLORER',
      etName: 'MEREUURIJA',
      desc: 'DISCOVER 15 SEA SPECIES',
      etDesc: 'AVASTA 15 MERELIIKI',
      pearls: 10,
      check: (s) => Object.keys(s.discovered || {}).filter(k => s.discovered[k]).length >= 15
    },
    {
      id: 'boss_1',
      name: 'BALTIC RULER',
      etName: 'LÄÄNEMERE VALITSEJA',
      desc: 'DEFEAT LEVEL 1 BOSS',
      etDesc: 'ALISTA 1. TASEME BOSS',
      pearls: 10,
      check: (s) => !!(s.bossesDefeated && s.bossesDefeated.sturgeon)
    },
    {
      id: 'boss_2',
      name: 'NORTH SEA RULER',
      etName: 'PÕHJAMERE VALITSEJA',
      desc: 'DEFEAT LEVEL 2 BOSS',
      etDesc: 'ALISTA 2. TASEME BOSS',
      pearls: 15,
      check: (s) => !!(s.bossesDefeated && s.bossesDefeated.seal)
    },
    {
      id: 'boss_3',
      name: 'ATLANTIC RULER',
      etName: 'ATLANDI VALITSEJA',
      desc: 'DEFEAT LEVEL 3 BOSS',
      etDesc: 'ALISTA 3. TASEME BOSS',
      check: (s) => !!(s.bossesDefeated && s.bossesDefeated.swordfish)
    },
    {
      id: 'boss_swallow',
      name: 'ONE-BITE TITAN',
      etName: 'ÜHE AMPSUGA',
      desc: 'SWALLOW ANY BOSS IN ONE BITE',
      etDesc: 'NEELA ÜKSKÕIK MILLINE BOSS TERVELT',
      check: (s) => (s.bossSwallows || 0) >= 1
    },
    {
      id: 'all_fish',
      name: 'MASTER OF SEAS',
      etName: 'KALADE ISAND',
      desc: 'UNLOCK ALL PLAYABLE FISH',
      etDesc: 'AVA KÕIK MÄNGITAVAD KALAD',
      check: (s) => PLAYABLE_SPECIES.every(ps => !!(s.unlockedFish && s.unlockedFish[ps.id]))
    },
    {
      id: 'eater_1000',
      name: 'ABYSSAL FEAST',
      etName: 'SÜGAVIKU PIDUSÖÖK',
      desc: 'EAT 1000 FISH IN TOTAL',
      etDesc: 'SÖÖ KOKKU 1000 KALA',
      check: (s) => (s.totalEaten || 0) >= 1000
    },
    {
      id: 'size_120',
      name: 'SEA LEVIATHAN',
      etName: 'MERE LEVIAATAN',
      desc: 'GROW TO 120 CM LONG',
      etDesc: 'KASVA 120 CM PIKKUSEKS',
      check: (s) => (s.bestMass || 0) >= 120
    },
    {
      id: 'tail_biter_75',
      name: 'APEX STALKER',
      etName: 'TIPP-SABAKÜTT',
      desc: 'LAND 75 TAIL-BITES IN TOTAL',
      etDesc: 'TEE KOKKU 75 SABAHAMMUSTUST',
      check: (s) => (s.totalTailBites || 0) >= 75
    },
    {
      id: 'all_palettes',
      name: 'LIVING RAINBOW',
      etName: 'ELAV VIKERKAAR',
      desc: 'UNLOCK ALL 8 COLOR PALETTES',
      etDesc: 'AVA KÕIK 8 VÄRVIPALETTI',
      check: (s) => FISH_PALETTES.every(p => !!(s.unlockedPalettes && s.unlockedPalettes[p.id]))
    },
    {
      id: 'codex_all',
      name: 'MARINE BIOLOGIST',
      etName: 'MEREBIOLOOG',
      desc: 'DISCOVER ALL SEA SPECIES',
      etDesc: 'AVASTA KÕIK MERELIIGID',
      check: (s) => WILD_SPECIES.every(sp => !!(s.discovered && s.discovered[sp.id]))
    },
    {
      id: 'boss_swallow_all',
      name: 'APEX GULPER',
      etName: 'BOSSIDE NEELAJA',
      desc: 'SWALLOW ALL 3 SEA BOSSES WHOLE',
      etDesc: 'NEELA KÕIK 3 MEREBOSSI TERVELT',
      check: (s) => !!(s.bossesSwallowed && s.bossesSwallowed.sturgeon && s.bossesSwallowed.seal && s.bossesSwallowed.swordfish)
    },
    {
      id: 'endless_2min',
      name: 'ABYSS SURVIVOR',
      etName: 'SÜGAVIKU ELLUJÄÄJA',
      desc: 'SURVIVE 2:00 IN ENDLESS DEEP+',
      etDesc: 'PÜSI LÕPMATUS SÜGAVIKUS 2:00',
      check: (s) => (s.bestEndlessSec || 0) >= 120
    },
    {
      id: 'endless_boss',
      name: 'INTRUDER SLAYER',
      etName: 'SISSETUNGIJA TAPJA',
      desc: 'DEFEAT A BOSS IN ENDLESS DEEP+',
      etDesc: 'ALISTA BOSS LÕPMATUS SÜGAVIKUS',
      check: (s) => (s.endlessBossKills || 0) >= 1
    },
    {
      id: 'shrine_max',
      name: 'SHRINE MASTER',
      etName: 'PÜHAMU MEISTER',
      desc: 'MAX OUT ANY SHRINE UPGRADE',
      etDesc: 'ARENDA ÜKS PÜHAMU VÕIME MAKSINI',
      check: (s) => PERM_UPGRADES.some(u => ((s.upgrades && s.upgrades[u.id]) || 0) >= u.maxLevel)
    },
    {
      id: 'herring_hero',
      name: 'HERRING HERO',
      etName: 'RÄIME KANGELANE',
      desc: 'WIN ALL 3 SEAS AS HERRING',
      etDesc: 'VÕIDA KÕIK 3 MERD RÄIMENA',
      check: (s) => !!s.herringVictory
    }
  ];

  // Persistent Save State (with automatic migration from legacy save key)
  let saveData = loadSave();
  let currentLang = (saveData.lang === 'en' || saveData.lang === 'et') ? saveData.lang : detectSystemLang();
  applyDocumentLang();

  function loadSave() {
    const fallback = {
      lang: null,
      pearls: 0,
      totalRuns: 0,
      bestMass: 0,
      victories: 0,
      totalEaten: 0,
      totalTailBites: 0,
      bossSwallows: 0,
      bossesSwallowed: {},
      bestEndlessSec: 0,
      endlessBossKills: 0,
      herringVictory: false,
      upgrades: {},
      discovered: { herring: true, sprat: true, mysid: true },
      seenBosses: {},
      bossesDefeated: {},
      unlockedFish: { herring: true },
      unlockedPalettes: { natural: true },
      eatenBySpecies: {},
      achievements: {},
      tutorialSeen: false,
      selectedFish: 'herring',
      selectedPalette: 'natural',
      playerTag: null,
      cloudRev: 0,
      updatedAt: 0
    };
    PERM_UPGRADES.forEach(u => { fallback.upgrades[u.id] = 0; });
    try {
      const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(LEGACY_SAVE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        ...fallback,
        ...parsed,
        upgrades: { ...fallback.upgrades, ...(parsed.upgrades || {}) },
        discovered: { ...fallback.discovered, ...(parsed.discovered || {}) },
        seenBosses: { ...fallback.seenBosses, ...(parsed.seenBosses || {}) },
        bossesDefeated: { ...fallback.bossesDefeated, ...(parsed.bossesDefeated || {}) },
        bossesSwallowed: { ...fallback.bossesSwallowed, ...(parsed.bossesSwallowed || {}) },
        unlockedFish: { ...fallback.unlockedFish, ...(parsed.unlockedFish || {}) },
        unlockedPalettes: { ...fallback.unlockedPalettes, ...(parsed.unlockedPalettes || {}) },
        eatenBySpecies: { ...fallback.eatenBySpecies, ...(parsed.eatenBySpecies || {}) },
        achievements: { ...fallback.achievements, ...(parsed.achievements || {}) }
      };
    } catch (_) {
      return fallback;
    }
  }

  function isBossSeen(bossId) {
    return !!((saveData.seenBosses && saveData.seenBosses[bossId]) || (saveData.discovered && saveData.discovered[bossId]));
  }

  function isFishUnlocked(fishId) {
    return !!(saveData.unlockedFish && saveData.unlockedFish[fishId]);
  }

  function isPaletteUnlocked(palId) {
    return !!(saveData.unlockedPalettes && saveData.unlockedPalettes[palId]);
  }

  function getUnlockedCount(obj) {
    return Object.keys(obj || {}).filter(k => obj[k]).length;
  }

  // Live Unlock & Achievement Toast Queue
  let toastQueue = [];
  let activeToast = null;

  function pushToast(toast) {
    toastQueue.push({ ...toast, timer: 3.4, maxTimer: 3.4 });
  }

  function updateToasts(dt) {
    if (activeToast) {
      activeToast.timer -= dt;
      if (activeToast.timer <= 0) activeToast = null;
    }
    if (!activeToast && toastQueue.length > 0) {
      activeToast = toastQueue.shift();
    }
  }

  function checkAchievements() {
    let changed = false;
    ACHIEVEMENTS.forEach(ach => {
      if (saveData.achievements[ach.id]) return;
      if (ach.check(saveData)) {
        saveData.achievements[ach.id] = true;
        changed = true;
        track('achievement_unlock', { achievement_id: ach.id });
        window.audio.sfxUnlock();
        pushToast({
          kind: 'ach',
          title: L('ACHIEVEMENT UNLOCKED!', 'SAAVUTUS AVATUD!'),
          sub: achName(ach),
          color: PALETTE.SWE_GOLD
        });
      }
    });
    if (changed) writeSave();
  }

  // Roll rarity-based playable fish & ocean color palette unlocks when eating a fish!
  function handleFishEatenUnlocks(species) {
    saveData.totalEaten = (saveData.totalEaten || 0) + 1;
    if (!saveData.eatenBySpecies) saveData.eatenBySpecies = {};
    saveData.eatenBySpecies[species.id] = (saveData.eatenBySpecies[species.id] || 0) + 1;
    if (species.isBoss) {
      if (!saveData.bossesDefeated) saveData.bossesDefeated = {};
      saveData.bossesDefeated[species.id] = true;
    }

    // 1. Playable Fish Unlock (unlocks after eating unlockEats of that species!)
    const playable = PLAYABLE_SPECIES.find(ps => ps.id === species.id);
    if (playable && !isFishUnlocked(playable.id)) {
      const eatenCnt = saveData.eatenBySpecies[species.id];
      if (eatenCnt >= (playable.unlockEats || 15)) {
        saveData.unlockedFish[playable.id] = true;
        track('unlock_fish', { fish_id: playable.id });
        const rInfo = RARITY_INFO[playable.rarity] || RARITY_INFO.common;
        window.audio.sfxUnlock();
        pushToast({
          kind: 'fish',
          title: L(`NEW FISH! [${rarityLabel(playable.rarity)}]`, `UUS KALA! [${rarityLabel(playable.rarity)}]`),
          sub: L(`${fishName(playable)} UNLOCKED!`, `${fishName(playable)} AVATUD!`),
          color: rInfo.color,
          sprite: playable.sprite
        });
      }
    }

    // 2. Ocean Color Palette Unlock Roll (weighted by rarity; bosses & big fish boost chance!)
    const lockedPalettes = FISH_PALETTES.filter(pal => !isPaletteUnlocked(pal.id));
    if (lockedPalettes.length > 0) {
      const pick = lockedPalettes[Math.floor(Math.random() * lockedPalettes.length)];
      const mult = species.isBoss ? 4.5 : (species.xp >= 50 ? 1.45 : 1.0);
      if (Math.random() < pick.dropChance * mult) {
        saveData.unlockedPalettes[pick.id] = true;
        track('unlock_palette', { palette_id: pick.id });
        const rInfo = RARITY_INFO[pick.rarity] || RARITY_INFO.common;
        window.audio.sfxUnlock();
        pushToast({
          kind: 'palette',
          title: L(`NEW COLOR! [${rarityLabel(pick.rarity)}]`, `UUS VÄRV! [${rarityLabel(pick.rarity)}]`),
          sub: palName(pick),
          color: rInfo.color,
          swatches: pick.swatches
        });
      }
    }

    writeSave();
    checkAchievements();
  }

  function changePearls(delta) {
    if (!delta) return;
    saveData.pearls = Math.max(0, (saveData.pearls || 0) + delta);
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    if (cloud && typeof cloud.recordPearlDelta === 'function') {
      cloud.recordPearlDelta(delta);
    }
  }

  function writeSave(flushCloud = false) {
    saveData.updatedAt = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (_) {}
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    if (cloud && cloud.isSignedIn()) {
      if (flushCloud) cloud.flushSave(saveData);
      else cloud.scheduleSave(saveData);
    }
  }

  function applyMergedCloudSave(merged) {
    if (!merged || typeof merged !== 'object') return;
    saveData = {
      ...saveData,
      ...merged,
      upgrades: { ...(saveData.upgrades || {}), ...(merged.upgrades || {}) },
      discovered: { ...(saveData.discovered || {}), ...(merged.discovered || {}) },
      seenBosses: { ...(saveData.seenBosses || {}), ...(merged.seenBosses || {}) },
      bossesDefeated: { ...(saveData.bossesDefeated || {}), ...(merged.bossesDefeated || {}) },
      bossesSwallowed: { ...(saveData.bossesSwallowed || {}), ...(merged.bossesSwallowed || {}) },
      unlockedFish: { ...(saveData.unlockedFish || {}), ...(merged.unlockedFish || {}) },
      unlockedPalettes: { ...(saveData.unlockedPalettes || {}), ...(merged.unlockedPalettes || {}) },
      eatenBySpecies: { ...(saveData.eatenBySpecies || {}), ...(merged.eatenBySpecies || {}) },
      achievements: { ...(saveData.achievements || {}), ...(merged.achievements || {}) }
    };
    if (saveData.lang === 'en' || saveData.lang === 'et') {
      currentLang = saveData.lang;
      applyDocumentLang();
    }
    const fIdx = PLAYABLE_SPECIES.findIndex(s => s.id === saveData.selectedFish && isFishUnlocked(s.id));
    if (fIdx >= 0) selectedFishIdx = fIdx;
    const pIdx = FISH_PALETTES.findIndex(p => p.id === saveData.selectedPalette && isPaletteUnlocked(p.id));
    if (pIdx >= 0) selectedPaletteIdx = pIdx;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (_) {}
  }

  let cloudBound = false;
  function ensureCloudBound() {
    if (cloudBound) return true;
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    if (!cloud) return false;
    cloudBound = true;
    cloud.bindSaveHooks(() => saveData, applyMergedCloudSave);
    return true;
  }

  function promptForCustomTag(opts = {}) {
    if (typeof window !== 'undefined' && typeof window.openTagModal === 'function') {
      return window.openTagModal({ ...opts, lang: currentLang });
    }
    return Promise.resolve(null);
  }

  function openLeaderboardScreen() {
    ensureCloudBound();
    lbPage = 0;
    lbCursor = 0;
    state = 'leaderboard';
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    if (cloud) cloud.fetchLeaderboard(false);
    window.audio.sfxSelect();
  }

  function triggerCloudSignIn() {
    ensureCloudBound();
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    if (!cloud) {
      pushToast({
        kind: 'ach',
        title: L('CLOUD UNAVAILABLE', 'PILV POLE SAADAVAL'),
        sub: L('CHECK CONNECTION', 'KONTROLLI ÜHENDUST'),
        color: PALETTE.ICE_BLUE
      });
      return;
    }
    window.audio.sfxSelect();
    cloud.signIn().then(res => {
      if (res && res.ok) {
        pushToast({
          kind: 'ach',
          title: L('CLOUD CONNECTED!', 'PILV ÜHENDATUD!'),
          sub: L('SAVES SYNCED TO ACCOUNT', 'SALVESTUSED SÜNKROONITUD'),
          color: PALETTE.SWE_GOLD
        });
      }
    });
  }

  function editPlayerTag() {
    ensureCloudBound();
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    promptForCustomTag({ isFirstTime: !saveData.playerTag, currentTag: saveData.playerTag || '' }).then(tag => {
      if (!tag) return;
      if (cloud) {
        cloud.updateLeaderboardTag(tag).then(res => {
          if (res && res.ok) {
            pushToast({
              kind: 'ach',
              title: L('TAG SAVED!', 'NIMI SALVESTATUD!'),
              sub: res.name,
              color: PALETTE.SWE_GOLD
            });
            if (state === 'leaderboard') cloud.fetchLeaderboard(true);
          }
        });
      } else {
        saveData.playerTag = tag;
        writeSave(true);
      }
    });
  }

  function submitVerifiedRun(isVictory) {
    ensureCloudBound();
    writeSave(true);
    if (isMPActive()) return; // Global Top 10 stays strictly solo-only
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    if (!cloud || !cloud.isSignedIn()) return;
    const p0 = players[0];
    const maxSize = Math.max(run.maxSize || 0, p0 ? p0.size : 0);
    const summary = {
      maxSize: Math.round(maxSize * 10) / 10,
      fishEaten: run.fishEaten || 0,
      level: (run.levelIndex || 0) + 1,
      stage: (run.stageIndex || 0) + 1,
      stagesCleared: run.stagesCleared || 0,
      loopCount: run.loopCount || 0,
      victory: Boolean(isVictory)
    };
    cloud.finishRunSession(summary, promptForCustomTag).then(res => {
      if (res && res.ok && res.isNewRecord) {
        window.audio.sfxUnlock();
        pushToast({
          kind: 'ach',
          title: L('NEW TOP 10 RECORD!', 'UUS EDETABELI REKORD!'),
          sub: `${res.name} - ${res.bestMass} CM`,
          color: PALETTE.SWE_GOLD
        });
      }
    });
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', () => {
      const cloud = window.__fishCloud;
      if (cloud && cloud.isSignedIn()) cloud.flushSave(saveData);
    });
  }

  let savedRunSummary = loadActiveRunSummary();

  function loadActiveRunSummary() {
    try {
      const raw = localStorage.getItem(RUN_SAVE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      if (!p || !p.run || !Array.isArray(p.players) || p.players.length === 0) return null;
      if (!['playing', 'map', 'draft', 'levelclear'].includes(p.state)) return null;
      if (p.players.every(pl => !pl.alive)) return null;
      return {
        levelIndex: p.run.levelIndex || 0,
        stageIndex: p.state === 'map' ? (p.run.pendingStage || 0) : (p.run.stageIndex || 0),
        state: p.state
      };
    } catch (_) {
      return null;
    }
  }

  function hasSavedRun() {
    return !!savedRunSummary;
  }

  function clearActiveRun() {
    savedRunSummary = null;
    try {
      localStorage.removeItem(RUN_SAVE_KEY);
    } catch (_) {}
  }

  function saveActiveRun() {
    if (isMPActive()) return; // Paused run snapshots are solo-only
    if (!run || !players || players.length === 0) return;
    if (players.every(p => !p.alive)) {
      clearActiveRun();
      return;
    }
    let saveState = state;
    let saveDraftIds = draftChoices.map(m => m.id);
    if (state === 'playing' && run.endTransition) {
      const k = run.endTransition.kind;
      if (k === 'gameover' || k === 'victory') {
        clearActiveRun();
        return;
      }
      if (k === 'levelclear') {
        saveState = 'levelclear';
      } else {
        saveState = 'draft';
        if (saveDraftIds.length < 3) {
          saveDraftIds = [...RUN_MUTATIONS].sort(() => Math.random() - 0.5).slice(0, 3).map(m => m.id);
        }
      }
    }
    if (!['playing', 'map', 'draft', 'levelclear'].includes(saveState)) return;

    const payload = {
      v: 1,
      state: saveState,
      run: { ...run, endTransition: null, bannerTimer: 0 },
      cloudRunToken: (typeof window !== 'undefined' && window.__fishCloud && window.__fishCloud.getRunTokenForPause()) || null,
      cam: { x: cam.x, y: cam.y, shake: 0 },
      draftChoiceIds: saveDraftIds,
      players: players.map(p => ({
        index: p.index,
        speciesId: p.species.id,
        skinId: p.skin.id,
        x: p.x, y: p.y, vx: p.vx, vy: p.vy,
        facing: p.facing, size: p.size, tier: p.tier,
        hp: p.hp, maxHp: p.maxHp, alive: p.alive,
        dashCd: p.dashCd, dashMaxCd: p.dashMaxCd, dashTimer: 0,
        invuln: p.invuln, frenzyTimer: p.frenzyTimer,
        chompAnim: 0, eatenCount: p.eatenCount, hidden: !!p.hidden
      })),
      wildFish: saveState === 'playing' ? wildFish.map(wf => ({
        speciesId: wf.species.id,
        x: wf.x, y: wf.y, vx: wf.vx, vy: wf.vy,
        facing: wf.facing, size: wf.size, spawnSize: wf.spawnSize,
        hp: wf.hp, maxHp: wf.maxHp,
        isBoss: !!wf.isBoss, isHunter: !!wf.isHunter,
        speedMult: wf.speedMult || 1.0,
        aiTimer: wf.aiTimer || 0, coilTimer: wf.coilTimer || 0,
        lungeTimer: wf.lungeTimer || 0, lungeAng: wf.lungeAng || 0,
        lungeCd: wf.lungeCd || 0, slamCd: wf.slamCd || 0,
        slamWindup: wf.slamWindup || 0, comboLeft: wf.comboLeft || 0,
        giveUpTimer: wf.giveUpTimer || 0, stunTimer: wf.stunTimer || 0,
        chaseTime: wf.chaseTime || 0, tailBiteCd: wf.tailBiteCd || 0,
        satietyTimer: wf.satietyTimer || 0, wildMeals: wf.wildMeals || 0,
        ventHitCd: wf.ventHitCd || 0
      })) : [],
      pearls: saveState === 'playing' ? pearls.map(pr => ({ ...pr })) : [],
      scenery: saveState === 'playing' ? scenery : null
    };
    try {
      localStorage.setItem(RUN_SAVE_KEY, JSON.stringify(payload));
      savedRunSummary = {
        levelIndex: payload.run.levelIndex || 0,
        stageIndex: saveState === 'map' ? (payload.run.pendingStage || 0) : (payload.run.stageIndex || 0),
        state: saveState
      };
    } catch (_) {}
  }

  function resumeSavedRun() {
    try {
      const raw = localStorage.getItem(RUN_SAVE_KEY);
      if (!raw) { savedRunSummary = null; return false; }
      const snap = JSON.parse(raw);
      if (!snap || !snap.run || !Array.isArray(snap.players) || snap.players.length === 0) {
        clearActiveRun();
        return false;
      }

      run = { ...snap.run, endTransition: null, bannerTimer: 0 };
      ensureCloudBound();
      if (typeof window !== 'undefined' && window.__fishCloud && snap.cloudRunToken) {
        window.__fishCloud.restoreRunTokenFromPause(snap.cloudRunToken);
      }
      players = snap.players.map(pl => {
        const sp = PLAYABLE_SPECIES.find(s => s.id === pl.speciesId) || PLAYABLE_SPECIES[0];
        const sk = FISH_PALETTES.find(pal => pal.id === pl.skinId) || FISH_PALETTES[0];
        return {
          ...pl,
          species: sp,
          skin: sk,
          dashTimer: 0,
          chompAnim: 0
        };
      });

      particles = [];
      floatTexts = [];
      shockwaves = [];
      bubbleClouds = [];

      const lvl = getCurrentLevel();
      const zone = getCurrentZone();
      window.audio.setLevel(run.levelIndex || 0);

      if (snap.state === 'playing') {
        wildFish = (snap.wildFish || []).map(wf => {
          const sp = WILD_SPECIES.find(s => s.id === wf.speciesId);
          return sp ? { ...wf, species: sp, hurtFlash: 0 } : null;
        }).filter(Boolean);
        pearls = (snap.pearls || []).map(pr => ({ ...pr }));
        if (snap.scenery && Array.isArray(snap.scenery.rocks)) {
          scenery = {
            rocks: [], kelps: [], groves: [], wrecks: [], shells: [], bubbles: [], snow: [],
            reefs: [], upwellings: [], seamounts: [], jetstreams: [], eddies: [],
            ...snap.scenery
          };
        } else {
          generateScenery(zone, lvl);
        }
        cam = snap.cam
          ? { x: snap.cam.x || 0, y: snap.cam.y || 0, shake: 0 }
          : { x: WORLD_W / 2 - VIEW_W / 2, y: WORLD_H / 2 - VIEW_H / 2, shake: 0 };
        showMapOverlay = false;
        isPaused = true;
        pauseCursor = 0;
        state = 'playing';
        window.audio.setMode(zone.isBossWave ? 'boss' : 'sea');
      } else if (snap.state === 'draft') {
        const restored = (snap.draftChoiceIds || [])
          .map(id => RUN_MUTATIONS.find(m => m.id === id))
          .filter(Boolean);
        draftChoices = restored.length === 3
          ? restored
          : [...RUN_MUTATIONS].sort(() => Math.random() - 0.5).slice(0, 3);
        draftCursor = 0;
        showMapOverlay = false;
        isPaused = false;
        state = 'draft';
        window.audio.setMode('menu');
      } else if (snap.state === 'levelclear') {
        showMapOverlay = false;
        isPaused = false;
        state = 'levelclear';
        window.audio.setMode('menu');
      } else {
        mapCursor = 0;
        showMapOverlay = false;
        isPaused = false;
        state = 'map';
        window.audio.setMode('menu');
      }
      track('run_resume', {
        level: (run.levelIndex || 0) + 1,
        stage: (run.stageIndex || 0) + 1,
        resume_state: snap.state
      });
      return true;
    } catch (_) {
      clearActiveRun();
      return false;
    }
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
  let achPage = 0;
  let patchPage = 0;
  let tutorialPage = 0;
  let tutorialReturn = 'title';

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
  window.addEventListener('pagehide', saveActiveRun);
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (state === 'playing' && !run.endTransition && !isPaused) {
          isPaused = true;
          pauseCursor = 0;
        }
        saveActiveRun();
      }
    });
  }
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
  let mouseControl = false;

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
    if (window.__tagModalOpen) return;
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
    if (code === 'KeyL') {
      toggleLang();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (window.__tagModalOpen) return;
    keys[e.code] = false;
  });

  canvas.addEventListener('mousemove', (e) => {
    const pt = clientToView(e.clientX, e.clientY);
    mouse.x = pt.x;
    mouse.y = pt.y;
  });

  canvas.addEventListener('mousedown', (e) => {
    if (window.__tagModalOpen) return;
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
    if (window.__tagModalOpen) return;
    e.preventDefault();
    isTouchDevice = true;
    syncViewport();
    window.audio.init();
    if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
      window.screen.orientation.lock('landscape').catch(() => {});
    }

    if (state !== 'playing' || showMapOverlay || isPaused) {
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

      // Top HUD Touch Zones: [MAP] (center), [PAUSE] (top-right)
      if (pt.y <= 28) {
        if (!run.endTransition && pt.x > VIEW_W - 28) {
          touchJoy.active = false;
          touchJoy.dx = 0;
          touchJoy.dy = 0;
          touchJoy.dashHeld = false;
          isPaused = true;
          pauseCursor = 0;
          saveActiveRun();
          window.audio.sfxClick();
          continue;
        }
        if (!run.endTransition && pt.x >= VIEW_W * 0.36 && pt.x <= VIEW_W - 28) {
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

  // Game State Machine (Single-Player)
  let state = 'title';
  let titleCursor = 0;
  let selectedFishIdx = Math.max(0, PLAYABLE_SPECIES.findIndex(s => s.id === saveData.selectedFish));
  let selectedPaletteIdx = Math.max(0, FISH_PALETTES.findIndex(p => p.id === saveData.selectedPalette));
  let shrineCursor = 0;
  let lobbyFocus = 0; // 0: Fish, 1: Palette, 2: Mouse toggle, 3: Bottom buttons
  let lobbyBtn = 1;   // 0: Back, 1: Dive
  let codexCursor = 2; // 0: Back, 1: Prev, 2: Next
  let achCursor = 1;   // 0: Back, 1: Switch Page
  let patchCursor = 1; // 0: Back, 1: Older, 2: Newer
  let lbPage = 0;      // Mobile Top 10 page (0: 1-5, 1: 6-10)
  let lbCursor = 0;    // Desktop Leaderboard button cursor
  let lobbyReturn = 'title'; // 'title' or 'mp_lobby'
  let mpCursor = 0;
  let mpResults = null;
  let mpGuestWait = null; // { en, et } when waiting for host between stages
  let mpNetTimer = 0;
  let mpBound = false;
  let mpInitialInviteHandled = false;
  let nextWildId = 1;
  const MP_SLOT_COLORS = [PALETTE.SWE_GOLD, PALETTE.ICE_BLUE, PALETTE.MOSS_GREEN, PALETTE.CORAL];

  function getMP() {
    return typeof window !== 'undefined' ? window.__fishMP : null;
  }
  function isMPActive() {
    const mp = getMP();
    return Boolean(mp && mp.getState().active);
  }
  function isMPHost() {
    const mp = getMP();
    return Boolean(mp && mp.getState().role === 'host');
  }
  function isMPGuest() {
    const mp = getMP();
    return Boolean(mp && mp.getState().role === 'guest');
  }
  function getMPMode() {
    const mp = getMP();
    return mp && mp.getState().active ? mp.getState().mode : 'solo';
  }
  function getLocalPlayer() {
    const mp = getMP();
    if (mp && mp.getState().active) {
      const lid = mp.getState().localId;
      const found = players.find(p => p.peerId === lid);
      if (found) return found;
    }
    return players[0] || null;
  }
  function getCameraFocusPlayer() {
    const local = getLocalPlayer();
    if (local && local.alive) return local;
    const anyAlive = players.find(p => p.alive);
    return anyAlive || local || players[0] || null;
  }
  function getLocalMPProfile() {
    const spec = PLAYABLE_SPECIES[selectedFishIdx % PLAYABLE_SPECIES.length] || PLAYABLE_SPECIES[0];
    const pal = FISH_PALETTES[selectedPaletteIdx % FISH_PALETTES.length] || FISH_PALETTES[0];
    const safeFish = isFishUnlocked(spec.id) ? spec.id : 'herring';
    const safePal = isPaletteUnlocked(pal.id) ? pal.id : 'natural';
    const name = saveData.playerTag || `FISH${Math.floor(10 + (saveData.totalRuns || 0) % 89)}`;
    return { name, fishId: safeFish, paletteId: safePal };
  }

  function makePlayerEntity(slotIdx, peerId, name, fishId, paletteId, isPvP) {
    const spec = PLAYABLE_SPECIES.find(s => s.id === fishId) || PLAYABLE_SPECIES[0];
    const skin = FISH_PALETTES.find(p => p.id === paletteId) || FISH_PALETTES[0];
    // Fair equal footing in PvP; Shrine upgrades apply in Co-op/Solo
    const startSize = isPvP ? 12.0 : 12.0 * (1 + getUpgradeLevel('startSize') * 0.05);
    const maxHp = (isPvP ? 3 : (3 + getUpgradeLevel('maxHearts'))) + spec.hpBonus;
    const dashMaxCd = isPvP
      ? 1.55 * spec.dashCdMult
      : 1.55 * spec.dashCdMult * Math.pow(0.94, getUpgradeLevel('hydroDash'));
    return {
      index: slotIdx,
      slot: slotIdx,
      peerId: peerId || null,
      name: name || `P${slotIdx + 1}`,
      species: spec,
      skin,
      x: WORLD_W / 2,
      y: WORLD_H / 2,
      tx: WORLD_W / 2,
      ty: WORLD_H / 2,
      vx: 0,
      vy: 0,
      facing: 1,
      size: startSize,
      tier: 1,
      hp: maxHp,
      maxHp,
      alive: true,
      dashCd: 0,
      dashMaxCd,
      dashTimer: 0,
      invuln: 1.8,
      frenzyTimer: 0,
      chompAnim: 0,
      eatenCount: 0,
      kills: 0
    };
  }

  function buildMPResults(isPvP, winReasonEn, winReasonEt) {
    const ranked = [...players].sort((a, b) => {
      if (isPvP && a.alive !== b.alive) return a.alive ? -1 : 1;
      if ((b.kills || 0) !== (a.kills || 0)) return (b.kills || 0) - (a.kills || 0);
      return (b.size || 0) - (a.size || 0);
    });
    return {
      mode: isPvP ? 'pvp' : 'coop',
      titleEn: winReasonEn,
      titleEt: winReasonEt,
      rows: ranked.map((p, idx) => ({
        rank: idx + 1,
        peerId: p.peerId,
        slot: p.slot || 0,
        name: p.name || `P${idx + 1}`,
        fishId: p.species.id,
        size: Math.round((p.size || 12) * 10) / 10,
        kills: p.kills || 0,
        eaten: p.eatenCount || 0,
        alive: Boolean(p.alive)
      }))
    };
  }

  function broadcastHostWave() {
    const mp = getMP();
    if (!mp || !isMPHost()) return;
    mp.broadcastCtrl({
      type: 'wave',
      mode: getMPMode(),
      levelIndex: run.levelIndex || 0,
      stageIndex: run.stageIndex || 0,
      nodeIndex: run.nodeIndex || 0,
      loopCount: run.loopCount || 0,
      scenery: {
        rocks: scenery.rocks,
        kelps: scenery.kelps,
        groves: scenery.groves,
        wrecks: scenery.wrecks,
        reefs: scenery.reefs,
        upwellings: scenery.upwellings,
        seamounts: scenery.seamounts,
        jetstreams: scenery.jetstreams,
        eddies: scenery.eddies
      }
    });
  }

  function broadcastHostSnapshot() {
    const mp = getMP();
    if (!mp || !isMPHost()) return;
    mp.broadcastSnapshot({
      p: players.map(p => [
        p.peerId, p.name, p.slot || 0, p.species.id, p.skin.id,
        Math.round(p.x), Math.round(p.y), p.facing,
        Math.round(p.size * 10) / 10, p.hp, p.maxHp,
        p.alive ? 1 : 0, p.hidden ? 1 : 0,
        Math.round(p.dashCd * 10) / 10, Math.round(p.dashMaxCd * 100) / 100,
        p.dashTimer > 0 ? 1 : 0, p.invuln > 0 ? 1 : 0,
        p.kills || 0, p.eatenCount || 0
      ]),
      wf: wildFish.map(w => [
        w.netId || 0, w.species.id,
        Math.round(w.x), Math.round(w.y), w.facing,
        Math.round(w.size * 10) / 10,
        Math.round(w.hp * 10) / 10, w.maxHp || 1,
        w.isBoss ? 1 : 0, w.stunTimer > 0 ? 1 : 0,
        w.coilTimer > 0 ? 1 : 0, Math.round((w.slamWindup || 0) * 100) / 100,
        w.lungeTimer > 0 ? 1 : 0, Math.round((w.lungeAng || 0) * 100) / 100,
        w.hurtFlash > 0 ? 1 : 0, w.giveUpTimer > 0 ? 1 : 0
      ]),
      pr: pearls.map(pr => [Math.round(pr.x), Math.round(pr.y)]),
      wp: Math.round(run.waveProgress || 0),
      et: run.endTransition
        ? [run.endTransition.kind, Math.round(run.endTransition.timer * 10) / 10, run.endTransition.maxTimer]
        : null
    });
  }

  function applyGuestSnapshot(snap) {
    if (!snap || !Array.isArray(snap.p)) return;
    const prevByPeer = new Map();
    players.forEach(p => { if (p.peerId) prevByPeer.set(p.peerId, p); });

    players = snap.p.map((arr, idx) => {
      const [peerId, name, slot, speciesId, paletteId, x, y, facing, size, hp, maxHp, alive, hidden, dashCd, dashMaxCd, dashing, inv, kills, eaten] = arr;
      const old = prevByPeer.get(peerId);
      const spec = PLAYABLE_SPECIES.find(s => s.id === speciesId) || PLAYABLE_SPECIES[0];
      const skin = FISH_PALETTES.find(p => p.id === paletteId) || FISH_PALETTES[0];
      return {
        index: idx,
        slot,
        peerId,
        name,
        species: spec,
        skin,
        x: old ? old.x : x,
        y: old ? old.y : y,
        tx: x,
        ty: y,
        vx: 0,
        vy: 0,
        facing,
        size,
        tier: Math.floor(size / 12) + 1,
        hp,
        maxHp,
        alive: Boolean(alive),
        hidden: Boolean(hidden),
        dashCd,
        dashMaxCd: dashMaxCd || 1.55,
        dashTimer: dashing ? 0.15 : 0,
        invuln: inv ? 0.4 : 0,
        frenzyTimer: 0,
        chompAnim: old && eaten > (old.eatenCount || 0) ? 1.0 : (old ? old.chompAnim : 0),
        eatenCount: eaten,
        kills
      };
    });

    const prevWf = new Map();
    wildFish.forEach(w => { if (w.netId) prevWf.set(w.netId, w); });
    wildFish = (snap.wf || []).map(arr => {
      const [netId, spId, x, y, facing, size, hp, maxHp, isBoss, stun, coil, slamW, lunge, lungeAng, hurt, giveUp] = arr;
      const sp = WILD_SPECIES.find(s => s.id === spId) || WILD_SPECIES[0];
      const old = prevWf.get(netId);
      return {
        netId,
        species: sp,
        x: old ? old.x : x,
        y: old ? old.y : y,
        tx: x,
        ty: y,
        facing,
        size,
        hp,
        maxHp,
        isBoss: Boolean(isBoss),
        stunTimer: stun ? 0.3 : 0,
        coilTimer: coil ? 0.3 : 0,
        slamWindup: slamW || 0,
        lungeTimer: lunge ? 0.2 : 0,
        lungeAng: lungeAng || 0,
        hurtFlash: hurt ? 0.15 : 0,
        giveUpTimer: giveUp ? 0.5 : 0
      };
    });

    pearls = (snap.pr || []).map((arr, idx) => ({ x: arr[0], y: arr[1], bob: idx * 0.9, life: 5, vx: 0, vy: 0 }));
    run.waveProgress = snap.wp || 0;
    run.endTransition = snap.et
      ? { kind: snap.et[0], timer: snap.et[1], maxTimer: snap.et[2] }
      : null;
  }

  function startMultiplayerMatch() {
    const mp = getMP();
    if (!mp || !isMPHost()) return;
    const st = mp.getState();
    const isPvP = st.mode === 'pvp';
    const startLvl = isPvP ? (st.level || 0) : 0;

    run = {
      levelIndex: startLvl,
      waveIndex: 0,
      stageIndex: isPvP ? 2 : 0,
      nodeIndex: 0,
      loopCount: 0,
      routeHistory: [],
      availableNodes: [0],
      waveProgress: 0,
      pearlsEarned: 0,
      fishEaten: 0,
      stagesCleared: 0,
      maxSize: 12,
      bossSpawned: false,
      bossDefeated: false,
      endTransition: null,
      pearlChanceBonus: 0,
      bannerTimer: 3.2
    };

    players = st.members.map((m, idx) =>
      makePlayerEntity(idx, m.id, m.name, m.fishId, m.paletteId, isPvP)
    );
    mpResults = null;
    mpGuestWait = null;
    mp.setPlaying(true);
    window.audio.setLevel(startLvl);

    mp.broadcastCtrl({ type: 'start', mode: st.mode, levelIndex: startLvl });
    if (isPvP) {
      startWaveNode(2, 0);
    } else {
      startWaveNode(0, 0);
    }
  }

  function handleMPCtrlMessage(msg) {
    if (!msg || !msg.type) return;
    if (msg.type === 'wave') {
      run.levelIndex = msg.levelIndex || 0;
      run.stageIndex = msg.stageIndex || 0;
      run.nodeIndex = msg.nodeIndex || 0;
      run.loopCount = msg.loopCount || 0;
      run.waveProgress = 0;
      run.endTransition = null;
      run.bannerTimer = 3.0;
      mpGuestWait = null;
      mpResults = null;
      scenery = {
        rocks: [], kelps: [], groves: [], wrecks: [], shells: [], bubbles: [], snow: [],
        reefs: [], upwellings: [], seamounts: [], jetstreams: [], eddies: [],
        ...(msg.scenery || {})
      };
      for (let i = 0; i < 40; i++) {
        scenery.bubbles.push({ x: Math.random() * WORLD_W, y: Math.random() * WORLD_H, spd: 12 + Math.random() * 18, r: 1 + Math.floor(Math.random() * 2) });
      }
      for (let i = 0; i < 50; i++) {
        scenery.snow.push({ x: Math.random() * WORLD_W, y: Math.random() * WORLD_H, spd: 5 + Math.random() * 10 });
      }
      particles = [];
      floatTexts = [];
      shockwaves = [];
      bubbleClouds = [];
      isPaused = false;
      showMapOverlay = false;
      state = 'playing';
      window.audio.setLevel(run.levelIndex);
      const z = getCurrentZone();
      window.audio.setMode(msg.mode === 'pvp' ? 'sea' : (z.isBossWave ? 'boss' : 'sea'));
    } else if (msg.type === 'pearl') {
      changePearls(msg.amount || 1);
      writeSave();
      window.audio.sfxPearl();
    } else if (msg.type === 'sfx') {
      if (msg.kind === 'eat') window.audio.sfxEat(0.6);
      else if (msg.kind === 'hurt') window.audio.sfxHurt();
      else if (msg.kind === 'dash') window.audio.sfxDash();
      else if (msg.kind === 'clear') window.audio.sfxLevelClear();
    } else if (msg.type === 'wait') {
      mpGuestWait = { en: msg.en || 'WAITING FOR HOST...', et: msg.et || 'OOTAN LOOJAT...' };
      state = 'mp_wait';
      window.audio.setMode('menu');
    } else if (msg.type === 'results') {
      mpResults = msg.results || null;
      if (msg.bonusPearls > 0) {
        changePearls(msg.bonusPearls);
        writeSave(true);
      }
      state = 'mp_results';
      window.audio.setMode('menu');
    } else if (msg.type === 'return_lobby') {
      mpResults = null;
      mpGuestWait = null;
      state = 'mp_lobby';
      window.audio.setMode('menu');
    }
  }

  function ensureMPBound() {
    const mp = getMP();
    if (!mp) return false;
    if (!mpBound) {
      mpBound = true;
      mp.onEvent((evType, payload) => {
        if (evType === 'snapshot' && isMPGuest()) {
          applyGuestSnapshot(payload);
        } else if (evType === 'ctrl' && payload && payload.from === 'host') {
          handleMPCtrlMessage(payload.msg);
        } else if (evType === 'disconnect') {
          pushToast({
            kind: 'ach',
            title: L('ROOM DISCONNECTED', 'ÜHENDUS KATKES'),
            sub: L('HOST CLOSED THE ROOM', 'RUUMI LOOJA LAHKUS'),
            color: PALETTE.CORAL
          });
          if (['playing', 'mp_wait', 'mp_results'].includes(state)) {
            state = 'mp_lobby';
            window.audio.setMode('menu');
          }
        }
      });
    }
    if (!mpInitialInviteHandled && typeof window !== 'undefined' && window.__initialRoomCode) {
      mpInitialInviteHandled = true;
      const invCode = window.__initialRoomCode;
      window.__initialRoomCode = null;
      try {
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, '', cleanUrl);
      } catch (_) {}
      state = 'mp_lobby';
      mp.joinRoom(invCode, getLocalMPProfile());
    }
    return true;
  }

  function updatePlayingGuest(dt) {
    if (run.bannerTimer > 0) run.bannerTimer -= dt;
    if (cam.shake > 0) cam.shake = Math.max(0, cam.shake - dt * 18);

    if (consumeKey('Escape', 'KeyP')) {
      isPaused = !isPaused;
      pauseCursor = 0;
      window.audio.sfxClick();
      return;
    }
    if (isPaused) {
      if (consumeKey('ArrowUp', 'KeyW')) { pauseCursor = (pauseCursor + 3) % 4; window.audio.sfxClick(); }
      if (consumeKey('ArrowDown', 'KeyS')) { pauseCursor = (pauseCursor + 1) % 4; window.audio.sfxClick(); }
      if (consumeKey('Enter', 'Space')) {
        if (pauseCursor === 0) { isPaused = false; window.audio.sfxClick(); }
        else if (pauseCursor === 1) { window.audio.toggleMute(); }
        else {
          isPaused = false;
          const mp = getMP();
          if (mp) mp.leaveRoom();
          state = 'title';
          window.audio.setMode('menu');
          window.audio.sfxClick();
        }
      }
      return;
    }

    const me = getLocalPlayer();
    const inp = getPlayerInput(me || { x: WORLD_W / 2, y: WORLD_H / 2 });
    mpNetTimer += dt;
    if (inp.dash || mpNetTimer >= 0.04) {
      mpNetTimer = 0;
      const mp = getMP();
      if (mp) mp.sendInputToHost(inp);
    }

    // Smooth 60 FPS interpolation toward latest Host snapshot
    const lerpAmt = Math.min(1, 18 * dt);
    players.forEach(p => {
      if (typeof p.tx === 'number') {
        p.x += (p.tx - p.x) * lerpAmt;
        p.y += (p.ty - p.y) * lerpAmt;
      }
      if (p.chompAnim > 0) p.chompAnim = Math.max(0, p.chompAnim - dt * 5);
    });
    wildFish.forEach(w => {
      if (typeof w.tx === 'number') {
        w.x += (w.tx - w.x) * lerpAmt;
        w.y += (w.ty - w.y) * lerpAmt;
      }
    });

    scenery.bubbles.forEach(b => { b.y -= b.spd * dt; if (b.y < 15) { b.y = WORLD_H - 18; b.x = Math.random() * WORLD_W; } });
    scenery.snow.forEach(s => { s.x += s.spd * dt; s.y += s.spd * 0.28 * dt; if (s.x > WORLD_W) s.x -= WORLD_W; if (s.y > WORLD_H) s.y = 20; });

    const focus = getCameraFocusPlayer();
    if (focus) {
      const targetCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, focus.x - VIEW_W / 2));
      const targetCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, focus.y - VIEW_H / 2));
      cam.x += (targetCamX - cam.x) * Math.min(1, 9 * dt);
      cam.y += (targetCamY - cam.y) * Math.min(1, 9 * dt);
    }
  }
  let mapFocus = 0;    // 0: Route nodes, 1: Bottom buttons
  let mapBtn = 1;      // 0: Switch/Abort, 1: Dive
  let endCursor = 0;   // 0: Primary top button, 1: Try Again, 2: Main Menu
  let draftChoices = [];
  let draftCursor = 0;
  let mapCursor = 0;
  let showMapOverlay = false;
  let isPaused = false;
  let pauseCursor = 0;
  let confirmReset = false;

  // Active Run Entities
  let players = [];
  let wildFish = [];
  let pearls = [];
  let particles = [];
  let floatTexts = [];
  let shockwaves = [];
  let bubbleClouds = []; // Dash decoy wakes that blind chasing predators!
  let scenery = {
    rocks: [], kelps: [], groves: [], wrecks: [], shells: [], bubbles: [], snow: [],
    reefs: [], upwellings: [], seamounts: [], jetstreams: [], eddies: []
  };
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
    changePearls(count);
    run.pearlsEarned = (run.pearlsEarned || 0) + count;
    writeSave();
    if (isMPHost()) {
      const mp = getMP();
      if (mp) mp.broadcastCtrl({ type: 'pearl', amount: count });
    }
    return count;
  }

  // Build Detailed Underwater Scenery tailored to the active Sea Region & Route Node!
  function generateScenery(zone, level) {
    const theme = level ? level.theme : 'baltic';
    scenery.rocks = [];
    scenery.kelps = [];
    scenery.groves = [];
    scenery.wrecks = [];
    scenery.shells = [];
    scenery.bubbles = [];
    scenery.snow = [];
    scenery.reefs = [];
    scenery.upwellings = [];
    scenery.seamounts = [];
    scenery.jetstreams = [];
    scenery.eddies = [];

    const groveCount = zone ? zone.groves : 9;
    const wreckCount = zone ? zone.wrecks : 4;

    // Level 2 (North Sea / Põhjameri): Coastal Granite Skerry Reefs & Tidal Upwelling Currents!
    if (theme === 'northsea') {
      const reefCount = (zone && zone.reefs) || 6;
      const spacing = (WORLD_W - 180) / Math.max(1, reefCount);
      for (let i = 0; i < reefCount; i++) {
        const bw = 64 + Math.floor(Math.random() * 44);
        const bh = 80 + Math.floor(Math.random() * 75);
        let bx = 90 + i * spacing + (Math.random() - 0.5) * 40;
        if (Math.abs(bx + bw / 2 - WORLD_W / 2) < 95) {
          bx += bx < WORLD_W / 2 ? -95 : 95;
        }
        scenery.reefs.push({
          x: Math.max(36, Math.min(WORLD_W - bw - 36, bx)),
          y: 20,
          w: bw,
          h: bh,
          kind: 'skerry'
        });
      }
      // Mid-water granite reef boulders
      const midBlocks = zone && zone.isBossWave ? 2 : 3;
      for (let i = 0; i < midBlocks; i++) {
        const bw = 54 + Math.floor(Math.random() * 24);
        const bh = 44 + Math.floor(Math.random() * 22);
        const bx = i === 0 ? 290 : (i === 1 ? WORLD_W - 350 : WORLD_W / 2 - 220 + (Math.random() < 0.5 ? -140 : 140));
        const by = 435 + (i % 2) * 135 + (Math.random() - 0.5) * 45;
        scenery.reefs.push({ x: bx, y: by, w: bw, h: bh, kind: 'boulder' });
      }

      const upCount = (zone && zone.upwellings) || 4;
      for (let i = 0; i < upCount; i++) {
        const gx = 150 + i * Math.floor((WORLD_W - 300) / Math.max(1, upCount - 1)) + (Math.random() - 0.5) * 55;
        scenery.upwellings.push({
          x: Math.max(90, Math.min(WORLD_W - 90, gx)),
          w: 44,
          strength: 122,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    // Level 3 (Atlantic Ocean / Atlandi ookean): Mid-Atlantic Seamount Spires, Gulf Stream Jetstreams & Oceanic Eddies!
    if (theme === 'atlantic') {
      const mountCount = (zone && zone.seamounts) || 5;
      if (zone && zone.isBossWave) {
        // Symmetric Swordfish Arena seamounts — bait spear charges into rock spires!
        const arenaCoords = [
          { x: 260, y: 220, w: 46, h: 175 },
          { x: WORLD_W - 306, y: 220, w: 46, h: 175 },
          { x: 430, y: 495, w: 48, h: 170 },
          { x: WORLD_W - 478, y: 495, w: 48, h: 170 },
          { x: WORLD_W / 2 - 24, y: 125, w: 48, h: 135 }
        ];
        arenaCoords.forEach(p => scenery.seamounts.push({ ...p, ridge: Math.random() * 10 }));
      } else {
        const spacing = (WORLD_W - 260) / Math.max(1, mountCount - 1);
        for (let i = 0; i < mountCount; i++) {
          const pw = 42 + Math.floor(Math.random() * 18);
          const ph = 140 + Math.floor(Math.random() * 75);
          let px = 130 + i * spacing + (Math.random() - 0.5) * 45;
          let py = (i % 2 === 0 ? 175 : 440) + (Math.random() - 0.5) * 55;
          if (Math.hypot(px + pw / 2 - WORLD_W / 2, py + ph / 2 - WORLD_H * 0.48) < 135) {
            py = py < WORLD_H * 0.48 ? 110 : 540;
          }
          scenery.seamounts.push({
            x: Math.max(60, Math.min(WORLD_W - pw - 60, px)),
            y: Math.max(70, Math.min(WORLD_H - ph - 75, py)),
            w: pw,
            h: ph,
            ridge: Math.random() * 10
          });
        }
      }

      const jsCount = (zone && zone.jetstreams) || 2;
      const laneYs = jsCount >= 3 ? [165, 420, 650] : [205, 585];
      for (let i = 0; i < jsCount; i++) {
        scenery.jetstreams.push({
          y: laneYs[i % laneYs.length],
          h: 56,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 98 + (run.stageIndex || 0) * 6,
          phase: Math.random() * 100
        });
      }

      const eddyCount = (zone && zone.eddies) || 4;
      for (let i = 0; i < eddyCount; i++) {
        const ex = 160 + i * Math.floor((WORLD_W - 320) / Math.max(1, eddyCount - 1)) + (Math.random() - 0.5) * 50;
        const ey = (i % 2 === 0 ? 320 : 600) + (Math.random() - 0.5) * 55;
        const cycle = 7.4;
        scenery.eddies.push({
          x: Math.max(95, Math.min(WORLD_W - 95, ex)),
          y: Math.max(140, Math.min(WORLD_H - 120, ey)),
          r: 46,
          cycle,
          timer: (i / Math.max(1, eddyCount)) * cycle,
          state: 'calm',
          spinDir: i % 2 === 0 ? 1 : -1
        });
      }
    }

    // Mid-water Stealth Groves (Baltic Bladderwrack / North Sea Laminaria Kelp / Atlantic Sargassum Seaweed)
    const groveCols = theme === 'northsea'
      ? [PALETTE.LTU_GREEN, PALETTE.MOSS_GREEN]
      : (theme === 'atlantic' ? [PALETTE.SWE_TEAL, PALETTE.AMBER] : [PALETTE.LTU_GREEN, PALETTE.SWE_TEAL]);

    const overlapsObstacle = (gx, gy, r) => {
      for (const ob of scenery.reefs) {
        if (gx + r > ob.x - 10 && gx - r < ob.x + ob.w + 10 && gy + r > ob.y - 10 && gy - r < ob.y + ob.h + 10) return true;
      }
      for (const ob of scenery.seamounts) {
        if (gx + r > ob.x - 10 && gx - r < ob.x + ob.w + 10 && gy + r > ob.y - 10 && gy - r < ob.y + ob.h + 10) return true;
      }
      return false;
    };

    for (let i = 0; i < groveCount; i++) {
      const cols = Math.ceil(groveCount / 2);
      const colIdx = i % cols;
      const rowIdx = Math.floor(i / cols);
      const spacingX = (WORLD_W - 220) / Math.max(1, cols - 1);
      let gx = 110 + colIdx * spacingX + (Math.random() - 0.5) * 65;
      let gy = (rowIdx === 0 ? 270 : 555) + (Math.random() - 0.5) * 85;
      for (let tries = 0; tries < 8 && overlapsObstacle(gx, gy, 36); tries++) {
        gx = 110 + Math.random() * (WORLD_W - 220);
        gy = 210 + Math.random() * (WORLD_H - 340);
      }
      scenery.groves.push({
        x: gx,
        y: gy,
        r: 34,
        phase: Math.random() * Math.PI * 2,
        col: groveCols[i % groveCols.length],
        theme
      });
    }

    // Seafloor Boulders (Baltic Glacial Boulders / North Sea Granite / Atlantic Dark Slate)
    for (let x = 0; x < WORLD_W; x += 42 + Math.random() * 44) {
      const mossCol = theme === 'northsea'
        ? (Math.random() < 0.6 ? PALETTE.MOSS_GREEN : PALETTE.SEAL_GREY)
        : (theme === 'atlantic'
          ? (Math.random() < 0.5 ? PALETTE.SWE_TEAL : PALETTE.DEEP_BLUE)
          : (Math.random() < 0.55 ? PALETTE.LTU_GREEN : PALETTE.DEEP_BLUE));
      const shadeCol = theme === 'northsea'
        ? (Math.random() < 0.5 ? PALETTE.SEAL_DARK : '#102B33')
        : (theme === 'atlantic' ? '#07172E' : (Math.random() < 0.5 ? PALETTE.DARK_NAVY : PALETTE.BLACK));
      scenery.rocks.push({
        x,
        w: 34 + Math.floor(Math.random() * 52),
        h: 16 + Math.floor(Math.random() * 34),
        moss: mossCol,
        shade: shadeCol
      });
    }

    // Sunken Ships (Baltic Wooden Wrecks / North Sea Steel Trawler Ribs / Atlantic Ocean Wrecks)
    for (let i = 0; i < wreckCount; i++) {
      scenery.wrecks.push({
        x: 120 + i * Math.floor((WORLD_W - 240) / Math.max(1, wreckCount)) + Math.random() * 65,
        ribs: 4 + Math.floor(Math.random() * 3),
        h: 24 + Math.floor(Math.random() * 14),
        theme
      });
    }

    // Seafloor Shells & Pebbles
    for (let i = 0; i < 28; i++) {
      const shCol = theme === 'northsea'
        ? (i % 3 === 0 ? PALETTE.SAND : PALETTE.SILVER)
        : (theme === 'atlantic'
          ? (i % 3 === 0 ? PALETTE.ICE_BLUE : PALETTE.OFF_WHITE)
          : (i % 4 === 0 ? PALETTE.SWE_GOLD : (i % 2 === 0 ? PALETTE.OFF_WHITE : PALETTE.LAT_CARMINE)));
      scenery.shells.push({
        x: 20 + Math.random() * (WORLD_W - 40),
        col: shCol
      });
    }

    // Seafloor Seaweed
    const kelpColors = theme === 'northsea'
      ? [PALETTE.LTU_GREEN, PALETTE.MOSS_GREEN, PALETTE.SWE_TEAL, PALETTE.UMBER]
      : (theme === 'atlantic'
        ? [PALETTE.SWE_TEAL, PALETTE.BLUE, PALETTE.AMBER, PALETTE.LTU_GREEN]
        : [PALETTE.LTU_GREEN, PALETTE.SWE_TEAL, PALETTE.BLUE, PALETTE.LAT_CARMINE]);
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

  function getCurrentLevel() {
    const idx = Math.max(0, Math.min(LEVELS.length - 1, run.levelIndex || 0));
    return LEVELS[idx];
  }

  function getCurrentLevelStages() {
    return getCurrentLevel().stages;
  }

  // Smooth Solid-Obstacle Collision Push-Out for North Sea Granite Reefs & Atlantic Seamount Spires
  function resolveObstacleCollision(ent) {
    const rx = Math.max(7, ent.size * 0.34);
    const ry = Math.max(5, ent.size * 0.22);
    const obstacles = scenery.reefs.length ? scenery.reefs : scenery.seamounts;
    let hitObs = null;

    for (let i = 0; i < obstacles.length; i++) {
      const ob = obstacles[i];
      const cx = Math.max(ob.x, Math.min(ent.x, ob.x + ob.w));
      const cy = Math.max(ob.y, Math.min(ent.y, ob.y + ob.h));
      const dx = ent.x - cx;
      const dy = ent.y - cy;
      const nx = dx / rx;
      const ny = dy / ry;

      if (nx * nx + ny * ny < 1.0) {
        hitObs = ob;
        if (dx === 0 && dy === 0) {
          const left = ent.x - ob.x;
          const right = ob.x + ob.w - ent.x;
          const top = ent.y - ob.y;
          const bottom = ob.y + ob.h - ent.y;
          const m = Math.min(left, right, top, bottom);
          if (m === left) { ent.x = ob.x - rx; if (ent.vx > 0) ent.vx *= -0.35; }
          else if (m === right) { ent.x = ob.x + ob.w + rx; if (ent.vx < 0) ent.vx *= -0.35; }
          else if (m === top) { ent.y = ob.y - ry; if (ent.vy > 0) ent.vy *= -0.35; }
          else { ent.y = ob.y + ob.h + ry; if (ent.vy < 0) ent.vy *= -0.35; }
        } else {
          const dist = Math.hypot(nx, ny) || 0.001;
          const push = 1.02 - dist;
          ent.x += (nx / dist) * push * rx;
          ent.y += (ny / dist) * push * ry;
          if (Math.abs(nx) > Math.abs(ny)) {
            if ((nx > 0 && ent.vx < 0) || (nx < 0 && ent.vx > 0)) ent.vx *= -0.35;
          } else {
            if ((ny > 0 && ent.vy < 0) || (ny < 0 && ent.vy > 0)) ent.vy *= -0.35;
          }
        }
      }
    }
    return hitObs;
  }

  // Start a New Single-Player Run -> Always begins at Level 1 (Läänemeri) and progresses 1 -> 2 -> 3 in order!
  function startNewRun() {
    // Ensure selected fish & palette are unlocked (fallback to starter if user was browsing locked preview)
    if (!isFishUnlocked(PLAYABLE_SPECIES[selectedFishIdx].id)) {
      selectedFishIdx = Math.max(0, PLAYABLE_SPECIES.findIndex(s => s.id === saveData.selectedFish && isFishUnlocked(s.id)));
      if (!isFishUnlocked(PLAYABLE_SPECIES[selectedFishIdx].id)) selectedFishIdx = 0;
    }
    if (!isPaletteUnlocked(FISH_PALETTES[selectedPaletteIdx].id)) {
      selectedPaletteIdx = Math.max(0, FISH_PALETTES.findIndex(p => p.id === saveData.selectedPalette && isPaletteUnlocked(p.id)));
      if (!isPaletteUnlocked(FISH_PALETTES[selectedPaletteIdx].id)) selectedPaletteIdx = 0;
    }

    const spec = PLAYABLE_SPECIES[selectedFishIdx];
    const skin = FISH_PALETTES[selectedPaletteIdx];
    saveData.selectedFish = spec.id;
    saveData.selectedPalette = skin.id;

    run = {
      levelIndex: 0,
      waveIndex: 0,
      stageIndex: 0,
      nodeIndex: 0,
      loopCount: 0,
      routeHistory: [],
      availableNodes: [0],
      waveProgress: 0,
      pearlsEarned: 0,
      fishEaten: 0,
      stagesCleared: 0,
      maxSize: 0,
      bossSpawned: false,
      bossDefeated: false,
      endTransition: null,
      pearlChanceBonus: 0,
      bannerTimer: 3.2
    };

    saveData.totalRuns = (saveData.totalRuns || 0) + 1;
    saveData.discovered[spec.id] = true;
    writeSave();

    const baseSize = 12.0 * (1 + getUpgradeLevel('startSize') * 0.05);
    run.maxSize = baseSize;
    ensureCloudBound();
    if (typeof window !== 'undefined' && window.__fishCloud && window.__fishCloud.isSignedIn()) {
      window.__fishCloud.beginRunSession({
        fishId: spec.id,
        startSizeUpgrade: getUpgradeLevel('startSize')
      });
    }
    const baseHearts = 3 + getUpgradeLevel('maxHearts');
    const maxHp = baseHearts + spec.hpBonus;

    players = [{
      index: 0,
      species: spec,
      skin: skin,
      x: WORLD_W / 2,
      y: WORLD_H / 2,
      vx: 0,
      vy: 0,
      facing: 1,
      size: baseSize,
      tier: 1,
      hp: maxHp,
      maxHp: maxHp,
      alive: true,
      dashCd: 0,
      dashMaxCd: 1.55 * spec.dashCdMult * Math.pow(0.94, getUpgradeLevel('hydroDash')),
      dashTimer: 0,
      invuln: 1.5,
      frenzyTimer: 0,
      chompAnim: 0,
      eatenCount: 0
    }];

    window.audio.setLevel(0);
    clearActiveRun();
    track('run_start', {
      fish: spec.id,
      palette: skin.id,
      lang: currentLang,
      is_mobile: isMobileUI
    });
    openRouteMap(0, [0]);
    if (!saveData.tutorialSeen) {
      tutorialPage = 0;
      tutorialReturn = 'map';
      state = 'tutorial';
    }
  }

  function openRouteMap(nextStageIdx, allowedNodes) {
    const stages = getCurrentLevelStages();
    if (nextStageIdx >= stages.length) {
      // Completed all 5 stages of current level -> Advance to Next Level (or Endless Loop+ after Level 3!)
      run.levelIndex = (run.levelIndex || 0) + 1;
      if (run.levelIndex >= LEVELS.length) {
        run.levelIndex = 0;
        run.loopCount += 1;
      }
      run.routeHistory = [];
      nextStageIdx = 0;
      allowedNodes = [0];
      window.audio.setLevel(run.levelIndex);
    }
    run.pendingStage = nextStageIdx;
    run.availableNodes = allowedNodes;
    mapCursor = 0;
    showMapOverlay = false;
    isPaused = false;
    state = 'map';
    window.audio.setMode('menu');
    if (isMPHost()) {
      const mp = getMP();
      if (mp) mp.broadcastCtrl({ type: 'wait', en: 'HOST CHOOSING NEXT SEA ROUTE...', et: 'LOOJA VALIB JÄRGMIST MERETEED...' });
    }
    saveActiveRun();
  }

  const ENDLESS_ZONE = {
    id: 'endless_abyss',
    stage: 0,
    en: 'ENDLESS DEEP+',
    est: 'LÕPMATU SÜGAVIK+',
    enSub: 'NO SCALE CAP - RELENTLESS DANGER!',
    sub: 'PIIRANGUTA OHT - JÄÄ ELLU!',
    flagId: 'iceland',
    depth: 'ABYSS',
    quota: 999999,
    danger: 5,
    preyRatio: 0.42,
    groves: 5,
    wrecks: 4,
    seamounts: 5,
    jetstreams: 3,
    eddies: 4,
    predSpeedMult: 1.16,
    maxApex: 5,
    maxRelRatio: 1.95,
    chaseLimit: 5.0,
    pearlWaveMult: 2.20,
    entryHeal: 0,
    entryPearls: 0,
    isBossWave: false,
    topCol: '#041630',
    midCol: '#020B1C',
    botCol: '#000308',
    currentX: 16,
    next: []
  };

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function startEndlessStage() {
    run.isEndless = true;
    run.endlessTime = 0;
    run.endlessEaten = 0;
    run.endlessBossTimer = 50;
    run.levelIndex = 2;
    run.stageIndex = 0;
    run.nodeIndex = 0;
    run.waveProgress = 0;
    run.bossSpawned = false;
    run.bossDefeated = false;
    run.bossSwallowed = false;
    run.endTransition = null;
    run.bannerTimer = 3.5;
    showMapOverlay = false;
    isPaused = false;

    wildFish = [];
    pearls = [];
    particles = [];
    floatTexts = [];
    shockwaves = [];
    bubbleClouds = [];
    generateScenery(ENDLESS_ZONE, LEVELS[2]);

    players.forEach((p, idx) => {
      p.alive = true;
      p.hp = p.maxHp;
      p.invuln = 2.0;
      p.x = WORLD_W / 2 + (idx - (players.length - 1) / 2) * 34;
      p.y = WORLD_H * 0.48;
      resolveObstacleCollision(p);
    });

    const camFocus = getCameraFocusPlayer();
    cam.x = Math.max(0, Math.min(WORLD_W - VIEW_W, (camFocus ? camFocus.x : WORLD_W / 2) - VIEW_W / 2));
    cam.y = Math.max(0, Math.min(WORLD_H - VIEW_H, (camFocus ? camFocus.y : WORLD_H * 0.48) - VIEW_H / 2));

    for (let i = 0; i < 44; i++) {
      spawnWildFish(true);
    }

    window.audio.setLevel(2);
    window.audio.setStage(4);
    window.audio.setMode('sea');
    state = 'playing';
    saveActiveRun();
  }

  function spawnEndlessBoss() {
    const bossPool = WILD_SPECIES.filter(s => s.isBoss);
    const bossSpec = bossPool[Math.floor(Math.random() * bossPool.length)];
    const avgSize = getAvgPlayerSize();
    const tier = 1 + Math.floor((run.endlessTime || 0) / 35);
    const bossSize = Math.round(Math.max(85, avgSize * (1.14 + Math.random() * 0.14)));
    const bossHp = Math.round(22 + tier * 4);
    const fromRight = Math.random() < 0.5;
    const boss = {
      netId: nextWildId++,
      species: bossSpec,
      x: fromRight ? Math.min(WORLD_W - 60, cam.x + VIEW_W + 90) : Math.max(60, cam.x - 90),
      y: Math.max(80, Math.min(WORLD_H - 80, cam.y + VIEW_H * 0.5)),
      vx: fromRight ? -56 : 56,
      vy: 0,
      facing: fromRight ? -1 : 1,
      size: bossSize,
      hp: bossHp,
      maxHp: bossHp,
      isHunter: true,
      aiTimer: 1.0,
      lungeCd: 2.0,
      coilTimer: 0,
      lungeTimer: 0,
      lungeAng: fromRight ? Math.PI : 0,
      comboLeft: 0,
      slamCd: 4.4,
      slamWindup: 0,
      giveUpTimer: 0,
      tailBiteCd: 0,
      stunTimer: 0,
      hurtFlash: 0,
      ventHitCd: 0,
      isBoss: true
    };
    resolveObstacleCollision(boss);
    wildFish.push(boss);
    window.audio.sfxBossWarn();
    addFloatText(WORLD_W / 2, cam.y + 72, L(`APEX INTRUDER: ${fishName(bossSpec)} (${bossSize}CM)!`, `TIPPKISKJA: ${fishName(bossSpec)} (${bossSize}CM)!`), PALETTE.CRIMSON);
  }

  function getCurrentZone() {
    if (run && run.isEndless) return ENDLESS_ZONE;
    const stages = getCurrentLevelStages();
    const st = Math.min(stages.length - 1, run.stageIndex || 0);
    const stageNodes = stages[st];
    return stageNodes[Math.min(stageNodes.length - 1, run.nodeIndex || 0)];
  }

  function startWaveNode(stageIdx, nodeIdx) {
    run.stageIndex = stageIdx;
    run.nodeIndex = nodeIdx;
    const level = getCurrentLevel();
    const stages = level.stages;
    run.waveIndex = (run.loopCount * LEVELS.length + run.levelIndex) * stages.length + stageIdx;
    const zone = getCurrentZone();

    run.routeHistory.push({ stage: stageIdx, nodeIndex: nodeIdx, id: zone.id });
    run.waveProgress = 0;
    run.bossWaveGrowth = 0;
    run.bossSpawned = false;
    run.bossDefeated = false;
    run.bossSwallowed = false;
    run.endTransition = null;
    run.bannerTimer = 3.2;
    showMapOverlay = false;
    isPaused = false;

    wildFish = [];
    pearls = [];
    particles = [];
    floatTexts = [];
    shockwaves = [];
    bubbleClouds = [];
    generateScenery(zone, level);

    // Apply Route Entry Rewards (Pearls & Healing Springs!) + Co-op Revive
    if (zone.entryPearls > 0) {
      bankRawPearls(zone.entryPearls);
    }
    const healAmt = (stageIdx > 0 ? 1 : 0) + (zone.entryHeal || 0);

    const isPvP = getMPMode() === 'pvp';
    const pvpSpawns = [
      { x: WORLD_W * 0.24, y: WORLD_H * 0.30 },
      { x: WORLD_W * 0.76, y: WORLD_H * 0.30 },
      { x: WORLD_W * 0.24, y: WORLD_H * 0.70 },
      { x: WORLD_W * 0.76, y: WORLD_H * 0.70 }
    ];
    players.forEach((p, idx) => {
      if (!p.alive) {
        p.alive = true;
        p.hp = Math.max(1, Math.ceil(p.maxHp * 0.4) + (zone.entryHeal || 0));
      } else if (healAmt > 0) {
        p.hp = Math.min(p.maxHp, p.hp + healAmt);
      }
      p.invuln = 1.8;
      if (isPvP) {
        const sp = pvpSpawns[idx % pvpSpawns.length];
        p.x = sp.x;
        p.y = sp.y;
      } else {
        p.x = WORLD_W / 2 + (idx - (players.length - 1) / 2) * 34;
        p.y = WORLD_H * 0.48;
      }
      resolveObstacleCollision(p);
    });

    const camFocus = getCameraFocusPlayer();
    cam.x = Math.max(0, Math.min(WORLD_W - VIEW_W, (camFocus ? camFocus.x : WORLD_W / 2) - VIEW_W / 2));
    cam.y = Math.max(0, Math.min(WORLD_H - VIEW_H, (camFocus ? camFocus.y : WORLD_H * 0.48) - VIEW_H / 2));

    if (zone.entryPearls > 0 || zone.entryHeal > 0) {
      const bonusMsg = zone.entryPearls > 0
        ? L(`BONUS +${zone.entryPearls} PEARLS!`, `BOONUS +${zone.entryPearls} PÄRLIT!`)
        : L(`+${zone.entryHeal} HP!`, `+${zone.entryHeal} ELU!`);
      addFloatText(WORLD_W / 2, WORLD_H * 0.48 + 30, bonusMsg, PALETTE.SWE_GOLD);
    }

    const initialCount = (zone.isBossWave && !isPvP) ? 16 : (41 + stageIdx * 2);
    for (let i = 0; i < initialCount; i++) {
      spawnWildFish(true);
    }

    window.audio.setLevel(run.levelIndex);
    window.audio.setStage(stageIdx);
    if (zone.isBossWave && !isPvP) {
      spawnLevelBoss();
      window.audio.setMode('boss');
      window.audio.sfxBossWarn();
    } else {
      window.audio.setMode('sea');
    }

    state = 'playing';
    if (isMPHost()) {
      broadcastHostWave();
      broadcastHostSnapshot();
    }
    saveActiveRun();
  }

  function getAvgPlayerSize() {
    const alive = players.filter(p => p.alive);
    const list = alive.length ? alive : players;
    return list.reduce((sum, p) => sum + p.size, 0) / list.length;
  }

  function spawnWildFish(anywhere = false) {
    const zone = getCurrentZone();
    const stageIdx = run.stageIndex || 0;
    const lvlIdx = run.levelIndex || 0;
    const stageNum = stageIdx + 1;
    const avgSize = getAvgPlayerSize();

    let chosen;
    let size;
    let spdMult = 1.0;

    if (run && run.isEndless) {
      // Single-Stage Uncapped Endless Deep+: ALL 3 seas' wildlife, ZERO scale cap, ZERO scale gap -> always relentless danger!
      const tier = 1 + Math.floor((run.endlessTime || 0) / 35);
      const allNonBoss = WILD_SPECIES.filter(s => !s.isBoss);
      const endlessPreyRatio = Math.max(0.28, 0.43 - tier * 0.018);
      const wantEdible = Math.random() < endlessPreyRatio;
      if (wantEdible) {
        const preyPool = allNonBoss.filter(s => !s.isTinyPrey);
        chosen = preyPool[Math.floor(Math.random() * preyPool.length)];
        size = Math.max(8, avgSize * (0.54 + Math.random() * 0.40));
      } else {
        const hunters = allNonBoss.filter(s => s.aggro >= 0.45);
        chosen = hunters[Math.floor(Math.random() * hunters.length)];
        const topRatio = 1.75 + Math.min(0.45, tier * 0.06);
        size = avgSize * (1.05 + Math.random() * (topRatio - 1.05));
      }
      spdMult = 1.12 + Math.min(0.38, tier * 0.045);
    } else {
      const worldScale = 1 + lvlIdx * 0.42 + run.loopCount * 0.55;
      // Regional Wildlife: only spawn fish native to the current sea region (Baltic / North Sea / Atlantic)!
      const effPreyRatio = Math.max(0.32, zone.preyRatio - run.loopCount * 0.04);
      const wantEdible = Math.random() < effPreyRatio;
      const regionSpecies = WILD_SPECIES.filter(s => !s.isBoss && s.region === lvlIdx);
      const eligible = regionSpecies.filter(s => s.minWave <= stageNum + run.loopCount);
      const pool = eligible.length ? eligible : regionSpecies;

      if (wantEdible) {
        const ediblePool = pool.filter(s => s.minSize * worldScale <= avgSize * 0.94);
        if (ediblePool.length > 0) {
          chosen = ediblePool[Math.floor(Math.random() * ediblePool.length)];
          const maxAllowed = Math.min(chosen.maxSize * worldScale, avgSize * 0.94);
          const minAllowed = Math.min(chosen.minSize * worldScale, maxAllowed * 0.72);
          size = minAllowed + Math.random() * Math.max(1, maxAllowed - minAllowed);
        } else {
          chosen = pool[0];
          size = Math.max(5, avgSize * 0.65);
        }
      } else {
        // Progressive Predator Scaling by Stage, Level & Route Danger!
        const maxApexAllowed = (zone.maxApex || 2) + run.loopCount;
        const currentApexCount = wildFish.filter(f => !f.isBoss && f.size > avgSize * 1.38).length;
        const allowApex = currentApexCount < maxApexAllowed && Math.random() < (0.20 + stageIdx * 0.05 + lvlIdx * 0.04);
        const rivalCap = 1.28 + stageIdx * 0.045;
        const maxRelRatio = allowApex ? (zone.maxRelRatio || 1.55) : rivalCap;

        const maxTier4 = maxApexAllowed + 1;
        const currentTier4 = wildFish.filter(f => !f.isBoss && f.species.minWave >= 4 && f.size > avgSize).length;
        const tier4Full = currentTier4 >= maxTier4;

        // Biological trophy ceiling (1.08x maxSize * worldScale): if player grows ahead of an early stage, deeper native predators of this sea enter early!
        const trophyScale = worldScale * 1.08;
        let predatorPool = pool.filter(
          s => s.maxSize * trophyScale >= avgSize * 1.04
            && s.minSize <= avgSize * maxRelRatio * 1.08
            && s.aggro >= 0.25
            && (!tier4Full || s.minWave < 4)
        );
        if (predatorPool.length === 0) {
          predatorPool = regionSpecies.filter(
            s => s.maxSize * trophyScale >= avgSize * 1.04
              && s.aggro >= 0.25
              && (!tier4Full || s.minWave < 4)
          );
        }

        if (predatorPool.length > 0) {
          chosen = predatorPool[Math.floor(Math.random() * predatorPool.length)];
          const naturalCap = chosen.maxSize * trophyScale;
          const minThreat = Math.min(naturalCap, Math.max(chosen.minSize * 0.9, avgSize * 1.05));
          const maxThreat = Math.min(naturalCap, avgSize * maxRelRatio);
          size = minThreat + Math.random() * Math.max(0.5, maxThreat - minThreat);
        } else {
          const largePool = pool.filter(s => !s.isTinyPrey && (!tier4Full || s.minWave < 4));
          const lp = largePool.length ? largePool : pool;
          chosen = lp[Math.min(lp.length - 1, Math.floor(lp.length * (0.55 + Math.random() * 0.45)))];
          const naturalMax = chosen.maxSize * worldScale;
          size = naturalMax * (0.76 + Math.random() * 0.24);
        }
      }
      spdMult = (size > avgSize ? (zone.predSpeedMult || 1.0) : 1.0) * (1 + run.loopCount * 0.08);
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

    const spawned = {
      netId: nextWildId++,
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
      ventHitCd: 0,
      isBoss: false
    };
    resolveObstacleCollision(spawned);
    wildFish.push(spawned);
  }

  // Soft-scaled visual/hitbox radius so giant 120cm+ fish stay readable while visibly bigger than smaller bosses
  function getVisualSize(size) {
    return size <= 82 ? size : 82 + (size - 82) * 0.38;
  }

  // Progressive per-sea size ceiling + per-stage soft growth curve (prevents Stage 1 snowballing!)
  function getSeaSizeCap() {
    if (getMPMode() === 'pvp') return 115;
    if (run && run.isEndless) return 155;
    const loop = (run && run.loopCount) || 0;
    if (loop >= 1) return Math.min(148, 124 + loop * 12);
    const lvl = (run && run.levelIndex) || 0;
    if (lvl === 0) return 76;
    if (lvl === 1) return 99;
    return 124;
  }

  function getStageSoftCap() {
    if ((run && run.isEndless) || getMPMode() === 'pvp') return getSeaSizeCap();
    const lvl = (run && run.levelIndex) || 0;
    const st = Math.min(4, (run && run.stageIndex) || 0);
    const table = [
      [24, 34, 44, 56, 76],
      [56, 68, 80, 90, 99],
      [86, 98, 108, 118, 124]
    ];
    return (table[lvl] && table[lvl][st]) || getSeaSizeCap();
  }

  // Boss can be swallowed in ONE BITE only if player genuinely outgrows it (>= 1.05x boss size)!
  function canSwallowBoss(p, boss) {
    return !!(p && boss && boss.isBoss && p.size >= boss.size * 1.05);
  }

  function spawnLevelBoss() {
    run.bossSpawned = true;
    const level = getCurrentLevel();
    const bossSpec = WILD_SPECIES.find(s => s.id === level.bossId) || WILD_SPECIES.find(s => s.isBoss);
    if (!saveData.seenBosses) saveData.seenBosses = {};
    saveData.seenBosses[bossSpec.id] = true;
    writeSave();

    const loopScale = 1 + run.loopCount * 0.25;
    // Fixed challenging boss sizes per level (not rubber-banded to player) so growth builds can earn one-bite gulps!
    const baseSizeByLevel = level.index === 2 ? 116 : (level.index === 1 ? 94 : 72);
    const bossSize = Math.round(baseSizeByLevel * loopScale);
    const baseHpByLevel = level.index === 2 ? 26 : (level.index === 1 ? 22 : 16);
    const coopHpScale = isMPActive() ? (1 + Math.max(0, players.length - 1) * 0.45) : 1;
    const bossHp = Math.round(baseHpByLevel * (1 + run.loopCount) * coopHpScale);

    const boss = {
      netId: nextWildId++,
      species: bossSpec,
      x: WORLD_W / 2 + 260,
      y: WORLD_H * 0.48,
      vx: -46,
      vy: 0,
      facing: -1,
      size: bossSize,
      hp: bossHp,
      maxHp: bossHp,
      isHunter: true,
      aiTimer: 1.0,
      lungeCd: 2.0,
      coilTimer: 0,
      lungeTimer: 0,
      lungeAng: Math.PI,
      comboLeft: 0,
      slamCd: 4.8,
      slamWindup: 0,
      giveUpTimer: 0,
      tailBiteCd: 0,
      stunTimer: 0,
      hurtFlash: 0,
      ventHitCd: 0,
      isBoss: true
    };
    resolveObstacleCollision(boss);
    wildFish.push(boss);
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

  // Read Single-Player or Remote Peer Movement & Dash Inputs
  function getPlayerInput(player) {
    if (isMPHost() && player && player.peerId) {
      const mp = getMP();
      if (mp && player.peerId !== mp.getState().localId) {
        return mp.getPeerInput(player.peerId);
      }
    }
    let dx = 0;
    let dy = 0;
    let dash = false;

    if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) dx += 1;
    if (touchJoy.active && (Math.abs(touchJoy.dx) > 0.01 || Math.abs(touchJoy.dy) > 0.01)) {
      dx = touchJoy.dx;
      dy = touchJoy.dy;
    }
    if (justPressed['Space'] || justPressed['ShiftLeft'] || justPressed['ShiftRight'] || justPressed['Enter'] || touchJoy.dashPressed) {
      dash = true;
      justPressed['Space'] = false;
      justPressed['ShiftLeft'] = false;
      justPressed['ShiftRight'] = false;
      justPressed['Enter'] = false;
      touchJoy.dashPressed = false;
    }

    if (mouseControl && !isTouchDevice && dx === 0 && dy === 0) {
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

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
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
    if (isMPGuest()) {
      updatePlayingGuest(dt);
      return;
    }
    const zone = getCurrentZone();
    if (run.bannerTimer > 0) run.bannerTimer -= dt;
    if (cam.shake > 0) cam.shake = Math.max(0, cam.shake - dt * 18);

    const endTr = run.endTransition;
    const inWinCelebration = !!(endTr && endTr.kind !== 'gameover');
    if (endTr) {
      showMapOverlay = false;
      isPaused = false;
      endTr.timer -= dt;
      if (endTr.timer <= 0) {
        const finishedKind = endTr.kind;
        run.endTransition = null;
        if (isMPHost() && (finishedKind === 'pvpwin' || finishedKind === 'gameover' || finishedKind === 'victory')) {
          const isPvP = getMPMode() === 'pvp';
          const winTitleEn = isPvP
            ? 'PVP ARENA FINISHED!'
            : (finishedKind === 'victory' ? 'CO-OP VICTORY! 3 SEAS CLEARED!' : 'CO-OP TEAM WIPE!');
          const winTitleEt = isPvP
            ? 'PVP AREEN LÕPPENUD!'
            : (finishedKind === 'victory' ? 'TIIMI VÕIT! 3 MERD LÄBITUD!' : 'TIIM LANGES SÜGAVIKKU!');
          mpResults = buildMPResults(isPvP, winTitleEn, winTitleEt);
          const bonusPearls = isPvP ? 6 : (finishedKind === 'victory' ? 15 : 3);
          changePearls(bonusPearls);
          writeSave(true);
          const mp = getMP();
          if (mp) {
            mp.setPlaying(false);
            mp.broadcastCtrl({ type: 'results', results: mpResults, bonusPearls });
          }
          mpCursor = 0;
          state = 'mp_results';
          window.audio.setMode('menu');
          return;
        }
        if (finishedKind === 'gameover') {
          clearActiveRun();
          submitVerifiedRun(false);
          state = 'gameover';
          window.audio.setMode('menu');
        } else if (finishedKind === 'levelclear') {
          state = 'levelclear';
          if (isMPHost()) {
            const mp = getMP();
            if (mp) mp.broadcastCtrl({ type: 'wait', en: 'LEVEL CLEAR! HOST ADVANCING...', et: 'TASE LÄBITUD! LOOJA JÄTKAB...' });
          }
          saveActiveRun();
          window.audio.setMode('menu');
        } else if (finishedKind === 'victory') {
          clearActiveRun();
          submitVerifiedRun(true);
          state = 'victory';
          window.audio.setMode('menu');
        } else {
          openDraftScreen();
        }
        return;
      }
    }

    // Desktop top-right Pause button click check (before gameplay input consumes mouse.clicked)
    if (!endTr && !isPaused && !showMapOverlay && mouse.clicked && mouse.x >= VIEW_W - 24 && mouse.y <= 25) {
      mouse.clicked = false;
      isPaused = true;
      pauseCursor = 0;
      saveActiveRun();
      window.audio.sfxClick();
      return;
    }

    if (!endTr && !isPaused && consumeKey('Tab')) {
      showMapOverlay = !showMapOverlay;
      window.audio.sfxClick();
    }
    if (!endTr && consumeKey('Escape', 'KeyP')) {
      if (showMapOverlay) {
        showMapOverlay = false;
        window.audio.sfxClick();
        return;
      }
      isPaused = !isPaused;
      pauseCursor = 0;
      touchJoy.active = false;
      touchJoy.dx = 0;
      touchJoy.dy = 0;
      touchJoy.dashHeld = false;
      if (isPaused) saveActiveRun();
      window.audio.sfxClick();
      return;
    }
    if (isPaused) {
      if (consumeKey('ArrowUp', 'KeyW')) { pauseCursor = (pauseCursor + 3) % 4; window.audio.sfxClick(); }
      if (consumeKey('ArrowDown', 'KeyS')) { pauseCursor = (pauseCursor + 1) % 4; window.audio.sfxClick(); }
      if (consumeKey('Enter', 'Space')) {
        if (pauseCursor === 0) {
          isPaused = false;
          window.audio.sfxClick();
        } else if (pauseCursor === 1) {
          window.audio.toggleMute();
        } else if (pauseCursor === 2) {
          isPaused = false;
          window.audio.sfxSelect();
          startNewRun();
        } else {
          writeSave();
          saveActiveRun();
          isPaused = false;
          run.endTransition = null;
          titleCursor = 0;
          state = 'title';
          window.audio.setMode('menu');
          window.audio.sfxClick();
        }
      }
      return;
    }
    if (showMapOverlay) {
      if (consumeKey('Space', 'Enter')) {
        showMapOverlay = false;
        window.audio.sfxClick();
      }
      return;
    }

    // Gentle slow-motion during death / boss-clear in-world hold so players clearly see what happened!
    if (endTr) {
      dt = endTr.kind === 'gameover' ? dt * 0.45 : (endTr.kind === 'stageclear' ? dt : dt * 0.72);
    }

    // Dynamic surging currents in deeper sea stages!
    const level = getCurrentLevel();
    const surgeFactor = (run.stageIndex || 0) >= 2 ? (0.82 + 0.42 * Math.sin(animClock * 0.55)) : 1.0;
    const liveCurrentX = zone.currentX * surgeFactor;

    // Update Level 3 Atlantic Ocean Eddies / Whirlpools (Calm -> Swirling Warning -> Active Vortex!)
    scenery.eddies.forEach(ed => {
      const prevState = ed.state;
      ed.timer = (ed.timer + dt) % ed.cycle;
      if (ed.timer < 3.8) ed.state = 'calm';
      else if (ed.timer < 5.2) ed.state = 'warn';
      else ed.state = 'active';

      if (ed.state === 'active' && prevState !== 'active') {
        if (Math.abs(ed.x - (cam.x + VIEW_W / 2)) < VIEW_W * 0.85) {
          window.audio.sfxEddySurge();
        }
      }
      if (ed.state === 'active' && Math.random() < 0.45) {
        const ang = Math.random() * Math.PI * 2;
        const rad = ed.r * (0.35 + Math.random() * 0.6);
        particles.push({
          x: ed.x + Math.cos(ang) * rad,
          y: ed.y + Math.sin(ang) * rad,
          vx: -Math.sin(ang) * 75 * ed.spinDir,
          vy: Math.cos(ang) * 75 * ed.spinDir,
          col: Math.random() < 0.55 ? PALETTE.WHITE : PALETTE.ICE_BLUE,
          life: 0.35 + Math.random() * 0.3,
          maxLife: 0.65,
          size: 2
        });
      }
    });

    // Helper: compute regional current boost (North Sea Tidal Upwellings & Atlantic Gulf Stream Jetstreams)
    const getEnvForce = (x, y) => {
      let fx = 0;
      let fy = 0;
      for (const u of scenery.upwellings) {
        if (Math.abs(x - u.x) < u.w * 0.52 && y > 48) {
          fy -= u.strength;
        }
      }
      for (const js of scenery.jetstreams) {
        if (y >= js.y - js.h * 0.5 && y <= js.y + js.h * 0.5) {
          fx += js.dir * js.speed;
        }
      }
      return { fx, fy };
    };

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

    // Update Player (Single-Player)
    players.forEach(p => {
      if (!p.alive) return;

      if (p.dashCd > 0) p.dashCd = Math.max(0, p.dashCd - dt);
      if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (p.frenzyTimer > 0) p.frenzyTimer = Math.max(0, p.frenzyTimer - dt);
      if (p.chompAnim > 0) p.chompAnim = Math.max(0, p.chompAnim - dt * 5);

      const inp = getPlayerInput(p);
      if (p.dashTimer <= 0 && Math.abs(inp.dx) > 0.08) {
        p.facing = inp.dx >= 0 ? 1 : -1;
      }

      let speed = 84 * p.species.speedMult * (1 + getUpgradeLevel('swimSpeed') * 0.04);
      speed *= Math.max(0.80, 1.05 - (p.size - 12) * 0.0026);
      if (p.frenzyTimer > 0) speed *= 1.20 + (run.frenzy - 1) * 0.07;
      if (hasSchoolAura) speed *= 1 + run.schooling * 0.08;

      if (inp.dash && p.dashCd <= 0 && p.dashTimer <= 0) {
        p.dashCd = p.dashMaxCd;
        p.dashTimer = 0.22;
        const inpLen = Math.hypot(inp.dx, inp.dy);
        const dashDirX = inpLen > 0.01 ? (inp.dx / inpLen) : p.facing;
        const dashDirY = inpLen > 0.01 ? (inp.dy / inpLen) : 0;
        if (Math.abs(dashDirX) > 0.08) {
          p.facing = dashDirX >= 0 ? 1 : -1;
        }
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
        const env = getEnvForce(p.x, p.y);
        p.vx += (inp.dx * speed + liveCurrentX * 0.38 + env.fx * 0.72 - p.vx) * Math.min(1, accel * dt);
        p.vy += (inp.dy * speed + env.fy * 0.78 - p.vy) * Math.min(1, accel * dt);
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Solid Level Obstacles (North Sea Granite Reefs / Atlantic Seamount Spires)
      const pHitObs = resolveObstacleCollision(p);
      if (pHitObs && p.dashTimer > 0) {
        p.dashTimer = 0;
      }

      // Level 3 Atlantic Ocean Eddy / Whirlpool Vortex
      for (const ed of scenery.eddies) {
        if (ed.state !== 'active') continue;
        const d = Math.hypot(p.x - ed.x, p.y - ed.y);
        if (d < ed.r * 1.35) {
          const ang = Math.atan2(p.y - ed.y, p.x - ed.x);
          // Tangential swirl + gentle outward fling from core (never bend an active dash!)
          if (p.dashTimer <= 0) {
            p.vx += (-Math.sin(ang) * 185 * ed.spinDir + Math.cos(ang) * 55) * dt;
            p.vy += (Math.cos(ang) * 185 * ed.spinDir + Math.sin(ang) * 55) * dt;
          }
          if (d < ed.r * 0.58 && p.invuln <= 0 && !inWinCelebration) {
            p.hp = Math.max(0, p.hp - 1);
            p.dashTimer = 0;
            p.invuln = 1.25;
            p.vx = Math.cos(ang) * 165;
            p.vy = Math.sin(ang) * 165;
            cam.shake = Math.max(cam.shake, 4.5);
            window.audio.sfxHurt();
            spawnParticles(p.x, p.y, 12, [PALETTE.WHITE, PALETTE.ICE_BLUE, PALETTE.BRIGHT_BLUE], 80);
            addFloatText(p.x, p.y - 12, L('EDDY! -1 HP', 'KEERIS! -1 ELU'), PALETTE.ICE_BLUE);
            if (p.hp <= 0) {
              p.alive = false;
              p.deathKey = 'eddy';
              p.deathReason = L('SWALLOWED BY EDDY!', 'KEERIS NEELAS SIND!');
              window.audio.sfxDeath();
              addFloatText(p.x, p.y - 22, p.deathReason, PALETTE.WHITE);
            }
          }
        }
      }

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
          if ((wf.giveUpTimer || 0) <= 0 && wf.lungeTimer <= 0 && wf.coilTimer <= 0 && Math.hypot(wf.x - bc.x, wf.y - bc.y) < bc.r + wf.size * 0.25) {
            wf.giveUpTimer = wf.isBoss ? 1.0 : 2.6;
            wf.chaseTime = 0;
            wf.coilTimer = 0;
            wf.lungeTimer = 0;
          }
        });
      }
    }

    // PvP Arena Player-vs-Player Combat (Swallow >= 1.18x smaller rivals, or Dash Tail-Bite!)
    if (getMPMode() === 'pvp' && !run.endTransition) {
      const living = players.filter(p => p.alive);
      for (let i = 0; i < living.length; i++) {
        const a = living[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < living.length; j++) {
          const b = living[j];
          if (!b.alive) continue;
          const aVis = getVisualSize(a.size);
          const bVis = getVisualSize(b.size);
          const dx = Math.abs(a.x - b.x);
          const dy = Math.abs(a.y - b.y);
          const reachX = (aVis + bVis) * 0.36;
          const reachY = (aVis + bVis) * 0.27;
          if (dx >= reachX || dy >= reachY) continue;

          // Swallow whole if >= 18% larger
          if (a.size >= b.size * 1.18 && b.invuln <= 0) {
            b.hp = 0;
            b.alive = false;
            b.deathReason = L(`${a.name} ATE YOU!`, `${a.name} SÕI SU ÄRA!`);
            a.size = Math.min(getSeaSizeCap(), a.size + Math.max(4.5, b.size * 0.22));
            a.chompAnim = 1.0;
            a.kills = (a.kills || 0) + 1;
            cam.shake = Math.max(cam.shake, 5.5);
            window.audio.sfxGrowTier();
            spawnParticles(b.x, b.y, 24, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.CORAL], 110);
            shockwaves.push({ x: b.x, y: b.y, r: 8, maxR: 54, life: 0.34, col: PALETTE.SWE_GOLD });
            addFloatText(b.x, b.y - 14, L(`${a.name} ATE ${b.name}!`, `${a.name} SÕI ${b.name}!`), PALETTE.SWE_GOLD);
            continue;
          }
          if (b.size >= a.size * 1.18 && a.invuln <= 0) {
            a.hp = 0;
            a.alive = false;
            a.deathReason = L(`${b.name} ATE YOU!`, `${b.name} SÕI SU ÄRA!`);
            b.size = Math.min(getSeaSizeCap(), b.size + Math.max(4.5, a.size * 0.22));
            b.chompAnim = 1.0;
            b.kills = (b.kills || 0) + 1;
            cam.shake = Math.max(cam.shake, 5.5);
            window.audio.sfxGrowTier();
            spawnParticles(a.x, a.y, 24, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.CORAL], 110);
            shockwaves.push({ x: a.x, y: a.y, r: 8, maxR: 54, life: 0.34, col: PALETTE.SWE_GOLD });
            addFloatText(a.x, a.y - 14, L(`${b.name} ATE ${a.name}!`, `${b.name} SÕI ${a.name}!`), PALETTE.SWE_GOLD);
            break;
          }

          // Dash Tail-Bite between similarly sized rivals (or David vs Goliath!)
          const applyDashBite = (att, def) => {
            if (att.dashTimer <= 0 || def.invuln > 0) return false;
            const behindDef = (att.x - def.x) * def.facing < 0;
            if (!behindDef && att.size < def.size * 0.92) return false;
            def.hp = Math.max(0, def.hp - 1);
            def.invuln = 1.2;
            att.dashTimer = 0;
            att.size = Math.min(getSeaSizeCap(), att.size + 2.2);
            const ang = Math.atan2(def.y - att.y, def.x - att.x);
            def.vx = Math.cos(ang) * 165;
            def.vy = Math.sin(ang) * 165;
            att.vx = -Math.cos(ang) * 90;
            att.vy = -Math.sin(ang) * 90;
            window.audio.sfxTailBite();
            spawnParticles(def.x, def.y, 12, [PALETTE.WHITE, PALETTE.CORAL], 85);
            addFloatText(def.x, def.y - 12, L('TAIL BITE!', 'SABAHAMMUSTUS!'), PALETTE.SWE_GOLD);
            if (def.hp <= 0) {
              def.alive = false;
              att.kills = (att.kills || 0) + 1;
              def.deathReason = L(`${att.name} KO'D YOU!`, `${att.name} ALISTAS SU!`);
            }
            return true;
          };
          if (!applyDashBite(a, b)) applyDashBite(b, a);
        }
      }

      // PvP Last Fish Standing check
      const remaining = players.filter(p => p.alive);
      if (players.length >= 2 && remaining.length <= 1) {
        const winner = remaining[0];
        if (winner) {
          addFloatText(winner.x, winner.y - 18, L(`${winner.name} WINS!`, `${winner.name} VÕITIS!`), PALETTE.SWE_GOLD);
        }
        window.audio.sfxLevelClear();
        run.endTransition = { kind: 'pvpwin', timer: 2.5, maxTimer: 2.5 };
      }
    }

    // Camera follow (independent local player camera; spectates living teammate/rival when knocked out)
    const activeAlive = players.filter(p => p.alive);
    const camTarget = getCameraFocusPlayer();
    if (camTarget) {
      const targetCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, camTarget.x - VIEW_W / 2));
      const targetCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, camTarget.y - VIEW_H / 2));
      cam.x += (targetCamX - cam.x) * Math.min(1, 7 * dt);
      cam.y += (targetCamY - cam.y) * Math.min(1, 7 * dt);
    }

    const targetPop = run.isEndless ? 44 : ((zone.isBossWave && getMPMode() !== 'pvp') ? 14 : 41);
    if (wildFish.length < targetPop && Math.random() < (zone.isBossWave ? 0.08 : 0.16)) {
      spawnWildFish(false);
    }

    if (run.isEndless && !run.endTransition) {
      run.endlessTime = (run.endlessTime || 0) + dt;
      const curSec = Math.floor(run.endlessTime);
      if (curSec > (saveData.bestEndlessSec || 0)) {
        saveData.bestEndlessSec = curSec;
        if (curSec === 120) checkAchievements();
      }
      run.endlessBossTimer = (run.endlessBossTimer || 50) - dt;
      if (run.endlessBossTimer <= 0 && !wildFish.some(f => f.isBoss)) {
        run.endlessBossTimer = 55;
        spawnEndlessBoss();
      }
    }

    // Update Wild Fish AI (Fair Vision Cone, Stamina Limit, Lunge Overshoot & Kelp Stealth!)
    for (let i = wildFish.length - 1; i >= 0; i--) {
      const wf = wildFish[i];
      if (wf.hurtFlash > 0) wf.hurtFlash = Math.max(0, wf.hurtFlash - dt);
      if (wf.lungeCd > 0) wf.lungeCd = Math.max(0, wf.lungeCd - dt);
      if (wf.slamCd > 0) wf.slamCd = Math.max(0, wf.slamCd - dt);
      if (wf.giveUpTimer > 0) wf.giveUpTimer = Math.max(0, wf.giveUpTimer - dt);
      if (wf.tailBiteCd > 0) wf.tailBiteCd = Math.max(0, wf.tailBiteCd - dt);
      if (wf.satietyTimer > 0) wf.satietyTimer = Math.max(0, wf.satietyTimer - dt);
      if (wf.ventHitCd > 0) wf.ventHitCd = Math.max(0, wf.ventHitCd - dt);

      if (wf.stunTimer > 0) {
        wf.stunTimer = Math.max(0, wf.stunTimer - dt);
        wf.coilTimer = 0;
        wf.lungeTimer = 0;
        wf.slamWindup = 0;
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

        // Tiny crustacean prey (Mysid / North Sea Shrimp / Atlantic Krill) gentle magnet pull
        const magLvl = getUpgradeLevel('magnet');
        if (wf.species.isTinyPrey && nearest && magLvl > 0 && nearDist < 24 + magLvl * 20) {
          wf.x += ((nearest.x - wf.x) / Math.max(1, nearDist)) * (48 + magLvl * 14) * dt;
          wf.y += ((nearest.y - wf.y) / Math.max(1, nearDist)) * (48 + magLvl * 14) * dt;
        }

        const dashBehind = nearest && nearest.dashTimer > 0 && nearDist < 115 && wf.facing * (nearest.x - wf.x) < 0;

        // Boss 2 (Seal) Flipper Wave-Slam Shockwave Windup -> Release!
        if (wf.slamWindup > 0) {
          wf.slamWindup -= dt;
          wf.vx *= Math.pow(0.05, dt);
          wf.vy *= Math.pow(0.05, dt);
          if (wf.slamWindup <= 0) {
            const blastR = 115;
            shockwaves.push({ x: wf.x, y: wf.y, r: 14, maxR: blastR, life: 0.38, col: PALETTE.ICE_BLUE });
            window.audio.sfxSealSlam();
            cam.shake = Math.max(cam.shake, 5.5);
            spawnParticles(wf.x, wf.y, 22, [PALETTE.WHITE, PALETTE.ICE_BLUE, PALETTE.BRIGHT_BLUE], 115);
            activeAlive.forEach(p => {
              const pd = Math.hypot(p.x - wf.x, p.y - wf.y);
              if (pd < blastR) {
                const pa = Math.atan2(p.y - wf.y, p.x - wf.x);
                p.vx = Math.cos(pa) * 205;
                p.vy = Math.sin(pa) * 205;
                if (pd < 58 && p.invuln <= 0 && !inWinCelebration) {
                  p.hp = Math.max(0, p.hp - 1);
                  p.invuln = 1.25;
                  window.audio.sfxHurt();
                  addFloatText(p.x, p.y - 12, L('WAVE SLAM! -1 HP', 'LAINELÖÖK! -1 ELU'), PALETTE.ICE_BLUE);
                  if (p.hp <= 0) {
                    p.alive = false;
                    p.deathKey = 'wave_slam';
                    p.deathReason = L('HIT BY WAVE SLAM!', 'LAINELÖÖK TABAS SIND!');
                    window.audio.sfxDeath();
                    addFloatText(p.x, p.y - 22, L('DEFEATED!', 'SIND ALISTATI!'), PALETTE.WHITE);
                  }
                }
              }
            });
            wf.giveUpTimer = 0.75; // Brief opening for players to counter-bite!
          }
        } else if (wf.coilTimer > 0) {
          // Handle Active Ambush Coil -> Telegraphed Lunge (unique per Boss!)
          wf.coilTimer -= dt;
          wf.vx *= Math.pow(0.06, dt);
          wf.vy *= Math.pow(0.06, dt);
          const lockHold = wf.isBoss ? 0.22 : 0.12;
          if (nearest && wf.coilTimer > lockHold && !nearest.hidden && !dashBehind) {
            wf.lungeAng = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
            wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
          }
          if (wf.coilTimer <= 0) {
            const isSword = wf.species.id === 'swordfish';
            const isSeal = wf.species.id === 'seal';
            const enraged = wf.isBoss && wf.hp < wf.maxHp * 0.55;
            wf.lungeTimer = isSword ? 0.62 : (isSeal ? 0.44 : (wf.isBoss ? 0.60 : 0.34));
            const burst = wf.species.lungeSpd * (enraged ? (isSword ? 1.15 : 1.12) : 1.0);
            wf.vx = Math.cos(wf.lungeAng) * burst;
            wf.vy = Math.sin(wf.lungeAng) * burst;
            if (Math.abs(Math.cos(wf.lungeAng)) > 0.05) {
              wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
            }
            if (isSword) {
              window.audio.sfxSwordCharge();
              spawnParticles(wf.x - wf.facing * wf.size * 0.45, wf.y, 14, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.ICE_BLUE], 90);
            } else {
              spawnParticles(wf.x - wf.facing * wf.size * 0.4, wf.y, 7, [PALETTE.WHITE, PALETTE.ICE_BLUE], 55);
            }
          }
        } else if (wf.lungeTimer > 0) {
          // Locked straight-line dash: fish & bosses never curve or reverse direction mid-lunge
          wf.lungeTimer -= dt;
          if (Math.random() < (wf.species.id === 'swordfish' ? 0.7 : 0.35)) {
            particles.push({
              x: wf.x - wf.facing * wf.size * 0.35,
              y: wf.y + (Math.random() - 0.5) * 6,
              vx: -wf.vx * 0.15,
              vy: -6,
              col: wf.species.id === 'swordfish' ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE,
              life: 0.22,
              maxLife: 0.22,
              size: 2
            });
          }
          // End of Lunge: check boss combo chains or winded recovery (leaves tail exposed!)
          if (wf.lungeTimer <= 0) {
            const enraged = wf.isBoss && wf.hp < wf.maxHp * 0.55;
            if (wf.isBoss && (wf.comboLeft || 0) > 0 && nearest && !nearest.hidden) {
              wf.comboLeft -= 1;
              wf.coilTimer = wf.species.id === 'swordfish' ? 0.38 : 0.28;
              wf.lungeAng = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
              wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
              window.audio.sfxPredatorLunge();
            } else if (wf.isBoss) {
              // Boss overshoots and pauses winded — prime window for player tail-strikes!
              wf.giveUpTimer = wf.species.id === 'sturgeon'
                ? (enraged ? 1.35 : 1.70)
                : (wf.species.id === 'swordfish' ? 1.35 : 1.25);
              wf.vx *= 0.32;
              wf.vy *= 0.32;
            } else {
              wf.giveUpTimer = 2.4;
              wf.chaseTime = 0;
              wf.vx *= 0.55;
              wf.vy *= 0.55;
            }
          }
        } else if (wf.isBoss && nearest) {
          const enraged = wf.hp < wf.maxHp * 0.55;
          const bossId = wf.species.id;

          if (canSwallowBoss(nearest, wf) && nearDist < 240) {
            // Player outgrew the boss! Boss tries to evade being swallowed whole!
            const fleeAng = Math.atan2(wf.y - nearest.y, wf.x - nearest.x);
            const fleeSpd = wf.species.speed * 1.12;
            wf.vx += (Math.cos(fleeAng) * fleeSpd - wf.vx) * 2.6 * dt;
            wf.vy += (Math.sin(fleeAng) * fleeSpd - wf.vy) * 2.6 * dt;
            if (Math.abs(wf.vx) > 8) wf.facing = wf.vx >= 0 ? 1 : -1;
          } else if (wf.giveUpTimer > 0) {
            // Exhausted post-lunge glide: keeps facing direction so player can cleanly strike its tail!
            wf.vx *= Math.pow(0.18, dt);
            wf.vy *= Math.pow(0.18, dt);
          } else if (bossId === 'seal' && wf.slamCd <= 0 && nearDist < 125 && !nearest.hidden) {
            // Seal Boss Attack: Flipper Wave-Slam Radial Shockwave!
            wf.slamWindup = enraged ? 0.56 : 0.68;
            wf.slamCd = enraged ? 4.2 : 5.6;
            window.audio.sfxPredatorLunge();
          } else if (wf.lungeCd <= 0 && !dashBehind && nearDist < (bossId === 'swordfish' ? 320 : 255) && !nearest.hidden) {
            if (bossId === 'swordfish') {
              wf.coilTimer = enraged ? 0.46 : 0.62;
              wf.lungeCd = enraged ? 2.8 : 3.6;
              wf.comboLeft = enraged ? 2 : 1;
            } else if (bossId === 'seal') {
              wf.coilTimer = enraged ? 0.30 : 0.38;
              wf.lungeCd = enraged ? 2.5 : 3.3;
              wf.comboLeft = enraged ? 1 : 0;
            } else {
              // Hiidtuur charges frequently so players reliably get telegraphed dodge -> tail-strike openings!
              wf.coilTimer = enraged ? 0.38 : 0.48;
              wf.lungeCd = enraged ? 2.2 : 2.7;
              wf.comboLeft = 0;
            }
            wf.lungeAng = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
            wf.facing = Math.cos(wf.lungeAng) >= 0 ? 1 : -1;
            window.audio.sfxPredatorLunge();
          } else {
            // Heavy bosses have realistic turning inertia so nimble players can out-flank their tail!
            const ang = Math.atan2(nearest.y - wf.y, nearest.x - wf.x);
            const chaseSpd = wf.species.speed * (bossId === 'sturgeon' ? (enraged ? 0.96 : 0.84) : (enraged ? 1.12 : 0.96));
            const swoopY = bossId === 'seal' ? Math.sin(animClock * 4.2) * 32 : 0;
            const steer = bossId === 'sturgeon' ? 1.10 : (bossId === 'seal' ? 2.4 : 2.1);
            wf.vx += (Math.cos(ang) * chaseSpd - wf.vx) * steer * dt;
            wf.vy += (Math.sin(ang) * chaseSpd + swoopY - wf.vy) * steer * dt;
            // Only flip boss facing once momentum clearly crosses zero (prevents instant 180-degree snap!)
            if (!dashBehind && Math.abs(wf.vx) > (bossId === 'sturgeon' ? 18 : 10)) {
              wf.facing = wf.vx >= 0 ? 1 : -1;
            }
          }
        } else if (nearest) {
          // Scan nearby wild fish so AI predators also threaten/distract each other!
          let wildThreat = null;
          let wildThreatDist = 78;
          let wildPrey = null;
          let wildPreyDist = 86;
          if (!wf.isBoss && !wf.species.isTinyPrey) {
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
                !other.species.isTinyPrey &&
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
          } else if (canBeEaten && nearDist < 120 && !wf.species.isTinyPrey) {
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
              const dir = (!dashBehind && Math.random() < 0.2) ? -wf.facing : wf.facing;
              wf.vx = dir * wf.species.speed * (0.7 + Math.random() * 0.45);
              wf.vy = (Math.random() - 0.5) * wf.species.speed * 0.50;
            }
          }
        }
      }

      const playerDashingBehind = activeAlive.some(p => p.dashTimer > 0 && Math.hypot(p.x - wf.x, p.y - wf.y) < 115 && wf.facing * (p.x - wf.x) < 0);
      if (wf.coilTimer <= 0 && wf.lungeTimer <= 0 && !playerDashingBehind && !(wf.isBoss && wf.giveUpTimer > 0) && Math.abs(wf.vx) > (wf.isBoss ? 14 : 2)) {
        wf.facing = wf.vx >= 0 ? 1 : -1;
      }
      if (wf.lungeTimer > 0) {
        wf.x += wf.vx * dt;
        wf.y += wf.vy * dt;
      } else {
        const wfEnv = getEnvForce(wf.x, wf.y);
        const envScale = wf.isBoss ? 0.25 : 0.58;
        wf.x += (wf.vx + liveCurrentX * 0.28 + wfEnv.fx * envScale) * dt;
        wf.y += (wf.vy + wfEnv.fy * envScale) * dt;
      }

      // Solid Level Obstacles for Wild Fish & Bosses (Granite Reef Bonk & Swordfish Seamount Impale!)
      const wasLunging = wf.lungeTimer > 0;
      const hitObs = resolveObstacleCollision(wf);
      if (hitObs && wasLunging) {
        if (wf.species.id === 'swordfish') {
          wf.stunTimer = 1.25;
          wf.lungeTimer = 0;
          wf.comboLeft = 0;
          wf.vx = 0;
          wf.vy = 0;
          cam.shake = Math.max(cam.shake, 6.5);
          window.audio.sfxRockBonk();
          spawnParticles(wf.x + wf.facing * wf.size * 0.4, wf.y, 18, [PALETTE.SWE_GOLD, PALETTE.WHITE, PALETTE.SILVER], 95);
          addFloatText(wf.x, wf.y - 18, L('BLADE STUCK!', 'MÕÕK KINNI!'), PALETTE.SWE_GOLD);
        } else if (wf.species.id === 'seal') {
          wf.stunTimer = 0.50;
          wf.lungeTimer = 0;
          wf.comboLeft = 0;
          cam.shake = Math.max(cam.shake, 4.0);
          window.audio.sfxRockBonk();
          spawnParticles(wf.x, wf.y, 14, [PALETTE.WHITE, PALETTE.SILVER], 80);
          addFloatText(wf.x, wf.y - 16, L('ROCK BONK!', 'KIVIPÕRGE!'), PALETTE.ICE_BLUE);
        } else {
          wf.stunTimer = 0.60;
          wf.lungeTimer = 0;
          wf.giveUpTimer = 2.2;
          spawnParticles(wf.x, wf.y, 8, [PALETTE.WHITE, PALETTE.SILVER], 60);
        }
      }

      // Level 3 Atlantic Ocean Eddy affects Wild Fish & Bosses too!
      let eddyKilled = false;
      for (const ed of scenery.eddies) {
        if (ed.state !== 'active') continue;
        const d = Math.hypot(wf.x - ed.x, wf.y - ed.y);
        if (d < ed.r * 1.15) {
          const ang = Math.atan2(wf.y - ed.y, wf.x - ed.x);
          if (wf.lungeTimer <= 0) {
            wf.vx += (-Math.sin(ang) * 140 * ed.spinDir) * dt;
            wf.vy += (Math.cos(ang) * 140 * ed.spinDir) * dt;
          }
          if (d < ed.r * 0.85 && (wf.ventHitCd || 0) <= 0) {
            wf.ventHitCd = 1.4;
            wf.hurtFlash = 0.22;
            wf.stunTimer = Math.max(wf.stunTimer, wf.isBoss ? 0.40 : 0.75);
            wf.hp -= wf.isBoss ? 1.5 : 1.2;
            spawnParticles(wf.x, wf.y, 10, [PALETTE.WHITE, PALETTE.ICE_BLUE], 70);
            if (wf.isBoss) {
              addFloatText(wf.x, wf.y - 16, L('EDDY HIT!', 'KEERISEKAHJU!'), PALETTE.ICE_BLUE);
            }
            if (wf.hp <= 0) {
              eddyKilled = true;
              if (wf.isBoss) {
                run.bossDefeated = true;
                saveData.discovered[wf.species.id] = true;
                handleFishEatenUnlocks(wf.species);
                rollAndDropPearls(wf.x, wf.y, wf.species);
                addFloatText(wf.x, wf.y - 18, L(`${fishName(wf.species)} DEFEATED!`, `${fishName(wf.species)} ALISTATUD!`), PALETTE.SWE_GOLD);
                window.audio.sfxGrowTier();
              } else {
                rollAndDropPearls(wf.x, wf.y, wf.species);
              }
              break;
            }
          }
        }
      }
      if (eddyKilled) {
        wildFish.splice(i, 1);
        continue;
      }

      if (wf.isBoss) {
        wf.x = Math.max(50, Math.min(WORLD_W - 50, wf.x));
        wf.y = Math.max(45, Math.min(WORLD_H - 45, wf.y));
      } else {
        if (wf.y < 28) {
          wf.y = 28;
          if (wf.lungeTimer > 0) { wf.vy = 0; wf.lungeTimer = 0; wf.giveUpTimer = 1.6; }
          else wf.vy = Math.abs(wf.vy);
        }
        if (wf.y > WORLD_H - 30) {
          wf.y = WORLD_H - 30;
          if (wf.lungeTimer > 0) { wf.vy = 0; wf.lungeTimer = 0; wf.giveUpTimer = 1.6; }
          else wf.vy = -Math.abs(wf.vy);
        }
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
          if (other.isBoss || other.species.isTinyPrey) continue;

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
        const pVis = getVisualSize(p.size);
        const wVis = getVisualSize(wf.size);
        const reachX = (pVis + wVis) * 0.44;
        const reachY = (pVis + wVis) * 0.29;

        if (Math.abs(dx) < reachX && Math.abs(dy) < reachY) {
          const edible = wf.isBoss
            ? canSwallowBoss(p, wf)
            : (wf.size <= p.size * getPlayerEatRatio(p));

          if (edible) {
            // Swallow smaller prey — or even an outgrown BOSS — whole in one bite!
            eatenOrKilled = true;
            saveData.discovered[wf.species.id] = true;
            p.chompAnim = 1.0;
            p.eatenCount++;
            run.fishEaten++;

            const seaCap = getSeaSizeCap();
            const stageSoft = getStageSoftCap();
            const growthMult = p.species.massMult
              * (1 + getUpgradeLevel('growthRate') * 0.08)
              * (1 + (run.schooling || 0) * 0.10);
            let sizeGain = wf.isBoss
              ? 2.5
              : (wf.species.xp * 0.037 * growthMult) / Math.max(1, Math.pow(p.size / 13, 0.78));
            // Per-stage soft cap: if ahead of current stage's natural band, taper growth to 30% so Stage 1 doesn't steamroll later stages
            if (!wf.isBoss && !run.isEndless && p.size >= stageSoft) {
              sizeGain *= 0.30;
            }
            // Boss-wave anti-farming: wild minions during a boss fight yield 20% growth and cap at +3.0 CM total!
            if (zone.isBossWave && !wf.isBoss && getMPMode() !== 'pvp') {
              const bossGrowthCap = 3.0;
              const remBudget = Math.max(0, bossGrowthCap - (run.bossWaveGrowth || 0));
              sizeGain = Math.min(sizeGain * 0.20, remBudget);
              run.bossWaveGrowth = (run.bossWaveGrowth || 0) + sizeGain;
            }
            const oldTier = Math.floor(p.size / 12);
            p.size = Math.min(seaCap, p.size + sizeGain);
            const newTier = Math.floor(p.size / 12);

            if (p.size > (run.maxSize || 0)) {
              run.maxSize = p.size;
            }
            if (p.size > (saveData.bestMass || 0)) {
              saveData.bestMass = Math.round(p.size * 10) / 10;
            }

            if (wf.isBoss) {
              if (!run.isEndless) run.bossDefeated = true;
              else {
                saveData.endlessBossKills = (saveData.endlessBossKills || 0) + 1;
                bankRawPearls(10);
                p.hp = p.maxHp;
              }
              run.bossSwallowed = true;
              saveData.bossSwallows = (saveData.bossSwallows || 0) + 1;
              if (!saveData.bossesSwallowed) saveData.bossesSwallowed = {};
              saveData.bossesSwallowed[wf.species.id] = true;
              window.audio.sfxGrowTier();
              addFloatText(wf.x, wf.y - 18, L('BOSS SWALLOWED WHOLE!', 'NEELASID BOSSI TERVELT!'), PALETTE.SWE_GOLD);
              spawnParticles(wf.x, wf.y, 32, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.ICE_BLUE], 125);
              cam.shake = 6.5;
            } else if (newTier > oldTier) {
              p.tier = newTier;
              window.audio.sfxGrowTier();
              addFloatText(p.x, p.y - pVis * 0.5 - 8, L('GREW BIGGER!', 'KASVASID!'), PALETTE.SWE_GOLD);
              spawnParticles(wf.x, wf.y, 10, [PALETTE.WHITE, PALETTE.ICE_BLUE, PALETTE.SILVER], 65);
              cam.shake = Math.min(3.0, cam.shake + 1.0);
            } else {
              window.audio.sfxEat(wf.size / p.size);
              spawnParticles(wf.x, wf.y, 10, [PALETTE.WHITE, PALETTE.ICE_BLUE, PALETTE.SILVER], 65);
              cam.shake = Math.min(3.0, cam.shake + 1.0);
            }

            if (run.frenzy) {
              p.frenzyTimer = 1.8;
            }

            if (p.eatenCount % 22 === 0 && p.hp < p.maxHp) {
              p.hp++;
              addFloatText(p.x, p.y - 12, L('+1 HEART', '+1 SÜDA'), PALETTE.WHITE);
            }

            run.waveProgress += wf.species.xp;
            rollAndDropPearls(wf.x, wf.y, wf.species);
            handleFishEatenUnlocks(wf.species);
            break;
          } else {
            // DANGEROUS LARGER PREDATOR OR BOSS COLLISION!
            // Determine whether player is in front of predator's jaws (or sword!) or striking its rear/flank!
            const relFront = wf.facing * (p.x - wf.x);
            const jawThreshold = wf.species.id === 'swordfish'
              ? 0
              : (wf.species.id === 'sturgeon' ? wf.size * 0.20 : (wf.isBoss ? wf.size * 0.14 : wf.size * 0.08));
            const bossWinded = wf.isBoss && (wf.giveUpTimer > 0 || wf.stunTimer > 0);
            const inPredatorJaws = wf.stunTimer <= 0 && (relFront > jawThreshold || wf.lungeTimer > 0);
            const canTailBite = !inPredatorJaws && (wf.tailBiteCd || 0) <= 0 && (p.dashTimer > 0 || bossWinded || (wf.stunTimer > 0 && relFront < 0));

            if (canTailBite) {
              // Skillful Flank/Tail Strike (Dash deals 1.5x critical bonus!)
              const dashBonus = p.dashTimer > 0 ? 1.5 : 1.0;
              const biteDmg = (p.species.tailMult || 1.0) * (1 + (run.razorFangs || 0) * 0.35) * dashBonus;
              wf.hp -= biteDmg;
              wf.hurtFlash = 0.22;
              wf.tailBiteCd = 0.34;
              wf.stunTimer = Math.max(wf.stunTimer, wf.isBoss ? 0.32 : 0.48);
              saveData.totalTailBites = (saveData.totalTailBites || 0) + 1;
              if (!wf.isBoss) {
                wf.size = Math.max(9, wf.size * 0.96);
              }
              p.dashTimer = 0;
              p.invuln = Math.max(p.invuln, 0.46);
              const bounceAng = Math.atan2(p.y - wf.y, p.x - wf.x);
              p.vx = Math.cos(bounceAng) * 125;
              p.vy = Math.sin(bounceAng) * 95;
              window.audio.sfxBiteTail();
              cam.shake = 3.5;
              spawnParticles(wf.x, wf.y, 12, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.CRIMSON], 80);
              addFloatText(wf.x, wf.y - 10, dashBonus > 1 ? L('TAIL STRIKE!', 'SABALÖÖK!') : L('TAIL BITE!', 'SABAHAMMUSTUS!'), PALETTE.SWE_GOLD);

              if (wf.hp <= 0) {
                eatenOrKilled = true;
                saveData.discovered[wf.species.id] = true;
                run.waveProgress += wf.species.xp;
                run.fishEaten++;
                const seaCapKill = getSeaSizeCap();
                let killGain = wf.isBoss ? 2.5 : 1.0;
                if (zone.isBossWave && !wf.isBoss && getMPMode() !== 'pvp') {
                  const remBudget = Math.max(0, 3.0 - (run.bossWaveGrowth || 0));
                  killGain = Math.min(killGain * 0.25, remBudget);
                  run.bossWaveGrowth = (run.bossWaveGrowth || 0) + killGain;
                }
                p.size = Math.min(seaCapKill, p.size + killGain);
                if (p.size > (run.maxSize || 0)) run.maxSize = p.size;
                if (p.size > (saveData.bestMass || 0)) saveData.bestMass = Math.round(p.size * 10) / 10;
                rollAndDropPearls(wf.x, wf.y, wf.species);
                spawnParticles(wf.x, wf.y, 26, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.CRIMSON], 110);
                window.audio.sfxGrowTier();
                if (wf.isBoss) {
                  if (!run.isEndless) run.bossDefeated = true;
                  else {
                    saveData.endlessBossKills = (saveData.endlessBossKills || 0) + 1;
                    bankRawPearls(10);
                    p.hp = p.maxHp;
                  }
                  addFloatText(wf.x, wf.y - 16, L(`${fishName(wf.species)} DEFEATED!`, `${fishName(wf.species)} ALISTATUD!`), PALETTE.SWE_GOLD);
                }
                handleFishEatenUnlocks(wf.species);
                break;
              } else {
                checkAchievements();
              }
            } else if (p.invuln <= 0 && wf.stunTimer <= 0 && !inWinCelebration) {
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
              addFloatText(p.x, p.y - 12, isCrushingBite ? L('CRUSH! -2 HP', 'PURUSTUS! -2 ELU') : L('BITTEN! -1 HP', 'HAMMUSTUS! -1 ELU'), PALETTE.CORAL);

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
                p.deathKey = `eaten_by_${wf.species.id}`;
                p.deathReason = L(`EATEN BY ${fishName(wf.species)}!`, `${fishName(wf.species)} SÕI SIND ÄRA!`);
                window.audio.sfxDeath();
                addFloatText(p.x, p.y - 22, L('YOU WERE EATEN!', 'SIND SÖÖDI ÄRA!'), PALETTE.WHITE);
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

    // Update Pearls (during win celebration, pull nearby pearls straight into the player!)
    const pMagnet = players[0] ? (players[0].species.magnetBonus || 0) : 0;
    const basePull = 18 + getUpgradeLevel('magnet') * 20 + pMagnet;
    const pullRadius = inWinCelebration ? Math.max(basePull, 360) : basePull;
    const pullForce = inWinCelebration ? 420 : 235;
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
          addFloatText(pr.x, pr.y - 6, L('+1 PEARL', '+1 PÄRL'), PALETTE.ICE_BLUE);
          break;
        } else if (d < pullRadius) {
          pr.vx += ((p.x - pr.x) / d) * pullForce * dt;
          pr.vy += ((p.y - pr.y) / d) * pullForce * dt;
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

    // Check Team Wipe -> Hold on map for ~2.3s so player sees what happened before Game Over menu
    if (!run.endTransition && players.every(p => !p.alive)) {
      clearActiveRun();
      writeSave();
      const pDead = players[0] || {};
      track('run_end', {
        outcome: 'gameover',
        level: (run.levelIndex || 0) + 1,
        stage: (run.stageIndex || 0) + 1,
        zone: zone.id,
        death_reason: pDead.deathKey || 'unknown',
        max_size: Math.round(pDead.size || 0),
        fish_eaten: run.fishEaten || 0,
        pearls_earned: run.pearlsEarned || 0
      });
      run.bannerTimer = 0;
      showMapOverlay = false;
      run.endTransition = { kind: 'gameover', timer: 2.3, maxTimer: 2.3 };
      return;
    }

    // Check Wave / Boss Clear -> Hold on map for ~2s celebration before transitioning to menu (disabled in PvP & single-stage Endless)
    const coopQuotaMult = getMPMode() === 'coop' ? (1 + Math.max(0, players.length - 1) * 0.35) : 1;
    const quota = zone.quota * (1 + run.loopCount * 0.50) * coopQuotaMult;
    const waveDone = !run.isEndless && getMPMode() !== 'pvp' && (zone.isBossWave ? run.bossDefeated : (run.waveProgress >= quota));
    if (!run.endTransition && waveDone) {
      run.stagesCleared = (run.stagesCleared || 0) + 1;
      if (players[0] && players[0].size > (run.maxSize || 0)) {
        run.maxSize = players[0].size;
      }
      writeSave();
      run.bannerTimer = 0;
      showMapOverlay = false;
      const p0 = players[0];
      if (p0 && p0.alive) {
        spawnParticles(p0.x, p0.y, 18, [PALETTE.WHITE, PALETTE.SWE_GOLD, PALETTE.ICE_BLUE], 85);
      }
      if (zone.isBossWave) {
        const curLevel = getCurrentLevel();
        track('level_clear', {
          level: curLevel.index + 1,
          boss: curLevel.bossId,
          method: run.bossSwallowed ? 'swallow_whole' : 'tail_bite',
          player_size: Math.round(p0 ? p0.size : 0),
          loop: run.loopCount || 0
        });
        if (run.levelIndex < LEVELS.length - 1) {
          bankRawPearls(curLevel.bossClearPearls || 10);
          writeSave();
          window.audio.sfxLevelClear();
          run.endTransition = { kind: 'levelclear', timer: 2.4, maxTimer: 2.4 };
        } else if (run.loopCount === 0 && !run.victoryShown) {
          run.victoryShown = true;
          saveData.victories = (saveData.victories || 0) + 1;
          if (p0 && p0.species && p0.species.id === 'herring') {
            saveData.herringVictory = true;
          }
          bankRawPearls(curLevel.bossClearPearls || 20);
          writeSave();
          checkAchievements();
          track('run_end', {
            outcome: 'victory',
            level: curLevel.index + 1,
            stage: (run.stageIndex || 0) + 1,
            zone: zone.id,
            death_reason: 'none',
            max_size: Math.round(p0 ? p0.size : 0),
            fish_eaten: run.fishEaten || 0,
            pearls_earned: run.pearlsEarned || 0
          });
          window.audio.sfxLevelClear();
          run.endTransition = { kind: 'victory', timer: 2.6, maxTimer: 2.6 };
        } else {
          window.audio.sfxLevelClear();
          run.endTransition = { kind: 'bossdraft', timer: 2.2, maxTimer: 2.2 };
        }
      } else {
        track('stage_clear', {
          level: (run.levelIndex || 0) + 1,
          stage: (run.stageIndex || 0) + 1,
          zone: zone.id,
          player_size: Math.round(p0 ? p0.size : 0)
        });
        window.audio.sfxGrowTier();
        run.endTransition = { kind: 'stageclear', timer: 1.9, maxTimer: 1.9 };
      }
    }

    // Host broadcasts compressed 20 Hz state snapshots to all Guests over WebRTC
    if (isMPHost()) {
      mpNetTimer += dt;
      if (mpNetTimer >= 0.05) {
        mpNetTimer = 0;
        broadcastHostSnapshot();
      }
    }
  }

  function openDraftScreen() {
    const shuffled = [...RUN_MUTATIONS].sort(() => Math.random() - 0.5);
    draftChoices = shuffled.slice(0, 3);
    draftCursor = 0;
    state = 'draft';
    if (isMPHost()) {
      const mp = getMP();
      if (mp) mp.broadcastCtrl({ type: 'wait', en: 'HOST PICKING TEAM MUTATION...', et: 'LOOJA VALIB TIIMI MUTATSIOONI...' });
    }
    saveActiveRun();
    window.audio.sfxSelect();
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
    const frameIdx = ((Math.floor(animFrame || 0) % frames.length) + frames.length) % frames.length;
    const grid = frames[frameIdx];
    let spriteCanvas;
    if (flashWhite) {
      const whiteMap = {};
      Object.keys(SPRITE_COLORS).forEach(k => {
        if (k !== '.') whiteMap[k] = PALETTE.WHITE;
      });
      spriteCanvas = getSpriteCanvas(`${spriteId}_flash_${frameIdx}`, grid, whiteMap);
    } else {
      spriteCanvas = getSpriteCanvas(`${spriteId}_${frameIdx}`, grid, paletteOverride);
    }

    const visSize = getVisualSize(size);
    const drawW = Math.max(8, Math.round(visSize * 1.15));
    const drawH = Math.max(5, Math.round((drawW * spriteCanvas.height) / spriteCanvas.width));

    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (facing < 0) ctx.scale(-1, 1);
    ctx.drawImage(spriteCanvas, -Math.round(drawW / 2), -Math.round(drawH / 2), drawW, drawH);
    ctx.restore();
  }

  // Render Detailed Underwater Scene (Themed per Sea: Baltic Sea, North Sea, Atlantic Ocean!)
  function renderPlaying() {
    const level = getCurrentLevel();
    const theme = level.theme;
    const zone = getCurrentZone();
    const sx = cam.shake > 0 ? Math.round((Math.random() - 0.5) * cam.shake * 2) : 0;
    const sy = cam.shake > 0 ? Math.round((Math.random() - 0.5) * cam.shake * 2) : 0;
    const cx = Math.round(cam.x) + sx;
    const cy = Math.round(cam.y) + sy;

    // Pixel Dithered Depth Gradient
    const band1H = Math.round(VIEW_H * 0.33);
    const band2H = Math.round(VIEW_H * 0.35);
    ctx.fillStyle = zone.topCol;
    ctx.fillRect(0, 0, VIEW_W, band1H);
    ctx.fillStyle = zone.midCol;
    ctx.fillRect(0, band1H, VIEW_W, band2H);
    ctx.fillStyle = zone.botCol;
    ctx.fillRect(0, band1H + band2H, VIEW_W, VIEW_H - band1H - band2H);

    // Upper-water Sunrays (Baltic blue / North Sea misty emerald-silver / Atlantic bright cobalt)
    if (cy < 180) {
      ctx.fillStyle = theme === 'northsea'
        ? 'rgba(186, 224, 215, 0.06)'
        : (theme === 'atlantic' ? 'rgba(138, 200, 255, 0.08)' : 'rgba(138, 200, 255, 0.06)');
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

    // Level 3 (Atlantic Ocean): Gulf Stream High-Speed Jetstream Lanes
    scenery.jetstreams.forEach(js => {
      const jy = Math.round(js.y - js.h / 2 - cy);
      if (jy + js.h < 0 || jy > VIEW_H) return;
      ctx.fillStyle = 'rgba(138, 200, 255, 0.11)';
      ctx.fillRect(0, jy, VIEW_W, js.h);
      ctx.fillStyle = 'rgba(138, 200, 255, 0.30)';
      ctx.fillRect(0, jy, VIEW_W, 1);
      ctx.fillRect(0, jy + js.h - 1, VIEW_W, 1);

      const flowOffset = Math.floor(animClock * js.speed * 0.85 * js.dir);
      for (let sxFlow = -32; sxFlow < VIEW_W + 32; sxFlow += 34) {
        const px = ((sxFlow + flowOffset - Math.round(cx * 0.8)) % (VIEW_W + 64) + (VIEW_W + 64)) % (VIEW_W + 64) - 32;
        for (let r = 0; r < 2; r++) {
          const py = jy + 13 + r * 26;
          ctx.fillStyle = 'rgba(186, 224, 255, 0.48)';
          ctx.fillRect(px, py, 14, 2);
          ctx.fillStyle = PALETTE.WHITE;
          ctx.fillRect(js.dir > 0 ? px + 12 : px, py - 1, 3, 4);
        }
      }
    });

    // Level 2 (North Sea): Vertical Tidal Upwelling Currents
    scenery.upwellings.forEach(u => {
      const gx = Math.round(u.x - u.w / 2 - cx);
      if (gx + u.w < -10 || gx > VIEW_W + 10) return;
      ctx.fillStyle = 'rgba(138, 215, 220, 0.12)';
      ctx.fillRect(gx, 0, u.w, VIEW_H);
      ctx.fillStyle = 'rgba(230, 242, 255, 0.22)';
      ctx.fillRect(gx, 0, 1, VIEW_H);
      ctx.fillRect(gx + u.w - 1, 0, 1, VIEW_H);

      for (let b = 0; b < 7; b++) {
        const rawY = ((WORLD_H - ((animClock * 110 + b * 110 + u.phase * 40) % WORLD_H)) - cy);
        if (rawY > -12 && rawY < VIEW_H + 12) {
          const bx = gx + 6 + ((b * 13) % Math.max(8, u.w - 12));
          ctx.fillStyle = b % 2 === 0 ? PALETTE.WHITE : PALETTE.SILVER;
          ctx.fillRect(Math.round(bx), Math.round(rawY), 3, 3);
        }
      }
    });

    // Level 3 (Atlantic Ocean): Rotating Pelagic Ocean Eddies / Whirlpools
    scenery.eddies.forEach(ed => {
      const ex = Math.round(ed.x - cx);
      const ey = Math.round(ed.y - cy);
      if (ex < -ed.r - 20 || ex > VIEW_W + ed.r + 20 || ey < -ed.r - 20 || ey > VIEW_H + ed.r + 20) return;

      if (ed.state === 'calm') {
        ctx.strokeStyle = 'rgba(138, 200, 255, 0.20)';
        ctx.beginPath();
        ctx.arc(ex, ey, Math.round(ed.r * 0.55), 0, Math.PI * 2);
        ctx.stroke();
      } else if (ed.state === 'warn') {
        const pulse = Math.floor(animClock * 12) % 2 === 0;
        ctx.save();
        ctx.strokeStyle = pulse ? PALETTE.ICE_BLUE : PALETTE.BRIGHT_BLUE;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(ex, ey, Math.round(ed.r * 0.85), animClock * 3 * ed.spinDir, animClock * 3 * ed.spinDir + Math.PI * 1.6);
        ctx.stroke();
        ctx.restore();
        drawPixelText(ctx, L('EDDY!!', 'KEERIS!!'), ex, ey - 10, 1, PALETTE.ICE_BLUE, 'center');
      } else {
        // Active swirling ocean eddy
        for (let ring = 0; ring < 3; ring++) {
          const rad = Math.round(ed.r * (0.35 + ring * 0.30));
          const startA = animClock * (6.5 - ring * 1.2) * ed.spinDir + ring * 1.4;
          ctx.strokeStyle = ring === 0 ? PALETTE.WHITE : (ring === 1 ? PALETTE.ICE_BLUE : PALETTE.BRIGHT_BLUE);
          ctx.lineWidth = ring === 0 ? 2 : 1;
          ctx.beginPath();
          ctx.arc(ex, ey, rad, startA, startA + Math.PI * 1.45);
          ctx.stroke();
        }
        ctx.lineWidth = 1;
      }
    });

    // Surface Waves (Baltic Waves / Choppy Stormy North Sea Swell / Deep Atlantic Ocean Swell)
    const surfY = 20 - cy;
    if (surfY > -15 && surfY < VIEW_H) {
      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(0, 0, VIEW_W, Math.max(0, surfY - 3));
      const waveAmp = theme === 'northsea' ? 3 : (theme === 'atlantic' ? 3 : 2);
      const waveSpd = theme === 'northsea' ? 4.4 : 3.2;
      for (let x = 0; x < VIEW_W; x += 8) {
        const wy = surfY + Math.round(Math.sin((x + cx) * 0.06 + animClock * waveSpd) * waveAmp);
        ctx.fillStyle = theme === 'northsea' ? PALETTE.OFF_WHITE : PALETTE.WHITE;
        ctx.fillRect(x, wy, 6, 2);
        ctx.fillStyle = theme === 'northsea' ? PALETTE.SILVER : PALETTE.ICE_BLUE;
        ctx.fillRect(x + 2, wy + 2, 5, 2);
      }
    }

    // Marine Snow & Rising Pixel Bubbles
    ctx.fillStyle = theme === 'northsea' ? PALETTE.SILVER : PALETTE.ICE_BLUE;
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

    // Level 2 Solid Obstacles: North Sea Coastal Granite Skerries & Reef Boulders
    scenery.reefs.forEach(rf => {
      const bx = Math.round(rf.x - cx);
      const by = Math.round(rf.y - cy);
      if (bx + rf.w < -10 || bx > VIEW_W + 10 || by + rf.h < -10 || by > VIEW_H + 10) return;

      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(bx - 1, by - 1, rf.w + 2, rf.h + 2);
      // Granite stone body
      ctx.fillStyle = PALETTE.SEAL_DARK;
      ctx.fillRect(bx, by, rf.w, rf.h);
      // Lit left bevel & dark right shadow
      ctx.fillStyle = PALETTE.SEAL_GREY;
      ctx.fillRect(bx + 2, by + 2, Math.round(rf.w * 0.42), rf.h - 6);
      ctx.fillStyle = '#1C2833';
      ctx.fillRect(bx + Math.round(rf.w * 0.68), by + 2, Math.round(rf.w * 0.30), rf.h - 4);
      // Sea-moss & barnacle highlights along rock ledges
      ctx.fillStyle = PALETTE.MOSS_GREEN;
      ctx.fillRect(bx + 3, by + 2, rf.w - 8, 4);
      ctx.fillStyle = PALETTE.SILVER;
      ctx.fillRect(bx + 6, by + 10, 4, 2);
      ctx.fillRect(bx + 14, by + Math.round(rf.h * 0.55), 5, 2);
      // Rugged bottom granite crags
      for (let tx = 4; tx < rf.w - 6; tx += 12) {
        ctx.fillStyle = PALETTE.SEAL_DARK;
        ctx.fillRect(bx + tx, by + rf.h, 7, 3);
      }
    });

    // Level 3 Solid Obstacles: Deep Mid-Atlantic Seamount Stone Spires
    scenery.seamounts.forEach(sm => {
      const px = Math.round(sm.x - cx);
      const py = Math.round(sm.y - cy);
      if (px + sm.w < -10 || px > VIEW_W + 10 || py + sm.h < -10 || py > VIEW_H + 10) return;

      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(px - 2, py - 2, sm.w + 4, sm.h + 4);
      ctx.fillStyle = '#132842';
      ctx.fillRect(px, py, sm.w, sm.h);
      // Oceanic stone facets
      ctx.fillStyle = '#24476E';
      ctx.fillRect(px + 2, py + 2, 9, sm.h - 4);
      ctx.fillStyle = '#081526';
      ctx.fillRect(px + sm.w - 10, py + 2, 8, sm.h - 4);
      // Natural stone strata & pale ocean-crust specular edge
      ctx.fillStyle = PALETTE.SEAL_GREY;
      ctx.fillRect(px + 4, py + 2, sm.w - 12, 2);
      ctx.fillRect(px + 8, py + Math.round(sm.h * 0.35), sm.w - 18, 2);
      ctx.fillRect(px + 6, py + Math.round(sm.h * 0.70), sm.w - 16, 2);
    });

    // Mid-Water Stealth Groves (Baltic Bladderwrack / North Sea Laminaria Kelp / Atlantic Sargassum)
    scenery.groves.forEach(g => {
      const gx = Math.round(g.x - cx);
      const gy = Math.round(g.y - cy);
      if (gx > -50 && gx < VIEW_W + 50 && gy > -50 && gy < VIEW_H + 50) {
        ctx.fillStyle = theme === 'northsea' ? PALETTE.SEAL_DARK : PALETTE.DARK_NAVY;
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
              ctx.fillStyle = theme === 'northsea' ? PALETTE.MOSS_GREEN : PALETTE.SWE_GOLD;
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

    // Detailed Seafloor: Sunken Ship Ribs / North Sea Trawler Wrecks, Boulders, Seaweed & Shells
    const floorY = WORLD_H - 20 - cy;
    if (floorY < VIEW_H + 45) {
      scenery.wrecks.forEach(wr => {
        const wx = Math.round(wr.x - cx);
        if (wx > -60 && wx < VIEW_W + 60) {
          const hullCol = theme === 'northsea' ? PALETTE.SEAL_DARK : PALETTE.UMBER;
          const ribCol = theme === 'northsea' ? PALETTE.SEAL_GREY : PALETTE.UMBER;
          ctx.fillStyle = hullCol;
          ctx.fillRect(wx - 4, floorY + 2, wr.ribs * 11 + 8, 4);
          for (let r = 0; r < wr.ribs; r++) {
            const ribX = wx + r * 11;
            ctx.fillStyle = PALETTE.BLACK;
            ctx.fillRect(ribX - 1, floorY - wr.h + (r % 2) * 3, 5, wr.h + 4);
            ctx.fillStyle = ribCol;
            ctx.fillRect(ribX, floorY - wr.h + (r % 2) * 3, 3, wr.h + 3);
          }
        }
      });

      // Shaded Seafloor Boulders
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

      // Swaying Seaweed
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
              ctx.fillStyle = theme === 'northsea' ? PALETTE.MOSS_GREEN : PALETTE.SWE_GOLD;
              ctx.fillRect(kx + sway + 3, sySeg + 2, 2, 2);
            }
          }
        }
      });

      // Sand bed & shells
      ctx.fillStyle = PALETTE.BLACK;
      ctx.fillRect(0, floorY + 6, VIEW_W, VIEW_H);
      ctx.fillStyle = theme === 'northsea' ? PALETTE.SWE_TEAL : (theme === 'atlantic' ? PALETTE.DEEP_BLUE : PALETTE.BLUE);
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

    // Render Wild Fish & Level Bosses (with Boss Attack Telegraphs!)
    wildFish.forEach(wf => {
      const px = wf.x - cx;
      const py = wf.y - cy;
      if (px < -105 || px > VIEW_W + 105 || py < -70 || py > VIEW_H + 70) return;

      // Boss 2 (Seal): Flipper Ice-Slam Expanding Warning Ring
      if (wf.slamWindup > 0) {
        const warnR = Math.round(24 + (1 - wf.slamWindup / 0.68) * 90);
        ctx.save();
        ctx.strokeStyle = Math.floor(animClock * 20) % 2 === 0 ? PALETTE.WHITE : PALETTE.ICE_BLUE;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(Math.round(px), Math.round(py), warnR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Boss 3 (Swordfish): Crisp Laser-Line Spear Charge Telegraph!
      if (wf.species.id === 'swordfish' && wf.coilTimer > 0) {
        const startX = Math.round(px + Math.cos(wf.lungeAng) * wf.size * 0.48);
        const startY = Math.round(py + Math.sin(wf.lungeAng) * wf.size * 0.30);
        const endX = Math.round(startX + Math.cos(wf.lungeAng) * 235);
        const endY = Math.round(startY + Math.sin(wf.lungeAng) * 235);
        ctx.save();
        ctx.strokeStyle = Math.floor(animClock * 24) % 2 === 0 ? PALETTE.CRIMSON : PALETTE.SWE_GOLD;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.restore();
      }

      const animSpd = wf.lungeTimer > 0 ? 18 : wf.species.speed * 0.14;
      const anim = Math.floor(animClock * animSpd) % 2;
      const coilFlash = (wf.coilTimer > 0 || wf.slamWindup > 0) && Math.floor(animClock * 24) % 2 === 0;
      drawFishEntity(wf.species.sprite, px, py, wf.size, wf.facing, anim, null, wf.hurtFlash > 0 || coilFlash);

      const tagY = py - getVisualSize(wf.size) * 0.32 - 9;
      const bossEdible = wf.isBoss && alivePlayers.some(p => canSwallowBoss(p, wf));
      if (bossEdible) {
        const pulseCol = Math.floor(animClock * 8) % 2 === 0 ? PALETTE.SWE_GOLD : PALETTE.MOSS_GREEN;
        drawPixelText(ctx, L('SWALLOW WHOLE!', 'NEELA TERVELT!'), px, tagY - 3, 1, pulseCol, 'center');
      } else if (wf.stunTimer > 0) {
        drawPixelText(ctx, wf.isBoss ? L('TAIL OPEN!', 'SABA VABA!') : '*', px, tagY, 1, PALETTE.SWE_GOLD, 'center');
      } else if (wf.slamWindup > 0) {
        drawPixelText(ctx, L('WAVE SLAM!!', 'LAINELÖÖK!!'), px, tagY - 3, 1, PALETTE.ICE_BLUE, 'center');
      } else if (wf.coilTimer > 0) {
        // Urgent Lunge Telegraph!
        drawPixelText(ctx, wf.species.id === 'swordfish' ? L('CHARGE!!', 'TORGE!!') : '!!', px, tagY - 2, 1, PALETTE.CRIMSON, 'center');
      } else if ((wf.giveUpTimer || 0) > 0) {
        // Winded / Vulnerable Boss or Confused Predator!
        drawPixelText(ctx, wf.isBoss ? L('TAIL OPEN!', 'SABA VABA!') : '?', px, tagY, 1, wf.isBoss ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE, 'center');
      } else if (wf.isBoss) {
        drawPixelText(ctx, `${fishName(wf.species)} ${Math.round(wf.size)}CM`, px, tagY - 2, 1, PALETTE.SWE_GOLD, 'center');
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

    // Render Player (Single-Player) + Death Spot Ring during Game Over in-world hold
    players.forEach(p => {
      const px = Math.round(p.x - cx);
      const py = Math.round(p.y - cy);
      if (!p.alive) {
        if (run.endTransition && run.endTransition.kind === 'gameover') {
          const prog = 1 - Math.max(0, run.endTransition.timer / run.endTransition.maxTimer);
          const ringR = Math.round(10 + prog * 28);
          ctx.save();
          ctx.strokeStyle = Math.floor(animClock * 10) % 2 === 0 ? PALETTE.CORAL : PALETTE.WHITE;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, ringR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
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
      if (isMPActive()) {
        const slotCol = MP_SLOT_COLORS[(p.slot || 0) % MP_SLOT_COLORS.length];
        drawPixelText(ctx, `${p.name} ${Math.round(p.size)}`, px, labelY - (p.hidden ? 8 : 0), 1, slotCol, 'center');
      }
      if (p.hidden) {
        drawPixelText(ctx, L('HIDDEN', 'PEIDUS'), px, labelY, 1, PALETTE.MOSS_GREEN, 'center');
      }

      if (p.dashCd > 0) {
        const ratio = 1 - p.dashCd / p.dashMaxCd;
        ctx.fillStyle = PALETTE.BLACK;
        ctx.fillRect(px - 7, py + Math.round(drawSize * 0.3) + 3, 14, 3);
        ctx.fillStyle = PALETTE.ICE_BLUE;
        ctx.fillRect(px - 6, py + Math.round(drawSize * 0.3) + 4, Math.round(12 * ratio), 1);
      }
    });

    // Off-screen teammate / rival directional pointers in Online Multiplayer
    if (isMPActive()) {
      const me = getLocalPlayer();
      players.forEach(p => {
        if (!p.alive || (me && p.peerId === me.peerId)) return;
        const px = p.x - cx;
        const py = p.y - cy;
        if (px >= 10 && px <= VIEW_W - 10 && py >= 28 && py <= VIEW_H - 10) return;
        const ang = Math.atan2(py - VIEW_H / 2, px - VIEW_W / 2);
        const edgeX = Math.max(18, Math.min(VIEW_W - 18, VIEW_W / 2 + Math.cos(ang) * (VIEW_W / 2 - 18)));
        const edgeY = Math.max(36, Math.min(VIEW_H - 14, VIEW_H / 2 + Math.sin(ang) * (VIEW_H / 2 - 20)));
        const col = MP_SLOT_COLORS[(p.slot || 0) % MP_SLOT_COLORS.length];
        ctx.fillStyle = PALETTE.BLACK;
        ctx.fillRect(Math.round(edgeX) - 6, Math.round(edgeY) - 5, 12, 10);
        ctx.strokeStyle = col;
        ctx.strokeRect(Math.round(edgeX) - 5.5, Math.round(edgeY) - 4.5, 11, 9);
        drawPixelText(ctx, `P${(p.slot || 0) + 1}`, Math.round(edgeX), Math.round(edgeY) - 3, 1, col, 'center');
      });
    }

    shockwaves.forEach(sw => {
      ctx.strokeStyle = sw.col || PALETTE.WHITE;
      ctx.lineWidth = sw.col ? 2 : 1;
      ctx.beginPath();
      ctx.arc(Math.round(sw.x - cx), Math.round(sw.y - cy), Math.round(sw.r), 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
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

    if (!showMapOverlay && !isPaused) {
      renderHUD(zone);
    }

    if ((isTouchDevice || isMobileUI) && !showMapOverlay && !isPaused) {
      renderTouchControls();
    }

    if (isPaused) {
      renderPauseOverlay(zone, level);
    } else if (showMapOverlay) {
      ctx.fillStyle = 'rgba(0, 5, 14, 0.90)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      drawPanel(8, 8, VIEW_W - 16, 24, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`LEVEL ${(run.levelIndex || 0) + 1}/3: ${lvlName(level)} - STAGE ${(run.stageIndex || 0) + 1}/5`, `TASE ${(run.levelIndex || 0) + 1}/3: ${lvlName(level)} - ETAPP ${(run.stageIndex || 0) + 1}/5`), VIEW_W / 2, 17, 1, PALETTE.WHITE, 'center');
      drawBalticRouteGraph(false, 8, 36, VIEW_W - 16, VIEW_H - 72);
      drawPanel(12, VIEW_H - 32, VIEW_W - 24, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, isMobileUI ? L('TAP TO RESUME', 'PUUDUTA JÄTKAMISEKS') : L('[TAB / SPACE] RESUME SWIM', '[TAB / TÜHIK] JÄTKA UJUMIST'), VIEW_W / 2, VIEW_H - 23, 1, PALETTE.WHITE, 'center');
    }
  }

  // Pause Menu Overlay (triggered via top-right || Pause button or Esc/P; offers Resume, Sound, Restart & Exit)
  function renderPauseOverlay(zone, level) {
    uiButtons = [];
    ctx.fillStyle = 'rgba(0, 5, 14, 0.78)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const doResume = () => {
      isPaused = false;
      window.audio.sfxClick();
    };
    const doSound = () => {
      window.audio.toggleMute();
    };
    const doRestart = () => {
      isPaused = false;
      window.audio.sfxSelect();
      if (isMPHost()) startMultiplayerMatch();
      else startNewRun();
    };
    const doExit = () => {
      writeSave();
      saveActiveRun();
      isPaused = false;
      run.endTransition = null;
      if (isMPActive()) {
        const mp = getMP();
        if (mp) mp.leaveRoom();
      }
      titleCursor = 0;
      state = 'title';
      window.audio.setMode('menu');
      window.audio.sfxClick();
    };

    if (isMobileUI) {
      const pw = Math.min(264, VIEW_W - 16);
      const ph = 132;
      const px = Math.round((VIEW_W - pw) / 2);
      const py = Math.round((VIEW_H - ph) / 2);
      drawPanel(px, py, pw, ph, PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L('PAUSED', 'PAUS'), VIEW_W / 2, py + 10, 2, PALETTE.SWE_GOLD, 'center', PALETTE.BLUE);
      drawPixelText(ctx, L(`LVL ${level.index + 1}/3: ${zoneName(zone)}`, `TASE ${level.index + 1}/3: ${zoneName(zone)}`), VIEW_W / 2, py + 28, 1, PALETTE.ICE_BLUE, 'center');

      const mobOpts = [
        { label: L('RESUME', 'JÄTKA'), bg: PALETTE.BLUE, border: PALETTE.WHITE, col: PALETTE.WHITE, action: doResume },
        { label: L(window.audio.muted ? 'SOUND:OFF' : 'SOUND:ON', window.audio.muted ? 'HELI:MAAS' : 'HELI:SEES'), bg: PALETTE.DARK_NAVY, border: PALETTE.BLUE, col: PALETTE.ICE_BLUE, action: doSound },
        { label: L('RESTART', 'UUESTI'), bg: PALETTE.DARK_NAVY, border: PALETTE.WHITE, col: PALETTE.WHITE, action: doRestart },
        { label: L('EXIT MENU', 'PEAMENÜÜ'), bg: '#1A050A', border: PALETTE.CORAL, col: PALETTE.CORAL, action: doExit }
      ];
      const colW = Math.floor((pw - 24) / 2);
      const rowH = 36;
      mobOpts.forEach((opt, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = px + 9 + col * (colW + 6);
        const by = py + 42 + row * (rowH + 6);
        drawPanel(bx, by, colW, rowH, opt.bg, opt.border, PALETTE.BLACK);
        drawPixelText(ctx, opt.label, bx + colW / 2, by + 15, 1, opt.col, 'center');
        registerBtn(bx, by, colW, rowH, opt.action);
      });
      return;
    }

    // Desktop Pause Menu
    const pw = 256;
    const ph = 186;
    const px = Math.round((VIEW_W - pw) / 2);
    const py = Math.round((VIEW_H - ph) / 2);
    drawPanel(px, py, pw, ph, PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, L('PAUSED', 'PAUS'), VIEW_W / 2, py + 12, 2, PALETTE.SWE_GOLD, 'center', PALETTE.BLUE);
    drawPixelText(ctx, L(`LEVEL ${level.index + 1}/3 - ${zoneName(zone)}`, `TASE ${level.index + 1}/3 - ${zoneName(zone)}`), VIEW_W / 2, py + 32, 1, PALETTE.ICE_BLUE, 'center');

    const deskOpts = [
      { label: L('RESUME GAME', 'JÄTKA MÄNGU'), action: doResume },
      { label: L(window.audio.muted ? 'SOUND: OFF' : 'SOUND: ON', window.audio.muted ? 'HELI: MAAS' : 'HELI: SEES'), action: doSound },
      { label: L('RESTART RUN', 'UUS KATSE'), action: doRestart },
      { label: L('EXIT TO MENU', 'VÄLJU MENÜÜSSE'), isExit: true, action: doExit }
    ];
    deskOpts.forEach((opt, idx) => {
      const bx = px + 20;
      const by = py + 48 + idx * 28;
      const bw = pw - 40;
      const bh = 23;
      const sel = idx === pauseCursor;
      const bg = sel ? (opt.isExit ? PALETTE.LAT_CARMINE : PALETTE.BLUE) : (opt.isExit ? '#16060B' : PALETTE.BLACK);
      const border = sel ? PALETTE.WHITE : (opt.isExit ? PALETTE.CORAL : PALETTE.BLUE);
      drawPanel(bx, by, bw, bh, bg, border, PALETTE.BLACK);
      drawPixelText(ctx, sel ? `> ${opt.label} <` : opt.label, VIEW_W / 2, by + 8, 1, (opt.isExit && !sel) ? PALETTE.CORAL : PALETTE.WHITE, 'center');
      registerBtn(bx, by, bw, bh, () => {
        pauseCursor = idx;
        opt.action();
      });
    });

    drawPixelText(ctx, L('[ESC / P] RESUME', '[ESC / P] JÄTKA'), VIEW_W / 2, py + 166, 1, PALETTE.SILVER, 'center');
  }

  // Puutetundlik juhtkang ja sööstunupp mobiilile (sunnitud rõhtpaigutus)
  function renderTouchControls() {
    const p1 = getLocalPlayer();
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
    drawPixelText(ctx, L('DASH', 'SÖÖST'), dx, dy - 3, 1, PALETTE.WHITE, 'center');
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
    const level = getCurrentLevel();
    const stages = level.stages;

    if (isMobileUI) {
      const p1 = getLocalPlayer() || { size: 12, hp: 3, maxHp: 3 };
      const atCapMob = p1.size >= getSeaSizeCap() - 0.15;
      drawPixelText(ctx, `${Math.round(p1.size)}CM${atCapMob ? ' MAX' : ''}`, 5, 3, 1, PALETTE.SWE_GOLD);
      const shownHearts = Math.min(6, p1.maxHp);
      for (let h = 0; h < shownHearts; h++) {
        ctx.drawImage(h < p1.hp ? heartFull : heartEmpty, 5 + h * 10, 13);
      }

      const midX = Math.round(VIEW_W * 0.50);
      const barW = Math.max(64, Math.min(110, VIEW_W - 140));
      const barX = Math.round(midX - barW / 2);
      if (run.isEndless) {
        const tier = 1 + Math.floor((run.endlessTime || 0) / 35);
        drawPixelText(ctx, `ENDLESS+ T${tier} ${formatMMSS(run.endlessTime)}`, midX, 3, 1, PALETTE.SWE_GOLD, 'center');
        drawPixelText(ctx, boss ? `${fishName(boss.species)} ${Math.round(boss.size)}CM` : L(`NO CAP * EATEN:${run.fishEaten}`, `PIIRITA * SÖÖDUD:${run.fishEaten}`), midX, 13, 1, boss ? PALETTE.CRIMSON : PALETTE.ICE_BLUE, 'center');
      } else if (zone.isBossWave && boss) {
        drawPixelText(ctx, `${fishName(boss.species)} ${Math.round(boss.size)}CM`, midX, 3, 1, PALETTE.SWE_GOLD, 'center');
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
        drawPixelText(ctx, L(`L${level.index + 1} S${(run.stageIndex || 0) + 1}/${stages.length} - MAP`, `T${level.index + 1} E${(run.stageIndex || 0) + 1}/${stages.length} - KAART`), midX, 3, 1, PALETTE.ICE_BLUE, 'center');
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
      ctx.fillStyle = PALETTE.WHITE;
      ctx.fillRect(VIEW_W - 16, 8, 3, 9);
      ctx.fillRect(VIEW_W - 11, 8, 3, 9);

      if (run.endTransition) {
        const tr = run.endTransition;
        const bw = Math.min(244, VIEW_W - 16);
        const bx = Math.round((VIEW_W - bw) / 2);
        const isDead = tr.kind === 'gameover';
        const pDeath = players[0] && players[0].deathReason;
        const titleTxt = isDead
          ? L('FALLEN IN THE DEEP!', 'LANGESID SÜGAVIKUS!')
          : (tr.kind === 'victory'
            ? L('VICTORY! 3 SEAS CONQUERED!', 'VÕIT! 3 MERD ALISTATUD!')
            : (tr.kind === 'levelclear'
              ? L(`LEVEL ${level.index + 1} CLEAR!`, `TASE ${level.index + 1} LÄBITUD!`)
              : (tr.kind === 'bossdraft'
                ? L('BOSS DEFEATED!', 'BOSS ALISTATUD!')
                : L(`STAGE ${(run.stageIndex || 0) + 1}/${stages.length} CLEAR!`, `ETAPP ${(run.stageIndex || 0) + 1}/${stages.length} LÄBITUD!`))));
        const subTxt = isDead
          ? (pDeath || L('YOU WERE EATEN!', 'SIND SÖÖDI ÄRA!'))
          : (tr.kind === 'stageclear'
            ? L(`${zoneName(zone)} COMPLETE`, `${zoneName(zone)} LÄBITUD`)
            : L(`${lvlBoss(level)} DEFEATED!`, `${lvlBoss(level)} ALISTATUD!`));
        drawPanel(bx, 32, bw, 36, PALETTE.BLACK, isDead ? PALETTE.CORAL : PALETTE.SWE_GOLD, isDead ? PALETTE.LAT_CARMINE : PALETTE.BLUE);
        drawPixelText(ctx, titleTxt, VIEW_W / 2, 40, 1, isDead ? PALETTE.CORAL : PALETTE.SWE_GOLD, 'center');
        drawPixelText(ctx, subTxt, VIEW_W / 2, 54, 1, PALETTE.WHITE, 'center');
      } else if (run.bannerTimer > 0) {
        const bw = Math.min(244, VIEW_W - 16);
        const bx = Math.round((VIEW_W - bw) / 2);
        drawPanel(bx, 32, bw, 36, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
        drawPixelText(ctx, `${zoneName(zone)} (${zone.depth})`, VIEW_W / 2, 40, 1, PALETTE.WHITE, 'center');
        drawPixelText(ctx, L(`LVL ${level.index + 1}/3  STG ${(run.stageIndex || 0) + 1}/${stages.length}  RISK:${'*'.repeat(zone.danger)}`, `TASE ${level.index + 1}/3  ETP ${(run.stageIndex || 0) + 1}/${stages.length}  OHT:${'*'.repeat(zone.danger)}`), VIEW_W / 2, 54, 1, PALETTE.SWE_GOLD, 'center');
      }
      return;
    }

    // Desktop HUD (uses local player in both Solo and Online Multiplayer)
    const p1 = getLocalPlayer() || { species: PLAYABLE_SPECIES[0], skin: FISH_PALETTES[0], size: 12, hp: 3, maxHp: 3 };
    const atCapDesk = p1.size >= getSeaSizeCap() - 0.15;
    drawPixelText(ctx, `${fishName(p1.species)} ${Math.round(p1.size)}CM${atCapDesk ? ' MAX' : ''}`, 6, 3, 1, atCapDesk ? PALETTE.SWE_GOLD : (p1.skin.badge || PALETTE.WHITE));
    const shownHearts = Math.min(8, p1.maxHp);
    for (let h = 0; h < shownHearts; h++) {
      ctx.drawImage(h < p1.hp ? heartFull : heartEmpty, 6 + h * 10, 13);
    }

    if (run.isEndless) {
      const tier = 1 + Math.floor((run.endlessTime || 0) / 35);
      drawPixelText(ctx, L(`ENDLESS DEEP+  TIER ${tier}`, `LÕPMATU SÜGAVIK+  TASE ${tier}`), 260, 3, 1, PALETTE.SWE_GOLD, 'center');
      drawPixelText(ctx, `${formatMMSS(run.endlessTime)}  *  ${boss ? `${fishName(boss.species)} ${Math.round(boss.size)}CM` : L('NO SCALE CAP', 'PIIRAMATU OHT')}`, 260, 14, 1, boss ? PALETTE.CRIMSON : PALETTE.ICE_BLUE, 'center');
    } else {
      const trackX = 210;
      drawPixelText(ctx, L(`LVL ${level.index + 1}/3 [TAB]`, `TASE ${level.index + 1}/3 [TAB]`), trackX + 26, 3, 1, PALETTE.SILVER, 'center');
      for (let st = 0; st < stages.length; st++) {
        const nx = trackX + st * 12;
        const ny = 14;
        if (st < stages.length - 1) {
          ctx.fillStyle = st < (run.stageIndex || 0) ? PALETTE.WHITE : PALETTE.DEEP_BLUE;
          ctx.fillRect(nx + 6, ny + 2, 6, 2);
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
          ctx.fillStyle = st === stages.length - 1 ? PALETTE.LAT_CARMINE : PALETTE.DARK_NAVY;
          ctx.fillRect(nx, ny, 6, 6);
        }
      }

      const barX = 304;
      const barW = 104;
      if (zone.isBossWave && boss) {
        drawPixelText(ctx, `${fishName(boss.species)} ${Math.round(boss.size)}CM`, barX + barW / 2, 3, 1, PALETTE.SWE_GOLD, 'center');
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
        drawPixelText(ctx, L(`STAGE ${(run.stageIndex || 0) + 1}/${stages.length} (${zone.depth})`, `ETAPP ${(run.stageIndex || 0) + 1}/${stages.length} (${zone.depth})`), barX + barW / 2, 3, 1, PALETTE.ICE_BLUE, 'center');
        ctx.fillStyle = PALETTE.BLACK;
        ctx.fillRect(barX, 13, barW, 7);
        ctx.strokeStyle = PALETTE.BLUE;
        ctx.strokeRect(barX + 0.5, 13.5, barW - 1, 6);
        ctx.fillStyle = PALETTE.WHITE;
        ctx.fillRect(barX + 2, 15, Math.round((barW - 4) * pct), 3);
      }
    }

    const pearlCountTxt = `${saveData.pearls}`;
    const pearlCountW = pearlCountTxt.length * 6 - 1;
    ctx.drawImage(pearlIcon, VIEW_W - 28 - pearlCountW - 13, 7);
    drawPixelText(ctx, pearlCountTxt, VIEW_W - 28, 9, 1, PALETTE.WHITE, 'right');

    // Top-right Pause button (||)
    drawPanel(VIEW_W - 22, 3, 19, 19, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
    ctx.fillStyle = PALETTE.WHITE;
    ctx.fillRect(VIEW_W - 16, 8, 3, 9);
    ctx.fillRect(VIEW_W - 11, 8, 3, 9);

    if (run.endTransition) {
      const tr = run.endTransition;
      const isDead = tr.kind === 'gameover';
      const isPvpWin = tr.kind === 'pvpwin';
      const lp = getLocalPlayer();
      const pDeath = lp && lp.deathReason;
      const titleTxt = isPvpWin
        ? L('PVP ROUND COMPLETE!', 'PVP VOOR LÕPPENUD!')
        : (isDead
          ? L('FALLEN IN THE DEEP!', 'LANGESID SÜGAVIKUS!')
          : (tr.kind === 'victory'
            ? L('VICTORY! 3 SEAS CONQUERED!', 'VÕIT! 3 MERD ALISTATUD!')
            : (tr.kind === 'levelclear'
              ? L(`LEVEL ${level.index + 1}/3 CLEAR!`, `TASE ${level.index + 1}/3 LÄBITUD!`)
              : (tr.kind === 'bossdraft'
                ? L('BOSS DEFEATED!', 'BOSS ALISTATUD!')
                : L(`STAGE ${(run.stageIndex || 0) + 1}/${stages.length} CLEAR!`, `ETAPP ${(run.stageIndex || 0) + 1}/${stages.length} LÄBITUD!`)))));
      const subTxt = isPvpWin
        ? L('TALLYING ARENA SCORES...', 'ARVUTAN AREENI TULEMUSI...')
        : (isDead
          ? (pDeath || L('YOU WERE EATEN!', 'SIND SÖÖDI ÄRA!'))
          : (tr.kind === 'stageclear'
            ? L(`${zoneName(zone)} COMPLETE`, `${zoneName(zone)} LÄBITUD`)
            : L(`${lvlBoss(level)} DEFEATED!`, `${lvlBoss(level)} ALISTATUD!`)));
      drawPanel(82, 38, 316, 38, PALETTE.BLACK, isDead ? PALETTE.CORAL : PALETTE.SWE_GOLD, isDead ? PALETTE.LAT_CARMINE : PALETTE.BLUE);
      drawPixelText(ctx, titleTxt, 240, 46, 1, isDead ? PALETTE.CORAL : PALETTE.SWE_GOLD, 'center');
      drawPixelText(ctx, subTxt, 240, 61, 1, PALETTE.WHITE, 'center');
    } else if (isMPActive() && !p1.alive && players.some(p => p.alive)) {
      drawPanel(130, 32, 220, 20, PALETTE.BLACK, PALETTE.ICE_BLUE, PALETTE.BLUE);
      drawPixelText(ctx, getMPMode() === 'pvp' ? L('KNOCKED OUT - SPECTATING', 'VÄLJAS - VAATLEJA') : L('SPECTATING TEAM...', 'VAATLED TIIMI...'), 240, 39, 1, PALETTE.ICE_BLUE, 'center');
    } else if (run.bannerTimer > 0) {
      drawPanel(82, 40, 316, 44, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`LVL ${level.index + 1}/3 - STAGE ${(run.stageIndex || 0) + 1}/${stages.length}: ${zoneName(zone)}`, `TASE ${level.index + 1}/3 - ETAPP ${(run.stageIndex || 0) + 1}/${stages.length}: ${zoneName(zone)}`), 240, 46, 1, PALETTE.WHITE, 'center');
      drawPixelText(ctx, `${zoneSub(zone)} (${zone.depth})`, 240, 58, 1, PALETTE.ICE_BLUE, 'center');
      drawPixelText(ctx, L(`RISK: ${'*'.repeat(zone.danger)}   [TAB] VIEW MAP`, `OHT: ${'*'.repeat(zone.danger)}   [TAB] VAATA KAARTI`), 240, 70, 1, PALETTE.SWE_GOLD, 'center');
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

  // 5-etapiline teekonnakaart (kohandub aktiivse taseme teema ja hargnemisega!)
  function drawBalticRouteGraph(interactive, gx = 12, gy = 36, gw = 456, gh = 126) {
    const level = getCurrentLevel();
    const stages = level.stages;
    drawPanel(gx, gy, gw, gh, '#030A14', PALETTE.BLUE, PALETTE.DARK_NAVY);

    const bandCols = level.mapBandCols || ['#002D5A', '#002347', '#001A36', '#001124', '#040812'];
    const bandW = Math.floor((gw - 6) / stages.length);
    const bossDepth = stages[stages.length - 1][0].depth;
    for (let b = 0; b < stages.length; b++) {
      ctx.fillStyle = bandCols[b];
      ctx.fillRect(gx + 3 + b * bandW, gy + 3, bandW, gh - 6);
      if (!isMobileUI) {
        const stLabel = b === stages.length - 1 ? `BOSS ${bossDepth}` : L(`STAGE ${b + 1}`, `ETAPP ${b + 1}`);
        drawPixelText(ctx, stLabel, gx + 3 + b * bandW + bandW / 2, gy + 6, 1, b === stages.length - 1 ? PALETTE.CORAL : PALETTE.ICE_BLUE, 'center');
      }
    }

    const getPos = (st, nIdx) => {
      const count = stages[st].length;
      const fracStage = (st + 0.5) / stages.length;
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

    for (let st = 0; st < stages.length - 1; st++) {
      const nodes = stages[st];
      const nextNodes = stages[st + 1];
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
    const nw = isMobileUI ? Math.min(54, Math.max(44, Math.floor((gw - 16) / stages.length) - 2)) : 58;
    const nh = compactNode ? 17 : 26;

    for (let st = 0; st < stages.length; st++) {
      stages[st].forEach((nd, nIdx) => {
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

        if (!compactNode) {
          if (nd.isBossWave) {
            ctx.drawImage(jawIcon, nx + 4, ny + 3);
          } else {
            ctx.fillStyle = nd.danger >= 4 ? PALETTE.CORAL : PALETTE.BRIGHT_BLUE;
            ctx.fillRect(nx + 4, ny + 4, 4, 4);
          }
          drawPixelText(ctx, nd.depth, nx + nw - 3, ny + 3, 1, isSelected ? PALETTE.WHITE : PALETTE.ICE_BLUE, 'right');
        }

        const maxNodeChars = Math.max(4, Math.floor((nw - 4) / 6));
        const shortName = zoneName(nd).split(' ')[0].slice(0, maxNodeChars);
        drawPixelText(
          ctx,
          shortName,
          pos.x,
          compactNode ? ny + 5 : ny + nh - 9,
          1,
          (isSelected || visited || isCurrentActive) ? PALETTE.WHITE : PALETTE.SILVER,
          'center'
        );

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

    const level = getCurrentLevel();
    const stages = level.stages;
    const avail = run.availableNodes || [0];
    if (mapCursor >= avail.length) mapCursor = 0;

    if (isMobileUI) {
      const chosenNodeIdx = avail[mapCursor];
      const selectedZone = stages[run.pendingStage][chosenNodeIdx];
      drawPanel(6, 4, VIEW_W - 12, 20, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`LVL ${level.index + 1}/3: ${lvlName(level)} (${run.pendingStage + 1}/${stages.length})`, `TASE ${level.index + 1}/3: ${lvlName(level)} (${run.pendingStage + 1}/${stages.length})`), VIEW_W / 2, 11, 1, PALETTE.WHITE, 'center');

      const infoH = 30;
      const btnH = 24;
      const graphH = VIEW_H - 28 - infoH - btnH - 8;
      drawBalticRouteGraph(true, 6, 26, VIEW_W - 12, graphH);

      const infoY = 26 + graphH + 2;
      drawPanel(6, infoY, VIEW_W - 12, infoH, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, `${zoneName(selectedZone)} (${selectedZone.depth})`, 12, infoY + 5, 1, PALETTE.SWE_GOLD);
      drawPixelText(ctx, L(`RISK:${'*'.repeat(selectedZone.danger)}`, `OHT:${'*'.repeat(selectedZone.danger)}`), VIEW_W - 12, infoY + 5, 1, PALETTE.CORAL, 'right');
      const mobBonusTxt = zoneBonus(selectedZone, isBossSeen(level.bossId));
      drawPixelText(ctx, mobBonusTxt, VIEW_W / 2, infoY + 18, 1, PALETTE.ICE_BLUE, 'center');

      const btnY = VIEW_H - btnH - 4;
      if (avail.length > 1) {
        const switchW = 74;
        drawPanel(6, btnY, switchW, btnH, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, L('SWITCH', 'VAHETA'), 6 + switchW / 2, btnY + 9, 1, PALETTE.WHITE, 'center');
        registerBtn(6, btnY, switchW, btnH, () => {
          mapCursor = (mapCursor + 1) % avail.length;
          window.audio.sfxClick();
        });

        drawPanel(84, btnY, VIEW_W - 90, btnH, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, L('DIVE!', 'SUKELDU!'), 84 + (VIEW_W - 90) / 2, btnY + 5, 2, PALETTE.WHITE, 'center');
        registerBtn(84, btnY, VIEW_W - 90, btnH, () => {
          window.audio.sfxSelect();
          startWaveNode(run.pendingStage, chosenNodeIdx);
        });
      } else {
        drawPanel(6, btnY, VIEW_W - 12, btnH, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, L('DIVE!', 'SUKELDU!'), VIEW_W / 2, btnY + 5, 2, PALETTE.WHITE, 'center');
        registerBtn(6, btnY, VIEW_W - 12, btnH, () => {
          window.audio.sfxSelect();
          startWaveNode(run.pendingStage, chosenNodeIdx);
        });
      }
      return;
    }

    // Desktop route map (full arrow navigation across route nodes & bottom buttons)
    if (consumeKey('Digit1') && avail.length >= 1) { mapCursor = 0; mapFocus = 0; window.audio.sfxClick(); }
    if (consumeKey('Digit2') && avail.length >= 2) { mapCursor = 1; mapFocus = 0; window.audio.sfxClick(); }
    if (consumeKey('Digit3') && avail.length >= 3) { mapCursor = 2; mapFocus = 0; window.audio.sfxClick(); }

    if (mapFocus === 0) {
      if (consumeKey('ArrowUp', 'KeyW')) {
        mapCursor = (mapCursor + avail.length - 1) % avail.length;
        window.audio.sfxClick();
      } else if (consumeKey('ArrowDown', 'KeyS')) {
        if (mapCursor < avail.length - 1) {
          mapCursor++;
        } else {
          mapFocus = 1;
          mapBtn = 1;
        }
        window.audio.sfxClick();
      } else if (consumeKey('ArrowLeft', 'KeyA')) {
        mapFocus = 1;
        mapBtn = 0;
        window.audio.sfxClick();
      } else if (consumeKey('ArrowRight', 'KeyD')) {
        mapFocus = 1;
        mapBtn = 1;
        window.audio.sfxClick();
      }
    } else {
      if (consumeKey('ArrowUp', 'KeyW')) {
        mapFocus = 0;
        window.audio.sfxClick();
      } else if (consumeKey('ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD')) {
        mapBtn = 1 - mapBtn;
        window.audio.sfxClick();
      } else if (consumeKey('ArrowDown', 'KeyS')) {
        mapFocus = 0;
        mapCursor = 0;
        window.audio.sfxClick();
      }
    }

    const chosenNodeIdx = avail[mapCursor];
    const selectedZone = stages[run.pendingStage][chosenNodeIdx];

    drawPanel(12, 6, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    const loopTxt = run.loopCount > 0 ? L(` (LOOP +${run.loopCount})`, ` (RING +${run.loopCount})`) : '';
    drawPixelText(ctx, L(`LEVEL ${level.index + 1}/3: ${lvlName(level)} - STAGE ${run.pendingStage + 1}/${stages.length}${loopTxt}`, `TASE ${level.index + 1}/3: ${lvlName(level)} - ETAPP ${run.pendingStage + 1}/${stages.length}${loopTxt}`), VIEW_W / 2, 15, 1, PALETTE.WHITE, 'center');

    drawBalticRouteGraph(true, 12, 36, 456, 126);

    drawPanel(12, 166, 456, 62, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, `${zoneName(selectedZone)} (${zoneSub(selectedZone)}) - ${selectedZone.depth}`, 22, 174, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, L(`RISK:${'*'.repeat(selectedZone.danger)}`, `OHT:${'*'.repeat(selectedZone.danger)}`), 460, 174, 1, selectedZone.danger >= 4 ? PALETTE.CORAL : PALETTE.WHITE, 'right');

    const bossLabel = isBossSeen(level.bossId) ? lvlBoss(level) : '???';
    let envLine;
    if (level.theme === 'northsea') {
      envLine = L(
        `REEFS: ${selectedZone.reefs || 6}   UPWELLINGS: ${selectedZone.upwellings || 4}   BOSS: ${bossLabel}`,
        `KARID: ${selectedZone.reefs || 6}   TÕUSUVOOLUD: ${selectedZone.upwellings || 4}   BOSS: ${bossLabel}`
      );
    } else if (level.theme === 'atlantic') {
      envLine = L(
        `SPIRES: ${selectedZone.seamounts || 5}   GULF FLOW: ${selectedZone.jetstreams || 2}   EDDIES: ${selectedZone.eddies || 4}   BOSS: ${bossLabel}`,
        `MÄED: ${selectedZone.seamounts || 5}   GOLFIVOOG: ${selectedZone.jetstreams || 2}   KEERISED: ${selectedZone.eddies || 4}   BOSS: ${bossLabel}`
      );
    } else {
      const curStrength = Math.abs(selectedZone.currentX) >= 16
        ? L('STRONG', 'TUGEV')
        : (Math.abs(selectedZone.currentX) >= 9 ? L('MEDIUM', 'KESKMINE') : L('CALM', 'VAIKNE'));
      envLine = L(
        `KELP: ${selectedZone.groves}   FLOW: ${curStrength}   GOAL: ${selectedZone.quota} PTS   BOSS: ${bossLabel}`,
        `VETIKAD: ${selectedZone.groves}   HOOVUS: ${curStrength}   SIHT: ${selectedZone.quota} PKT   BOSS: ${bossLabel}`
      );
    }
    const deskBonusTxt = zoneBonus(selectedZone, isBossSeen(level.bossId));
    drawPixelText(ctx, envLine, 22, 191, 1, PALETTE.ICE_BLUE);
    drawPixelText(ctx, L(`TRAIT: ${deskBonusTxt}`, `OMADUS: ${deskBonusTxt}`), 22, 207, 1, PALETTE.WHITE);

    const doLeftMapBtn = () => {
      if (avail.length > 1) {
        mapCursor = (mapCursor + 1) % avail.length;
        window.audio.sfxClick();
      } else {
        state = 'title';
        window.audio.sfxClick();
      }
    };
    const doDiveMapBtn = () => {
      mapFocus = 0;
      window.audio.sfxSelect();
      startWaveNode(run.pendingStage, chosenNodeIdx);
    };

    const leftBtnSel = mapFocus === 1 && mapBtn === 0;
    const diveBtnSel = mapFocus === 1 && mapBtn === 1;
    drawPanel(12, 233, 152, 28, leftBtnSel ? PALETTE.DARK_NAVY : PALETTE.BLACK, leftBtnSel ? PALETTE.WHITE : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, avail.length > 1 ? L(`[^/V] ${avail.length} ROUTES`, `[^/V] ${avail.length} HARU`) : L('[ESC] ABORT', '[ESC] KATKESTA'), 88, 243, 1, leftBtnSel ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');
    registerBtn(12, 233, 152, 28, doLeftMapBtn);

    drawPanel(172, 233, 296, 28, PALETTE.BLUE, diveBtnSel ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L(`[SPACE / ENTER] DIVE: ${zoneName(selectedZone)}!`, `[TÜHIK / ENTER] SUKELDU: ${zoneName(selectedZone)}!`), 320, 243, 1, PALETTE.WHITE, 'center');
    registerBtn(172, 233, 296, 28, doDiveMapBtn);

    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); return; }
    if (consumeKey('Space', 'Enter')) {
      if (leftBtnSel) doLeftMapBtn();
      else doDiveMapBtn();
    }
  }

  // Avamenüü — KALAMÄNG (100% eesti keeles, 1 mängija, saavutustega!)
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

    const showcase = ['herring', 'perch', 'mackerel', 'flounder', 'redfish', 'pike', 'tuna', 'sardine'];
    for (let i = 0; i < showcase.length; i++) {
      const fx = ((animClock * (22 + (i % 4) * 9) + i * 72) % (VIEW_W + 80)) - 40;
      const fy = 26 + (i * 25) % Math.max(80, VIEW_H - 70);
      drawFishEntity(showcase[i], fx, fy, 20 + (i % 4) * 5, 1, Math.floor(animClock * 6 + i) % 2);
    }

    const achDone = getUnlockedCount(saveData.achievements);
    const canResume = hasSavedRun();
    const resumeLbl = canResume
      ? L(
        `CONTINUE RUN (L${(savedRunSummary.levelIndex || 0) + 1} S${(savedRunSummary.stageIndex || 0) + 1})`,
        `JÄTKA MÄNGU (T${(savedRunSummary.levelIndex || 0) + 1} E${(savedRunSummary.stageIndex || 0) + 1})`
      )
      : '';

    const drawBetaCorner = (bx, by, compact = false) => {
      const rw = compact ? 33 : 38;
      const rh = compact ? 11 : 13;
      for (let row = 0; row < rh; row++) {
        const rowW = rw - Math.floor((row * 5) / rh);
        ctx.fillStyle = PALETTE.CRIMSON;
        ctx.fillRect(bx, by + row, rowW, 1);
        ctx.fillStyle = PALETTE.SWE_GOLD;
        ctx.fillRect(bx + rowW, by + row, 1, 1);
      }
      ctx.fillStyle = PALETTE.SWE_GOLD;
      ctx.fillRect(bx, by + rh, rw - 4, 1);
      drawPixelText(ctx, 'BETA', bx + Math.floor((rw - 4) / 2), by + (compact ? 2 : 3), 1, PALETTE.WHITE, 'center');
    };

    const openPlayLobby = () => {
      lobbyReturn = 'title';
      lobbyFocus = 0;
      lobbyBtn = 1;
      state = 'lobby';
      window.audio.sfxSelect();
    };

    if (isMobileUI) {
      drawPanel(8, 6, VIEW_W - 16, 44, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawBetaCorner(11, 9, true);
      drawFishEntity('herring', 24, 31, 19, 1, Math.floor(animClock * 5) % 2);
      drawFishEntity('mackerel', VIEW_W - 24, 31, 19, -1, Math.floor(animClock * 5 + 1) % 2);
      drawPixelText(ctx, L('FISH GAME', 'KALAMÄNG'), VIEW_W / 2, 12, 2, PALETTE.WHITE, 'center', PALETTE.BLUE);
      drawPixelText(ctx, L('BALTIC -> NORTH SEA -> ATLANTIC!', 'LÄÄNEMERI -> PÕHJAMERI -> ATLANDI!'), VIEW_W / 2, 34, 1, PALETTE.ICE_BLUE, 'center');

      if (canResume) {
        const contW = Math.floor((VIEW_W - 22) * 0.65);
        const playW = VIEW_W - 22 - contW;
        drawPanel(8, 54, contW, 28, PALETTE.BLUE, PALETTE.SWE_GOLD, PALETTE.DARK_NAVY);
        drawPixelText(ctx, resumeLbl, 8 + contW / 2, 65, 1, PALETTE.WHITE, 'center');
        registerBtn(8, 54, contW, 28, () => {
          if (resumeSavedRun()) window.audio.sfxSelect();
        });

        drawPanel(14 + contW, 54, playW, 28, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLUE);
        drawPixelText(ctx, L('PLAY', 'MÄNGI'), 14 + contW + playW / 2, 65, 1, PALETTE.SWE_GOLD, 'center');
        registerBtn(14 + contW, 54, playW, 28, openPlayLobby);
      } else {
        drawPanel(8, 54, VIEW_W - 16, 30, PALETTE.BLUE, PALETTE.WHITE, PALETTE.DARK_NAVY);
        drawPixelText(ctx, L('PLAY', 'MÄNGI'), VIEW_W / 2, 62, 2, PALETTE.WHITE, 'center', PALETTE.DARK_NAVY);
        registerBtn(8, 54, VIEW_W - 16, 30, openPlayLobby);
      }

      const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
      const cloudOn = !!(cloud && cloud.isSignedIn());
      const mobItems = [
        { label: L('SHRINE', 'PÜHAMU'), action: () => { shrinePage = 0; state = 'shrine'; window.audio.sfxSelect(); } },
        { label: L('CODEX', 'KALAD'), action: () => { codexPage = 0; state = 'codex'; window.audio.sfxSelect(); } },
        { label: L(`ACHIEV. ${achDone}/${ACHIEVEMENTS.length}`, `SAAVUT. ${achDone}/${ACHIEVEMENTS.length}`), gold: true, action: () => { achPage = 0; state = 'achievements'; window.audio.sfxSelect(); } },
        { label: cloudOn ? L('TOP 10 *', 'EDETABEL*') : L('TOP 10', 'EDETABEL'), gold: true, action: openLeaderboardScreen }
      ];

      const areaY = canResume ? 87 : 89;
      const cols = 2;
      const colGap = 6;
      const colW = Math.floor((VIEW_W - 16 - colGap) / cols);
      const rowH = canResume ? 29 : 28;
      const rowGap = 6;
      mobItems.forEach((it, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const bx = 8 + col * (colW + colGap);
        const by = areaY + row * (rowH + rowGap);
        drawPanel(bx, by, colW, rowH, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.DARK_NAVY);
        drawPixelText(ctx, it.label, bx + colW / 2, by + Math.round((rowH - 7) / 2), 1, it.gold ? PALETTE.SWE_GOLD : PALETTE.WHITE, 'center');
        registerBtn(bx, by, colW, rowH, it.action);
      });

      const barY = VIEW_H - 28;
      const sfxW = 58;
      const langW = 34;
      const verW = 44;
      const helpW = 22;
      const statW = VIEW_W - 16 - sfxW - langW - verW - helpW - 16;
      drawPanel(8, barY, statW, 23, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.BLACK);
      const pearlSprite = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
      ctx.drawImage(pearlSprite, 13, barY + 7);
      drawPixelText(ctx, `${saveData.pearls} ${saveData.bestMass || 0}CM`, 24, barY + 9, 1, PALETTE.SWE_GOLD);

      const helpX = 8 + statW + 4;
      drawPanel(helpX, barY, helpW, 23, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, '?', helpX + helpW / 2, barY + 9, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(helpX, barY, helpW, 23, () => { tutorialPage = 0; tutorialReturn = 'title'; state = 'tutorial'; window.audio.sfxSelect(); });

      const verX = helpX + helpW + 4;
      drawPanel(verX, barY, verW, 23, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, GAME_VERSION, verX + verW / 2, barY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(verX, barY, verW, 23, () => { patchPage = 0; state = 'changelog'; window.audio.sfxSelect(); });

      const langX = verX + verW + 4;
      drawPanel(langX, barY, langW, 23, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, isEt() ? 'ET' : 'EN', langX + langW / 2, barY + 9, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(langX, barY, langW, 23, toggleLang);

      const sfxX = langX + langW + 4;
      drawPanel(sfxX, barY, sfxW, 23, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L(window.audio.muted ? 'SFX:OFF' : 'SFX:ON', window.audio.muted ? 'HELI:EI' : 'HELI:JA'), sfxX + sfxW / 2, barY + 9, 1, PALETTE.ICE_BLUE, 'center');
      registerBtn(sfxX, barY, sfxW, 23, () => { window.audio.toggleMute(); });
      return;
    }

    // Desktop Title Menu (Unified layout matching Mobile: Primary PLAY + 2x2 Grid + Bottom Bar + Right Info)
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    const cloudOn = !!(cloud && cloud.isSignedIn());
    const cloudSt = cloud ? cloud.getStatus() : 'signed_out';

    // Cursor IDs:
    // 0: Primary (CONTINUE if canResume else PLAY)
    // 1: PLAY (only when canResume)
    // gridBase + 0..3: SHRINE, CODEX, ACHIEVEMENTS, TOP 10 & CLOUD
    // soundIdx, langIdx, logIdx, helpIdx
    const gridBase = canResume ? 2 : 1;
    const soundIdx = gridBase + 4;
    const langIdx = gridBase + 5;
    const logIdx = gridBase + 6;
    const helpIdx = gridBase + 7;
    const totalTitleBtns = gridBase + 8;
    if (titleCursor >= totalTitleBtns) titleCursor = 0;

    const doResume = () => { if (resumeSavedRun()) window.audio.sfxSelect(); };
    const gridItems = [
      {
        label: L(`PEARL SHRINE [${saveData.pearls}P]`, `HÕBEVALGE PÜHAMU [${saveData.pearls}P]`),
        sub: L('PERMANENT UPGRADES', 'PÜSIVAD VÕIMED'),
        action: () => { state = 'shrine'; window.audio.sfxSelect(); }
      },
      {
        label: L('SEA SPECIES CODEX', 'MERELIIKIDE KOGU'),
        sub: L('FISH & BOSS GUIDE', 'KALADE & BOSSIDE KOGU'),
        action: () => { codexPage = 0; codexCursor = 2; state = 'codex'; window.audio.sfxSelect(); }
      },
      {
        label: L(`ACHIEVEMENTS [${achDone}/${ACHIEVEMENTS.length}]`, `SAAVUTUSED [${achDone}/${ACHIEVEMENTS.length}]`),
        sub: L('TROPHY MILESTONES', 'TROFEED JA EESMÄRGID'),
        gold: true,
        action: () => { achPage = 0; achCursor = 1; state = 'achievements'; window.audio.sfxSelect(); }
      },
      {
        label: L('TOP 10 & CLOUD', 'EDETABEL & PILV'),
        sub: cloudSt === 'syncing'
          ? L('CLOUD: SYNCING...', 'PILV: SÜNKROONIN...')
          : (cloudOn ? L('CLOUD: SYNCED OK', 'PILV: SÜNKROONIS') : L('SIGN IN & GLOBAL RANK', 'LOGI SISSE & TOP 10')),
        gold: true,
        action: openLeaderboardScreen
      }
    ];

    if (consumeKey('KeyV')) { patchPage = 0; patchCursor = 1; state = 'changelog'; window.audio.sfxSelect(); return; }
    if (consumeKey('KeyH')) { tutorialPage = 0; tutorialReturn = 'title'; state = 'tutorial'; window.audio.sfxSelect(); return; }
    if (consumeKey('KeyT')) { openLeaderboardScreen(); return; }

    if (consumeKey('ArrowUp', 'KeyW')) {
      if (titleCursor === 0 || (canResume && titleCursor === 1)) titleCursor = soundIdx;
      else if (titleCursor === gridBase) titleCursor = 0;
      else if (titleCursor === gridBase + 1) titleCursor = canResume ? 1 : 0;
      else if (titleCursor === gridBase + 2) titleCursor = gridBase;
      else if (titleCursor === gridBase + 3) titleCursor = gridBase + 1;
      else if (titleCursor === soundIdx) titleCursor = gridBase + 2;
      else if (titleCursor === langIdx) titleCursor = gridBase + 3;
      else if (titleCursor === helpIdx) titleCursor = logIdx;
      else if (titleCursor === logIdx) titleCursor = langIdx;
      window.audio.sfxClick();
    } else if (consumeKey('ArrowDown', 'KeyS')) {
      if (titleCursor === 0) titleCursor = gridBase;
      else if (canResume && titleCursor === 1) titleCursor = gridBase + 1;
      else if (titleCursor === gridBase) titleCursor = gridBase + 2;
      else if (titleCursor === gridBase + 1) titleCursor = gridBase + 3;
      else if (titleCursor === gridBase + 2) titleCursor = soundIdx;
      else if (titleCursor === gridBase + 3) titleCursor = langIdx;
      else if (titleCursor === soundIdx || titleCursor === langIdx) titleCursor = 0;
      else if (titleCursor === logIdx) titleCursor = helpIdx;
      else if (titleCursor === helpIdx) titleCursor = 0;
      window.audio.sfxClick();
    } else if (consumeKey('ArrowRight', 'KeyD')) {
      if (canResume && titleCursor === 0) titleCursor = 1;
      else if ((canResume && titleCursor === 1) || (!canResume && titleCursor === 0)) titleCursor = logIdx;
      else if (titleCursor === gridBase) titleCursor = gridBase + 1;
      else if (titleCursor === gridBase + 1) titleCursor = logIdx;
      else if (titleCursor === gridBase + 2) titleCursor = gridBase + 3;
      else if (titleCursor === gridBase + 3) titleCursor = helpIdx;
      else if (titleCursor === soundIdx) titleCursor = langIdx;
      else if (titleCursor === langIdx) titleCursor = soundIdx;
      else titleCursor = 0;
      window.audio.sfxClick();
    } else if (consumeKey('ArrowLeft', 'KeyA')) {
      if (canResume && titleCursor === 1) titleCursor = 0;
      else if (titleCursor === 0) titleCursor = logIdx;
      else if (titleCursor === gridBase + 1) titleCursor = gridBase;
      else if (titleCursor === gridBase) titleCursor = logIdx;
      else if (titleCursor === gridBase + 3) titleCursor = gridBase + 2;
      else if (titleCursor === gridBase + 2) titleCursor = helpIdx;
      else if (titleCursor === langIdx) titleCursor = soundIdx;
      else if (titleCursor === soundIdx) titleCursor = langIdx;
      else if (titleCursor === logIdx || titleCursor === helpIdx) titleCursor = 0;
      window.audio.sfxClick();
    }

    if (consumeKey('Enter', 'Space')) {
      if (titleCursor === 0) { if (canResume) doResume(); else openPlayLobby(); return; }
      if (canResume && titleCursor === 1) { openPlayLobby(); return; }
      if (titleCursor >= gridBase && titleCursor < gridBase + 4) { gridItems[titleCursor - gridBase].action(); return; }
      if (titleCursor === soundIdx) { window.audio.toggleMute(); }
      else if (titleCursor === langIdx) { toggleLang(); }
      else if (titleCursor === logIdx) { patchPage = 0; patchCursor = 1; state = 'changelog'; window.audio.sfxSelect(); return; }
      else if (titleCursor === helpIdx) { tutorialPage = 0; tutorialReturn = 'title'; state = 'tutorial'; window.audio.sfxSelect(); return; }
    }

    // Title Banner (with top-left BETA corner banner!)
    drawPanel(20, 12, 408, 70, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawBetaCorner(23, 15, false);
    const titleCX = 224;
    drawFishEntity('herring', 76, 44, 34, 1, Math.floor(animClock * 5) % 2);
    drawFishEntity('tuna', 376, 44, 36, -1, Math.floor(animClock * 5 + 1) % 2);

    // Clickable Version Tag & Patch Notes button (top-right)
    const logSel = titleCursor === logIdx;
    drawPanel(434, 12, 42, 30, logSel ? PALETTE.BLUE : PALETTE.DARK_NAVY, logSel ? PALETTE.WHITE : PALETTE.ICE_BLUE, PALETTE.BLACK);
    drawPixelText(ctx, GAME_VERSION, 455, 17, 1, PALETTE.SWE_GOLD, 'center');
    drawPixelText(ctx, L('LOG', 'INFO'), 455, 29, 1, PALETTE.WHITE, 'center');
    registerBtn(434, 12, 42, 30, () => { patchPage = 0; patchCursor = 1; state = 'changelog'; window.audio.sfxSelect(); });

    // Clickable How-to-Play Tutorial button (below version tag)
    const helpSel = titleCursor === helpIdx;
    drawPanel(434, 48, 42, 30, helpSel ? PALETTE.BLUE : PALETTE.DARK_NAVY, helpSel ? PALETTE.WHITE : PALETTE.SWE_GOLD, PALETTE.BLACK);
    drawPixelText(ctx, '?', 455, 53, 1, PALETTE.SWE_GOLD, 'center');
    drawPixelText(ctx, L('HELP', 'ABI'), 455, 65, 1, PALETTE.WHITE, 'center');
    registerBtn(434, 48, 42, 30, () => { tutorialPage = 0; tutorialReturn = 'title'; state = 'tutorial'; window.audio.sfxSelect(); });

    drawPixelText(ctx, L('FISH GAME', 'KALAMÄNG'), titleCX, 19, 3, PALETTE.WHITE, 'center', PALETTE.BLUE);
    drawPixelText(ctx, L('BALTIC SEA -> NORTH SEA -> ATLANTIC OCEAN', 'LÄÄNEMERI -> PÕHJAMERI -> ATLANDI OOKEAN'), titleCX, 50, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, L('EAT FISH * UNLOCK SPECIES & COLORS * BEAT BOSSES!', 'SÖÖ KALU * AVA LIIKE & VÄRVE * ALISTA BOSSID!'), titleCX, 64, 1, PALETTE.SWE_GOLD, 'center');

    // Primary PLAY Row (matches mobile!)
    if (canResume) {
      const cSel = titleCursor === 0;
      const pSel = titleCursor === 1;
      drawPanel(20, 90, 286, 32, cSel ? PALETTE.BLUE : PALETTE.DARK_NAVY, cSel ? PALETTE.WHITE : PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, cSel ? `> ${resumeLbl} <` : resumeLbl, 163, 102, 1, PALETTE.WHITE, 'center');
      registerBtn(20, 90, 286, 32, doResume);

      drawPanel(314, 90, 146, 32, pSel ? PALETTE.BLUE : PALETTE.DARK_NAVY, pSel ? PALETTE.WHITE : PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, pSel ? L('> PLAY <', '> MÄNGI <') : L('PLAY', 'MÄNGI'), 387, 102, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(314, 90, 146, 32, openPlayLobby);
    } else {
      const pSel = titleCursor === 0;
      drawPanel(20, 90, 440, 32, pSel ? PALETTE.BLUE : PALETTE.DARK_NAVY, pSel ? PALETTE.WHITE : PALETTE.SWE_GOLD, PALETTE.BLACK);
      const playLbl = L('PLAY  (SOLO / ONLINE 2-4P)', 'MÄNGI  (ÜKSIK / VÕRK 2-4M)');
      drawPixelText(ctx, pSel ? `> ${playLbl} <` : playLbl, 240, 102, 1, PALETTE.WHITE, 'center');
      registerBtn(20, 90, 440, 32, openPlayLobby);
    }

    // 2x2 Feature Grid (matches mobile!)
    const gColW = 216;
    const gRowH = 38;
    const gGap = 8;
    gridItems.forEach((it, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const gx = 20 + col * (gColW + gGap);
      const gy = 130 + row * (gRowH + gGap);
      const sel = titleCursor === gridBase + idx;
      drawPanel(gx, gy, gColW, gRowH, sel ? PALETTE.BLUE : PALETTE.ABYSS, sel ? PALETTE.WHITE : (it.gold ? PALETTE.SWE_GOLD : PALETTE.BLUE), PALETTE.BLACK);
      drawPixelText(ctx, sel ? `> ${it.label} <` : it.label, gx + gColW / 2, gy + 9, 1, sel ? PALETTE.WHITE : (it.gold ? PALETTE.SWE_GOLD : PALETTE.WHITE), 'center');
      drawPixelText(ctx, it.sub, gx + gColW / 2, gy + 23, 1, sel ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE, 'center');
      registerBtn(gx, gy, gColW, gRowH, () => {
        titleCursor = gridBase + idx;
        it.action();
      });
    });

    const soundSel = titleCursor === soundIdx;
    drawPanel(20, 224, 368, 36, soundSel ? PALETTE.DARK_NAVY : PALETTE.ABYSS, soundSel ? PALETTE.WHITE : PALETTE.BLUE, PALETTE.BLACK);
    const pearlSprite = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
    ctx.drawImage(pearlSprite, 29, 231);
    const fishCnt = getUnlockedCount(saveData.unlockedFish);
    const palCnt = getUnlockedCount(saveData.unlockedPalettes);
    drawPixelText(
      ctx,
      L(
        `PEARLS:${saveData.pearls}  BEST:${saveData.bestMass || 0}CM  FISH:${fishCnt}/${PLAYABLE_SPECIES.length}  CLR:${palCnt}/${FISH_PALETTES.length}`,
        `PÄRLID:${saveData.pearls}  REK:${saveData.bestMass || 0}CM  KALAD:${fishCnt}/${PLAYABLE_SPECIES.length}  VÄRV:${palCnt}/${FISH_PALETTES.length}`
      ),
      43, 233, 1, PALETTE.WHITE
    );
    drawPixelText(
      ctx,
      L(
        `[M] SOUND:${window.audio.muted ? 'OFF' : 'ON'}   WINS:${saveData.victories || 0}   ACH:${achDone}/${ACHIEVEMENTS.length}`,
        `[M] HELI:${window.audio.muted ? 'MAAS' : 'SEES'}   VÕIDUD:${saveData.victories || 0}   SAAV:${achDone}/${ACHIEVEMENTS.length}`
      ),
      43, 247, 1, soundSel ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE
    );
    registerBtn(20, 224, 368, 36, () => { titleCursor = soundIdx; window.audio.toggleMute(); });

    const langSel = titleCursor === langIdx;
    drawPanel(394, 224, 66, 36, langSel ? PALETTE.BLUE : PALETTE.DARK_NAVY, langSel ? PALETTE.WHITE : PALETTE.SWE_GOLD, PALETTE.BLACK);
    drawPixelText(ctx, L('[L] LANG', '[L] KEEL'), 427, 232, 1, langSel ? PALETTE.WHITE : PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, isEt() ? 'ET > EN' : 'EN > ET', 427, 246, 1, PALETTE.SWE_GOLD, 'center');
    registerBtn(394, 224, 66, 36, () => { titleCursor = langIdx; toggleLang(); });
  }

  // Ühe mängija kala ja ookeani värvipaleti valik (haruldusega avatavad kalad & paletid!)
  function updateAndRenderLobby() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const spec = PLAYABLE_SPECIES[selectedFishIdx % PLAYABLE_SPECIES.length];
    const pal = FISH_PALETTES[selectedPaletteIdx % FISH_PALETTES.length];
    const fishOpen = isFishUnlocked(spec.id);
    const palOpen = isPaletteUnlocked(pal.id);
    const canStart = fishOpen && palOpen;
    const fRarity = RARITY_INFO[spec.rarity] || RARITY_INFO.common;
    const pRarity = RARITY_INFO[pal.rarity] || RARITY_INFO.common;

    const tryDive = () => {
      if (!canStart) {
        window.audio.sfxHurt();
        return;
      }
      saveData.selectedFish = spec.id;
      saveData.selectedPalette = pal.id;
      writeSave();
      window.audio.sfxSelect();
      if (lobbyReturn === 'mp_lobby') {
        const mp = getMP();
        if (mp && mp.getState().active) mp.updateLocalProfile(getLocalMPProfile());
        lobbyReturn = 'title';
        state = 'mp_lobby';
        return;
      }
      startNewRun();
    };
    const tryOnlineFromLobby = () => {
      if (!canStart) {
        window.audio.sfxHurt();
        return;
      }
      saveData.selectedFish = spec.id;
      saveData.selectedPalette = pal.id;
      writeSave();
      mpCursor = 0;
      lobbyReturn = 'title';
      state = 'mp_lobby';
      window.audio.sfxSelect();
    };
    const exitLobby = () => {
      const dest = lobbyReturn || 'title';
      lobbyReturn = 'title';
      state = dest;
      window.audio.sfxClick();
    };

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 21, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`FISH (${getUnlockedCount(saveData.unlockedFish)}/${PLAYABLE_SPECIES.length}) & COLOR (${getUnlockedCount(saveData.unlockedPalettes)}/${FISH_PALETTES.length})`, `KALA (${getUnlockedCount(saveData.unlockedFish)}/${PLAYABLE_SPECIES.length}) & VÄRV (${getUnlockedCount(saveData.unlockedPalettes)}/${FISH_PALETTES.length})`), VIEW_W / 2, 12, 1, PALETTE.WHITE, 'center');

      const cardX = 6;
      const cardY = 29;
      const cardW = VIEW_W - 12;
      const cardH = VIEW_H - 62;
      drawPanel(cardX, cardY, cardW, cardH, PALETTE.DARK_NAVY, fishOpen ? PALETTE.WHITE : PALETTE.DEEP_BLUE, PALETTE.BLUE);

      const fishCX = Math.round(cardX + cardW * 0.26);
      const fishCY = Math.round(cardY + cardH * 0.44);
      ctx.save();
      if (!fishOpen) ctx.globalAlpha = 0.30;
      drawFishEntity(spec.sprite, fishCX, fishCY, 48, 1, Math.floor(animClock * 6) % 2, palOpen ? pal.map : null);
      ctx.restore();
      if (!fishOpen) {
        drawPixelText(ctx, L('LOCKED', 'LUKUS'), fishCX, fishCY - 3, 1, PALETTE.CORAL, 'center');
      }

      drawPanel(cardX + 6, fishCY - 16, 26, 32, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, '<', cardX + 19, fishCY - 7, 2, PALETTE.WHITE, 'center');
      registerBtn(cardX + 4, fishCY - 18, 30, 36, () => {
        selectedFishIdx = (selectedFishIdx + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length;
        window.audio.sfxClick();
      });

      const rightArrowX = Math.round(cardX + cardW * 0.42);
      drawPanel(rightArrowX, fishCY - 16, 26, 32, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, '>', rightArrowX + 13, fishCY - 7, 2, PALETTE.WHITE, 'center');
      registerBtn(rightArrowX - 2, fishCY - 18, 30, 36, () => {
        selectedFishIdx = (selectedFishIdx + 1) % PLAYABLE_SPECIES.length;
        window.audio.sfxClick();
      });

      const eatenMob = (saveData.eatenBySpecies && saveData.eatenBySpecies[spec.id]) || 0;
      const footTxt = fishOpen ? fishDesc(spec) : L(`EAT THIS FISH AT SEA: ${eatenMob}/${spec.unlockEats}`, `SÖÖ SEDA KALA MERES: ${eatenMob}/${spec.unlockEats}`);
      drawPixelText(ctx, footTxt, VIEW_W / 2, cardY + cardH - 13, 1, fishOpen ? PALETTE.SILVER : PALETTE.SWE_GOLD, 'center');

      const rightAreaStart = rightArrowX + 32;
      const rightAreaW = cardX + cardW - 6 - rightAreaStart;
      const infoCX = Math.round(rightAreaStart + rightAreaW / 2);
      const mobFishName = fishName(spec);
      const mobNameScale = (mobFishName.length * 12 - 2) <= rightAreaW ? 2 : 1;
      drawPixelText(ctx, mobFishName, infoCX, mobNameScale === 2 ? cardY + 9 : cardY + 13, mobNameScale, fishOpen ? PALETTE.WHITE : PALETTE.SILVER, 'center');
      drawPixelText(ctx, `[${rarityLabel(spec.rarity)}]`, infoCX, cardY + 27, 1, fRarity.color, 'center');

      const palBtnW = Math.min(144, rightAreaW);
      const palBtnX = Math.round(infoCX - palBtnW / 2);
      const palBtnY = cardY + 41;
      drawPanel(palBtnX, palBtnY, palBtnW, 24, PALETTE.BLACK, palOpen ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE, PALETTE.BLACK);
      drawPaletteSwatch(ctx, pal.swatches, palBtnX + 6, palBtnY + 6, 18, 12);
      const maxPalChars = Math.max(6, Math.floor((palBtnW - 38) / 6));
      const palLabel = palOpen ? palName(pal).slice(0, maxPalChars) : L('LOCKED', 'LUKUS');
      drawPixelText(ctx, `${palLabel}>`, palBtnX + 28, palBtnY + 9, 1, palOpen ? PALETTE.SWE_GOLD : PALETTE.CORAL);
      registerBtn(palBtnX, palBtnY, palBtnW, 24, () => {
        selectedPaletteIdx = (selectedPaletteIdx + 1) % FISH_PALETTES.length;
        window.audio.sfxClick();
      });

      const spdTxt = L(`SPD:${Math.round(spec.speedMult * 100)}%`, `K:${Math.round(spec.speedMult * 100)}%`);
      const jawTxt = L(`JAW:${Math.round(spec.biteMult * 100)}%`, `LÕUG:${Math.round(spec.biteMult * 100)}%`);
      drawPixelText(ctx, `${spdTxt} ${jawTxt}`, infoCX, palBtnY + 32, 1, PALETTE.ICE_BLUE, 'center');

      const botY = VIEW_H - 30;
      if (lobbyReturn === 'mp_lobby') {
        drawPanel(6, botY, 70, 25, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
        drawPixelText(ctx, L('BACK', 'TAGASI'), 41, botY + 9, 1, PALETTE.WHITE, 'center');
        registerBtn(6, botY, 70, 25, exitLobby);

        drawPanel(82, botY, VIEW_W - 88, 25, canStart ? PALETTE.BLUE : PALETTE.DARK_NAVY, canStart ? PALETTE.WHITE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, canStart ? L('CONFIRM', 'KINNITA') : L('LOCKED!', 'LUKUS!'), 82 + (VIEW_W - 88) / 2, botY + 5, 2, canStart ? PALETTE.WHITE : PALETTE.SILVER, 'center');
        registerBtn(82, botY, VIEW_W - 88, 25, tryDive);
      } else {
        const backW = 54;
        const remW = VIEW_W - 12 - backW - 8;
        const soloW = Math.floor(remW * 0.52);
        const onlW = remW - soloW;
        drawPanel(6, botY, backW, 25, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
        drawPixelText(ctx, L('BACK', 'TAGASI'), 6 + backW / 2, botY + 9, 1, PALETTE.WHITE, 'center');
        registerBtn(6, botY, backW, 25, exitLobby);

        const soloX = 10 + backW;
        drawPanel(soloX, botY, soloW, 25, canStart ? PALETTE.BLUE : PALETTE.DARK_NAVY, canStart ? PALETTE.WHITE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, canStart ? L('SOLO DIVE!', 'ÜKSIK!') : L('LOCKED!', 'LUKUS!'), soloX + soloW / 2, botY + 9, 1, canStart ? PALETTE.WHITE : PALETTE.SILVER, 'center');
        registerBtn(soloX, botY, soloW, 25, tryDive);

        const onlX = soloX + soloW + 4;
        drawPanel(onlX, botY, onlW, 25, canStart ? PALETTE.DARK_NAVY : PALETTE.BLACK, canStart ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, L('ONLINE 2-4P', 'VÕRK 2-4M'), onlX + onlW / 2, botY + 9, 1, canStart ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');
        registerBtn(onlX, botY, onlW, 25, tryOnlineFromLobby);
      }
      return;
    }

    // Desktop lobby (full arrow-key navigation: Fish -> Palette -> Mouse -> Back / Solo Dive / Online 2-4P)
    const botBtnCount = lobbyReturn === 'mp_lobby' ? 2 : 3;
    if (lobbyBtn >= botBtnCount) lobbyBtn = 1;
    if (consumeKey('ArrowUp', 'KeyW')) { lobbyFocus = (lobbyFocus + 3) % 4; window.audio.sfxClick(); }
    if (consumeKey('ArrowDown', 'KeyS')) { lobbyFocus = (lobbyFocus + 1) % 4; window.audio.sfxClick(); }
    if (consumeKey('ArrowLeft', 'KeyA')) {
      if (lobbyFocus === 0) selectedFishIdx = (selectedFishIdx + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length;
      else if (lobbyFocus === 1) selectedPaletteIdx = (selectedPaletteIdx + FISH_PALETTES.length - 1) % FISH_PALETTES.length;
      else if (lobbyFocus === 2) mouseControl = !mouseControl;
      else lobbyBtn = (lobbyBtn + botBtnCount - 1) % botBtnCount;
      window.audio.sfxClick();
    }
    if (consumeKey('ArrowRight', 'KeyD')) {
      if (lobbyFocus === 0) selectedFishIdx = (selectedFishIdx + 1) % PLAYABLE_SPECIES.length;
      else if (lobbyFocus === 1) selectedPaletteIdx = (selectedPaletteIdx + 1) % FISH_PALETTES.length;
      else if (lobbyFocus === 2) mouseControl = !mouseControl;
      else lobbyBtn = (lobbyBtn + 1) % botBtnCount;
      window.audio.sfxClick();
    }
    if (consumeKey('KeyT')) { mouseControl = !mouseControl; window.audio.sfxClick(); }
    if (consumeKey('Escape')) { exitLobby(); return; }
    if (consumeKey('Space', 'Enter')) {
      if (lobbyFocus === 2) { mouseControl = !mouseControl; window.audio.sfxClick(); }
      else if (lobbyFocus === 3 && lobbyBtn === 0) { exitLobby(); return; }
      else if (lobbyFocus === 3 && lobbyBtn === 2 && lobbyReturn !== 'mp_lobby') { tryOnlineFromLobby(); return; }
      else { tryDive(); return; }
    }

    drawPanel(14, 8, 452, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, L(`SELECT FISH (${getUnlockedCount(saveData.unlockedFish)}/${PLAYABLE_SPECIES.length}) & COLOR PALETTE (${getUnlockedCount(saveData.unlockedPalettes)}/${FISH_PALETTES.length})`, `VALI KALA (${getUnlockedCount(saveData.unlockedFish)}/${PLAYABLE_SPECIES.length}) JA VÄRVIPALETT (${getUnlockedCount(saveData.unlockedPalettes)}/${FISH_PALETTES.length})`), VIEW_W / 2, 17, 1, PALETTE.WHITE, 'center');

    // Left Panel: Playable Fish Selector
    const fx = 14, fy = 40, fw = 256, fh = 186;
    drawPanel(fx, fy, fw, fh, PALETTE.DARK_NAVY, lobbyFocus === 0 ? PALETTE.SWE_GOLD : (fishOpen ? PALETTE.WHITE : PALETTE.DEEP_BLUE), PALETTE.BLUE);
    drawPixelText(ctx, L('[</>] SELECT FISH', '[</>] VALI KALA'), fx + fw / 2, fy + 8, 1, lobbyFocus === 0 ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');

    ctx.save();
    if (!fishOpen) ctx.globalAlpha = 0.28;
    drawFishEntity(spec.sprite, fx + fw / 2, fy + 56, 66, 1, Math.floor(animClock * 6) % 2, palOpen ? pal.map : null);
    ctx.restore();
    if (!fishOpen) {
      drawPixelText(ctx, L('LOCKED', 'LUKUS'), fx + fw / 2, fy + 50, 2, PALETTE.CORAL, 'center');
    }

    drawPanel(fx + 10, fy + 40, 24, 30, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, '<', fx + 22, fy + 48, 2, PALETTE.WHITE, 'center');
    registerBtn(fx + 8, fy + 38, 28, 34, () => {
      selectedFishIdx = (selectedFishIdx + PLAYABLE_SPECIES.length - 1) % PLAYABLE_SPECIES.length;
      window.audio.sfxClick();
    });

    drawPanel(fx + fw - 34, fy + 40, 24, 30, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, '>', fx + fw - 22, fy + 48, 2, PALETTE.WHITE, 'center');
    registerBtn(fx + fw - 36, fy + 38, 28, 34, () => {
      selectedFishIdx = (selectedFishIdx + 1) % PLAYABLE_SPECIES.length;
      window.audio.sfxClick();
    });

    drawPixelText(ctx, `${fishName(spec)} - ${fishSub(spec)}`, fx + fw / 2, fy + 94, 1, fishOpen ? PALETTE.WHITE : PALETTE.SILVER, 'center');
    const regNames = isEt() ? ['LÄÄNEMERI', 'PÕHJAMERI', 'ATLANDI'] : ['BALTIC SEA', 'NORTH SEA', 'ATLANTIC'];
    drawPixelText(ctx, `[${rarityLabel(spec.rarity)}] * ${regNames[spec.region || 0]}`, fx + fw / 2, fy + 108, 1, fRarity.color, 'center');

    const statLine1 = L(`SPEED:${Math.round(spec.speedMult * 100)}%   JAWS:${Math.round(spec.biteMult * 100)}%`, `KIIRUS:${Math.round(spec.speedMult * 100)}%   LÕUAD:${Math.round(spec.biteMult * 100)}%`);
    const statLine2 = L(`HP:+${spec.hpBonus}   TAIL:${Math.round((spec.tailMult || 1) * 100)}%   GROW:${Math.round(spec.massMult * 100)}%`, `ELU:+${spec.hpBonus}   SABA:${Math.round((spec.tailMult || 1) * 100)}%   KASV:${Math.round(spec.massMult * 100)}%`);
    drawPixelText(ctx, statLine1, fx + fw / 2, fy + 125, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, statLine2, fx + fw / 2, fy + 138, 1, PALETTE.ICE_BLUE, 'center');

    if (fishOpen) {
      drawPixelText(ctx, fishDesc(spec), fx + fw / 2, fy + 157, 1, PALETTE.OFF_WHITE, 'center');
      drawPixelText(ctx, L('UNLOCKED!', 'AVATUD!'), fx + fw / 2, fy + 171, 1, PALETTE.MOSS_GREEN, 'center');
    } else {
      const eatenSoFar = (saveData.eatenBySpecies && saveData.eatenBySpecies[spec.id]) || 0;
      drawPixelText(ctx, L('EAT THIS FISH AT SEA!', 'SÖÖ SEDA KALA MERES!'), fx + fw / 2, fy + 157, 1, PALETTE.SWE_GOLD, 'center');
      drawPixelText(ctx, L(`EATEN: ${eatenSoFar}/${spec.unlockEats}`, `SÖÖDUD: ${eatenSoFar}/${spec.unlockEats}`), fx + fw / 2, fy + 171, 1, PALETTE.SILVER, 'center');
    }

    // Right Panel: Ocean Color Palette Selector + Controls
    const px = 278, py = 40, pw = 188, ph = 186;
    drawPanel(px, py, pw, ph, PALETTE.DARK_NAVY, lobbyFocus === 1 ? PALETTE.SWE_GOLD : (palOpen ? PALETTE.WHITE : PALETTE.DEEP_BLUE), PALETTE.BLUE);
    drawPixelText(ctx, L('[</>] COLOR PALETTE', '[</>] VÄRVIPALETT'), px + pw / 2, py + 8, 1, lobbyFocus === 1 ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');

    drawPaletteSwatch(ctx, pal.swatches, px + pw / 2 - 36, py + 28, 72, 24);

    drawPanel(px + 10, py + 26, 22, 28, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, '<', px + 21, py + 33, 2, PALETTE.WHITE, 'center');
    registerBtn(px + 8, py + 24, 26, 32, () => {
      lobbyFocus = 1;
      selectedPaletteIdx = (selectedPaletteIdx + FISH_PALETTES.length - 1) % FISH_PALETTES.length;
      window.audio.sfxClick();
    });

    drawPanel(px + pw - 32, py + 26, 22, 28, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, '>', px + pw - 21, py + 33, 2, PALETTE.WHITE, 'center');
    registerBtn(px + pw - 34, py + 24, 26, 32, () => {
      lobbyFocus = 1;
      selectedPaletteIdx = (selectedPaletteIdx + 1) % FISH_PALETTES.length;
      window.audio.sfxClick();
    });

    drawPixelText(ctx, palName(pal), px + pw / 2, py + 62, 1, palOpen ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');
    drawPixelText(ctx, `[${rarityLabel(pal.rarity)}]`, px + pw / 2, py + 76, 1, pRarity.color, 'center');
    drawPixelText(ctx, palOpen ? L('PALETTE UNLOCKED!', 'PALETT AVATUD!') : L('LOCKED - EAT FISH AT SEA!', 'LUKUS - SÖÖ KALU MERES!'), px + pw / 2, py + 92, 1, palOpen ? PALETTE.MOSS_GREEN : PALETTE.CORAL, 'center');

    // Controls Box inside Right Panel
    const mouseSel = lobbyFocus === 2;
    drawPanel(px + 8, py + 112, pw - 16, 64, mouseSel ? PALETTE.DARK_NAVY : PALETTE.BLACK, mouseSel ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, L('CONTROLS:', 'JUHTIMINE:'), px + pw / 2, py + 119, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, L('WASD / ARROWS + SPACE', 'WASD / NOOLED + TÜHIK'), px + pw / 2, py + 133, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L(`[T] MOUSE: ${mouseControl ? 'ON' : 'OFF'}`, `[T] HIIR: ${mouseControl ? 'SEES' : 'MAAS'}`), px + pw / 2, py + 152, 1, (mouseSel || mouseControl) ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');
    registerBtn(px + 8, py + 146, pw - 16, 28, () => {
      lobbyFocus = 2;
      mouseControl = !mouseControl;
      window.audio.sfxClick();
    });

    const backBtnSel = lobbyFocus === 3 && lobbyBtn === 0;
    const diveBtnSel = lobbyFocus === 3 && lobbyBtn === 1;
    const onlBtnSel = lobbyFocus === 3 && lobbyBtn === 2;
    if (lobbyReturn === 'mp_lobby') {
      drawPanel(14, 233, 118, 27, backBtnSel ? PALETTE.BLUE : PALETTE.BLACK, backBtnSel ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 73, 243, 1, PALETTE.WHITE, 'center');
      registerBtn(14, 233, 118, 27, exitLobby);

      drawPanel(144, 233, 322, 27, canStart ? PALETTE.BLUE : PALETTE.DARK_NAVY, diveBtnSel ? PALETTE.SWE_GOLD : (canStart ? PALETTE.WHITE : PALETTE.DEEP_BLUE), PALETTE.BLACK);
      drawPixelText(ctx, canStart ? L('[SPACE / ENTER] CONFIRM FISH!', '[TÜHIK / ENTER] KINNITA KALA!') : L('SELECT AN UNLOCKED FISH & PALETTE!', 'VALI AVATUD KALA JA VÄRVIPALETT!'), 305, 243, 1, canStart ? PALETTE.WHITE : PALETTE.CORAL, 'center');
      registerBtn(144, 233, 322, 27, tryDive);
    } else {
      drawPanel(14, 233, 102, 27, backBtnSel ? PALETTE.BLUE : PALETTE.BLACK, backBtnSel ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 65, 243, 1, PALETTE.WHITE, 'center');
      registerBtn(14, 233, 102, 27, exitLobby);

      drawPanel(122, 233, 194, 27, canStart ? PALETTE.BLUE : PALETTE.DARK_NAVY, diveBtnSel ? PALETTE.SWE_GOLD : (canStart ? PALETTE.WHITE : PALETTE.DEEP_BLUE), PALETTE.BLACK);
      drawPixelText(ctx, canStart ? L('[ENTER] SOLO DIVE!', '[ENTER] ÜKSIKMÄNG!') : L('LOCKED FISH / COLOR!', 'LUKUS KALA / VÄRV!'), 219, 243, 1, canStart ? PALETTE.WHITE : PALETTE.CORAL, 'center');
      registerBtn(122, 233, 194, 27, tryDive);

      drawPanel(322, 233, 144, 27, onlBtnSel ? PALETTE.BLUE : (canStart ? PALETTE.DARK_NAVY : PALETTE.BLACK), onlBtnSel ? PALETTE.WHITE : (canStart ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE), PALETTE.BLACK);
      drawPixelText(ctx, L('ONLINE (2-4P)', 'VÕRK (2-4M)'), 394, 243, 1, canStart ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'center');
      registerBtn(322, 233, 144, 27, tryOnlineFromLobby);
    }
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
        changePearls(-cost);
        saveData.upgrades[upg.id] = lvl + 1;
        writeSave(true);
        checkAchievements();
        track('shrine_upgrade', { upgrade_id: upg.id, new_level: lvl + 1, cost });
        window.audio.sfxUpgrade();
      } else {
        window.audio.sfxHurt();
      }
    };

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L('PEARL SHRINE', 'HÕBEVALGE PÜHAMU'), 14, 13, 1, PALETTE.WHITE);
      const pearlTxt = L(`${saveData.pearls} PEARLS`, `${saveData.pearls} PÄRLIT`);
      const pearlTxtW = pearlTxt.length * 6 - 1;
      ctx.drawImage(pearlSprite, VIEW_W - 12 - pearlTxtW - 13, 11);
      drawPixelText(ctx, pearlTxt, VIEW_W - 12, 13, 1, PALETTE.SWE_GOLD, 'right');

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
        drawPixelText(ctx, upgName(upg), bx + 6, by + 6, 1, PALETTE.WHITE);
        drawPixelText(ctx, upgShort(upg), bx + 6, by + 18, 1, PALETTE.ICE_BLUE);

        const pipY = by + bh - 13;
        for (let r = 0; r < upg.maxLevel; r++) {
          ctx.fillStyle = r < lvl ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE;
          ctx.fillRect(bx + 6 + r * 11, pipY, 8, 6);
        }
        drawPixelText(ctx, maxed ? L('MAX', 'MAKS') : L(`COST:${cost}`, `HIND:${cost}`), bx + bw - 6, pipY, 1, maxed ? PALETTE.SILVER : (canAfford ? PALETTE.SWE_GOLD : PALETTE.BLUE), 'right');

        registerBtn(bx, by, bw, bh, () => { tryBuy(realIdx); });
      });

      const botY = VIEW_H - 29;
      const w3 = Math.floor((VIEW_W - 20) / 3);
      drawPanel(6, botY, w3, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('BACK', 'TAGASI'), 6 + w3 / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, w3, 24, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + w3, botY, w3, 24, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L(`PG ${shrinePage + 1}/2 >`, `LK ${shrinePage + 1}/2 >`), 10 + w3 + w3 / 2, botY + 9, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(10 + w3, botY, w3, 24, () => { shrinePage = (shrinePage + 1) % 2; window.audio.sfxClick(); });

      drawPanel(14 + w3 * 2, botY, VIEW_W - 20 - w3 * 2, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('PLAY', 'MÄNGIMA'), 14 + w3 * 2 + (VIEW_W - 20 - w3 * 2) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(14 + w3 * 2, botY, VIEW_W - 20 - w3 * 2, 24, () => { state = 'lobby'; window.audio.sfxSelect(); });
      return;
    }

    // Desktop Shrine
    drawPanel(12, 8, 456, 28, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, L('PEARL SHRINE - PERMANENT UPGRADES', 'HÕBEVALGE PÜHAMU - PÜSIVAD VÕIMED'), 22, 18, 1, PALETTE.WHITE);

    const pTxt = L(`${saveData.pearls} PEARLS`, `${saveData.pearls} PÄRLIT`);
    const pTxtW = pTxt.length * 6 - 1;
    ctx.drawImage(pearlSprite, 458 - pTxtW - 14, 17);
    drawPixelText(ctx, pTxt, 458, 18, 1, PALETTE.ICE_BLUE, 'right');

    const doShrineReset = () => {
      if (!confirmReset) {
        confirmReset = true;
        window.audio.sfxClick();
      } else {
        const keepLang = saveData.lang;
        clearActiveRun();
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(LEGACY_SAVE_KEY);
        saveData = loadSave();
        if (keepLang) {
          saveData.lang = keepLang;
          writeSave();
        }
        selectedFishIdx = 0;
        selectedPaletteIdx = 0;
        confirmReset = false;
        window.audio.sfxDeath();
      }
    };

    if (consumeKey('ArrowUp', 'KeyW')) {
      if (shrineCursor >= 8) shrineCursor = shrineCursor === 10 ? 7 : 6;
      else if (shrineCursor < 2) shrineCursor = shrineCursor === 0 ? 8 : 9;
      else shrineCursor -= 2;
      window.audio.sfxClick();
    }
    if (consumeKey('ArrowDown', 'KeyS')) {
      if (shrineCursor >= 8) shrineCursor = shrineCursor === 10 ? 1 : 0;
      else if (shrineCursor >= 6) shrineCursor = shrineCursor === 6 ? 8 : 9;
      else shrineCursor += 2;
      window.audio.sfxClick();
    }
    if (consumeKey('ArrowLeft', 'KeyA')) {
      if (shrineCursor >= 8) shrineCursor = 8 + ((shrineCursor - 8 + 2) % 3);
      else shrineCursor = shrineCursor % 2 === 0 ? shrineCursor + 1 : shrineCursor - 1;
      window.audio.sfxClick();
    }
    if (consumeKey('ArrowRight', 'KeyD')) {
      if (shrineCursor >= 8) shrineCursor = 8 + ((shrineCursor - 8 + 1) % 3);
      else shrineCursor = shrineCursor % 2 === 0 ? shrineCursor + 1 : shrineCursor - 1;
      window.audio.sfxClick();
    }

    if (consumeKey('Enter', 'Space')) {
      if (shrineCursor < 8) tryBuy(shrineCursor);
      else if (shrineCursor === 8) { confirmReset = false; state = 'title'; window.audio.sfxClick(); return; }
      else if (shrineCursor === 9) { confirmReset = false; lobbyFocus = 0; lobbyBtn = 1; state = 'lobby'; window.audio.sfxSelect(); return; }
      else doShrineReset();
    }
    if (consumeKey('Escape')) { confirmReset = false; state = 'title'; window.audio.sfxClick(); return; }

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

      drawPixelText(ctx, upgName(upg), bx + 7, by + 6, 1, PALETTE.WHITE);
      drawPixelText(ctx, upgDesc(upg), bx + 7, by + 17, 1, PALETTE.ICE_BLUE);

      for (let r = 0; r < upg.maxLevel; r++) {
        ctx.fillStyle = r < lvl ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE;
        ctx.fillRect(bx + 7 + r * 11, by + 29, 8, 6);
      }

      const costLabel = maxed ? L('MAXED', 'MAKSIMUM') : L(`COST:${cost}`, `HIND:${cost}`);
      drawPixelText(ctx, costLabel, bx + bw - 8, by + 29, 1, maxed ? PALETTE.SILVER : (canAfford ? PALETTE.SWE_GOLD : PALETTE.BLUE), 'right');

      registerBtn(bx, by, bw, bh, () => {
        shrineCursor = idx;
        tryBuy(idx);
      });
    });

    drawPanel(12, 232, 128, 28, shrineCursor === 8 ? PALETTE.BLUE : PALETTE.BLACK, shrineCursor === 8 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, L('[ESC] MAIN MENU', '[ESC] PEAMENÜÜ'), 76, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(12, 232, 128, 28, () => { confirmReset = false; state = 'title'; window.audio.sfxClick(); });

    drawPanel(148, 232, 198, 28, PALETTE.BLUE, shrineCursor === 9 ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L('DIVE IN TO PLAY >', 'SUKELDU MÄNGIMA >'), 247, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(148, 232, 198, 28, () => { confirmReset = false; lobbyFocus = 0; lobbyBtn = 1; state = 'lobby'; window.audio.sfxSelect(); });

    drawPanel(354, 232, 114, 28, shrineCursor === 10 ? PALETTE.DARK_NAVY : PALETTE.BLACK, shrineCursor === 10 ? PALETTE.WHITE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
    drawPixelText(ctx, confirmReset ? L('SURE? CLICK!', 'KINDEL? KLÕPSA!') : L('RESET SAVE', 'NULLI SEIS'), 411, 242, 1, confirmReset ? PALETTE.CRIMSON : (shrineCursor === 10 ? PALETTE.SWE_GOLD : PALETTE.SILVER), 'center');
    registerBtn(354, 232, 114, 28, doShrineReset);
  }

  // 3 mere regiooni liikide välimääraja (Läänemeri, Põhjameri, Atlandi ookean + 3 bossi!)
  function updateAndRenderCodex() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const regionNames = isEt()
      ? ['LÄÄNEMERI', 'PÕHJAMERI', 'ATLANDI OOKEAN']
      : ['BALTIC SEA', 'NORTH SEA', 'ATLANTIC OCEAN'];

    if (isMobileUI) {
      const totalPages = Math.ceil(WILD_SPECIES.length / 4);
      codexPage = ((codexPage % totalPages) + totalPages) % totalPages;
      const slice = WILD_SPECIES.slice(codexPage * 4, codexPage * 4 + 4);
      const firstReg = slice[0] ? regionNames[slice[0].region || 0] : L('SEA CREATURES', 'MEREELUKAD');
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, `${firstReg} (${codexPage + 1}/${totalPages})`, VIEW_W / 2, 13, 1, PALETTE.WHITE, 'center');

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
        const bossVisible = !sp.isBoss || isBossSeen(sp.id);

        drawPanel(bx, by, bw, bh, sp.isBoss ? '#120810' : PALETTE.BLACK, (sp.isBoss && bossVisible) ? PALETTE.SWE_GOLD : (known ? PALETTE.BLUE : PALETTE.DEEP_BLUE), PALETTE.BLACK);
        const textOffX = bw < 145 ? 44 : 54;
        const fishOffX = bw < 145 ? 22 : 27;
        const maxCardChars = Math.max(10, Math.floor((bw - textOffX - 4) / 6));
        if (bossVisible) {
          drawFishEntity(sp.sprite, bx + fishOffX, by + Math.round(bh / 2), bw < 145 ? 28 : 34, 1, Math.floor(animClock * 5) % 2, null, false);
        } else {
          drawPixelText(ctx, '?', bx + fishOffX, by + Math.round(bh / 2) - 7, 2, PALETTE.DEEP_BLUE, 'center');
        }
        const titleTxt = bossVisible ? ((known || sp.isBoss) ? fishName(sp) : '???') : 'BOSS: ???';
        const roleTxt = bossVisible ? ((known || sp.isBoss) ? fishRole(sp) : L('UNDISCOVERED', 'AVASTAMATA')) : L('UNDISCOVERED', 'AVASTAMATA');
        drawPixelText(ctx, titleTxt.slice(0, maxCardChars), bx + textOffX, by + 7, 1, (sp.isBoss && bossVisible) ? PALETTE.SWE_GOLD : PALETTE.WHITE);
        drawPixelText(ctx, roleTxt.slice(0, maxCardChars), bx + textOffX, by + 19, 1, PALETTE.ICE_BLUE);
        if (bossVisible) {
          drawPixelText(ctx, `${sp.minSize}-${sp.maxSize}CM`, bx + textOffX, by + 32, 1, PALETTE.SWE_GOLD);
        } else {
          drawPixelText(ctx, '??? CM', bx + textOffX, by + 32, 1, PALETTE.DEEP_BLUE);
        }
      });

      const botY = VIEW_H - 29;
      const halfW = Math.floor((VIEW_W - 16) / 2);
      drawPanel(6, botY, halfW, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('BACK', 'TAGASI'), 6 + halfW / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, halfW, 24, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + halfW, botY, VIEW_W - 16 - halfW, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('NEXT PAGE >', 'JÄRGMINE LK >'), 10 + halfW + (VIEW_W - 16 - halfW) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(10 + halfW, botY, VIEW_W - 16 - halfW, 24, () => { codexPage = (codexPage + 1) % totalPages; window.audio.sfxClick(); });
      return;
    }

    // Desktop Codex (4 pages: PG 1 Baltic, PG 2 North Sea, PG 3 Atlantic, PG 4 Bosses)
    const deskPages = 4;
    const deskPage = ((codexPage % deskPages) + deskPages) % deskPages;
    if (consumeKey('ArrowLeft', 'KeyA')) {
      codexCursor = (codexCursor + 2) % 3;
      window.audio.sfxClick();
    }
    if (consumeKey('ArrowRight', 'KeyD')) {
      codexCursor = (codexCursor + 1) % 3;
      window.audio.sfxClick();
    }
    if (consumeKey('Enter', 'Space')) {
      if (codexCursor === 0) { state = 'title'; window.audio.sfxClick(); return; }
      if (codexCursor === 1) { codexPage = (deskPage + deskPages - 1) % deskPages; window.audio.sfxClick(); }
      else { codexPage = (deskPage + 1) % deskPages; window.audio.sfxClick(); }
    }

    const pageTitles = isEt() ? [
      'TASE 1: LÄÄNEMERE KALAD (LK 1/4)',
      'TASE 2: PÕHJAMERE KALAD (LK 2/4)',
      'TASE 3: ATLANDI OOKEANI KALAD (LK 3/4)',
      '3 TASEME TIPPBOSSID (LK 4/4)'
    ] : [
      'LEVEL 1: BALTIC SEA FISH (PG 1/4)',
      'LEVEL 2: NORTH SEA FISH (PG 2/4)',
      'LEVEL 3: ATLANTIC OCEAN FISH (PG 3/4)',
      '3 LEVEL APEX BOSSES (PG 4/4)'
    ];

    drawPanel(12, 8, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, pageTitles[deskPage], VIEW_W / 2, 17, 1, deskPage === 3 ? PALETTE.SWE_GOLD : PALETTE.WHITE, 'center');

    if (deskPage < 3) {
      const regList = WILD_SPECIES.filter(s => !s.isBoss && s.region === deskPage);
      regList.forEach((sp, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const bx = 12 + col * 154;
        const by = 40 + row * 47;
        const bw = 148;
        const bh = 43;
        const known = !!saveData.discovered[sp.id];

        drawPanel(bx, by, bw, bh, PALETTE.BLACK, known ? PALETTE.BLUE : PALETTE.DEEP_BLUE, PALETTE.BLACK);
        drawFishEntity(sp.sprite, bx + 26, by + 22, Math.min(34, 15 + idx * 2.1), 1, Math.floor(animClock * 5) % 2, null, false);
        drawPixelText(ctx, known ? fishName(sp) : '???', bx + 51, by + 6, 1, PALETTE.WHITE);
        drawPixelText(ctx, known ? fishRole(sp) : L('UNDISCOVERED', 'AVASTAMATA'), bx + 51, by + 17, 1, PALETTE.ICE_BLUE);
        drawPixelText(ctx, `${sp.minSize}-${sp.maxSize}CM`, bx + 51, by + 28, 1, PALETTE.SWE_GOLD);
      });
    } else {
      const bosses = WILD_SPECIES.filter(s => s.isBoss);
      const bossTips = isEt() ? [
        'TASE 1: LÄÄNEMERI * SOOMUSHIIGLANE * SÖÖSTA SABASSE!',
        'TASE 2: PÕHJAMERI * TOPELTSÖÖST & LAINELÖÖK!',
        'TASE 3: ATLANDI OOKEAN * MEELITA MÕÕK SAMBASSE!'
      ] : [
        'LVL 1: BALTIC SEA * ARMORED GIANT * DASH ITS TAIL!',
        'LVL 2: NORTH SEA * DOUBLE LUNGE & WAVE SLAM!',
        'LVL 3: ATLANTIC * BAIT ITS BLADE INTO SEAMOUNTS!'
      ];
      bosses.forEach((sp, idx) => {
        const bx = 16;
        const by = 42 + idx * 62;
        const bw = 448;
        const bh = 56;
        const defeated = !!saveData.discovered[sp.id];
        const seen = isBossSeen(sp.id);

        drawPanel(bx, by, bw, bh, '#09111E', defeated ? PALETTE.SWE_GOLD : (seen ? PALETTE.LAT_CARMINE : PALETTE.DEEP_BLUE), PALETTE.DARK_NAVY);
        if (seen) {
          drawFishEntity(sp.sprite, bx + 58, by + 28, 66, 1, Math.floor(animClock * 5) % 2, null, false);
          drawPixelText(ctx, L(`LEVEL ${idx + 1} BOSS: ${fishName(sp)}`, `TASE ${idx + 1} BOSS: ${fishName(sp)}`), bx + 118, by + 9, 1, PALETTE.SWE_GOLD);
          drawPixelText(ctx, defeated ? L(`${fishRole(sp)} (${sp.minSize}-${sp.maxSize}CM) * DEFEATED!`, `${fishRole(sp)} (${sp.minSize}-${sp.maxSize}CM) * ALISTATUD!`) : `${fishRole(sp)} (${sp.minSize}-${sp.maxSize}CM)`, bx + 118, by + 24, 1, defeated ? PALETTE.MOSS_GREEN : PALETTE.ICE_BLUE);
          drawPixelText(ctx, bossTips[idx], bx + 118, by + 39, 1, PALETTE.WHITE);
        } else {
          drawPanel(bx + 18, by + 10, 76, 36, PALETTE.BLACK, PALETTE.DEEP_BLUE, PALETTE.BLACK);
          drawPixelText(ctx, '???', bx + 56, by + 21, 2, PALETTE.DEEP_BLUE, 'center');
          drawPixelText(ctx, L(`LEVEL ${idx + 1} BOSS: ???`, `TASE ${idx + 1} BOSS: ???`), bx + 118, by + 9, 1, PALETTE.SILVER);
          drawPixelText(ctx, L('UNDISCOVERED APEX PREDATOR', 'AVASTAMATA TIPPKISKJA'), bx + 118, by + 24, 1, PALETTE.DEEP_BLUE);
          drawPixelText(ctx, L(`REACH THE END OF LEVEL ${idx + 1} TO DISCOVER!`, `JÕUA ${idx + 1}. TASEME LÕPPU, ET AVASTADA!`), bx + 118, by + 39, 1, PALETTE.ICE_BLUE);
        }
      });
    }

    drawPanel(12, 234, 118, 26, codexCursor === 0 ? PALETTE.BLUE : PALETTE.BLACK, codexCursor === 0 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 71, 244, 1, PALETTE.WHITE, 'center');
    registerBtn(12, 234, 118, 26, () => { state = 'title'; window.audio.sfxClick(); });

    drawPanel(138, 234, 160, 26, codexCursor === 1 ? PALETTE.BLUE : PALETTE.DARK_NAVY, codexCursor === 1 ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L('< PREV PAGE', '< EELMINE LK'), 218, 244, 1, PALETTE.WHITE, 'center');
    registerBtn(138, 234, 160, 26, () => { codexCursor = 1; codexPage = (deskPage + deskPages - 1) % deskPages; window.audio.sfxClick(); });

    drawPanel(306, 234, 162, 26, codexCursor === 2 ? PALETTE.BLUE : PALETTE.DARK_NAVY, codexCursor === 2 ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L('NEXT PAGE >', 'JÄRGMINE LK >'), 387, 244, 1, PALETTE.WHITE, 'center');
    registerBtn(306, 234, 162, 26, () => { codexCursor = 2; codexPage = (deskPage + 1) % deskPages; window.audio.sfxClick(); });
    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); }
  }

  // Saavutuste ekraan (12 saavutust pärlipreemiatega!)
  function updateAndRenderAchievements() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const trophyIcon = getSpriteCanvas('ui_trophy', UI_SPRITES.trophy);
    const doneCnt = getUnlockedCount(saveData.achievements);

    if (isMobileUI) {
      const totalPages = Math.ceil(ACHIEVEMENTS.length / 4);
      achPage = ((achPage % totalPages) + totalPages) % totalPages;
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`ACHIEVEMENTS ${doneCnt}/${ACHIEVEMENTS.length} (${achPage + 1}/${totalPages})`, `SAAVUTUSED ${doneCnt}/${ACHIEVEMENTS.length} (${achPage + 1}/${totalPages})`), VIEW_W / 2, 13, 1, PALETTE.SWE_GOLD, 'center');

      const slice = ACHIEVEMENTS.slice(achPage * 4, achPage * 4 + 4);
      const areaY = 31;
      const areaH = VIEW_H - 64;

      slice.forEach((ach, localIdx) => {
        const col = localIdx % 2;
        const row = Math.floor(localIdx / 2);
        const bw = Math.floor((VIEW_W - 16) / 2);
        const bh = Math.floor((areaH - 4) / 2);
        const bx = 6 + col * (bw + 4);
        const by = areaY + row * (bh + 4);
        const done = !!(saveData.achievements && saveData.achievements[ach.id]);
        const maxC = Math.max(12, Math.floor((bw - 12) / 6));

        drawPanel(bx, by, bw, bh, done ? PALETTE.DARK_NAVY : PALETTE.BLACK, done ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, achName(ach).slice(0, maxC), bx + 6, by + 6, 1, done ? PALETTE.SWE_GOLD : PALETTE.WHITE);
        drawPixelText(ctx, achDesc(ach).slice(0, maxC), bx + 6, by + 18, 1, PALETTE.ICE_BLUE);
        drawPixelText(ctx, done ? L('UNLOCKED!', 'AVATUD!') : L('LOCKED', 'LUKUS'), bx + 6, by + bh - 13, 1, done ? PALETTE.MOSS_GREEN : PALETTE.SILVER);
      });

      const botY = VIEW_H - 29;
      const halfW = Math.floor((VIEW_W - 16) / 2);
      drawPanel(6, botY, halfW, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('BACK', 'TAGASI'), 6 + halfW / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, halfW, 24, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + halfW, botY, VIEW_W - 16 - halfW, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('NEXT PAGE >', 'JÄRGMINE LK >'), 10 + halfW + (VIEW_W - 16 - halfW) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(10 + halfW, botY, VIEW_W - 16 - halfW, 24, () => { achPage = (achPage + 1) % totalPages; window.audio.sfxClick(); });
      return;
    }

    // Desktop Achievements (2 pages x 6 achievements)
    const totalPages = Math.ceil(ACHIEVEMENTS.length / 6);
    achPage = ((achPage % totalPages) + totalPages) % totalPages;
    if (consumeKey('ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD')) { achCursor = 1 - achCursor; window.audio.sfxClick(); }
    if (consumeKey('Enter', 'Space')) {
      if (achCursor === 0) { state = 'title'; window.audio.sfxClick(); return; }
      achPage = (achPage + 1) % totalPages; window.audio.sfxClick();
    }
    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); return; }

    drawPanel(12, 8, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    ctx.drawImage(trophyIcon, 22, 17);
    drawPixelText(ctx, L(`ACHIEVEMENTS - ${doneCnt}/${ACHIEVEMENTS.length} DONE (PG ${achPage + 1}/${totalPages})`, `SAAVUTUSED - ${doneCnt}/${ACHIEVEMENTS.length} TEHTUD (LK ${achPage + 1}/${totalPages})`), VIEW_W / 2, 17, 1, PALETTE.SWE_GOLD, 'center');

    const slice = ACHIEVEMENTS.slice(achPage * 6, achPage * 6 + 6);
    slice.forEach((ach, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 12 + col * 230;
      const by = 42 + row * 61;
      const bw = 226;
      const bh = 55;
      const done = !!(saveData.achievements && saveData.achievements[ach.id]);

      drawPanel(bx, by, bw, bh, done ? PALETTE.DARK_NAVY : PALETTE.BLACK, done ? PALETTE.SWE_GOLD : PALETTE.DEEP_BLUE, done ? PALETTE.BLUE : PALETTE.BLACK);
      if (done) ctx.drawImage(trophyIcon, bx + 8, by + 10);
      drawPixelText(ctx, achName(ach), bx + (done ? 22 : 8), by + 10, 1, done ? PALETTE.SWE_GOLD : PALETTE.WHITE);
      drawPixelText(ctx, achDesc(ach), bx + 8, by + 25, 1, PALETTE.ICE_BLUE);
      drawPixelText(ctx, done ? L('UNLOCKED!', 'AVATUD!') : L('LOCKED', 'LUKUS'), bx + 8, by + 40, 1, done ? PALETTE.MOSS_GREEN : PALETTE.SILVER);
    });

    drawPanel(12, 232, 130, 28, achCursor === 0 ? PALETTE.BLUE : PALETTE.BLACK, achCursor === 0 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 77, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(12, 232, 130, 28, () => { state = 'title'; window.audio.sfxClick(); });

    drawPanel(150, 232, 318, 28, achCursor === 1 ? PALETTE.BLUE : PALETTE.DARK_NAVY, achCursor === 1 ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L(`PAGE ${achPage + 1}/${totalPages} - SWITCH PAGE >`, `LEHT ${achPage + 1}/${totalPages} - VAHETA LEHTE >`), 309, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(150, 232, 318, 28, () => { achCursor = 1; achPage = (achPage + 1) % totalPages; window.audio.sfxClick(); });
  }

  // Online Multiplayer Lobby (2-4P WebRTC P2P — Host / Join / Room Code / Co-op & PvP toggle)
  function updateAndRenderMPLobby() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    ensureMPBound();
    const mp = getMP();
    const st = mp ? mp.getState() : { active: false, status: 'idle', error: 'offline', members: [] };

    const doCopyLink = () => {
      if (!st.url) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(st.url).catch(() => {});
        }
      } catch (_) {}
      window.audio.sfxSelect();
      pushToast({
        kind: 'ach',
        title: L('INVITE LINK COPIED!', 'KUTSELINK KOPEERITUD!'),
        sub: `ROOM ${st.code}`,
        color: PALETTE.SWE_GOLD
      });
    };

    const doHost = () => {
      if (!mp) return;
      window.audio.sfxSelect();
      mp.hostRoom(getLocalMPProfile());
    };

    const doJoinPrompt = () => {
      if (!mp) return;
      window.audio.sfxSelect();
      if (typeof window !== 'undefined' && typeof window.openRoomModal === 'function') {
        window.openRoomModal({ lang: currentLang }).then(code => {
          if (code) mp.joinRoom(code, getLocalMPProfile());
        });
      }
    };

    const doFishPicker = () => {
      lobbyReturn = 'mp_lobby';
      lobbyFocus = 0;
      lobbyBtn = 1;
      state = 'lobby';
      window.audio.sfxSelect();
    };

    const doLeave = () => {
      if (mp && st.active) {
        mp.leaveRoom();
        state = 'title';
      } else {
        lobbyReturn = 'title';
        state = 'lobby';
      }
      window.audio.sfxClick();
    };

    const mpErrorText = (code) => {
      if (code === 'room_not_found') return L('ROOM NOT FOUND!', 'RUUMI EI LEITUD!');
      if (code === 'room_expired') return L('ROOM EXPIRED!', 'RUUM ON AEGUNUD!');
      if (code === 'firestore_rules') return L('ENABLE ROOMS IN FIRESTORE RULES', 'LISA ROOMS FIRESTORE REEGLITESSE');
      if (code === 'host_disconnected') return L('HOST LEFT THE ROOM', 'LOOJA SULGES RUUMI');
      if (code === 'connection_failed') return L('P2P CONNECTION FAILED (NAT)', 'P2P ÜHENDUS EBAÕNNESTUS');
      return L('CONNECTION ERROR', 'ÜHENDUSE VIGA');
    };

    // Sub-view A: Not yet in a room (Host or Join — fish selection lives in the Lobby!)
    if (!st.active) {
      const actions = [
        { label: L('HOST NEW ROOM (2-4P)', 'LOO UUS RUUM (2-4M)'), primary: true, fn: doHost },
        { label: L('JOIN WITH 4-LETTER CODE', 'LIITU 4-TÄHELISE KOODIGA'), fn: doJoinPrompt },
        { label: L('[ESC] BACK TO LOBBY', '[ESC] TAGASI VALIKUSSE'), fn: doLeave }
      ];
      if (!isMobileUI) {
        if (consumeKey('ArrowUp', 'KeyW')) { mpCursor = (mpCursor + actions.length - 1) % actions.length; window.audio.sfxClick(); }
        if (consumeKey('ArrowDown', 'KeyS')) { mpCursor = (mpCursor + 1) % actions.length; window.audio.sfxClick(); }
        if (consumeKey('Escape')) { doLeave(); return; }
        if (consumeKey('Enter', 'Space')) { actions[mpCursor].fn(); return; }
      }

      if (isMobileUI) {
        drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
        drawPixelText(ctx, L('ONLINE MULTIPLAYER (2-4P)', 'VÕRGUMÄNG (2-4 MÄNGIJAT)'), VIEW_W / 2, 13, 1, PALETTE.SWE_GOLD, 'center');
        if (st.error) {
          drawPixelText(ctx, mpErrorText(st.error), VIEW_W / 2, 31, 1, PALETTE.CORAL, 'center');
        }
        const startY = st.error ? 44 : 38;
        const stepY = 42;
        actions.forEach((a, idx) => {
          const by = startY + idx * stepY;
          drawPanel(12, by, VIEW_W - 24, 34, a.primary ? PALETTE.BLUE : PALETTE.DARK_NAVY, a.primary ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
          drawPixelText(ctx, a.label, VIEW_W / 2, by + 13, 1, PALETTE.WHITE, 'center');
          registerBtn(12, by, VIEW_W - 24, 34, a.fn);
        });
        return;
      }

      drawPanel(16, 10, 448, 34, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L('ONLINE MULTIPLAYER (2-4 PLAYERS)', 'VÕRGUMÄNG (2-4 MÄNGIJAT)'), VIEW_W / 2, 17, 1, PALETTE.SWE_GOLD, 'center');
      drawPixelText(ctx, L('P2P ROOMS: PLAY CO-OP ACROSS 3 SEAS OR PVP ARENA!', 'P2P RUUMID: MÄNGI KOOSTÖÖD VÕI PVP AREENIL!'), VIEW_W / 2, 30, 1, PALETTE.ICE_BLUE, 'center');

      if (st.error) {
        drawPanel(60, 50, 360, 20, PALETTE.BLACK, PALETTE.CORAL, PALETTE.LAT_CARMINE);
        drawPixelText(ctx, mpErrorText(st.error), VIEW_W / 2, 57, 1, PALETTE.CORAL, 'center');
      }

      const startY = st.error ? 82 : 76;
      actions.forEach((a, idx) => {
        const by = startY + idx * 44;
        const sel = mpCursor === idx;
        drawPanel(90, by, 300, 34, sel ? PALETTE.BLUE : (a.primary ? PALETTE.DARK_NAVY : PALETTE.ABYSS), sel ? PALETTE.WHITE : (a.primary ? PALETTE.SWE_GOLD : PALETTE.BLUE), PALETTE.BLACK);
        drawPixelText(ctx, sel ? `> ${a.label} <` : a.label, VIEW_W / 2, by + 13, 1, sel ? PALETTE.WHITE : (a.primary ? PALETTE.SWE_GOLD : PALETTE.WHITE), 'center');
        registerBtn(90, by, 300, 34, () => { mpCursor = idx; a.fn(); });
      });

      const prof = getLocalMPProfile();
      drawPixelText(ctx, L(`YOUR TAG: ${prof.name}   FISH: ${fishName(PLAYABLE_SPECIES.find(s => s.id === prof.fishId) || PLAYABLE_SPECIES[0])}`, `SINU NIMI: ${prof.name}   KALA: ${fishName(PLAYABLE_SPECIES.find(s => s.id === prof.fishId) || PLAYABLE_SPECIES[0])}`), VIEW_W / 2, 238, 1, PALETTE.ICE_BLUE, 'center');
      return;
    }

    // Sub-view B: Inside an Active Room (Host or Guest)
    const isHost = st.role === 'host';
    const isPvP = st.mode === 'pvp';
    const seaLbl = lvlName(LEVELS[st.level || 0] || LEVELS[0]);
    const connectedCnt = st.members.filter(m => m.connected).length;
    const canStartMP = isHost && st.status === 'lobby' && connectedCnt >= 1;

    const doToggleMode = () => { if (isHost && mp) { mp.setMode(isPvP ? 'coop' : 'pvp'); window.audio.sfxClick(); } };
    const doCycleSea = () => { if (isHost && mp) { mp.setLevel((st.level || 0) + 1); window.audio.sfxClick(); } };
    const doStartMP = () => { if (canStartMP) { window.audio.sfxSelect(); startMultiplayerMatch(); } };

    if (isMobileUI) {
      drawPanel(6, 4, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.SWE_GOLD, PALETTE.BLUE);
      drawPixelText(ctx, `ROOM: ${st.code || '....'} (${st.members.length}/4)`, 14, 12, 1, PALETTE.SWE_GOLD);
      drawPanel(VIEW_W - 76, 7, 66, 16, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('COPY', 'KOPEERI'), VIEW_W - 43, 12, 1, PALETTE.WHITE, 'center');
      registerBtn(VIEW_W - 76, 7, 66, 16, doCopyLink);

      // Mode bar
      drawPanel(6, 28, VIEW_W - 12, 22, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLACK);
      const modeTxt = isPvP ? `PVP: ${seaLbl.slice(0, 10)}` : L('MODE: CO-OP 3 SEAS', 'REŽIIM: KOOSTÖÖ');
      drawPixelText(ctx, modeTxt, 12, 36, 1, PALETTE.SWE_GOLD);
      if (isHost) {
        drawPanel(VIEW_W - 62, 31, 52, 16, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, isPvP ? 'CO-OP' : 'PVP', VIEW_W - 36, 36, 1, PALETTE.WHITE, 'center');
        registerBtn(VIEW_W - 62, 31, 52, 16, doToggleMode);
        if (isPvP) {
          drawPanel(VIEW_W - 114, 31, 48, 16, PALETTE.ABYSS, PALETTE.SWE_GOLD, PALETTE.BLACK);
          drawPixelText(ctx, L('SEA>', 'MERI>'), VIEW_W - 90, 36, 1, PALETTE.SWE_GOLD, 'center');
          registerBtn(VIEW_W - 114, 31, 48, 16, doCycleSea);
        }
      }

      // Players list
      const listY = 53;
      const listH = VIEW_H - 84;
      drawPanel(6, listY, VIEW_W - 12, listH, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.BLACK);
      if (st.status === 'connecting') {
        drawPixelText(ctx, L('CONNECTING P2P...', 'LOON P2P ÜHENDUST...'), VIEW_W / 2, listY + Math.floor(listH / 2) - 4, 1, PALETTE.ICE_BLUE, 'center');
      } else {
        st.members.slice(0, 4).forEach((m, idx) => {
          const ry = listY + 12 + idx * 21;
          const col = MP_SLOT_COLORS[idx % 4];
          const sp = PLAYABLE_SPECIES.find(s => s.id === m.fishId) || PLAYABLE_SPECIES[0];
          const pal = FISH_PALETTES.find(p => p.id === m.paletteId) || FISH_PALETTES[0];
          drawFishEntity(sp.sprite, 24, ry + 3, 18, 1, Math.floor(animClock * 5 + idx) % 2, pal.map);
          drawPixelText(ctx, `P${idx + 1} ${m.name.slice(0, 10)}`, 40, ry, 1, col);
          const roleBadge = m.isHost ? 'HOST' : (m.connected ? 'OK' : '...');
          drawPixelText(ctx, roleBadge, VIEW_W - 14, ry, 1, m.connected ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'right');
        });
      }

      const botY = VIEW_H - 27;
      if (isHost) {
        drawPanel(6, botY, 64, 23, PALETTE.BLACK, PALETTE.CORAL, PALETTE.BLACK);
        drawPixelText(ctx, L('LEAVE', 'LAHKU'), 38, botY + 8, 1, PALETTE.CORAL, 'center');
        registerBtn(6, botY, 64, 23, doLeave);

        drawPanel(74, botY, 64, 23, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, L('FISH', 'KALA'), 106, botY + 8, 1, PALETTE.WHITE, 'center');
        registerBtn(74, botY, 64, 23, doFishPicker);

        drawPanel(142, botY, VIEW_W - 148, 23, PALETTE.BLUE, PALETTE.SWE_GOLD, PALETTE.BLACK);
        drawPixelText(ctx, L('START!', 'ALUSTA!'), 142 + (VIEW_W - 148) / 2, botY + 8, 1, PALETTE.WHITE, 'center');
        registerBtn(142, botY, VIEW_W - 148, 23, doStartMP);
      } else {
        drawPanel(6, botY, 80, 23, PALETTE.BLACK, PALETTE.CORAL, PALETTE.BLACK);
        drawPixelText(ctx, L('LEAVE', 'LAHKU'), 46, botY + 8, 1, PALETTE.CORAL, 'center');
        registerBtn(6, botY, 80, 23, doLeave);

        drawPanel(90, botY, VIEW_W - 96, 23, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, L('CHANGE FISH', 'VAHETA KALA'), 90 + (VIEW_W - 96) / 2, botY + 8, 1, PALETTE.WHITE, 'center');
        registerBtn(90, botY, VIEW_W - 96, 23, doFishPicker);
      }
      return;
    }

    // Desktop Active Room Lobby
    const deskBtns = isHost
      ? (isPvP ? ['leave', 'fish', 'mode', 'sea', 'start'] : ['leave', 'fish', 'mode', 'copy', 'start'])
      : ['leave', 'fish', 'copy'];
    if (mpCursor >= deskBtns.length) mpCursor = deskBtns.length - 1;
    if (consumeKey('ArrowLeft', 'KeyA')) { mpCursor = (mpCursor + deskBtns.length - 1) % deskBtns.length; window.audio.sfxClick(); }
    if (consumeKey('ArrowRight', 'KeyD')) { mpCursor = (mpCursor + 1) % deskBtns.length; window.audio.sfxClick(); }
    if (consumeKey('Escape')) { doLeave(); return; }
    if (consumeKey('Enter', 'Space')) {
      const k = deskBtns[mpCursor];
      if (k === 'leave') { doLeave(); return; }
      if (k === 'fish') { doFishPicker(); return; }
      if (k === 'mode') doToggleMode();
      else if (k === 'sea') doCycleSea();
      else if (k === 'copy') doCopyLink();
      else if (k === 'start') { doStartMP(); return; }
    }

    drawPanel(12, 8, 456, 30, PALETTE.BLACK, PALETTE.SWE_GOLD, PALETTE.BLUE);
    drawPixelText(ctx, L(`ONLINE ROOM: ${st.code || '....'}`, `VÕRGURUUM: ${st.code || '....'}`), 26, 17, 2, PALETTE.SWE_GOLD);
    drawPanel(334, 12, 126, 22, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L('COPY INVITE LINK', 'KOPEERI KUTSELINK'), 397, 20, 1, PALETTE.WHITE, 'center');
    registerBtn(334, 12, 126, 22, doCopyLink);

    // Mode & Sea strip
    drawPanel(12, 42, 456, 24, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLACK);
    const modeDesc = isPvP
      ? L(`MODE: PVP ARENA (EAT RIVALS!)   SEA: ${seaLbl}`, `REŽIIM: PVP AREEN (SÖÖ VASTASEID!)   MERI: ${seaLbl}`)
      : L('MODE: CO-OP ADVENTURE (TEAM UP ACROSS ALL 3 SEAS)', 'REŽIIM: KOOSTÖÖ SEIKLUS (TIIMIGA LÄBI 3 MERE)');
    drawPixelText(ctx, modeDesc, VIEW_W / 2, 51, 1, PALETTE.SWE_GOLD, 'center');

    // Player Roster (4 slots)
    drawPanel(12, 70, 456, 156, PALETTE.ABYSS, PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, L(`PLAYERS IN ROOM (${st.members.length}/4) - SHARE CODE ${st.code || ''}`, `MÄNGIJAD RUUMIS (${st.members.length}/4) - JAGA KOODI ${st.code || ''}`), VIEW_W / 2, 79, 1, PALETTE.ICE_BLUE, 'center');

    for (let slot = 0; slot < 4; slot++) {
      const sy = 96 + slot * 30;
      const m = st.members[slot];
      const col = MP_SLOT_COLORS[slot];
      drawPanel(24, sy, 432, 26, m ? PALETTE.DARK_NAVY : PALETTE.BLACK, m ? col : PALETTE.DEEP_BLUE, PALETTE.BLACK);
      if (m) {
        const sp = PLAYABLE_SPECIES.find(s => s.id === m.fishId) || PLAYABLE_SPECIES[0];
        const pal = FISH_PALETTES.find(p => p.id === m.paletteId) || FISH_PALETTES[0];
        drawFishEntity(sp.sprite, 50, sy + 13, 24, 1, Math.floor(animClock * 5 + slot) % 2, pal.map);
        drawPixelText(ctx, `P${slot + 1}  ${m.name}`, 74, sy + 9, 1, col);
        drawPixelText(ctx, fishName(sp), 255, sy + 9, 1, PALETTE.WHITE, 'center');
        const badge = m.isHost ? L('HOST', 'LOOJA') : (m.connected ? L('CONNECTED', 'ÜHENDATUD') : L('JOINING...', 'LIITUB...'));
        drawPixelText(ctx, badge, 444, sy + 9, 1, m.connected ? PALETTE.SWE_GOLD : PALETTE.SILVER, 'right');
      } else {
        drawPixelText(ctx, L(`P${slot + 1}  OPEN SLOT - WAITING FOR FRIEND...`, `P${slot + 1}  VABA KOHT - OOTAN SÕPRA...`), 74, sy + 9, 1, PALETTE.SILVER);
      }
    }

    // Bottom buttons
    const botY = 233;
    if (isHost) {
      const bSpecs = isPvP
        ? [
          { x: 12, w: 74, lbl: L('LEAVE', 'LAHKU'), fn: doLeave, danger: true },
          { x: 92, w: 80, lbl: L('FISH', 'KALA'), fn: doFishPicker },
          { x: 178, w: 84, lbl: L('CO-OP', 'KOOSTÖÖ'), fn: doToggleMode },
          { x: 268, w: 84, lbl: L('SEA >', 'MERI >'), fn: doCycleSea },
          { x: 358, w: 110, lbl: L('START!', 'ALUSTA!'), fn: doStartMP, primary: true }
        ]
        : [
          { x: 12, w: 78, lbl: L('LEAVE', 'LAHKU'), fn: doLeave, danger: true },
          { x: 96, w: 84, lbl: L('FISH', 'KALA'), fn: doFishPicker },
          { x: 186, w: 82, lbl: L('PVP', 'PVP'), fn: doToggleMode },
          { x: 274, w: 82, lbl: L('COPY', 'KOPEERI'), fn: doCopyLink },
          { x: 362, w: 106, lbl: L('START!', 'ALUSTA!'), fn: doStartMP, primary: true }
        ];
      bSpecs.forEach((b, idx) => {
        const sel = mpCursor === idx;
        drawPanel(b.x, botY, b.w, 27, sel || b.primary ? PALETTE.BLUE : PALETTE.DARK_NAVY, sel ? PALETTE.WHITE : (b.danger ? PALETTE.CORAL : PALETTE.SWE_GOLD), PALETTE.BLACK);
        drawPixelText(ctx, b.lbl, b.x + b.w / 2, botY + 10, 1, b.danger && !sel ? PALETTE.CORAL : PALETTE.WHITE, 'center');
        registerBtn(b.x, botY, b.w, 27, b.fn);
      });
    } else {
      drawPanel(12, botY, 100, 27, mpCursor === 0 ? PALETTE.BLUE : PALETTE.BLACK, mpCursor === 0 ? PALETTE.WHITE : PALETTE.CORAL, PALETTE.BLACK);
      drawPixelText(ctx, L('LEAVE', 'LAHKU'), 62, botY + 10, 1, PALETTE.CORAL, 'center');
      registerBtn(12, botY, 100, 27, doLeave);

      drawPanel(118, botY, 130, 27, mpCursor === 1 ? PALETTE.BLUE : PALETTE.DARK_NAVY, mpCursor === 1 ? PALETTE.WHITE : PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('FISH & COLOR', 'KALA JA VÄRV'), 183, botY + 10, 1, PALETTE.WHITE, 'center');
      registerBtn(118, botY, 130, 27, doFishPicker);

      drawPanel(254, botY, 214, 27, mpCursor === 2 ? PALETTE.BLUE : PALETTE.ABYSS, PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, st.status === 'connecting' ? L('CONNECTING...', 'ÜHENDAN...') : L('WAITING FOR HOST...', 'OOTAN LOOJAT...'), 361, botY + 10, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(254, botY, 214, 27, doCopyLink);
    }
  }

  // Guest Waiting Panel between stages while Host picks route or mutation
  function updateAndRenderMPWait() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const w = Math.min(340, VIEW_W - 24);
    const x = Math.round((VIEW_W - w) / 2);
    const y = Math.round((VIEW_H - 96) / 2);
    drawPanel(x, y, w, 96, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLUE);
    drawPixelText(ctx, L('CO-OP INTERMISSION', 'TIIMI VAHEAEG'), VIEW_W / 2, y + 16, 1, PALETTE.SWE_GOLD, 'center');
    const msg = mpGuestWait ? (isEt() ? mpGuestWait.et : mpGuestWait.en) : L('WAITING FOR HOST...', 'OOTAN LOOJAT...');
    drawPixelText(ctx, msg, VIEW_W / 2, y + 38, 1, PALETTE.WHITE, 'center');

    const bw = 120;
    const bx = Math.round((VIEW_W - bw) / 2);
    drawPanel(bx, y + 60, bw, 24, PALETTE.BLACK, PALETTE.CORAL, PALETTE.BLACK);
    drawPixelText(ctx, L('LEAVE ROOM', 'LAHKU RUUMIST'), VIEW_W / 2, y + 69, 1, PALETTE.CORAL, 'center');
    registerBtn(bx, y + 60, bw, 24, () => {
      const mp = getMP();
      if (mp) mp.leaveRoom();
      state = 'title';
      window.audio.sfxClick();
    });
  }

  // Multiplayer Match Results / PvP Podium Screen
  function updateAndRenderMPResults() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const res = mpResults || { mode: 'pvp', titleEn: 'MATCH COMPLETE', titleEt: 'MÄNG LÕPPENUD', rows: [] };
    const isHost = isMPHost();
    const mp = getMP();

    const doAgain = () => {
      if (isHost) { window.audio.sfxSelect(); startMultiplayerMatch(); }
    };
    const doBackLobby = () => {
      if (isHost && mp) {
        mp.setPlaying(false);
        mp.broadcastCtrl({ type: 'return_lobby' });
      }
      state = 'mp_lobby';
      window.audio.sfxClick();
    };
    const doLeave = () => {
      if (mp) mp.leaveRoom();
      state = 'title';
      window.audio.sfxClick();
    };

    const w = Math.min(440, VIEW_W - 16);
    const x = Math.round((VIEW_W - w) / 2);
    drawPanel(x, 8, w, 24, PALETTE.BLACK, PALETTE.SWE_GOLD, PALETTE.BLUE);
    drawPixelText(ctx, isEt() ? res.titleEt : res.titleEn, VIEW_W / 2, 16, 1, PALETTE.SWE_GOLD, 'center');

    const boxH = VIEW_H - 72;
    drawPanel(x, 36, w, boxH, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
    res.rows.slice(0, 4).forEach((r, idx) => {
      const ry = 48 + idx * (isMobileUI ? 24 : 34);
      const col = idx === 0 ? PALETTE.SWE_GOLD : MP_SLOT_COLORS[(r.slot || 0) % 4];
      drawPixelText(ctx, `#${r.rank}`, x + 12, ry, 1, col);
      drawPixelText(ctx, r.name.slice(0, 11), x + 36, ry, 1, col);
      drawPixelText(ctx, `${r.size}CM`, x + w - (isMobileUI ? 64 : 130), ry, 1, PALETTE.WHITE, 'right');
      const statTxt = res.mode === 'pvp' ? `KO:${r.kills}` : `EAT:${r.eaten}`;
      drawPixelText(ctx, statTxt, x + w - 12, ry, 1, PALETTE.ICE_BLUE, 'right');
    });

    const botY = VIEW_H - 30;
    if (isHost) {
      if (!isMobileUI) {
        if (consumeKey('ArrowLeft', 'KeyA')) { mpCursor = (mpCursor + 2) % 3; window.audio.sfxClick(); }
        if (consumeKey('ArrowRight', 'KeyD')) { mpCursor = (mpCursor + 1) % 3; window.audio.sfxClick(); }
        if (consumeKey('Enter', 'Space')) {
          if (mpCursor === 0) doAgain();
          else if (mpCursor === 1) doBackLobby();
          else doLeave();
          return;
        }
        if (consumeKey('Escape')) { doBackLobby(); return; }
      }
      const bw = Math.floor((w - 12) / 3);
      drawPanel(x, botY, bw, 24, PALETTE.BLUE, mpCursor === 0 ? PALETTE.WHITE : PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, L('PLAY AGAIN', 'UUESTI'), x + bw / 2, botY + 8, 1, PALETTE.WHITE, 'center');
      registerBtn(x, botY, bw, 24, doAgain);

      drawPanel(x + bw + 6, botY, bw, 24, PALETTE.DARK_NAVY, mpCursor === 1 ? PALETTE.WHITE : PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('ROOM LOBBY', 'RUUMI'), x + bw + 6 + bw / 2, botY + 8, 1, PALETTE.WHITE, 'center');
      registerBtn(x + bw + 6, botY, bw, 24, doBackLobby);

      const lx = x + (bw + 6) * 2;
      drawPanel(lx, botY, x + w - lx, 24, PALETTE.BLACK, mpCursor === 2 ? PALETTE.WHITE : PALETTE.CORAL, PALETTE.BLACK);
      drawPixelText(ctx, L('LEAVE', 'LAHKU'), lx + (x + w - lx) / 2, botY + 8, 1, PALETTE.CORAL, 'center');
      registerBtn(lx, botY, x + w - lx, 24, doLeave);
    } else {
      drawPanel(x, botY, Math.floor(w * 0.4), 24, PALETTE.BLACK, PALETTE.CORAL, PALETTE.BLACK);
      drawPixelText(ctx, L('LEAVE', 'LAHKU'), x + Math.floor(w * 0.2), botY + 8, 1, PALETTE.CORAL, 'center');
      registerBtn(x, botY, Math.floor(w * 0.4), 24, doLeave);

      const wx = x + Math.floor(w * 0.4) + 6;
      drawPanel(wx, botY, x + w - wx, 24, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, L('WAIT FOR HOST...', 'OOTAN LOOJAT...'), wx + (x + w - wx) / 2, botY + 8, 1, PALETTE.SWE_GOLD, 'center');
    }
  }

  // Global Top 10 Leaderboard & Cloud Save Account Screen (bilingual EN/ET)
  function updateAndRenderLeaderboard() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    ensureCloudBound();
    const cloud = typeof window !== 'undefined' ? window.__fishCloud : null;
    const signedIn = !!(cloud && cloud.isSignedIn());
    const uid = cloud ? cloud.getUid() : null;
    const cStatus = cloud ? cloud.getStatus() : 'signed_out';
    const lb = cloud ? cloud.getLeaderboardCache() : { rows: [], loading: false, error: 'offline' };
    const rows = lb.rows || [];

    const fishShortName = (fishId) => {
      const sp = PLAYABLE_SPECIES.find(s => s.id === fishId);
      return sp ? fishName(sp).slice(0, 9) : String(fishId || '').toUpperCase().slice(0, 9);
    };

    const doSignOut = () => {
      if (cloud) {
        cloud.signOut().then(() => {
          pushToast({
            kind: 'ach',
            title: L('SIGNED OUT', 'VÄLJA LOGITUD'),
            sub: L('LOCAL SAVE KEPT SAFE', 'KOHALIK SALVESTUS ALLES'),
            color: PALETTE.ICE_BLUE
          });
        });
      }
      window.audio.sfxClick();
    };

    const doRefresh = () => {
      if (cloud) cloud.fetchLeaderboard(true);
      window.audio.sfxClick();
    };

    if (isMobileUI) {
      drawPanel(6, 4, VIEW_W - 12, 20, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L('GLOBAL TOP 10 & CLOUD', 'TOP 10 EDETABEL & PILV'), VIEW_W / 2, 11, 1, PALETTE.SWE_GOLD, 'center');

      // Account status strip
      drawPanel(6, 26, VIEW_W - 12, 22, PALETTE.DARK_NAVY, signedIn ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
      if (signedIn) {
        const tagTxt = saveData.playerTag || L('NO TAG', 'NIMI PUUDUB');
        drawPixelText(ctx, `TAG:${tagTxt}`, 12, 34, 1, PALETTE.SWE_GOLD);
        const tagBtnW = 54;
        const outBtnW = 56;
        const outX = VIEW_W - 10 - outBtnW;
        const tagX = outX - 4 - tagBtnW;
        drawPanel(tagX, 29, tagBtnW, 16, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
        drawPixelText(ctx, L('TAG', 'NIMI'), tagX + tagBtnW / 2, 34, 1, PALETTE.WHITE, 'center');
        registerBtn(tagX, 29, tagBtnW, 16, editPlayerTag);

        drawPanel(outX, 29, outBtnW, 16, PALETTE.ABYSS, PALETTE.ICE_BLUE, PALETTE.BLACK);
        drawPixelText(ctx, L('LOGOUT', 'VÄLJA'), outX + outBtnW / 2, 34, 1, PALETTE.ICE_BLUE, 'center');
        registerBtn(outX, 29, outBtnW, 16, doSignOut);
      } else {
        drawPixelText(ctx, L('SIGN IN TO SYNC & RANK', 'LOGI SISSE EDETABELIKS'), 12, 34, 1, PALETTE.ICE_BLUE);
        const inW = 64;
        const inX = VIEW_W - 10 - inW;
        drawPanel(inX, 29, inW, 16, PALETTE.BLUE, PALETTE.SWE_GOLD, PALETTE.BLACK);
        drawPixelText(ctx, L('SIGN IN', 'LOGI'), inX + inW / 2, 34, 1, PALETTE.WHITE, 'center');
        registerBtn(inX, 29, inW, 16, triggerCloudSignIn);
      }

      // Top 10 List (5 per page on mobile)
      const boxY = 51;
      const boxH = VIEW_H - 82;
      drawPanel(6, boxY, VIEW_W - 12, boxH, PALETTE.ABYSS, PALETTE.ICE_BLUE, PALETTE.BLUE);

      if (lb.loading && rows.length === 0) {
        drawPixelText(ctx, L('LOADING TOP 10...', 'LAEN EDETABELIT...'), VIEW_W / 2, boxY + Math.floor(boxH / 2) - 4, 1, PALETTE.ICE_BLUE, 'center');
      } else if (rows.length === 0) {
        drawPixelText(ctx, L('NO SCORES YET!', 'REKORDEID VEEL POLE!'), VIEW_W / 2, boxY + Math.floor(boxH / 2) - 10, 1, PALETTE.SWE_GOLD, 'center');
        drawPixelText(ctx, L('SIGN IN & FINISH A RUN!', 'LOGI SISSE JA MÄNGI!'), VIEW_W / 2, boxY + Math.floor(boxH / 2) + 4, 1, PALETTE.ICE_BLUE, 'center');
      } else {
        const start = lbPage * 5;
        const slice = rows.slice(start, start + 5);
        const rowStep = Math.max(17, Math.floor((boxH - 12) / 5));
        slice.forEach((r, idx) => {
          const rank = start + idx + 1;
          const ry = boxY + 8 + idx * rowStep;
          const isMe = uid && r.uid === uid;
          const col = isMe ? PALETTE.SWE_GOLD : (rank === 1 ? PALETTE.SWE_GOLD : (idx % 2 === 0 ? PALETTE.WHITE : PALETTE.ICE_BLUE));
          drawPixelText(ctx, `#${rank}`, 12, ry, 1, col);
          drawPixelText(ctx, r.name.slice(0, 10), 34, ry, 1, col);
          drawPixelText(ctx, `${r.bestMass.toFixed(1)}CM`, VIEW_W - 68, ry, 1, col, 'right');
          drawPixelText(ctx, `L${r.level}`, VIEW_W - 14, ry, 1, PALETTE.ICE_BLUE, 'right');
        });
      }

      const botY = VIEW_H - 27;
      const bW = Math.floor((VIEW_W - 20) / 3);
      drawPanel(6, botY, bW, 23, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('BACK', 'TAGASI'), 6 + bW / 2, botY + 8, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, bW, 23, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + bW, botY, bW, 23, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, lbPage === 0 ? '6-10 >' : '< 1-5', 10 + bW + bW / 2, botY + 8, 1, PALETTE.WHITE, 'center');
      registerBtn(10 + bW, botY, bW, 23, () => { lbPage = lbPage === 0 ? 1 : 0; window.audio.sfxClick(); });

      const rX = 14 + bW * 2;
      const rW = VIEW_W - 6 - rX;
      drawPanel(rX, botY, rW, 23, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('REFRESH', 'UUENDA'), rX + rW / 2, botY + 8, 1, PALETTE.WHITE, 'center');
      registerBtn(rX, botY, rW, 23, doRefresh);
      return;
    }

    // Desktop Global Top 10 & Cloud Screen (full arrow-key navigation!)
    const btnCount = signedIn ? 4 : 3;
    if (lbCursor >= btnCount) lbCursor = 0;
    if (consumeKey('ArrowLeft', 'KeyA')) { lbCursor = (lbCursor + btnCount - 1) % btnCount; window.audio.sfxClick(); }
    if (consumeKey('ArrowRight', 'KeyD')) { lbCursor = (lbCursor + 1) % btnCount; window.audio.sfxClick(); }
    if (consumeKey('KeyR')) { doRefresh(); }
    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); return; }
    if (consumeKey('Enter', 'Space')) {
      if (lbCursor === 0) { state = 'title'; window.audio.sfxClick(); return; }
      if (lbCursor === 1) { doRefresh(); }
      else if (lbCursor === 2) {
        if (signedIn) editPlayerTag();
        else triggerCloudSignIn();
      } else if (lbCursor === 3 && signedIn) {
        doSignOut();
      }
    }

    drawPanel(12, 8, 456, 24, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, L('GLOBAL TOP 10 LEADERBOARD & CLOUD SAVE', 'TOP 10 EDETABEL & PILVESALVESTUS'), VIEW_W / 2, 16, 1, PALETTE.SWE_GOLD, 'center');

    // Cloud Account Status Bar
    drawPanel(12, 36, 456, 22, PALETTE.DARK_NAVY, signedIn ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    if (signedIn) {
      const stTxt = cStatus === 'syncing'
        ? L('SYNCING...', 'SÜNKROONIN...')
        : (cStatus === 'error' ? L('SYNC ERR', 'VIGA') : L('SYNCED', 'SÜNKROONIS'));
      const tagDisp = saveData.playerTag || L('NOT SET', 'MÄÄRAMATA');
      drawPixelText(ctx, L(`CLOUD: ${stTxt}   TAG: ${tagDisp}   YOUR BEST: ${saveData.bestMass || 0} CM`, `PILV: ${stTxt}   NIMI: ${tagDisp}   SINU REK: ${saveData.bestMass || 0} CM`), VIEW_W / 2, 44, 1, PALETTE.SWE_GOLD, 'center');
    } else {
      drawPixelText(ctx, L(`CLOUD: OFF   SIGN IN WITH GOOGLE TO SYNC SAVES & JOIN TOP 10`, `PILV: VÄLJAS   LOGI GOOGLE'IGA SISSE SALVESTUSEKS & TOP 10-KS`), VIEW_W / 2, 44, 1, PALETTE.ICE_BLUE, 'center');
    }

    // Leaderboard Table
    drawPanel(12, 62, 456, 166, PALETTE.ABYSS, PALETTE.ICE_BLUE, PALETTE.BLUE);
    drawPixelText(ctx, '#', 26, 70, 1, PALETTE.ICE_BLUE);
    drawPixelText(ctx, L('ARCADE TAG', 'MÄNGIJA'), 56, 70, 1, PALETTE.ICE_BLUE);
    drawPixelText(ctx, L('MAX CM', 'PIKKUS'), 228, 70, 1, PALETTE.ICE_BLUE, 'right');
    drawPixelText(ctx, L('EATEN', 'SÖÖDUD'), 294, 70, 1, PALETTE.ICE_BLUE, 'right');
    drawPixelText(ctx, L('SEA', 'MERI'), 346, 70, 1, PALETTE.ICE_BLUE, 'right');
    drawPixelText(ctx, L('SPECIES', 'KALA'), 454, 70, 1, PALETTE.ICE_BLUE, 'right');
    ctx.fillStyle = PALETTE.BLUE;
    ctx.fillRect(20, 81, 440, 1);

    if (lb.loading && rows.length === 0) {
      drawPixelText(ctx, L('LOADING GLOBAL TOP 10...', 'LAEN EDETABELIT...'), VIEW_W / 2, 140, 1, PALETTE.ICE_BLUE, 'center');
    } else if (rows.length === 0) {
      drawPixelText(ctx, L('NO VERIFIED SCORES YET!', 'KINNITATUD REKORDEID VEEL POLE!'), VIEW_W / 2, 130, 1, PALETTE.SWE_GOLD, 'center');
      drawPixelText(ctx, L('SIGN IN AND COMPLETE A RUN TO CLAIM #1!', 'LOGI SISSE JA LÕPETA MÄNG ET VÕTTA #1 KOHT!'), VIEW_W / 2, 148, 1, PALETTE.ICE_BLUE, 'center');
    } else {
      rows.slice(0, 10).forEach((r, idx) => {
        const ry = 87 + idx * 14;
        const isMe = uid && r.uid === uid;
        if (isMe) {
          ctx.fillStyle = 'rgba(255, 216, 89, 0.14)';
          ctx.fillRect(20, ry - 2, 440, 12);
        }
        const col = isMe ? PALETTE.SWE_GOLD : (idx === 0 ? PALETTE.SWE_GOLD : (idx % 2 === 0 ? PALETTE.WHITE : PALETTE.OFF_WHITE));
        drawPixelText(ctx, `${idx + 1}.`, 26, ry, 1, col);
        drawPixelText(ctx, r.name, 56, ry, 1, col);
        drawPixelText(ctx, `${r.bestMass.toFixed(1)} CM`, 228, ry, 1, col, 'right');
        drawPixelText(ctx, `${r.fishEaten}`, 294, ry, 1, PALETTE.ICE_BLUE, 'right');
        drawPixelText(ctx, `L${r.level}-S${r.stage}`, 346, ry, 1, PALETTE.ICE_BLUE, 'right');
        drawPixelText(ctx, fishShortName(r.fishId), 454, ry, 1, col, 'right');
      });
    }

    // Bottom Navigation Buttons
    const botY = 234;
    if (signedIn) {
      drawPanel(12, botY, 104, 26, lbCursor === 0 ? PALETTE.BLUE : PALETTE.BLACK, lbCursor === 0 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 64, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(12, botY, 104, 26, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(124, botY, 108, 26, lbCursor === 1 ? PALETTE.BLUE : PALETTE.DARK_NAVY, lbCursor === 1 ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('[R] REFRESH', '[R] UUENDA'), 178, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(124, botY, 108, 26, doRefresh);

      drawPanel(240, botY, 114, 26, lbCursor === 2 ? PALETTE.BLUE : PALETTE.DARK_NAVY, lbCursor === 2 ? PALETTE.SWE_GOLD : PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, L('EDIT TAG', 'MUUDA NIME'), 297, botY + 9, 1, PALETTE.SWE_GOLD, 'center');
      registerBtn(240, botY, 114, 26, editPlayerTag);

      drawPanel(362, botY, 106, 26, lbCursor === 3 ? PALETTE.BLUE : PALETTE.BLACK, lbCursor === 3 ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('SIGN OUT', 'LOGI VÄLJA'), 415, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(362, botY, 106, 26, doSignOut);
    } else {
      drawPanel(12, botY, 126, 26, lbCursor === 0 ? PALETTE.BLUE : PALETTE.BLACK, lbCursor === 0 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 75, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(12, botY, 126, 26, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(146, botY, 134, 26, lbCursor === 1 ? PALETTE.BLUE : PALETTE.DARK_NAVY, lbCursor === 1 ? PALETTE.SWE_GOLD : PALETTE.ICE_BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('[R] REFRESH', '[R] UUENDA'), 213, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(146, botY, 134, 26, doRefresh);

      drawPanel(288, botY, 180, 26, lbCursor === 2 ? PALETTE.BLUE : PALETTE.BLUE, lbCursor === 2 ? PALETTE.WHITE : PALETTE.SWE_GOLD, PALETTE.BLACK);
      drawPixelText(ctx, L('GOOGLE SIGN IN', 'GOOGLE SISSELOGIMINE'), 378, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(288, botY, 180, 26, triggerCloudSignIn);
    }
  }

  // Patch Notes / Changelog Screen (bilingual EN/ET, spoiler-free)
  function updateAndRenderChangelog() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const totalPages = PATCH_NOTES.length;
    patchPage = ((patchPage % totalPages) + totalPages) % totalPages;
    const note = PATCH_NOTES[patchPage];
    const noteTitle = isEt() ? note.etTitle : note.title;
    const noteItems = isEt() ? note.etItems : note.items;

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`PATCH NOTES (${patchPage + 1}/${totalPages})`, `UUENDUSED (${patchPage + 1}/${totalPages})`), VIEW_W / 2, 13, 1, PALETTE.SWE_GOLD, 'center');

      const cardH = VIEW_H - 64;
      drawPanel(6, 31, VIEW_W - 12, cardH, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
      const maxHdr = Math.max(24, Math.floor((VIEW_W - 24) / 6));
      const hdrTxt = `${note.version} - ${noteTitle}`.slice(0, maxHdr);
      drawPixelText(ctx, hdrTxt, VIEW_W / 2, 39, 1, PALETTE.SWE_GOLD, 'center');

      const maxLine = Math.max(24, Math.floor((VIEW_W - 28) / 6));
      noteItems.forEach((line, idx) => {
        drawPixelText(ctx, `* ${line}`.slice(0, maxLine), 14, 58 + idx * 20, 1, idx % 2 === 0 ? PALETTE.WHITE : PALETTE.ICE_BLUE);
      });

      const botY = VIEW_H - 29;
      const halfW = Math.floor((VIEW_W - 16) / 2);
      drawPanel(6, botY, halfW, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('BACK', 'TAGASI'), 6 + halfW / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, halfW, 24, () => { state = 'title'; window.audio.sfxClick(); });

      drawPanel(10 + halfW, botY, VIEW_W - 16 - halfW, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('< OLDER', '< VANEM'), 10 + halfW + (VIEW_W - 16 - halfW) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(10 + halfW, botY, VIEW_W - 16 - halfW, 24, () => { patchPage = (patchPage + 1) % totalPages; window.audio.sfxClick(); });
      return;
    }

    // Desktop Patch Notes
    if (consumeKey('ArrowLeft', 'KeyA')) { patchCursor = (patchCursor + 2) % 3; window.audio.sfxClick(); }
    if (consumeKey('ArrowRight', 'KeyD')) { patchCursor = (patchCursor + 1) % 3; window.audio.sfxClick(); }
    if (consumeKey('Enter', 'Space')) {
      if (patchCursor === 0) { state = 'title'; window.audio.sfxClick(); return; }
      if (patchCursor === 1) { patchPage = (patchPage + 1) % totalPages; window.audio.sfxClick(); }
      else { patchPage = (patchPage + totalPages - 1) % totalPages; window.audio.sfxClick(); }
    }
    if (consumeKey('Escape')) { state = 'title'; window.audio.sfxClick(); return; }

    drawPanel(12, 8, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, L(`PATCH NOTES - ${GAME_VERSION} (PG ${patchPage + 1}/${totalPages})`, `UUENDUSTE LOGI - ${GAME_VERSION} (LK ${patchPage + 1}/${totalPages})`), VIEW_W / 2, 17, 1, PALETTE.SWE_GOLD, 'center');

    drawPanel(12, 40, 456, 186, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
    drawPixelText(ctx, `${note.version}`, VIEW_W / 2, 52, 2, PALETTE.SWE_GOLD, 'center', PALETTE.BLUE);
    drawPixelText(ctx, noteTitle, VIEW_W / 2, 74, 1, PALETTE.ICE_BLUE, 'center');

    noteItems.forEach((line, idx) => {
      drawPixelText(ctx, `* ${line}`, 36, 102 + idx * 28, 1, idx % 2 === 0 ? PALETTE.WHITE : PALETTE.OFF_WHITE);
    });

    drawPanel(12, 232, 118, 28, patchCursor === 0 ? PALETTE.BLUE : PALETTE.BLACK, patchCursor === 0 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, L('[ESC] BACK', '[ESC] TAGASI'), 71, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(12, 232, 118, 28, () => { state = 'title'; window.audio.sfxClick(); });

    drawPanel(138, 232, 160, 28, patchCursor === 1 ? PALETTE.BLUE : PALETTE.DARK_NAVY, patchCursor === 1 ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L('< OLDER', '< VANEM'), 218, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(138, 232, 160, 28, () => { patchCursor = 1; patchPage = (patchPage + 1) % totalPages; window.audio.sfxClick(); });

    drawPanel(306, 232, 162, 28, patchCursor === 2 ? PALETTE.BLUE : PALETTE.DARK_NAVY, patchCursor === 2 ? PALETTE.SWE_GOLD : PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L('NEWER >', 'UUEM >'), 387, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(306, 232, 162, 28, () => { patchCursor = 2; patchPage = (patchPage + totalPages - 1) % totalPages; window.audio.sfxClick(); });
  }

  // First-Run & On-Demand Interactive Tutorial Screen (spoiler-free, bilingual EN/ET)
  function updateAndRenderTutorial() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const finishTutorial = () => {
      if (!saveData.tutorialSeen) {
        saveData.tutorialSeen = true;
        writeSave();
        track('tutorial_complete', { first_time: true });
      }
      state = tutorialReturn || 'title';
      window.audio.sfxSelect();
    };

    const anim = Math.floor(animClock * 5) % 2;
    const pearlIcon = getSpriteCanvas('ui_pearl', UI_SPRITES.pearl);
    const trophyIcon = getSpriteCanvas('ui_trophy', UI_SPRITES.trophy);

    if (isMobileUI) {
      tutorialPage = tutorialPage % 2;
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, L(`HOW TO PLAY (${tutorialPage + 1}/2)`, `KUIDAS MÄNGIDA (${tutorialPage + 1}/2)`), VIEW_W / 2, 13, 1, PALETTE.SWE_GOLD, 'center');

      const cw = VIEW_W - 12;
      const ch = 56;
      const maxC = Math.max(24, Math.floor((cw - 62) / 6));
      if (tutorialPage === 0) {
        // Card 1: Eat & Grow
        drawPanel(6, 31, cw, ch, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
        drawFishEntity('herring', 28, 53, 28, 1, anim);
        drawFishEntity('sprat', 48, 67, 14, -1, anim);
        drawPixelText(ctx, L('1. EAT & GROW', '1. SÖÖ & KASVA'), 58, 39, 1, PALETTE.SWE_GOLD);
        drawPixelText(ctx, L('EAT SMALLER FISH TO GROW', 'SÖÖ VÄIKSEMAID KALU').slice(0, maxC), 58, 54, 1, PALETTE.WHITE);
        drawPixelText(ctx, L('FILL TOP BAR TO CLEAR STAGE', 'TÄIDA RIBA ETAPI LÄBIMISEKS').slice(0, maxC), 58, 68, 1, PALETTE.ICE_BLUE);

        // Card 2: Dash & Hide
        drawPanel(6, 93, cw, ch, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
        drawFishEntity('mackerel', 34, 121, 30, 1, anim);
        ctx.fillStyle = PALETTE.ICE_BLUE;
        ctx.fillRect(14, 117, 3, 3);
        ctx.fillRect(10, 124, 2, 2);
        drawPixelText(ctx, L('2. DASH & HIDE', '2. SÖÖSTA & PEITU'), 58, 101, 1, PALETTE.SWE_GOLD);
        drawPixelText(ctx, L('JOYSTICK + DASH TO BURST', 'JUHTKANG + SÖÖST HÜPPEKS').slice(0, maxC), 58, 116, 1, PALETTE.WHITE);
        drawPixelText(ctx, L('HIDE IN KELP & WRECKS', 'PEITU VETIKATES & VRAKKIDES').slice(0, maxC), 58, 130, 1, PALETTE.ICE_BLUE);
      } else {
        // Card 3: Tail-Bite Predators
        drawPanel(6, 31, cw, ch, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLUE);
        drawFishEntity('pike', 32, 59, 34, 1, anim);
        drawPixelText(ctx, '*', 14, 55, 1, PALETTE.SWE_GOLD);
        drawPixelText(ctx, L('3. TAIL-BITE FOES', '3. SABAHAMMUSTUS'), 58, 39, 1, PALETTE.SWE_GOLD);
        drawPixelText(ctx, L('DASH INTO A BIGGER TAIL!', 'SÖÖSTA SUUREMA KALA SABASSE!').slice(0, maxC), 58, 54, 1, PALETTE.WHITE);
        drawPixelText(ctx, L('STUNS PREDATORS & BOSSES', 'UIMASTAB KISKJAID & BOSSE').slice(0, maxC), 58, 68, 1, PALETTE.ICE_BLUE);

        // Card 4: Pearls & Unlocks
        drawPanel(6, 93, cw, ch, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
        ctx.drawImage(pearlIcon, 20, 115);
        ctx.drawImage(trophyIcon, 36, 115);
        drawPixelText(ctx, L('4. PEARLS & UNLOCKS', '4. PÄRLID & AVAMISED'), 58, 101, 1, PALETTE.SWE_GOLD);
        drawPixelText(ctx, L('SPEND PEARLS IN SHRINE', 'OSTA PÜHAMUS PÜSIVÕIMEID').slice(0, maxC), 58, 116, 1, PALETTE.WHITE);
        drawPixelText(ctx, L('EAT FISH TO UNLOCK SPECIES', 'SÖÖ KALU UUTE LIIKIDE JAOKS').slice(0, maxC), 58, 130, 1, PALETTE.ICE_BLUE);
      }

      const botY = VIEW_H - 29;
      const halfW = Math.floor((VIEW_W - 16) / 2);
      drawPanel(6, botY, halfW, 24, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, tutorialPage === 0 ? L('SKIP', 'JÄTA VAHELE') : L('< PREV', '< TAGASI'), 6 + halfW / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(6, botY, halfW, 24, () => {
        if (tutorialPage === 0) finishTutorial();
        else { tutorialPage = 0; window.audio.sfxClick(); }
      });

      drawPanel(10 + halfW, botY, VIEW_W - 16 - halfW, 24, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      const nextMobLbl = tutorialPage === 0
        ? L('NEXT >', 'EDASI >')
        : (tutorialReturn === 'map' ? L('PLAY!', 'MÄNGI!') : L('DONE', 'VALMIS'));
      drawPixelText(ctx, nextMobLbl, 10 + halfW + (VIEW_W - 16 - halfW) / 2, botY + 9, 1, PALETTE.WHITE, 'center');
      registerBtn(10 + halfW, botY, VIEW_W - 16 - halfW, 24, () => {
        if (tutorialPage === 0) { tutorialPage = 1; window.audio.sfxClick(); }
        else finishTutorial();
      });
      return;
    }

    // Desktop 4-Card Visual Tutorial
    if (consumeKey('Escape', 'Space', 'Enter')) { finishTutorial(); return; }

    drawPanel(12, 8, 456, 26, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(ctx, L('HOW TO PLAY - FISH GAME', 'KUIDAS MÄNGIDA - KALAMÄNG'), VIEW_W / 2, 17, 1, PALETTE.SWE_GOLD, 'center');

    // Card 1: Eat & Grow
    drawPanel(12, 40, 224, 88, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
    drawFishEntity('herring', 42, 60, 28, 1, anim);
    drawFishEntity('sprat', 66, 63, 14, -1, anim);
    drawPixelText(ctx, L('1. EAT & GROW', '1. SÖÖ & KASVA'), 84, 56, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, L('EAT SMALLER FISH TO GROW BIGGER', 'SÖÖ VÄIKSEMAID KALU, ET KASVADA'), 124, 84, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L('FILL TOP BAR TO CLEAR STAGES', 'TÄIDA ÜLARIBA ETAPI LÄBIMISEKS'), 124, 100, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, L('CONQUER 3 SEAS IN ORDER!', 'ALISTA 3 MERD JÄRJEST!'), 124, 114, 1, PALETTE.SILVER, 'center');

    // Card 2: Dash & Hide
    drawPanel(244, 40, 224, 88, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
    drawFishEntity('mackerel', 284, 60, 30, 1, anim);
    ctx.fillStyle = PALETTE.ICE_BLUE;
    ctx.fillRect(260, 57, 3, 3);
    ctx.fillRect(255, 63, 2, 2);
    drawPixelText(ctx, L('2. DASH & HIDE', '2. SÖÖSTA & PEITU'), 312, 56, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, L('WASD / ARROWS + SPACE TO DASH', 'WASD / NOOLED + TÜHIK SÖÖSTUKS'), 356, 84, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L('DASH LEAVES BLINDING BUBBLES', 'SÖÖST JÄTAB PIMESTAVAD MULLID'), 356, 100, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, L('HIDE IN KELP & SUNKEN WRECKS', 'PEITU VETIKATES & VRAKKIDES'), 356, 114, 1, PALETTE.MOSS_GREEN, 'center');

    // Card 3: Tail-Bite Predators
    drawPanel(12, 134, 224, 88, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLUE);
    drawFishEntity('pike', 50, 155, 36, 1, anim);
    drawPixelText(ctx, '*', 26, 151, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, L('3. TAIL-BITE FOES', '3. SABAHAMMUSTUS'), 84, 151, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, L('DASH INTO A BIGGER FISH TAIL!', 'SÖÖSTA SUUREMA KALA SABASSE!'), 124, 178, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L('STUNS & HURTS FOES & BOSSES', 'UIMASTAB KISKJAID & BOSSE'), 124, 194, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, L('OUTGROW BOSSES TO GULP WHOLE!', 'ÜLEKASVANULT NEELA BOSS TERVELT!'), 124, 208, 1, PALETTE.SWE_GOLD, 'center');

    // Card 4: Pearls & Controls
    drawPanel(244, 134, 224, 88, PALETTE.DARK_NAVY, PALETTE.ICE_BLUE, PALETTE.BLUE);
    ctx.drawImage(pearlIcon, 264, 151);
    ctx.drawImage(trophyIcon, 282, 151);
    drawPixelText(ctx, L('4. PEARLS & UNLOCKS', '4. PÄRLID & AVAMISED'), 302, 151, 1, PALETTE.SWE_GOLD);
    drawPixelText(ctx, L('PEARLS BUY SHRINE UPGRADES', 'PÄRLID OSTAVAD PÜSIVÕIMEID'), 356, 178, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L('EAT SPECIES TO UNLOCK NEW FISH', 'SÖÖ KALU UUTE LIIKIDE AVAMISEKS'), 356, 194, 1, PALETTE.ICE_BLUE, 'center');
    drawPixelText(ctx, L('[TAB] MAP [ESC/P] PAUSE [L] LANG', '[TAB] KAART [ESC/P] PAUS [L] KEEL'), 356, 208, 1, PALETTE.SILVER, 'center');

    const ctaTxt = tutorialReturn === 'map'
      ? L('[SPACE / ENTER] START SWIMMING!', '[TÜHIK / ENTER] ALUSTA UJUMIST!')
      : L('[SPACE / ESC] BACK TO MENU', '[TÜHIK / ESC] TAGASI MENÜÜSSE');
    drawPanel(100, 232, 280, 28, PALETTE.BLUE, PALETTE.SWE_GOLD, PALETTE.BLACK);
    drawPixelText(ctx, ctaTxt, VIEW_W / 2, 242, 1, PALETTE.WHITE, 'center');
    registerBtn(100, 232, 280, 28, finishTutorial);
  }

  // Reaalajas hüpikteade uue kala, värvipaleti või saavutuse avamisel!
  function renderToast() {
    if (!activeToast) return;
    const t = activeToast;
    const tw = isMobileUI ? Math.min(230, VIEW_W - 16) : 254;
    const th = 30;
    const tx = Math.round((VIEW_W - tw) / 2);
    const ty = isMobileUI
      ? (state === 'playing' && (run.bannerTimer > 0 || run.endTransition) ? 72 : 28)
      : (state === 'playing' ? (VIEW_H - th - 10) : 6);

    drawPanel(tx, ty, tw, th, PALETTE.BLACK, t.color || PALETTE.SWE_GOLD, PALETTE.BLUE);
    if (t.kind === 'fish' && t.sprite) {
      drawFishEntity(t.sprite, tx + 22, ty + 15, 24, 1, Math.floor(animClock * 6) % 2);
    } else if (t.kind === 'palette' && t.swatches) {
      drawPaletteSwatch(ctx, t.swatches, tx + 10, ty + 9, 22, 12);
    } else {
      const trophyIcon = getSpriteCanvas('ui_trophy', UI_SPRITES.trophy);
      ctx.drawImage(trophyIcon, tx + 14, ty + 11);
    }
    const textCX = tx + Math.round((tw + 32) / 2);
    drawPixelText(ctx, t.title, textCX, ty + 6, 1, t.color || PALETTE.SWE_GOLD, 'center');
    drawPixelText(ctx, t.sub, textCX, ty + 18, 1, PALETTE.WHITE, 'center');
  }

  // Etappidevaheline mutatsiooni valik (100% eesti keeles)
  function updateAndRenderDraft() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.ABYSS;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const level = getCurrentLevel();
    const stages = level.stages;
    const isNextLevel = (run.stageIndex || 0) + 1 >= stages.length;

    const pickMutation = (idx) => {
      const mut = draftChoices[idx];
      mut.apply(run, players);
      window.audio.sfxUpgrade();
      const curZone = getCurrentZone();
      openRouteMap((run.stageIndex || 0) + 1, curZone.next && curZone.next.length ? curZone.next : [0]);
    };

    if (isMobileUI) {
      drawPanel(6, 5, VIEW_W - 12, 22, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(
        ctx,
        isNextLevel
          ? L(`LVL ${level.index + 1} CLEAR! PICK MUTATION`, `TASE ${level.index + 1} LÄBITUD! VALI MUTATSIOON`)
          : L(`L${level.index + 1} STAGE ${(run.stageIndex || 0) + 1}/${stages.length} CLEAR!`, `T${level.index + 1} ETAPP ${(run.stageIndex || 0) + 1}/${stages.length} LÄBITUD!`),
        VIEW_W / 2,
        13,
        1,
        PALETTE.WHITE,
        'center'
      );

      const areaY = 32;
      const areaH = VIEW_H - 38;
      const cw = Math.floor((VIEW_W - 20) / 3);

      draftChoices.forEach((mut, idx) => {
        const cx = 6 + idx * (cw + 4);
        const cy = areaY;
        drawPanel(cx, cy, cw, areaH, PALETTE.DARK_NAVY, PALETTE.SWE_GOLD, PALETTE.BLUE);
        const maxTitleC = Math.max(10, Math.floor((cw - 8) / 6));
        drawPixelText(ctx, mutName(mut).slice(0, maxTitleC), cx + cw / 2, cy + 12, 1, PALETTE.SWE_GOLD, 'center');
        drawWrappedText(mutDesc(mut), cx + cw / 2, cy + 34, Math.max(10, Math.floor((cw - 10) / 6)), 12, PALETTE.WHITE);
        drawPixelText(ctx, L('TAP', 'PUUDUTA'), cx + cw / 2, cy + areaH - 16, 1, PALETTE.ICE_BLUE, 'center');
        registerBtn(cx, cy, cw, areaH, () => { pickMutation(idx); });
      });
      return;
    }

    // Desktop Mutation Draft
    drawPanel(30, 14, 420, 34, PALETTE.BLACK, PALETTE.WHITE, PALETTE.BLUE);
    drawPixelText(
      ctx,
      isNextLevel
        ? L(`LEVEL ${level.index + 1} CLEAR! PICK A MUTATION`, `TASE ${level.index + 1} LÄBITUD! VALI MUTATSIOON`)
        : L(`LEVEL ${level.index + 1} - STAGE ${(run.stageIndex || 0) + 1}/${stages.length} CLEAR!`, `TASE ${level.index + 1} - ETAPP ${(run.stageIndex || 0) + 1}/${stages.length} LÄBITUD!`),
      VIEW_W / 2,
      22,
      1,
      PALETTE.WHITE,
      'center'
    );
    const nextLvlObj = LEVELS[(level.index + 1) % LEVELS.length];
    drawPixelText(
      ctx,
      isNextLevel
        ? L(`NEXT UP: LEVEL ${nextLvlObj.index + 1} - ${lvlName(nextLvlObj)}!`, `JÄRGMISEKS: TASE ${nextLvlObj.index + 1} - ${lvlName(nextLvlObj)}!`)
        : L('NEXT UP: CHOOSE YOUR ROUTE ON THE MAP', 'JÄRGMISEKS: VALI TEEKOND KAARDIL'),
      VIEW_W / 2,
      35,
      1,
      PALETTE.ICE_BLUE,
      'center'
    );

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
      drawPixelText(ctx, L(`[CHOICE ${idx + 1}]`, `[VALIK ${idx + 1}]`), cx + cw / 2, cy + 14, 1, PALETTE.ICE_BLUE, 'center');
      drawPixelText(ctx, mutName(mut), cx + cw / 2, cy + 40, 1, PALETTE.SWE_GOLD, 'center');
      drawWrappedText(mutDesc(mut), cx + cw / 2, cy + 72, 18, 12, PALETTE.OFF_WHITE);

      drawPixelText(ctx, sel ? L('> PICK <', '> VALI <') : L('CLICK', 'KLÕPSA'), cx + cw / 2, cy + 138, 1, PALETTE.WHITE, 'center');
      registerBtn(cx, cy, cw, ch, () => {
        draftCursor = idx;
        pickMutation(idx);
      });
    });

    if (consumeKey('Digit1')) pickMutation(0);
    if (consumeKey('Digit2')) pickMutation(1);
    if (consumeKey('Digit3')) pickMutation(2);
  }

  // Taseme läbimise ekraan (Tase 1 -> Tase 2 Jäämeri -> Tase 3 Avamere Süvik)
  function updateAndRenderLevelClear() {
    uiButtons = [];
    ctx.fillStyle = PALETTE.BLACK;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const curLvl = getCurrentLevel();
    const nextLvl = LEVELS[Math.min(LEVELS.length - 1, curLvl.index + 1)];
    const nextBossSpec = WILD_SPECIES.find(s => s.id === nextLvl.bossId);
    const nextBossKnown = isBossSeen(nextLvl.bossId);

    if (isMobileUI) {
      drawPanel(8, 6, VIEW_W - 16, VIEW_H - 12, PALETTE.ABYSS, PALETTE.SWE_GOLD, PALETTE.BLUE);
      drawPixelText(ctx, L(`LEVEL ${curLvl.index + 1} CLEAR!`, `TASE ${curLvl.index + 1} LÄBITUD!`), VIEW_W / 2, 13, 2, PALETTE.SWE_GOLD, 'center', PALETTE.BLUE);
      drawPixelText(ctx, L(`${lvlBoss(curLvl)} DEFEATED! (+${curLvl.bossClearPearls} PEARLS)`, `${lvlBoss(curLvl)} ALISTATUD! (+${curLvl.bossClearPearls} PÄRLIT)`), VIEW_W / 2, 34, 1, PALETTE.WHITE, 'center');

      if (nextBossKnown && nextBossSpec) {
        drawFishEntity(nextBossSpec.sprite, VIEW_W / 2, 74, 58, 1, Math.floor(animClock * 6) % 2);
      } else {
        drawPixelText(ctx, '???', VIEW_W / 2, 66, 2, PALETTE.BLUE, 'center');
      }
      drawPixelText(ctx, L(`NEXT: LEVEL ${nextLvl.index + 1} - ${lvlName(nextLvl)}`, `JÄRGMINE: TASE ${nextLvl.index + 1} - ${lvlName(nextLvl)}`), VIEW_W / 2, 104, 1, PALETTE.ICE_BLUE, 'center');
      drawPixelText(ctx, nextBossKnown ? L(`NEW BOSS: ${lvlBoss(nextLvl)}`, `UUS BOSS: ${lvlBoss(nextLvl)}`) : L('UNKNOWN BOSS AWAITS: ???', 'OOTAB TUNDMATU BOSS: ???'), VIEW_W / 2, 118, 1, PALETTE.CORAL, 'center');

      const bw = Math.min(250, VIEW_W - 32);
      const bx = Math.round((VIEW_W - bw) / 2);
      drawPanel(bx, VIEW_H - 38, bw, 26, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L(`ON TO LEVEL ${nextLvl.index + 1} >`, `EDASI ${nextLvl.index + 1}. TASEMELE >`), VIEW_W / 2, VIEW_H - 29, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, VIEW_H - 38, bw, 26, () => { openDraftScreen(); });
      return;
    }

    // Desktop Level Clear
    drawPanel(46, 18, 388, 234, PALETTE.ABYSS, PALETTE.SWE_GOLD, PALETTE.BLUE);

    drawPixelText(ctx, L(`LEVEL ${curLvl.index + 1}/3 CLEAR!`, `TASE ${curLvl.index + 1}/3 LÄBITUD!`), VIEW_W / 2, 30, 2, PALETTE.SWE_GOLD, 'center', PALETTE.BLUE);
    drawPixelText(ctx, L(`DEFEATED BOSS: ${lvlBoss(curLvl)} (+${curLvl.bossClearPearls} PEARLS)`, `ALISTASID BOSSI: ${lvlBoss(curLvl)} (+${curLvl.bossClearPearls} PÄRLIT)`), VIEW_W / 2, 54, 1, PALETTE.WHITE, 'center');

    drawPanel(74, 72, 332, 118, '#071321', PALETTE.ICE_BLUE, PALETTE.DARK_NAVY);
    drawPixelText(ctx, L(`NEXT LEVEL ${nextLvl.index + 1}/3: ${lvlName(nextLvl)}`, `JÄRGMINE TASE ${nextLvl.index + 1}/3: ${lvlName(nextLvl)}`), VIEW_W / 2, 82, 1, PALETTE.SWE_GOLD, 'center');
    drawPixelText(ctx, lvlSub(nextLvl), VIEW_W / 2, 96, 1, PALETTE.ICE_BLUE, 'center');

    if (nextBossKnown && nextBossSpec) {
      drawFishEntity(nextBossSpec.sprite, VIEW_W / 2, 134, 74, 1, Math.floor(animClock * 6) % 2);
    } else {
      drawPanel(VIEW_W / 2 - 48, 114, 96, 40, PALETTE.BLACK, PALETTE.BLUE, PALETTE.DARK_NAVY);
      drawPixelText(ctx, '???', VIEW_W / 2, 127, 2, PALETTE.ICE_BLUE, 'center');
    }
    drawPixelText(ctx, nextBossKnown ? L(`NEW BOSS AWAITS: ${lvlBoss(nextLvl)}`, `OOTAB UUS BOSS: ${lvlBoss(nextLvl)}`) : L('UNKNOWN APEX AWAITS: ???', 'OOTAB TUNDMATU TIPPKISKJA: ???'), VIEW_W / 2, 168, 1, PALETTE.CORAL, 'center');

    drawPanel(74, 202, 332, 32, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
    drawPixelText(ctx, L(`[SPACE / ENTER] PICK MUTATION & LEVEL ${nextLvl.index + 1}!`, `[TÜHIK / ENTER] VALI MUTATSIOON & EDASI ${nextLvl.index + 1}. TASEMELE!`), VIEW_W / 2, 214, 1, PALETTE.WHITE, 'center');
    registerBtn(74, 202, 332, 32, () => { openDraftScreen(); });
    if (consumeKey('Space', 'Enter')) { openDraftScreen(); }
  }

  // Mängu lõpu ja võidu ekraan (100% eesti keeles)
  function updateAndRenderEndScreen(isVictory) {
    uiButtons = [];
    ctx.fillStyle = PALETTE.BLACK;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const maxPlayerSize = Math.round(Math.max(...players.map(p => p.size)));
    const level = getCurrentLevel();

    if (isMobileUI) {
      drawPanel(8, 6, VIEW_W - 16, VIEW_H - 12, PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);
      drawPixelText(ctx, isVictory ? L('VICTORY! SEA RULER!', 'VÕIT! MERE VALITSEJA!') : L('GAME OVER!', 'MÄNG LÄBI!'), VIEW_W / 2, 14, 2, isVictory ? PALETTE.SWE_GOLD : PALETTE.WHITE, 'center', PALETTE.BLUE);

      const mobStatLine = run.isEndless
        ? L(`ENDLESS+ ${formatMMSS(run.endlessTime)}  FISH: ${run.fishEaten}`, `LÕPMATU+ ${formatMMSS(run.endlessTime)}  KALU: ${run.fishEaten}`)
        : L(`LVL: ${level.index + 1}/3  STG: ${(run.stageIndex || 0) + 1}/5  FISH: ${run.fishEaten}`, `TASE: ${level.index + 1}/3  ETAPP: ${(run.stageIndex || 0) + 1}/5  KALU: ${run.fishEaten}`);
      drawPixelText(ctx, mobStatLine, VIEW_W / 2, 46, 1, PALETTE.WHITE, 'center');
      drawPixelText(ctx, L(`SIZE: ${maxPlayerSize} CM   PEARLS: +${run.pearlsEarned} (BANK: ${saveData.pearls})`, `SUURUS: ${maxPlayerSize} CM   PÄRLID: +${run.pearlsEarned} (PANK: ${saveData.pearls})`), VIEW_W / 2, 62, 1, PALETTE.SWE_GOLD, 'center');

      const bw = Math.min(260, VIEW_W - 32);
      const bx = Math.round((VIEW_W - bw) / 2);
      drawPanel(bx, 86, bw, 28, PALETTE.BLUE, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, isVictory ? L('ENTER ENDLESS DEEP+', 'LÕPMATU SÜGAVIK+') : L('OPEN SHRINE', 'AVA PÜHAMU'), VIEW_W / 2, 96, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, 86, bw, 28, () => {
        if (isVictory) { window.audio.sfxSelect(); startEndlessStage(); }
        else { shrinePage = 0; state = 'shrine'; window.audio.sfxSelect(); }
      });

      const half = Math.floor((bw - 8) / 2);
      drawPanel(bx, 122, half, 26, PALETTE.DARK_NAVY, PALETTE.WHITE, PALETTE.BLACK);
      drawPixelText(ctx, L('RETRY', 'UUESTI'), bx + half / 2, 131, 1, PALETTE.WHITE, 'center');
      registerBtn(bx, 122, half, 26, () => { window.audio.sfxSelect(); startNewRun(); });

      drawPanel(bx + half + 8, 122, bw - half - 8, 26, PALETTE.BLACK, PALETTE.BLUE, PALETTE.BLACK);
      drawPixelText(ctx, L('MAIN MENU', 'PEAMENÜÜ'), bx + half + 8 + (bw - half - 8) / 2, 131, 1, PALETTE.WHITE, 'center');
      registerBtn(bx + half + 8, 122, bw - half - 8, 26, () => { state = 'title'; window.audio.sfxClick(); });
      return;
    }

    // Desktop End Screen (arrow-key navigation across all 3 buttons!)
    if (consumeKey('ArrowDown', 'KeyS')) {
      endCursor = endCursor === 0 ? 1 : 0;
      window.audio.sfxClick();
    } else if (consumeKey('ArrowUp', 'KeyW')) {
      endCursor = endCursor === 0 ? 1 : 0;
      window.audio.sfxClick();
    } else if (consumeKey('ArrowLeft', 'KeyA')) {
      endCursor = endCursor === 2 ? 1 : (endCursor === 1 ? 2 : 1);
      window.audio.sfxClick();
    } else if (consumeKey('ArrowRight', 'KeyD')) {
      endCursor = endCursor === 1 ? 2 : (endCursor === 2 ? 1 : 2);
      window.audio.sfxClick();
    }

    drawPanel(56, 22, 368, 226, PALETTE.ABYSS, PALETTE.WHITE, PALETTE.BLUE);

    drawPixelText(ctx, isVictory ? L('VICTORY! RULER OF 3 SEAS!', 'VÕIT! 3 MERE VALITSEJA!') : L('FALLEN IN THE DEEP', 'LANGESID SÜGAVIKUS'), VIEW_W / 2, 36, 2, isVictory ? PALETTE.SWE_GOLD : PALETTE.WHITE, 'center', PALETTE.BLUE);
    drawPixelText(ctx, isVictory ? L('YOU DEFEATED STURGEON, GREY SEAL & SWORDFISH!', 'ALISTASID HIIDTUURA, HALLHÜLGE JA MÕÕKKALA!') : L('YOUR PEARLS ARE SAFE IN THE SHRINE!', 'SINU PÄRLID ON PÜHAMUS ALLES!'), VIEW_W / 2, 62, 1, PALETTE.ICE_BLUE, 'center');

    const deskStageLine = run.isEndless
      ? L(`ENDLESS DEEP+ - SURVIVED ${formatMMSS(run.endlessTime)} (TIER ${1 + Math.floor((run.endlessTime || 0) / 35)})`, `LÕPMATU SÜGAVIK+ - ELASID ${formatMMSS(run.endlessTime)} (TASE ${1 + Math.floor((run.endlessTime || 0) / 35)})`)
      : L(`LEVEL ${level.index + 1}/3 (${lvlName(level)}) - STAGE ${(run.stageIndex || 0) + 1}/5`, `TASE ${level.index + 1}/3 (${lvlName(level)}) - ETAPP ${(run.stageIndex || 0) + 1}/5`);
    drawPixelText(ctx, deskStageLine, VIEW_W / 2, 88, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L(`FISH EATEN: ${run.fishEaten}`, `SÖÖDUD KALU: ${run.fishEaten}`), VIEW_W / 2, 104, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L(`MAX LENGTH: ${maxPlayerSize} CM`, `SUURIM PIKKUS: ${maxPlayerSize} CM`), VIEW_W / 2, 120, 1, PALETTE.WHITE, 'center');
    drawPixelText(ctx, L(`PEARLS EARNED: +${run.pearlsEarned} (BANK: ${saveData.pearls})`, `TEENITUD PÄRLID: +${run.pearlsEarned} (PANK: ${saveData.pearls})`), VIEW_W / 2, 136, 1, PALETTE.SWE_GOLD, 'center');

    const doPrimaryEnd = () => {
      endCursor = 0;
      if (isVictory) { window.audio.sfxSelect(); startEndlessStage(); }
      else { state = 'shrine'; window.audio.sfxSelect(); }
    };
    const doRetryEnd = () => {
      endCursor = 0;
      window.audio.sfxSelect();
      startNewRun();
    };
    const doMenuEnd = () => {
      endCursor = 0;
      state = 'title';
      window.audio.sfxClick();
    };

    const pLbl = isVictory
      ? L('CONTINUE TO ENDLESS DEEP+', 'JÄTKA LÕPUTUSSE SÜGAVIKKU+')
      : L('VISIT THE PEARL SHRINE', 'KÜLASTA HÕBEVALGET PÜHAMUT');
    drawPanel(82, 162, 316, 24, endCursor === 0 ? PALETTE.BLUE : PALETTE.DARK_NAVY, endCursor === 0 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, endCursor === 0 ? `> ${pLbl} <` : pLbl, VIEW_W / 2, 171, 1, PALETTE.WHITE, 'center');
    registerBtn(82, 162, 316, 24, doPrimaryEnd);

    const retryLbl = L('[R] TRY AGAIN', '[R] UUS KATSE');
    drawPanel(82, 194, 152, 24, endCursor === 1 ? PALETTE.BLUE : PALETTE.BLACK, endCursor === 1 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, endCursor === 1 ? `> ${retryLbl} <` : retryLbl, 158, 203, 1, PALETTE.WHITE, 'center');
    registerBtn(82, 194, 152, 24, doRetryEnd);

    const menuLbl = L('[ESC] MAIN MENU', '[ESC] PEAMENÜÜ');
    drawPanel(246, 194, 152, 24, endCursor === 2 ? PALETTE.BLUE : PALETTE.BLACK, endCursor === 2 ? PALETTE.SWE_GOLD : PALETTE.BLUE, PALETTE.BLACK);
    drawPixelText(ctx, endCursor === 2 ? `> ${menuLbl} <` : menuLbl, 322, 203, 1, PALETTE.WHITE, 'center');
    registerBtn(246, 194, 152, 24, doMenuEnd);

    if (consumeKey('Space', 'Enter')) {
      if (endCursor === 0) doPrimaryEnd();
      else if (endCursor === 1) doRetryEnd();
      else doMenuEnd();
      return;
    }
    if (consumeKey('KeyR')) { doRetryEnd(); return; }
    if (consumeKey('Escape')) { doMenuEnd(); return; }
  }

  syncViewport();

  // Main Frame Loop
  let lastTime = null;
  function frame(now) {
    ensureCloudBound();
    ensureMPBound();
    const dt = lastTime === null ? 0 : Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
    lastTime = now;
    animClock += dt;
    updateToasts(dt);

    if (state === 'playing') {
      updatePlaying(dt);
      renderPlaying();
    } else if (state === 'title') {
      updateAndRenderTitle();
    } else if (state === 'lobby') {
      updateAndRenderLobby();
    } else if (state === 'mp_lobby') {
      updateAndRenderMPLobby();
    } else if (state === 'mp_wait') {
      updateAndRenderMPWait();
    } else if (state === 'mp_results') {
      updateAndRenderMPResults();
    } else if (state === 'shrine') {
      updateAndRenderShrine();
    } else if (state === 'codex') {
      updateAndRenderCodex();
    } else if (state === 'achievements') {
      updateAndRenderAchievements();
    } else if (state === 'leaderboard') {
      updateAndRenderLeaderboard();
    } else if (state === 'changelog') {
      updateAndRenderChangelog();
    } else if (state === 'tutorial') {
      updateAndRenderTutorial();
    } else if (state === 'map') {
      updateAndRenderMap();
    } else if (state === 'draft') {
      updateAndRenderDraft();
    } else if (state === 'levelclear') {
      updateAndRenderLevelClear();
    } else if (state === 'gameover') {
      updateAndRenderEndScreen(false);
    } else if (state === 'victory') {
      updateAndRenderEndScreen(true);
    }

    renderToast();

    if (mouse.clicked && (state !== 'playing' || isPaused)) {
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
