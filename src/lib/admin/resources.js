const text = (name, label, extra) => ({ name, label, type: "text", ...extra });
const area = (name, label, extra) => ({
  name,
  label,
  type: "textarea",
  ...extra,
});
const list = (name, label) => ({
  name,
  label,
  type: "list",
  hint: "Separate with commas",
});
const select = (name, label, options) => ({
  name,
  label,
  type: "select",
  options,
  required: true,
});
const number = (name, label) => ({ name, label, type: "number" });
const date = (name, label, extra) => ({ name, label, type: "date", ...extra });
const check = (name, label) => ({ name, label, type: "checkbox" });
const image = (name, label) => ({ name, label, type: "image" });
const url = (name, label) => ({ name, label, type: "url" });
const month = (name, label, extra) => ({
  name,
  label,
  type: "month",
  ...extra,
});
const order = {
  name: "sort_order",
  label: "Display order",
  type: "number",
  hint: "Lower numbers show first",
};

export const resources = {
  artworks: {
    label: "Artworks",
    singular: "artwork",
    titleField: "title",
    imageField: "image_path",
    subtitle: ["type", "year"],
    orderBy: ["created_at", false],
    fields: [
      text("title", "Title", { required: true }),
      select("type", "Type", ["Graphic", "Digital", "Traditional"]),
      number("year", "Year"),
      list("medium", "Medium"),
      list("tools", "Tools"),
      text("purpose", "Purpose"),
      image("image_path", "Image"),
      check("featured", "Show on home page"),
      check("published", "Published (visible to visitors)"),
    ],
  },
  projects: {
    label: "Projects",
    singular: "project",
    titleField: "title",
    imageField: "image_path",
    subtitle: ["type", "year", "status"],
    orderBy: ["created_at", false],
    fields: [
      text("title", "Title", { required: true }),
      select("type", "Type", ["Website", "Web app", "Desktop App", "Mobile App", "Game"]),
      number("year", "Year"),
      select("status", "Status", ["Planning", "In progress", "Completed"]),
      area("problem", "Problem"),
      area("idea", "Idea"),
      area("my_role", "My role"),
      area("result", "Result"),
      list("tech_stack", "Tech stack"),
      url("live_link", "Live link"),
      url("github", "GitHub link"),
      image("image_path", "Screenshot or concept art"),
      check("featured", "Show on home page"),
      check("published", "Published (visible to visitors)"),
    ],
  },
  posts: {
    label: "Blog posts",
    singular: "post",
    titleField: "title",
    imageField: "cover_path",
    subtitle: ["topic", "published_at"],
    orderBy: ["created_at", false],
    fields: [
      text("title", "Title", { required: true }),
      text("slug", "URL slug", {
        hint: "Leave empty to create it from the title",
      }),
      select("topic", "Topic", [
        "Art process",
        "Development log",
        "Career notes",
      ]),
      area("summary", "Summary"),
      area("content", "Content", { rows: 16 }),
      image("cover_path", "Cover image"),
      date("published_at", "Publish date", {
        hint: "Filled with today when you publish",
      }),
      check("published", "Published (visible to visitors)"),
    ],
  },
  experiences: {
    label: "Experience",
    singular: "job",
    titleField: "job_title",
    subtitle: ["company", "start_date"],
    orderBy: ["sort_order", true],
    fields: [
      text("job_title", "Job title", { required: true }),
      text("company", "Company"),
      month("start_date", "Start (month and year)", {
        hint: "Format: YYYY-MM, such as 2024-03",
      }),
      month("end_date", "End (month and year)", {
        hint: "Format: YYYY-MM. Leave empty if this is your current work",
      }),
      area("description", "Duties and achievements"),
      order,
    ],
  },
  skills: {
    label: "Skills",
    singular: "skill",
    titleField: "name",
    subtitle: ["category"],
    orderBy: ["sort_order", true],
    fields: [
      text("name", "Skill", { required: true }),
      select("category", "Category", [
        "Art and design",
        "Development",
        "IT support",
      ]),
      order,
    ],
  },
  education: {
    label: "Education",
    singular: "education",
    titleField: "course",
    subtitle: ["school", "year"],
    orderBy: ["sort_order", true],
    fields: [
      text("course", "Degree or course", { required: true }),
      text("school", "School"),
      number("year", "Year"),
      order,
    ],
  },
  certificates: {
    label: "Certificates",
    singular: "certificate",
    titleField: "title",
    imageField: "image_path",
    subtitle: ["issuer", "year"],
    orderBy: ["sort_order", true],
    fields: [
      text("title", "Title", { required: true }),
      text("issuer", "Issued by"),
      number("year", "Year"),
      image("image_path", "Image"),
      order,
    ],
  },
};

export const profileResource = {
  label: "Profile",
  singular: "profile",
  fields: [
    text("headline", "Headline"),
    area("intro", "Introduction"),
    text("location", "Location"),
    text("looking_for", "Looking for"),
    text("current_work", "Current work"),
    text("core_tools", "Core tools"),
    image("avatar_path", "Profile picture"),
    image("art_cover_path", "Home: The Artist image"),
    image("dev_cover_path", "Home: The Developer image"),
    image("work_photo_path", "Experience page photo"),
    { name: "resume_path", label: "Résumé (PDF)", type: "pdf" },
    { name: "email", label: "Email", type: "email" },
    text("phone", "Phone"),
    url("linkedin", "LinkedIn link"),
    url("github", "GitHub link"),
    url("facebook", "Facebook art page link"),
  ],
};

export const getResource = (key) =>
  Object.hasOwn(resources, key) ? resources[key] : null;
export const isFile = (field) => field.type === "image" || field.type === "pdf";
