import { shopB } from "../content/b/shop";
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
  {
    id: "shop-a",
    title: "فروشگاه نمونهٔ A",
    summary: "نمونه‌ای برای نمایش یک پروژهٔ تک‌نفره.",
    problem: "کاربر باید بتواند محصول مورد نظرش را در فهرست پیدا کند.",
    solution: "محصول‌ها در یک فهرست دسته‌بندی‌شده نمایش داده می‌شوند.",
    tools: ["React"],
    tags: ["react"],
    lessons: "دسته‌بندی پیدا کردن محصول را ساده‌تر می‌کند.",
    makerIds: ["m-a"],
    cover: null,
  },
  shopB,
];
