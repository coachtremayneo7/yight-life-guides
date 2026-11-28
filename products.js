/* ============================================================
   YIGHT Life Guides — product + store link config
   This is the ONLY file you need to edit to add store links.

   Rules:
   - Paste a link only after you have opened it and confirmed it works.
   - Leave a link as "" (empty) and its button stays hidden.
   - "payhip" is the primary Buy button. All others show as "Also on".
   - "cover" = image path in assets/covers/. Leave "" to use the
     built-in placeholder cover until the real cover is uploaded.
   ============================================================ */

window.YIGHT_SITE = {
  // Main store pages (not individual products). Leave "" until verified.
  stores: {
    payhip: "https://payhip.com/CoachTreMayneFitness",
    gumroad: "https://pillowgaze.gumroad.com",
    kofi: "https://ko-fi.com/yightlifeguides/shop",
    whop: "",
    amazon: ""
  },
  logo: "assets/logo.png", // e.g. "assets/logo.png" once uploaded
  contactEmail: "" // optional, shown in footer if filled
};

window.YIGHT_PRODUCTS = [
  {
    id: "bundle",
    featured: true,
    title: "YIGHT Complete Life Reset Bundle",
    short: "All five YIGHT Life Guides in one download.",
    description:
      "Money, food, organization, sleep and health — the full YIGHT Life Guides collection in one bundle. Work through one area at a time or tackle them together, at your own pace.",
    bullets: [
      "Stop Living Paycheck to Paycheck",
      "Eat Healthy for Less",
      "Get Your Life Organized",
      "Sleep Better, Live Better",
      "Rebuild Your Health After 40"
    ],
    price: 49.99,
    compareAt: 74.95, // sum of the five individual prices
    cover: "assets/covers/bundle.jpg",
    links: { payhip: "https://payhip.com/b/PK6J5", gumroad: "https://pillowgaze.gumroad.com/l/complete-life-reset-bundle", whop: "https://whop.com/pillowgaze-gumroad-com/yight-complete-life-reset-bundle-the-ultimate-30-day-life-reset-collection/", kofi: "", amazon: "" }
  },
  {
    id: "money",
    title: "Stop Living Paycheck to Paycheck",
    subtitle: "The 30-Day Money Reset Toolkit",
    short: "Take control of your money in 30 days.",
    description:
      "A simple, practical guide to understand where your money goes, build better spending habits and create a more organized financial future.",
    bullets: [
      "30 daily lessons",
      "Interactive workbook (47 pages)",
      "Payday calculator and budgeting worksheets",
      "Debt and bill trackers",
      "25 ways to earn extra income",
      "Budget grocery guide"
    ],
    price: 9.99,
    cover: "assets/covers/money.jpg",
    links: { payhip: "https://payhip.com/b/rMYAH", gumroad: "https://pillowgaze.gumroad.com/l/30-day-money-reset", whop: "https://whop.com/pillowgaze-gumroad-com/stop-living-paycheck-to-paycheck-the-30-day-money-reset/", kofi: "", amazon: "" }
  },
  {
    id: "food",
    title: "Eat Healthy for Less",
    subtitle: "30-Day Food & Grocery Reset",
    short: "Better meals on a real-world budget.",
    description:
      "Plan simpler meals, shop smarter and cut grocery waste — so eating well stops feeling expensive or complicated.",
    bullets: ["Meal planning made simple", "Smarter grocery shopping", "Less waste, lower bills"],
    price: 14.99,
    cover: "assets/covers/food.jpg",
    links: { payhip: "https://payhip.com/b/tBDgc", gumroad: "https://pillowgaze.gumroad.com/l/30-day-food-grocery-reset", whop: "https://whop.com/pillowgaze-gumroad-com/eat-healthy-for-less-the-30-day-food-grocery-reset/", kofi: "", amazon: "" }
  },
  {
    id: "organized",
    title: "Get Your Life Organized",
    subtitle: "30-Day Life Organization Reset",
    short: "Clear the clutter in your home, schedule and head.",
    description:
      "A step-by-step reset for your space, your time and your to-do list, built around small daily actions that stick.",
    bullets: ["Daily organizing actions", "Routines for home and schedule", "Simple systems you can keep"],
    price: 14.99,
    cover: "assets/covers/organized.jpg",
    links: { payhip: "https://payhip.com/b/CAz9x", gumroad: "https://pillowgaze.gumroad.com/l/30-day-organization-reset", whop: "https://whop.com/pillowgaze-gumroad-com/get-your-life-organized-the-30-day-life-organization-reset/", kofi: "", amazon: "" }
  },
  {
    id: "sleep",
    title: "Sleep Better, Live Better",
    subtitle: "14-Day Sleep Reset",
    short: "Build an evening routine that helps you rest.",
    description:
      "Two weeks of practical habit changes to improve your evenings, your sleep routine and how you feel the next day.",
    bullets: ["14-day guided reset", "Evening and morning routines", "Habit tracking"],
    price: 14.99,
    cover: "assets/covers/sleep.jpg",
    links: { payhip: "https://payhip.com/b/GsbF6", gumroad: "https://pillowgaze.gumroad.com/l/14-day-sleep-reset", whop: "https://whop.com/pillowgaze-gumroad-com/sleep-better-live-better-the-14-day-sleep-reset/", kofi: "", amazon: "" }
  },
  {
    id: "health40",
    title: "Rebuild Your Health After 40",
    subtitle: "",
    short: "A realistic restart for adults 40 and up.",
    description:
      "Simple, sustainable steps for movement, nutrition and daily habits — written for busy adults who want to feel strong again.",
    bullets: ["Movement you can stick with", "Everyday nutrition habits", "Progress you can track"],
    price: 19.99,
    cover: "assets/covers/health40.jpg",
    links: { payhip: "https://payhip.com/b/ZFtmW", gumroad: "https://pillowgaze.gumroad.com/l/rebuild-health-after-40", whop: "https://whop.com/pillowgaze-gumroad-com/rebuild-your-health-after-40/", kofi: "", amazon: "" }
  }
];
