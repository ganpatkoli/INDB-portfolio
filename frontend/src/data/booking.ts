import type { BookingContent } from "@/types/content";

/**
 * Everything on the Book a Call page.
 *
 * Availability is a plain weekly schedule. To show real free times instead, replace
 * `getBookingContent()` in `src/lib/content.ts` (and the slot check in
 * `server/forms-handler.ts` and `src/lib/form-actions.ts`) with a call to your calendar (Cal.com, Google Calendar...).
 */
export const bookingContent: BookingContent = {
  heading: "Let’s talk about what you’re",
  accent: "building",
  intro:
    "Pick a time that suits you. We will use the call to understand your goals, share first ideas and tell you honestly if we are the right team.",
  host: {
    name: "Albert Wick",
    role: "UI/UX Designer",
    image: "/images/member-1.jpg",
    note: "Usually replies within one working day",
  },
  details: ["30 to 60 minutes", "Video call on Google Meet", "Free, with no obligation"],
  callTypes: [
    {
      id: "intro",
      label: "Intro call",
      minutes: 30,
      text: "Meet the team and share your idea.",
    },
    {
      id: "scoping",
      label: "Project scoping",
      minutes: 45,
      text: "Go through scope, timeline and budget.",
    },
    {
      id: "review",
      label: "Design review",
      minutes: 60,
      text: "Get feedback on your current product.",
    },
  ],
  timezone: "America/New_York",
  timezones: [
    "America/Los_Angeles",
    "America/New_York",
    "Europe/London",
    "Europe/Berlin",
    "Asia/Dubai",
    "Asia/Dhaka",
    "Asia/Singapore",
    "Australia/Sydney",
    "UTC",
  ],
  windowDays: 21,
  minNoticeHours: 12,
  availability: {
    1: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
    2: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
    3: ["10:00", "11:00", "13:00", "14:00", "15:00"],
    4: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
    5: ["09:00", "10:00", "11:00", "13:00"],
  },
  steps: [
    {
      number: "01",
      title: "Pick a time",
      text: "Choose a call type, a day and a time. You get a calendar invite by email.",
    },
    {
      number: "02",
      title: "We prepare",
      text: "We read your notes and look at your product, so the call starts with real ideas.",
    },
    {
      number: "03",
      title: "We talk it through",
      text: "Goals, scope, timeline and budget. You leave with a clear next step, whatever you decide.",
    },
  ],
  faqs: [
    {
      id: "book-1",
      question: "Is the call really free?",
      answer:
        "Yes. The first call is free and comes with no obligation. We will tell you honestly if we are not the right fit and, where we can, point you to someone who is.",
    },
    {
      id: "book-2",
      question: "What should I prepare?",
      answer:
        "Nothing is required. A few lines about your project, your goals and any links or references help us make the most of the time.",
    },
    {
      id: "book-3",
      question: "Can I bring my team?",
      answer:
        "Of course. Add their names in your notes and we will include them in the invite, so everyone can join the same call.",
    },
    {
      id: "book-4",
      question: "What if I need to reschedule?",
      answer:
        "Reply to the confirmation email at least a few hours before the call and we will find a new time. There is no fee for changes.",
    },
  ],
};
