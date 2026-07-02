import * as React from 'react';
import { Icon } from '@fluentui/react';
import { Modal } from '@ui/overlays/Modal';
import { EmptyState } from '@ui/feedback/states/EmptyState';
import { cn } from '@utils/cn';
import { FEATURED_VIDEO_SLIDES } from '@shared/assets/home/homeAssets';
import type { IHomeConfig } from '@models/IHomeConfig';

export interface IFeaturedVideoProps {
  config: IHomeConfig;
}

/** Figma Carousel.svg inner card (680×390). */
const CARD_WIDTH_PX = 680;
const CARD_HEIGHT_PX = 390;

/** Figma content inset inside the card mask (x=44 → 24px from card edge at x=20). */
const CONTENT_PAD_X_PX = 24;
const CONTENT_PAD_TOP_PX = 44;
const CONTENT_PAD_BOTTOM_PX = 24;

const AUTOPLAY_MS = 6000;
const TRANSITION_MS = 700;

/** Figma paint1_linear — cyan at top-left + bottom-right. */
const CARD_BORDER_GRADIENT =
  'linear-gradient(135deg, #4DD3FF 0%, rgba(14, 43, 99, 0) 50%, #4DD3FF 100%)';

const CARD_SHADOW = '0 0 40px rgba(14, 43, 99, 0.25)';

const FALLBACK_BG =
  'linear-gradient(104deg, #004F9F 16%, rgba(14, 43, 99, 0) 74%), linear-gradient(135deg, #161B3B 0%, #0E2B63 50%, #004F9F 100%)';

interface ICarouselSlideContent {
  title: string;
  meta: string;
  ctaLabel: string;
  ctaIcon: string;
  mode: 'video' | 'file';
  showFileActions?: boolean;
}

const BUNDLED_SLIDE_CONTENT: Omit<ICarouselSlideContent, 'title' | 'meta'>[] = [
  { ctaLabel: 'WATCH VIDEO', ctaIcon: 'View', mode: 'video' },
  { ctaLabel: 'VIEW FILE', ctaIcon: 'View', mode: 'file', showFileActions: true },
  { ctaLabel: 'VIEW FILE', ctaIcon: 'View', mode: 'file', showFileActions: true },
];

const BUNDLED_SLIDE_COPY = [
  { title: '', meta: '' },
  { title: 'Q2 2026 Product Launch Plan - Premium Range', meta: 'Latest Release • PDF' },
  { title: 'New Product Launch Plan', meta: 'Latest Release • PPTX' },
];

const pillBtnClass =
  'kh-inline-flex kh-h-10 kh-shrink-0 kh-items-center kh-justify-center kh-gap-2 kh-rounded-pill kh-bg-white/90 kh-px-5 kh-text-xs kh-font-semibold kh-uppercase kh-leading-none kh-tracking-wide kh-text-[#0E2B63] kh-transition hover:kh-bg-white';

const iconBtnClass =
  'kh-inline-flex kh-h-10 kh-w-10 kh-shrink-0 kh-items-center kh-justify-center kh-rounded-pill kh-bg-white/90 kh-p-0 kh-text-[#0E2B63] kh-transition hover:kh-bg-white';

const pauseButtonClass =
  'kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-[5px] kh-bg-white/25 kh-text-white/75 kh-transition hover:kh-bg-white/35';

const arrowButtonClass =
  'kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-bg-transparent kh-text-white/75 kh-transition hover:kh-text-white disabled:kh-opacity-40';

function buildSlides(config: IHomeConfig, imageUrls: string[]): ICarouselSlideContent[] {
  return imageUrls.map((_, index) => {
    const bundled = BUNDLED_SLIDE_CONTENT[index] ?? BUNDLED_SLIDE_CONTENT[0];
    const copy = BUNDLED_SLIDE_COPY[index] ?? BUNDLED_SLIDE_COPY[0];
    return {
      title: index === 0 ? config.featuredVideoTitle : copy.title || config.featuredVideoTitle,
      meta: index === 0 ? config.featuredVideoMeta : copy.meta || config.featuredVideoMeta,
      ctaLabel: bundled.ctaLabel,
      ctaIcon: bundled.ctaIcon,
      mode: bundled.mode,
      showFileActions: bundled.showFileActions,
    };
  });
}

interface ISlideBackgroundProps {
  imageUrl: string;
  isActive: boolean;
}

/** Stacked background — blur out / blur in crossfade (no horizontal slide). */
const SlideBackground: React.FC<ISlideBackgroundProps> = ({ imageUrl, isActive }) => (
  <div
    className={cn(
      'kh-pointer-events-none kh-absolute kh-inset-0 kh-bg-[#0E2B63] kh-bg-no-repeat',
      'kh-transition-all motion-reduce:kh-transition-none',
      isActive ? 'kh-z-10 kh-opacity-100 kh-blur-none' : 'kh-z-0 kh-opacity-0 kh-blur-xl',
    )}
    style={{
      transitionDuration: `${TRANSITION_MS}ms`,
      transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
      backgroundImage: imageUrl ? `url("${imageUrl}")` : FALLBACK_BG,
      backgroundSize: '100% 100%',
      backgroundPosition: 'center',
    }}
    aria-hidden="true"
  />
);

interface ISlideActionsProps {
  slide: ICarouselSlideContent;
  onVideoOpen: () => void;
}

const SlideActions: React.FC<ISlideActionsProps> = ({ slide, onVideoOpen }) => (
  <div className="kh-flex kh-items-center kh-gap-2 kh-animate-carousel-buttons-rise motion-reduce:kh-animate-none">
    <button
      type="button"
      onClick={slide.mode === 'video' ? onVideoOpen : undefined}
      className={cn(pillBtnClass, 'kh-pointer-events-auto')}
    >
      <Icon iconName={slide.ctaIcon} className="kh-text-base kh-leading-none" aria-hidden="true" />
      {slide.ctaLabel}
    </button>

    {slide.showFileActions ? (
      <>
        <button type="button" aria-label="Download file" className={cn(iconBtnClass, 'kh-pointer-events-auto')}>
          <Icon iconName="Download" className="kh-text-base kh-leading-none" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Share file" className={cn(iconBtnClass, 'kh-pointer-events-auto')}>
          <Icon iconName="Share" className="kh-text-base kh-leading-none" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Pin file" className={cn(iconBtnClass, 'kh-pointer-events-auto')}>
          <Icon iconName="Pinned" className="kh-text-base kh-leading-none" aria-hidden="true" />
        </button>
      </>
    ) : null}
  </div>
);

/**
 * FR-HOM-2 — Figma Carousel.svg: gradient border, blur crossfade backgrounds,
 * copy fade, bottom-rise CTAs, pill pagination.
 */
export const FeaturedVideo: React.FC<IFeaturedVideoProps> = ({ config }) => {
  const imageSlides = React.useMemo(() => {
    const bundled = FEATURED_VIDEO_SLIDES.filter(Boolean);
    return bundled.length ? bundled : [''];
  }, []);

  const slides = React.useMemo(() => buildSlides(config, imageSlides), [config, imageSlides]);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);

  const slideCount = Math.max(slides.length, 1);
  const safeIndex = slideCount ? activeIndex % slideCount : 0;
  const activeSlide = slides[safeIndex];

  React.useEffect(() => {
    if (isPaused || slideCount <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % slideCount);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const goPrev = (): void => setActiveIndex((i) => (i - 1 + slideCount) % slideCount);
  const goNext = (): void => setActiveIndex((i) => (i + 1) % slideCount);

  return (
    <>
      <div className="kh-flex kh-w-full kh-flex-col kh-items-center kh-gap-4">
        <div
          className="kh-w-full kh-rounded-[40px] kh-p-px"
          style={{ background: CARD_BORDER_GRADIENT, boxShadow: CARD_SHADOW }}
        >
          <article
            className="kh-relative kh-w-full kh-overflow-hidden kh-rounded-[39px] kh-bg-[#0E2B63]"
            style={{ aspectRatio: `${CARD_WIDTH_PX} / ${CARD_HEIGHT_PX}` }}
          >
            {slides.map((slide, index) => (
              <SlideBackground
                key={`${imageSlides[index] ?? 'empty'}-bg-${index}`}
                imageUrl={imageSlides[index] ?? ''}
                isActive={index === safeIndex}
              />
            ))}

            <div
              className="kh-pointer-events-none kh-absolute kh-inset-0 kh-z-20 kh-flex kh-flex-col kh-justify-between"
              style={{
                padding: `${CONTENT_PAD_TOP_PX}px ${CONTENT_PAD_X_PX}px ${CONTENT_PAD_BOTTOM_PX}px ${CONTENT_PAD_X_PX}px`,
              }}
            >
              <div
                key={`copy-${safeIndex}`}
                className="kh-max-w-[78%] kh-animate-carousel-copy-fade motion-reduce:kh-animate-none"
              >
                <h3 className="kh-text-[28px] kh-font-semibold kh-leading-[1.2] kh-text-white">
                  {activeSlide.title}
                </h3>
                <p className="kh-mt-2 kh-text-sm kh-font-normal kh-leading-snug kh-text-white/80">
                  {activeSlide.meta}
                </p>
              </div>

              <SlideActions
                key={`actions-${safeIndex}`}
                slide={activeSlide}
                onVideoOpen={() => setIsOpen(true)}
              />
            </div>
          </article>
        </div>

        <div className="kh-flex kh-items-center kh-gap-5" role="group" aria-label="Carousel controls">
          <button
            type="button"
            aria-label={isPaused ? 'Play carousel' : 'Pause carousel'}
            onClick={() => setIsPaused((p) => !p)}
            className={pauseButtonClass}
          >
            <span className="kh-inline-flex kh-h-[21px] kh-w-[21px] kh-items-center kh-justify-center kh-rounded-full kh-border kh-border-white/75">
              <Icon
                iconName={isPaused ? 'Play' : 'Pause'}
                className="kh-text-[11px] kh-leading-none"
                aria-hidden="true"
              />
            </span>
          </button>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goPrev}
            disabled={slideCount <= 1}
            className={arrowButtonClass}
          >
            <Icon iconName="ChevronLeft" className="kh-text-[18px] kh-leading-none" aria-hidden="true" />
          </button>
          <div className="kh-flex kh-h-6 kh-items-center kh-gap-4 kh-rounded-pill kh-bg-white/25 kh-px-3">
            {Array.from({ length: slideCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === safeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'kh-h-2 kh-rounded-pill kh-transition-all kh-duration-300',
                  index === safeIndex ? 'kh-w-[18px] kh-bg-white/80' : 'kh-w-2 kh-bg-white/40 hover:kh-bg-white/60',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            onClick={goNext}
            disabled={slideCount <= 1}
            className={arrowButtonClass}
          >
            <Icon iconName="ChevronRight" className="kh-text-[18px] kh-leading-none" aria-hidden="true" />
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
