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

/** Left-side tint so hero copy stays readable over the SVG map texture. */
const HERO_GRADIENT =
  'linear-gradient(90deg, rgba(22, 27, 59, 0.92) 0%, rgba(22, 27, 59, 0.55) 45%, rgba(14, 43, 99, 0.15) 72%, transparent 100%)';

export function getHeroBackgroundStyle(config: IHomeConfig): React.CSSProperties {
  const bgUrl = config.heroBackgroundUrl?.trim() || HERO_BACKGROUND_URL;
  if (!bgUrl) {
    return { backgroundColor: '#0E2B63' };
  }
  return {
    backgroundImage: `${HERO_GRADIENT}, url("${bgUrl}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center top',
  };
}

/**
 * FR-HOM-1 — Figma hero executive row: 64px portrait, role + name, 114×47 signature.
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
    <div className="kh-flex kh-h-full kh-flex-col kh-justify-center kh-gap-8 kh-py-4">
      <div className="kh-flex kh-flex-col kh-gap-5">
        <h1 className="kh-flex kh-flex-col kh-gap-1 kh-leading-tight">
          <span className="kh-text-[32px] kh-font-semibold kh-text-gold-500 md:kh-text-[40px]">
            {config.heroHighlightText}
          </span>
          <span className="kh-text-[36px] kh-font-semibold kh-text-white md:kh-text-[48px]">
            {config.heroTitle}
          </span>
        </h1>

        <div className="kh-max-w-[560px] kh-space-y-4 kh-text-[15px] kh-leading-relaxed kh-text-white/90">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {hasSignature ? (
        <div className="kh-flex kh-items-center kh-gap-5 kh-pt-2">
          <img
            src={photoUrl}
            alt=""
            className="kh-h-16 kh-w-16 kh-shrink-0 kh-rounded-full kh-object-cover"
          />

          <div className="kh-flex kh-min-w-0 kh-flex-1 kh-items-center kh-justify-between kh-gap-6">
            <div className="kh-flex kh-flex-col kh-gap-0.5">
              {config.execSignatureName ? (
                <p className="kh-text-sm kh-font-normal kh-leading-snug kh-text-white md:kh-text-[15px]">
                  {config.execSignatureName}
                </p>
              ) : null}
              {config.execSignatureTitle ? (
                <p className="kh-text-lg kh-font-semibold kh-leading-tight kh-text-white md:kh-text-xl">
                  {config.execSignatureTitle}
                </p>
              ) : null}
            </div>

            {signatureUrl ? (
              <img
                src={signatureUrl}
                alt=""
                className="kh-shrink-0 kh-object-contain"
                style={{ width: SIGNATURE_WIDTH_PX, height: SIGNATURE_HEIGHT_PX }}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Hero;
