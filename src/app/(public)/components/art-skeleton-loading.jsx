import React from "react";

function ArtSkeletonLoading() {
  const heights = ["h-70", "h-24", "h-30", "h-50", "h-60", "h-80", "h-35", "h-72"];
  return (
    <div className="w-full columns-2 md:columns-3 lg:columns-5 gap-2 animate-pulse p-4">
      {heights.map((h, i) => (
        <div
          key={i}
          className={`break-inside-avoid rounded-xl ${h} bg-light-brown/50 mb-2`}
        />
      ))}
    </div>
  );
}

export default ArtSkeletonLoading;
