import { notFound } from "next/navigation";
import { HomeTimeline } from "@/components/feed/home-timeline";
import { demoAlias, loadDemoFeed } from "@/lib/feed/demo";

export const dynamic = "force-dynamic";

export default function HomePage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const { posts, now } = loadDemoFeed();
  return <HomeTimeline alias={demoAlias} initialPosts={posts} initialTime={now} />;
}
