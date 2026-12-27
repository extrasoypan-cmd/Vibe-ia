import sampleSunsetCoast from '../assets/images/sample_sunset_coast_1798334113841.jpg';
import sampleNightCity from '../assets/images/sample_night_city_1798334114578.jpg';
import sampleMistyForest from '../assets/images/sample_misty_forest_1798334115390.jpg';
import type { SamplePhoto } from '../types/vibe';

export const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: 'sunset-coast',
    label: 'Atardecer en la costa',
    shortLabel: 'Costa',
    caption: 'Hora dorada · Pacífico',
    url: sampleSunsetCoast,
  },
  {
    id: 'night-city',
    label: 'Ciudad nocturna',
    shortLabel: 'Ciudad',
    caption: 'Asfalto húmedo · Neón',
    url: sampleNightCity,
  },
  {
    id: 'misty-forest',
    label: 'Bosque entre bruma',
    shortLabel: 'Bosque',
    caption: 'Amanecer nublado · Pino',
    url: sampleMistyForest,
  },
];
