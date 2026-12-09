"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const BackButton = () => {
  const pathname = usePathname();

  const isHome = pathname === "/" || pathname === "/index";
  if (isHome) return null;

  // Detail pages go back to their list page, everything else goes home.
  const section = ["projects", "writing"].find((s) => pathname.startsWith(`/${s}/`));
  const href = section ? `/${section}` : "/";
  const label = section ? `All ${section}` : "Back";

  return (
    <div className="px-4 sm:px-10 pt-4">
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="-ml-3 text-muted-foreground"
      >
        <Link href={href} aria-label={section ? `Back to all ${section}` : "Back to home"}>
          <ArrowLeft /> {label}
        </Link>
      </Button>
    </div>
  );
};

export default BackButton;
