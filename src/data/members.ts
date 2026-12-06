import type { Member } from "./model";

export const members: Member[] = [
  {
    id: "m-a",
    slug: "member-a",
    name: "عضو نمونهٔ اول",
    role: "رابط کاربری و اعضا",
    available: true,
    bio: "روی ساخت رابط‌های راست‌به‌چپ و اتصال اجزای مشترک سایت کار می‌کنم. در این رزومهٔ نمونه، تمرکز من روی خانه و مسیر معرفی اعضاست.",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    experience: [
      {
        title: "طراحی رابط وب‌سایت تیم",
        period: "پاییز ۱۴۰۵",
        description:
          "ساخت صفحهٔ خانه و کارت‌های واکنش‌گرا برای نمایش اعضا و پروژه‌ها.",
      },
    ],
    education: [
      {
        title: "کارگاه طراحی رابط وب",
        period: "تابستان ۱۴۰۵",
        description: "تمرین چیدمان واکنش‌گرا و دسترس‌پذیری در صفحات فارسی.",
      },
    ],
    links: [{ label: "نمونهٔ لینک حرفه‌ای", url: "https://example.com/" }],
    isSample: true,
    contactEmail: "member-a@example.test",
    pdfUrl: "/resumes/a.pdf",
  },
  {
    id: "m-b",
    slug: "member-b",
    name: "عضو نمونهٔ دوم",
    role: "پروژه‌ها و وبلاگ",
    available: true,
    bio: "روی نمایش داده، جست‌وجو و جزئیات پروژه‌ها کار می‌کنم. در این رزومهٔ نمونه، تمرکز من روی مسیر پروژه و نوشته و آزمودن رفتار آن‌هاست.",
    skills: ["TypeScript", "TanStack Router", "GitHub Actions"],
    experience: [
      {
        title: "ساخت فهرست و فیلتر پروژه‌ها",
        period: "پاییز ۱۴۰۵",
        description:
          "اتصال جست‌وجو و فیلتر سازنده به دادهٔ پروژه و بررسی نتیجه بعد از رفرش.",
      },
    ],
    education: [
      {
        title: "کارگاه توسعهٔ برنامهٔ وب",
        period: "تابستان ۱۴۰۵",
        description: "تمرین مسیریابی، مدیریت داده و ساخت خودکار پروژه.",
      },
    ],
    links: [{ label: "نمونهٔ لینک حرفه‌ای", url: "https://example.org/" }],
    isSample: true,
    contactEmail: "member-b@example.test",
    pdfUrl: "/resumes/b.pdf",
  },
];
