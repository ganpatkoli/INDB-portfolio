import { useId, useState } from "react";
import type { FaqItem } from "@/types/content";

interface AccordionProps {
  items: FaqItem[];
  /** Id of the item that starts open. Defaults to the first item. */
  defaultOpenId?: string;
}

/** One-open-at-a-time accordion. Replaces Bootstrap's collapse JavaScript. */
export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? items[0]?.id ?? null,
  );

  return (
    <div className="accordion">
      {items.map((item) => {
        const open = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <div className="cs-according mb-3" key={item.id}>
            <h3 className="visually-hidden-heading">
              <button
                id={buttonId}
                type="button"
                className="cs-faq-btn cs-btn"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span>{item.question}</span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`accordion-collapse collapse${open ? " show" : ""}`}
            >
              <div className="accordion-body">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
