import { FONT_FACE } from '../constants/general.js';
import * as contextTools from '../constants/contextTools.js';
import FontLoaded from 'font-loaded';
import { load as loadPattern } from '../d2/Shape.js';
import { load as loadMatcapMaterial } from '../d3/MatcapMaterial.js';
import jss from 'jss';
import kartinki_url from '../../fonts/Kartinki.woff';
import lobster_url from '../../fonts/Lobster-Regular.woff';
import merriweather_url from '../../fonts/Merriweather-Black.woff';
import nunito_url from '../../fonts/Nunito-Black.woff';
import oswald_url from '../../fonts/Oswald-Bold.woff';
import play_url from '../../fonts/Play-Regular.woff';
import russo_one_url from '../../fonts/RussoOne-Regular.woff';
import seymour_one_url from '../../fonts/SeymourOne-Regular.woff';
import shantell_sans_url from '../../fonts/ShantellSans-ExtraBold.woff';
import als_schlangesans_black_url from '../../fonts/ALSSchlangesans-Black.woff';

const fontFaces = [
  { url: kartinki_url,       family: FONT_FACE[contextTools.KARTINKI], },
  { url: lobster_url,       family: FONT_FACE[contextTools.LOBSTER], },
  { url: merriweather_url,  family: FONT_FACE[contextTools.MERRIWEATHER], },
  { url: nunito_url,        family: FONT_FACE[contextTools.NUNITO], },
  { url: oswald_url,        family: FONT_FACE[contextTools.OSWALD], },
  { url: play_url,          family: FONT_FACE[contextTools.PLAY], },
  { url: russo_one_url,     family: FONT_FACE[contextTools.RUSSO_ONE], },
  { url: seymour_one_url,   family: FONT_FACE[contextTools.SEYMOUR_ONE], },
  { url: shantell_sans_url, family: FONT_FACE[contextTools.SHANTELL_SANS], },
  { url: als_schlangesans_black_url, family: FONT_FACE[contextTools.ALSSCHLANGESANS_BLACK], },
];

jss.createStyleSheet({
    '@font-face': fontFaces.map(({ url, family }) => ({
        'font-family': family,
        'src': `url("${url}") format("woff")`
    })),
}).attach();

const loadFont = font => {
  const fontLoaded = new FontLoaded(font);
  return new Promise((resolve, reject) => {
    fontLoaded.on('load', resolve);
    fontLoaded.on('error', reject);
  });
};
export const loadFonts = Promise.all(Object.values(FONT_FACE).map(loadFont));

let loaded = false;
export const load = Promise.all([loadFonts, loadPattern, loadMatcapMaterial]).then(() => loaded = true);
export const isLoaded = () => loaded;
