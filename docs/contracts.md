# قرارداد داده و کارت‌های پروژه و نوشته

نوع‌های `Member`، `Project` و `Post` در `src/data/model.ts` تعریف شده‌اند. شناسهٔ پروژه و نامک هر نوشته در فهرست خودش یکتا است. تاریخ نوشته را به شکل یک تاریخ میلادی معتبر با قالب `YYYY-MM-DD` ثبت کنید. کارت همان روز را به فارسی نشان می‌دهد.

برای پروژهٔ واقعی، دست‌کم یکی از `liveUrl` یا `repoUrl` را وارد کنید. تصویر جلد یک شیء با آدرس `src` و متن جایگزین `alt` است. برای نمونه‌ای که تصویر ندارد، مقدار `cover` را `null` بگذارید.

## ورودی کارت‌ها

| جزء | دادهٔ ورودی | مسیر لینک‌ها |
| --- | --- | --- |
| `ProjectCard` | `project` از نوع `Project` و `makers` شامل اعضای همان پروژه | عنوان به `/projects/:id` و نام هر سازنده به `/team/:slug` |
| `PostCard` | `post` از نوع `Post` و `author` از نوع `Member` | عنوان به `/blog/:slug` و نام نویسنده به `/team/:slug` |

صفحه، اعضا را از فهرست مشترک `members` بر اساس `member.id` پیدا می‌کند و به کارت می‌دهد. کارت برای ساخت آدرس پروفایل از `member.slug` استفاده می‌کند. پیش از ادغام، مطمئن شوید هر شناسهٔ سازنده و نویسنده در فهرست اعضا وجود دارد.

```tsx
const makers = members.filter(member => project.makerIds.includes(member.id))
const author = members.find(member => member.id === post.authorId)

const projectCard = <ProjectCard project={project} makers={makers} />
const postCard = author ? <PostCard post={post} author={author} /> : null
```

در صفحهٔ موقت `/projects`، پروژهٔ `team-site` با شناسه‌های `m-a` و `m-b` نمایش داده می‌شود. در `/blog`، نویسندهٔ `note-a` عضو `m-a` است. نمونه‌ها در `src/app/router.tsx` قرار دارند تا با آماده شدن صفحات نقش B، بتوان ورودی کارت‌ها را از فهرست‌های پروژه و نوشته خواند.
