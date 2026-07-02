import * as React from 'react';
import {
  EXEC_PHOTO_URL,
  EXEC_SIGNATURE_URL,
  HERO_BACKGROUND_URL,
} from '@shared/assets/home/homeAssets';
import type { IHomeConfig } from '@models/IHomeConfig';

export interface IHeroProps {
  config: IHomeConfig;
}

/** Figma CDL exact signature dimensions (mask5_1858_69378). */
const SIGNATURE_WIDTH_PX = 114.37;
const SIGNATURE_HEIGHT_PX = 46.73;
/** Figma mask5 fill on hero — off-white signature stroke. */
const SIGNATURE_FILL = '#EBECDC';

/** Renders Figma CDL signature: image6 alpha mask + solid fill (not raw PNG colors). */
const ExecSignature: React.FC<{ url: string }> = ({ url }) => (
  <span
    className="kh-ml-1 kh-inline-block kh-shrink-0"
    style={{
      width: SIGNATURE_WIDTH_PX,
      height: SIGNATURE_HEIGHT_PX,
      backgroundColor: SIGNATURE_FILL,
      WebkitMaskImage: `url("${url}")`,
      maskImage: `url("${url}")`,
      WebkitMaskSize: '100% 100%',
      maskSize: '100% 100%',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
    }}
    aria-hidden
  />
);

/** Figma CDL hero band — base + cyan multiply overlay, then 20% map texture. */
const HERO_BASE_GRADIENT = 'linear-gradient(180deg, #004F9F 0%, #0E2B63 100%)';
const HERO_CYAN_OVERLAY =
  'linear-gradient(180deg, rgba(0, 79, 159, 0.5) 0%, rgba(0, 177, 235, 0.5) 100%)';

/** Layered hero backdrop matching Figma CDL stack (gradients under map at 20% opacity). */
export const HeroBackgroundLayers: React.FC<{ heroBackgroundUrl?: string }> = ({
  heroBackgroundUrl,
}) => {
  const mapUrl = heroBackgroundUrl?.trim() || HERO_BACKGROUND_URL;
  if (!mapUrl) {
    return (
      <div
        className="kh-pointer-events-none kh-absolute kh-inset-0"
        style={{ background: HERO_BASE_GRADIENT }}
        aria-hidden
      />
    );
  }
  return (
    <>
      <div
        className="kh-pointer-events-none kh-absolute kh-inset-0"
        style={{ background: HERO_BASE_GRADIENT }}
        aria-hidden
      />
      <div
        className="kh-pointer-events-none kh-absolute kh-inset-0"
        style={{ background: HERO_CYAN_OVERLAY, mixBlendMode: 'multiply' }}
        aria-hidden
      />
      <div
        className="kh-pointer-events-none kh-absolute kh-inset-0 kh-overflow-hidden"
        aria-hidden
      >
        <img
          src={mapUrl}
          alt=""
          className="kh-h-full kh-w-full kh-object-cover kh-object-top"
        />
      </div>
    </>
  );
};

/**
 * FR-HOM-1 — Figma hero: headline stack, body copy, executive row (64px photo + name block + signature).
 */
export const Hero: React.FC<IHeroProps> = ({ config }) => {
  const paragraphs = config.heroDescription.split(/\n\n+/).filter(Boolean);
  const photoUrl = config.execSignaturePhotoUrl?.trim() || EXEC_PHOTO_URL;
  const signatureUrl = config.execSignatureImageUrl?.trim() || EXEC_SIGNATURE_URL;

  const hasSignature =
    Boolean(config.execSignatureName) ||
    Boolean(config.execSignatureTitle) ||
    Boolean(photoUrl) ||
    Boolean(signatureUrl);

  return (
    <div className="kh-flex kh-h-full kh-flex-col kh-justify-center kh-gap-10 kh-py-2 lg:kh-gap-12">
      <div className="kh-flex kh-flex-col kh-gap-6">
        <h1 className="kh-flex kh-max-w-[560px] kh-flex-col kh-gap-2 kh-leading-none">
          <span className="kh-text-[32px] kh-font-medium kh-leading-[1.1] kh-text-gold-600">
            {config.heroHighlightText}
          </span>
          <span className="kh-text-[48px] kh-font-semibold kh-leading-[1.05] kh-tracking-[-0.02em] kh-text-white xl:kh-text-[64px]">
            {config.heroTitle}
          </span>
        </h1>

        <div className="kh-max-w-[600px] kh-space-y-4 kh-text-[15px] kh-leading-[1.65] kh-text-[#D7DBE4]">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {hasSignature ? (
        <div className="kh-flex kh-max-w-[530px] kh-items-center kh-gap-4">
          <img
            src={photoUrl}
            alt=""
            className="kh-h-16 kh-w-16 kh-shrink-0 kh-rounded-full kh-object-cover"
          />

          <div className="kh-flex kh-min-w-0 kh-flex-col kh-gap-1">
            {config.execSignatureName ? (
              <p className="kh-text-sm kh-font-normal kh-leading-snug kh-text-white/90">
                {config.execSignatureName}
              </p>
            ) : null}
            {config.execSignatureTitle ? (
              <p className="kh-text-2xl kh-font-semibold kh-leading-tight kh-text-white">
                {config.execSignatureTitle}
              </p>
            ) : null}
          </div>

          {signatureUrl ? <ExecSignature url={signatureUrl} /> : null}
        </div>
      ) : null}
    </div>
  );
};

export default Hero;
