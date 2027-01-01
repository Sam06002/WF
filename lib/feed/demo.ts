import type { Post } from "./model";

export const demoAlias = "QuietMango";

const rows: [string, number, number, string][] = [
  ["CorporatePanda", 4, 12, "Has anyone found a quiet spot for calls after lunch? I tried the little booth by the lifts and accidentally gave my entire update to the hand dryer."],
  ["MidnightChai", 16, 24, "The best part of a cancelled meeting is getting the room back for lunch."],
  ["SilentMango", 33, 8, "Tiny win today. The new starter followed my setup notes without having to ask me a single question. Three screenshots did more than my old wall of text."],
  ["UnpaidWizard", 48, 31, "Whoever labelled the three identical HDMI cables in the big meeting room: I owe you a coffee."],
  ["BudgetPanda", 76, 6, "Does anyone have a lunch that survives the commute and doesn't need the microwave? My soup and my notebook are currently getting acquainted."],
  ["PaperOtter", 108, 15, "We tried writing down our questions before stand-up today. Finished early and the quietest person in the room had the best one."],
  ["QuietMango", 144, 9, "Found a blue umbrella under the kitchen table. It's on the hook by the door in case you're about to brave the rain."],
  ["VelvetStapler", 190, 18, "Finally closed the spreadsheet I've had open since Monday. Felt like leaving work twice."],
  ["PocketFern", 265, 4, "If you're borrowing a monitor from the spare desk, take the power lead too. The cable clipped to the desk just loops back under it. Learned this the long way."],
  ["DeskBadger", 390, 11, "The plant by the printer has a new leaf. Whoever's been quietly watering it, your quarterly report is looking excellent."],
];

export function makeDemoFeed(now: number): Post[] {
  return rows.map(([alias, minutes, likes, text], i) => ({
    id: "post-" + i, alias, likes, text, createdAt: now - minutes * 60000, liked: false,
    replies: i === 0 ? [{
      id: "reply-0", alias: "PocketFern", text: "Try the small room opposite the library. The door actually closes!",
      createdAt: now - 120000,
    }] : [],
  }));
}

export function loadDemoFeed() {
  const now = Date.now();
  return { posts: makeDemoFeed(now), now };
}
