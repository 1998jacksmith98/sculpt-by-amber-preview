"use server";

import { redirect } from "next/navigation";
import { endLibrarySession, startLibrarySession } from "@/lib/library-session";

export async function signInToLibrary(formData: FormData) {
  const signedIn = await startLibrarySession(formData.get("username"), formData.get("password"));
  redirect(signedIn ? "/library" : "/library?error=credentials");
}

export async function signOutOfLibrary() {
  await endLibrarySession();
  redirect("/library");
}
