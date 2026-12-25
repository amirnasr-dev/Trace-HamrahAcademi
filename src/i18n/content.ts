import type { Language } from "../app/languageStore";
import type { Member, Post, Project } from "../data/model";
import { team } from "../data/team";

const teamEnglish = {
  name: "Team Trace",
  intro: "Following the traces of a new beginning",
  description: "Amir and Yaser are two front-end developers sharing their projects and the experience of building them in this portfolio.",
};

type MemberText = Pick<Member, "name" | "role" | "bio" | "skills" | "experience" | "education">;

const memberEnglish: Partial<Record<string, MemberText>> = {
  "m-a": {
    name: "Amirhossein Nasr",
    role: "Front-end developer",
    bio: "Front-end developer with experience building individual and team projects with React and TypeScript. My background in graphic design and user interface design helps me build responsive, readable interfaces.",
    skills: [
      "JavaScript", "TypeScript", "React", "HTML and CSS", "Tailwind CSS",
      "Vite", "TanStack Router", "Zustand", "Working with APIs", "Git and GitHub",
      "GitHub Actions", "Vercel", "Docker", "Figma",
    ],
    experience: [
      { title: "Graphic, UI and UX designer", period: "Ordibehesht 1405 SH – present", description: "Freelance" },
      { title: "Graphic design specialist", period: "Ordibehesht 1404 – Farvardin 1405 SH", description: "Amoot Safar Parseh" },
      { title: "Graphic designer", period: "Farvardin 1403 – Farvardin 1404 SH", description: "Namdar Hamrah" },
      { title: "Graphic designer", period: "Shahrivar 1402 – Esfand 1403 SH", description: "Naghsh Tandis Arya" },
    ],
    education: [
      { title: "Front-end development bootcamp", period: "Started Mehr 1405 SH", description: "Hamrah Aval Academy" },
      { title: "Associate degree in digital marketing", period: "", description: "University of Applied Science and Technology, Karaj Sugar branch" },
    ],
  },
  "m-b": {
    name: "Yaser Bakhtiyari",
    role: "Front-end developer",
    bio: "I am a graduate of the Hamrah Aval Academy front-end bootcamp. I started working on the web with WordPress and now focus on front-end development. I enjoy independent learning, problem-solving and collaborating on team projects.",
    skills: [
      "HTML and CSS (intermediate)", "JavaScript (beginner)", "TypeScript (beginner)",
      "React (beginner)", "Git and GitHub (beginner)", "WordPress", "English (B2)",
    ],
    experience: [
      { title: "WordPress developer", period: "Aban 1403 – Esfand 1404 SH", description: "Yarasite" },
    ],
    education: [
      { title: "Front-end development bootcamp", period: "", description: "Hamrah Aval Academy" },
      { title: "Web development courses", period: "", description: "Git and GitHub at Maktabkhooneh, HTML and CSS at Sabzlearn, JavaScript, TypeScript and React at Scrimba." },
      { title: "High school diploma in mathematics and physics", period: "", description: "" },
    ],
  },
};

type ProjectText = Pick<Project, "title" | "summary" | "problem" | "solution" | "lessons"> & { coverAlt: string };

const projectEnglish: Partial<Record<string, ProjectText>> = {
  "team-site": {
    title: "Team Trace website",
    summary: "Amir and Yaser’s shared website introduces team résumés, two practice storefronts and four technical articles.",
    problem: "Visitors need to find each member’s projects and articles, and reach that person’s résumé from any project or article. Filtered project results also need to be accessible through a shared link.",
    solution: "The website reads projects and articles from a shared list for each content type and connects them to résumés using member IDs. The project list supports search, developer and tag filters, with the filter state stored in the URL.",
    lessons: "Keeping filters in the URL means the same results appear after refreshing or opening the link in a new tab. On the Vercel preview, we tested direct page access separately from internal navigation to verify page refreshes as well.",
    coverAlt: "Screenshot of the Team Trace homepage with previews of both storefronts",
  },
  "shop-a": {
    title: "Nardone supermarket",
    summary: "Nardone is an online grocery store with product categories, search and a shopping cart.",
    problem: "Customers need to find the product they want, see its price and details, and continue shopping after reopening the page.",
    solution: "Customers can browse by category, search for products and add them to the cart. The cart is saved in the browser so it remains available after closing and reopening the page. On mobile, the header is more compact and the cart icon displays the item count.",
    lessons: "Docker makes it possible to run the store locally, and GitHub Actions automates the build and deployment process on Vercel.",
    coverAlt: "The actual Nardone homepage with a search bar, categories and a fresh fruit banner",
  },
  "shop-b": {
    title: "Convention store",
    summary: "Convention is a Persian-language store for searching products, browsing categories and placing practice orders.",
    problem: "Shoppers need to find products in the catalog, compare prices and return to their cart after reopening the store.",
    solution: "Customers can find products by category and search term, sort by price and view product details. The cart is saved in the browser, and order placement is for practice.",
    lessons: "The store always reads the catalog from the /api/ path. Configuring the destination for that path in each environment allows the same code to run locally, in Docker and on Vercel.",
    coverAlt: "The actual Convention homepage with product search, a category menu and an introduction to the store",
  },
};

type PostText = Pick<Post, "title" | "summary" | "body">;

const postEnglish: Partial<Record<string, PostText>> = {
  "note-a": {
    title: "How does the website’s mobile menu work?",
    summary: "How we opened the mobile menu over the introduction and tested keyboard navigation.",
    body: `The homepage has four links to Home, Team, Projects and Blog. On desktop, these links appear at the top of the page. On mobile, we placed them in a collapsible menu so the header takes up less space.

In the first version, opening the menu pushed the introduction down. I suggested opening the menu over the introduction so the heading and other content would stay in place. After this change, opening and closing the menu no longer shifts the page.

Using the menu with a keyboard is straightforward. Tab takes us to the Menu button, and Enter or Space opens it. We can then use Tab to move between links. Pressing Escape closes the menu and returns focus to the button, so we know where to continue navigating.

Codex helped write the code and run the initial tests. I tested the revised version at 200% zoom. The menu opened over the introduction, the heading stayed in place, and the focus outline returned to the Menu button after pressing Escape.

To try this behavior, open the page in a mobile view and use only the keyboard to open and close the menu once.`,
  },
  "shared-resume-template": {
    title: "How did we build one template for two résumés?",
    summary: "How a shared template displays each member’s information, projects, articles and résumé file separately.",
    body: `Each team member has a résumé page on the website. We built a shared template for both pages that displays the name, introduction, skills, projects, articles and résumé download button. This way, if we want to move the download button or reorder sections, we only need to change the template once.

Every member has a separate address. In the sample version, the first member’s address is /team/member-a and the second is /team/member-b. When either address opens, the application finds the corresponding member and passes their information to the template. As a result, both pages have the same appearance, while the content comes from the relevant member’s data.

We also use member IDs to display projects and articles. A project can have multiple developers and appear on all their résumé pages. Each article has its own author and appears on that person’s résumé. If a member’s display name changes, these relationships remain intact because they are based on IDs.

I decided to start with temporary information so we could see both complete pages. Codex helped create the template and prepare two sample PDF files. During browser testing, we opened both pages, checked project and article links, and verified that each download button retrieved the correct member’s file.

To see the result, open both résumés from the member list and compare the articles section or download button. The template implementation and test results are recorded in GitHub PR #9.`,
  },
  "note-b": {
    title: "Why did we put the project filter state in the URL?",
    summary: "How URL parameters preserve filter results across refreshes, sharing and browser history.",
    body: `In the team project list, visitors can search for a phrase in titles and summaries while selecting a developer and a tag. We stored these selections in three URL parameters: q is the search query, member is the member’s slug, and tag is the project tag. By copying the same address, another person can see the same filtered list in their own tab.

The page reads all three parameters from the router and fills the form controls and cards using those values. Text in the search field remains a draft until Enter or the Apply button is used. Leading and trailing spaces are trimmed on submission. Latin-letter searches are case-insensitive. Selecting a developer or tag takes effect immediately, while clearing filters removes the parameters from the address.

In the sample data, combining the search term “فروشگاه” (store), the first member and the react tag shows only store A. In the browser test, changing the developer to the second member replaced it with store B. Back restored both the developer selection and the result card to A. Forward showed selection B again. Each committed change creates a browser history entry, so returning to an earlier URL restores the form and results together.

We opened the same filtered address directly on the Vercel preview of commit 2072e4c and refreshed it. The query, developer and tag remained in the form, and only store A appeared. The address itself is therefore part of the test description, allowing a teammate to reproduce the result without manually recreating the selections.`,
  },
  "vercel-preview-deep-links": {
    title: "How did we test direct project URLs on Vercel?",
    summary: "Testing direct navigation, refreshes and PDF responses on the preview of a specific commit.",
    body: `The store B project card links to /projects/shop-b. When someone enters this address in a new tab, the first request reaches the host. The host must return the website entry file so the application loads, the router reads the address, and the correct project details appear. Refreshing the page follows the same process.

In vercel.json, we defined an internal rewrite to index.html for application URLs. The original address stays in the browser, and the router uses it to select the page. Asset, image, résumé and PDF request paths remain outside that rule. As a result, an existing file returns its own content, while a missing PDF request can return HTTP 404.

We performed the test on the preview of commit 2072e4c and matched the commit identifier in Vercel. In Chrome, we directly opened store B, article B and both member profiles. Each time, we read the heading, refreshed the page and confirmed that the same heading appeared again. We also refreshed the filtered project URL, and the form still showed the search term “فروشگاه” (store), the first member and the react tag.

We downloaded each member’s sample résumé using the link in their profile. Both files returned application/pdf responses, and the name on each page matched the profile. A request to /resumes/missing.pdf then returned 404. To reproduce the test, a teammate can check the page heading after refresh and the PDF request status in the browser’s Network tab on the same preview. Recording the preview URL and commit alongside the result identifies exactly which build both teammates tested.`,
  },
};

export function localizeTeam(language: Language) {
  return language === "en" ? { ...team, ...teamEnglish } : team;
}

export function localizeMember(member: Member, language: Language): Member {
  const translation = language === "en" ? memberEnglish[member.id] : undefined;
  return translation ? { ...member, ...translation } : member;
}

export function localizeProject(project: Project, language: Language): Project {
  const translation = language === "en" ? projectEnglish[project.id] : undefined;
  if (!translation) return project;
  const { coverAlt, ...fields } = translation;
  return { ...project, ...fields, cover: project.cover ? { ...project.cover, alt: coverAlt } : null };
}

export function localizePost(post: Post, language: Language): Post {
  const translation = language === "en" ? postEnglish[post.slug] : undefined;
  return translation ? { ...post, ...translation } : post;
}
