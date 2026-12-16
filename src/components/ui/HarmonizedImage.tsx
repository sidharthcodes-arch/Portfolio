import type { ProjectImageTone } from '../../data/portfolio';

export type HarmonizedImageTone = ProjectImageTone | 'portrait' | 'hero';

interface HarmonizedImageProps {
  src: string;
  alt: string;
  tone: HarmonizedImageTone;
  meltHex: string;
  containerClassName?: string;
  imgClassName?: string;
  interactive?: boolean;
  subtle?: boolean;
}

const LIGHT_GLAZE_GRADIENTS: Record<HarmonizedImageTone, string> = {
  'light-ui':
    'linear-gradient(135deg, rgba(217, 130, 59, 0.24) 0%, rgba(255, 255, 255, 0.04) 48%, rgba(56, 189, 248, 0.18) 100%)',
  'centered-light-ui':
    'linear-gradient(135deg, rgba(52, 211, 153, 0.20) 0%, rgba(255, 255, 255, 0.04) 50%, rgba(217, 130, 59, 0.20) 100%)',
  'dark-ui':
    'linear-gradient(135deg, rgba(167, 139, 250, 0.22) 0%, transparent 50%, rgba(217, 130, 59, 0.16) 100%)',
  portrait:
    'linear-gradient(135deg, rgba(240, 163, 94, 0.22) 0%, transparent 55%, rgba(56, 189, 248, 0.10) 100%)',
  hero:
    'linear-gradient(125deg, rgba(217, 130, 59, 0.26) 18%, rgba(240, 163, 94, 0.08) 46%, rgba(56, 189, 248, 0.16) 80%, transparent 100%)',
};

function getImageToneFilter(tone: HarmonizedImageTone, interactive: boolean, subtle: boolean): string {
  if (tone === 'light-ui' || tone === 'centered-light-ui') {
    const base = subtle
      ? 'brightness-[0.94] contrast-[1.03] saturate-[0.94]'
      : 'brightness-[0.88] contrast-[1.04] saturate-[0.90]';
    return interactive
      ? `${base} transition-all duration-300 group-hover:brightness-[0.96] group-hover:saturate-100`
      : base;
  }

  if (tone === 'dark-ui' && interactive) {
    return 'transition-all duration-300 group-hover:brightness-105';
  }

  return '';
}

export function HarmonizedImage({
  src,
  alt,
  tone,
  meltHex,
  containerClassName = '',
  imgClassName = 'h-full w-full object-cover',
  interactive = false,
  subtle = false,
}: HarmonizedImageProps) {
  const toneFilter = getImageToneFilter(tone, interactive, subtle);
  const isLightScreenshot = tone === 'light-ui' || tone === 'centered-light-ui';

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <img src={src} alt={alt} className={`${imgClassName} ${toneFilter}`} />

      {/* Layer 1: Tonal Harmonizer & Edge Vignette */}
      {tone === 'light-ui' && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[#100f14]/18 mix-blend-multiply ${
            interactive ? 'transition-opacity duration-300 group-hover:opacity-40' : ''
          }`}
        />
      )}

      {tone === 'centered-light-ui' && (
        <div
          aria-hidden="true"
          data-overlay="vignette"
          className={`pointer-events-none absolute inset-0 ${
            interactive ? 'transition-opacity duration-300 group-hover:opacity-70' : ''
          }`}
          style={{
            background: subtle
              ? `radial-gradient(ellipse 68% 92% at 50% 45%, rgba(16, 16, 20, 0.06) 44%, ${meltHex} 100%)`
              : `radial-gradient(ellipse 64% 88% at 50% 45%, rgba(16, 16, 20, 0.14) 40%, ${meltHex} 96%)`,
          }}
        />
      )}

      {tone === 'portrait' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, transparent 52%, rgba(10, 10, 14, 0.56) 100%)',
          }}
        />
      )}

      {/* Layer 2: Directional Gradient Light Glaze */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 mix-blend-soft-light ${
          isLightScreenshot && interactive
            ? 'opacity-90 transition-opacity duration-300 group-hover:opacity-65'
            : 'opacity-100'
        }`}
        style={{ background: LIGHT_GLAZE_GRADIENTS[tone] }}
      />

      {/* Layer 3: Bottom Surface Melt */}
      {tone !== 'hero' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              tone === 'portrait'
                ? 'linear-gradient(to top, rgba(12, 12, 16, 0.36) 0%, transparent 45%)'
                : subtle
                  ? `linear-gradient(to top, ${meltHex} 0%, transparent 34%)`
                  : `linear-gradient(to top, ${meltHex} 0%, transparent 52%)`,
          }}
        />
      )}
    </div>
  );
}
