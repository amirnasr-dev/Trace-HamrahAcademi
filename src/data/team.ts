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
  intro: "ردپای یک شروع تازه",
  description: "پروژه‌های فرانت‌اند امیر و یاسر",
  repoUrl: "https://github.com/amirnasr-dev/Trace-HamrahAcademi",
  featuredProjectIds: ["shop-a", "shop-b"],
  featuredPostSlugs: ["note-a", "note-b"],
};
