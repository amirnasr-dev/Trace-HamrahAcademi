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
  {
    slug: "note-b",
    title: "یادداشت نمونهٔ B",
    summary: "نمونه‌ای برای بررسی پیوند به نویسندهٔ دوم.",
    body: "این نوشتهٔ نمونه به عضو دوم وصل می‌شود تا مسیر هر دو نویسنده قابل بررسی باشد.",
    authorId: "m-b",
    publishedAt: "2026-11-29",
    tags: ["typescript"],
  },
];
