import { ArrowLeft, ArrowUpRight, CirclePlay, LockKeyhole, Play } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LibrarySubmit } from "@/components/library-submit";
import { Input } from "@/components/ui/input";
import { Wordmark } from "@/components/wordmark";
import { clipPoster, clips, getClip, type LibraryClip } from "@/lib/library-clips";
import { hasLibrarySession, isLibraryDemoEnabled } from "@/lib/library-session";
import { signInToLibrary, signOutOfLibrary } from "./actions";

export const metadata: Metadata = {
  title: "The Online Studio | Sculpt by Amber",
  description: "A preview of Amber Warne’s on-demand Pilates video library.",
  robots: { index: false, follow: false },
};

function LibraryHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="site-header library-header">
      <div className="wrap">
        <Wordmark home />
        {signedIn ? (
          <form action={signOutOfLibrary}><LibrarySubmit signOut /></form>
        ) : (
          <Link className="text-link" href="/">
            <ArrowLeft aria-hidden="true" size={16} /> Back to site
          </Link>
        )}
      </div>
    </header>
  );
}

function LibrarySignIn({ invalid }: { invalid: boolean }) {
  return (
    <div className="wrap library-gate">
      <figure className="gate-cover">
        <Image
          src="/images/library/reformer-sign-in.webp"
          alt="Amber Warne kneels on a Pilates reformer, holding a dumbbell and a strap"
          fill
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 44vw, 570px"
          preload
        />
        <figcaption className="gate-cover-label">
          <span className="eyebrow">Sculpt by Amber</span>
          <span>Make time<br />to <em>move.</em></span>
        </figcaption>
      </figure>

      <section className="gate-panel" aria-labelledby="gate-title">
        <p className="eyebrow library-kicker"><LockKeyhole aria-hidden="true" size={15} /> Member sign-in</p>
        <h1 id="gate-title">Your online <em>studio.</em></h1>
        <p className="library-intro">Sign in to browse Amber’s Pilates videos and see how the on-demand library works.</p>
        <form action={signInToLibrary} className="gate-form">
          {invalid && <p className="gate-error" id="gate-error" role="alert">That username or password wasn’t recognised. Please try again.</p>}
          <label htmlFor="library-username">Username</label>
          <Input id="library-username" name="username" type="text" autoComplete="username"
            autoCapitalize="none" spellCheck={false} required maxLength={64}
            aria-describedby={invalid ? "gate-error" : undefined} aria-invalid={invalid || undefined} />
          <label htmlFor="library-password">Password</label>
          <Input id="library-password" name="password" type="password" autoComplete="current-password"
            required maxLength={128}
            aria-describedby={invalid ? "gate-error" : undefined} aria-invalid={invalid || undefined} />
          <LibrarySubmit />
        </form>
        <p className="gate-footnote">Preview access only. No account or payment needed.</p>
      </section>
    </div>
  );
}

function LibraryCollection({ active }: { active: LibraryClip }) {
  return (
    <div className="wrap library-collection">
      <div className="collection-intro">
        <p className="eyebrow library-kicker"><CirclePlay aria-hidden="true" size={17} /> The online studio</p>
        <h1>The movement <em>library.</em></h1>
        <p className="library-intro">Three short studio clips to show how members could browse and watch Amber’s on-demand classes.</p>
      </div>

      <div className="collection-grid">
        <section className="library-player" id="player" aria-labelledby="player-title">
          <div className="clip-video">
            <div
              className="clip-video-backdrop"
              style={{ backgroundImage: `url("${clipPoster(active)}")` }}
              aria-hidden="true"
            />
            <video
              key={active.slug}
              src={`/library/media/${active.slug}`}
              poster={clipPoster(active)}
              controls
              playsInline
              preload="metadata"
              aria-labelledby="player-title"
              aria-describedby="clip-description"
            >
              Your browser doesn’t support embedded video.
            </video>
          </div>
          <div className="player-caption">
            <p className="eyebrow">{active.theme} <span aria-hidden="true">·</span> {active.duration}</p>
            <h2 id="player-title">{active.title}</h2>
            <p id="clip-description">{active.description} This preview clip is silent.</p>
          </div>
        </section>

        <section className="clip-browser" aria-labelledby="browse-title">
          <div className="clip-browser-title">
            <h2 id="browse-title">Studio previews</h2>
            <span className="eyebrow">{clips.length} videos</span>
          </div>
          <ul className="clip-list" role="list">
            {clips.map((clip) => (
              <li key={clip.slug}>
                <Link
                  className="clip-choice"
                  href={`/library?watch=${clip.slug}#player`}
                  prefetch={false}
                  aria-current={active.slug === clip.slug ? "true" : undefined}
                >
                  <span className="clip-thumb">
                    <Image src={clipPoster(clip)} alt="" fill sizes="68px" />
                  </span>
                  <span className="clip-choice-copy">
                    <span className="eyebrow">{clip.theme}</span>
                    <strong>{clip.title}</strong>
                    <span>{clip.duration}</span>
                  </span>
                  <Play aria-hidden="true" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default async function LibraryPage({ searchParams }: PageProps<"/library">) {
  if (!isLibraryDemoEnabled()) notFound();

  const [signedIn, query] = await Promise.all([hasLibrarySession(), searchParams]);
  return (
    <>
      <a className="skip-link" href="#library-main">Skip to content</a>
      <LibraryHeader signedIn={signedIn} />
      <main className="library-main" id="library-main">
        {signedIn
          ? <LibraryCollection active={getClip(query.watch) ?? clips[0]} />
          : <LibrarySignIn invalid={query.error === "credentials"} />}
      </main>
      <footer className="wrap library-footer">
        <span>© {new Date().getFullYear()} Sculpt by Amber</span>
        <a href="https://halfpennydigital.co.uk/">Website by Halfpenny Digital <ArrowUpRight aria-hidden="true" size={13} /></a>
      </footer>
    </>
  );
}
