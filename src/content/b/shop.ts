import type { Project } from "../../data/model";

export const shopB: Project = {
  id: "shop-b",
  title: "فروشگاه Convention",
  summary:
    "Convention یک فروشگاه فارسی برای جست‌وجوی محصولات، مرور دسته‌ها و ثبت سفارش تمرینی است.",
  problem:
    "خریدار باید بتواند در کاتالوگ محصول مورد نظرش را پیدا کند، قیمت‌ها را مقایسه کند و بعد از باز کردن دوبارهٔ فروشگاه به سبد خریدش برگردد.",
  solution:
    "کاربر می‌تواند محصولات را بر اساس دسته و عبارت جست‌وجو پیدا کند، نتایج را بر اساس قیمت مرتب کند و جزئیات هر محصول را ببیند. سبد خرید در مرورگر ذخیره می‌شود و ثبت سفارش برای تمرین است.",
  tools: ["React", "TypeScript", "Vite", "Zustand", "Docker", "GitHub Actions", "Vercel"],
  tags: ["react", "typescript"],
  lessons:
    "فروشگاه کاتالوگ را همیشه از مسیر /api/ می‌خواند. تنظیم مقصد این مسیر در هر محیط، اجرای همان کد را در توسعهٔ محلی، Docker و Vercel ممکن می‌کند.",
  makerIds: ["m-b"],
  cover: {
    src: "/brand/convention-storefront.png",
    alt: "صفحهٔ واقعی Convention با جست‌وجوی محصول، منوی دسته‌بندی و معرفی فروشگاه",
  },
  liveUrl: "https://convention-shop.vercel.app/",
  repoUrl: "https://github.com/YBN2004/convention-shop",
};
