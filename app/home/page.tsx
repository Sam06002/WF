import { notFound } from "next/navigation";
import { HomeTimeline } from "@/components/feed/home-timeline";
import { demoAlias, makeDemoFeed } from "@/lib/feed/demo";

export const dynamic = "force-dynamic";

export default function HomePage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const now = Date.now();
  return <HomeTimeline alias={demoAlias} initialPosts={makeDemoFeed(now)} initialTime={now} />;
}
