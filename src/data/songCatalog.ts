import type { Song } from '../types/vibe';

// Catálogo curado de 100 canciones reales (10 por cada uno de los 10 géneros).
// No contiene audio ni enlaces pirata: solo metadatos emocionales y enlaces de búsqueda oficiales.
export const SONG_CATALOG: Song[] = [
  // 1. ROCK (10)
  {
    id: 'rock-01', title: 'Where Is My Mind?', artist: 'Pixies', album: 'Surfer Rosa', year: 1988, genre: 'Rock', bpm: 81,
    vector: { energy: 0.62, valence: 0.36, warmth: 0.44, brightness: 0.42, tension: 0.72, acousticness: 0.18 },
    cues: ['nocturno', 'alto contraste', 'melancólico', 'urbano'],
    character: 'Guitarras crudas con tensión contenida y estética de filme alternativo.',
  },
  {
    id: 'rock-02', title: 'Dreams', artist: 'Fleetwood Mac', album: 'Rumours', year: 1977, genre: 'Rock', bpm: 120,
    vector: { energy: 0.56, valence: 0.64, warmth: 0.76, brightness: 0.68, tension: 0.36, acousticness: 0.56 },
    cues: ['atardecer', 'cálido', 'horizonte', 'agua'],
    character: 'Groove sedoso y calidez analógica de los setenta.',
  },
  {
    id: 'rock-03', title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', album: 'AM', year: 2013, genre: 'Rock', bpm: 85,
    vector: { energy: 0.68, valence: 0.32, warmth: 0.38, brightness: 0.28, tension: 0.78, acousticness: 0.12 },
    cues: ['nocturno', 'monocromo', 'alto contraste', 'urbano'],
    character: 'Riff hipnótico de media noche con sombras marcadas.',
  },
  {
    id: 'rock-04', title: 'Here Comes the Sun', artist: 'The Beatles', album: 'Abbey Road', year: 1969, genre: 'Rock', bpm: 129,
    vector: { energy: 0.64, valence: 0.92, warmth: 0.88, brightness: 0.9, tension: 0.14, acousticness: 0.68 },
    cues: ['luminoso', 'atardecer', 'cálido', 'naturaleza'],
    character: 'Optimismo acústico luminoso ideal para escenas radiantes.',
  },
  {
    id: 'rock-05', title: 'Time', artist: 'Pink Floyd', album: 'The Dark Side of the Moon', year: 1973, genre: 'Rock', bpm: 120,
    vector: { energy: 0.58, valence: 0.28, warmth: 0.42, brightness: 0.32, tension: 0.82, acousticness: 0.3 },
    cues: ['monocromo', 'nocturno', 'horizonte', 'alto contraste'],
    character: 'Escala cinematográfica y tensión existencial progresiva.',
  },
  {
    id: 'rock-06', title: 'De Música Ligera', artist: 'Soda Stereo', album: 'Canción Animal', year: 1990, genre: 'Rock', bpm: 124,
    vector: { energy: 0.88, valence: 0.72, warmth: 0.64, brightness: 0.68, tension: 0.52, acousticness: 0.1 },
    cues: ['vibrante', 'urbano', 'alto contraste', 'textura rica'],
    character: 'Pulso de estadio en español, eléctrico y directo.',
  },
  {
    id: 'rock-07', title: 'Smells Like Teen Spirit', artist: 'Nirvana', album: 'Nevermind', year: 1991, genre: 'Rock', bpm: 117,
    vector: { energy: 0.96, valence: 0.28, warmth: 0.36, brightness: 0.42, tension: 0.9, acousticness: 0.06 },
    cues: ['alto contraste', 'vibrante', 'textura rica', 'urbano'],
    character: 'Explosión grunge cruda con máxima descarga energética.',
  },
  {
    id: 'rock-08', title: 'Eres', artist: 'Café Tacvba', album: 'Cuatro Caminos', year: 2003, genre: 'Rock', bpm: 75,
    vector: { energy: 0.56, valence: 0.72, warmth: 0.82, brightness: 0.68, tension: 0.24, acousticness: 0.54 },
    cues: ['cálido', 'atardecer', 'melancólico', 'minimalista'],
    character: 'Balada romántica cálida y cercana de rock alternativo mexicano.',
  },
  {
    id: 'rock-09', title: 'Black', artist: 'Pearl Jam', album: 'Ten', year: 1991, genre: 'Rock', bpm: 78,
    vector: { energy: 0.46, valence: 0.18, warmth: 0.52, brightness: 0.26, tension: 0.76, acousticness: 0.44 },
    cues: ['melancólico', 'bruma', 'nocturno', 'monocromo'],
    character: 'Balada intensa y visceral envuelta en sombras cálidas.',
  },
  {
    id: 'rock-10', title: 'Mr. Brightside', artist: 'The Killers', album: 'Hot Fuss', year: 2004, genre: 'Rock', bpm: 148,
    vector: { energy: 0.94, valence: 0.68, warmth: 0.58, brightness: 0.78, tension: 0.66, acousticness: 0.08 },
    cues: ['neón', 'urbano', 'vibrante', 'nocturno'],
    character: 'Guitarras brillantes y euforia urbana a alta velocidad.',
  },

  // 2. POP (10)
  {
    id: 'pop-01', title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', year: 2020, genre: 'Pop', bpm: 171,
    vector: { energy: 0.9, valence: 0.56, warmth: 0.54, brightness: 0.52, tension: 0.68, acousticness: 0.04 },
    cues: ['neón', 'nocturno', 'urbano', 'vibrante'],
    character: 'Synth-pop ochentero pensado para luces de avenida nocturna.',
  },
  {
    id: 'pop-02', title: 'Golden Hour', artist: 'Kacey Musgraves', album: 'Golden Hour', year: 2018, genre: 'Pop', bpm: 94,
    vector: { energy: 0.44, valence: 0.88, warmth: 0.92, brightness: 0.84, tension: 0.12, acousticness: 0.66 },
    cues: ['atardecer', 'cálido', 'luminoso', 'horizonte'],
    character: 'Calidez delicada de atardecer en tonos ámbar y miel.',
  },
  {
    id: 'pop-03', title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', year: 2020, genre: 'Pop', bpm: 103,
    vector: { energy: 0.88, valence: 0.9, warmth: 0.7, brightness: 0.86, tension: 0.22, acousticness: 0.06 },
    cues: ['vibrante', 'luminoso', 'neón', 'urbano'],
    character: 'Energía disco brillante con pulso festivo impecable.',
  },
  {
    id: 'pop-04', title: 'Green Light', artist: 'Lorde', album: 'Melodrama', year: 2017, genre: 'Pop', bpm: 129,
    vector: { energy: 0.8, valence: 0.62, warmth: 0.48, brightness: 0.58, tension: 0.62, acousticness: 0.2 },
    cues: ['neón', 'nocturno', 'alto contraste', 'vibrante'],
    character: 'Catarsis nocturna que estalla de lo íntimo al movimiento.',
  },
  {
    id: 'pop-05', title: 'As It Was', artist: 'Harry Styles', album: 'Harry’s House', year: 2022, genre: 'Pop', bpm: 174,
    vector: { energy: 0.78, valence: 0.68, warmth: 0.62, brightness: 0.76, tension: 0.32, acousticness: 0.28 },
    cues: ['luminoso', 'vibrante', 'minimalista', 'horizonte'],
    character: 'Pop agridulce, ágil y nostálgico con luz de tarde.',
  },
  {
    id: 'pop-06', title: 'Limón y Sal', artist: 'Julieta Venegas', album: 'Limón y Sal', year: 2006, genre: 'Pop', bpm: 112,
    vector: { energy: 0.6, valence: 0.84, warmth: 0.8, brightness: 0.8, tension: 0.16, acousticness: 0.62 },
    cues: ['cálido', 'luminoso', 'atardecer', 'minimalista'],
    character: 'Acordeón cercano y ternura luminosa de pop latino.',
  },
  {
    id: 'pop-07', title: 'Midnight Rain', artist: 'Taylor Swift', album: 'Midnights', year: 2022, genre: 'Pop', bpm: 140,
    vector: { energy: 0.42, valence: 0.34, warmth: 0.34, brightness: 0.26, tension: 0.52, acousticness: 0.24 },
    cues: ['nocturno', 'frío', 'bruma', 'urbano'],
    character: 'Electropop tenue con sensación de lluvia sobre ventanas.',
  },
  {
    id: 'pop-08', title: 'Running Up That Hill', artist: 'Kate Bush', album: 'Hounds of Love', year: 1985, genre: 'Pop', bpm: 108,
    vector: { energy: 0.76, valence: 0.42, warmth: 0.5, brightness: 0.44, tension: 0.8, acousticness: 0.22 },
    cues: ['horizonte', 'alto contraste', 'nocturno', 'textura rica'],
    character: 'Drama sintético épico con percusión marcial y amplitud.',
  },
  {
    id: 'pop-09', title: 'Electric Feel', artist: 'MGMT', album: 'Oracular Spectacular', year: 2007, genre: 'Pop', bpm: 103,
    vector: { energy: 0.82, valence: 0.82, warmth: 0.72, brightness: 0.76, tension: 0.28, acousticness: 0.18 },
    cues: ['vibrante', 'neón', 'atardecer', 'textura rica'],
    character: 'Psicodelia pop colorida de bajo elástico y sintetizadores.',
  },
  {
    id: 'pop-10', title: 'Ocean Eyes', artist: 'Billie Eilish', album: 'Don’t Smile at Me', year: 2017, genre: 'Pop', bpm: 145,
    vector: { energy: 0.26, valence: 0.4, warmth: 0.3, brightness: 0.5, tension: 0.34, acousticness: 0.52 },
    cues: ['agua', 'frío', 'bruma', 'minimalista'],
    character: 'Vocales etéreas flotando sobre tonos azulados y calma (sencillo subido en 2015, lanzamiento comercial en 2016; EP de 2017).',
  },

  // 3. INDIE (10)
  {
    id: 'indie-01', title: 'Space Song', artist: 'Beach House', album: 'Depression Cherry', year: 2015, genre: 'Indie', bpm: 74,
    vector: { energy: 0.34, valence: 0.28, warmth: 0.42, brightness: 0.3, tension: 0.48, acousticness: 0.38 },
    cues: ['bruma', 'nocturno', 'melancólico', 'horizonte'],
    character: 'Dream-pop envolvente de cámara lenta y nostalgia espacial.',
  },
  {
    id: 'indie-02', title: 'The Less I Know the Better', artist: 'Tame Impala', album: 'Currents', year: 2015, genre: 'Indie', bpm: 117,
    vector: { energy: 0.78, valence: 0.68, warmth: 0.6, brightness: 0.64, tension: 0.44, acousticness: 0.14 },
    cues: ['vibrante', 'neón', 'urbano', 'atardecer'],
    character: 'Bajo psicodélico magnético con producción saturada y moderna.',
  },
  {
    id: 'indie-03', title: 'Sunsetz', artist: 'Cigarettes After Sex', album: 'Cigarettes After Sex', year: 2017, genre: 'Indie', bpm: 100,
    vector: { energy: 0.22, valence: 0.36, warmth: 0.56, brightness: 0.28, tension: 0.38, acousticness: 0.48 },
    cues: ['atardecer', 'monocromo', 'nocturno', 'melancólico'],
    character: 'Reverb lento, intimidad nocturna y atmósfera en sepia.',
  },
  {
    id: 'indie-04', title: '1901', artist: 'Phoenix', album: 'Wolfgang Amadeus Phoenix', year: 2009, genre: 'Indie', bpm: 144,
    vector: { energy: 0.86, valence: 0.82, warmth: 0.66, brightness: 0.82, tension: 0.34, acousticness: 0.16 },
    cues: ['luminoso', 'urbano', 'vibrante', 'simétrico'],
    character: 'Indie pop europeo nítido, geométrico y lleno de impulso.',
  },
  {
    id: 'indie-05', title: 'Chamber of Reflection', artist: 'Mac DeMarco', album: 'Salad Days', year: 2014, genre: 'Indie', bpm: 131,
    vector: { energy: 0.32, valence: 0.46, warmth: 0.64, brightness: 0.46, tension: 0.28, acousticness: 0.36 },
    cues: ['melancólico', 'cálido', 'bruma', 'minimalista'],
    character: 'Teclado ondulante con vibra de cinta VHS al atardecer.',
  },
  {
    id: 'indie-06', title: 'Brillas', artist: 'León Larregui', album: 'Solstis', year: 2012, genre: 'Indie', bpm: 120,
    vector: { energy: 0.5, valence: 0.72, warmth: 0.78, brightness: 0.62, tension: 0.22, acousticness: 0.48 },
    cues: ['atardecer', 'cálido', 'horizonte', 'agua'],
    character: 'Indie romántico mexicano con brisa cálida y pulso suave.',
  },
  {
    id: 'indie-07', title: 'Sparks', artist: 'Coldplay', album: 'Parachutes', year: 2000, genre: 'Indie', bpm: 103,
    vector: { energy: 0.24, valence: 0.38, warmth: 0.58, brightness: 0.34, tension: 0.32, acousticness: 0.78 },
    cues: ['nocturno', 'minimalista', 'melancólico', 'bruma'],
    character: 'Acústica susurrada de penumbra serena y cercanía.',
  },
  {
    id: 'indie-08', title: 'Riptide', artist: 'Vance Joy', album: 'Dream Your Life Away', year: 2013, genre: 'Indie', bpm: 102,
    vector: { energy: 0.68, valence: 0.88, warmth: 0.8, brightness: 0.84, tension: 0.16, acousticness: 0.62 },
    cues: ['agua', 'luminoso', 'cálido', 'atardecer'],
    character: 'Ukelele fresco y melodía costera de cielo despejado.',
  },
  {
    id: 'indie-09', title: 'Myth', artist: 'Beach House', album: 'Bloom', year: 2012, genre: 'Indie', bpm: 88,
    vector: { energy: 0.48, valence: 0.42, warmth: 0.5, brightness: 0.48, tension: 0.5, acousticness: 0.34 },
    cues: ['horizonte', 'bruma', 'monocromo', 'agua'],
    character: 'Horizontes de ensueño con guitarras luminosas y eco.',
  },
  {
    id: 'indie-10', title: 'Fuentes de Ortiz', artist: 'Ed Maverick', album: 'Mix pa’ Llorar en tu Cuarto', year: 2018, genre: 'Indie', bpm: 92,
    vector: { energy: 0.34, valence: 0.26, warmth: 0.62, brightness: 0.34, tension: 0.44, acousticness: 0.88 },
    cues: ['melancólico', 'cálido', 'minimalista', 'nocturno'],
    character: 'Guitarra acústica desnuda y nostalgia íntima.',
  },

  // 4. ELECTRÓNICA (10)
  {
    id: 'elec-01', title: 'Midnight City', artist: 'M83', album: 'Hurry Up, We’re Dreaming', year: 2011, genre: 'Electrónica', bpm: 105,
    vector: { energy: 0.88, valence: 0.72, warmth: 0.52, brightness: 0.64, tension: 0.56, acousticness: 0.04 },
    cues: ['neón', 'urbano', 'nocturno', 'vibrante'],
    character: 'Sintetizadores cinematográficos hechos para autopistas nocturnas.',
  },
  {
    id: 'elec-02', title: 'Nightcall', artist: 'Kavinsky', album: 'OutRun', year: 2013, genre: 'Electrónica', bpm: 91,
    vector: { energy: 0.64, valence: 0.28, warmth: 0.36, brightness: 0.22, tension: 0.82, acousticness: 0.02 },
    cues: ['nocturno', 'neón', 'urbano', 'frío'],
    character: 'Synthwave oscuro con reflejos de lluvia y faros (sencillo original de 2010; álbum OutRun de 2013).',
  },
  {
    id: 'elec-03', title: 'Veridis Quo', artist: 'Daft Punk', album: 'Discovery', year: 2001, genre: 'Electrónica', bpm: 112,
    vector: { energy: 0.42, valence: 0.48, warmth: 0.44, brightness: 0.46, tension: 0.4, acousticness: 0.14 },
    cues: ['simétrico', 'minimalista', 'frío', 'nocturno'],
    character: 'Órgano electrónico hipnótico, sobrio y contemplativo.',
  },
  {
    id: 'elec-04', title: 'Breathe', artist: 'Télépopmusik', album: 'Genetic World', year: 2001, genre: 'Electrónica', bpm: 84,
    vector: { energy: 0.36, valence: 0.56, warmth: 0.58, brightness: 0.62, tension: 0.22, acousticness: 0.26 },
    cues: ['bruma', 'agua', 'horizonte', 'minimalista'],
    character: 'Downtempo suave que respira como niebla sobre el mar.',
  },
  {
    id: 'elec-05', title: 'Strobe', artist: 'Deadmau5', album: 'For Lack of a Better Name', year: 2009, genre: 'Electrónica', bpm: 128,
    vector: { energy: 0.72, valence: 0.54, warmth: 0.38, brightness: 0.52, tension: 0.58, acousticness: 0.02 },
    cues: ['horizonte', 'frío', 'nocturno', 'simétrico'],
    character: 'Progresión paciente de electrónica atmosférica e inmensa.',
  },
  {
    id: 'elec-06', title: 'Porcelain', artist: 'Moby', album: 'Play', year: 1999, genre: 'Electrónica', bpm: 95,
    vector: { energy: 0.44, valence: 0.44, warmth: 0.48, brightness: 0.52, tension: 0.36, acousticness: 0.32 },
    cues: ['bruma', 'melancólico', 'agua', 'horizonte'],
    character: 'Cuerdas sintéticas y melancolía limpia de amanecer.',
  },
  {
    id: 'elec-07', title: 'Instant Crush', artist: 'Daft Punk feat. Julian Casablancas', album: 'Random Access Memories', year: 2013, genre: 'Electrónica', bpm: 110,
    vector: { energy: 0.66, valence: 0.46, warmth: 0.58, brightness: 0.48, tension: 0.48, acousticness: 0.16 },
    cues: ['atardecer', 'neón', 'urbano', 'melancólico'],
    character: 'Vocoder nostálgico entre luces cálidas y asfalto.',
  },
  {
    id: 'elec-08', title: 'A Walk', artist: 'Tycho', album: 'Dive', year: 2011, genre: 'Electrónica', bpm: 140,
    vector: { energy: 0.54, valence: 0.7, warmth: 0.82, brightness: 0.74, tension: 0.18, acousticness: 0.34 },
    cues: ['atardecer', 'naturaleza', 'cálido', 'horizonte'],
    character: 'Electrónica analógica soleada con textura de película.',
  },
  {
    id: 'elec-09', title: 'Genesis', artist: 'Justice', album: 'Cross', year: 2007, genre: 'Electrónica', bpm: 117,
    vector: { energy: 0.96, valence: 0.4, warmth: 0.42, brightness: 0.46, tension: 0.92, acousticness: 0.02 },
    cues: ['alto contraste', 'monocromo', 'urbano', 'textura rica'],
    character: 'Electro monumental de distorsión precisa e impacto máximo.',
  },
  {
    id: 'elec-10', title: 'Xtal', artist: 'Aphex Twin', album: 'Selected Ambient Works 85–92', year: 1992, genre: 'Electrónica', bpm: 120,
    vector: { energy: 0.46, valence: 0.52, warmth: 0.36, brightness: 0.56, tension: 0.3, acousticness: 0.12 },
    cues: ['bruma', 'frío', 'naturaleza', 'minimalista'],
    character: 'Ambient techno cristalino con aura brumosa y pura.',
  },

  // 5. HIP-HOP (10)
  {
    id: 'hip-01', title: 'N.Y. State of Mind', artist: 'Nas', album: 'Illmatic', year: 1994, genre: 'Hip-Hop', bpm: 84,
    vector: { energy: 0.68, valence: 0.24, warmth: 0.36, brightness: 0.26, tension: 0.86, acousticness: 0.26 },
    cues: ['nocturno', 'monocromo', 'urbano', 'alto contraste'],
    character: 'Piano sombrío y boom-bap documental de calle.',
  },
  {
    id: 'hip-02', title: 'Feather', artist: 'Nujabes feat. Cise Starr & Akin', album: 'Modal Soul', year: 2005, genre: 'Hip-Hop', bpm: 92,
    vector: { energy: 0.52, valence: 0.72, warmth: 0.74, brightness: 0.68, tension: 0.2, acousticness: 0.6 },
    cues: ['atardecer', 'naturaleza', 'cálido', 'bruma'],
    character: 'Jazz-hop poético, sereno y lleno de luz orgánica.',
  },
  {
    id: 'hip-03', title: 'Electric Relaxation', artist: 'A Tribe Called Quest', album: 'Midnight Marauders', year: 1993, genre: 'Hip-Hop', bpm: 94,
    vector: { energy: 0.54, valence: 0.7, warmth: 0.8, brightness: 0.62, tension: 0.22, acousticness: 0.48 },
    cues: ['cálido', 'urbano', 'atardecer', 'minimalista'],
    character: 'Cadencia relajada y calidez clásica de los noventa.',
  },
  {
    id: 'hip-04', title: 'HUMBLE.', artist: 'Kendrick Lamar', album: 'DAMN.', year: 2017, genre: 'Hip-Hop', bpm: 150,
    vector: { energy: 0.9, valence: 0.48, warmth: 0.46, brightness: 0.52, tension: 0.82, acousticness: 0.08 },
    cues: ['alto contraste', 'urbano', 'monocromo', 'simétrico'],
    character: 'Minimalismo percusivo de alto impacto visual.',
  },
  {
    id: 'hip-05', title: '90210', artist: 'Travis Scott', album: 'Rodeo', year: 2015, genre: 'Hip-Hop', bpm: 112,
    vector: { energy: 0.62, valence: 0.34, warmth: 0.44, brightness: 0.32, tension: 0.7, acousticness: 0.18 },
    cues: ['nocturno', 'neón', 'urbano', 'bruma'],
    character: 'Atmósfera cinematográfica nocturna con cambios de plano.',
  },
  {
    id: 'hip-06', title: 'Ms. Jackson', artist: 'OutKast', album: 'Stankonia', year: 2000, genre: 'Hip-Hop', bpm: 95,
    vector: { energy: 0.7, valence: 0.68, warmth: 0.68, brightness: 0.66, tension: 0.32, acousticness: 0.24 },
    cues: ['vibrante', 'urbano', 'textura rica', 'cálido'],
    character: 'Groove ingenioso y producción vibrante con alma funk.',
  },
  {
    id: 'hip-07', title: 'Muerte en Hawái', artist: 'Calle 13', album: 'Entren los Que Quieran', year: 2010, genre: 'Hip-Hop', bpm: 88,
    vector: { energy: 0.56, valence: 0.74, warmth: 0.82, brightness: 0.76, tension: 0.24, acousticness: 0.64 },
    cues: ['agua', 'atardecer', 'cálido', 'naturaleza'],
    character: 'Crónica tropical y relajada con brisa de costa.',
  },
  {
    id: 'hip-08', title: 'Shook Ones, Pt. II', artist: 'Mobb Deep', album: 'The Infamous', year: 1995, genre: 'Hip-Hop', bpm: 94,
    vector: { energy: 0.74, valence: 0.16, warmth: 0.28, brightness: 0.2, tension: 0.94, acousticness: 0.16 },
    cues: ['monocromo', 'nocturno', 'frío', 'alto contraste'],
    character: 'Tensión cruda y atmósfera fría de invierno urbano.',
  },
  {
    id: 'hip-09', title: 'SICKO MODE', artist: 'Travis Scott', album: 'ASTROWORLD', year: 2018, genre: 'Hip-Hop', bpm: 155,
    vector: { energy: 0.94, valence: 0.52, warmth: 0.5, brightness: 0.48, tension: 0.84, acousticness: 0.04 },
    cues: ['neón', 'vibrante', 'alto contraste', 'urbano'],
    character: 'Montaña rusa sonora con transiciones bruscas de energía.',
  },
  {
    id: 'hip-10', title: 'Luv (sic) Pt. 3', artist: 'Nujabes feat. Shing02', album: 'Modal Soul', year: 2005, genre: 'Hip-Hop', bpm: 94,
    vector: { energy: 0.48, valence: 0.66, warmth: 0.76, brightness: 0.6, tension: 0.24, acousticness: 0.56 },
    cues: ['cálido', 'melancólico', 'atardecer', 'minimalista'],
    character: 'Loop cálido y nostalgia serena con sello artesanal.',
  },

  // 6. R&B / SOUL (10)
  {
    id: 'rnb-01', title: 'Redbone', artist: 'Childish Gambino', album: 'Awaken, My Love!', year: 2016, genre: 'R&B / Soul', bpm: 80,
    vector: { energy: 0.52, valence: 0.48, warmth: 0.7, brightness: 0.36, tension: 0.54, acousticness: 0.34 },
    cues: ['nocturno', 'cálido', 'neón', 'melancólico'],
    character: 'Funk psicodélico nocturno y seductor de luces bajas.',
  },
  {
    id: 'rnb-02', title: 'Pink + White', artist: 'Frank Ocean', album: 'Blonde', year: 2016, genre: 'R&B / Soul', bpm: 80,
    vector: { energy: 0.44, valence: 0.76, warmth: 0.84, brightness: 0.74, tension: 0.18, acousticness: 0.54 },
    cues: ['atardecer', 'cálido', 'luminoso', 'horizonte'],
    character: 'Elegancia vaporosa y nostalgia dorada de tarde libre.',
  },
  {
    id: 'rnb-03', title: 'Best Part', artist: 'Daniel Caesar feat. H.E.R.', album: 'Freudian', year: 2017, genre: 'R&B / Soul', bpm: 75,
    vector: { energy: 0.28, valence: 0.8, warmth: 0.88, brightness: 0.7, tension: 0.1, acousticness: 0.86 },
    cues: ['cálido', 'atardecer', 'minimalista', 'luminoso'],
    character: 'Intimidad acústica de voz cercana y luz ámbar.',
  },
  {
    id: 'rnb-04', title: 'Get You', artist: 'Daniel Caesar feat. Kali Uchis', album: 'Freudian', year: 2017, genre: 'R&B / Soul', bpm: 74,
    vector: { energy: 0.34, valence: 0.62, warmth: 0.76, brightness: 0.46, tension: 0.24, acousticness: 0.56 },
    cues: ['cálido', 'nocturno', 'atardecer', 'bruma'],
    character: 'Soul aterciopelado con armonías profundas y calmadas.',
  },
  {
    id: 'rnb-05', title: 'Telepatía', artist: 'Kali Uchis', album: 'Sin Miedo', year: 2020, genre: 'R&B / Soul', bpm: 84,
    vector: { energy: 0.58, valence: 0.7, warmth: 0.72, brightness: 0.64, tension: 0.26, acousticness: 0.28 },
    cues: ['atardecer', 'vibrante', 'neón', 'cálido'],
    character: 'Bilingüe, etéreo y seductor con pulso hipnótico.',
  },
  {
    id: 'rnb-06', title: 'Ain’t No Sunshine', artist: 'Bill Withers', album: 'Just As I Am', year: 1971, genre: 'R&B / Soul', bpm: 78,
    vector: { energy: 0.32, valence: 0.22, warmth: 0.62, brightness: 0.28, tension: 0.58, acousticness: 0.82 },
    cues: ['monocromo', 'melancólico', 'minimalista', 'nocturno'],
    character: 'Soul clásico crudo, despojado y emocionalmente honesto.',
  },
  {
    id: 'rnb-07', title: 'Let’s Stay Together', artist: 'Al Green', album: 'Let’s Stay Together', year: 1972, genre: 'R&B / Soul', bpm: 102,
    vector: { energy: 0.48, valence: 0.82, warmth: 0.9, brightness: 0.72, tension: 0.14, acousticness: 0.66 },
    cues: ['cálido', 'atardecer', 'luminoso', 'textura rica'],
    character: 'Metales cálidos y suavidad atemporal de vinilo clásico.',
  },
  {
    id: 'rnb-08', title: 'Good Days', artist: 'SZA', album: 'SOS', year: 2022, genre: 'R&B / Soul', bpm: 121,
    vector: { energy: 0.54, valence: 0.68, warmth: 0.72, brightness: 0.72, tension: 0.28, acousticness: 0.44 },
    cues: ['luminoso', 'naturaleza', 'atardecer', 'bruma'],
    character: 'R&B luminoso y flotante de guitarra cristalina (sencillo original de 2020; álbum SOS de 2022).',
  },
  {
    id: 'rnb-09', title: 'Superstition', artist: 'Stevie Wonder', album: 'Talking Book', year: 1972, genre: 'R&B / Soul', bpm: 101,
    vector: { energy: 0.86, valence: 0.84, warmth: 0.78, brightness: 0.78, tension: 0.38, acousticness: 0.32 },
    cues: ['vibrante', 'cálido', 'urbano', 'alto contraste'],
    character: 'Clavinet electrizante y groove infalible.',
  },
  {
    id: 'rnb-10', title: 'Nights', artist: 'Frank Ocean', album: 'Blonde', year: 2016, genre: 'R&B / Soul', bpm: 90,
    vector: { energy: 0.56, valence: 0.44, warmth: 0.52, brightness: 0.4, tension: 0.56, acousticness: 0.36 },
    cues: ['nocturno', 'urbano', 'neón', 'melancólico'],
    character: 'Doble atmósfera que cruza del día agitado a la madrugada.',
  },

  // 7. JAZZ (10)
  {
    id: 'jazz-01', title: 'So What', artist: 'Miles Davis', album: 'Kind of Blue', year: 1959, genre: 'Jazz', bpm: 136,
    vector: { energy: 0.36, valence: 0.46, warmth: 0.42, brightness: 0.38, tension: 0.44, acousticness: 0.9 },
    cues: ['monocromo', 'nocturno', 'frío', 'minimalista'],
    character: 'Jazz modal frío y arquitectónico en blanco y negro.',
  },
  {
    id: 'jazz-02', title: 'Blue in Green', artist: 'Miles Davis', album: 'Kind of Blue', year: 1959, genre: 'Jazz', bpm: 58,
    vector: { energy: 0.14, valence: 0.24, warmth: 0.36, brightness: 0.24, tension: 0.42, acousticness: 0.96 },
    cues: ['bruma', 'nocturno', 'melancólico', 'frío'],
    character: 'Trompeta suspendida en la penumbra de las tres de la mañana.',
  },
  {
    id: 'jazz-03', title: 'Take Five', artist: 'The Dave Brubeck Quartet', album: 'Time Out', year: 1959, genre: 'Jazz', bpm: 174,
    vector: { energy: 0.58, valence: 0.64, warmth: 0.56, brightness: 0.6, tension: 0.38, acousticness: 0.88 },
    cues: ['simétrico', 'urbano', 'monocromo', 'textura rica'],
    character: 'Compás 5/4 preciso y elegante como fotografía geométrica.',
  },
  {
    id: 'jazz-04', title: 'The Girl from Ipanema', artist: 'Stan Getz & João Gilberto', album: 'Getz/Gilberto', year: 1964, genre: 'Jazz', bpm: 129,
    vector: { energy: 0.34, valence: 0.84, warmth: 0.9, brightness: 0.84, tension: 0.08, acousticness: 0.92 },
    cues: ['atardecer', 'agua', 'cálido', 'luminoso'],
    character: 'Bossa nova solar con brisa de playa y calma absoluta.',
  },
  {
    id: 'jazz-05', title: 'Autumn Leaves', artist: 'Chet Baker', album: 'Chet Baker in Tokyo', year: 1987, genre: 'Jazz', bpm: 112,
    vector: { energy: 0.22, valence: 0.3, warmth: 0.62, brightness: 0.36, tension: 0.36, acousticness: 0.94 },
    cues: ['melancólico', 'atardecer', 'cálido', 'bruma'],
    character: 'Trompeta melancólica envuelta en tonos ocres de otoño.',
  },
  {
    id: 'jazz-06', title: 'In a Sentimental Mood', artist: 'Duke Ellington & John Coltrane', album: 'Duke Ellington & John Coltrane', year: 1963, genre: 'Jazz', bpm: 64,
    vector: { energy: 0.18, valence: 0.42, warmth: 0.72, brightness: 0.38, tension: 0.26, acousticness: 0.96 },
    cues: ['nocturno', 'cálido', 'monocromo', 'minimalista'],
    character: 'Balada íntima de madera, humo suave y respeto absoluto.',
  },
  {
    id: 'jazz-07', title: 'Moanin’', artist: 'Art Blakey & The Jazz Messengers', album: 'Moanin’', year: 1958, genre: 'Jazz', bpm: 126,
    vector: { energy: 0.72, valence: 0.62, warmth: 0.68, brightness: 0.54, tension: 0.46, acousticness: 0.86 },
    cues: ['urbano', 'alto contraste', 'textura rica', 'cálido'],
    character: 'Hard bop vigoroso con pulso de club clásico.',
  },
  {
    id: 'jazz-08', title: 'My Favorite Things', artist: 'John Coltrane', album: 'My Favorite Things', year: 1961, genre: 'Jazz', bpm: 175,
    vector: { energy: 0.64, valence: 0.66, warmth: 0.54, brightness: 0.62, tension: 0.52, acousticness: 0.88 },
    cues: ['vibrante', 'textura rica', 'naturaleza', 'luminoso'],
    character: 'Saxofón soprano en espiral luminosa y enérgica.',
  },
  {
    id: 'jazz-09', title: 'Naima', artist: 'John Coltrane', album: 'Giant Steps', year: 1959, genre: 'Jazz', bpm: 56,
    vector: { energy: 0.16, valence: 0.48, warmth: 0.64, brightness: 0.44, tension: 0.22, acousticness: 0.96 },
    cues: ['bruma', 'minimalista', 'cálido', 'horizonte'],
    character: 'Elegía serena de armonía abierta y pausa contemplativa.',
  },
  {
    id: 'jazz-10', title: 'Cantaloupe Island', artist: 'Herbie Hancock', album: 'Empyrean Isles', year: 1964, genre: 'Jazz', bpm: 116,
    vector: { energy: 0.62, valence: 0.72, warmth: 0.7, brightness: 0.66, tension: 0.3, acousticness: 0.82 },
    cues: ['agua', 'cálido', 'vibrante', 'urbano'],
    character: 'Groove juguetón de piano y metales con energía fresca.',
  },

  // 8. LO-FI / AMBIENT (10)
  {
    id: 'lofi-01', title: 'Snowfall', artist: 'Øneheart & reidenshi', album: 'Snowfall', year: 2022, genre: 'Lo-Fi / Ambient', bpm: 95,
    vector: { energy: 0.12, valence: 0.26, warmth: 0.26, brightness: 0.32, tension: 0.3, acousticness: 0.66 },
    cues: ['frío', 'bruma', 'nocturno', 'minimalista'],
    character: 'Textura glacial y nostálgica de quietud invernal.',
  },
  {
    id: 'lofi-02', title: '1/1 (Music for Airports)', artist: 'Brian Eno', album: 'Ambient 1: Music for Airports', year: 1978, genre: 'Lo-Fi / Ambient', bpm: 72,
    vector: { energy: 0.08, valence: 0.52, warmth: 0.48, brightness: 0.66, tension: 0.12, acousticness: 0.78 },
    cues: ['minimalista', 'horizonte', 'simétrico', 'bruma'],
    character: 'Piano en loop de calma arquitectónica y espacio abierto.',
  },
  {
    id: 'lofi-03', title: 'Aruarian Dance', artist: 'Nujabes', album: 'Samurai Champloo Music Record', year: 2004, genre: 'Lo-Fi / Ambient', bpm: 88,
    vector: { energy: 0.34, valence: 0.7, warmth: 0.84, brightness: 0.68, tension: 0.12, acousticness: 0.76 },
    cues: ['atardecer', 'cálido', 'agua', 'naturaleza'],
    character: 'Guitarra serena y beat analógico de tarde dorada.',
  },
  {
    id: 'lofi-04', title: 'Avril 14th', artist: 'Aphex Twin', album: 'Drukqs', year: 2001, genre: 'Lo-Fi / Ambient', bpm: 79,
    vector: { energy: 0.18, valence: 0.5, warmth: 0.58, brightness: 0.58, tension: 0.22, acousticness: 0.96 },
    cues: ['minimalista', 'naturaleza', 'melancólico', 'bruma'],
    character: 'Piano íntimo, frágil y cristalino como lluvia fina.',
  },
  {
    id: 'lofi-05', title: 'Gymnopédie No. 1', artist: 'Erik Satie', album: 'Trois Gymnopédies', year: 1888, genre: 'Lo-Fi / Ambient', bpm: 74,
    vector: { energy: 0.06, valence: 0.34, warmth: 0.46, brightness: 0.48, tension: 0.2, acousticness: 0.98 },
    cues: ['monocromo', 'bruma', 'minimalista', 'melancólico'],
    character: 'Quietud absoluta en blanco y negro, pausada y eterna.',
  },
  {
    id: 'lofi-06', title: 'Affection', artist: 'Jinsang', album: 'Solitude', year: 2016, genre: 'Lo-Fi / Ambient', bpm: 82,
    vector: { energy: 0.24, valence: 0.58, warmth: 0.76, brightness: 0.54, tension: 0.12, acousticness: 0.68 },
    cues: ['cálido', 'atardecer', 'minimalista', 'urbano'],
    character: 'Crujido de vinilo y acordes cálidos de habitación tranquila.',
  },
  {
    id: 'lofi-07', title: 'Weightless', artist: 'Marconi Union', album: 'Weightless', year: 2011, genre: 'Lo-Fi / Ambient', bpm: 60,
    vector: { energy: 0.04, valence: 0.44, warmth: 0.42, brightness: 0.42, tension: 0.08, acousticness: 0.64 },
    cues: ['bruma', 'frío', 'nocturno', 'minimalista'],
    character: 'Ondas ambientales de relajación profunda sin aristas.',
  },
  {
    id: 'lofi-08', title: 'On the Nature of Daylight', artist: 'Max Richter', album: 'The Blue Notebooks', year: 2004, genre: 'Lo-Fi / Ambient', bpm: 66,
    vector: { energy: 0.22, valence: 0.2, warmth: 0.4, brightness: 0.34, tension: 0.64, acousticness: 0.96 },
    cues: ['bruma', 'melancólico', 'naturaleza', 'monocromo'],
    character: 'Cuerdas cinematográficas de dolor silencioso y belleza pura.',
  },
  {
    id: 'lofi-09', title: 'Luv Letters', artist: 'Kupla', album: 'Kingdom in Blue', year: 2019, genre: 'Lo-Fi / Ambient', bpm: 80,
    vector: { energy: 0.26, valence: 0.62, warmth: 0.56, brightness: 0.58, tension: 0.16, acousticness: 0.72 },
    cues: ['agua', 'bruma', 'cálido', 'naturaleza'],
    character: 'Piano lo-fi apacible con eco de lluvia lejana.',
  },
  {
    id: 'lofi-10', title: 'Nuvole Bianche', artist: 'Ludovico Einaudi', album: 'Una Mattina', year: 2004, genre: 'Lo-Fi / Ambient', bpm: 132,
    vector: { energy: 0.28, valence: 0.56, warmth: 0.54, brightness: 0.64, tension: 0.32, acousticness: 0.98 },
    cues: ['horizonte', 'bruma', 'luminoso', 'naturaleza'],
    character: 'Melodía creciente de piano como nubes abriéndose al alba.',
  },

  // 9. REGGAETÓN / URBANO (10)
  {
    id: 'urb-01', title: 'Tití Me Preguntó', artist: 'Bad Bunny', album: 'Un Verano Sin Ti', year: 2022, genre: 'Reggaetón / Urbano', bpm: 107,
    vector: { energy: 0.9, valence: 0.86, warmth: 0.86, brightness: 0.82, tension: 0.26, acousticness: 0.1 },
    cues: ['vibrante', 'cálido', 'luminoso', 'urbano'],
    character: 'Fiesta de verano desbordante, callejera y solar.',
  },
  {
    id: 'urb-02', title: 'Ojitos Lindos', artist: 'Bad Bunny & Bomba Estéreo', album: 'Un Verano Sin Ti', year: 2022, genre: 'Reggaetón / Urbano', bpm: 80,
    vector: { energy: 0.52, valence: 0.76, warmth: 0.82, brightness: 0.7, tension: 0.14, acousticness: 0.42 },
    cues: ['atardecer', 'agua', 'cálido', 'horizonte'],
    character: 'Romanticismo caribeño suave y luminoso al caer el sol.',
  },
  {
    id: 'urb-03', title: 'Dakiti', artist: 'Bad Bunny & Jhayco', album: 'El Último Tour del Mundo', year: 2020, genre: 'Reggaetón / Urbano', bpm: 110,
    vector: { energy: 0.72, valence: 0.46, warmth: 0.42, brightness: 0.34, tension: 0.52, acousticness: 0.06 },
    cues: ['nocturno', 'neón', 'urbano', 'frío'],
    character: 'Perreo espacial de medianoche con bajos profundos y neón.',
  },
  {
    id: 'urb-04', title: 'Safaera', artist: 'Bad Bunny, Jowell & Randy, Ñengo Flow', album: 'YHLQMDLG', year: 2020, genre: 'Reggaetón / Urbano', bpm: 96,
    vector: { energy: 0.96, valence: 0.82, warmth: 0.72, brightness: 0.68, tension: 0.56, acousticness: 0.04 },
    cues: ['vibrante', 'alto contraste', 'urbano', 'textura rica'],
    character: 'Collage eléctrico de alta energía y cambios constantes.',
  },
  {
    id: 'urb-05', title: 'LA COMBI VERSACE', artist: 'ROSALÍA & Tokischa', album: 'MOTOMAMI', year: 2022, genre: 'Reggaetón / Urbano', bpm: 100,
    vector: { energy: 0.86, valence: 0.64, warmth: 0.62, brightness: 0.68, tension: 0.58, acousticness: 0.08 },
    cues: ['alto contraste', 'vibrante', 'urbano', 'minimalista'],
    character: 'Dembow vanguardista, filoso y de alto contraste editorial.',
  },
  {
    id: 'urb-06', title: 'Saoko', artist: 'ROSALÍA', album: 'MOTOMAMI', year: 2022, genre: 'Reggaetón / Urbano', bpm: 100,
    vector: { energy: 0.88, valence: 0.58, warmth: 0.54, brightness: 0.52, tension: 0.74, acousticness: 0.08 },
    cues: ['alto contraste', 'monocromo', 'urbano', 'neón'],
    character: 'Ruptura urbana de distorsión precisa y estética nocturna.',
  },
  {
    id: 'urb-07', title: 'Hawái', artist: 'Maluma', album: 'Papi Juancho', year: 2020, genre: 'Reggaetón / Urbano', bpm: 90,
    vector: { energy: 0.66, valence: 0.62, warmth: 0.76, brightness: 0.68, tension: 0.28, acousticness: 0.22 },
    cues: ['atardecer', 'agua', 'cálido', 'vibrante'],
    character: 'Cadencia melódica de playa con toque nostálgico.',
  },
  {
    id: 'urb-08', title: 'Gasolina', artist: 'Daddy Yankee', album: 'Barrio Fino', year: 2004, genre: 'Reggaetón / Urbano', bpm: 96,
    vector: { energy: 0.96, valence: 0.8, warmth: 0.72, brightness: 0.74, tension: 0.6, acousticness: 0.04 },
    cues: ['vibrante', 'alto contraste', 'urbano', 'neón'],
    character: 'Clásico explosivo con pulso urbano imparable.',
  },
  {
    id: 'urb-09', title: 'LUNA', artist: 'Feid & ATL Jacob', album: 'FERXXOCALIPSIS', year: 2023, genre: 'Reggaetón / Urbano', bpm: 100,
    vector: { energy: 0.68, valence: 0.44, warmth: 0.48, brightness: 0.36, tension: 0.48, acousticness: 0.1 },
    cues: ['nocturno', 'neón', 'melancólico', 'urbano'],
    character: 'Reggaetón melancólico de carretera nocturna y luces frías.',
  },
  {
    id: 'urb-10', title: 'Todo de Ti', artist: 'Rauw Alejandro', album: 'Vice Versa', year: 2021, genre: 'Reggaetón / Urbano', bpm: 128,
    vector: { energy: 0.9, valence: 0.92, warmth: 0.82, brightness: 0.88, tension: 0.18, acousticness: 0.08 },
    cues: ['luminoso', 'vibrante', 'atardecer', 'cálido'],
    character: 'Synth-pop urbano eufórico con brillo de costa.',
  },

  // 10. ALTERNATIVO / FOLK (10)
  {
    id: 'folk-01', title: 'Holocene', artist: 'Bon Iver', album: 'Bon Iver', year: 2011, genre: 'Alternativo / Folk', bpm: 74,
    vector: { energy: 0.32, valence: 0.38, warmth: 0.48, brightness: 0.46, tension: 0.42, acousticness: 0.88 },
    cues: ['naturaleza', 'bruma', 'horizonte', 'melancólico'],
    character: 'Folk vasto y neblinoso que recuerda bosques y montañas.',
  },
  {
    id: 'folk-02', title: 'Hasta la Raíz', artist: 'Natalia Lafourcade', album: 'Hasta la Raíz', year: 2015, genre: 'Alternativo / Folk', bpm: 112,
    vector: { energy: 0.56, valence: 0.72, warmth: 0.86, brightness: 0.7, tension: 0.2, acousticness: 0.88 },
    cues: ['naturaleza', 'cálido', 'atardecer', 'textura rica'],
    character: 'Arraigo orgánico, madera cálida y poesía luminosa.',
  },
  {
    id: 'folk-03', title: 'White Winter Hymnal', artist: 'Fleet Foxes', album: 'Fleet Foxes', year: 2008, genre: 'Alternativo / Folk', bpm: 123,
    vector: { energy: 0.46, valence: 0.58, warmth: 0.52, brightness: 0.62, tension: 0.28, acousticness: 0.92 },
    cues: ['naturaleza', 'bruma', 'frío', 'textura rica'],
    character: 'Coros vocales de bosque invernal y armonía de montaña.',
  },
  {
    id: 'folk-04', title: 'Skinny Love', artist: 'Bon Iver', album: 'For Emma, Forever Ago', year: 2007, genre: 'Alternativo / Folk', bpm: 76,
    vector: { energy: 0.38, valence: 0.24, warmth: 0.52, brightness: 0.36, tension: 0.66, acousticness: 0.94 },
    cues: ['melancólico', 'monocromo', 'naturaleza', 'bruma'],
    character: 'Guitarra resonante y voz quebrada en cabaña fría.',
  },
  {
    id: 'folk-05', title: 'Mystery of Love', artist: 'Sufjan Stevens', album: 'Call Me by Your Name', year: 2017, genre: 'Alternativo / Folk', bpm: 132,
    vector: { energy: 0.34, valence: 0.64, warmth: 0.8, brightness: 0.72, tension: 0.22, acousticness: 0.94 },
    cues: ['atardecer', 'naturaleza', 'cálido', 'luminoso'],
    character: 'Verano nostálgico y delicado de luz filtrada entre árboles.',
  },
  {
    id: 'folk-06', title: 'Motion Sickness', artist: 'Phoebe Bridgers', album: 'Stranger in the Alps', year: 2017, genre: 'Alternativo / Folk', bpm: 109,
    vector: { energy: 0.52, valence: 0.36, warmth: 0.44, brightness: 0.42, tension: 0.48, acousticness: 0.58 },
    cues: ['melancólico', 'urbano', 'bruma', 'nocturno'],
    character: 'Honestidad alternativa agridulce con pulso constante.',
  },
  {
    id: 'folk-07', title: 'Ojalá', artist: 'Silvio Rodríguez', album: 'Al Final de Este Viaje', year: 1978, genre: 'Alternativo / Folk', bpm: 120,
    vector: { energy: 0.36, valence: 0.34, warmth: 0.66, brightness: 0.42, tension: 0.54, acousticness: 0.96 },
    cues: ['monocromo', 'melancólico', 'cálido', 'minimalista'],
    character: 'Trova clásica intensa, sobria y atemporal.',
  },
  {
    id: 'folk-08', title: 'First Day of My Life', artist: 'Bright Eyes', album: 'I’m Wide Awake, It’s Morning', year: 2005, genre: 'Alternativo / Folk', bpm: 94,
    vector: { energy: 0.26, valence: 0.74, warmth: 0.82, brightness: 0.68, tension: 0.14, acousticness: 0.96 },
    cues: ['cálido', 'minimalista', 'atardecer', 'luminoso'],
    character: 'Ternura acústica pura con sensación de nuevo comienzo.',
  },
  {
    id: 'folk-09', title: 'To Build a Home', artist: 'The Cinematic Orchestra', album: 'Ma Fleur', year: 2007, genre: 'Alternativo / Folk', bpm: 148,
    vector: { energy: 0.3, valence: 0.26, warmth: 0.54, brightness: 0.34, tension: 0.62, acousticness: 0.92 },
    cues: ['naturaleza', 'bruma', 'melancólico', 'horizonte'],
    character: 'Crecimiento épico y emotivo desde un susurro de piano.',
  },
  {
    id: 'folk-10', title: 'Tú Sí Sabes Quererme', artist: 'Natalia Lafourcade', album: 'Musas', year: 2017, genre: 'Alternativo / Folk', bpm: 118,
    vector: { energy: 0.68, valence: 0.9, warmth: 0.92, brightness: 0.84, tension: 0.12, acousticness: 0.88 },
    cues: ['cálido', 'vibrante', 'luminoso', 'naturaleza'],
    character: 'Cuerdas mexicanas llenas de alegría, sol y calidez.',
  },
];
