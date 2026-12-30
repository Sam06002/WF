"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, ArrowDownWideNarrow } from "lucide-react";
import { toggleLike, type Entry, type Post } from "@/lib/feed/model";
import { AliasAvatar } from "./alias-avatar";
import { Composer } from "./composer";
import { PostRow } from "./post-row";

interface Props {
  alias: string;
  initialPosts: Post[];
  initialTime: number;
}

export function HomeTimeline({ alias, initialPosts, initialTime }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [now, setNow] = useState(initialTime);
  const sequence = useRef(0);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  function entry(text: string): Entry {
    return { id: "local-" + ++sequence.current, alias, text, createdAt: Date.now() };
  }
  function update(id: string, change: (post: Post) => Post) {
    setPosts(current => current.map(post => post.id === id ? change(post) : post));
  }

  return <main className="whisper-home mx-auto">
    <header className="feed-header">
      <h1><span className="brand-mark"><AudioLines size={22} aria-hidden="true" /></span>WhisperFeed</h1>
      <div className="current-alias"><span>{alias}</span><AliasAvatar alias={alias} small /></div>
    </header>
    <section className="compose-section" aria-label="Create a post">
      <div className="compose-identity"><AliasAvatar alias={alias} /><strong>{alias}</strong><span className="demo-label">Local demo</span></div>
      <Composer onSubmit={text => {
        const post = { ...entry(text), likes: 0, liked: false, replies: [] };
        setPosts(current => [post, ...current]);
      }} />
    </section>
    <section aria-labelledby="feed-title">
      <div className="timeline-label"><h2 id="feed-title">Home feed</h2><span><ArrowDownWideNarrow size={15} aria-hidden="true" /> Latest first</span></div>
      {posts.map(post => <PostRow key={post.id} post={post} now={now}
        onLike={() => update(post.id, toggleLike)}
        onReply={text => {
          const reply = entry(text);
          update(post.id, current => ({ ...current, replies: [...current.replies, reply] }));
        }} />)}
    </section>
    <footer>Local demo data · Refresh to reset</footer>
  </main>;
}
