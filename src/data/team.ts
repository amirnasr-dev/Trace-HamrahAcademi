interface Team {
  name: string;
  intro: string;
  description: string;
  repoUrl: string;
  featuredProjectIds: readonly string[];
  featuredPostSlugs: readonly string[];
}

export const team: Team = {
  name: "تیم trace",
  intro: "دنبال نشانه های نقطه آغاز جدید",
  description: "امیر و یاسر، دو توسعه‌دهندهٔ فرانت‌اند، پروژه‌ها و تجربه‌های ساخت آن‌ها را در این پورتفولیو به اشتراک می‌گذارند.",
  repoUrl: "https://github.com/amirnasr-dev/Trace-HamrahAcademi",
  featuredProjectIds: ["shop-a", "shop-b"],
  featuredPostSlugs: ["note-a", "note-b"],
};
