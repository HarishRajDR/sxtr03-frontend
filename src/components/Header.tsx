"use client";

import { CodeXml, Flag, Info, Server } from "lucide-react";
import Image from "next/image";
import { TooltipTrigger } from "react-aria-components";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { DialogTrigger } from "react-aria-components/Modal";
import { twMerge } from "tailwind-merge";
import { Button, button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import { Dialog, Heading } from "./ui/Dialog";
import { Link } from "./ui/Link";
import { Modal } from "./ui/Modal";
import { Separator } from "./ui/Separator";

const VERSION = process.env.NEXT_PUBLIC_APP_VERSION;
const VERSION_REGEX = /^\d+\.\d+\.\d+(?:-(alpha|beta)(?:\.\d+)?)?$/;

function Header() {
  const credits = [
    {
      author: "theOehrly",
      subTitle: "FastF1",
      link: "https://github.com/theOehrly",
    },
    {
      author: "jolpica",
      subTitle: "jolpica-f1",
      link: "https://github.com/jolpica",
    },
  ];

  const FRONTEND_REPO_LINK = "https://github.com/HarishRajDR/sxtr03-frontend";
  const BACKEND_REPO_LINK = "https://github.com/HarishRajDR/sxtr03-backend";

  const links = [
    {
      name: "Frontend",
      link: FRONTEND_REPO_LINK,
      icon: CodeXml,
    },
    {
      name: "Backend",
      link: BACKEND_REPO_LINK,
      icon: Server,
    },
    {
      name: "Report an Issue",
      link: `${FRONTEND_REPO_LINK}/issues`,
      icon: Flag,
    },
  ];

  const getVersionBadgeText = () => {
    if (VERSION) {
      const match = VERSION.match(VERSION_REGEX);
      if (!match) return;

      const text = (match[1] as "alpha" | "beta" | undefined) ?? "stable";

      const textStylesCommon =
        "px-2 text-xs text-black font-bold text-center rounded-full";

      switch (text) {
        case "alpha":
          return (
            <p className={twMerge(textStylesCommon, "bg-fuchsia-500")}>
              {"alpha"}
            </p>
          );

        case "beta":
          return (
            <p className={twMerge(textStylesCommon, "bg-indigo-500")}>
              {"beta"}
            </p>
          );
      }
    }
  };

  return (
    <header className="px-9 flex items-center justify-between h-14 border-b border-b-zinc-900">
      <div className="flex gap-2">
        <Image
          src={"/static/images/logo.svg"}
          alt={"Sector 03 logo"}
          width={145}
          height={16}
          loading="eager"
        />
        {getVersionBadgeText()}
      </div>
      <div className="flex gap-1">
        <TooltipTrigger>
          <Link
            href={FRONTEND_REPO_LINK}
            target="_blank"
            aria-label="Source Code"
            className={composeRenderProps("", (className, renderProps) =>
              button({ ...renderProps, variant: "quiet", className }),
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="size-4"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M10.418 2.489c.9-1.196 2.382-1.724 3.154-1.391.852.367 1.539 2.08 1.054 3.702a4 4 0 0 1-2.616 5.559c.309.471.49 1.035.49 1.641v2.25a.75.75 0 0 1-1.5 0V12a1.5 1.5 0 0 0-3 0v2.25a.75.75 0 0 1-1.5 0v-.75h-.876a2.626 2.626 0 0 1-2.625-2.625c0-.621-.504-1.125-1.125-1.125h-.125a.75.75 0 0 1 0-1.5h.125a2.625 2.625 0 0 1 2.625 2.625c0 .621.504 1.125 1.125 1.125H6.5c0-.606.18-1.17.488-1.641A4 4 0 0 1 4.373 4.8c-.484-1.623.202-3.335 1.054-3.702.772-.333 2.254.195 3.155 1.39zm2.549.02a1.4 1.4 0 0 0-.35.098 2.5 2.5 0 0 0-1 .784l-.451.598H7.834l-.45-.598a2.5 2.5 0 0 0-1.001-.784 1.4 1.4 0 0 0-.352-.099c-.063.088-.14.231-.204.429a2.5 2.5 0 0 0-.016 1.434l.163.546-.242.517c-.13.279-.21.586-.228.913l-.004.142a2.5 2.5 0 0 0 2.5 2.5h3a2.5 2.5 0 0 0 2.267-3.555l-.242-.517.163-.547a2.5 2.5 0 0 0-.016-1.433 1.6 1.6 0 0 0-.205-.429"
                clipRule="evenodd"
              />
            </svg>
          </Link>
          <Tooltip placement="bottom">{"Github"}</Tooltip>
        </TooltipTrigger>

        <DialogTrigger>
          <TooltipTrigger>
            <Button variant="quiet" aria-label="More Info about Sector 03">
              <Info size={16} />
            </Button>
            <Tooltip placement="bottom">{"More info"}</Tooltip>
          </TooltipTrigger>
          <Modal isDismissable>
            <Dialog>
              <div className="flex justify-between items-center">
                <Heading
                  slot="title"
                  className="text-2xl font-bold text-yellow-500 mb-2"
                >
                  {"Hello There!"}
                </Heading>
                <p className="text-black bg-yellow-500 font-bold px-2 rounded-full">
                  {`v${VERSION}`}
                </p>
              </div>
              <p>
                {
                  "Explore Formula 1 telemetry, compare laps and see what goes into a fast one. SXTR//03 is a small project, still in progress."
                }
              </p>
              <Separator className="my-5" />
              <div>
                <h2 className="uppercase font-mono text-sm mb-2">
                  {"links to repositories"}
                </h2>
                <div className="flex gap-2">
                  {links.map((item) => {
                    return (
                      <Link
                        className="flex-1 flex items-center justify-center gap-3 bg-neutral-900 hover:bg-neutral-700 p-3 rounded-2xl no-underline"
                        variant="secondary"
                        key={item.name}
                        href={item.link}
                        target="_blank"
                      >
                        <item.icon size={20} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <Separator className="my-5" />
              <div>
                <h2 className="uppercase font-mono text-sm mb-2">
                  {"credits"}
                </h2>
                <div className="flex gap-2">
                  {credits.map((item) => (
                    <Link
                      className="flex-1 flex gap-3 bg-neutral-900 hover:bg-neutral-700 p-3 rounded-2xl no-underline"
                      variant="secondary"
                      key={item.author}
                      href={item.link}
                      target="_blank"
                    >
                      <Image
                        src={`${item.link}.png`}
                        width={24}
                        height={24}
                        alt={`Github profile picture of ${item.author}`}
                        className="rounded-full w-auto h-auto"
                      />
                      <div className="flex flex-col">
                        <span>{item.author}</span>
                        <span className="text-sm">{item.subTitle}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              <Separator className="my-5" />
              <div>
                <h2 className="uppercase font-mono text-sm mb-2">{"Notice"}</h2>
                <p className="italic text-sm">
                  {
                    "SXTR//03 is an unofficial, independent project and is not associated with, endorsed by, or affiliated with Formula 1, Formula One Management, the FIA, or any of their subsidiaries or associated companies. F1, FORMULA ONE, FORMULA 1, FIA FORMULA ONE WORLD CHAMPIONSHIP, GRAND PRIX, and related marks are trademarks of Formula One Licensing B.V."
                  }
                </p>
              </div>
            </Dialog>
          </Modal>
        </DialogTrigger>
      </div>
    </header>
  );
}

export default Header;
