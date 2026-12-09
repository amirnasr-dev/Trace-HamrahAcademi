# تیم trace

> دنبال نشانه های نقطه آغاز جدید

## معرفی تیم و پروژه

امیر و یاسر یک پورتفولیوی مشترک فارسی ساخته‌اند. از صفحهٔ خانه می‌توان به معرفی اعضا، فروشگاه‌های ناردونه و Convention و یادداشت‌های فنی رسید. صفحهٔ هر عضو، پروژه‌ها و نوشته‌های او و لینک دریافت رزومه‌اش را نشان می‌دهد.

## نسخهٔ تحویل

نسخهٔ عمومی تیم trace از کامیت `9272927` منتشر شده و CI شاخهٔ `main` برای همان کامیت پاس شده است. کامیت `e5ba34a` نتیجهٔ انتشار و آزمون‌ها را به مستندات مخزن اضافه کرد. [مخزن پروژه](https://github.com/amirnasr-dev/team-capstone) · [سایت عمومی](https://team-capstone.vercel.app/) · [کامیت نسخهٔ منتشرشده](https://github.com/amirnasr-dev/team-capstone/commit/92729271b780b66de92465f9f564f704ff13e599) · [انتشار Vercel](https://vercel.com/ybntrade-1826/team-capstone/DxBVcZXXFGsEf1sGcjMTXTbGHv71) · [CI نسخهٔ منتشرشده](https://github.com/amirnasr-dev/team-capstone/actions/runs/48414543342) · [گزارش تحویل](https://github.com/amirnasr-dev/team-capstone/pull/34)

روی دامنهٔ عمومی، نام و شعار خانه، عکس پروژهٔ تیم، باز کردن مستقیم و رفرش هر سه پروژه و هر چهار نوشته و رفت‌وبرگشت میان نوشته‌ها و رزومهٔ نویسنده بررسی شدند. هر دو PDF از صفحهٔ عضو دانلود شدند و با فایل‌های کامیت تطبیق داشتند. مسیر PDF ناموجود پاسخ `404` داد. آزمون Docker همین کامیت `9272927` هم با تصاویر پایهٔ رسمی Docker در Amazon ECR موفق بود. [جزئیات آزمون‌ها](./docs/ai/b.md#مدرک-تحویل-کامیت-9272927)

## اجرای محلی

در ریشهٔ مخزن با Node.js 24 اجرا کنید. پس از اجرای فرمان آخر، نشانی چاپ‌شده در ترمینال را باز کنید.

```sh
npm ci
npm run dev
```

برای بررسی TypeScript و ساخت نسخهٔ آمادهٔ انتشار، در ترمینالی جدا اجرا کنید.

```sh
npm run check
npm run build
```

## سهم اعضای تیم

| هم‌تیمی | سهم | نمونهٔ PR |
| --- | --- | --- |
| امیر (A) | خانه و کارت‌های مشترک، قالب رزومه و دانلود PDF، منوی موبایل با کیبورد، معرفی ناردونه و نوشته‌های نقش A | [خانه](https://github.com/amirnasr-dev/team-capstone/pull/4)، [رزومه](https://github.com/amirnasr-dev/team-capstone/pull/9)، [منوی موبایل](https://github.com/amirnasr-dev/team-capstone/pull/11)، [معرفی ناردونه](https://github.com/amirnasr-dev/team-capstone/pull/17)، [نوشتهٔ اول](https://github.com/amirnasr-dev/team-capstone/pull/13)، [نوشتهٔ دوم](https://github.com/amirnasr-dev/team-capstone/pull/16) |
| یاسر (B) | فهرست، جست‌وجو و فیلتر پروژه‌ها، جزئیات نوشته و محتوای نقش B، اتصال Convention، پیکربندی Docker و Vercel | [فیلتر پروژه‌ها](https://github.com/amirnasr-dev/team-capstone/pull/6)، [جزئیات نوشته](https://github.com/amirnasr-dev/team-capstone/pull/12)، [نوشته‌های B](https://github.com/amirnasr-dev/team-capstone/pull/14)، [Convention](https://github.com/amirnasr-dev/team-capstone/pull/19)، [Docker](https://github.com/amirnasr-dev/team-capstone/pull/7)، [Vercel](https://github.com/amirnasr-dev/team-capstone/pull/10) |
| امیر (A) | به‌روزرسانی رابط کاربری، تصاویر پروژه‌ها و اصلاح فوکوس و جست‌وجو | [PR طراحی، شمارهٔ ۲۵](https://github.com/amirnasr-dev/team-capstone/pull/25) |
| امیر (A) | تکمیل پروفایل، راه تماس، دانلود مستقیم رزومه و تنظیم چیدمان خانه، اعضا و منو | [PR شمارهٔ ۳۰](https://github.com/amirnasr-dev/team-capstone/pull/30) |
| یاسر (B) | تکمیل پروفایل و رزومهٔ خودش، تعیین نام و شعار تیم، هماهنگی انتشار و ثبت آزمون‌های نسخهٔ عمومی | [پروفایل](https://github.com/amirnasr-dev/team-capstone/pull/31)، [نام و نشان تیم](https://github.com/amirnasr-dev/team-capstone/pull/33)، [گزارش تحویل](https://github.com/amirnasr-dev/team-capstone/pull/34) |

### جدول سهم تغییر «آمادهٔ همکاری»

| هم‌تیمی | سهم | پیوند PR |
| --- | --- | --- |
| امیر | ثبت وضعیت همکاری و نمایش آن در فهرست اعضا و رزومه | [PR شمارهٔ ۲۰](https://github.com/amirnasr-dev/team-capstone/pull/20) |
| یاسر | ساخت کنترل فیلتر و اعتبارسنجی پارامتر آدرس | [PR شمارهٔ ۲۳](https://github.com/amirnasr-dev/team-capstone/pull/23) |
| امیر | اتصال فیلتر و وضعیت آدرس به فهرست اعضا | [PR شمارهٔ ۲۴](https://github.com/amirnasr-dev/team-capstone/pull/24) |

[گزارش آزمون نهایی و بسته‌شدن Issue شمارهٔ ۲۱](https://github.com/amirnasr-dev/team-capstone/issues/21#issuecomment-7521279592)

## مدارک بررسی مراحل قبلی

- روی کامیت `619c0a6`، نصب وابستگی‌ها، بررسی TypeScript و ساخت پروژه در GitHub Actions موفق بودند. [اجرای CI](https://github.com/amirnasr-dev/team-capstone/actions/runs/47955406391)
- در یک نسخهٔ تمیز از همان کامیت روی ویندوز، `npm ci`، `npm run check` و `npm run build` موفق بودند. سرور `npm run dev` صفحهٔ ورودی برنامه را با پاسخ HTTP 200 برگرداند.
- در نسخهٔ محلی طراحی، جای خط طلایی هیرو، بارگذاری تصاویر پروژه‌ها، آیکن جهت و نمایش فوکوس لینک‌ها بررسی شد. [شرح بررسی‌ها در PR طراحی](https://github.com/amirnasr-dev/team-capstone/pull/25)
- در Preview کامیت `bc52ed1`، Enter روی «تماس با اعضا» فوکوس را به عنوان بخش تماس برد و Tab بعدی به «فهرست اعضای تیم» رسید. [نتیجهٔ بازبینی Preview](https://github.com/amirnasr-dev/team-capstone/pull/25#pullrequestreview-6232815641)
- پس از ادغام طراحی، CI شاخهٔ `main` روی کامیت `39b4ec4` موفق بود. فایل‌های ساخت روی دامنهٔ Production با خروجی محلی طراحی هم‌نام بودند و محتوای مخزن در کامیت ادغام و آخرین کامیت طراحی یکسان بود. [سایت Production](https://team-capstone.vercel.app/) · [جزئیات انتشار Production در Vercel](https://vercel.com/ybntrade-1826/team-capstone/6pLCZSLMtYWGk1uL9wmptpEJmjAM) · [کامیت ادغام](https://github.com/amirnasr-dev/team-capstone/commit/39b4ec46cb149526260af6064250c3c6692c9717) · [CI پس از ادغام](https://github.com/amirnasr-dev/team-capstone/actions/runs/47965388953)
- در نسخهٔ عمومی، روشن‌کردن فیلتر اعضا `available=true` را به آدرس اضافه کرد و پس از رفرش روشن ماند. خاموش‌کردن، پارامتر را حذف کرد و مقدار `abc` فیلتر را خاموش گذاشت. چون دو عضو آماده‌اند، در هر حالت هر دو دیده شدند. [فهرست اعضا](https://team-capstone.vercel.app/team)
- در نسخهٔ عمومی، Enter روی «تماس با اعضا» فوکوس را به عنوان بخش تماس برد و Tab بعدی به «فهرست اعضای تیم» رسید. ورود مستقیم به فهرست پروژه‌ها بدون ورود به Vercel نیز پاسخ HTTP 200 داد. [فهرست پروژه‌ها](https://team-capstone.vercel.app/projects)

- تغییرات پروفایل و چیدمان امیر با کامیت `7d1f8c5` وارد `main` شدند. پس از بازبینی، دانلود مستقیم PDF از پروفایل در مرورگر محلی انجام شد و فایل دانلودشده با فایل مخزن تطبیق داشت. در سایت عمومی، لینک دانلود در مرورگر دیده شد و پروفایل و PDF پاسخ HTTP `200` دادند. هش PDF عمومی با فایل تأییدشده یکسان بود. [ادغام PR ۳۰](https://github.com/amirnasr-dev/team-capstone/commit/7d1f8c5) · [پروفایل عمومی امیر](https://team-capstone.vercel.app/team/member-a)

## طراحی و استفاده از هوش مصنوعی

طرح خانه بر اساس تصویر مرجع ارائه‌شده توسط امیر و تصاویر رابط دو فروشگاه شکل گرفت. یاسر تصویر کارت «وب‌سایت تیم trace» را برای صفحهٔ پروژه‌ها ارائه کرد. قلم عنوان‌ها یکان بخ ۳ و قلم متن ایران‌سنس X است. [گزارش طراحی و تصاویر](https://github.com/amirnasr-dev/Trace-HamrahAcademi/pull/25) · [ثبت تصویر پروژهٔ تیم](https://github.com/amirnasr-dev/Trace-HamrahAcademi/pull/33)

یادداشت‌های دو نقش در `docs/ai/a.md` و `docs/ai/b.md` ثبت شده‌اند. گزارش یکپارچه، تصمیم‌ها و بازبینی‌های اعضا و سهم Codex در پیاده‌سازی، انتشار، آزمون و مستندسازی را توضیح می‌دهد. [گزارش استفاده از هوش مصنوعی](./AI-USAGE.md) · [راهنمای همکاری](./AGENTS.md)
