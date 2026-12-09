import type { Member } from "./model";

export const members: Member[] = [
  {
    id: "m-a",
    slug: "member-a",
    name: "امیرحسین نصر",
    role: "توسعه‌دهندهٔ فرانت‌اند",
    available: true,
    bio: "توسعه‌دهندهٔ فرانت‌اند با تجربهٔ ساخت پروژه‌های فردی و تیمی با React و TypeScript. پیشینه‌ام در طراحی گرافیک و طراحی رابط کاربری به من کمک می‌کند رابط‌های واکنش‌گرا و خوانا بسازم.",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "HTML و CSS",
      "Tailwind CSS",
      "Vite",
      "TanStack Router",
      "Zustand",
      "کار با API",
      "Git و GitHub",
      "GitHub Actions",
      "Vercel",
      "Docker",
      "Figma",
    ],
    experience: [
      {
        title: "طراح گرافیک، رابط کاربری و تجربهٔ کاربری",
        period: "اردیبهشت ۱۴۰۵ تاکنون",
        description: "فریلنس",
      },
      {
        title: "کارشناس گرافیک",
        period: "اردیبهشت ۱۴۰۴ تا فروردین ۱۴۰۵",
        description: "آموت سفر پارسه",
      },
      {
        title: "طراح گرافیک",
        period: "فروردین ۱۴۰۳ تا فروردین ۱۴۰۴",
        description: "نامدار همراه",
      },
      {
        title: "طراح گرافیک",
        period: "شهریور ۱۴۰۲ تا اسفند ۱۴۰۳",
        description: "نقش تندیس آریا",
      },
    ],
    education: [
      {
        title: "بوت‌کمپ توسعهٔ فرانت‌اند",
        period: "شروع مهر ۱۴۰۵",
        description: "آکادمی همراه اول",
      },
      {
        title: "کاردانی دیجیتال مارکتینگ",
        period: "",
        description: "دانشگاه علمی‌کاربردی قند کرج",
      },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/amirnasr-dev" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/amir-nasr-727756437" },
    ],
    contactEmail: "amirnasr.dev@gmail.com",
    contactPhone: "09215497764",
    avatar: "/media/a/avatar.jpg",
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
