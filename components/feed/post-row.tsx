"use client";

import { useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import { relativeTime, type Entry, type Post } from "@/lib/feed/model";
import { Composer } from "./composer";
import { AliasAvatar } from "./alias-avatar";

function Byline({ entry, now }: { entry: Entry; now: number }) {
  return <div className="byline"><strong>{entry.alias}</strong><span aria-hidden="true">·</span>
    <time dateTime={new Date(entry.createdAt).toISOString()}>{relativeTime(entry.createdAt, now)}</time></div>;
}

interface Props {
  post: Post;
  now: number;
  onLike: () => void;
  onReply: (text: string) => void;
}

export function PostRow({ post, now, onLike, onReply }: Props) {
  const [open, setOpen] = useState(false);
  const threadId = "thread-" + post.id;
  return <article className="post-row">
    <AliasAvatar alias={post.alias} />
    <div className="post-main">
      <Byline entry={post} now={now} />
      <p className="entry-text">{post.text}</p>
      <div className="post-actions">
        <button type="button" aria-label={`Like post by ${post.alias}, ${post.likes} likes`}
          aria-pressed={post.liked} onClick={onLike}>
          <Heart size={17} fill={post.liked ? "currentColor" : "none"} aria-hidden="true" />{post.likes}
        </button>
        <button type="button" aria-label={`Replies to ${post.alias}, ${post.replies.length} replies`}
          aria-expanded={open} aria-controls={threadId} onClick={() => setOpen(value => !value)}>
          <MessageCircle size={17} aria-hidden="true" />{post.replies.length}
        </button>
      </div>
      <section id={threadId} className="inline-thread" aria-label={"Replies to " + post.alias} hidden={!open}>
        {post.replies.map(reply => <div className="reply-row" key={reply.id}><AliasAvatar alias={reply.alias} small />
          <div className="post-main"><Byline entry={reply} now={now} /><p className="entry-text">{reply.text}</p></div>
        </div>)}
        <Composer isReply onSubmit={onReply} />
      </section>
    </div>
  </article>;
}
