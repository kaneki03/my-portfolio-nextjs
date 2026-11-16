import React from "react";

function SystemSkeletonLoading() {
  const heights = [
    "h-50",
    "h-50",
    "h-50",
    "h-50",
    "h-50",
    "h-50",
    "h-50",
    "h-50",
  ];
  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 animate-pulse p-4">
      {heights.map((h, i) => (
        <div key={i} className={`${h} bg-white/50 rounded-xl overflow-hidden`}>
            <div className="w-full h-30 bg-light-brown/50"></div>
            <div className="w-full h-20 p-4 space-y-2">
                <div className="w-full h-4 bg-light-brown/50"></div>
                <div className="w-[50%] h-4 bg-light-brown/50"></div>
            </div>
        </div>
      ))}
    </div>
  );
}

export default SystemSkeletonLoading;
