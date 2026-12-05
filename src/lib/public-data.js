import { createPublicClient } from "./supabase/public";
import { mediaUrl } from "./supabase/media";

async function rows(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

const toArtwork = (a) => ({ ...a, image: mediaUrl(a.image_path) });
const toProject = (p) => ({
  ...p,
  image: mediaUrl(p.image_path),
  myRole: p.my_role,
  techStack: p.tech_stack,
  liveLink: p.live_link,
});
const toPost = (p) => ({ ...p, cover: mediaUrl(p.cover_path) });

export async function getProfile() {
  const p = await rows(createPublicClient().from("profile").select("*").eq("id", 1).single());
  return {
    ...p,
    avatar: mediaUrl(p.avatar_path),
    artCover: mediaUrl(p.art_cover_path),
    devCover: mediaUrl(p.dev_cover_path),
    workPhoto: mediaUrl(p.work_photo_path),
    resume: mediaUrl(p.resume_path),
  };
}

const published = (table) =>
  createPublicClient().from(table).select("*").eq("published", true).order("created_at", { ascending: false });

export async function getArtworks({ featured = false } = {}) {
  let q = published("artworks");
  if (featured) q = q.eq("featured", true).limit(3);
  return (await rows(q)).map(toArtwork);
}

export async function getProjects({ featured = false } = {}) {
  let q = published("projects");
  if (featured) q = q.eq("featured", true).limit(3);
  return (await rows(q)).map(toProject);
}

export async function getPosts() {
  return (await rows(published("posts"))).map(toPost);
}

export async function getPost(slug) {
  const data = await rows(published("posts").eq("slug", slug).maybeSingle());
  return data && toPost(data);
}

const ordered = (table) => rows(createPublicClient().from(table).select("*").order("sort_order"));

export async function getExperiencePage() {
  const [experiences, skills, education, certificates] = await Promise.all(
    ["experiences", "skills", "education", "certificates"].map(ordered)
  );
  return {
    experiences,
    skills,
    education,
    certificates: certificates.map((c) => ({ ...c, image: mediaUrl(c.image_path) })),
  };
}