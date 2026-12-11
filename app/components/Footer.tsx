import { Github, Linkedin, Mail } from "lucide-react";
import { CodeComment } from "./SectionParts";

const EMAIL = "andybanhab@gmail.com";
const LAST_UPDATED = "Dec 7, 2026";

const Footer = () => (
  <footer className="mt-12 py-8 flex flex-col items-center gap-3">
    <div className="flex items-center gap-6">
      <a
        href="https://github.com/AndyyBanh"
        aria-label="GitHub"
        className="text-muted-foreground transition hover:scale-120 hover:text-syn-function"
      >
        <Github size={22} />
      </a>
      <a
        href="https://www.linkedin.com/in/andy-banh-a643a0278/"
        aria-label="LinkedIn"
        className="text-muted-foreground transition hover:scale-120 hover:text-syn-function"
      >
        <Linkedin size={22} />
      </a>
      <a
        href={`mailto:${EMAIL}`}
        aria-label="Email"
        className="text-muted-foreground transition hover:scale-120 hover:text-syn-function"
      >
        <Mail size={22} />
      </a>
    </div>
    <a
      href={`mailto:${EMAIL}`}
      className="font-mono text-sm text-muted-foreground transition hover:text-syn-function"
    >
      {EMAIL}
    </a>
    <div className="flex flex-col items-center gap-1">
      <CodeComment className="text-sm">© 2026 Andy Banh. All rights reserved.</CodeComment>
      <CodeComment className="text-xs">Last updated {LAST_UPDATED}</CodeComment>
    </div>
  </footer>
);

export default Footer;
