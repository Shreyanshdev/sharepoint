import * as React from 'react';
import { Modal } from '@ui/overlays/Modal';
import { EmptyState } from '@ui/feedback/states/EmptyState';
import { FEATURED_VIDEO_SLIDES } from '@shared/assets/home/homeAssets';
import type { IHomeConfig } from '@models/IHomeConfig';

export interface IFeaturedVideoProps {
  config: IHomeConfig;
}

/**
 * FR-HOM-2 — Figma Carousel.svg: 680×390 glass card, WATCH VIDEO pill,
 * pause + arrows + dots below the card.
 */
export const FeaturedVideo: React.FC<IFeaturedVideoProps> = ({ config }) => {
  const slides = React.useMemo(() => {
    const cmsThumb = config.featuredVideoThumbnailUrl?.trim();
    const bundled = FEATURED_VIDEO_SLIDES.filter(Boolean);
    if (cmsThumb) return [cmsThumb, ...bundled.filter((url) => url !== cmsThumb)];
    return bundled.length ? bundled : [];
  }, [config.featuredVideoThumbnailUrl]);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);

  const slideCount = slides.length || 1;
  const safeIndex = slideCount ? activeIndex % slideCount : 0;
  const activeSlide = slides[safeIndex];

  React.useEffect(() => {
    if (isPaused || slideCount <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % slideCount);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const goPrev = (): void => setActiveIndex((i) => (i - 1 + slideCount) % slideCount);
  const goNext = (): void => setActiveIndex((i) => (i + 1) % slideCount);

  return (
    <>
      <div className="kh-flex kh-flex-col kh-items-center kh-gap-4">
        <article className="kh-relative kh-w-full kh-max-w-[680px]">
          {activeSlide ? (
            <img
              src={activeSlide}
              alt=""
              className="kh-block kh-h-auto kh-w-full kh-rounded-[40px] kh-shadow-elevated"
            />
          ) : (
            <div
              className="kh-flex kh-min-h-[320px] kh-w-full kh-flex-col kh-justify-end kh-overflow-hidden kh-rounded-[40px] kh-border kh-border-white/20 kh-bg-navy-900 kh-p-8 kh-text-white kh-shadow-elevated md:kh-min-h-[390px]"
              style={{
                backgroundImage: 'linear-gradient(135deg, #161B3B 0%, #0E2B63 50%, #004F9F 100%)',
              }}
            />
          )}

          <div className="kh-pointer-events-none kh-absolute kh-inset-0 kh-flex kh-flex-col kh-justify-end kh-rounded-[40px] kh-bg-gradient-to-t kh-from-navy-950/85 kh-via-navy-950/20 kh-to-transparent kh-p-8">
            <h3 className="kh-text-2xl kh-font-semibold kh-leading-snug kh-text-white md:kh-text-[28px]">
              {config.featuredVideoTitle}
            </h3>
            <p className="kh-mt-2 kh-text-sm kh-text-white/75">{config.featuredVideoMeta}</p>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="kh-pointer-events-auto kh-mt-6 kh-inline-flex kh-h-10 kh-w-fit kh-items-center kh-gap-2 kh-rounded-pill kh-bg-white/90 kh-px-6 kh-text-sm kh-font-semibold kh-uppercase kh-tracking-wide kh-text-navy-900 kh-transition hover:kh-bg-white"
            >
              <span aria-hidden="true" className="kh-text-base">
                ▷
              </span>
              Watch Video
            </button>
          </div>
        </article>

        <div className="kh-flex kh-items-center kh-gap-3">
          <button
            type="button"
            aria-label={isPaused ? 'Play carousel' : 'Pause carousel'}
            onClick={() => setIsPaused((p) => !p)}
            className="kh-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-bg-white/25 kh-text-white"
          >
            {isPaused ? '▶' : '⏸'}
          </button>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goPrev}
            disabled={slideCount <= 1}
            className="kh-flex kh-h-6 kh-w-6 kh-items-center kh-justify-center kh-rounded-pill kh-bg-white/25 kh-text-xs kh-text-white disabled:kh-opacity-40"
          >
            ‹
          </button>
          <div className="kh-flex kh-items-center kh-gap-2 kh-rounded-pill kh-bg-white/25 kh-px-3 kh-py-1">
            {Array.from({ length: slideCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === safeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
                className={`kh-h-2 kh-w-2 kh-rounded-pill ${
                  index === safeIndex ? 'kh-bg-white/90' : 'kh-bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            onClick={goNext}
            disabled={slideCount <= 1}
            className="kh-flex kh-h-6 kh-w-6 kh-items-center kh-justify-center kh-rounded-pill kh-bg-white/25 kh-text-xs kh-text-white disabled:kh-opacity-40"
          >
            ›
          </button>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={config.featuredVideoTitle}>
        {config.featuredVideoUrl ? (
          <video controls autoPlay src={config.featuredVideoUrl} className="kh-w-full kh-rounded-md" />
        ) : (
          <EmptyState title="No video available" description="A featured video hasn't been configured yet." />
        )}
      </Modal>
    </>
  );
};

export default FeaturedVideo;
