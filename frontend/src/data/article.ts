import type { ArticleBlock, ArticleDetail } from "@/types/content";

const lorem =
  "Good design starts with a clear question. Before opening a design tool, define who the product is for and what they are trying to achieve. Then sketch quickly, test early and keep refining. Small, steady improvements based on real feedback add up to an experience people trust and return to.";

/* Blocks shared by every article. Each post below swaps in its own text. */
const startImage: ArticleBlock = {
  type: "image",
  src: "/images/blog-details-start.jpg",
  width: 1041,
  height: 476,
  alt: "",
};
const midImages: ArticleBlock = {
  type: "double",
  left: "/images/blog-details-mid-left.jpg",
  right: "/images/blog-details-mid-right.jpg",
};
const endImage: ArticleBlock = {
  type: "image",
  src: "/images/blog-details-end.jpg",
  width: 961,
  height: 501,
  alt: "",
};

/**
 * Fallback for a post that has no entry in `articleDetails` below, so a post added to
 * `src/data/posts.ts` always gets a working article page.
 */
export const defaultArticleDetail: ArticleDetail = {
  date: "January 22, 2023",
  author: "Admin",
  blocks: [
    startImage,
    { type: "text", paragraphs: [lorem, lorem] },
    { type: "text", title: "What Is Structuring the Site", paragraphs: [lorem] },
    {
      type: "quote",
      author: "Albert Wick",
      text: "“Design is not just what it looks like and feels like. Design is how it works, and how well it helps people get things done.”",
    },
    midImages,
    { type: "text", title: "How to Make Design System", paragraphs: [lorem, lorem] },
    { type: "text", title: "A Example of Good UX Design", paragraphs: [lorem, lorem] },
    endImage,
    { type: "text", title: "Structuring the site", paragraphs: [lorem, lorem] },
  ],
};

interface ArticleSection {
  title: string;
  paragraphs: string[];
}

interface Article {
  date: string;
  author: string;
  /** Opening paragraphs, shown before the first heading. */
  intro: string[];
  sections: [ArticleSection, ArticleSection];
  quote: { author: string; text: string };
}

function article({ date, author, intro, sections, quote }: Article): ArticleDetail {
  const [first, second] = sections;
  return {
    date,
    author,
    blocks: [
      startImage,
      { type: "text", paragraphs: intro },
      { type: "text", title: first.title, paragraphs: first.paragraphs },
      { type: "quote", author: quote.author, text: `“${quote.text}”` },
      midImages,
      { type: "text", title: second.title, paragraphs: second.paragraphs },
      endImage,
    ],
  };
}

/**
 * Article content per post, keyed by the post `slug` in `src/data/posts.ts`.
 * Anything missing here falls back to `defaultArticleDetail`.
 */
export const articleDetails: Record<string, ArticleDetail> = {
  "the-impact-of-color-in-ui-ux-design": article({
    date: "January 22, 2023",
    author: "Albert Wick",
    intro: [
      "Colour is the first thing people notice and the last thing they can explain. Before anyone reads a word, a palette has already told them whether a product feels calm, urgent, playful or serious.",
      "That first impression is built in a fraction of a second, and it shapes everything that follows: how much people trust the page, how quickly they find the main action, and whether they stay long enough to read the rest.",
    ],
    sections: [
      {
        title: "Colour Sets Expectations",
        paragraphs: [
          "Green suggests go and success, red suggests stop or danger. Break those habits without a reason and people hesitate. Use them with care and your interface explains itself.",
          "The same applies to brand colour. A bank that looks playful or a children's app that looks severe makes people pause, because what they see does not match what they were promised.",
          "Before you choose a colour, write down the feeling you want and the action it should support. If a colour does neither, it is only decoration.",
        ],
      },
      {
        title: "Build a Palette You Can Maintain",
        paragraphs: [
          "Pick one primary colour, one accent and a neutral scale, then give each a job. A small palette used consistently looks more professional than a large one used loosely.",
          "Test every pair of text and background colours for contrast, in both light and dark themes. Good contrast helps everyone, and it is the quickest accessibility win you will find.",
          "Finally, store the palette as named tokens rather than loose hex values. When the brand changes, you update one file and the whole product follows.",
        ],
      },
    ],
    quote: {
      author: "Albert Wick",
      text: "Colour should carry meaning first and decoration second. If you cannot say what a colour is for, remove it.",
    },
  }),
  "how-to-conduct-user-research-for-your-design-project": article({
    date: "February 3, 2023",
    author: "Aya Nikola",
    intro: [
      "Good design starts with knowing who you are designing for. User research does not need a lab or a large budget; it needs a clear question and a few people willing to talk.",
      "Many teams skip research because it sounds slow. In practice a week of focused conversations saves months of building the wrong thing, and it gives the whole team a shared picture of the people they serve.",
    ],
    sections: [
      {
        title: "Start With One Question",
        paragraphs: [
          "Decide what you need to learn before you recruit anyone. “Why do people leave at checkout?” leads to better sessions than “what do users think?”.",
          "Choose a method that fits the question. Interviews explain why, surveys show how many, and analytics show where. One method rarely answers everything on its own.",
          "Recruit people who match your real audience, even if that takes longer. Five of the right people teach you more than twenty of the wrong ones.",
        ],
      },
      {
        title: "Turn Findings Into Decisions",
        paragraphs: [
          "Group what you heard into themes, rank them by how many people were affected, and attach each theme to a change you can make. Research that does not change the design is only a report.",
          "Share short clips and direct quotes with the team rather than a long document. Hearing a customer struggle is far more persuasive than reading a summary of it.",
          "Keep a simple log of what you learned and what you changed. Next time, you start from evidence instead of from zero.",
        ],
      },
    ],
    quote: {
      author: "Aya Nikola",
      text: "Five honest conversations beat fifty guesses. Ask, listen and write down what people actually do.",
    },
  }),
  "designing-for-accessibility-best-practices-for-inclusive-ux": article({
    date: "February 18, 2023",
    author: "Kanta Kujenos",
    intro: [
      "Accessibility is not a feature added at the end. It is a set of habits that make a product usable for more people, in more situations, on more devices.",
      "Think beyond permanent disability. A broken arm, bright sunlight, a noisy train or a slow connection all create the same barriers, and the fixes help everyone at once.",
    ],
    sections: [
      {
        title: "Contrast, Size and Structure",
        paragraphs: [
          "Check text contrast, keep tap targets large, and use real headings and landmarks. These three habits fix a large share of the problems people meet every day.",
          "Never rely on colour alone to carry meaning. Pair it with an icon, a label or a pattern so an error or a status is clear to someone who cannot tell the colours apart.",
          "Write text that stays readable when zoomed to 200 percent. If the layout breaks at that size, a lot of people cannot use it.",
        ],
      },
      {
        title: "Test With the Keyboard",
        paragraphs: [
          "Put your mouse aside and try to finish a task. If you cannot see where focus is or cannot reach a control, a screen reader user will not be able to either.",
          "Make focus visible, keep the tab order in the same order as the page reads, and make sure dialogs trap focus and return it when they close.",
          "Add a screen reader to your checks once a sprint. Ten minutes of listening to your own page reveals missing labels faster than any audit.",
        ],
      },
    ],
    quote: {
      author: "Kanta Kujenos",
      text: "Designing for the edge of your audience usually makes the product better for everyone in the middle.",
    },
  }),
  "creating-empathy-maps-for-better-user-understanding": article({
    date: "March 6, 2023",
    author: "Aya Nikola",
    intro: [
      "An empathy map is a one-page picture of what a person says, thinks, does and feels. It is quick to make, easy to share, and it keeps a team talking about people instead of features.",
      "It works best early, before screens exist, when opinions are still cheap to change and everyone in the room can add what they have seen or heard.",
    ],
    sections: [
      {
        title: "Fill the Four Quadrants",
        paragraphs: [
          "Draw four boxes and fill them with real quotes and observations from your research, not assumptions. Mark anything you invented so you can check it later.",
          "Use one map per user type. A single map for everyone ends up describing nobody, and the details that matter get averaged away.",
          "Keep the sticky notes short and specific. “Worried the payment failed” is more useful than “anxious”.",
        ],
      },
      {
        title: "Look for the Gaps",
        paragraphs: [
          "The most useful part of the map is where what people say and what they do disagree. Those gaps are where the best design opportunities hide.",
          "Circle each gap and ask what is causing it. Often it is a missing piece of information, a fear, or a step that asks for more effort than people expected.",
          "Finish by turning the top three gaps into questions the team can answer in the next round of design or testing.",
        ],
      },
    ],
    quote: {
      author: "Aya Nikola",
      text: "When the team can describe a user's day without looking at a spreadsheet, the design gets better.",
    },
  }),
  "designing-for-mobile-best-prac-tices-and-considerations": article({
    date: "March 21, 2023",
    author: "Andrew Nikos",
    intro: [
      "Phones are used with one thumb, on the move, in bad light and with patchy signal. Designing for those conditions first makes a product easier to use everywhere else too.",
      "A small screen forces good decisions. There is no room for filler, so every element has to earn its place, and that discipline improves the desktop version as well.",
    ],
    sections: [
      {
        title: "Design for Thumbs",
        paragraphs: [
          "Keep primary actions in the lower half of the screen, make touch targets at least 44 points tall and give people room to miss. Fewer taps always beats clever gestures.",
          "Place destructive actions away from frequent ones and always offer a way to undo. A mistake made with a thumb should never cost someone their work.",
          "Test on real devices, with real hands, outdoors. A prototype that feels fine on a desk can be frustrating on a bus.",
        ],
      },
      {
        title: "Respect Slow Connections",
        paragraphs: [
          "Show something useful straight away, load images as people scroll and make failures recoverable. A fast, plain screen is better than a beautiful one that never appears.",
          "Save what people type so a dropped connection never loses it, and say clearly when something is waiting to sync.",
          "Measure on a mid-range phone over a throttled network. If it works there, it will work for almost everyone.",
        ],
      },
    ],
    quote: {
      author: "Andrew Nikos",
      text: "A good mobile screen does one job well, and does it within reach of your thumb.",
    },
  }),
  "the-benefits-of-a-b-testing-in-ux-design": article({
    date: "April 4, 2023",
    author: "Johan Wick",
    intro: [
      "A/B testing replaces opinions with evidence. Show two versions to similar groups of people, measure one outcome, and let behaviour decide which version stays.",
      "It is not only for large sites. Any product with steady traffic can learn from a simple test, as long as the question is clear and the result is trusted.",
    ],
    sections: [
      {
        title: "Test One Change at a Time",
        paragraphs: [
          "Change a headline, a button label or a layout, not all three. When only one thing differs, you know what caused the result.",
          "Write your hypothesis first: “If we shorten the form, more people will finish it.” A test without a hypothesis is only a guess with a chart.",
          "Pick one main metric before you start and stick to it. Looking for a win in every number will always find one by chance.",
        ],
      },
      {
        title: "Wait for Enough Data",
        paragraphs: [
          "Stopping a test early because one version looks ahead is the most common mistake. Decide the sample size before you start and let the test run to the end.",
          "Run it for at least one full week so weekday and weekend behaviour are both included. Traffic on a Monday rarely looks like traffic on a Sunday.",
          "Record every result, including the ones that change nothing. A flat test still tells you where not to spend your time.",
        ],
      },
    ],
    quote: {
      author: "Johan Wick",
      text: "A test that proves you wrong is not a failure. It is a mistake you did not ship.",
    },
  }),
  "10-tips-for-creating-an-intuitive-user-interface": article({
    date: "April 19, 2023",
    author: "Albert Wick",
    intro: [
      "An intuitive interface is one people do not have to think about. These tips apply whether you are designing a website, a dashboard or a mobile app.",
      "Intuitive does not mean simple or minimal. It means the interface behaves the way people expect, so they spend their attention on the task instead of on the tool.",
    ],
    sections: [
      {
        title: "Keep It Familiar and Consistent",
        paragraphs: [
          "Use patterns people already know, label buttons with what they do, and make the same action look and behave the same everywhere. Surprise belongs in the content, not the controls.",
          "Follow platform conventions. A back arrow, a search icon and a hamburger menu are understood instantly because people have met them hundreds of times.",
          "Keep a short style guide so every new screen reuses the same buttons, spacing and wording.",
        ],
      },
      {
        title: "Show Only What Matters Now",
        paragraphs: [
          "Give each screen one main action, hide advanced options until they are needed and write clear messages for errors and empty states. Every extra choice slows the person down.",
          "Use progressive disclosure for long forms: ask for the minimum first and reveal the rest as it becomes relevant.",
          "Give feedback for every action, even a small one. A moment of confirmation tells people the system heard them.",
        ],
      },
    ],
    quote: {
      author: "Albert Wick",
      text: "If you need a tooltip to explain a button, the button is probably the problem.",
    },
  }),
  "running-better-user-interviews": article({
    date: "May 8, 2023",
    author: "Jon Snow",
    intro: [
      "A user interview is a conversation with a purpose. Done well, it shows you how people really behave and why, in their own words.",
      "The skill is mostly restraint. You are there to learn, not to defend the design, so the best sessions feel like a relaxed chat where the other person does most of the talking.",
    ],
    sections: [
      {
        title: "Ask About the Past, Not the Future",
        paragraphs: [
          "People are poor at predicting what they will do, but good at describing what they did last time. Ask them to walk you through a recent example.",
          "Avoid leading questions such as “Would you use a feature like this?”. Ask “Tell me about the last time you had to do this” and listen for the details.",
          "Prepare five or six open questions and let the conversation wander. The unplanned follow-ups are often the most valuable part.",
        ],
      },
      {
        title: "Stay Quiet and Follow Up",
        paragraphs: [
          "Leave silence after an answer, because people often keep going and say the useful part. Then ask “why?” or “can you show me?” rather than moving on to the next question.",
          "Take notes on what people do as well as what they say, and record the session if they agree. You will notice more when you are not typing every word.",
          "Write up the three biggest takeaways within an hour, while the conversation is still fresh, and share them with the team the same day.",
        ],
      },
    ],
    quote: {
      author: "Jon Snow",
      text: "The best interviewers talk about twenty percent of the time and listen for the rest.",
    },
  }),
  "the-importance-of-user-experi-ence-in-web-design": article({
    date: "May 24, 2023",
    author: "Kanta Kujenos",
    intro: [
      "A website can look excellent and still fail if people cannot find what they came for. User experience is what turns a good-looking page into one that works.",
      "It covers everything between the first click and the finished task: how fast the page loads, how clear the wording is, and how easy it is to recover from a mistake.",
    ],
    sections: [
      {
        title: "Speed and Clarity Come First",
        paragraphs: [
          "Visitors decide within seconds. A page that loads quickly, says what it offers and shows the next step clearly earns the time they give it.",
          "Write headings that describe what is on the page, not what the company would like to say. People scan, so make the scanning pay off.",
          "Keep navigation short and predictable. If people have to hunt for the contact page, some of them will leave instead.",
        ],
      },
      {
        title: "Measure, Then Improve",
        paragraphs: [
          "Watch where people click, where they stop and where they leave. Small fixes at those points usually bring more value than a full redesign.",
          "Combine numbers with observation. Analytics tell you where people drop off, and a few recorded sessions tell you why.",
          "Make improvement a habit, with a small review every month. A site that is tuned continuously beats one that is rebuilt every three years.",
        ],
      },
    ],
    quote: {
      author: "Kanta Kujenos",
      text: "Good web design is invisible. People only notice it when it is missing.",
    },
  }),
};
