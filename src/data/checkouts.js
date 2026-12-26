/**
 * Table des routes de checkout (finish en double-out), scores 2 à 170.
 * Généré par scripts/scrape-checkouts.mjs — données : dartscheckoutassistant.com
 * Ne pas éditer à la main : relancer le script.
 *
 * Chaque entrée : { primary: Dart[], backup: { darts: Dart[], leaves: number|null }|null, options: Dart[][] }
 *   backup.leaves : reste laissé par un lancer de préparation (null = c'est une sortie).
 * Dart = { type: 'single'|'double'|'triple'|'bull', sector: number|null, pts: number, label: string }
 */
export const CHECKOUTS = {
  2: {
    primary: [{ type: "double", sector: 1, pts: 2, label: "D1" }],
    backup: null,
    options: [],
  },
  3: {
    primary: [
      { type: "single", sector: 1, pts: 1, label: "1" },
      { type: "double", sector: 1, pts: 2, label: "D1" },
    ],
    backup: null,
    options: [],
  },
  4: {
    primary: [{ type: "double", sector: 2, pts: 4, label: "D2" }],
    backup: null,
    options: [],
  },
  5: {
    primary: [
      { type: "single", sector: 1, pts: 1, label: "1" },
      { type: "double", sector: 2, pts: 4, label: "D2" },
    ],
    backup: null,
    options: [],
  },
  6: {
    primary: [{ type: "double", sector: 3, pts: 6, label: "D3" }],
    backup: null,
    options: [
      [
        { type: "single", sector: 2, pts: 2, label: "2" },
        { type: "double", sector: 2, pts: 4, label: "D2" },
      ],
    ],
  },
  7: {
    primary: [
      { type: "single", sector: 3, pts: 3, label: "3" },
      { type: "double", sector: 2, pts: 4, label: "D2" },
    ],
    backup: null,
    options: [],
  },
  8: {
    primary: [{ type: "double", sector: 4, pts: 8, label: "D4" }],
    backup: null,
    options: [],
  },
  9: {
    primary: [
      { type: "single", sector: 1, pts: 1, label: "1" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [],
  },
  10: {
    primary: [{ type: "double", sector: 5, pts: 10, label: "D5" }],
    backup: null,
    options: [
      [
        { type: "single", sector: 2, pts: 2, label: "2" },
        { type: "double", sector: 4, pts: 8, label: "D4" },
      ],
    ],
  },
  11: {
    primary: [
      { type: "single", sector: 3, pts: 3, label: "3" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [],
  },
  12: {
    primary: [{ type: "double", sector: 6, pts: 12, label: "D6" }],
    backup: null,
    options: [],
  },
  13: {
    primary: [
      { type: "single", sector: 5, pts: 5, label: "5" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [],
  },
  14: {
    primary: [{ type: "double", sector: 7, pts: 14, label: "D7" }],
    backup: null,
    options: [],
  },
  15: {
    primary: [
      { type: "single", sector: 7, pts: 7, label: "7" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [],
  },
  16: {
    primary: [{ type: "double", sector: 8, pts: 16, label: "D8" }],
    backup: null,
    options: [],
  },
  17: {
    primary: [
      { type: "single", sector: 9, pts: 9, label: "9" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [],
  },
  18: {
    primary: [{ type: "double", sector: 9, pts: 18, label: "D9" }],
    backup: null,
    options: [],
  },
  19: {
    primary: [
      { type: "single", sector: 11, pts: 11, label: "11" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 3, pts: 3, label: "3" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
    ],
  },
  20: {
    primary: [{ type: "double", sector: 10, pts: 20, label: "D10" }],
    backup: null,
    options: [],
  },
  21: {
    primary: [
      { type: "single", sector: 13, pts: 13, label: "13" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 5, pts: 5, label: "5" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
    ],
  },
  22: {
    primary: [{ type: "double", sector: 11, pts: 22, label: "D11" }],
    backup: null,
    options: [],
  },
  23: {
    primary: [
      { type: "single", sector: 7, pts: 7, label: "7" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: null,
    options: [],
  },
  24: {
    primary: [{ type: "double", sector: 12, pts: 24, label: "D12" }],
    backup: null,
    options: [],
  },
  25: {
    primary: [
      { type: "single", sector: 9, pts: 9, label: "9" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 4, pts: 8, label: "D4" },
      ],
    ],
  },
  26: {
    primary: [{ type: "double", sector: 13, pts: 26, label: "D13" }],
    backup: null,
    options: [],
  },
  27: {
    primary: [
      { type: "single", sector: 19, pts: 19, label: "19" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 7, pts: 7, label: "7" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
    ],
  },
  28: {
    primary: [{ type: "double", sector: 14, pts: 28, label: "D14" }],
    backup: null,
    options: [],
  },
  29: {
    primary: [
      { type: "single", sector: 13, pts: 13, label: "13" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 5, pts: 5, label: "5" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
    ],
  },
  30: {
    primary: [{ type: "double", sector: 15, pts: 30, label: "D15" }],
    backup: null,
    options: [],
  },
  31: {
    primary: [
      { type: "single", sector: 15, pts: 15, label: "15" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 7, pts: 7, label: "7" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
    ],
  },
  32: {
    primary: [{ type: "double", sector: 16, pts: 32, label: "D16" }],
    backup: null,
    options: [],
  },
  33: {
    primary: [
      { type: "single", sector: 17, pts: 17, label: "17" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 1, pts: 1, label: "1" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  34: {
    primary: [{ type: "double", sector: 17, pts: 34, label: "D17" }],
    backup: null,
    options: [],
  },
  35: {
    primary: [
      { type: "single", sector: 3, pts: 3, label: "3" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
    ],
  },
  36: {
    primary: [{ type: "double", sector: 18, pts: 36, label: "D18" }],
    backup: null,
    options: [],
  },
  37: {
    primary: [
      { type: "single", sector: 5, pts: 5, label: "5" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [],
  },
  38: {
    primary: [{ type: "double", sector: 19, pts: 38, label: "D19" }],
    backup: null,
    options: [],
  },
  39: {
    primary: [
      { type: "single", sector: 7, pts: 7, label: "7" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
    ],
  },
  40: {
    primary: [{ type: "double", sector: 20, pts: 40, label: "D20" }],
    backup: null,
    options: [],
  },
  41: {
    primary: [
      { type: "single", sector: 9, pts: 9, label: "9" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 1, pts: 1, label: "1" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  42: {
    primary: [
      { type: "single", sector: 10, pts: 10, label: "10" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 6, pts: 6, label: "6" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  43: {
    primary: [
      { type: "single", sector: 11, pts: 11, label: "11" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 3, pts: 3, label: "3" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  44: {
    primary: [
      { type: "single", sector: 12, pts: 12, label: "12" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 4, pts: 4, label: "4" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  45: {
    primary: [
      { type: "single", sector: 13, pts: 13, label: "13" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 5, pts: 5, label: "5" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  46: {
    primary: [
      { type: "single", sector: 6, pts: 6, label: "6" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "single", sector: 14, pts: 14, label: "14" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  47: {
    primary: [
      { type: "single", sector: 15, pts: 15, label: "15" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 7, pts: 7, label: "7" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  48: {
    primary: [
      { type: "single", sector: 8, pts: 8, label: "8" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  49: {
    primary: [
      { type: "single", sector: 9, pts: 9, label: "9" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  50: {
    primary: [
      { type: "single", sector: 10, pts: 10, label: "10" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "triple", sector: 10, pts: 30, label: "T10" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
      [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [{ type: "bull", sector: null, pts: 50, label: "Bull" }],
    ],
  },
  51: {
    primary: [
      { type: "single", sector: 11, pts: 11, label: "11" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 15, pts: 15, label: "15" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  52: {
    primary: [
      { type: "single", sector: 12, pts: 12, label: "12" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "triple", sector: 12, pts: 36, label: "T12" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  53: {
    primary: [
      { type: "single", sector: 13, pts: 13, label: "13" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  54: {
    primary: [
      { type: "single", sector: 14, pts: 14, label: "14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [],
  },
  55: {
    primary: [
      { type: "single", sector: 15, pts: 15, label: "15" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [],
  },
  56: {
    primary: [
      { type: "single", sector: 16, pts: 16, label: "16" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 4, pts: 8, label: "D4" },
      ],
    ],
  },
  57: {
    primary: [
      { type: "single", sector: 17, pts: 17, label: "17" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [],
  },
  58: {
    primary: [
      { type: "single", sector: 18, pts: 18, label: "18" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [],
  },
  59: {
    primary: [
      { type: "single", sector: 19, pts: 19, label: "19" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [],
  },
  60: {
    primary: [
      { type: "single", sector: 20, pts: 20, label: "20" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [],
  },
  61: {
    primary: [
      { type: "bull", sector: null, pts: 25, label: "Outer" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: null,
    options: [
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
      [
        { type: "triple", sector: 7, pts: 21, label: "T7" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 11, pts: 33, label: "T11" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      [
        { type: "single", sector: 11, pts: 11, label: "11" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  62: {
    primary: [
      { type: "triple", sector: 10, pts: 30, label: "T10" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "single", sector: 12, pts: 12, label: "12" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 4, pts: 8, label: "D4" },
      ],
      [
        { type: "triple", sector: 12, pts: 36, label: "T12" },
        { type: "double", sector: 13, pts: 26, label: "D13" },
      ],
      [
        { type: "single", sector: 12, pts: 12, label: "12" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  63: {
    primary: [
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 6, pts: 12, label: "D6" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "single", sector: 6, pts: 6, label: "6" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 13, pts: 39, label: "T13" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      [
        { type: "single", sector: 13, pts: 13, label: "13" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  64: {
    primary: [
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "single", sector: 8, pts: 8, label: "8" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 8, pts: 24, label: "T8" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "double", sector: 16, pts: 32, label: "D16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 11, pts: 22, label: "D11" },
      ],
      [
        { type: "single", sector: 14, pts: 14, label: "14" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  65: {
    primary: [
      { type: "bull", sector: null, pts: 25, label: "Outer" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: null,
    options: [
      [
        { type: "triple", sector: 11, pts: 33, label: "T11" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 4, pts: 8, label: "D4" },
      ],
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
      [
        { type: "single", sector: 15, pts: 15, label: "15" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  66: {
    primary: [
      { type: "triple", sector: 10, pts: 30, label: "T10" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 6, pts: 12, label: "D6" },
      ],
      [
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 9, pts: 18, label: "D9" },
      ],
      [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  67: {
    primary: [
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 9, pts: 27, label: "T9" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  68: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 4, pts: 8, label: "D4" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "single", sector: 8, pts: 8, label: "8" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 12, pts: 36, label: "T12" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 7, pts: 14, label: "D7" },
      ],
      [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  69: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 6, pts: 12, label: "D6" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      [
        { type: "triple", sector: 11, pts: 33, label: "T11" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  70: {
    primary: [
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "single", sector: 12, pts: 12, label: "12" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 10, pts: 30, label: "T10" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 5, pts: 10, label: "D5" },
      ],
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  71: {
    primary: [
      { type: "triple", sector: 13, pts: 39, label: "T13" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 13, pts: 13, label: "13" },
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
    ],
  },
  72: {
    primary: [
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 12, pts: 36, label: "T12" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 6, pts: 12, label: "D6" },
      ],
      [
        { type: "double", sector: 18, pts: 36, label: "D18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  73: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "single", sector: 14, pts: 14, label: "14" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      [
        { type: "triple", sector: 11, pts: 33, label: "T11" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  74: {
    primary: [
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 14, pts: 14, label: "14" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 13, pts: 26, label: "D13" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
    ],
  },
  75: {
    primary: [
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 13, pts: 39, label: "T13" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  76: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      [
        { type: "double", sector: 18, pts: 36, label: "D18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  77: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 10, pts: 20, label: "D10" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  78: {
    primary: [
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [],
  },
  79: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 11, pts: 22, label: "D11" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 13, pts: 39, label: "T13" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  80: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 10, pts: 20, label: "D10" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "double", sector: 20, pts: 40, label: "D20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  81: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 12, pts: 36, label: "T12" },
        { type: "double", sector: 13, pts: 26, label: "D13" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  82: {
    primary: [
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 14, pts: 14, label: "14" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 7, pts: 14, label: "D7" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  83: {
    primary: [
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 9, pts: 18, label: "D9" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
    ],
  },
  84: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 11, pts: 22, label: "D11" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "double", sector: 17, pts: 34, label: "D17" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  85: {
    primary: [
      { type: "triple", sector: 15, pts: 45, label: "T15" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 15, pts: 15, label: "15" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 5, pts: 10, label: "D5" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  86: {
    primary: [
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 7, pts: 14, label: "D7" },
      ],
      leaves: null,
    },
    options: [],
  },
  87: {
    primary: [
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 5, pts: 10, label: "D5" },
      ],
      leaves: null,
    },
    options: [],
  },
  88: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 14, pts: 28, label: "D14" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 7, pts: 14, label: "D7" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  89: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 5, pts: 10, label: "D5" },
      ],
      leaves: null,
    },
    options: [],
  },
  90: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 15, pts: 30, label: "D15" },
    ],
    backup: null,
    options: [
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  91: {
    primary: [
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 9, pts: 18, label: "D9" },
      ],
    ],
  },
  92: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
    ],
  },
  93: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 7, pts: 14, label: "D7" },
      ],
    ],
  },
  94: {
    primary: [
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 6, pts: 12, label: "D6" },
      ],
    ],
  },
  95: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 19, pts: 38, label: "D19" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 19, pts: 38, label: "D19" },
        { type: "double", sector: 19, pts: 38, label: "D19" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 5, pts: 10, label: "D5" },
      ],
    ],
  },
  96: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      leaves: null,
    },
    options: [],
  },
  97: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      leaves: null,
    },
    options: [],
  },
  98: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 19, pts: 38, label: "D19" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      leaves: null,
    },
    options: [],
  },
  99: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 10, pts: 10, label: "10" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  100: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  101: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 9, pts: 9, label: "9" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 1, pts: 1, label: "1" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 12, pts: 12, label: "12" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  102: {
    primary: [
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "single", sector: 14, pts: 14, label: "14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 6, pts: 6, label: "6" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  103: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 6, pts: 6, label: "6" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "single", sector: 12, pts: 12, label: "12" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  104: {
    primary: [
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "single", sector: 16, pts: 16, label: "16" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 15, pts: 15, label: "15" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  105: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 8, pts: 8, label: "8" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 13, pts: 13, label: "13" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 5, pts: 5, label: "5" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  106: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 6, pts: 6, label: "6" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 10, pts: 10, label: "10" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  107: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 10, pts: 10, label: "10" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  108: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 8, pts: 8, label: "8" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "single", sector: 14, pts: 14, label: "14" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  109: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 9, pts: 9, label: "9" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  110: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 10, pts: 10, label: "10" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  111: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 14, pts: 14, label: "14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 11, pts: 11, label: "11" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  112: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 12, pts: 12, label: "12" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  113: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 16, pts: 16, label: "16" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 13, pts: 13, label: "13" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  114: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 14, pts: 14, label: "14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  115: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 18, pts: 18, label: "18" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 15, pts: 15, label: "15" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 19, pts: 38, label: "D19" },
      ],
    ],
  },
  116: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "single", sector: 19, pts: 19, label: "19" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  117: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 17, pts: 17, label: "17" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  118: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 18, pts: 18, label: "18" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 19, pts: 38, label: "D19" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
      [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  119: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 12, pts: 36, label: "T12" },
      { type: "double", sector: 13, pts: 26, label: "D13" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [],
  },
  120: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "single", sector: 20, pts: 20, label: "20" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  121: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 11, pts: 33, label: "T11" },
      { type: "double", sector: 14, pts: 28, label: "D14" },
    ],
    backup: {
      darts: [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 11, pts: 11, label: "11" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 5, pts: 10, label: "D5" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      [
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  122: {
    primary: [
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "double", sector: 7, pts: 14, label: "D7" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
    ],
  },
  123: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "double", sector: 9, pts: 18, label: "D9" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 16, pts: 16, label: "16" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  124: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 11, pts: 22, label: "D11" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  125: {
    primary: [
      { type: "bull", sector: null, pts: 25, label: "Outer" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "triple", sector: 13, pts: 39, label: "T13" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  126: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 6, pts: 12, label: "D6" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [],
  },
  127: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 17, pts: 17, label: "17" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  128: {
    primary: [
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 18, pts: 18, label: "18" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 10, pts: 20, label: "D10" },
      ],
    ],
  },
  129: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 12, pts: 36, label: "T12" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 6, pts: 12, label: "D6" },
      ],
    ],
  },
  130: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 5, pts: 10, label: "D5" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
    ],
  },
  131: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 12, pts: 12, label: "12" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 13, pts: 39, label: "T13" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  132: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 12, pts: 12, label: "12" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "triple", sector: 14, pts: 42, label: "T14" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      [
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  133: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 8, pts: 16, label: "D8" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "single", sector: 16, pts: 16, label: "16" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
    ],
  },
  134: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 14, pts: 14, label: "14" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 13, pts: 26, label: "D13" },
      ],
    ],
  },
  135: {
    primary: [
      { type: "bull", sector: null, pts: 50, label: "Bull" },
      { type: "triple", sector: 15, pts: 45, label: "T15" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "bull", sector: null, pts: 25, label: "Outer" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
      leaves: null,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
    ],
  },
  136: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 16, pts: 48, label: "T16" },
      { type: "double", sector: 14, pts: 28, label: "D14" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 16, pts: 16, label: "16" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 8, pts: 16, label: "D8" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  137: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 10, pts: 20, label: "D10" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 17, pts: 17, label: "17" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  138: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 18, pts: 54, label: "T18" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 18, pts: 18, label: "18" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 12, pts: 24, label: "D12" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  139: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 20, pts: 20, label: "20" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 13, pts: 39, label: "T13" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  140: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 10, pts: 20, label: "D10" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "single", sector: 20, pts: 20, label: "20" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  141: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
      ],
      leaves: 16,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  142: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 14, pts: 42, label: "T14" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 10, pts: 30, label: "T10" },
      ],
      leaves: 32,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  143: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 10, pts: 30, label: "T10" },
      ],
      leaves: 36,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  144: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 12, pts: 24, label: "D12" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
      ],
      leaves: 16,
    },
    options: [
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  145: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 15, pts: 45, label: "T15" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 11, pts: 33, label: "T11" },
      ],
      leaves: 32,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "double", sector: 14, pts: 28, label: "D14" },
      ],
    ],
  },
  146: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
      ],
      leaves: 16,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 16, pts: 32, label: "D16" },
      ],
    ],
  },
  147: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
      ],
      leaves: 16,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
    ],
  },
  148: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 14, pts: 28, label: "D14" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
      ],
      leaves: 8,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  149: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
      ],
      leaves: 24,
    },
    options: [],
  },
  150: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 14, pts: 42, label: "T14" },
      ],
      leaves: 32,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 18, pts: 36, label: "D18" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 15, pts: 30, label: "D15" },
      ],
    ],
  },
  151: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 14, pts: 42, label: "T14" },
      ],
      leaves: 32,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
    ],
  },
  152: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 16, pts: 32, label: "D16" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 16, pts: 48, label: "T16" },
      ],
      leaves: 24,
    },
    options: [],
  },
  153: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
      ],
      leaves: 16,
    },
    options: [],
  },
  154: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
      ],
      leaves: 24,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "double", sector: 20, pts: 40, label: "D20" },
      ],
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "double", sector: 17, pts: 34, label: "D17" },
      ],
    ],
  },
  155: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 19, pts: 38, label: "D19" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
      ],
      leaves: 24,
    },
    options: [],
  },
  156: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 18, pts: 36, label: "D18" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
      ],
      leaves: 16,
    },
    options: [],
  },
  157: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
      ],
      leaves: 20,
    },
    options: [],
  },
  158: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 19, pts: 38, label: "D19" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
      ],
      leaves: 24,
    },
    options: [
      [
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  160: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "double", sector: 20, pts: 40, label: "D20" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
      ],
      leaves: 20,
    },
    options: [],
  },
  161: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 17, pts: 51, label: "T17" },
      { type: "bull", sector: null, pts: 50, label: "Bull" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 19, pts: 57, label: "T19" },
      ],
      leaves: 24,
    },
    options: [
      [
        { type: "triple", sector: 19, pts: 57, label: "T19" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  164: {
    primary: [
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "bull", sector: null, pts: 50, label: "Bull" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 19, pts: 19, label: "19" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 15, pts: 45, label: "T15" },
      ],
      leaves: 40,
    },
    options: [
      [
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 18, pts: 54, label: "T18" },
        { type: "bull", sector: null, pts: 50, label: "Bull" },
      ],
    ],
  },
  167: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 19, pts: 57, label: "T19" },
      { type: "bull", sector: null, pts: 50, label: "Bull" },
    ],
    backup: {
      darts: [
        { type: "single", sector: 20, pts: 20, label: "20" },
        { type: "triple", sector: 20, pts: 60, label: "T20" },
        { type: "triple", sector: 17, pts: 51, label: "T17" },
      ],
      leaves: 36,
    },
    options: [],
  },
  170: {
    primary: [
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "triple", sector: 20, pts: 60, label: "T20" },
      { type: "bull", sector: null, pts: 50, label: "Bull" },
    ],
    backup: null,
    options: [],
  },
};

export const CHECKOUT_SCORES = [
  2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
  42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
  61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
  80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98,
  99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114,
  115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129,
  130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144,
  145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 160,
  161, 164, 167, 170,
];

export const CHECKOUT_DATA_SOURCE = "dartscheckoutassistant.com";
