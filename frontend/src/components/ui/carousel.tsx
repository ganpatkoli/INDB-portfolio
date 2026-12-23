import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface CarouselContextValue {
  swiper: SwiperInstance | null;
  setSwiper: (instance: SwiperInstance) => void;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel(): CarouselContextValue {
  const value = useContext(CarouselContext);
  if (!value) throw new Error("Carousel parts must be used inside <CarouselRoot>.");
  return value;
}

interface CarouselRootProps {
  children: ReactNode;
}

/** Shares one Swiper instance between a track and any arrow buttons placed elsewhere. */
export function CarouselRoot({ children }: CarouselRootProps) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const value = useMemo(() => ({ swiper, setSwiper }), [swiper]);
  return <CarouselContext.Provider value={value}>{children}</CarouselContext.Provider>;
}

export interface CarouselBreakpoint {
  slidesPerView: number;
  spaceBetween?: number;
}

interface CarouselTrackProps {
  slides: ReactNode[];
  /** Slides visible below the first breakpoint. */
  slidesPerView?: number;
  spaceBetween?: number;
  /** Keys are minimum viewport widths in px. */
  breakpoints?: Record<number, CarouselBreakpoint>;
  loop?: boolean;
  /** Milliseconds between slides. Autoplay is skipped for users who prefer reduced motion. */
  autoplayMs?: number;
  label: string;
  className?: string;
}

export function CarouselTrack({
  slides,
  slidesPerView = 1,
  spaceBetween = 20,
  breakpoints,
  loop = false,
  autoplayMs,
  label,
  className,
}: CarouselTrackProps) {
  const { setSwiper } = useCarousel();
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Swiper
      className={className}
      modules={[A11y, Autoplay, Keyboard]}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      breakpoints={breakpoints}
      loop={loop}
      keyboard={{ enabled: true }}
      autoplay={
        autoplayMs && !reduceMotion
          ? { delay: autoplayMs, disableOnInteraction: false, pauseOnMouseEnter: true }
          : false
      }
      a11y={{
        containerMessage: `${label} carousel`,
        containerRole: "region",
        containerRoleDescriptionMessage: "carousel",
      }}
      onSwiper={setSwiper}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>{slide}</SwiperSlide>
      ))}
    </Swiper>
  );
}

interface CarouselArrowsProps {
  /** "round" is the circle Prev/Next button, "line" is the thin arrow icon, "ring" is a small outlined circle with an arrow. */
  variant?: "round" | "line" | "ring";
  className?: string;
  /** Extra classes for the previous and next buttons of the "line" variant. */
  buttonClassNames?: [string, string];
}

function LineArrow({ direction }: { direction: "prev" | "next" }) {
  const d =
    direction === "prev"
      ? "M1.68629 10.8206H24.3137M11.1144 20.2487L1.68629 10.8206L11.1144 1.39248"
      : "M24.3137 10.8203H1.68629M14.8856 1.39221L24.3137 10.8203L14.8856 20.2484";
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 26 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d={d}
        stroke="#0C464E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RingArrow({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={direction === "prev" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface CarouselCounterProps {
  /** Number of real slides, before any repeating done to make the loop work. */
  total: number;
  className?: string;
}

/** "01 / 05" position readout. Decorative: the carousel itself is announced by Swiper's a11y module. */
export function CarouselCounter({ total, className }: CarouselCounterProps) {
  const { swiper } = useCarousel();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!swiper) return;
    const update = () => setIndex(swiper.realIndex % total);
    swiper.on("slideChange", update);
    return () => {
      swiper.off("slideChange", update);
    };
  }, [swiper, total]);

  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <p className={className} aria-hidden="true">
      <span className="count-current">{pad(index + 1)}</span>
      <span className="count-sep" />
      <span className="count-total">{pad(total)}</span>
    </p>
  );
}

export function CarouselArrows({
  variant = "round",
  className,
  buttonClassNames = ["", ""],
}: CarouselArrowsProps) {
  const { swiper } = useCarousel();
  const prev = () => swiper?.slidePrev();
  const next = () => swiper?.slideNext();

  if (variant === "ring") {
    return (
      <div className={className}>
        <button
          type="button"
          className={`carousel-ring-btn ${buttonClassNames[0]}`.trim()}
          aria-label="Previous slide"
          onClick={prev}
        >
          <RingArrow direction="prev" />
        </button>
        <button
          type="button"
          className={`carousel-ring-btn ${buttonClassNames[1]}`.trim()}
          aria-label="Next slide"
          onClick={next}
        >
          <RingArrow direction="next" />
        </button>
      </div>
    );
  }

  if (variant === "line") {
    return (
      <div className={className}>
        <button
          type="button"
          className={`carousel-line-btn svg-btn ${buttonClassNames[0]}`.trim()}
          aria-label="Previous slide"
          onClick={prev}
        >
          <LineArrow direction="prev" />
        </button>
        <button
          type="button"
          className={`carousel-line-btn svg-btn ${buttonClassNames[1]}`.trim()}
          aria-label="Next slide"
          onClick={next}
        >
          <LineArrow direction="next" />
        </button>
      </div>
    );
  }

  return (
    <div className={`heading-area-arrow${className ? ` ${className}` : ""}`}>
      {(["Prev", "Next"] as const).map((label) => (
        <div className="cs_circle_btn_wrap" key={label}>
          <div className="cs_round_btn_wrap cs_round_btn_wrap_style_2">
            <button
              type="button"
              className="cs_hero_btn cs_round_btn btn-item"
              aria-label={label === "Prev" ? "Previous slide" : "Next slide"}
              onClick={label === "Prev" ? prev : next}
            >
              <span />
              {label}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
