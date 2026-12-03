"use client";

import { ArrowDownRight, Menu } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections } from "@/lib/site";

export function MobileNav() {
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
          {sections.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
              <ArrowDownRight aria-hidden="true" size={19} />
            </a>
          ))}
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
