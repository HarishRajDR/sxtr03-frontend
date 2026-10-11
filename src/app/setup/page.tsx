"use client";

import { ViewTransition } from "react";

export default function Setup() {
  return (
    <div className="flex min-h-[calc(100svh-56px)] items-center justify-center">
      <h1>{"Setup"}</h1>
      <ViewTransition name="gradient" share={"expand"} default="none">
        <div className="absolute hidden -z-1 min-h-[calc(100svh-56px)] lg:block w-screen">
          <div className="animated-gradient absolute inset-0  w-full"></div>
        </div>
      </ViewTransition>
    </div>
  );
}
