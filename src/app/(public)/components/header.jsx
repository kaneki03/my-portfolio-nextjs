"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import GenerLogoText from "@/app/assets/gener_logo_text.png";
import GenerLogo from  "@/app/assets/gener_logo.png";
import LinkButton from "@/app/components/link-button";
import { routes } from "../constants";

const pages = [
  { title: "Art", link: routes.ART_PAGE },
  { title: "Development", link: routes.DEVELOPMENT_PAGE },
  { title: "Experience", link: routes.EXPERIENCE_PAGE },
];

const iconButton =
  "flex size-11 cursor-pointer items-center justify-center rounded-full border border-stone-700 text-stone-50 hover:border-light-red";

function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuButton = useRef(null);
  const closeButton = useRef(null);

  // Close the sidebar when the page changes, including with the Back button
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const opener = menuButton.current;
    const desktop = window.matchMedia("(min-width: 768px)");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = (e) => e.matches && setOpen(false);

    document.body.style.overflow = "hidden"; // stop the page scrolling behind
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    closeButton.current.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      opener.focus({ preventScroll: true });
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-stone-950">
      <div className="flex items-center justify-between gap-4 px-6 py-4 md:px-16">
        {/* Home */}
        <Link href={routes.HOME_PAGE}>
          <Image src={GenerLogo} alt="Gener Castillon, home" loading="eager" className="h-10 w-auto" />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Main" className="flex items-center">
            {pages.map((page) => (
              <LinkButton
                key={page.link}
                href={page.link}
                isActive={isActive(page.link)}
                title={page.title}
                style="default"
              />
            ))}
          </nav>
          <LinkButton href="#contact-me" title="Contact me" isActive style="filled" />
        </div>

        {/* Hamburger */}
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`${iconButton} md:hidden`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* Dark background behind the sidebar */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        id="mobile-menu"
        aria-label="Menu"
        inert={!open}
        className={`fixed right-0 top-0 flex h-dvh w-72 max-w-[85vw] flex-col gap-8 overflow-y-auto border-l border-stone-700 bg-stone-900 p-6 transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400">Menu</span>
          <button ref={closeButton} type="button" onClick={close} aria-label="Close menu" className={iconButton}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {[{ title: "Home", link: routes.HOME_PAGE }, ...pages].map((page) => {
            const active = isActive(page.link);
            return (
              <Link
                key={page.link}
                href={page.link}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`rounded-2xl border px-4 py-3 text-base transition ${
                  active
                    ? "border-light-red bg-linear-to-tl from-dark-red/50 font-semibold text-stone-50"
                    : "border-transparent text-stone-300 hover:bg-stone-800"
                }`}
              >
                {page.title}
              </Link>
            );
          })}
        </nav>

        <a
          href="#contact-me"
          onClick={close}
          className="mt-auto rounded-full bg-linear-to-tl from-dark-red to-light-red px-6 py-3 text-center text-sm font-semibold text-stone-950"
        >
          Contact me
        </a>
      </aside>
    </header>
  );
}

export default Header;