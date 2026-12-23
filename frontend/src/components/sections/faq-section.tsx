import { Accordion } from "@/components/ui/accordion";
import type { FaqItem } from "@/types/content";

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  return <Accordion items={items} />;
}
