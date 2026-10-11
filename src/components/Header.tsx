"use client";

import { CodeXml, Info } from "lucide-react";
import Image from "next/image";
import { TooltipTrigger } from "react-aria-components";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";

function Header() {
  return (
    <header className="px-9 flex items-center justify-between h-14 border-b border-b-zinc-900">
      <Image
        src={"/static/images/logo.svg"}
        alt={"Sector 03 logo"}
        width={145.45}
        height={16}
        loading="eager"
      />
      <div className="flex gap-1">
        <TooltipTrigger>
          <Button variant="quiet">
            <CodeXml size={16} />
          </Button>
          <Tooltip placement="bottom">{"Github"}</Tooltip>
        </TooltipTrigger>

        <TooltipTrigger>
          <Button variant="quiet">
            <Info size={16} />
          </Button>
          <Tooltip placement="bottom">{"More info"}</Tooltip>
        </TooltipTrigger>
      </div>
    </header>
  );
}

export default Header;
