import { Img } from "@/components/ui/img";
import type { LiveChat } from "@/types/content";

interface LiveChatProps {
  content: LiveChat;
  /** Where the button goes. Use a chat widget link, or leave the default email link. */
  href: string;
}

export function LiveChatBanner({ content, href }: LiveChatProps) {
  return (
    <section className="p-b-10" aria-label={content.heading}>
      <div className="container">
        <div className="row">
          <div className="cta-chatbox-container">
            <div className="cta-chatbox-text">
              <h2>{content.heading}</h2>
              <h5 aria-level={3}>{content.subheading}</h5>
              <p className="cs-paragraph-large">{content.text}</p>
            </div>
            <div className="cta-chatbox-action">
              <Img src={content.avatar} alt="" width={80} height={81} />
              <a className="cs-btn" href={href}>
                {content.buttonLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
