import Image from "next/image";
import Link from "next/link";

import GenerEdited from "@/app/assets/gener_edited.jpg";
import SampleImage from "@/app/assets/gener_logo.png";
import {
  getArtworks,
  getExperiencePage,
  getProfile,
  getProjects,
} from "@/lib/public-data";
import { routes } from "./constants";
import { SkillsPanel, Timeline } from "./components/experience-sections";

const pill = "rounded-full px-6 py-3 text-sm font-semibold transition";
const solidPill = `${pill} bg-linear-to-tl from-dark-red to-light-red text-stone-950 shadow-lg shadow-dark-red/40 hover:brightness-110`;
const outlinePill = `${pill} border border-stone-700 text-stone-50 hover:border-light-red`;
const card =
  "group overflow-hidden rounded-3xl border border-stone-700/70 bg-stone-900 transition duration-300 hover:border-light-red/60 hover:shadow-2xl hover:shadow-dark-red/20 motion-safe:hover:-translate-y-1";
const zoom =
  "object-cover transition duration-500 motion-safe:group-hover:scale-105";

const SectionHeading = ({ eyebrow, title, color, href, linkText }) => (
  <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
        {eyebrow}
      </p>
      <h2 className={`text-4xl md:text-5xl font-mono font-semibold ${color}`}>
        {title}
      </h2>
    </div>
    <Link href={href} className={outlinePill}>
      {linkText} →
    </Link>
  </div>
);

const EmptyState = ({ text }) => (
  <p className="rounded-3xl border border-dashed border-stone-700 p-12 text-center text-stone-400">
    {text}
  </p>
);

const ArtworkListItem = ({ artwork }) => {
  const otherDetails = [
    ...(artwork.medium ?? []),
    ...(artwork.tools ?? []),
  ].join(" • ");

  return (
    <article className={`${card} relative aspect-4/5`}>
      <Image
        loading="eager"
        src={artwork.image ?? SampleImage}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className={zoom}
        alt={artwork.title}
      />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-stone-950 via-stone-950/80 to-transparent p-6 pt-24 space-y-1">
        {artwork.type && (
          <p className="text-xs uppercase tracking-widest text-light-red">
            {artwork.type}
          </p>
        )}
        <h3 className="text-xl text-stone-50 font-semibold">{artwork.title}</h3>
        <p className="text-sm text-stone-300">{otherDetails}</p>
      </div>
    </article>
  );
};

const ProjectListItem = ({ project }) => {
  const details = [
    ["Problem", project.problem],
    ["Idea", project.idea],
    ["My role", project.myRole],
    ["Result", project.result],
  ];
  const links = [
    ["Live site", project.liveLink],
    ["GitHub", project.github],
  ];

  return (
    <article className={`${card} flex flex-col`}>
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={project.image ?? SampleImage}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          alt={project.title}
          className={zoom}
        />
        {project.status && (
          <span className="absolute left-4 top-4 rounded-full bg-stone-950/85 px-3 py-1 text-xs text-stone-50">
            {project.status}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl text-stone-50 font-semibold">{project.title}</h3>
        <div className="space-y-2">
          {details.map(
            ([label, value]) =>
              value && (
                <p key={label} className="text-sm text-stone-300">
                  <strong className="text-stone-50">{label}:</strong> {value}
                </p>
              ),
          )}
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {(project.techStack ?? []).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-stone-700 px-3 py-1 text-xs text-stone-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-6">
          {links.map(
            ([label, href]) =>
              href && (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-light-red hover:underline"
                >
                  {label} ↗
                </a>
              ),
          )}
        </div>
      </div>
    </article>
  );
};

const WorldCard = ({
  href,
  title,
  titleFont,
  description,
  cta,
  image,
  alt,
  tone,
  textColor,
}) => (
  <Link
    href={href}
    title={cta}
    className={`group flex flex-col gap-8 rounded-3xl p-8 md:p-12 transition duration-300 hover:shadow-2xl hover:shadow-dark-red/30 motion-safe:hover:-translate-y-1 ${tone} ${textColor}`}
  >
    <h2 className={`text-4xl md:text-5xl font-semibold ${titleFont}`}>
      {title}
    </h2>
    <div className="relative aspect-video overflow-hidden rounded-2xl">
      <Image
        src={image}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        alt={alt}
        className={zoom}
      />
    </div>
    <p className="text-lg">{description}</p>
    <span className="mt-auto font-semibold">
      {cta}{" "}
      <span className="inline-block transition motion-safe:group-hover:translate-x-2">
        →
      </span>
    </span>
  </Link>
);

export default async function Home() {
  const [
    profile,
    selectedArtwork,
    selectedProjects,
    { experiences, skills, education },
  ] = await Promise.all([
    getProfile(),
    getArtworks({ featured: true }),
    getProjects({ featured: true }),
    getExperiencePage(),
  ]);

  const headline =
    profile.headline ??
    "Artist and software developer. I draw it, then I build it.";
  // The first sentence is white; the rest gets the gradient
  const [firstSentence, ...rest] = headline.split(/(?<=\.)\s+/);

  const facts = [
    [
      "Looking for",
      profile.looking_for ??
        "Graphic Artist / Software Development / IT Support Job",
    ],
    ["Location", profile.location ?? "Muntinlupa, Metro Manila"],
    ["Current work", profile.current_work ?? "Freelance digital painting"],
    [
      "Core tools",
      profile.core_tools ??
        "Fire Alpaca, Adobe Photoshop, Laravel, React.js, Tailwind, C#",
    ],
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate flex flex-col-reverse items-center gap-16 lg:flex-row">
        <div
          aria-hidden="true"
          className="absolute -top-16 left-0 -z-10 size-72 md:size-96 rounded-full bg-dark-red/30 blur-3xl"
        />
        <div className="w-full min-w-0 flex-1 space-y-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-900 px-4 py-2 text-sm text-stone-300">
            <span className="size-2 rounded-full bg-light-red" />
            Open to opportunities
          </p>
          <h1 className="text-4xl sm:text-5xl xl:text-7xl leading-tight text-stone-50 font-mono font-semibold text-balance">
            {firstSentence}{" "}
            {rest.length > 0 && (
              <span className="bg-linear-to-r from-light-red to-stone-50 bg-clip-text text-transparent">
                {rest.join(" ")}
              </span>
            )}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-stone-300">
            {profile.intro ??
              "I'm Gener, based in Muntinlupa, Metro Manila. I work in graphic design, digital and traditional art, and web development."}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href={routes.ART_PAGE} className={solidPill}>
              View artwork
            </Link>
            <Link href={routes.DEVELOPMENT_PAGE} className={outlinePill}>
              View projects
            </Link>
            {profile.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className={outlinePill}
              >
                Résumé (PDF) ↓
              </a>
            )}
          </div>
        </div>
        <div className="rounded-full bg-linear-to-tl from-dark-red to-light-red p-1 shadow-2xl shadow-dark-red/50">
          <div className="relative size-64 xl:size-80 overflow-hidden rounded-full bg-stone-900">
            <Image
              src={profile.avatar ?? GenerEdited}
              fill
              sizes="320px"
              loading="eager"
              alt="Picture of Gener Castillon"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* My 2 Worlds */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <WorldCard
            href={routes.ART_PAGE}
            title="The Artist"
            titleFont="font-mono"
            description="Graphic design, digital illustration, traditional art"
            cta="View all artwork"
            image={profile.artCover ?? SampleImage}
            alt="Featured artwork"
            tone="bg-linear-to-br from-dark-red to-dark-red/60"
            textColor="text-stone-50"
          />
          <WorldCard
            href={routes.DEVELOPMENT_PAGE}
            title="The Developer"
            titleFont="font-sans"
            description="Websites and interactive projects with Laravel, Next.js, React.js and Tailwind"
            cta="View all projects"
            image={profile.devCover ?? SampleImage}
            alt="Featured project"
            tone="bg-light-red"
            textColor="text-stone-950"
          />
        </div>

        {/* Extra Details */}
        <dl className="grid grid-cols-1 gap-8 rounded-3xl border border-stone-700/70 bg-stone-900 p-8 md:grid-cols-2 xl:grid-cols-4">
          {facts.map(([label, value]) => (
            <div
              key={label}
              className="space-y-2 border-l-2 border-light-red/60 pl-4"
            >
              <dt className="text-xs uppercase tracking-widest text-stone-400">
                {label}
              </dt>
              <dd className="text-base text-stone-50 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected Artwork */}
      <section>
        <SectionHeading
          eyebrow="The Artist"
          title="Selected artwork"
          color="text-dark-red"
          href={routes.ART_PAGE}
          linkText="All artwork"
        />
        {selectedArtwork.length === 0 ? (
          <EmptyState text="New artwork is coming soon." />
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {selectedArtwork.map((artwork) => (
              <ArtworkListItem key={artwork.id} artwork={artwork} />
            ))}
          </div>
        )}
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-stone-700 to-transparent" />

      {/* Selected Projects */}
      <section>
        <SectionHeading
          eyebrow="The Developer"
          title="Selected projects"
          color="text-light-red"
          href={routes.DEVELOPMENT_PAGE}
          linkText="All projects"
        />
        {selectedProjects.length === 0 ? (
          <EmptyState text="New projects are coming soon." />
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {selectedProjects.map((project) => (
              <ProjectListItem key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-stone-700 to-transparent" />

      {/* Experience */}
      <section>
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          color="text-stone-50"
          href={routes.EXPERIENCE_PAGE}
          linkText="Full experience"
        />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Timeline experiences={experiences.slice(0, 2)} />
          </div>
          <SkillsPanel skills={skills} education={education} />
        </div>
      </section>
    </>
  );
}
