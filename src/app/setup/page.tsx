"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { ViewTransition } from "react";
import StepperForm from "@/components/StepperForm/StepperForm";
import { Button } from "@/components/ui/Button";

export default function Setup() {
  const router = useRouter();

  return (
    <div className="flex min-h-[calc(100svh-56px)] items-center justify-center">
      <article className="flex flex-col bg-background p-4 rounded-3xl drop-shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <Button variant="quiet" onClick={() => router.push("/")}>
            <ChevronLeft size={16} />
            <span>{"Back"}</span>
          </Button>
        </div>
        <div>
          <StepperForm />
        </div>
      </article>
      <ViewTransition name="gradient" share={"expand"} default="none">
        <div className="absolute hidden -z-1 min-h-[calc(100svh-56px)] lg:block w-screen">
          <div className="animated-gradient absolute inset-0  w-full"></div>
        </div>
      </ViewTransition>
    </div>
  );
}
