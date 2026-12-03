import { createHash, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { publicSiteUrl } from "./seo";

const cookieName = "sculpt_library_demo";
const reviewer = "halfpenny";
const issuer = "sculpt-by-amber";
const audience = "library-preview";
const maxAge = 4 * 60 * 60;
const cookieOptions = {
  path: "/library",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
} as const;

function getDemoConfig() {
  const password = process.env.LIBRARY_DEMO_PASSWORD;
  const secret = process.env.LIBRARY_DEMO_SESSION_KEY?.trim();
  // Never carry the shared demo login over to the canonical launch site.
  if (publicSiteUrl || !password || !secret || !/^[a-f\d]{64}$/i.test(secret)) return;
  return { password, key: Buffer.from(secret, "hex") };
}

export function isLibraryDemoEnabled() {
  return Boolean(getDemoConfig());
}

export async function hasLibrarySession() {
  const config = getDemoConfig();
  if (!config) return false;

  const token = (await cookies()).get(cookieName)?.value;
  if (!token || token.length > 1024) return false;

  try {
    const { payload } = await jwtVerify(token, config.key, {
      algorithms: ["HS256"],
      issuer,
      audience,
      requiredClaims: ["sub", "exp"],
    });
    return payload.sub === reviewer;
  } catch {
    return false;
  }
}

export async function startLibrarySession(username: FormDataEntryValue | null, password: FormDataEntryValue | null) {
  const config = getDemoConfig();
  if (!config || typeof username !== "string" || typeof password !== "string" ||
      username.length > 64 || password.length > 128) return false;

  const digest = (value: string) => createHash("sha256").update(value).digest();
  const validPassword = timingSafeEqual(digest(password), digest(config.password));
  if (username.trim().toLowerCase() !== reviewer || !validPassword) return false;

  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(issuer)
    .setAudience(audience)
    .setSubject(reviewer)
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAge)
    .sign(config.key);

  (await cookies()).set(cookieName, token, { ...cookieOptions, maxAge });
  return true;
}

export async function endLibrarySession() {
  (await cookies()).set(cookieName, "", { ...cookieOptions, maxAge: 0 });
}
