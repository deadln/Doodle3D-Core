import * as contextTools from './contextTools.js';

export const VERSION = '2.1.0';
export const SHAPE_CACHE_LIMIT = 50;
export const PIXEL_RATIO = 1.0;

export const COLOR_STRING_TO_HEX = {
  [contextTools.LIGHT_BLUE_A]: 0xFFA3A3,
  [contextTools.LIGHT_BLUE_B]: 0xF01E1E,
  [contextTools.LIGHT_BLUE_C]: 0x9C1010,

  [contextTools.DARK_BLUE_A]: 0xF7C9A0,
  [contextTools.DARK_BLUE_B]: 0xFF8A00,
  [contextTools.DARK_BLUE_C]: 0x8B5A2B,

  [contextTools.PURPLE_A]: 0xFFF3A3,
  [contextTools.PURPLE_B]: 0xFFD500,
  [contextTools.PURPLE_C]: 0xC99A1E,

  [contextTools.PINK_A]: 0xB4F0A8,
  [contextTools.PINK_B]: 0x2DB84D,
  [contextTools.PINK_C]: 0x1B5A28,

  [contextTools.RED_A]: 0xA6E3FF,
  [contextTools.RED_B]: 0x1FA2F0,
  [contextTools.RED_C]: 0x123F96,

  [contextTools.YELLOW_A]: 0xD7B4FF,
  [contextTools.YELLOW_B]: 0x8E44EC,
  [contextTools.YELLOW_C]: 0x4A1A8C,

  [contextTools.GREEN_A]: 0xFFB3DC,
  [contextTools.GREEN_B]: 0xFF4FA8,
  [contextTools.GREEN_C]: 0xB0185F,

  [contextTools.BLACK_A]: 0xFFFFFF,
  [contextTools.BLACK_B]: 0x9A9A9A,
  [contextTools.BLACK_C]: 0x1C1C1C
};

export const FONT_FACE = {
  [contextTools.KARTINKI]: 'Картинки',
  [contextTools.LOBSTER]: 'Lobster',
  [contextTools.MERRIWEATHER]: 'Merriweather',
  [contextTools.NUNITO]: 'Nunito',
  [contextTools.OSWALD]: 'Oswald',
  [contextTools.PLAY]: 'Play',
  [contextTools.RUSSO_ONE]: 'Russo One',
  [contextTools.SEYMOUR_ONE]: 'Seymour One',
  [contextTools.SHANTELL_SANS]: 'Shantell Sans',
  [contextTools.ALSSCHLANGESANS_BLACK]: 'ALSSchlangesans-Black'
};
