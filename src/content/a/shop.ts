import type { Project } from "../../data/model";

export const shopA: Project = {
  id: "shop-a",
  title: "سوپرمارکت ناردونه",
  summary:
    "ناردونه یک فروشگاه اینترنتی مواد غذایی با دسته‌بندی محصولات، جست‌وجو و سبد خرید است.",
  problem:
    "کاربر باید بتواند محصول دلخواهش را پیدا کند، قیمت و جزئیات آن را ببیند و خریدش را بعد از باز کردن دوبارهٔ صفحه ادامه دهد.",
  solution:
    "کاربر می‌تواند محصولات را بر اساس دسته‌بندی مرور کند، محصول دلخواهش را جست‌وجو کند و به سبد خرید اضافه کند. سبد خرید در مرورگر ذخیره می‌شود تا با بستن و باز کردن دوبارهٔ صفحه باقی بماند. در نسخهٔ موبایل، سربرگ جمع‌وجورتر شده و تعداد اقلام روی آیکون سبد خرید دیده می‌شود.",
  tools: ["React", "TypeScript", "Vite", "Docker", "GitHub Actions", "Vercel"],
  tags: ["react", "typescript"],
  lessons:
    "Docker اجرای محلی فروشگاه را ممکن می‌کند و GitHub Actions فرایند ساخت و انتشار روی Vercel را خودکار می‌کند.",
  makerIds: ["m-a"],
  cover: {
    src: "/brand/nardone-storefront.png",
    alt: "صفحهٔ واقعی ناردونه با نوار جست‌وجو، دسته‌بندی‌ها و بنر میوهٔ تازه",
  },
  liveUrl: "https://semver-shop.vercel.app/",
  repoUrl: "https://github.com/amirnasr-dev/semver-shop",
};
