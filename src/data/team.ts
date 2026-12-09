interface Team {
  name: string;
  intro: string;
  featuredProjectIds: readonly string[];
  featuredPostSlugs: readonly string[];
}

export const team: Team = {
  name: "تیم trace",
  intro: "دنبال نشانه های نقطه آغاز جدید",
  featuredProjectIds: ["shop-a", "shop-b"],
  featuredPostSlugs: ["note-a", "note-b"],
};
