import Image from "next/image";
import Link from "next/link";

import { FaInfoCircle } from "react-icons/fa";
import { FaFacebookF, FaGithub } from "react-icons/fa6";
import { MdOutlineMailOutline } from "react-icons/md";

import GenerPicture from "@/assets/gener_edited.jpg";
import GenerLogo from "@/assets/gener_logo.png";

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
      link: "https://www.facebook.com/generdcastillon",
    },
  ];

  return (
    <div className="w-screen h-screen flex flex-col p-8 space-y-4">
      <header className="flex justify-between items-center w-full">
        <div>
          <Link href={"/"}>
            <Image
              src={GenerLogo}
              alt="Gener Castillon Logo"
              height={50}
              width={50}
            />
          </Link>
        </div>
        <div className="space-x-4">
          <Link href={"#"} className="text-sm text-stone-900" title="Artworks">
            Artworks
          </Link>
          <Link
            href={"#"}
            className="text-sm text-stone-900"
            title="System Projects"
          >
            System Projects
          </Link>
        </div>
        <Link href={"#"} className="text-lg text-stone-900" title="About Me">
          <FaInfoCircle />
        </Link>
      </header>
      <main className="flex-1 min-h-0"></main>
      <footer className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="text-xs">
            &copy; 2026 Gener Castillon. All Rights Reserved.
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="blank"
                title={social.title}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <a href="mailto:genercastillon@gmail.com" title="Send an email" target="blank" className="flex gap-2 items-center"><MdOutlineMailOutline/><span className="text-xs">Send an email</span></a>
      </footer>
    </div>
  );
}
