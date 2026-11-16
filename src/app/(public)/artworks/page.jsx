"use client";

import React, { useEffect, useState } from "react";
import ArtSkeletonLoading from "../components/art-skeleton-loading";
import ArtListItem from "../components/art-listitem";

import art1 from "@/app/assets/art1.jpg";
import art2 from "@/app/assets/art2.jpg";
import art3 from "@/app/assets/art3.jpg";

function Artworks() {
  const artworks = [
    {
      title: "Art 1",
      description: "This is a sample artwork.",
      year: 2026,
      image: art1,
    },
    {
      title: "Art 2",
      description: "This is a sample artwork.",
      year: 2026,
      image: art2,
    },
    {
      title: "Art 3",
      description: "This is a sample artwork.",
      year: 2026,
      image: art3,
    },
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
