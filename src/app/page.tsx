"use client";

import { ChevronsRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, ViewTransition } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { useDetails } from "@/components/DetailsProvider";
import { Button, button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";

export default function Home() {
  const router = useRouter();
  const { resetValues } = useDetails();

  useEffect(() => {
    resetValues();
  }, [resetValues]);

  return (
    <main className="grid min-h-[calc(100svh-56px)] lg:grid-cols-2">
      <div className="flex flex-col px-10 py-9 lg:px-15 justify-between">
        <div className="flex flex-col gap-3.5 mt-4">
          <h1 className="text-3xl font-bold lg:text-5xl">
            {"Every lap has a story worth telling."}
          </h1>
          <p className="lg:w-[80%]">
            {
              "Explore the numbers behind every lap with interactive telemetry, driver comparisons, and race data built for the curious."
            }
          </p>
          <div className="flex gap-3 mt-5">
            <Button onClick={() => router.push("/setup")}>
              <span>{"Start Tool"}</span>
              <ChevronsRight size={16} />
            </Button>
            <Link
              href="https://github.com/HarishRajDR/sxtr03-frontend"
              target="_blank"
              className={composeRenderProps(
                "no-underline",
                (className, renderProps) =>
                  button({ ...renderProps, variant: "secondary", className }),
              )}
            >
              <Image
                src={"/static/images/github.svg"}
                alt="GitHub logo"
                width={16}
                height={16}
              />
              <span>{"GitHub"}</span>
            </Link>
          </div>
        </div>
        <footer className="flex justify-between">
          <p className="text-xs text-neutral-500">
            {"Powered by "}
            <a
              className="underline hover:text-white"
              href="https://docs.fastf1.dev/"
              target="_blank"
              rel="noopener"
            >
              {"FastF1"}
            </a>
          </p>
          <p className="text-xs text-neutral-500">
            {"© 2026 "}
            <a
              className="underline hover:text-white"
              href="https://harishraj.in/"
              target="_blank"
              rel="noopener"
            >
              {"Harish Raj D R"}
            </a>
          </p>
        </footer>
      </div>
      <ViewTransition name="gradient" share={"expand"} default="none">
        <div className="relative hidden min-h-[calc(100svh-56px)] lg:block border-l border-l-zinc-900">
          <div className="mesh-gradient absolute inset-0 w-full"></div>
        </div>
      </ViewTransition>
    </main>
  );
}
