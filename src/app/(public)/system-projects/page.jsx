"use client";

import React, { useEffect, useState } from "react";
import SystemSkeletonLoading from "../components/system-skeleton-loading";

function SystemProjects() {
  const systems = [];

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timerId);
  }, []);

  return loading ? <SystemSkeletonLoading /> : <div></div>;
}

export default SystemProjects;
