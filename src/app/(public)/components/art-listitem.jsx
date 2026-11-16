"use client";

import Image from "next/image";
import React, { useState } from "react";

function ArtListItem({ data, ...props }) {
  const [hideFilters, setHideFilters] = useState(false);

  return (
    <div
      className="relative isolate break-inside-avoid mb-2 overflow-hidden"
      {...props}
      onMouseEnter={() => setHideFilters(true)}
      onMouseLeave={() => setHideFilters(false)}
    >
      <Image
        src={data.image}
        alt={data.title}
        loading="eager"
        className={`${!hideFilters && "grayscale"}`}
      />
      {!hideFilters && (
        <>
          <div className="absolute inset-0 bg-light-brown mix-blend-multiply"/>
          <div className="absolute inset-0 bg-stone-900/50 mix-blend-lighten"/>
        </>
      )}
    </div>
  );
}

export default ArtListItem;
