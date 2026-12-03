import { postsB } from "../content/b/posts";
import type { Post } from "./model";

export const posts: Post[] = [
  {
    slug: "note-a",
    title: "یادداشت نمونهٔ A",
    summary: "نمونه‌ای برای نمایش تاریخ و پیوند نویسنده روی کارت.",
    body: "این نوشتهٔ نمونه برای بررسی مسیر وبلاگ و صفحهٔ نویسنده است.",
    authorId: "m-a",
    publishedAt: "2026-11-29",
    tags: ["react"],
  },
  ...postsB,
];
