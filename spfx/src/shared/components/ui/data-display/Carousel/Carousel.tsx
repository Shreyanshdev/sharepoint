import * as React from 'react';
import { cn } from '@utils/cn';

export interface ICarouselProps {
  children: React.ReactNode[];
  autoplay?: boolean;
  autoplayIntervalMs?: number;
  className?: string;
  'aria-label'?: string;
}

export const Carousel: React.FC<ICarouselProps> = ({
  children,
  autoplay = false,
  autoplayIntervalMs = 5000,
  className,
  'aria-label': ariaLabel = 'Carousel',
}) => {
  const slides = React.Children.toArray(children);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const goTo = React.useCallback(
    (index: number) => {
      setActiveIndex(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length]
  );

  const goNext = React.useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = React.useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  React.useEffect(() => {
    if (!autoplay || slides.length <= 1) {
      return;
    }
    const id = setInterval(goNext, autoplayIntervalMs);
    return () => clearInterval(id);
  }, [autoplay, autoplayIntervalMs, goNext, slides.length]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={cn('kh-relative kh-flex kh-flex-col kh-gap-3', className)}
    >
      <div className="kh-relative kh-overflow-hidden kh-rounded-lg">
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            hidden={index !== activeIndex}
          >
            {slide}
          </div>
        ))}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={goPrev}
          className="kh-absolute kh-left-2 kh-top-1/2 -kh-translate-y-1/2 kh-rounded-pill kh-bg-white/80 kh-p-2 kh-text-navy-900 kh-shadow-card hover:kh-bg-white"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={goNext}
          className="kh-absolute kh-right-2 kh-top-1/2 -kh-translate-y-1/2 kh-rounded-pill kh-bg-white/80 kh-p-2 kh-text-navy-900 kh-shadow-card hover:kh-bg-white"
        >
          ›
        </button>
      </div>
      <div className="kh-flex kh-justify-center kh-gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex}
            onClick={() => goTo(index)}
            className={cn(
              'kh-h-2 kh-w-2 kh-rounded-pill',
              index === activeIndex ? 'kh-bg-navy-900' : 'kh-bg-border-300'
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
