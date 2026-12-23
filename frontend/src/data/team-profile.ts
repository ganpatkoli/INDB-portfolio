import type { TeamProfile } from "@/types/content";

/**
 * Fallback profile for a member that has no entry in `teamProfiles` below, so a member added
 * to `src/data/team.ts` always gets a working details page. It also supplies the address and
 * social links that members share.
 */
export const defaultTeamProfile: TeamProfile = {
  bio: "Albert is a product designer with more than ten years of experience in digital products. He leads design on complex projects, from early research to the final interface, and enjoys turning messy problems into simple, useful experiences. Outside work he mentors junior designers and speaks at local design meetups. His approach combines clear thinking, close collaboration with engineers and a steady focus on what users actually need. He believes the best products come from listening carefully, testing early and refining relentlessly.",
  email: "indbtechsolutions@gmail.com",
  phone: "+91 75971 70766",
  address: "B1 Rupayatan Apartment, New Palasia, Indore, Madhya Pradesh 452001, India",
  socials: [
    {
      label: "Facebook",
      href: "https://facebook.com",
    },
    {
      label: "Twitter",
      href: "https://x.com",
    },
    {
      label: "Linkedin",
      href: "https://linkedin.com",
    },
  ],
};

/**
 * Per-member profile details, keyed by the member `slug` in `src/data/team.ts`. Only the fields
 * given here replace the defaults; add `address` or `socials` to an entry to override those too.
 */
export const teamProfiles: Record<string, Partial<TeamProfile>> = {
  "albert-wick": {
    bio: "Albert leads interface and experience design at the studio. He turns research findings into clear flows and screens, and he keeps every project's design system tidy so new pages never start from scratch. Outside work he sketches icons and collects old interface manuals.",
    email: "albert.wick@email.com",
    phone: "+090 4057 1668",
  },
  "andrew-nikos": {
    bio: "Andrew builds the studio's native iPhone and iPad apps in Swift. He cares about smooth animation, small app sizes and accessibility, and he works closely with designers so that what ships matches the prototype. He mentors junior developers every Friday.",
    email: "andrew.nikos@email.com",
    phone: "+090 4057 1669",
  },
  "kanta-kujenos": {
    bio: "Kanta develops fast, accessible websites and web apps. She is happiest where design and code meet: turning a design system into reusable components, tuning performance budgets and making sure every page works with a keyboard.",
    email: "kanta.kujenos@email.com",
    phone: "+090 4057 1670",
  },
  "aya-nikola": {
    bio: "Aya plans and runs the campaigns that bring people to our clients' products. She combines search, content and email with careful measurement, so every launch teaches the team something for the next one.",
    email: "aya.nikola@email.com",
    phone: "+090 4057 1671",
  },
  "johan-wick": {
    bio: "Johan writes the Python behind our data tools, APIs and automation. He likes boring, reliable systems: clear tests, readable code and dashboards that tell clients what is happening without a meeting.",
    email: "johan.wick@email.com",
    phone: "+090 4057 1672",
  },
  mikhaiel: {
    bio: "Mikhaiel develops Android apps in Kotlin and keeps a collection of old phones to test on. He focuses on battery use, offline behaviour and making each app feel at home on the platform.",
    email: "mikhaiel@email.com",
    phone: "+090 4057 1673",
  },
  "jon-snow": {
    bio: "Jon is the first person most clients speak to and the last to let a question go unanswered. He keeps projects on schedule, translates between clients and the team, and makes sure feedback turns into action.",
    email: "jon.snow@email.com",
    phone: "+090 4057 1674",
  },
  "albert-stark": {
    bio: "Albert grows the studio by finding the right projects and partners. He listens first, scopes honestly and works with clients on proposals that match their goals and budget instead of a standard package.",
    email: "albert.stark@email.com",
    phone: "+090 4057 1675",
  },
};
