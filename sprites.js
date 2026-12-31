// LÄÄNEMERI — Detailed Pixel Art, Baltic Nations Palettes & 5x7 Pixel Font

// Core Estonian UI Palette (Sinimustvalge) + Surrounding Baltic Nations Accents
const PALETTE = {
  // Estonia (Eesti — Sinimustvalge)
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

  // Surrounding Baltic Sea Nations Colors (Finland, Sweden, Latvia, Lithuania, Poland, Denmark, Germany)
  FIN_BLUE:    '#003580', // Finland sea-cross navy
  SWE_TEAL:    '#006AA7', // Sweden Baltic teal-blue
  SWE_GOLD:    '#FECC02', // Sweden / Germany / Lithuania bright gold
  AMBER:       '#D98200', // Baltic amber deep gold
  LTU_GREEN:   '#006A44', // Lithuania forest / kelp green
  MOSS_GREEN:  '#3B945E', // Sunlit Baltic reed/perch green
  LAT_CARMINE: '#9E3039', // Latvia deep carmine maroon
  CRIMSON:     '#DC143C', // Denmark / Poland / Germany vivid red
  CORAL:       '#FF6B6B', // Salmon / fin highlight
  UMBER:       '#4A3222', // Flounder / seafloor dark brown
  SAND:        '#C8A165'  // Coastal sand / mottling
};

// Expanded Pixel Sprite Color Key Map
const SPRITE_COLORS = {
  '.': null,
  'K': PALETTE.BLACK,       // Outline / pupil / deep shadow
  'N': PALETTE.DARK_NAVY,   // Deep navy shading
  'D': PALETTE.DEEP_BLUE,   // Estonian dark blue / gill shadow
  'B': PALETTE.BLUE,        // Estonian royal blue
  'L': PALETTE.BRIGHT_BLUE, // Bright water blue highlight
  'I': PALETTE.ICE_BLUE,    // Nordic ice blue
  'S': PALETTE.SILVER,      // Fish scale silver
  'W': PALETTE.WHITE,       // Crisp white belly / teeth / specular
  'F': PALETTE.FIN_BLUE,    // Finnish deep blue
  'C': PALETTE.SWE_TEAL,    // Swedish pelagic teal
  'Y': PALETTE.SWE_GOLD,    // Swedish / Lithuanian / German gold
  'A': PALETTE.AMBER,       // Baltic amber
  'G': PALETTE.LTU_GREEN,   // Lithuanian dark green
  'E': PALETTE.MOSS_GREEN,  // Bright perch/pike green
  'M': PALETTE.LAT_CARMINE, // Latvian carmine maroon
  'R': PALETTE.CRIMSON,     // Danish / Polish crimson red
  'P': PALETTE.CORAL,       // Coral pink-red highlight
  'U': PALETTE.UMBER,       // Dark brown-umber
  'T': PALETTE.SAND         // Warm Baltic sand
};

// Selectable Baltic Nation Heraldic Skins for Players (P1 defaults to Estonia!)
const BALTIC_SKINS = [
  {
    id: 'estonia',
    name: 'ESTONIA',
    badge: '#2A9DF4',
    map: {
      'G': '#003B73', 'E': '#0072CE', 'U': '#001D38', 'T': '#8AC8FF',
      'M': '#003B73', 'R': '#0072CE', 'P': '#8AC8FF', 'Y': '#FFFFFF', 'A': '#BACCE0'
    }
  },
  {
    id: 'natural',
    name: 'NATIVE COLORS',
    badge: '#FECC02',
    map: null // Uses species' full multi-nation natural colors!
  },
  {
    id: 'finland',
    name: 'FINLAND',
    badge: '#8AC8FF',
    map: {
      'D': '#003580', 'B': '#FFFFFF', 'L': '#E6F2FF', 'I': '#003580', 'S': '#BACCE0',
      'G': '#003580', 'E': '#E6F2FF', 'U': '#003580', 'T': '#FFFFFF', 'R': '#0072CE', 'M': '#003580', 'Y': '#8AC8FF'
    }
  },
  {
    id: 'sweden',
    name: 'SWEDEN',
    badge: '#FECC02',
    map: {
      'D': '#004B78', 'B': '#006AA7', 'L': '#2A9DF4', 'I': '#FECC02', 'S': '#FFE570', 'W': '#FECC02',
      'G': '#004B78', 'E': '#006AA7', 'U': '#004B78', 'T': '#FECC02', 'R': '#FECC02', 'M': '#D98200'
    }
  },
  {
    id: 'latvia',
    name: 'LATVIA',
    badge: '#FF6B6B',
    map: {
      'D': '#5E1920', 'B': '#9E3039', 'L': '#C94A54', 'I': '#FFFFFF', 'S': '#F2D5D7',
      'G': '#5E1920', 'E': '#9E3039', 'U': '#5E1920', 'T': '#FFFFFF', 'R': '#FFFFFF', 'Y': '#FFFFFF'
    }
  },
  {
    id: 'lithuania',
    name: 'LITHUANIA',
    badge: '#FECC02',
    map: {
      'D': '#006A44', 'B': '#3B945E', 'L': '#FECC02', 'I': '#FECC02', 'S': '#F5E6A8',
      'W': '#DC143C', 'R': '#DC143C', 'M': '#9E3039'
    }
  },
  {
    id: 'denmark',
    name: 'DENMARK',
    badge: '#FF6B6B',
    map: {
      'D': '#8F0B20', 'B': '#C8102E', 'L': '#FFFFFF', 'I': '#FFFFFF', 'S': '#F5D8DC', 'W': '#FFFFFF',
      'G': '#8F0B20', 'E': '#C8102E', 'U': '#8F0B20', 'T': '#FFFFFF', 'R': '#FFFFFF', 'Y': '#FFFFFF'
    }
  },
  {
    id: 'poland',
    name: 'POLAND',
    badge: '#FF6B6B',
    map: {
      'D': '#BACCE0', 'B': '#FFFFFF', 'L': '#FFFFFF', 'I': '#FFFFFF', 'S': '#DC143C', 'W': '#DC143C',
      'G': '#FFFFFF', 'E': '#FFFFFF', 'U': '#FFFFFF', 'T': '#DC143C', 'R': '#DC143C', 'Y': '#DC143C'
    }
  },
  {
    id: 'germany',
    name: 'GERMANY',
    badge: '#FECC02',
    map: {
      'D': '#000000', 'B': '#1C1C1C', 'L': '#DC143C', 'I': '#DC143C', 'S': '#FECC02', 'W': '#FECC02',
      'G': '#000000', 'E': '#DC143C', 'U': '#000000', 'T': '#FECC02', 'R': '#DC143C', 'Y': '#FECC02'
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

// Playable Baltic Native Fish Roster
const PLAYABLE_SPECIES = [
  {
    id: 'herring',
    estName: 'RÄIM',
    engName: 'BALTIC HERRING',
    nation: 'ESTONIA',
    sprite: 'herring',
    desc: 'NATIONAL FISH OF ESTONIA! AGILE SWIMMER, FAST DASH RECHARGE.',
    speedMult: 1.13,
    dashCdMult: 0.80,
    biteMult: 1.0,
    hpBonus: 0,
    massMult: 1.06
  },
  {
    id: 'perch',
    estName: 'AHVEN',
    engName: 'EUROPEAN PERCH',
    nation: 'LITHUANIA',
    sprite: 'perch',
    desc: 'STRIPED REEF HUNTER. SPINY ARMOR & BALANCED JAWS.',
    speedMult: 1.02,
    dashCdMult: 0.95,
    biteMult: 1.05,
    hpBonus: 1,
    massMult: 1.0
  },
  {
    id: 'pike',
    estName: 'HAUG',
    engName: 'NORTHERN PIKE',
    nation: 'BALTIC REEDS',
    sprite: 'pike',
    desc: 'AMBUSH APEX TORPEDO. LONG LUNGE DASH & FIERCE TAIL-BITE.',
    speedMult: 0.97,
    dashCdMult: 1.02,
    biteMult: 1.10,
    hpBonus: 0,
    massMult: 1.03
  },
  {
    id: 'flounder',
    estName: 'LEST',
    engName: 'BALTIC FLOUNDER',
    nation: 'LATVIA',
    desc: 'COASTAL FLATFISH TANK. EXTRA SCALES & PEARL MAGNETISM.',
    sprite: 'flounder',
    speedMult: 0.93,
    dashCdMult: 0.94,
    biteMult: 1.02,
    hpBonus: 1,
    massMult: 1.0
  }
];

// Wild Ecosystem Species across Baltic Sea Depths
// Balanced Pearl economy (pearlChance + pearls) & deadly predator speeds/lunges!
const WILD_SPECIES = [
  { id: 'mysid',       estName: 'MÜSIID',    engName: 'MYSID SHRIMP',    nation: 'FINLAND',   sprite: 'mysid',       minSize: 5,  maxSize: 8,  speed: 24, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.18, pearls: 1, xp: 4,   minWave: 1 },
  { id: 'sprat',       estName: 'KILU',      engName: 'BALTIC SPRAT',    nation: 'FINLAND',   sprite: 'sprat',       minSize: 8,  maxSize: 13, speed: 44, lungeSpd: 0,   aggro: 0.0,  pearlChance: 0.30, pearls: 1, xp: 7,   minWave: 1 },
  { id: 'stickleback', estName: 'OGALIK',    engName: 'STICKLEBACK',     nation: 'DENMARK',   sprite: 'stickleback', minSize: 10, maxSize: 15, speed: 42, lungeSpd: 95,  aggro: 0.30, pearlChance: 0.42, pearls: 1, xp: 10,  minWave: 1 },
  { id: 'herring',     estName: 'RÄIM',      engName: 'HERRING',         nation: 'ESTONIA',   sprite: 'herring',     minSize: 12, maxSize: 21, speed: 50, lungeSpd: 0,   aggro: 0.15, pearlChance: 0.55, pearls: 1, xp: 14,  minWave: 1 },
  { id: 'flounder',    estName: 'LEST',      engName: 'FLOUNDER',        nation: 'LATVIA',    sprite: 'flounder',    minSize: 15, maxSize: 26, speed: 40, lungeSpd: 110, aggro: 0.40, pearlChance: 0.75, pearls: 1, xp: 19,  minWave: 1 },
  { id: 'perch',       estName: 'AHVEN',     engName: 'PERCH',           nation: 'LITHUANIA', sprite: 'perch',       minSize: 17, maxSize: 30, speed: 54, lungeSpd: 135, aggro: 0.68, pearlChance: 0.90, pearls: 1, xp: 25,  minWave: 1 },
  { id: 'garfish',     estName: 'TUULEHAUG', engName: 'GARFISH',         nation: 'SWEDEN',    sprite: 'garfish',     minSize: 21, maxSize: 36, speed: 66, lungeSpd: 162, aggro: 0.75, pearlChance: 1.00, pearls: 1, xp: 32,  minWave: 2 },
  { id: 'cod',         estName: 'TURSK',     engName: 'BALTIC COD',      nation: 'SWEDEN',    sprite: 'cod',         minSize: 25, maxSize: 44, speed: 52, lungeSpd: 138, aggro: 0.72, pearlChance: 1.00, pearls: 2, xp: 44,  minWave: 2 },
  { id: 'pike',        estName: 'HAUG',      engName: 'NORTHERN PIKE',   nation: 'LITHUANIA', sprite: 'pike',        minSize: 29, maxSize: 52, speed: 60, lungeSpd: 168, aggro: 0.82, pearlChance: 1.00, pearls: 2, xp: 58,  minWave: 3 },
  { id: 'salmon',      estName: 'LÕHE',      engName: 'BALTIC SALMON',   nation: 'POLAND',    sprite: 'salmon',      minSize: 35, maxSize: 62, speed: 64, lungeSpd: 165, aggro: 0.80, pearlChance: 1.00, pearls: 3, xp: 75,  minWave: 4 },
  { id: 'sturgeon',    estName: 'HIIDTUUR',  engName: 'BALTIC STURGEON', nation: 'GERMANY',   sprite: 'sturgeon',    minSize: 58, maxSize: 80, speed: 54, lungeSpd: 172, aggro: 1.00, pearlChance: 1.00, pearls: 12,xp: 220, minWave: 5, isBoss: true }
];

// Estonian Flag Banner Helper
function drawEstonianFlag(ctx, x, y, w, bandH) {
  drawBalticFlag(ctx, 'estonia', x, y, w, bandH * 3);
}

// Authentic Pixel-Art Baltic Sea National Flags!
// Correctly renders Nordic Crosses (Sweden, Denmark, Finland), Polish 2-band bicolor, Latvian 2:1:2 carmine, & tricolors!
function drawBalticFlag(ctx, nationId, x, y, w, h) {
  const id = String(nationId || 'estonia').toLowerCase();
  const rx = Math.round(x);
  const ry = Math.round(y);
  const rw = Math.max(6, Math.round(w));
  const rh = Math.max(5, Math.round(h));

  // Crisp 1px pixel frame
  ctx.fillStyle = PALETTE.BLACK;
  ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);

  if (id === 'sweden') {
    // Sweden: Blue (#006AA7) field with Golden-Yellow (#FECC02) Nordic Cross shifted toward hoist
    ctx.fillStyle = '#006AA7';
    ctx.fillRect(rx, ry, rw, rh);
    const thick = Math.max(1, Math.round(rh * 0.24));
    const vx = rx + Math.max(2, Math.round(rw * 0.30));
    const hy = ry + Math.floor((rh - thick) / 2);
    ctx.fillStyle = '#FECC02';
    ctx.fillRect(rx, hy, rw, thick);
    ctx.fillRect(vx, ry, thick, rh);
  } else if (id === 'denmark') {
    // Denmark (Dannebrog): Crimson Red (#C8102E) field with White (#FFFFFF) Nordic Cross shifted toward hoist
    ctx.fillStyle = '#C8102E';
    ctx.fillRect(rx, ry, rw, rh);
    const thick = Math.max(1, Math.round(rh * 0.24));
    const vx = rx + Math.max(2, Math.round(rw * 0.30));
    const hy = ry + Math.floor((rh - thick) / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(rx, hy, rw, thick);
    ctx.fillRect(vx, ry, thick, rh);
  } else if (id === 'finland') {
    // Finland: White (#FFFFFF) field with Sea-Blue (#003580) Nordic Cross shifted toward hoist
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(rx, ry, rw, rh);
    const thick = Math.max(1, Math.round(rh * 0.25));
    const vx = rx + Math.max(2, Math.round(rw * 0.30));
    const hy = ry + Math.floor((rh - thick) / 2);
    ctx.fillStyle = '#003580';
    ctx.fillRect(rx, hy, rw, thick);
    ctx.fillRect(vx, ry, thick, rh);
  } else if (id === 'poland') {
    // Poland: 2 equal horizontal bands — Top White (#FFFFFF), Bottom Crimson Red (#DC143C)
    const topH = Math.floor(rh / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(rx, ry, rw, topH);
    ctx.fillStyle = '#DC143C';
    ctx.fillRect(rx, ry + topH, rw, rh - topH);
  } else if (id === 'latvia') {
    // Latvia: Carmine Maroon (#9E3039) with narrower central White stripe (2:1:2 ratio)
    ctx.fillStyle = '#9E3039';
    ctx.fillRect(rx, ry, rw, rh);
    const midH = Math.max(1, Math.round(rh * 0.22));
    const midY = ry + Math.floor((rh - midH) / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(rx, midY, rw, midH);
  } else if (id === 'lithuania') {
    // Lithuania: Yellow (#FDB913), Green (#006A44), Red (#C1272D)
    const b1 = Math.round(rh / 3);
    const b2 = Math.round((rh * 2) / 3) - b1;
    ctx.fillStyle = '#FDB913';
    ctx.fillRect(rx, ry, rw, b1);
    ctx.fillStyle = '#006A44';
    ctx.fillRect(rx, ry + b1, rw, b2);
    ctx.fillStyle = '#C1272D';
    ctx.fillRect(rx, ry + b1 + b2, rw, rh - b1 - b2);
  } else if (id === 'germany') {
    // Germany: Black (#000000), Red (#DD0000), Gold (#FFCE00)
    const b1 = Math.round(rh / 3);
    const b2 = Math.round((rh * 2) / 3) - b1;
    ctx.fillStyle = '#000000';
    ctx.fillRect(rx, ry, rw, b1);
    ctx.fillStyle = '#DD0000';
    ctx.fillRect(rx, ry + b1, rw, b2);
    ctx.fillStyle = '#FFCE00';
    ctx.fillRect(rx, ry + b1 + b2, rw, rh - b1 - b2);
  } else if (id === 'natural') {
    // Multi-color Baltic Sea ecosystem emblem (4 quadrants)
    const hw = Math.floor(rw / 2);
    const hh = Math.floor(rh / 2);
    ctx.fillStyle = '#0072CE';
    ctx.fillRect(rx, ry, hw, hh);
    ctx.fillStyle = '#FECC02';
    ctx.fillRect(rx + hw, ry, rw - hw, hh);
    ctx.fillStyle = '#006A44';
    ctx.fillRect(rx, ry + hh, hw, rh - hh);
    ctx.fillStyle = '#DC143C';
    ctx.fillRect(rx + hw, ry + hh, rw - hw, rh - hh);
  } else {
    // Estonia (Sinimustvalge): Blue (#0072CE), Black (#000000), White (#FFFFFF)
    const b1 = Math.round(rh / 3);
    const b2 = Math.round((rh * 2) / 3) - b1;
    ctx.fillStyle = '#0072CE';
    ctx.fillRect(rx, ry, rw, b1);
    ctx.fillStyle = '#000000';
    ctx.fillRect(rx, ry + b1, rw, b2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(rx, ry + b1 + b2, rw, rh - b1 - b2);
  }
}

window.PALETTE = PALETTE;
window.SPRITE_COLORS = SPRITE_COLORS;
window.BALTIC_SKINS = BALTIC_SKINS;
window.FISH_SPRITES = FISH_SPRITES;
window.UI_SPRITES = UI_SPRITES;
window.PLAYABLE_SPECIES = PLAYABLE_SPECIES;
window.WILD_SPECIES = WILD_SPECIES;
window.drawPixelText = drawPixelText;
window.getSpriteCanvas = getSpriteCanvas;
window.drawEstonianFlag = drawEstonianFlag;
window.drawBalticFlag = drawBalticFlag;
