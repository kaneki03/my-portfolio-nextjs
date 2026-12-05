import Image from "next/image";

import { getExperiencePage, getProfile } from "@/lib/public-data";
import { SkillsPanel, Timeline } from "../components/experience-sections";

export const metadata = {
  title: "Experience | Gener Castillon",
  description: "Work history, skills, education and certificates of Gener Castillon.",
};

export default async function ExperiencePage() {
  const [profile, { experiences, skills, education, certificates }] = await Promise.all([
    getProfile(),
    getExperiencePage(),
  ]);

  return (
    <div className="space-y-16">
      {/* Heading */}
      <header className="relative isolate space-y-4">
        <div
          aria-hidden="true"
          className="absolute -top-16 left-0 -z-10 size-72 rounded-full bg-dark-red/30 blur-3xl md:size-96"
        />
        <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Career</p>
        <h1 className="text-4xl font-mono font-semibold text-stone-50 sm:text-5xl xl:text-7xl">
          My{" "}
          <span className="bg-linear-to-r from-light-red to-stone-50 bg-clip-text text-transparent">
            experience
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-stone-300">
          Work history, skills, education and certificates.
        </p>
        {profile.resume && (
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full bg-linear-to-tl from-dark-red to-light-red px-6 py-3 text-sm font-semibold text-stone-950 shadow-lg shadow-dark-red/40 transition hover:brightness-110"
          >
            Résumé (PDF) ↓
          </a>
        )}
      </header>

      {/* Work history and skills */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <section className="space-y-8 lg:col-span-2">
          <h2 className="text-3xl font-mono font-semibold text-light-red">Work history</h2>
          <Timeline experiences={experiences} />
        </section>

        <aside className="space-y-8">
          {profile.workPhoto && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-stone-700/70">
              <Image
                src={profile.workPhoto}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                alt="Gener Castillon at work"
                className="object-cover"
              />
            </div>
          )}
          <SkillsPanel skills={skills} education={education} />
        </aside>
      </div>

      {/* Certificates */}
      {certificates.length > 0 && (
        <section className="space-y-8">
          <h2 className="text-3xl font-mono font-semibold text-light-red">Certificates</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <article key={certificate.id} className="overflow-hidden rounded-3xl border border-stone-700/70 bg-stone-900">
                {certificate.image && (
                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${certificate.title} full size`}
                    className="relative block aspect-[4/3] bg-stone-950"
                  >
                    <Image
                      src={certificate.image}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      alt={certificate.title}
                      className="object-contain"
                    />
                  </a>
                )}
                <div className="space-y-1 p-6">
                  <h3 className="font-semibold text-stone-50">{certificate.title}</h3>
                  <p className="text-sm text-stone-400">
                    {[certificate.issuer, certificate.year].filter(Boolean).join(" • ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}