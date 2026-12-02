// Add a lesson = add a line. status "done" lessons open to their own page; "upcoming" ones show blurred as not available yet.
// Each lesson page has four tabs. Fill these in on a lesson as they're ready; empty ones show "coming soon":
//   slides: Google Slides embed URL (…/embed?start=false&loop=false)
//   videos, tutorial, kit (tools + prompts) and links live in src/data/lesson-guides.ts, keyed by slug.
//   tools: names from src/data/tools.ts, e.g. ["ChatGPT", "YouWare"]. Shows the lesson under "Used in" on the Tools page.
import { GUIDES, type Guide } from "./lesson-guides";

export type Lesson = Guide & {
  slug: string; date: string; title: string; summary: string; goal?: string; status: "done" | "upcoming";
  slides?: string;
  tools?: string[];
};
const BASE: Lesson[] = [
  { slug: "intro-session", date: "Tue, Oct 6", title: "Intro session", summary: "What AIBA is, how we use AI for business, and our plans for the year, from projects and starting businesses to the end-of-year competition.", status: "done",
    slides: "https://docs.google.com/presentation/d/1V4XKkLo5uc1SPFOwIqpwd-rVMAlZi_KyQvn3oBzHEB0/embed?start=false&loop=false&delayms=3000" },
  { slug: "freelancing-with-ai", date: "Tue, Oct 13", title: "Build websites with AI", summary: "Use AI to build professional websites, then turn that skill into freelance income: finding clients, pricing your work and landing the first one.", status: "done",
    slides: "https://drive.google.com/file/d/1AKmw6pBrQMqxGs9qpNHJaF8fwm1fcyXZ/preview",
    tools: ["Claude", "YouWare", "Base44", "Fiverr", "Upwork"] },
  { slug: "app-dev-day-1", date: "Wed, Oct 28", title: "App dev day 1", summary: "Turn an app idea into a working prototype: pick a niche, find a gap competitors miss, choose how it makes money, and build it with AI.", goal: "Working prototype, 3 screenshots, a pricing comparison and a landing page", status: "done",
    slides: "https://docs.google.com/presentation/d/1UeEgzBaFCXaYi03vhbx1oQ0OIopOdHXHtiwvw35ALAY/embed?start=false&loop=false&delayms=3000",
    tools: ["Perplexity", "Claude", "ChatGPT", "YouWare"] },
  { slug: "app-dev-day-2", date: "Wed, Nov 4", title: "App dev day 2", summary: "Take your app live: build the landing page, publish with GitHub and Vercel, add email and Google sign-in with Supabase, and start taking payments.", goal: "Build and publish the first working version of your app", status: "done",
    slides: "https://docs.google.com/presentation/d/1Hyiq-vZSXGE2hTFSGQS0IZxaDwCC_b7O-iS233r89OA/embed?start=false&loop=false&delayms=3000",
    tools: ["Claude", "GitHub", "Vercel", "Supabase", "Google AI Studio"] },
  { slug: "ai-services-for-local-businesses", date: "Wed, Nov 11", title: "Cold calling and outreach", summary: "How to actually get clients: what to sell local businesses, finding leads on Google Maps, a call script that works, handling no's, and building for every yes in 10 minutes.", goal: "30 calls in one niche, and build for every yes the same day", status: "done",
    slides: "https://docs.google.com/presentation/d/1FbUyjLLXqA5xxpHiqDO7RsDmKYSq7x1SWeIItjsmN7E/embed?start=false&loop=false&delayms=3000",
    tools: ["Claude", "Vercel", "Google Sheets"] },
  { slug: "ai-chrome-extension", date: "Wed, Nov 18", title: "AI Chrome extension with a paid plan", summary: "Build a Chrome extension with Claude Code: pick an idea from your own browser, check it before you code, test it in Chrome, add a paid plan and publish it on the Chrome Web Store.", goal: "10 installs, ask each to upgrade", status: "done",
    slides: "https://docs.google.com/presentation/d/1bXJxlcZikTa2zzz4qHJ2_xMvrM752WORZ_17xVKISzQ/embed?start=false&loop=false&delayms=3000",
    tools: ["Claude"] },
  { slug: "digital-products-on-gumroad", date: "Wed, Dec 2", title: "AI digital products sold on Gumroad", summary: "Build and sell a digital product: pick an idea people already search for, have Claude build the PDF, make a cover with ChatGPT and publish it on Gumroad.", goal: "Shared with 20 people, one sale", status: "done",
    slides: "https://docs.google.com/presentation/d/18izF934vldJWVRBZnOhIELrq5blBE3oYlxflfGxdZCA/embed?start=false&loop=false&delayms=3000",
    tools: ["Claude", "ChatGPT"] },
  { slug: "custom-ai-chatbots", date: "Wed, Dec 9", title: "Custom AI chatbots for creators, teachers and clubs", summary: "Build custom AI chatbots for creators, teachers and clubs.", status: "upcoming" },
];
export const LESSONS: Lesson[] = BASE.map((l) => ({ ...l, ...GUIDES[l.slug] }));
