import type { FaqGroup } from "@/types/content";

/** Questions for the FAQ page, in display order. Ids only need to be unique inside a group. */
export const faqGroups: FaqGroup[] = [
  {
    title: "Getting Started",
    items: [
      {
        id: "start-1",
        question: "What services do you offer?",
        answer:
          "We cover UX research, UI design, web and app development, illustration and game design. Most projects combine two or three of these, and we will suggest the mix that fits your goals.",
      },
      {
        id: "start-2",
        question: "How do we start working together?",
        answer:
          "Send us a short message about your project through the contact page. We reply within one working day, set up a call to understand your goals, and follow with a clear proposal.",
      },
      {
        id: "start-3",
        question: "Do you work with small businesses and startups?",
        answer:
          "Yes. Many of our clients are small teams. We can start with a focused first phase, such as research or a prototype, so you see results before committing to a larger project.",
      },
      {
        id: "start-4",
        question: "Do you work with clients outside India?",
        answer:
          "Yes. We are based in Indore, India and work with clients worldwide. Calls, reviews and handoffs all happen online, so time zones are rarely a problem.",
      },
    ],
  },
  {
    title: "Process & Timeline",
    items: [
      {
        id: "process-1",
        question: "What does your design process look like?",
        answer:
          "We research, analyse, design and validate. You see work at the end of every stage, so feedback arrives early and the direction never drifts far from what you need.",
      },
      {
        id: "process-2",
        question: "How long does a typical project take?",
        answer:
          "A focused UX audit takes about two weeks, a website or app design four to eight, and a full product with development longer. We give a dated plan before we begin.",
      },
      {
        id: "process-3",
        question: "How many revisions are included?",
        answer:
          "Each stage includes two rounds of revisions. Because you review work as it develops, most changes are small and quick, and extra rounds are easy to agree on if you need them.",
      },
      {
        id: "process-4",
        question: "Will I be involved during the project?",
        answer:
          "As much as you like. You get a shared project board, a short update at the end of every stage and a standing check-in call if you want one.",
      },
    ],
  },
  {
    title: "Pricing & Payments",
    items: [
      {
        id: "pricing-1",
        question: "How do you price your projects?",
        answer:
          "Most projects have a fixed price based on the agreed scope, so there are no surprises. Ongoing support is offered as a monthly retainer with a set number of hours.",
      },
      {
        id: "pricing-2",
        question: "What are your payment terms?",
        answer:
          "We usually ask for a deposit to start, then split the remainder across milestones. Each invoice is tied to work you have already seen and approved.",
      },
      {
        id: "pricing-3",
        question: "Is the first call really free?",
        answer:
          "Yes. The first call is free and carries no obligation. We use it to understand your goals and tell you honestly whether we are the right fit.",
      },
      {
        id: "pricing-4",
        question: "What happens if the scope changes?",
        answer:
          "We talk about it before any work starts. If extra work is needed, we send a written estimate for the change, and nothing is added to your invoice without your approval.",
      },
    ],
  },
  {
    title: "Support & Ownership",
    items: [
      {
        id: "support-1",
        question: "Do you offer support after launch?",
        answer:
          "Yes. Every project includes a free support window after launch for fixes and questions, and we offer maintenance plans if you want us to keep improving the product.",
      },
      {
        id: "support-2",
        question: "Who owns the final work?",
        answer:
          "You do. Once the final payment is made, you receive the source files, the design system and full rights to use everything we created for your project.",
      },
      {
        id: "support-3",
        question: "Can you help with hosting and updates?",
        answer:
          "Yes. Under a monthly maintenance plan we can set up hosting, apply updates and monitor the site. Or we hand everything to your own team with clear documentation.",
      },
      {
        id: "support-4",
        question: "Can you work with our in-house team?",
        answer:
          "Of course. We often work alongside in-house designers and developers, and we hand over documented components so your team can keep building after we finish.",
      },
    ],
  },
];
