"use client";

import React, { useEffect, useState } from "react";
import ArtSkeletonLoading from "../components/art-skeleton-loading";
import ArtListItem from "../components/art-listitem";

function Artworks() {
  const artworks = [
  ];

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timerId);
  }, []);

  return loading ? (
    <ArtSkeletonLoading />
  ) : (
    <div className="sm:columns-2 md:columns-3 lg:columns-5 gap-2 p-4">
      {artworks.map((art, i) => (
        <ArtListItem key={i} data={art} />
      ))}
    </div>
  );
}

export default Artworks;
