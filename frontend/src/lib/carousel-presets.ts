import type { CarouselBreakpoint } from "@/components/ui/carousel";

export const clientBreakpoints: Record<number, CarouselBreakpoint> = {
  768: { slidesPerView: 2, spaceBetween: 20 },
  992: { slidesPerView: 5, spaceBetween: 20 },
};
