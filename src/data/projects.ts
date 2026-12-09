import { shopA } from "../content/a/shop";
import { shopB } from "../content/b/shop";
import type { Project } from "./model";
import { team } from "./team";

export const projects: Project[] = [
  {
    id: "team-site",
    title: `وب‌سایت ${team.name}`,
    summary:
      "سایت مشترک امیر و یاسر رزومه‌های تیم، دو فروشگاه تمرینی و چهار یادداشت فنی را معرفی می‌کند.",
    problem:
      "بازدیدکننده باید بتواند پروژه‌ها و نوشته‌های هر عضو را پیدا کند و از هر پروژه یا نوشته به رزومهٔ شخص مربوط برسد. نتیجهٔ فیلتر پروژه‌ها هم باید با فرستادن لینک قابل باز کردن باشد.",
    solution:
      "سایت پروژه‌ها و نوشته‌ها را از یک فهرست مشترک برای هر نوع محتوا می‌خواند و آن‌ها را با شناسهٔ اعضا به رزومه‌ها وصل می‌کند. فهرست پروژه‌ها با جست‌وجو، سازنده و برچسب فیلتر می‌شود و وضعیت فیلتر در نشانی صفحه می‌ماند.",
    tools: ["React", "TypeScript", "Vite", "TanStack Router", "Docker", "GitHub Actions", "Vercel"],
    tags: ["react", "typescript"],
    lessons:
      "نگه داشتن فیلترها در نشانی صفحه باعث می‌شود همان نتیجه بعد از رفرش یا باز کردن لینک در تب تازه دیده شود. روی پیش‌نمایش Vercel، باز کردن مستقیم صفحه را جدا از کلیک روی لینک داخل سایت آزمودیم تا رفرش مسیرها هم بررسی شود.",
    makerIds: ["m-a", "m-b"],
    cover: {
      src: "/brand/trace-team-site.png",
      alt: "تصویر صفحهٔ خانهٔ وب‌سایت تیم، همراه با پیش‌نمایش دو فروشگاه",
    },
    repoUrl: "https://github.com/amirnasr-dev/team-capstone",
  },
  shopA,
  shopB,
];
