"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { characterLimit, validDraft } from "@/lib/feed/model";

interface Props {
  isReply?: boolean;
  onSubmit: (text: string) => void;
}

export function Composer({ isReply = false, onSubmit }: Props) {
  const [draft, setDraft] = useState("");
  const [focused, setFocused] = useState(false);
  const submitButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const field = input.current;
    if (!field) return;
    field.style.height = "auto";
    field.style.height = field.scrollHeight + "px";
  }, [draft, focused]);

  const expanded = focused || draft.length > 0;
  return (
    <form className="feed-form" onSubmit={event => {
      event.preventDefault();
      if (!validDraft(draft)) return;
      onSubmit(draft.trim());
      setDraft("");
      input.current?.focus({ preventScroll: true });
    }}>
      <textarea ref={input} rows={expanded ? 2 : 1} aria-label={isReply ? "Write a reply" : "Write a post"}
        placeholder={isReply ? "Write a reply…" : "What's happening at work?"} value={draft}
        maxLength={characterLimit} onChange={event => setDraft(event.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onKeyDown={event => {
          if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            submitButton.current?.click();
          }
        }} />
      <div className="composer-actions">
        {draft.length >= 450 && <span aria-live="polite">{draft.length} / {characterLimit}</span>}
        <Button ref={submitButton} className="feed-submit" disabled={!validDraft(draft)} type="submit">
          {isReply ? "Reply" : "Post"} <ArrowUpRight size={15} aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
