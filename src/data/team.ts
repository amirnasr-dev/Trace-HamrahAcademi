interface Team {
  name: string;
  intro: string;
  contactEmail: string | null;
  featuredProjectIds: readonly string[];
  featuredPostSlugs: readonly string[];
}

export const team: Team = {
  name: "تیم پروژهٔ پایانی",
  intro:
    "این تیم دونفره یک وب‌سایت با React و TypeScript می‌سازد و تصمیم‌های فنی پروژه را در یادداشت‌ها توضیح می‌دهد.",
  contactEmail: null,
  featuredProjectIds: ["shop-a", "shop-b"],
  featuredPostSlugs: ["note-a", "note-b"],
};
