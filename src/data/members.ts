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
    name: "یاسر بختیاری",
    role: "توسعه‌دهندهٔ فرانت‌اند",
    available: true,
    bio: "فارغ‌التحصیل بوت‌کمپ فرانت‌اند آکادمی همراه اول هستم. کارم در وب را با WordPress شروع کردم و حالا روی توسعهٔ فرانت‌اند تمرکز دارم. به یادگیری مستقل، حل مسئله و همکاری در پروژه‌های تیمی علاقه دارم.",
    skills: [
      "HTML و CSS (متوسط)",
      "JavaScript (مبتدی)",
      "TypeScript (مبتدی)",
      "React (مبتدی)",
      "Git و GitHub (مبتدی)",
      "WordPress",
      "زبان انگلیسی (B2)",
    ],
    experience: [
      {
        title: "توسعه‌دهندهٔ WordPress",
        period: "آبان ۱۴۰۳ تا اسفند ۱۴۰۴",
        description: "Yarasite",
      },
    ],
    education: [
      {
        title: "بوت‌کمپ توسعهٔ فرانت‌اند",
        period: "",
        description: "آکادمی همراه اول",
      },
      {
        title: "دوره‌های توسعهٔ وب",
        period: "",
        description:
          "Git و GitHub در مکتب‌خونه، HTML و CSS در سبزلرن، JavaScript، TypeScript و React در Scrimba.",
      },
      {
        title: "دیپلم ریاضی و فیزیک",
        period: "",
        description: "",
      },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/YBN2004" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/yaser-bakhtiyari-8407152a1/" },
    ],
    contactEmail: "yaser.b.n.2004@gmail.com",
    contactPhone: "09930391418",
    avatar: "/media/b/avatar.jpg",
    pdfUrl: "/resumes/b.pdf",
  },
];
