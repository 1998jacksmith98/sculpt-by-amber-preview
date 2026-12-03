"use client";

import { ArrowDownRight, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function MobileNav({ sections }: { sections: ReadonlyArray<{ label: string; href: string }> }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button className="mobile-menu" variant="outline" size="icon" />}
        aria-label="Open menu"
      >
        <Menu aria-hidden="true" size={19} />
      </SheetTrigger>
      <SheetContent className="mobile-sheet">
        <SheetTitle className="eyebrow">Explore Sculpt by Amber</SheetTitle>
        <nav className="mobile-links" aria-label="Mobile">
          {sections.map(({ label, href }) => {
            const props = { href, onClick: () => setOpen(false) };
            const content = <>
              {label}
              <ArrowDownRight aria-hidden="true" size={19} />
            </>;

            return href.startsWith("#")
              ? <a key={href} {...props}>{content}</a>
              : <Link key={href} {...props} prefetch={false}>{content}</Link>;
          })}
        </nav>
        <a
          href="#contact"
          className={`${buttonVariants()} pill`}
          onClick={() => setOpen(false)}
        >
          Get in touch
          <ArrowDownRight aria-hidden="true" />
        </a>
      </SheetContent>
    </Sheet>
  );
}
