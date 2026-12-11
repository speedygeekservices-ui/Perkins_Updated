import React from "react";

export function SkipToMain() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-maroon focus:text-white focus:rounded-md focus:shadow-lg focus:font-bold"
    >
      Skip to main content
    </a>
  );
}
