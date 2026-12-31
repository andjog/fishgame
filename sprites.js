// KALAMÄNG — Detailed Pixel Art, Ocean Palettes, Unlockable Fish & 5x7 Pixel Font

// Ocean Pixel Palette
const PALETTE = {
  BLACK:       '#000000',
  ABYSS:       '#050B14',
  DARK_NAVY:   '#001D38',
  DEEP_BLUE:   '#003B73',
  BLUE:        '#0072CE',
  BRIGHT_BLUE: '#2A9DF4',
  ICE_BLUE:    '#8AC8FF',
  SILVER:      '#BACCE0',
  OFF_WHITE:   '#E6F2FF',
  WHITE:       '#FFFFFF',

  FIN_BLUE:    '#003580',
  SWE_TEAL:    '#006AA7',
  SWE_GOLD:    '#FECC02',
  AMBER:       '#D98200',
  LTU_GREEN:   '#006A44',
  MOSS_GREEN:  '#3B945E',
  LAT_CARMINE: '#9E3039',
  CRIMSON:     '#DC143C',
  CORAL:       '#FF6B6B',
  UMBER:       '#4A3222',
  SAND:        '#C8A165',
  SEAL_GREY:   '#78899B',
  SEAL_DARK:   '#3D4B5A',
  MAGMA:       '#FF7A1A'
};

// Expanded Pixel Sprite Color Key Map
const SPRITE_COLORS = {
  '.': null,
  'K': PALETTE.BLACK,
  'N': PALETTE.DARK_NAVY,
  'D': PALETTE.DEEP_BLUE,
  'B': PALETTE.BLUE,
  'L': PALETTE.BRIGHT_BLUE,
  'I': PALETTE.ICE_BLUE,
  'S': PALETTE.SILVER,
  'W': PALETTE.WHITE,
  'F': PALETTE.FIN_BLUE,
  'C': PALETTE.SWE_TEAL,
  'Y': PALETTE.SWE_GOLD,
  'A': PALETTE.AMBER,
  'G': PALETTE.LTU_GREEN,
  'E': PALETTE.MOSS_GREEN,
  'M': PALETTE.LAT_CARMINE,
  'R': PALETTE.CRIMSON,
  'P': PALETTE.CORAL,
  'U': PALETTE.UMBER,
  'T': PALETTE.SAND,
  'H': PALETTE.SEAL_GREY,
  'Z': PALETTE.SEAL_DARK,
  'O': PALETTE.MAGMA
};

// Rarity tiers for unlockable playable fish & ocean color palettes
const RARITY_INFO = {
  starter:  { label: 'STARTER',  etLabel: 'ALGKALA',    color: '#BACCE0' },
  default:  { label: 'DEFAULT',  etLabel: 'VAIKIMISI',  color: '#BACCE0' },
  common:   { label: 'COMMON',   etLabel: 'HARILIK',    color: '#8AC8FF' },
  uncommon: { label: 'UNCOMMON', etLabel: 'EBAHARILIK', color: '#3B945E' },
  rare:     { label: 'RARE',     etLabel: 'HARULDANE',  color: '#2A9DF4' },
  epic:     { label: 'EPIC',     etLabel: 'EEPIKA',     color: '#FECC02' }
};

// Unlockable Non-Flag Ocean Color Palettes (Default: Natural Colors; rest drop by rarity on eating fish!)
const FISH_PALETTES = [
  {
    id: 'natural',
    name: 'NATURAL',
    etName: 'LOODUSVÄRVID',
    rarity: 'default',
    dropChance: 0,
    badge: '#FFFFFF',
    swatches: ['#0072CE', '#3B945E', '#FECC02'],
    map: null
  },
  {
    id: 'deep_blue',
    name: 'DEEP SEA BLUE',
    etName: 'SÜVAMERE SININE',
    rarity: 'common',
    dropChance: 0.065,
    badge: '#2A9DF4',
    swatches: ['#001D38', '#0072CE', '#8AC8FF'],
    map: {
      'G': '#003B73', 'E': '#0072CE', 'U': '#001D38', 'T': '#8AC8FF',
      'M': '#003580', 'R': '#2A9DF4', 'P': '#8AC8FF', 'Y': '#E6F2FF', 'A': '#BACCE0',
      'Z': '#001D38', 'H': '#006AA7', 'O': '#8AC8FF'
    }
  },
  {
    id: 'kelp_green',
    name: 'KELP GREEN',
    etName: 'VETIKAROHELINE',
    rarity: 'common',
    dropChance: 0.060,
    badge: '#3B945E',
    swatches: ['#004A30', '#006A44', '#6EE7A0'],
    map: {
      'N': '#002B1C', 'D': '#004A30', 'F': '#004A30', 'B': '#006A44', 'C': '#006A44',
      'L': '#3B945E', 'I': '#8CE0B0', 'Z': '#003824', 'H': '#3B945E',
      'U': '#003824', 'T': '#8CE0B0', 'R': '#FECC02', 'M': '#004A30', 'P': '#8CE0B0'
    }
  },
  {
    id: 'amber_gold',
    name: 'AMBER GOLD',
    etName: 'MEREVAIK',
    rarity: 'uncommon',
    dropChance: 0.040,
    badge: '#FECC02',
    swatches: ['#6B3E00', '#D98200', '#FECC02'],
    map: {
      'N': '#3D2200', 'D': '#6B3E00', 'F': '#6B3E00', 'B': '#D98200', 'C': '#D98200',
      'L': '#FECC02', 'I': '#FFE885', 'G': '#6B3E00', 'E': '#D98200',
      'Z': '#4A2B00', 'H': '#D98200', 'S': '#F5DFA0', 'R': '#FF7A1A', 'M': '#9E3039'
    }
  },
  {
    id: 'coral_reef',
    name: 'CORAL RED',
    etName: 'KORALLIPUNANE',
    rarity: 'uncommon',
    dropChance: 0.038,
    badge: '#FF6B6B',
    swatches: ['#6B1624', '#DC143C', '#FF8A8A'],
    map: {
      'N': '#3D0B14', 'D': '#6B1624', 'F': '#6B1624', 'B': '#9E3039', 'C': '#9E3039',
      'L': '#DC143C', 'I': '#FF8A8A', 'G': '#6B1624', 'E': '#DC143C',
      'Z': '#52121D', 'H': '#DC143C', 'U': '#52121D', 'T': '#FF8A8A', 'Y': '#FFD27D'
    }
  },
  {
    id: 'frost_silver',
    name: 'FROST SILVER',
    etName: 'HÕBEKRISTALL',
    rarity: 'rare',
    dropChance: 0.024,
    badge: '#E6F2FF',
    swatches: ['#3D5A78', '#BACCE0', '#FFFFFF'],
    map: {
      'N': '#243A52', 'D': '#3D5A78', 'F': '#3D5A78', 'B': '#8CA6C2', 'C': '#8CA6C2',
      'L': '#E6F2FF', 'I': '#FFFFFF', 'G': '#3D5A78', 'E': '#BACCE0',
      'Z': '#3D5A78', 'H': '#BACCE0', 'U': '#3D5A78', 'T': '#E6F2FF',
      'R': '#8AC8FF', 'M': '#3D5A78', 'P': '#E6F2FF', 'Y': '#FFFFFF', 'A': '#BACCE0'
    }
  },
  {
    id: 'storm_slate',
    name: 'STORM SLATE',
    etName: 'TORMIHALL',
    rarity: 'rare',
    dropChance: 0.022,
    badge: '#78899B',
    swatches: ['#1F2A36', '#5C6F82', '#FECC02'],
    map: {
      'N': '#131B24', 'D': '#283645', 'F': '#283645', 'B': '#4E6073', 'C': '#4E6073',
      'L': '#78899B', 'I': '#FECC02', 'G': '#283645', 'E': '#5C6F82',
      'U': '#283645', 'T': '#9EB0C2', 'R': '#FECC02', 'M': '#3D4B5A', 'P': '#FECC02'
    }
  },
  {
    id: 'midnight_gold',
    name: 'MIDNIGHT GOLD',
    etName: 'ÖÖKULD',
    rarity: 'epic',
    dropChance: 0.012,
    badge: '#FECC02',
    swatches: ['#070C14', '#1B2840', '#FECC02'],
    map: {
      'N': '#070C14', 'D': '#101A2B', 'F': '#101A2B', 'B': '#1B2840', 'C': '#1B2840',
      'L': '#FECC02', 'I': '#FFE885', 'G': '#101A2B', 'E': '#233452',
      'Z': '#0D1524', 'H': '#1B2840', 'S': '#D9A726', 'W': '#FFF3B0',
      'R': '#FECC02', 'M': '#B87400', 'P': '#FFE885', 'U': '#101A2B', 'T': '#FECC02'
    }
  }
];

// Crisp 5x7 Pixel Bitmap Font (Uppercase, Digits, Estonian ÄÖÜÕ, Symbols)
const PIXEL_FONT = {
  ' ': ["00000","00000","00000","00000","00000","00000","00000"],
  'A': ["01110","10001","10001","11111","10001","10001","10001"],
  'B': ["11110","10001","10001","11110","10001","10001","11110"],
  'C': ["01111","10000","10000","10000","10000","10000","01111"],
  'D': ["11110","10001","10001","10001","10001","10001","11110"],
  'E': ["11111","10000","10000","11110","10000","10000","11111"],
  'F': ["11111","10000","10000","11110","10000","10000","10000"],
  'G': ["01111","10000","10000","10111","10001","10001","01111"],
  'H': ["10001","10001","10001","11111","10001","10001","10001"],
  'I': ["01110","00100","00100","00100","00100","00100","01110"],
  'J': ["00111","00010","00010","00010","10010","10010","01100"],
  'K': ["10001","10010","10100","11000","10100","10010","10001"],
  'L': ["10000","10000","10000","10000","10000","10000","11111"],
  'M': ["10001","11011","10101","10101","10001","10001","10001"],
  'N': ["10001","11001","10101","10011","10001","10001","10001"],
  'O': ["01110","10001","10001","10001","10001","10001","01110"],
  'P': ["11110","10001","10001","11110","10000","10000","10000"],
  'Q': ["01110","10001","10001","10001","10101","10010","01101"],
  'R': ["11110","10001","10001","11110","10100","10010","10001"],
  'S': ["01111","10000","10000","01110","00001","00001","11110"],
  'T': ["11111","00100","00100","00100","00100","00100","00100"],
  'U': ["10001","10001","10001","10001","10001","10001","01110"],
  'V': ["10001","10001","10001","10001","10001","01010","00100"],
  'W': ["10001","10001","10001","10101","10101","11011","10001"],
  'X': ["10001","10001","01010","00100","01010","10001","10001"],
  'Y': ["10001","10001","01010","00100","00100","00100","00100"],
  'Z': ["11111","00001","00010","00100","01000","10000","11111"],
  'Ä': ["01010","00000","01110","10001","11111","10001","10001"],
  'Ö': ["01010","00000","01110","10001","10001","10001","01110"],
  'Ü': ["01010","00000","10001","10001","10001","10001","01110"],
  'Õ': ["01101","10010","01110","10001","10001","10001","01110"],
  'Š': ["10101","01110","01111","10000","01110","00001","11110"],
  'Ž': ["10101","01110","11111","00010","00100","01000","11111"],
  '0': ["01110","10011","10101","10101","11001","10001","01110"],
  '1': ["00100","01100","00100","00100","00100","00100","01110"],
  '2': ["01110","10001","00001","00110","01000","10000","11111"],
  '3': ["11110","00001","00001","01110","00001","00001","11110"],
  '4': ["00010","00110","01010","10010","11111","00010","00010"],
  '5': ["11111","10000","11110","00001","00001","10001","01110"],
  '6': ["01110","10000","10000","11110","10001","10001","01110"],
  '7': ["11111","00001","00010","00100","01000","01000","01000"],
  '8': ["01110","10001","10001","01110","10001","10001","01110"],
  '9': ["01110","10001","10001","01111","00001","00001","01110"],
  ':': ["00000","00100","00100","00000","00100","00100","00000"],
  '.': ["00000","00000","00000","00000","00000","01100","01100"],
  ',': ["00000","00000","00000","00000","00100","00100","01000"],
  '-': ["00000","00000","00000","11111","00000","00000","00000"],
  '+': ["00000","00100","00100","11111","00100","00100","00000"],
  '/': ["00001","00010","00100","00100","01000","10000","00000"],
  '!': ["00100","00100","00100","00100","00100","00000","00100"],
  '?': ["01110","10001","00010","00100","00100","00000","00100"],
  '%': ["11001","11010","00100","00100","01011","10011","00000"],
  '(': ["00010","00100","01000","01000","01000","00100","00010"],
  ')': ["01000","00100","00010","00010","00010","00100","01000"],
  '[': ["01110","01000","01000","01000","01000","01000","01110"],
  ']': ["01110","00010","00010","00010","00010","00010","01110"],
  '*': ["00000","10101","01110","11111","01110","10101","00000"],
  '>': ["10000","01000","00100","00010","00100","01000","10000"],
  '<': ["00001","00010","00100","01000","00100","00010","00001"],
  '&': ["01100","10010","10100","01000","10101","10010","01101"],
  '\'':["00100","00100","00000","00000","00000","00000","00000"],
  '=': ["00000","00000","11111","00000","11111","00000","00000"],
  '#': ["01010","11111","01010","01010","11111","01010","00000"],
  '^': ["00100","01010","10001","00000","00000","00000","00000"]
};

function drawPixelText(ctx, text, x, y, scale = 1, color = PALETTE.WHITE, align = 'left', shadowColor = PALETTE.BLACK) {
  const str = String(text).toUpperCase();
  const charW = 6 * scale;
  const totalW = str.length * charW - scale;
  let startX = Math.round(x);
  if (align === 'center') startX = Math.round(x - totalW / 2);
  else if (align === 'right') startX = Math.round(x - totalW);
  const startY = Math.round(y);

  const renderPass = (ox, oy, col) => {
    ctx.fillStyle = col;
    for (let i = 0; i < str.length; i++) {
      const glyph = PIXEL_FONT[str[i]] || PIXEL_FONT[' '];
      const gx = startX + i * charW + ox;
      for (let r = 0; r < 7; r++) {
        const row = glyph[r];
        for (let c = 0; c < 5; c++) {
          if (row[c] === '1') {
            ctx.fillRect(gx + c * scale, startY + r * scale + oy, scale, scale);
          }
        }
      }
    }
  };

  if (shadowColor) {
    renderPass(scale, scale, shadowColor);
  }
  renderPass(0, 0, color);
}

// High-Detail Pixel Fish Sprites (Facing RIGHT by default)
// Features: forked rayed tails, gill operculums, specular eyes, pectoral/pelvic fins, scale dithering, & Baltic nation colors!
const FISH_SPRITES = {
  // 1. Müsiid / Mysid Shrimp (Finnish Ice-White & Translucent Coral-Blue, 13x8)
  mysid: [
    [
      "....KKKKKK...",
      "..KKIIIIIIKK.",
      "KKIWWIIPIIIKK",
      ".KISSSIKWIIIK",
      "..KFFFBBBBKKI",
      "...K.K.K.K..I",
      "..K..K..K....",
      "............."
    ],
    [
      "....KKKKKK...",
      "..KKIIIIIIKK.",
      ".KIWWIIPIIIKK",
      "KKISSSIKWIIIK",
      "..KFFFBBBBKK.",
      "..K..K..K..KI",
      "...K..K..K...",
      "............."
    ]
  ],

  // 2. Kilu / Baltic Sprat (Finland Palette: Sea-Cross Navy #003580 & Crisp Glacial White, 19x9)
  sprat: [
    [
      "........KKKKK......",
      "K....KKKFFFFFKKKK..",
      "KK.KKFFFFFFFFFFFFK.",
      ".KKFFIIIIIIIIIIFFWK",
      "..KISSSSSSSSSFKWIIK",
      ".KKIWWWWWWWWWWFWWK.",
      "KK.KKWWWWWWWWWWKK..",
      "K....KKKKIIKKKK....",
      ".........KK........"
    ],
    [
      "........KKKKK......",
      ".K...KKKFFFFFKKKK..",
      ".KKKKFFFFFFFFFFFFK.",
      "..KKFIIIIIIIIIIFFWK",
      "..KISSSSSSSSSFKWIIK",
      "..KKWWWWWWWWWWFWWK.",
      ".KKKKWWWWWWWWWWKK..",
      ".K...KKKKIIKKKK....",
      "........KK........."
    ]
  ],

  // 3. Ogalik / Three-Spined Stickleback (Denmark & Poland Palette: Crimson Throat & Silver Scutes, 21x11)
  stickleback: [
    [
      "......K..K..K........",
      ".....KK.KK.KK..KKK...",
      "K...KKKKKKKKKKKKBBK..",
      "KK.KKDBBSSSSSBBDBBKK.",
      ".KKDBSWSISSSISBBKWKK.",
      "..KDBSSSSSSSSSBKWWWK.",
      ".KKDRRRRRRRRRRRRRRKK.",
      "KK.KKMPPPPPPRRRRKK...",
      "K....KKKKKKRRKKKK....",
      "..........KKKK.......",
      "....................."
    ],
    [
      "......K..K..K........",
      ".....KK.KK.KK..KKK...",
      ".K..KKKKKKKKKKKKBBK..",
      ".KKKKDBBSSSSSBBDBBKK.",
      "..KKBSWSISSSISBBKWKK.",
      "..KDBSSSSSSSSSBKWWWK.",
      "..KKRRRRRRRRRRRRRRKK.",
      ".KKKKMPPPPPPRRRRKK...",
      ".K...KKKKKKRRKKKK....",
      ".........KKKK........",
      "....................."
    ]
  ],

  // 4. Räim / Baltic Herring (Estonia National Colors: Sinine #0072CE, Must #000000, Valge #FFFFFF, 26x11)
  herring: [
    [
      "...........KKKKKK.........",
      "..........KBBBBBBK........",
      "K......KKKDDDDDDDDBKKKK...",
      "KKK..KKDBBBBBBBBBBBBBBKK..",
      ".KKK.KDBBLIIIIIIIIIIBBBWK.",
      "..KKKKBLISSSSSSSSSSSDKWWKK",
      "..KKKKSSSSSSSSSSSSSSDKKSWK",
      ".KKK.KWWWWWWWWWWWWWWBWWWWK",
      "KKK..KKWWWWWWWWWWWWWWKKKK.",
      "K......KKKKKKIIKKKKKKKK...",
      "............KKKK.........."
    ],
    [
      "...........KKKKKK.........",
      "..........KBBBBBBK........",
      ".KK....KKKDDDDDDDDBKKKK...",
      "..KKKKKDBBBBBBBBBBBBBBKK..",
      "...KKKDBBLIIIIIIIIIIBBBWK.",
      "..KKKKBLISSSSSSSSSSSDKWWKK",
      "..KKKKSSSSSSSSSSSSSSDKKSWK",
      "...KKKWWWWWWWWWWWWWWBWWWWK",
      "..KKKKKWWWWWWWWWWWWWWKKKK.",
      ".KK....KKKKKKIIKKKKKKKK...",
      "...........KKKK..........."
    ]
  ],

  // 5. Ahven / European Perch (Lithuania Palette: Forest Green #006A44, Amber Gold #FECC02, Crimson Fins #DC143C, 26x13)
  perch: [
    [
      ".......KKKKKK..KKKK.......",
      "......KGGGGBK.KGGGGK......",
      "K....KGGGGKKBKKGGGGKK.....",
      "KKK.KKGGKGGGKGKGGKGGKKK...",
      ".KKKKGEKGEGEKEKGEKGEGGKK..",
      "..KKKGEKYEYEKGKYEKYEGKWKK.",
      "..KKKYYKYYYYKYKYYKYYGKWWKK",
      ".KKKKYAKYAYAKYKYAKYAGKKSWK",
      "KKK.KWWWWWWWWWWWWWWWWRWWK.",
      "K...KKRRRRKKKKRRRRKKKRRKK.",
      ".....KRRRRK..KRRRRK..KK...",
      "......KKKK....KKKK........",
      ".........................."
    ],
    [
      ".......KKKKKK..KKKK.......",
      "......KGGGGBK.KGGGGK......",
      ".KK..KGGGGKKBKKGGGGKK.....",
      "..KKKKGGKGGGKGKGGKGGKKK...",
      "...KKGEKGEGEKEKGEKGEGGKK..",
      "..KKKGEKYEYEKGKYEKYEGKWKK.",
      "..KKKYYKYYYYKYKYYKYYGKWWKK",
      "...KKYAKYAYAKYKYAKYAGKKSWK",
      "..KKKWWWWWWWWWWWWWWWWRWWK.",
      ".KK.KKRRRRKKKKRRRRKKKRRKK.",
      ".....KRRRRK..KRRRRK.KK....",
      ".....KKKK....KKKK.........",
      ".........................."
    ]
  ],

  // 6. Lest / Baltic Flounder (Latvia Palette: Carmine-Red Spots #9E3039, Umber/Sand Mottling & Crisp White, 26x13)
  flounder: [
    [
      "........KKKKKKKKKK........",
      ".....KKKTTTTTTTTTTKKK.....",
      "....KKUUUUUUUUUUUUUUKK....",
      "K..KKUUTUURRUUTUURRUUKK...",
      "KK.KUUUMMUUUUUMMUUUUKWKK..",
      ".KKKUTUURRUUTUUUUUUKWWKKK.",
      "..KKUUUUUUUUUTUURRUKUKWWK.",
      ".KKKUTUUMMUUUUUUMMUUWWKK..",
      "KK.KKUUUUUTUUUUUUUUWWKK...",
      "K...KKWWWWWWWWWWWWWWKK....",
      ".....KKKTTTTTTTTTTKKK.....",
      "........KKKKKKKKKK........",
      ".........................."
    ],
    [
      "........KKKKKKKKKK........",
      ".....KKKTTTTTTTTTTKKK.....",
      "....KKUUUUUUUUUUUUUUKK....",
      ".K.KKUUTUURRUUTUURRUUKK...",
      ".KKKUUUMMUUUUUMMUUUUKWKK..",
      "..KKUTUURRUUTUUUUUUKWWKKK.",
      "..KKUUUUUUUUUTUURRUKUKWWK.",
      "..KKUTUUMMUUUUUUMMUUWWKK..",
      ".KKKKUUUUUTUUUUUUUUWWKK...",
      ".K..KKWWWWWWWWWWWWWWKK....",
      ".....KKKTTTTTTTTTTKKK.....",
      "........KKKKKKKKKK........",
      ".........................."
    ]
  ],

  // 7. Tuulehaug / Baltic Garfish (Sweden Palette: Pelagic Teal-Blue #006AA7 & Crown Gold #FECC02 Needle Beak, 34x10)
  garfish: [
    [
      "................KKKKKK............",
      "K............KKKCCCCCCKK..........",
      "KKK..KKKKKKKKCCCCCCCCCCCKKKK......",
      ".KKKKCCCCCCCCLLLLLLLLLLCCCCCKKKKKK",
      "..KKKCYYYYYYYYYYYYYYYYYYYYKWKYYYYK",
      "..KKKSSSSSSSSSSSSSSSSSSSSCKWWKKKK.",
      ".KKKKWWWWWWWWWWWWWWWWWWWWWKKKKKKKK",
      "KKK..KKKKKKKKYYYYKKKKCCCCKK.......",
      "K............KKKK....KKKK.........",
      ".................................."
    ],
    [
      "................KKKKKK............",
      ".KK..........KKKCCCCCCKK..........",
      "..KKKKKKKKKKKCCCCCCCCCCCKKKK......",
      "...KKCCCCCCCCLLLLLLLLLLCCCCCKKKKKK",
      "..KKKCYYYYYYYYYYYYYYYYYYYYKWKYYYYK",
      "..KKKSSSSSSSSSSSSSSSSSSSSCKWWKKKK.",
      "...KKWWWWWWWWWWWWWWWWWWWWWKKKKKKKK",
      "..KKKKKKKKKKKYYYYKKKKCCCCKK.......",
      ".KK..........KKKK....KKKK.........",
      ".................................."
    ]
  ],

  // 8. Tursk / Baltic Cod (Sweden & Baltic Deep: 3 Dorsal Fins, Marbled Gold-Amber & Teal-Blue, Chin Barbel, 32x13)
  cod: [
    [
      ".......KKKK..KKKKK..KKKK........",
      "......KCCCCKKCCCCCKKCCCCK.......",
      "K....KDDDDDDDDDDDDDDDDDDDKKK....",
      "KKK.KKDCCYCCDCCYCCDCCYCCDDDCKK..",
      ".KKKKDCYAAYCCYAAYCCYAAYCCDCKWKK.",
      "..KKKDWWWWWWWWWWWWWWWWWWDCKWWWKK",
      "..KKKDCYAAYCCYAAYCCYAAYCDKKSWWWK",
      ".KKKKSSSSSSSSSSSSSSSSSSSSCKKKKK.",
      "KKK.KKWWWWWWWWWWWWWWWWWWWWWKK...",
      "K....KKKKCCCCKKKKCCCCKKKKKWK....",
      ".........KKKK....KKKK....KK.....",
      ".........................K......",
      "................................"
    ],
    [
      ".......KKKK..KKKKK..KKKK........",
      "......KCCCCKKCCCCCKKCCCCK.......",
      ".KK..KDDDDDDDDDDDDDDDDDDDKKK....",
      "..KKKKDCCYCCDCCYCCDCCYCCDDDCKK..",
      "...KKDCYAAYCCYAAYCCYAAYCCDCKWKK.",
      "..KKKDWWWWWWWWWWWWWWWWWWDCKWWWKK",
      "..KKKDCYAAYCCYAAYCCYAAYCDKKSWWWK",
      "...KKSSSSSSSSSSSSSSSSSSSSCKKKKK.",
      "..KKKKWWWWWWWWWWWWWWWWWWWWWKK...",
      ".KK..KKKKCCCCKKKKCCCCKKKKKWK....",
      ".........KKKK....KKKK...KK......",
      "........................K.......",
      "................................"
    ]
  ],

  // 9. Haug / Northern Pike (Lithuania & Baltic Reed Hunter: Forest Green, Amber Bean Spots, Razor White Fangs, 36x12)
  pike: [
    [
      "..................KKKKKK............",
      ".................KGGGGGGK...........",
      "K.......KKKKKKKKKGGGGGGGGKKKKKK.....",
      "KKK...KKGGGGGGGGGGGGGGGGGGGGGGGKKKK.",
      ".KKKKKGGYYGGYYGGYYGGYYGGYYGGGGKWYKK.",
      "..KKKKGEEEEYYEEEEYYEEEEYYEEEGGKWWKKK",
      "..KKKKGGYYGGYYGGYYGGYYGGYYGGGKGGGGKK",
      ".KKKKKWWWWWWWWWWWWWWWWWWWWWWGKWKWWWK",
      "KKK...KKKKKKKKKRRRRKKKKRRRRKKKWKWK..",
      "K..............KRRK....KRRK...KKKK..",
      "...............KKKK....KKKK.........",
      "...................................."
    ],
    [
      "..................KKKKKK............",
      ".................KGGGGGGK...........",
      ".KK.....KKKKKKKKKGGGGGGGGKKKKKK.....",
      "..KKKKKKGGGGGGGGGGGGGGGGGGGGGGGKKKK.",
      "...KKKGGYYGGYYGGYYGGYYGGYYGGGGKWYKK.",
      "..KKKKGEEEEYYEEEEYYEEEEYYEEEGGKWWKKK",
      "..KKKKGGYYGGYYGGYYGGYYGGYYGGGKGGGGKK",
      "...KKKWWWWWWWWWWWWWWWWWWWWWWGKWKWWWK",
      "..KKKKKKKKKKKKKRRRRKKKKRRRRKKKWKWK..",
      ".KK............KRRK....KRRK...KKKK..",
      "..............KKKK....KKKK..........",
      "...................................."
    ]
  ],

  // 10. Lõhe / Baltic Salmon (Poland, Denmark & Latvia Palette: Silver-White, Carmine-Coral Stripe, Hooked Kype Jaw, 34x13)
  salmon: [
    [
      "...........KKKKKKK.....KKK........",
      "..........KDDDDDDDK...KDDDK.......",
      "K......KKKDDDDDDDDDKKKDDDDDKKK....",
      "KKK..KKDBBKBBBKBBBKBBBKBBBBDDDKK..",
      ".KKKKDBSSSSSSSSSSSSSSSSSSSSDDKWKK.",
      "..KKKDPPRRRRRPPRRRRRPPRRRRRDKWWWKK",
      "..KKKSSSSSSSSSSSSSSSSSSSSSSDKKSWWK",
      ".KKKKWWWWWWWWWWWWWWWWWWWWWWWKWWKK.",
      "KKK..KKWWWWWWWWWWWWWWWWWWWWKWWWK..",
      "K......KKKKRRRRKKKKKKRRRRKKKKKK...",
      "...........KRRK......KRRK.........",
      "...........KKKK......KKKK.........",
      ".................................."
    ],
    [
      "...........KKKKKKK.....KKK........",
      "..........KDDDDDDDK...KDDDK.......",
      ".KK....KKKDDDDDDDDDKKKDDDDDKKK....",
      "..KKKKKDBBKBBBKBBBKBBBKBBBBDDDKK..",
      "...KKDBSSSSSSSSSSSSSSSSSSSSDDKWKK.",
      "..KKKDPPRRRRRPPRRRRRPPRRRRRDKWWWKK",
      "..KKKSSSSSSSSSSSSSSSSSSSSSSDKKSWWK",
      "...KKWWWWWWWWWWWWWWWWWWWWWWWKWWKK.",
      "..KKKKKWWWWWWWWWWWWWWWWWWWWKWWWK..",
      ".KK....KKKKRRRRKKKKKKRRRRKKKKKK...",
      "..........KRRK......KRRK..........",
      "..........KKKK......KKKK..........",
      ".................................."
    ]
  ],

  // 11. BOSS: Hiidtuur / Giant Baltic Sturgeon (Germany + Estonia Apex Palette: Obsidian Black, Imperial Gold Scutes, Crimson Eye/Gills, 44x15)
  sturgeon: [
    [
      "K..............KKK...KKK...KKK...KKK........",
      "KKK...........KYYYK.KYYYK.KYYYK.KYYYK.......",
      ".KKKK.......KKKAAAKKKAAAKKKAAAKKKAAAKKK.....",
      "..KKKK....KKNNNNNNNNNNNNNNNNNNNNNNNNNNNKKK..",
      "...KKKK.KKNNNNKKKKKKKKKKKKKKKKKKKKKNNNNNNNKK",
      "....KKKKNNKKYYKKNNKKYYKKNNKKYYKKNNKKYYKKNNWK",
      "...KKKKNNKYYYYYKNNKYYYYYKNNKYYYYYKNKRWKKYYYY",
      "..KKKKNNNKKKKKKKNNKKKKKKKNNKKKKKKKNRRKKKKKK.",
      ".KKKK..KNNSSSSSSSSSSSSSSSSSSSSSSSSNRKWWWWK..",
      "KKKK....KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWKKKK..",
      "KK.......KKKKKRRRRKKKKKKRRRRKKKKKKKKKKYY....",
      "K............KRRRRK....KRRRRK........K.K....",
      ".............KKKKKK....KKKKKK........K......",
      "............................................",
      "............................................"
    ],
    [
      ".KK............KKK...KKK...KKK...KKK........",
      "..KKK.........KYYYK.KYYYK.KYYYK.KYYYK.......",
      "...KKKK.....KKKAAAKKKAAAKKKAAAKKKAAAKKK.....",
      "....KKKK..KKNNNNNNNNNNNNNNNNNNNNNNNNNNNKKK..",
      ".....KKKKKNNNNKKKKKKKKKKKKKKKKKKKKKNNNNNNNKK",
      "....KKKKNNKKYYKKNNKKYYKKNNKKYYKKNNKKYYKKNNWK",
      "...KKKKNNKYYYYYKNNKYYYYYKNNKYYYYYKNKRWKKYYYY",
      "....KKKNNKKKKKKKNNKKKKKKKNNKKKKKKKNRRKKKKKK.",
      "...KKK.KNNSSSSSSSSSSSSSSSSSSSSSSSSNRKWWWWK..",
      "..KKK...KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWKKKK..",
      ".KK......KKKKKRRRRKKKKKKRRRRKKKKKKKKKK.Y....",
      ".............KRRRRK....KRRRRK.........K.K...",
      ".............KKKKKK....KKKKKK.........K.....",
      "............................................",
      "............................................"
    ]
  ],

  // 12. BOSS 2: Hallhüljes / Giant Grey Seal (Arctic Ice Sea Apex Mammal: Mottled Steel-Grey Fur, Flippers, Whiskers & Fangs, 42x16)
  seal: [
    [
      "...........................KKKKKKK........",
      "..................KKKKKKKKKZZZZZZZKK......",
      ".............KKKKKZZZZZZZHHHHHHHHZZKK.....",
      "KK........KKKZZZZHHHHZZHHHHZZHHHHHHHKK....",
      "KKKK....KKZZZHHHHHHZZHHHHHHHHZZHHHHHHKK...",
      ".KKKK.KKZZHHHZZHHHHHHHHHHZZHHHHHHKWKHHKK..",
      "..KKKKZZHHHHHHHHZZHHHHHHHHHHHHHHHKWWHHHKK.",
      "..KKKKZZHHHHHHZZHHHHHHZZHHHHHHHHHHHHHKKKW.",
      ".KKKK.KKSSSSSSSSSSSSSSSSSSSSSSSSSHRRWWK.I.",
      "KKKK....KKWWWWWWWWWWWWWWWWWWWWWWWHWWWWK.W.",
      "KK.......KKKKKKKZZZZZKKKWWWWWWWWWWKKKK..I.",
      "...............KZZZZZZK.KKKKKKKKKK........",
      "..............KZZZZZZK....................",
      ".............KZZZZZKK.....................",
      "..............KKKKK.......................",
      ".........................................."
    ],
    [
      "...........................KKKKKKK........",
      "..................KKKKKKKKKZZZZZZZKK......",
      ".KK..........KKKKKZZZZZZZHHHHHHHHZZKK.....",
      "..KKK.....KKKZZZZHHHHZZHHHHZZHHHHHHHKK....",
      "...KKKK.KKZZZHHHHHHZZHHHHHHHHZZHHHHHHKK...",
      "....KKKKZZHHHZZHHHHHHHHHHZZHHHHHHKWKHHKK..",
      "...KKKZZHHHHHHHHZZHHHHHHHHHHHHHHHKWWHHHKK.",
      "..KKKKZZHHHHHHZZHHHHHHZZHHHHHHHHHHHHHKKKW.",
      ".KKK..KKSSSSSSSSSSSSSSSSSSSSSSSSSHRRWWK.I.",
      "KK......KKWWWWWWWWWWWWWWWWWWWWWWWHWWWWK.W.",
      ".........KKKKKKKZZZZZKKKWWWWWWWWWWKKKK..I.",
      "................KZZZZZZK.KKKKKKKKKK.......",
      ".................KZZZZZZK.................",
      "..................KZZZZZKK................",
      "...................KKKKK..................",
      ".........................................."
    ]
  ],

  // 13. BOSS 3: Mõõkkala / Giant Abyssal Swordfish (Open Ocean Apex Predator: Tall Crescent Sail, Iridescent Torpedo Body & Razor Sword, 50x16)
  swordfish: [
    [
      "KK.....................KKKK.......................",
      ".KKK..................KFFBK.......................",
      "..KKK................KFFBBK.......................",
      "...KKK..............KFFBBBK.......................",
      "....KKK............KFFBBBBKK......................",
      "....KKKK....KKKKKKKFFBBBBBBBKKKKKK................",
      ".....KKKK.KKNNNNNNNNBBBBBBBBBBBBBKKKKK............",
      "......KKKKNNFFLLLLLLLLLLLLLLLLLLBBKRYKKKKKKKKKKKKK",
      "......KKKKNNCCCCCCCCYYYYYYYYYYYYBBKWWSSIIIIWWWWWWK",
      ".....KKKK.KKSSSSSSSSSSSSSSSSSSSSSSKKKKKKKKKKKKKKKK",
      "....KKKK....KKWWWWWWWWWWWWWWWWWWWWK...............",
      "....KKK......KKKKKKKBBBBKKKKWWWWKK................",
      "...KKK.............KBBBBK...KKKK..................",
      "..KKK...............KBBBK.........................",
      ".KKK.................KKKK.........................",
      "KK................................................"
    ],
    [
      ".KK....................KKKK.......................",
      "..KKK.................KFFBK.......................",
      "...KKK...............KFFBBK.......................",
      "....KKK.............KFFBBBK.......................",
      ".....KKK...........KFFBBBBKK......................",
      ".....KKKK...KKKKKKKFFBBBBBBBKKKKKK................",
      "......KKKKKKNNNNNNNNBBBBBBBBBBBBBKKKKK............",
      "......KKKKNNFFLLLLLLLLLLLLLLLLLLBBKRYKKKKKKKKKKKKK",
      "......KKKKNNCCCCCCCCYYYYYYYYYYYYBBKWWSSIIIIWWWWWWK",
      "......KKKKKKSSSSSSSSSSSSSSSSSSSSSSKKKKKKKKKKKKKKKK",
      ".....KKKK...KKWWWWWWWWWWWWWWWWWWWWK...............",
      ".....KKK.....KKKKKKKBBBBKKKKWWWWKK................",
      "....KKK............KBBBBK...KKKK..................",
      "...KKK..............KBBBK.........................",
      "..KKK................KKKK.........................",
      ".KK..............................................."
    ]
  ],

  // === LEVEL 2: NORTH SEA (PÕHJAMERI) NATIVE SPECIES ===

  // 14. Krevett / North Sea Brown Shrimp (Warm Sand-Amber Shell & Translucent Legs, 13x8)
  shrimp: [
    [
      "....KKKKKK...",
      "..KKTTTTTTKK.",
      "KKTAATTTPTTKK",
      ".KTSSSTKWTTTK",
      "..KUUUAAAAKKT",
      "...K.K.K.K..T",
      "..K..K..K....",
      "............."
    ],
    [
      "....KKKKKK...",
      "..KKTTTTTTKK.",
      ".KTAATTTPTTKK",
      "KKTSSSTKWTTTK",
      "..KUUUAAAAKK.",
      "..K..K..K..KT",
      "...K..K..K...",
      "............."
    ]
  ],

  // 15. Tobias / North Sea Sand Eel (Slender Emerald-Silver Shoaler, 20x7)
  sandeel: [
    [
      ".....KKKKKKKKKKK....",
      "K..KKGGGGEEEEEEEKKKK",
      "KKKKESSSSSSSSSSKWSSK",
      ".KKKWWWWWWWWWWWKWWWK",
      "K..KKKKKKKKKKKKKKKK.",
      "....................",
      "...................."
    ],
    [
      ".....KKKKKKKKKKK....",
      ".K.KKGGGGEEEEEEEKKKK",
      ".KKKESSSSSSSSSSKWSSK",
      "..KKWWWWWWWWWWWKWWWK",
      ".K.KKKKKKKKKKKKKKKK.",
      "....................",
      "...................."
    ]
  ],

  // 16. Makrell / North Sea Mackerel (Iconic Wavy Tiger-Striped Blue-Green Back & Finlets, 26x10)
  mackerel: [
    [
      "..........KKKKK..K.K......",
      "K......KKKFFNFFKKK.KKK....",
      "KKK..KKFFCCFFCCFFCCFFCKK..",
      ".KKKKKCCEELCCEELCCEELCKWK.",
      "..KKKKSSSSSSSSSSSSSSSSKWWK",
      "..KKKKSSSSSSSSSSSSSSSSKSSK",
      ".KKKKKWWWWWWWWWWWWWWWWWWWK",
      "KKK..KKKKKKIIKKKK.K.KKKK..",
      "K..........KK.............",
      ".........................."
    ],
    [
      "..........KKKKK..K.K......",
      ".KK....KKKFFNFFKKK.KKK....",
      "..KKKKKFFCCFFCCFFCCFFCKK..",
      "...KKKCCEELCCEELCCEELCKWK.",
      "..KKKKSSSSSSSSSSSSSSSSKWWK",
      "..KKKKSSSSSSSSSSSSSSSSKSSK",
      "...KKKWWWWWWWWWWWWWWWWWWWK",
      "..KKKKKKKKKIIKKKK.K.KKKK..",
      ".KK........KK.............",
      ".........................."
    ]
  ],

  // 17. Merilest / European Plaice (Olive-Brown Flatfish with Vivid Orange-Red Spots, 26x13)
  plaice: [
    [
      "........KKKKKKKKKK........",
      ".....KKKGGGGGGGGGGKKK.....",
      "....KKUUUUUUUUUUUUUUKK....",
      "K..KKUUGUUOOUUGUUOOUUKK...",
      "KK.KUUUORUUUUUORUUUUKWKK..",
      ".KKKUGUUOOUUGUUUUUUKWWKKK.",
      "..KKUUUUUUUUGUUOORUKUKWWK.",
      ".KKKUGUUORUUUUUORUUUWWKK..",
      "KK.KKUUUUUGUUUUUUUUWWKK...",
      "K...KKWWWWWWWWWWWWWWKK....",
      ".....KKKGGGGGGGGGGKKK.....",
      "........KKKKKKKKKK........",
      ".........................."
    ],
    [
      "........KKKKKKKKKK........",
      ".....KKKGGGGGGGGGGKKK.....",
      "....KKUUUUUUUUUUUUUUKK....",
      ".K.KKUUGUUOOUUGUUOOUUKK...",
      ".KKKUUUORUUUUUORUUUUKWKK..",
      "..KKUGUUOOUUGUUUUUUKWWKKK.",
      "..KKUUUUUUUUGUUOORUKUKWWK.",
      "..KKUGUUORUUUUUORUUUWWKK..",
      ".KKKKUUUUUGUUUUUUUUWWKK...",
      ".K..KKWWWWWWWWWWWWWWKK....",
      ".....KKKGGGGGGGGGGKKK.....",
      "........KKKKKKKKKK........",
      ".........................."
    ]
  ],

  // 18. Kilttursk / North Sea Haddock (3 Dorsal Fins, Dark Lateral Line & Black Shoulder Thumbprint, 28x12)
  haddock: [
    [
      "......KKKK..KKKK..KKK.......",
      ".....KZZZZKKZZZZKKZZZK......",
      "K...KZZZZZZZZZZZZZZZZZKKK...",
      "KK.KKZHHHHHHHHHHHHHHHHZZKK..",
      ".KKKZHHHHHHHHHHHHHKKHHHKWKK.",
      "..KKZKKKKKKKKKKKKKKKHHKWWWKK",
      "..KKSSSSSSSSSSSSSSKKSSKSSWWK",
      ".KKKWWWWWWWWWWWWWWWWWWKKKKK.",
      "KK.KKWWWWWWWWWWWWWWWWWWKK...",
      "K...KKKKHHHHKKKKHHHHKKKK....",
      "........KKKK....KKKK........",
      "............................"
    ],
    [
      "......KKKK..KKKK..KKK.......",
      ".....KZZZZKKZZZZKKZZZK......",
      ".K..KZZZZZZZZZZZZZZZZZKKK...",
      ".KKKKZHHHHHHHHHHHHHHHHZZKK..",
      "..KKZHHHHHHHHHHHHHKKHHHKWKK.",
      "..KKZKKKKKKKKKKKKKKKHHKWWWKK",
      "..KKSSSSSSSSSSSSSSKKSSKSSWWK",
      "..KKWWWWWWWWWWWWWWWWWWKKKKK.",
      ".KKKKWWWWWWWWWWWWWWWWWWKK...",
      ".K..KKKKHHHHKKKKHHHHKKKK....",
      ".......KKKK....KKKK.........",
      "............................"
    ]
  ],

  // 19. Merihunt / Atlantic Wolffish (Long Dorsal Fin, Banded Slate-Blue Body & Crushing White Fangs, 32x12)
  wolffish: [
    [
      "......KKKKKKKKKKKKKKKKKKK.......",
      "....KKZZZZZZZZZZZZZZZZZZZKK.....",
      "K..KZZZHHZZZHHZZZHHZZZHHZZZKKK..",
      "KK.KZZZHHZZZHHZZZHHZZZHHZZZKWKK.",
      ".KKKZHZHHZHZHHZHZHHZHZHHZZZKWWKK",
      "..KKZHHHHZHHHHZHHHHZHHHHZZZHHHHK",
      "..KKZHZHHZHZHHZHZHHZHZHHZZZKKKKK",
      ".KKKSSSSSSSSSSSSSSSSSSSSSSKWWKWK",
      "KK.KKWWWWWWWWWWWWWWWWWWWWWKWKWKK",
      "K...KKKKKKZZZZZZZZZZZZKKKKKKK...",
      "..........KKKKKKKKKKKK..........",
      "................................"
    ],
    [
      "......KKKKKKKKKKKKKKKKKKK.......",
      "....KKZZZZZZZZZZZZZZZZZZZKK.....",
      ".K.KZZZHHZZZHHZZZHHZZZHHZZZKKK..",
      ".KKKZZZHHZZZHHZZZHHZZZHHZZZKWKK.",
      "..KKZHZHHZHZHHZHZHHZHZHHZZZKWWKK",
      "..KKZHHHHZHHHHZHHHHZHHHHZZZHHHHK",
      "..KKZHZHHZHZHHZHZHHZHZHHZZZKKKKK",
      "..KKSSSSSSSSSSSSSSSSSSSSSSKWWKWK",
      ".KKKKWWWWWWWWWWWWWWWWWWWWWKWKWKK",
      ".K..KKKKKKZZZZZZZZZZZZKKKKKKK...",
      ".........KKKKKKKKKKKK...........",
      "................................"
    ]
  ],

  // 20. Hiidlest / Atlantic Halibut (Massive Dark-Olive & Steel-Grey Diamond Flatfish, 34x14)
  halibut: [
    [
      "...........KKKKKKKKKKKK...........",
      "........KKKZZZZZZZZZZZZKKK........",
      "......KKZZZGGGGZZZZGGGGZZZKK......",
      "K...KKZZGGZZZZZZZZZZZZZZGGZZKK....",
      "KK.KKZGGZZHHHHZZZZHHHHZZGGZZKWKK..",
      ".KKKZZHHHHHHHHZZZZHHHHHHHHZZKWWKK.",
      "..KKZHHHHHZZZZHHHHHHHHZZZZHHKWWKKK",
      "..KKZHHHHHHHHHZZZZHHHHHHHHZZKSSWWK",
      ".KKKZZSSSSSSSSSSSSSSSSSSSSSSWWKK..",
      "KK.KKWWWWWWWWWWWWWWWWWWWWWWWWKK...",
      "K...KKKWWWWWWWWWWWWWWWWWWWWKKK....",
      "......KKZZZZZZZZZZZZZZZZZZKK......",
      "........KKKKKKKKKKKKKKKKKK........",
      ".................................."
    ],
    [
      "...........KKKKKKKKKKKK...........",
      "........KKKZZZZZZZZZZZZKKK........",
      "......KKZZZGGGGZZZZGGGGZZZKK......",
      ".K..KKZZGGZZZZZZZZZZZZZZGGZZKK....",
      ".KKKKZGGZZHHHHZZZZHHHHZZGGZZKWKK..",
      "..KKZZHHHHHHHHZZZZHHHHHHHHZZKWWKK.",
      "..KKZHHHHHZZZZHHHHHHHHZZZZHHKWWKKK",
      "..KKZHHHHHHHHHZZZZHHHHHHHHZZKSSWWK",
      "..KKZZSSSSSSSSSSSSSSSSSSSSSSWWKK..",
      ".KKKKWWWWWWWWWWWWWWWWWWWWWWWWKK...",
      ".K..KKKWWWWWWWWWWWWWWWWWWWWKKK....",
      "......KKZZZZZZZZZZZZZZZZZZKK......",
      "........KKKKKKKKKKKKKKKKKK........",
      ".................................."
    ]
  ],

  // 21. Ogahai / North Sea Spiny Dogfish Shark (Spined Shark Dorsal Fin, Asymmetrical Tail & White Spots, 36x13)
  dogfish: [
    [
      "KK.............KKK..................",
      ".KK...........KWZKK.................",
      "..KK.........KWZZZKK................",
      "...KKK......KZZZZZZZKK..............",
      "....KKK..KKKZZZZZZZZZZKKKKKK........",
      ".....KKKKZZZHHSHHHSHHHSHHHZZKKKKK...",
      "......KKKZZZZHHHHHHHHHHHHHZZKWZZKKK.",
      ".....KKKKSSSSSSSSSSSSSSSSSHHKWWZZZZK",
      "....KKK..KKWWWWWWWWWWWWWWWHHKKKKKKKK",
      "...KK......KKKKKZZZZKKWWWWWKWWKWK...",
      "................KZZZK..KKKKKKKK.....",
      ".................KKKK...............",
      "...................................."
    ],
    [
      ".KK............KKK..................",
      "..KK..........KWZKK.................",
      "...KK........KWZZZKK................",
      "....KKK.....KZZZZZZZKK..............",
      ".....KKK.KKKZZZZZZZZZZKKKKKK........",
      "......KKKZZZHHSHHHSHHHSHHHZZKKKKK...",
      "......KKKZZZZHHHHHHHHHHHHHZZKWZZKKK.",
      "......KKKSSSSSSSSSSSSSSSSSHHKWWZZZZK",
      ".....KKK.KKWWWWWWWWWWWWWWWHHKKKKKKKK",
      "....KK.....KKKKKZZZZKKWWWWWKWWKWK...",
      "...............KZZZK...KKKKKKKK.....",
      "................KKKK................",
      "...................................."
    ]
  ],

  // === LEVEL 3: ATLANTIC OCEAN (ATLANDI OOKEAN) NATIVE SPECIES ===

  // 22. Krill / Atlantic Pelagic Krill (Translucent Coral-Pink & Crimson Swimmer, 13x8)
  krill: [
    [
      "....KKKKKK...",
      "..KKPPPPPPKK.",
      "KKPWWPPRPPPKK",
      ".KPPSSPKWPPPK",
      "..KMMMRRRRKKP",
      "...K.K.K.K..P",
      "..K..K..K....",
      "............."
    ],
    [
      "....KKKKKK...",
      "..KKPPPPPPKK.",
      ".KPWWPPRPPPKK",
      "KKPPSSPKWPPPK",
      "..KMMMRRRRKK.",
      "..K..K..K..KP",
      "...K..K..K...",
      "............."
    ]
  ],

  // 23. Sardiin / Atlantic Sardine (Bright Pelagic Cobalt & Mirror Silver Shoaler, 19x9)
  sardine: [
    [
      "........KKKKK......",
      "K....KKKBBBBBKKKK..",
      "KK.KKBBBBLLLLBBBBK.",
      ".KKBBSSSSSSSSSSBBWK",
      "..KSSSSSSSSSSSBKWIK",
      ".KKSWWWWWWWWWWBWWK.",
      "KK.KKWWWWWWWWWWKK..",
      "K....KKKKSSKKKK....",
      ".........KK........"
    ],
    [
      "........KKKKK......",
      ".K...KKKBBBBBKKKK..",
      ".KKKKBBBBLLLLBBBBK.",
      "..KKBSSSSSSSSSSBBWK",
      "..KSSSSSSSSSSSBKWIK",
      "..KKWWWWWWWWWWBWWK.",
      ".KKKKWWWWWWWWWWKK..",
      ".K...KKKKSSKKKK....",
      "........KK........."
    ]
  ],

  // 24. Meriahven / Atlantic Redfish (Vivid Crimson-Orange Spiny North Atlantic Rockfish, 24x12)
  redfish: [
    [
      "......K.K.K.K.KKK.......",
      ".....KRKRKRKRKRRRK......",
      "K...KRRRRRRRRRRRRRKKK...",
      "KK.KKRROOORROOORROORKK..",
      ".KKKROOPPPPOOPPPPOOKWKK.",
      "..KKROOPPPPPPPPPPPKWWWKK",
      "..KKRROOORROOORROOKKSWWK",
      ".KKKPPPPPPPPPPPPPPKWWWWK",
      "KK.KKRRRRKKKKRRRRKKKKKK.",
      "K....KRRK....KRRK.......",
      ".....KKKK....KKKK.......",
      "........................"
    ],
    [
      "......K.K.K.K.KKK.......",
      ".....KRKRKRKRKRRRK......",
      ".K..KRRRRRRRRRRRRRKKK...",
      ".KKKKRROOORROOORROORKK..",
      "..KKROOPPPPOOPPPPOOKWKK.",
      "..KKROOPPPPPPPPPPPKWWWKK",
      "..KKRROOORROOORROOKKSWWK",
      "..KKPPPPPPPPPPPPPPKWWWWK",
      ".KKKKRRRRKKKKRRRRKKKKKK.",
      ".K...KRRK....KRRK.......",
      "....KKKK....KKKK........",
      "........................"
    ]
  ],

  // 25. Heik / European Hake (Sleek Silver-Steel Atlantic Hunter with Long Dorsal Fin, 28x11)
  hake: [
    [
      "......KKKKKKKKKKKK.KKK......",
      "K...KKZZZZZZZZZZZZKZZZKKK...",
      "KK.KKZHHHHHHHHHHHHHHHHZZZKK.",
      ".KKKZHSSSSSSSSSSSSSSSSHHKWKK",
      "..KKSSSSSSSSSSSSSSSSSSSHKWWK",
      "..KKWWWWWWWWWWWWWWWWWWSHKKKK",
      ".KKKWWWWWWWWWWWWWWWWWWWKWKWK",
      "KK.KKKKKKKHHHHHHHKKKKKKWKK..",
      "K.........KKKKKKK...........",
      "............................",
      "............................"
    ],
    [
      "......KKKKKKKKKKKK.KKK......",
      ".K..KKZZZZZZZZZZZZKZZZKKK...",
      ".KKKKZHHHHHHHHHHHHHHHHZZZKK.",
      "..KKZHSSSSSSSSSSSSSSSSHHKWKK",
      "..KKSSSSSSSSSSSSSSSSSSSHKWWK",
      "..KKWWWWWWWWWWWWWWWWWWSHKKKK",
      "..KKWWWWWWWWWWWWWWWWWWWKWKWK",
      ".KKKKKKKKKHHHHHHHKKKKKKWKK..",
      ".K........KKKKKKK...........",
      "............................",
      "............................"
    ]
  ],

  // 26. Huntahven / European Seabass (Muscular Silver-Blue Back, Twin Spiny Dorsals & Gill Spot, 28x13)
  seabass: [
    [
      ".......KKKKK..KKKK..........",
      "......KDDDDDK.KDDDK.........",
      "K....KDDDDDDDKDDDDDKKKK.....",
      "KK..KKDDHHHHHDDDDHHHHDDKK...",
      ".KKKKDHSSSSSSSSSSSSSKDHKWKK.",
      "..KKKSSSSSSSSSSSSSSSKDKWWWKK",
      "..KKKSSSSSSSSSSSSSSSSDKSSWWK",
      ".KKKKWWWWWWWWWWWWWWWWWKWWKK.",
      "KK..KKWWWWWWWWWWWWWWWWWWKK..",
      "K....KKKKDDDDKKKKDDDDKKKK...",
      ".........KDDK....KDDK.......",
      ".........KKKK....KKKK.......",
      "............................"
    ],
    [
      ".......KKKKK..KKKK..........",
      "......KDDDDDK.KDDDK.........",
      ".K...KDDDDDDDKDDDDDKKKK.....",
      ".KKKKKDDHHHHHDDDDHHHHDDKK...",
      "..KKKDHSSSSSSSSSSSSSKDHKWKK.",
      "..KKKSSSSSSSSSSSSSSSKDKWWWKK",
      "..KKKSSSSSSSSSSSSSSSSDKSSWWK",
      "..KKKWWWWWWWWWWWWWWWWWKWWKK.",
      ".KKKKKWWWWWWWWWWWWWWWWWWKK..",
      ".K...KKKKDDDDKKKKDDDDKKKK...",
      "........KDDK....KDDK........",
      "........KKKK....KKKK........",
      "............................"
    ]
  ],

  // 27. Pelamiid / Atlantic Bonito (Fast Torpedo Body, Oblique Dark Stripes & Golden Finlets, 32x12)
  bonito: [
    [
      ".............KKKKK.K.K..........",
      "K.........KKKFFFFFKKYKYK........",
      "KKK....KKKFFNFFNFFNFFNFFKKKK....",
      ".KKKK.KKFFBNFBNFBNFBNFBNFFFFKK..",
      "..KKKKKBBLLLLLLLLLLLLLLLLBBKWKK.",
      "...KKKKSSSSSSSSSSSSSSSSSSBBKWWWK",
      "..KKKKKWWWWWWWWWWWWWWWWWWWWWWKK.",
      ".KKKK..KKKKKKKBBKKKKYKYKKKKKK...",
      "KKK...........KK....K.K.........",
      "K...............................",
      "................................",
      "................................"
    ],
    [
      ".............KKKKK.K.K..........",
      ".KK.......KKKFFFFFKKYKYK........",
      "..KKKK.KKKFFNFFNFFNFFNFFKKKK....",
      "...KKKKKFFBNFBNFBNFBNFBNFFFFKK..",
      "..KKKKKBBLLLLLLLLLLLLLLLLBBKWKK.",
      "...KKKKSSSSSSSSSSSSSSSSSSBBKWWWK",
      "...KKKKWWWWWWWWWWWWWWWWWWWWWWKK.",
      "..KKKK.KKKKKKKBBKKKKYKYKKKKKK...",
      ".KK...........KK....K.K.........",
      "................................",
      "................................",
      "................................"
    ]
  ],

  // 28. Tuunikala / Atlantic Bluefin Tuna (Massive Metallic Cobalt Torpedo, Yellow Finlets & Crescent Tail, 36x15)
  tuna: [
    [
      "KK..............KKKK................",
      ".KK............KFFBK..K.K.K.........",
      "..KKK.........KFFBBKKKYKYKYK........",
      "...KKK....KKKKNNNNNNFFFFFFFFKKKK....",
      "....KKKK.KKNNNBBBBBBBBBBBBBBFFFFKK..",
      ".....KKKKNNBBBLLLLLLLLLLLLLLBBBBKWKK",
      ".....KKKKBBSSSSSSSSSSSSSSSSSSSSBKWWK",
      ".....KKKKSSSSSSSSSSSSSSSSSSSSSSBKSSK",
      "....KKKK.KKWWWWWWWWWWWWWWWWWWWWWWKK.",
      "...KKK....KKKWWWWWWWWWWWWWWWWWWWKK..",
      "..KKK.......KKKKKBBKKKKYKYKYKKKK....",
      ".KK.............KBBK...K.K.K........",
      "KK...............KK.................",
      "....................................",
      "...................................."
    ],
    [
      ".KK.............KKKK................",
      "..KK...........KFFBK..K.K.K.........",
      "...KKK........KFFBBKKKYKYKYK........",
      "....KKK...KKKKNNNNNNFFFFFFFFKKKK....",
      ".....KKKKKKNNNBBBBBBBBBBBBBBFFFFKK..",
      ".....KKKKNNBBBLLLLLLLLLLLLLLBBBBKWKK",
      ".....KKKKBBSSSSSSSSSSSSSSSSSSSSBKWWK",
      ".....KKKKSSSSSSSSSSSSSSSSSSSSSSBKSSK",
      ".....KKKKKKWWWWWWWWWWWWWWWWWWWWWWKK.",
      "....KKK...KKKWWWWWWWWWWWWWWWWWWWKK..",
      "...KKK......KKKKKBBKKKKYKYKYKKKK....",
      "..KK............KBBK...K.K.K........",
      ".KK..............KK.................",
      "....................................",
      "...................................."
    ]
  ],

  // 29. Sinihai / Atlantic Blue Shark (Sleek Indigo-Blue Pelagic Shark, Swept Fins & Sharp Jaws, 40x14)
  blueshark: [
    [
      "KK................KKK...................",
      ".KKK.............KFFBK..................",
      "..KKK...........KFFBBBK.................",
      "...KKK.........KFFBBBBBK................",
      "....KKKK....KKKNNNNBBBBBKKKKKKKK........",
      ".....KKKK.KKNNNBBBBLLLLLBBBBBBBBKKKKKK..",
      "......KKKKNNBBBBLLLLLLLLLLLLLLLLBBKWBBKK",
      "......KKKKSSSSSSSSSSSSSSSSSSSSSSBBKWWBBK",
      ".....KKKK.KKWWWWWWWWWWWWWWWWWWWWBBKKKKKK",
      "....KKK.....KKKKKKBBBBKKWWWWWWWKWWKWKWK.",
      "...KK............KBBBBK..KKKKKKKKKKKK...",
      "................KBBBBK..................",
      ".................KKKK...................",
      "........................................"
    ],
    [
      ".KK...............KKK...................",
      "..KKK............KFFBK..................",
      "...KKK..........KFFBBBK.................",
      "....KKK........KFFBBBBBK................",
      ".....KKKK...KKKNNNNBBBBBKKKKKKKK........",
      "......KKKKKKNNNBBBBLLLLLBBBBBBBBKKKKKK..",
      "......KKKKNNBBBBLLLLLLLLLLLLLLLLBBKWBBKK",
      "......KKKKSSSSSSSSSSSSSSSSSSSSSSBBKWWBBK",
      "......KKKKKKWWWWWWWWWWWWWWWWWWWWBBKKKKKK",
      ".....KKK....KKKKKKBBBBKKWWWWWWWKWWKWKWK.",
      "....KK...........KBBBBK..KKKKKKKKKKKK...",
      ".................KBBBBK.................",
      "..................KKKK..................",
      "........................................"
    ]
  ]
};

// Detailed UI Icons (10x10 / 9x9 pixel matrices)
const UI_SPRITES = {
  pearl: [
    "...KKKK...",
    "..KIIIIK..",
    ".KIWWWWIK.",
    "KIWWWWYWIK",
    "KIWWWWWIIK",
    "KIIWWIIIIK",
    "KIBBBBBIIK",
    ".KBBBBBBK.",
    "..KDDDDK..",
    "...KKKK..."
  ],
  heartFull: [
    ".KKK.KKK.",
    "KRRRKRRRK",
    "KRWWRRRRK",
    "KRWRRRRRK",
    "KRRRRRRRK",
    ".KRRRRRK.",
    "..KMMMK..",
    "...KMK...",
    "....K...."
  ],
  heartEmpty: [
    ".KKK.KKK.",
    "KDDDKDDDK",
    "KD..K..DK",
    "KD.....DK",
    "KD.....DK",
    ".KD...DK.",
    "..KD.DK..",
    "...KDK...",
    "....K...."
  ],
  dangerJaw: [
    "..KKKKK..",
    ".KRRRRRK.",
    "KRWWKWWRK",
    "KRRRRRRRK",
    ".KWKWKWK.",
    "..KKKKK.."
  ],
  skull: [
    "..KKKKK..",
    ".KWWWWWK.",
    "KWKKWKKWK",
    "KWWWWWWWK",
    ".KWWKWWK.",
    ".KWKWKWK.",
    "..KKKKK.."
  ],
  trophy: [
    ".KKKKKKK.",
    "KKYYYYYKK",
    "K.KYYYK.K",
    ".KKYYYKK.",
    "...KYK...",
    "...KYK...",
    "..KAAAK..",
    ".KKKKKKK."
  ]
};

// Pre-bake sprites onto offscreen canvases for ultra-fast crisp pixel blitting
const SPRITE_CACHE = {};

function getSpriteCanvas(key, grid, overrideColors = null) {
  const cacheKey = overrideColors ? `${key}_${JSON.stringify(overrideColors)}` : key;
  if (SPRITE_CACHE[cacheKey]) return SPRITE_CACHE[cacheKey];

  const h = grid.length;
  const w = grid[0].length;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  for (let y = 0; y < h; y++) {
    const row = grid[y];
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      const col = (overrideColors && overrideColors[ch]) || SPRITE_COLORS[ch];
      if (col) {
        g.fillStyle = col;
        g.fillRect(x, y, 1, 1);
      }
    }
  }
  SPRITE_CACHE[cacheKey] = c;
  return c;
}

// Expanded Unlockable Playable Fish Roster across all 3 Seas!
// Starter (Herring / Räim) is unlocked by default; others unlock by eating unlockEats of that species.
const PLAYABLE_SPECIES = [
  {
    id: 'herring',
    region: 0,
    rarity: 'starter',
    unlockEats: 0,
    enName: 'HERRING',
    estName: 'RÄIM',
    enSubName: 'SWIFT SCHOOLER',
    subName: 'VÄLE PARVEKALA',
    sprite: 'herring',
    enDesc: 'FAST SWIMMER & SHORT DASH COOLDOWN',
    desc: 'KIIRE UJUJA & LÜHIKE SÖÖSTU TAASTUMINE',
    speedMult: 1.12,
    dashCdMult: 0.82,
    biteMult: 1.00,
    hpBonus: 0,
    massMult: 1.06,
    tailMult: 1.00,
    magnetBonus: 0
  },
  {
    id: 'perch',
    region: 0,
    rarity: 'common',
    unlockEats: 100,
    enName: 'PERCH',
    estName: 'AHVEN',
    enSubName: 'STRIPED HUNTER',
    subName: 'VÖÖDILINE KÜTT',
    sprite: 'perch',
    enDesc: 'SPINY HUNTER. +1 HP & STRONGER JAWS',
    desc: 'OGALINE KISKJA. +1 ELU & TUGEVAMAD LÕUAD',
    speedMult: 1.02,
    dashCdMult: 0.94,
    biteMult: 1.05,
    hpBonus: 1,
    massMult: 1.00,
    tailMult: 1.00,
    magnetBonus: 0
  },
  {
    id: 'flounder',
    region: 0,
    rarity: 'common',
    unlockEats: 100,
    enName: 'FLOUNDER',
    estName: 'LEST',
    enSubName: 'FLAT BOTTOMFISH',
    subName: 'LAME PÕHJAKALA',
    sprite: 'flounder',
    enDesc: 'TOUGH BOTTOMFISH. +1 HP & PEARL MAGNET',
    desc: 'SITKE PÕHJAKALA. +1 ELU & PÄRLIMAGNET',
    speedMult: 0.94,
    dashCdMult: 0.94,
    biteMult: 1.02,
    hpBonus: 1,
    massMult: 1.00,
    tailMult: 1.00,
    magnetBonus: 20
  },
  {
    id: 'pike',
    region: 0,
    rarity: 'uncommon',
    unlockEats: 50,
    enName: 'PIKE',
    estName: 'HAUG',
    enSubName: 'AMBUSH PREDATOR',
    subName: 'VARITSEV KISKJA',
    sprite: 'pike',
    enDesc: 'STRONG JAWS & +45% TAIL-BITE DAMAGE',
    desc: 'TUGEVAD LÕUAD & +45% SABAHAMMUSTUSE KAHJU',
    speedMult: 0.98,
    dashCdMult: 1.00,
    biteMult: 1.10,
    hpBonus: 0,
    massMult: 1.03,
    tailMult: 1.45,
    magnetBonus: 0
  },
  {
    id: 'salmon',
    region: 0,
    rarity: 'rare',
    unlockEats: 30,
    enName: 'SALMON',
    estName: 'LÕHE',
    enSubName: 'MIGRANT SWIMMER',
    subName: 'SUUR RÄNDKALA',
    sprite: 'salmon',
    enDesc: 'POWERFUL SWIMMER & +14% FASTER GROWTH',
    desc: 'VÕIMAS UJUJA & +14% KIIREM KASV',
    speedMult: 1.09,
    dashCdMult: 0.88,
    biteMult: 1.06,
    hpBonus: 0,
    massMult: 1.14,
    tailMult: 1.15,
    magnetBonus: 0
  },
  {
    id: 'mackerel',
    region: 1,
    rarity: 'common',
    unlockEats: 100,
    enName: 'MACKEREL',
    estName: 'MAKRELL',
    enSubName: 'NORTH SEA DART',
    subName: 'PÕHJAMERE NOOL',
    sprite: 'mackerel',
    enDesc: 'BLISTERING SPEED & RAPID DASH',
    desc: 'ÜLIKIIRE UJUMINE & VÄLKKIIRE SÖÖST',
    speedMult: 1.18,
    dashCdMult: 0.78,
    biteMult: 1.00,
    hpBonus: 0,
    massMult: 1.05,
    tailMult: 1.05,
    magnetBonus: 0
  },
  {
    id: 'wolffish',
    region: 1,
    rarity: 'uncommon',
    unlockEats: 45,
    enName: 'WOLFFISH',
    estName: 'MERIHUNT',
    enSubName: 'REEF CRUSHER',
    subName: 'KARIDE KISKJA',
    sprite: 'wolffish',
    enDesc: 'CRUSHING JAWS (+14%) & +1 BONUS HP',
    desc: 'PURUSTAVAD LÕUAD (+14%) & +1 LISAELU',
    speedMult: 0.96,
    dashCdMult: 0.98,
    biteMult: 1.14,
    hpBonus: 1,
    massMult: 1.02,
    tailMult: 1.25,
    magnetBonus: 0
  },
  {
    id: 'dogfish',
    region: 1,
    rarity: 'rare',
    unlockEats: 25,
    enName: 'DOGFISH',
    estName: 'OGAHAI',
    enSubName: 'NORTH SEA SHARK',
    subName: 'PÕHJAMERE HAI',
    sprite: 'dogfish',
    enDesc: 'AGILE SHARK: FAST & +30% TAIL DAMAGE',
    desc: 'VÄLE HAI: KIIRE & +30% SABALÖÖGI KAHJU',
    speedMult: 1.10,
    dashCdMult: 0.88,
    biteMult: 1.12,
    hpBonus: 0,
    massMult: 1.06,
    tailMult: 1.30,
    magnetBonus: 0
  },
  {
    id: 'tuna',
    region: 2,
    rarity: 'rare',
    unlockEats: 25,
    enName: 'TUNA',
    estName: 'TUUNIKALA',
    enSubName: 'ATLANTIC TORPEDO',
    subName: 'ATLANDI TORPEEDO',
    sprite: 'tuna',
    enDesc: 'OCEAN POWER: FAST, +1 HP & +10% GROWTH',
    desc: 'OOKEANI JÕUD: KIIRE, +1 ELU & +10% KASV',
    speedMult: 1.15,
    dashCdMult: 0.84,
    biteMult: 1.08,
    hpBonus: 1,
    massMult: 1.10,
    tailMult: 1.20,
    magnetBonus: 0
  },
  {
    id: 'blueshark',
    region: 2,
    rarity: 'epic',
    unlockEats: 15,
    enName: 'BLUE SHARK',
    estName: 'SINIHAI',
    enSubName: 'OPEN SEA APEX',
    subName: 'AVAMERE TIPPKÜTT',
    sprite: 'blueshark',
    enDesc: 'APEX: +16% JAWS, +1 HP & +40% TAIL DMG',
    desc: 'TIPPKISKJA: +16% LÕUG, +1 ELU & +40% SABA',
    speedMult: 1.13,
    dashCdMult: 0.85,
    biteMult: 1.16,
    hpBonus: 1,
    massMult: 1.08,
    tailMult: 1.40,
    magnetBonus: 0
  }
];

// Wild Ecosystem Species across 3 Regional Seas (English default + Estonian optional)
// region: 0 = Baltic Sea, 1 = North Sea, 2 = Atlantic Ocean
const WILD_SPECIES = [
  // --- REGION 0: BALTIC SEA / LÄÄNEMERI ---
  { id: 'mysid',       region: 0, isTinyPrey: true, enName: 'MYSID',       estName: 'MÜSIID',    enRoleName: 'TINY SHRIMP',     roleName: 'PISIVÄHK',        sprite: 'mysid',       minSize: 5,  maxSize: 8,  speed: 24, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.18, pearls: 1, xp: 4,   minWave: 1 },
  { id: 'sprat',       region: 0, enName: 'SPRAT',       estName: 'KILU',      enRoleName: 'SCHOOL FISH',     roleName: 'PARVEKALA',       sprite: 'sprat',       minSize: 8,  maxSize: 13, speed: 44, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.30, pearls: 1, xp: 7,   minWave: 1 },
  { id: 'stickleback', region: 0, enName: 'STICKLEBACK', estName: 'OGALIK',    enRoleName: 'SPINY FISH',      roleName: 'OGALINE KALA',    sprite: 'stickleback', minSize: 10, maxSize: 15, speed: 42, lungeSpd: 95,  aggro: 0.30, pearlChance: 0.42, pearls: 1, xp: 10,  minWave: 1 },
  { id: 'herring',     region: 0, enName: 'HERRING',     estName: 'RÄIM',      enRoleName: 'SCHOOL FISH',     roleName: 'PARVEKALA',       sprite: 'herring',     minSize: 12, maxSize: 21, speed: 50, lungeSpd: 0,   aggro: 0.15, pearlChance: 0.55, pearls: 1, xp: 14,  minWave: 1 },
  { id: 'flounder',    region: 0, enName: 'FLOUNDER',    estName: 'LEST',      enRoleName: 'FLATFISH',        roleName: 'PÕHJAKALA',       sprite: 'flounder',    minSize: 15, maxSize: 26, speed: 40, lungeSpd: 110, aggro: 0.40, pearlChance: 0.75, pearls: 1, xp: 19,  minWave: 1 },
  { id: 'perch',       region: 0, enName: 'PERCH',       estName: 'AHVEN',     enRoleName: 'PREDATOR',        roleName: 'RÖÖVKALA',        sprite: 'perch',       minSize: 17, maxSize: 30, speed: 54, lungeSpd: 135, aggro: 0.68, pearlChance: 0.90, pearls: 1, xp: 25,  minWave: 1 },
  { id: 'garfish',     region: 0, enName: 'GARFISH',     estName: 'TUULEHAUG', enRoleName: 'BEAK HUNTER',     roleName: 'NOKK-KISKJA',     sprite: 'garfish',     minSize: 21, maxSize: 36, speed: 66, lungeSpd: 162, aggro: 0.75, pearlChance: 1.00, pearls: 1, xp: 32,  minWave: 2 },
  { id: 'cod',         region: 0, enName: 'COD',         estName: 'TURSK',     enRoleName: 'DEEP HUNTER',     roleName: 'SÜVAMERE KISKJA', sprite: 'cod',         minSize: 25, maxSize: 44, speed: 52, lungeSpd: 138, aggro: 0.72, pearlChance: 1.00, pearls: 2, xp: 44,  minWave: 2 },
  { id: 'pike',        region: 0, enName: 'PIKE',        estName: 'HAUG',      enRoleName: 'APEX HUNTER',     roleName: 'TIPPKISKJA',      sprite: 'pike',        minSize: 29, maxSize: 52, speed: 60, lungeSpd: 168, aggro: 0.82, pearlChance: 1.00, pearls: 2, xp: 58,  minWave: 3 },
  { id: 'salmon',      region: 0, enName: 'SALMON',      estName: 'LÕHE',      enRoleName: 'BIG HUNTER',      roleName: 'SUUR RÖÖVKALA',   sprite: 'salmon',      minSize: 35, maxSize: 62, speed: 64, lungeSpd: 165, aggro: 0.80, pearlChance: 1.00, pearls: 3, xp: 75,  minWave: 4 },
  { id: 'sturgeon',    region: 0, enName: 'STURGEON',    estName: 'HIIDTUUR',  enRoleName: 'ARMORED GIANT',   roleName: 'SOOMUSHIIGLANE',  sprite: 'sturgeon',    minSize: 58, maxSize: 80, speed: 54, lungeSpd: 172, aggro: 1.00, pearlChance: 1.00, pearls: 12, xp: 220, minWave: 5, isBoss: true, bossLevel: 0 },

  // --- REGION 1: NORTH SEA / PÕHJAMERI ---
  { id: 'shrimp',      region: 1, isTinyPrey: true, enName: 'SHRIMP',      estName: 'KREVETT',   enRoleName: 'SEA PRAWN',       roleName: 'PÕHJAVÄHK',       sprite: 'shrimp',      minSize: 6,  maxSize: 10, speed: 26, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.24, pearls: 1, xp: 8,   minWave: 1 },
  { id: 'sandeel',     region: 1, enName: 'SANDEEL',     estName: 'TOBIAS',    enRoleName: 'SCHOOL FISH',     roleName: 'PARVEKALA',       sprite: 'sandeel',     minSize: 9,  maxSize: 16, speed: 52, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.38, pearls: 1, xp: 13,  minWave: 1 },
  { id: 'mackerel',    region: 1, enName: 'MACKEREL',    estName: 'MAKRELL',   enRoleName: 'FAST SCHOOLER',   roleName: 'KIIRE PARVEKALA', sprite: 'mackerel',    minSize: 13, maxSize: 24, speed: 62, lungeSpd: 125, aggro: 0.28, pearlChance: 0.62, pearls: 1, xp: 20,  minWave: 1 },
  { id: 'plaice',      region: 1, enName: 'PLAICE',      estName: 'MERILEST',  enRoleName: 'SPOTTED FLAT',    roleName: 'TÄPILINE LEST',   sprite: 'plaice',      minSize: 17, maxSize: 30, speed: 42, lungeSpd: 118, aggro: 0.42, pearlChance: 0.78, pearls: 1, xp: 28,  minWave: 1 },
  { id: 'haddock',     region: 1, enName: 'HADDOCK',     estName: 'KILTTURSK', enRoleName: 'NORTH SEA FISH',  roleName: 'PÕHJAMERE KALA',  sprite: 'haddock',     minSize: 21, maxSize: 37, speed: 54, lungeSpd: 142, aggro: 0.64, pearlChance: 0.92, pearls: 2, xp: 38,  minWave: 1 },
  { id: 'wolffish',    region: 1, enName: 'WOLFFISH',    estName: 'MERIHUNT',  enRoleName: 'REEF HUNTER',     roleName: 'KARIKISKJA',      sprite: 'wolffish',    minSize: 26, maxSize: 47, speed: 52, lungeSpd: 158, aggro: 0.78, pearlChance: 1.00, pearls: 2, xp: 52,  minWave: 2 },
  { id: 'halibut',     region: 1, enName: 'HALIBUT',     estName: 'HIIDLEST',  enRoleName: 'GIANT FLATFISH',  roleName: 'SUUR PÕHJAKALA',  sprite: 'halibut',     minSize: 31, maxSize: 56, speed: 48, lungeSpd: 154, aggro: 0.74, pearlChance: 1.00, pearls: 3, xp: 68,  minWave: 3 },
  { id: 'dogfish',     region: 1, enName: 'DOGFISH',     estName: 'OGAHAI',    enRoleName: 'NORTH SEA SHARK', roleName: 'PÕHJAMERE HAI',   sprite: 'dogfish',     minSize: 37, maxSize: 66, speed: 66, lungeSpd: 180, aggro: 0.86, pearlChance: 1.00, pearls: 3, xp: 88,  minWave: 4 },
  { id: 'seal',        region: 1, enName: 'GREY SEAL',   estName: 'HALLHÜLJES',enRoleName: 'NORTH SEA APEX',  roleName: 'PÕHJAMERE KÜTT',  sprite: 'seal',        minSize: 64, maxSize: 88, speed: 64, lungeSpd: 196, aggro: 1.00, pearlChance: 1.00, pearls: 16, xp: 300, minWave: 5, isBoss: true, bossLevel: 1 },

  // --- REGION 2: ATLANTIC OCEAN / ATLANDI OOKEAN ---
  { id: 'krill',       region: 2, isTinyPrey: true, enName: 'KRILL',       estName: 'KRILL',     enRoleName: 'OCEAN KRILL',     roleName: 'OOKEANI VÄHK',    sprite: 'krill',       minSize: 6,  maxSize: 10, speed: 28, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.28, pearls: 1, xp: 10,  minWave: 1 },
  { id: 'sardine',     region: 2, enName: 'SARDINE',     estName: 'SARDIIN',   enRoleName: 'OCEAN SCHOOL',    roleName: 'OOKEANI PARV',    sprite: 'sardine',     minSize: 10, maxSize: 18, speed: 54, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.45, pearls: 1, xp: 17,  minWave: 1 },
  { id: 'redfish',     region: 2, enName: 'REDFISH',     estName: 'MERIAHVEN', enRoleName: 'DEEP REDFISH',    roleName: 'PUNANE KALA',     sprite: 'redfish',     minSize: 15, maxSize: 27, speed: 50, lungeSpd: 132, aggro: 0.45, pearlChance: 0.68, pearls: 1, xp: 26,  minWave: 1 },
  { id: 'hake',        region: 2, enName: 'HAKE',        estName: 'HEIK',      enRoleName: 'ATLANTIC HUNTER', roleName: 'ATLANDI KÜTT',    sprite: 'hake',        minSize: 19, maxSize: 34, speed: 58, lungeSpd: 152, aggro: 0.65, pearlChance: 0.85, pearls: 2, xp: 38,  minWave: 1 },
  { id: 'seabass',     region: 2, enName: 'SEA BASS',    estName: 'HUNTAHVEN', enRoleName: 'PREDATOR',        roleName: 'RÖÖVKALA',        sprite: 'seabass',     minSize: 23, maxSize: 41, speed: 62, lungeSpd: 162, aggro: 0.72, pearlChance: 0.96, pearls: 2, xp: 52,  minWave: 1 },
  { id: 'bonito',      region: 2, enName: 'BONITO',      estName: 'PELAMIID',  enRoleName: 'PELAGIC HUNTER',  roleName: 'AVAMERE KÜTT',    sprite: 'bonito',      minSize: 28, maxSize: 50, speed: 70, lungeSpd: 185, aggro: 0.80, pearlChance: 1.00, pearls: 3, xp: 70,  minWave: 2 },
  { id: 'tuna',        region: 2, enName: 'TUNA',        estName: 'TUUNIKALA', enRoleName: 'ATLANTIC TUNA',   roleName: 'ATLANDI TUUN',    sprite: 'tuna',        minSize: 35, maxSize: 64, speed: 74, lungeSpd: 198, aggro: 0.84, pearlChance: 1.00, pearls: 4, xp: 92,  minWave: 3 },
  { id: 'blueshark',   region: 2, enName: 'BLUE SHARK',  estName: 'SINIHAI',   enRoleName: 'OPEN SEA SHARK',  roleName: 'AVAMERE HAI',     sprite: 'blueshark',   minSize: 41, maxSize: 74, speed: 72, lungeSpd: 205, aggro: 0.90, pearlChance: 1.00, pearls: 4, xp: 115, minWave: 4 },
  { id: 'swordfish',   region: 2, enName: 'SWORDFISH',   estName: 'MÕÕKKALA',  enRoleName: 'ATLANTIC BLADE',  roleName: 'ATLANDI MÕÕK',    sprite: 'swordfish',   minSize: 70, maxSize: 96, speed: 72, lungeSpd: 268, aggro: 1.00, pearlChance: 1.00, pearls: 22, xp: 400, minWave: 5, isBoss: true, bossLevel: 2 }
];

// Clean 3-Stripe Ocean Palette Swatch Badge (for unlockable palettes, no national flags)
function drawPaletteSwatch(ctx, swatches, x, y, w, h) {
  const cols = swatches && swatches.length ? swatches : ['#0072CE', '#3B945E', '#FECC02'];
  const rx = Math.round(x);
  const ry = Math.round(y);
  const rw = Math.max(6, Math.round(w));
  const rh = Math.max(5, Math.round(h));
  ctx.fillStyle = PALETTE.BLACK;
  ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
  const sw = Math.floor(rw / cols.length);
  for (let i = 0; i < cols.length; i++) {
    ctx.fillStyle = cols[i];
    const cx = rx + i * sw;
    const cw = i === cols.length - 1 ? (rx + rw - cx) : sw;
    ctx.fillRect(cx, ry, cw, rh);
  }
}

window.PALETTE = PALETTE;
window.SPRITE_COLORS = SPRITE_COLORS;
window.RARITY_INFO = RARITY_INFO;
window.FISH_PALETTES = FISH_PALETTES;
window.FISH_SPRITES = FISH_SPRITES;
window.UI_SPRITES = UI_SPRITES;
window.PLAYABLE_SPECIES = PLAYABLE_SPECIES;
window.WILD_SPECIES = WILD_SPECIES;
window.drawPixelText = drawPixelText;
window.getSpriteCanvas = getSpriteCanvas;
window.drawPaletteSwatch = drawPaletteSwatch;
