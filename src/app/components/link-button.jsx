import Link from "next/link";
import React from "react";

function LinkButton({
  href = "#",
  title,
  isActive = false,
  style = "default",
  props,
}) {
  switch (style) {
    case "default":
      return (
        <Link
          {...props}
          href={href}
          title={title}
          aria-current={isActive ? "page" : undefined}
          className={`text-sm px-4 py-2 rounded-full ${isActive ? "font-semibold border border-light-red text-stone-50 bg-linear-to-tl from-dark-red/50 shadow-md shadow-dark-red/50" : "text-stone-50"}`}
        >
          {title}
        </Link>
      );
    case "filled":
      return (
        <Link
          {...props}
          href={href}
          title={title}
          aria-current={isActive ? "page" : undefined}
          className={`text-sm px-4 py-2 rounded-full ${isActive ? "font-semibold border border-light-red text-stone-950 bg-linear-to-tl from-dark-red to-light-red shadow-md shadow-dark-red/50" : "text-stone-50"}`}
        >
          {title}
        </Link>
      );
  }
}

export default LinkButton;
