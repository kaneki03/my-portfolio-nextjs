import Image from "next/image";
import Form from "next/form";

import SampleImage from "@/app/assets/gener_logo.png";
import { getProjects } from "@/lib/public-data";
import FilterBar from "../components/filter-bar";
import { routes } from "../constants";

export const metadata = {
  title: "Development | Gener Castillon",
  description: "Websites, web apps and games by Gener Castillon.",
};

const TYPES = ["Website", "Web app", "Desktop App", "Mobile App", "Game"];
const STATUSES = ["Planning", "In progress", "Completed"];

function matches(project, { type, year, status, q }) {
  const text = [
    project.title,
    project.type,
    project.year,
    project.status,
    project.problem,
    project.idea,
    project.myRole,
    project.result,
    ...(project.techStack ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return (
    (!type || project.type === type) &&
    (!year || String(project.year) === year) &&
    (!status || project.status === status) &&
    (!q || text.includes(q.toLowerCase()))
  );
}

function ProjectCard({ project }) {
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
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-stone-700/70 bg-stone-900 transition duration-300 hover:border-light-red/60 hover:shadow-2xl hover:shadow-dark-red/20 motion-safe:hover:-translate-y-1">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={project.image ?? SampleImage}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          alt={project.title}
          className="object-cover transition duration-500 motion-safe:group-hover:scale-105"
        />
        {project.status && (
          <span className="absolute left-4 top-4 rounded-full bg-stone-950/85 px-3 py-1 text-xs text-stone-50">
            {project.status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-light-red">
            {[project.type, project.year].filter(Boolean).join(" • ")}
          </p>
          <h2 className="text-xl font-semibold text-stone-50">
            {project.title}
          </h2>
        </div>

        <div className="space-y-2">
          {details.map(
            ([label, value]) =>
              value && (
                <p
                  key={label}
                  className="text-sm leading-relaxed text-stone-300"
                >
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

        <div className="flex flex-wrap gap-6">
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
}

export default async function DevelopmentPage({ searchParams }) {
  const params = await searchParams;
  const read = (key) => (typeof params[key] === "string" ? params[key] : "");
  const filters = {
    type: read("type"),
    year: read("year"),
    status: read("status"),
    q: read("q").trim(),
    sort: read("sort"),
  };

  const projects = await getProjects();
  const years = [
    ...new Set(projects.filter((p) => p.year).map((p) => String(p.year))),
  ]
    .sort()
    .reverse();

  const oldestFirst = filters.sort === "oldest";
  const results = projects
    .filter((p) => matches(p, filters))
    .sort((a, b) => {
      const difference = (b.year ?? 0) - (a.year ?? 0);
      return oldestFirst ? -difference : difference;
    });

  return (
    <div className="space-y-12">
      <header className="relative isolate space-y-4">
        <div
          aria-hidden="true"
          className="absolute -top-16 left-0 -z-10 size-72 rounded-full bg-dark-red/30 blur-3xl md:size-96"
        />
        <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
          The Developer
        </p>
        <h1 className="text-4xl font-sans font-semibold text-stone-50 sm:text-5xl xl:text-7xl">
          All{" "}
          <span className="bg-linear-to-r from-light-red to-stone-50 bg-clip-text text-transparent">
            projects
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-stone-300">
          Each project shows the problem, my role and the tools used.
        </p>
      </header>

      <section aria-label="Projects" className="space-y-8">
        <FilterBar
          basePath={routes.DEVELOPMENT_PAGE}
          filters={filters}
          placeholder="Search projects"
          shown={results.length}
          total={projects.length}
          tabs={{
            name: "type",
            options: ["", ...TYPES].map((value) => ({
              value,
              label: value || "All",
              count: projects.filter((p) =>
                matches(p, { ...filters, type: value }),
              ).length,
            })),
          }}
          selects={[
            {
              name: "year",
              label: "Year",
              options: [
                { value: "", label: "All years" },
                ...years.map((y) => ({ value: y, label: y })),
              ],
            },
            {
              name: "status",
              label: "Status",
              options: [
                { value: "", label: "All statuses" },
                ...STATUSES.map((s) => ({ value: s, label: s })),
              ],
            },
            {
              name: "sort",
              label: "Sort",
              options: [
                { value: "", label: "Newest first" },
                { value: "oldest", label: "Oldest first" },
              ],
            },
          ]}
        />

        {results.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-stone-700 p-12 text-center text-stone-400">
            {projects.length === 0
              ? "New projects are coming soon."
              : "Nothing matches these filters."}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {results.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
