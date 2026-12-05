import { shopA } from "../content/a/shop";
import type { Project } from "./model";

export const projects: Project[] = [
  {
    id: "team-site",
    title: "وب‌سایت نمونهٔ تیم",
    summary: "نمونه‌ای برای نمایش پروژهٔ مشترک و معرفی هر دو سازنده.",
    problem: "هر دو عضو باید از صفحهٔ یک پروژه قابل دسترسی باشند.",
    solution: "شناسهٔ هر دو عضو در فهرست سازندگان ثبت می‌شود.",
    tools: ["React", "TypeScript"],
    tags: ["react", "typescript"],
    lessons: "یک پروژه می‌تواند به چند عضو وصل شود.",
    makerIds: ["m-a", "m-b"],
    cover: null,
  },
  shopA,
  {
    id: "shop-b",
    title: "فروشگاه نمونهٔ B",
    summary: "نمونه‌ای برای نمایش پیوند فروشگاه به سازندهٔ آن.",
    problem: "کاربر باید محتویات سبد خرید را یک‌جا ببیند.",
    solution: "سبد خرید تعداد و خلاصهٔ محصولات انتخاب‌شده را نشان می‌دهد.",
    tools: ["React"],
    tags: ["react"],
    lessons: "نمایش تعداد در کنار نام محصول، مرور سبد را ساده‌تر می‌کند.",
    makerIds: ["m-b"],
    cover: null,
  },
];
