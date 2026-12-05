import React from "react";

function Footer() {
  return (
    <footer id="contact-me" className="px-6 py-16 md:px-16 bg-stone-800 border-t border-stone-700">
      <h2 className="text-4xl md:text-6xl text-stone-50 mb-8 font-mono font-semibold">
        Need someone who can design and build?
      </h2>
      <div className="text-lg text-stone-50 font-semibold mb-8 break-words">
        Email:{" "}
        <a href="mailto:genercastillon@gmail.com" target="_blank">
          genercastillon@gmail.com
        </a>
      </div>

      <div className="text-sm text-stone-300 flex items-center gap-4">
        <a href="https://github.com/kaneki03" target="_blank">
          Github
        </a>
        •
        <a href="https://www.facebook.com/genercastillonart" target="_blank">
          Facebook Art Page
        </a>
      </div>
    </footer>
  );
}

export default Footer;
