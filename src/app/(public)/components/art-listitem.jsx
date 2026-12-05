"use client";

import React, { useState } from "react";

function ArtListItem({ data, ...props }) {
  const [hideFilters, setHideFilters] = useState(false);
  const imageSrc = data.image_url || data.image;

  return (
    <div
      className="relative isolate break-inside-avoid mb-2 overflow-hidden"
      {...props}
      onMouseEnter={() => setHideFilters(true)}
      onMouseLeave={() => setHideFilters(false)}
    >
      <img
        src={imageSrc}
        alt={data.title || "Artwork"}
        loading="eager"
        className={`w-full h-auto object-cover ${!hideFilters ? "grayscale" : ""}`}
      />
      {!hideFilters && (
        <>
          <div className="absolute inset-0 bg-light-brown mix-blend-multiply" />
          <div className="absolute inset-0 bg-stone-900/50 mix-blend-lighten" />
        </>
      )}
    </div>
  );
}

export default ArtListItem;