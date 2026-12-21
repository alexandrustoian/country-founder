// Geometria hărții, folosită și de joc, și de scriptul care generează datele.
// Așa, jocul și serverul știu exact aceleași lucruri despre ce țară e prea mică.
import { geoEqualEarth, geoAzimuthalEqualArea, geoPath } from 'd3-geo';
import { REGIONS } from './config.js';

export const WIDTH = 1000;
export const HEIGHT = 600;
// Spațiu lăsat liber în jurul continentului: sus e bara de joc, în dreapta butoanele de zoom
export const PAD = { top: 125, right: 70, bottom: 25, left: 25 };
// px² pe harta neîmărită: o țară mai mică de atât nu poate fi nimerită ușor cu click.
// Pe harta lumii pragul e puțin mai mic, ca țări ca Belgia sau Țările de Jos să rămână în joc.
export const TINY_AREA = { continent: 30, world: 20 };

export const featureKey = (f) => (f.id ? f.id : `name:${f.properties.name}`);

// Forma de încadrat pentru un continent: dreptunghiul bbox sau toate țările lui
function regionShape(regionId, features, regionOf) {
  const { bbox } = REGIONS[regionId];
  if (bbox) {
    const [w, s, e, n] = bbox;
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const lon = w + ((e - w) * i) / 24;
      const lat = s + ((n - s) * i) / 24;
      pts.push([lon, s], [lon, n], [w, lat], [e, lat]);
    }
    return { type: 'MultiPoint', coordinates: pts };
  }
  return { type: 'FeatureCollection', features: features.filter((f) => regionOf(f) === regionId) };
}

// Lumea: proiecția Equal Earth. Un continent: proiecție azimutală centrată pe el,
// ca formele țărilor să nu fie deformate.
// `regionOf(feature)` întoarce continentul unei țări (sau undefined).
// `view` (opțional) = mărimea reală a ecranului: { width, height, pad }. Jocul îl dă ca harta
// să umple ecranul (telefon în portret, monitor lat); scriptul de date folosește harta 1000×600.
export function pathFor(regionId, features, regionOf, view) {
  const w = view?.width ?? WIDTH;
  const h = view?.height ?? HEIGHT;
  const pad = view?.pad ?? PAD;
  const extent = [[pad.left, pad.top], [w - pad.right, h - pad.bottom]];
  if (regionId === 'world') {
    // Harta lumii folosește aproape toată lățimea; doar Arcticul ajunge sub bara de joc
    const worldExtent = view ? [[pad.left, pad.top * 0.6], [w - pad.left, h - pad.bottom]] : [[10, 70], [WIDTH - 10, HEIGHT - 10]];
    return geoPath(geoEqualEarth().fitExtent(worldExtent, { type: 'Sphere' }));
  }
  const [lon, lat] = REGIONS[regionId].center;
  const projection = geoAzimuthalEqualArea()
    .rotate([-lon, -lat])
    .clipAngle(100)
    .fitExtent(extent, view?.fitTo ?? regionShape(regionId, features, regionOf));
  return geoPath(projection);
}
