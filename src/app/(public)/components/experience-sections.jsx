const panel = "rounded-3xl border border-stone-700/70 bg-stone-900 p-6 md:p-8";
const CATEGORIES = ["Art and design", "Development", "IT support"];

// "2024-03-01" becomes "Mar 2024"
const formatDate = (value) =>
  value &&
  new Date(value).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function period({ start_date, end_date }) {
  if (!start_date) return formatDate(end_date) ?? null;
  return `${formatDate(start_date)} to ${formatDate(end_date) ?? "Present"}`;
}

export function Timeline({ experiences }) {
  if (experiences.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed border-stone-700 p-12 text-center text-stone-400">
        Work history is coming soon.
      </p>
    );
  }

  return (
    <ol className="ml-2 space-y-8 border-l border-stone-700 pl-6 md:pl-8">
      {experiences.map((job) => (
        <li key={job.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[31px] top-8 size-3 rounded-full bg-light-red ring-4 ring-stone-950 md:-left-[39px]"
          />
          <article className={`${panel} space-y-2 transition hover:border-light-red/60`}>
            {period(job) && (
              <p className="text-xs uppercase tracking-widest text-light-red">{period(job)}</p>
            )}
            <h3 className="text-xl font-semibold text-stone-50">{job.job_title}</h3>
            {job.company && <p className="text-sm text-stone-400">{job.company}</p>}
            {job.description && (
              <p className="whitespace-pre-line leading-relaxed text-stone-300">{job.description}</p>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}

export function SkillsPanel({ skills, education }) {
  return (
    <div className="space-y-8">
      <div className={`${panel} space-y-6`}>
        <h3 className="text-2xl font-mono font-semibold text-stone-50">Skills</h3>
        {skills.length === 0 && <p className="text-sm text-stone-400">Skills are coming soon.</p>}
        {CATEGORIES.map((category) => {
          const items = skills.filter((skill) => skill.category === category);
          if (items.length === 0) return null;

          return (
            <div key={category} className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-stone-400">{category}</h4>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li key={skill.id} className="rounded-full border border-stone-700 px-3 py-1 text-sm text-stone-300">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {education.length > 0 && (
        <div className={`${panel} space-y-4`}>
          <h3 className="text-2xl font-mono font-semibold text-stone-50">Education</h3>
          {education.map((item) => (
            <div key={item.id} className="border-l-2 border-light-red/60 pl-4">
              <p className="font-semibold text-stone-50">{item.course}</p>
              <p className="text-sm text-stone-400">
                {[item.school, item.year].filter(Boolean).join(" • ")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}