import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PageLink = ({ href, label = "View page" }: { href: string; label?: string }) => (
  <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
    <Link href={href}>
      {label} <ArrowUpRight />
    </Link>
  </Button>
);

export default PageLink;
