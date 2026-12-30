export interface Entry {
  id: string;
  alias: string;
  text: string;
  createdAt: number;
}

export interface Post extends Entry {
  liked: boolean;
  likes: number;
  replies: Entry[];
}

export const characterLimit = 500;

export function validDraft(text: string) {
  return text.trim().length > 0 && text.length <= characterLimit;
}

export function relativeTime(createdAt: number, now: number) {
  const minutes = Math.max(0, Math.floor((now - createdAt) / 60000));
  if (minutes === 0) return "now";
  if (minutes < 60) return minutes + "m";
  if (minutes < 1440) return Math.floor(minutes / 60) + "h";
  return Math.floor(minutes / 1440) + "d";
}

export function toggleLike(post: Post): Post {
  return { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) };
}
