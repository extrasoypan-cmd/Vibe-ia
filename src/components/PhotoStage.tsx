import React, { useState } from 'react';
import { Image as ImageIcon, Loader2, RefreshCw, Upload } from 'lucide-react';
import type { SamplePhoto, VisualProfile } from '../types/vibe';

interface PhotoStageProps {
  previewUrl: string | null;
  profile: VisualProfile | null;
  isAnalyzing: boolean;
  error: string | null;
  samples: SamplePhoto[];
  onTriggerUpload: () => void;
  onFileDrop: (file: File) => void;
  onSelectSample: (sample: SamplePhoto) => void;
}

const MetricBar: React.FC<{ label: string; value: number }> = ({ label, value }) => {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between text-xs">
        <span className="text-[#5F5E59]">{label}</span>
        <span className="font-mono tabular-nums text-[#111110]">{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE9E2]">
        <div
          className="h-full rounded-full bg-[#111110] transition-transform duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export const PhotoStage: React.FC<PhotoStageProps> = ({
  previewUrl,
  profile,
  isAnalyzing,
  error,
  samples,
  onTriggerUpload,
  onFileDrop,
  onSelectSample,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setImgFailed(false);
      onFileDrop(file);
    }
  };

  return (
    <section aria-label="Fotografía y análisis visual" className="space-y-6">
      {/* Main Photo Frame or Upload Dropzone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative overflow-hidden rounded-2xl border bg-[#FFFFFF] transition-colors ${
          isDragging ? 'border-[#D63626] bg-[#FDF6F5]' : 'border-[#E4E1D9]'
        }`}
      >
        {previewUrl && !imgFailed ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A18]">
            <img
              src={previewUrl}
              alt={profile ? `Fotografía analizada: ${profile.filename}` : 'Vista previa de fotografía'}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
            {isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#111110]/55 text-[#F7F6F3] backdrop-blur-xs">
                <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
                <span className="text-sm font-medium">Analizando píxeles localmente...</span>
              </div>
            )}
            <div className="absolute right-3 bottom-3">
              <button
                type="button"
                onClick={onTriggerUpload}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#111110]/85 px-3.5 py-2 text-xs font-medium text-[#F7F6F3] backdrop-blur-xs transition-colors hover:bg-[#D63626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F6F3]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Cambiar foto
              </button>
            </div>
          </div>
        ) : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center px-6 py-10 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0EEE9] text-[#111110]">
              {isAnalyzing ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : imgFailed ? (
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Upload className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <p className="font-display text-lg font-semibold text-[#111110]">
              {imgFailed ? 'Vista previa no disponible' : 'Sube una fotografía'}
            </p>
            <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#5F5E59]">
              {imgFailed
                ? 'Intenta cargar otra imagen desde tu galería o cámara.'
                : 'Arrastra una imagen aquí o elige una desde tu teléfono. Nunca sale de tu dispositivo.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setImgFailed(false);
                onTriggerUpload();
              }}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111110] px-5 py-2.5 text-sm font-medium text-[#F7F6F3] transition-colors hover:bg-[#D63626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63626]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Elegir fotografía
            </button>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-[#D63626]/30 bg-[#FDF3F2] px-4 py-3 text-sm text-[#A52417]">
          {error}
        </p>
      )}

      {/* Sample photos strip for instant one-tap testing */}
      <div className="space-y-2.5">
        <p className="text-xs font-medium text-[#5F5E59]">
          O prueba con una fotografía de referencia
        </p>
        <div className="grid grid-cols-3 gap-3">
          {samples.map((sample) => {
            const isSelected = profile?.filename === sample.label;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setImgFailed(false);
                  onSelectSample(sample);
                }}
                className={`group overflow-hidden rounded-xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63626] ${
                  isSelected ? 'border-[#D63626] bg-[#FFFFFF]' : 'border-[#E4E1D9] bg-[#FFFFFF] hover:border-[#111110]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE9E2]">
                  <img
                    src={sample.url}
                    alt={sample.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-2.5 py-2">
                  <p className="truncate text-xs font-medium text-[#111110]">
                    <span className="sm:hidden">{sample.shortLabel ?? sample.label}</span>
                    <span className="hidden sm:inline">{sample.label}</span>
                  </p>
                  <p className="hidden truncate text-[11px] text-[#7A7872] sm:block">{sample.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Fingerprint Panel (unboxed hairline separation, zero card-in-card) */}
      {profile && (
        <div className="animate-vibe-in space-y-6 border-t border-[#E4E1D9] pt-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#7A7872]">
              <span className="max-w-[200px] truncate font-medium text-[#111110]">{profile.filename}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{profile.width} × {profile.height} px</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{profile.processingMs} ms local</span>
            </div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111110]">
              {profile.atmosphereTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#5F5E59]">{profile.atmosphereSummary}</p>
            <p className="pt-1 text-xs font-medium text-[#111110]">
              {profile.cues.map((c, idx) => (
                <React.Fragment key={c}>
                  {idx > 0 && <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>}
                  <span className="capitalize">{c}</span>
                </React.Fragment>
              ))}
            </p>
          </div>

          {/* Dominant Palette */}
          <div className="space-y-3 border-t border-[#E4E1D9] pt-5">
            <h3 className="text-xs font-semibold text-[#111110]">Paleta dominante extraída</h3>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#ECE9E2]" aria-hidden="true">
              {profile.palette.map((swatch) => (
                <div
                  key={swatch.hex}
                  style={{ width: `${Math.max(4, swatch.ratio * 100)}%`, backgroundColor: swatch.hex }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
              {profile.palette.map((swatch) => (
                <div key={swatch.hex} className="flex items-center gap-2.5">
                  <span
                    className="h-6 w-6 shrink-0 rounded-md border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#111110]">{swatch.name}</p>
                    <p className="font-mono text-[11px] tabular-nums text-[#7A7872]">
                      {swatch.hex} · {Math.round(swatch.ratio * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Measured Optical & Emotional Features */}
          <div className="space-y-3.5 border-t border-[#E4E1D9] pt-5">
            <h3 className="text-xs font-semibold text-[#111110]">Características medidas</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <MetricBar label="Brillo" value={profile.metrics.brightness} />
              <MetricBar label="Contraste" value={profile.metrics.contrast} />
              <MetricBar label="Saturación" value={profile.metrics.saturation} />
              <MetricBar label="Calidez" value={profile.metrics.warmth} />
              <MetricBar label="Energía visual" value={profile.vector.energy} />
              <MetricBar label="Textura / detalle" value={profile.metrics.edgeDensity} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
