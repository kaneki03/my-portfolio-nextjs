import Image from "next/image";

import { FaFacebookF, FaGithub } from "react-icons/fa6";
import { MdOutlineMailOutline } from "react-icons/md";

import GenerEdited from "@/app/assets/gener_edited.jpg";

export default function Home() {
  const socialLinks = [
    {
      icon: <FaFacebookF />,
      title: "Facebook",
      link: "https://www.facebook.com/generdcastillon",
    },
    {
      icon: <FaGithub />,
      title: "Github",
      link: "https://github.com/kaneki03",
    },
  ];

  const experience = [
    {
      year: "August 2026 - October 2026",
      title:
        "IT Support Specialist | AM Group Kitchen Equipment & Supplies, Inc.",
      description:
        "Developed in-house software solutions that streamlined company processes, making daily operations faster and more convenient. Handled IT support tickets for computer and equipment issues, and assisted users with setups such as screen sharing and other technical needs.",
      tools: ["Laravel", "Postgre SQL", "Claude AI", "Laravel Herd", "Tailscale"],
    },
    {
      year: "June 2026 - August 2026",
      title: "Graphic Artist | Philippines Dong Yun Plate-Making Corporation",
      description:
        "Created and prepared artwork for rotogravure printing, including color calibration and proofing to accurately match client-approved references. Prepared and manuscripting order sheets with complete and accurate production details.",
      tools: ["Adobe Photoshop", "Adobe Illustrator"],
    },
    {
      year: "February 2026 - March 2026",
      title: "Website Developer Intern | Lyceum of Alabang",
      description:
        "Developed and implemented web application to easily manage and publish research journals for SHINE Research Journals.",
      tools: ["Laravel", "MySQL"],
    },
    {
      year: "May 2025 - July 2025",
      title: "Software Developer Intern | PixelShots Photography Services",
      description:
        "Developed and implemented computer software solutions to optimize photography business workflows.",
      tools: ["Laravel", "WinForm C#", "MySQL"],
    },
    {
      year: "March 2023 - April 2025",
      title:
        "Student Assistant | Lyceum of Alabang, Human Resources and Development",
      description:
        "Assisted with HR and clerical tasks, including maintaining employee records and preparing HR documents. Organized confidential files and ensured accurate record-keeping for employee and recruitment documents.",
      tools: [],
    },
    {
      year: "August 2021 - March 2023",
      title: "Student Assistant | Lyceum of Alabang, Technology Department",
      description:
        "Assisted the Technology Department in creating graphics and digital marketing materials to promote TESDA offered courses. Collaborated with the marketing team to ensure accurate and engaging presentation of course offerings.",
      tools: ["Adobe Photoshop"],
    },
  ];

  return (
    <>
      {/* About Me */}
      <section className="flex bg-dark-brown">
        <div className="flex-1 p-16">
          <p className=" text-light-brown mb-4">Hi, I'm Gener.</p>

          <h2 className="text-5xl text-stone-50 font-brand mb-6">
            I draw with pencils. I build with code.
          </h2>

          <div className="space-y-4 text-light-brown">
            <p>
              I started with art: portraits, anime, anything that lets me play
              with light and shadow. Later I picked up software development and
              found that both ask for the same thing: noticing what's missing
              and fixing it.
            </p>

            <p>
              These days, I work as a freelance digital painter, bringing
              clients' ideas to life, from portraits to original illustrations.
              Each piece gets the same care: I keep refining until “almost
              right” becomes right.
            </p>

            <p>
              Before that, I spent time in print production doing color proofing
              and client artwork, which trained my eye for color.
            </p>

            <p>
              Off the clock, I'm out cycling, deep in a game or a good show, or
              spending time with the people I love. I'm grateful for the gifts
              God gave me, and I try to put them to good use.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 text-light-brown">
            <div>
              <p className="font-brand text-stone-50 mb-2 text-lg">
                With a pencil
              </p>
              <ul className="space-y-1">
                <li>Portraits</li>
                <li>Illustration</li>
                <li>Graphic design</li>
              </ul>
            </div>
            <div>
              <p className="font-brand text-stone-50 mb-2 text-lg">With code</p>
              <ul className="space-y-1">
                <li>WinForms C#</li>
                <li>Laravel</li>
                <li>Next.JS</li>
                <li>React Native</li>
                <li>Tailwind CSS</li>
                <li>MySQL</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-4 text-stone-600 mt-8">
            <a
              href="mailto:genercastillon@gmail.com"
              title="Send an email"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className=" bg-light-brown text-dark-brown flex gap-2 items-center px-2 py-1">
                <MdOutlineMailOutline className="text-lg" />
                <span>Send an email</span>
              </div>
            </a>
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                title={social.title}
              >
                <div className="rounded-full p-2 bg-light-brown text-dark-brown">
                  {social.icon}
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <Image
            src={GenerEdited}
            alt="A photo of Gener Castillon"
            className="h-full object-cover"
            loading="lazy"
          />
        </div>
      </section>
      {/* Experiences */}
      <section className="bg-white p-16">
        <h2 className="text-5xl text-light-brown font-brand mb-6">
          My Experience
        </h2>
        <div className="space-y-8">
          {experience.map((exp, i) => (
            <div key={i} className="flex gap-4">
              <div className="size-2 rounded-full bg-light-brown mt-2 shrink-0"></div>
              <div>
                <h5 className="text-dark-brown mb-2">{exp.year}</h5>
                <h3 className="font-brand text-lg text-dark-brown">
                  {exp.title}
                </h3>
                <p className="text-dark-brown">{exp.description}</p>
                {exp.tools.length > 0 && (
                  <div className="flex gap-2 flex-wrap mt-2">
                    {exp.tools.map((tool, i2) => (
                      <div
                        key={i2}
                        className="rounded-sm text-xs bg-light-brown text-stone-50 px-2 py-1"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
