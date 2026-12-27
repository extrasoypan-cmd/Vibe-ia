import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { isUsingMemoryFallback } from '../lib/db';
import { SONG_CATALOG } from '../data/songCatalog';
import { MUSIC_GENRES } from '../types/vibe';

const IMPLEMENTED_ITEMS = [
  {
    title: 'Carga y vista previa de fotografías',
    detail: 'Selector nativo (galería o cámara en Android), arrastrar y soltar, validación de tipo y vista previa inmediata sin subir archivos.',
  },
  {
    title: 'Procesamiento visual 100% local',
    detail: 'Motor Canvas 2D reducido a 128 px máximos (~64 KB en memoria): k-means para paleta de 5 colores, luminancia, contraste RMS, saturación, coloridez Hasler-Süsstrunk, temperatura, bordes Sobel y simetría.',
  },
  {
    title: `Motor musical propio (${SONG_CATALOG.length} canciones reales)`,
    detail: `Vector de 6 dimensiones emocionales y sonoras distribuido en exactamente ${MUSIC_GENRES.length} géneros musicales con 10 canciones reales por género.`,
  },
  {
    title: 'Modos MATCH y CONTRASTE',
    detail: 'MATCH busca afinidad directa con la atmósfera medida; CONTRASTE invierte las polaridades del vector visual para generar contrapunto cinematográfico.',
  },
  {
    title: 'Enlaces a plataformas oficiales',
    detail: 'Búsquedas directas codificadas de forma segura en Spotify, YouTube Music, Apple Music y YouTube. No se incrusta ni redistribuye audio sin autorización.',
  },
  {
    title: 'Persistencia local con IndexedDB',
    detail: 'Favoritos e historial con miniaturas JPEG comprimidas (máximo 30 entradas para proteger el almacenamiento en teléfonos Android).',
  },
  {
    title: 'PWA instalable y lista para GitHub Pages',
    detail: 'Manifiesto completo, iconos 192/512 y maskable con zona segura, Service Worker offline (vite-plugin-pwa), rutas relativas (base: "./") y flujo .github/workflows/deploy.yml.',
  },
];

const LIMITATIONS = [
  {
    title: 'Sin modelo neuronal pesado (Transformers.js) incluido por defecto',
    detail: 'Los modelos ViT/CLIP en WebAssembly pesan entre 25 MB y 90 MB, lo cual consume mucha RAM en teléfonos Android económicos e impide el primer uso sin conexión. El análisis actual detecta luz, color, contraste, temperatura, textura, vegetación, cielo, neón y monocromo con matemáticas reales, pero no reconoce objetos semánticos específicos (por ejemplo, identificar una taza de café, un perro o una guitarra).',
  },
  {
    title: 'Reproducción de audio externa (búsquedas oficiales)',
    detail: 'Para mantener presupuesto $0 MXN, evitar API keys y respetar derechos de autor, los enlaces abren resultados oficiales de búsqueda en Spotify, YouTube Music, Apple Music y YouTube en lugar de reproducir audio integrado o usar IDs de pista de una API autenticada.',
  },
  {
    title: 'Catálogo curado estático (100 pistas)',
    detail: 'El motor evalúa un catálogo curado de 100 canciones icónicas reales (10 por género). No consulta millones de canciones en vivo ni historiales personales de streaming.',
  },
  {
    title: 'Almacenamiento dependiente del navegador',
    detail: 'Si el usuario borra los datos del sitio o utiliza navegación privada estricta, IndexedDB puede limpiarse o pasar a memoria temporal.',
  },
];

export const AuditView: React.FC = () => {
  const memoryFallback = isUsingMemoryFallback();

  return (
    <section aria-label="Auditoría técnica y limitaciones" className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-2 border-b border-[#E4E1D9] pb-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[#111110]">
          Auditoría técnica y limitaciones
        </h1>
        <p className="max-w-[65ch] text-sm leading-relaxed text-[#5F5E59]">
          Transparencia completa sobre cómo funciona VIBE AI, qué se ejecuta localmente en tu teléfono y qué funciones tienen límites deliberados para respetar el presupuesto de $0 MXN.
        </p>
      </header>

      {/* Budget & Privacy guarantees */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E4E1D9] bg-[#FFFFFF] p-5">
          <p className="text-xs text-[#7A7872]">Presupuesto</p>
          <p className="font-display mt-1 text-2xl font-semibold tabular-nums text-[#111110]">$0 MXN</p>
          <p className="mt-1 text-xs leading-relaxed text-[#5F5E59]">Sin servidores de pago, facturación ni suscripciones.</p>
        </div>
        <div className="rounded-xl border border-[#E4E1D9] bg-[#FFFFFF] p-5">
          <p className="text-xs text-[#7A7872]">Privacidad fotográfica</p>
          <p className="font-display mt-1 text-2xl font-semibold text-[#111110]">100% local</p>
          <p className="mt-1 text-xs leading-relaxed text-[#5F5E59]">Ninguna imagen se envía a APIs externas ni contiene claves.</p>
        </div>
        <div className="rounded-xl border border-[#E4E1D9] bg-[#FFFFFF] p-5">
          <p className="text-xs text-[#7A7872]">Persistencia actual</p>
          <p className="font-display mt-1 text-2xl font-semibold text-[#111110]">
            {memoryFallback ? 'Memoria' : 'IndexedDB'}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#5F5E59]">
            {memoryFallback
              ? 'IndexedDB está restringido en esta sesión; se usa respaldo temporal.'
              : 'Favoritos e historial guardados dentro de este navegador.'}
          </p>
        </div>
      </div>

      {/* Implemented checklist */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#111110]">Funciones verificadas</h2>
        <div className="divide-y divide-[#E4E1D9] rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-5 sm:px-6">
          {IMPLEMENTED_ITEMS.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5 py-4">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B45]" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#111110]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#5F5E59]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documented Limitations */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#111110]">Limitaciones documentadas</h2>
        <div className="divide-y divide-[#E4E1D9] rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-5 sm:px-6">
          {LIMITATIONS.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5 py-4">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4E10]" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#111110]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#5F5E59]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GitHub Pages Deployment */}
      <div className="space-y-3 border-t border-[#E4E1D9] pt-6">
        <h2 className="font-display text-xl font-semibold text-[#111110]">Publicación gratuita en GitHub Pages</h2>
        <p className="text-sm leading-relaxed text-[#5F5E59]">
          El proyecto incluye configuración estática relativa (<code className="font-mono text-xs text-[#111110]">base: './'</code>) y el flujo automático <code className="font-mono text-xs text-[#111110]">.github/workflows/deploy.yml</code>. Para publicarlo sin backend de pago:
        </p>
        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#5F5E59]">
          <li>Sube el repositorio a GitHub en la rama <code className="font-mono text-xs text-[#111110]">main</code>.</li>
          <li>En Settings → Pages, selecciona <strong className="font-semibold text-[#111110]">GitHub Actions</strong> como origen.</li>
          <li>El flujo ejecutará <code className="font-mono text-xs text-[#111110]">npm run build</code> y publicará la carpeta <code className="font-mono text-xs text-[#111110]">dist/</code> lista para instalarse en Android como PWA.</li>
        </ol>
      </div>
    </section>
  );
};
