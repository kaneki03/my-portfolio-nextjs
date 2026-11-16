"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import GenerLogo from "@/app/assets/gener_logo.png";
import GenerLogoText from "@/app/assets/gener_logo_text.png";

function Header() {
  const pages = [
    {
      title: "Home",
      link: "/",
    },
    {
      title: "Artworks",
      link: "/artworks",
    },
    {
      title: "System Projects",
      link: "/system-projects",
    },
  ];

  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="flex justify-between items-center inset-x-0 bg-stone-50 sticky top-0 p-4">
      <Link href={"/"}>
        <div className="flex items-center gap-2">
          <Image
            src={GenerLogo}
            alt="Gener Castillon Logo"
            loading="eager"
            height={50}
            width={50}
          />
          <Image
            src={GenerLogoText}
            alt="Gener Castillon Logo"
            loading="eager"
            height={40}
          />
        </div>
      </Link>
      <div className="flex items-center gap-4">
        {pages.map((page, i) => (
          <Link
            key={i}
            href={page.link}
            aria-current={isActive(page.link) ? "page" : undefined}
            className={`font-brand text-lg ${isActive(page.link) ? "text-dark-brown" : "text-light-brown"}`}
            title={page.title}
          >
            {page.title}
          </Link>
        ))}
      </div>
    </header>
  );
}

export default Header;
