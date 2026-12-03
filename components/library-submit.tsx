"use client";

import { ArrowRight, LoaderCircle, LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function LibrarySubmit({ signOut = false }: { signOut?: boolean }) {
  const { pending } = useFormStatus();
  const label = signOut ? "Sign out" : "Unlock library";
  const ActionIcon = signOut ? LogOut : ArrowRight;

  return (
    <Button
      className={`pill${signOut ? " library-exit" : " library-submit"}`}
      type="submit"
      variant={signOut ? "outline" : "default"}
      disabled={pending}
    >
      {pending ? (signOut ? "Signing out…" : "Signing in…") : label}
      {pending ? <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" /> : <ActionIcon aria-hidden="true" />}
    </Button>
  );
}
