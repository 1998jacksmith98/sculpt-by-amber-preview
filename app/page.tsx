import { ArrowDown, ArrowRight, ArrowUpRight, LockKeyhole, Mail, MapPin, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { Wordmark } from "@/components/wordmark";
import { isLibraryDemoEnabled } from "@/lib/library-session";
import { getStructuredData } from "@/lib/seo";
import { affiliatePicks, emailLink, libraryLink, sections, site } from "@/lib/site";

const faqs = [
  {
    question: "Can I come if I’ve never done Pilates?",
    answer: "Yes. Look for a beginner-friendly session, and let your instructor know it’s your first time. If you’re unsure which class to pick, email Amber and she can point you in the right direction.",
  },
  {
    question: "What’s the difference between mat and reformer?",
    answer: "Mat Pilates uses your body weight on the floor, sometimes with small props. Reformer Pilates uses a sliding carriage and adjustable springs to support or add resistance to the movements.",
  },
  {
    question: "What should I bring to a reformer class?",
    answer: "Wear something you can move comfortably in and bring water. Check the studio’s grip-sock and arrival guidance when you book, especially if it’s your first visit.",
  },
  {
    question: "Where do I book and check prices?",
    answer: "Use Amber’s Mindbody timetable for current reformer sessions and studio pricing. For mat Pilates or anything not shown on the timetable, email Amber directly.",
  },
];

function Spark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
      <path d="M16 1.5c0 8.9 5.6 14.5 14.5 14.5C21.6 16 16 21.6 16 30.5 16 21.6 10.4 16 1.5 16 10.4 16 16 10.4 16 1.5Z" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function SiteHeader({ showLibrary }: { showLibrary: boolean }) {
  const nav = showLibrary ? [...sections, libraryLink] : sections;
  return (
    <header className={`site-header${showLibrary ? " site-header-with-library" : ""}`}>
      <div className="wrap header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main">
          {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          {showLibrary && (
            <Link className="nav-library" href={libraryLink.href} prefetch={false}>
              <LockKeyhole aria-hidden="true" size={13} /> {libraryLink.label}
            </Link>
          )}
        </nav>
        <div className="header-actions">
          <a className={`${buttonVariants({ variant: "outline" })} pill header-cta`} href="#classes">
            Find a class <ArrowUpRight aria-hidden="true" />
          </a>
          <MobileNav sections={nav} />
        </div>
      </div>
    </header>
  );
}

function LibraryTeaser() {
  return (
    <section className="wrap library-feature" id="online" aria-labelledby="online-title">
      <div className="library-feature-copy section-lead">
        <p className="eyebrow"><span className="section-index">03</span> The online studio</p>
        <h2 id="online-title">Pilates on <em>your time.</em></h2>
        <p>Make space for movement wherever you are. Preview Amber’s on-demand video library, with short reformer demos and a look at how she puts a class together.</p>
        <Link className={`${buttonVariants()} pill`} href={libraryLink.href} prefetch={false}>
          Explore the library <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="library-feature-photo">
        <Image
          src="/images/library/reformer-class-plan.webp"
          alt="Amber demonstrates a seated exercise on the reformer"
          fill
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 46vw, 550px"
        />
        <span className="image-label"><LockKeyhole aria-hidden="true" size={13} /> Member library preview</span>
      </div>
    </section>
  );
}

export default function Home() {
  const structuredData = getStructuredData();
  const showLibrary = isLibraryDemoEnabled();

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader showLibrary={showLibrary} />
      <main id="main">
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-location"><MapPin aria-hidden="true" size={15} /> Beckenham, South London</p>
            <h1 id="hero-title">Move with <em>intention.</em></h1>
            <p className="hero-intro">Reformer and mat Pilates with Amber Warne. Find your footing, build strength and make time to move.</p>
            <div className="hero-actions">
              <a className={`${buttonVariants()} pill`} href="#classes">
                Explore classes <ArrowDown aria-hidden="true" />
              </a>
              <a className="text-link" href="#about">
                Meet Amber <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-image">
              <Image
                src="/images/amber-pilates-stretch.webp"
                alt="Amber Warne holds a low lunge stretch in a stone-walled Pilates studio"
                fill
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 50vw, 650px"
                preload
              />
            </div>
            <div className="hero-seal" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="seal-type">
                <defs><path id="seal-circle" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs>
                <text><textPath href="#seal-circle" textLength="222">FIND YOUR FLOW • FIND YOUR FLOW • </textPath></text>
              </svg>
              <Spark />
            </div>
            <figcaption className="eyebrow photo-caption"><span>01 / In motion</span><span>Amber Warne</span></figcaption>
          </figure>
        </section>

        <div className="movement-strip">
          <div className="wrap movement-inner">
            <span>Reformer Pilates</span>
            <Spark />
            <span>Mat Pilates</span>
            <Spark className="movement-extra" />
            <span className="movement-extra">Beckenham, UK</span>
          </div>
        </div>

        <section className="wrap classes section" id="classes" aria-labelledby="classes-title">
          <div className="section-lead">
            <p className="eyebrow"><span className="section-index">01</span> The classes</p>
            <h2 id="classes-title">Find your <em>flow.</em></h2>
            <p>Two ways to practise Pilates. Find the one that feels right for you.</p>
          </div>
          <div className="class-grid">
            <article className="class-card">
              <div className="class-photo reformer-photo">
                <Image
                  src="/images/reformer-pilates.webp"
                  alt="Amber holding a lunge on a Pilates reformer"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 46vw, 540px"
                />
                <span className="image-label">01 / On the reformer</span>
              </div>
              <div className="class-content">
                <h3>Reformer Pilates</h3>
                <p>Work with the carriage and springs to build strength, challenge your balance and find more control in each movement.</p>
                <div className="class-location">
                  <MapPin aria-hidden="true" size={17} />
                  <div>
                    <strong>{site.studio.name}</strong>
                    <a href={site.studio.directions}>{site.studio.address} <ArrowUpRight aria-hidden="true" size={13} /></a>
                  </div>
                </div>
                <a className="card-link" href={site.timetable}>See Amber’s reformer timetable <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </article>
            <article className="class-card">
              <div className="class-photo mat-photo">
                <Image
                  src="/images/mat-pilates.webp"
                  alt="Mats and Pilates rings laid out for a class"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 46vw, 540px"
                />
                <span className="image-label">02 / On the mat</span>
              </div>
              <div className="class-content">
                <h3>Mat Pilates</h3>
                <p>Use your breath and body weight to work on strength and control, one movement at a time.</p>
                <div className="class-location">
                  <Mail aria-hidden="true" size={17} />
                  <div>
                    <strong>Ask Amber about mat sessions</strong>
                    <span>Get the latest on dates and availability.</span>
                  </div>
                </div>
                <a className="card-link" href={emailLink("Mat Pilates enquiry")}>Enquire about mat classes <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </article>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="wrap about-inner">
            <figure className="about-figure">
              <div className="about-image">
                <Image
                  src="/images/amber-warne.webp"
                  alt="Portrait of Pilates instructor Amber Warne"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 43vw, 510px"
                />
              </div>
              <figcaption className="eyebrow photo-caption">Amber Warne / Pilates instructor</figcaption>
            </figure>
            <div className="about-copy">
              <p className="eyebrow"><span className="section-index">02</span> The instructor</p>
              <h2 id="about-title">Meet <em>Amber.</em></h2>
              <p>Amber Warne is a Pilates instructor based in Beckenham, South London. She teaches reformer and mat Pilates, with a focus on building strength through controlled movement.</p>
              <p>On Instagram, she shares snippets of class plans, short at-home routines and a look at life as a Pilates instructor.</p>
              <a className="text-link" href={site.instagram}>
                Follow @sculptbyamber <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <Spark className="about-spark" />
          </div>
        </section>

        {showLibrary && <LibraryTeaser />}

        <section className="wrap faq section" id="faqs" aria-labelledby="faq-title">
          <div className="section-lead">
            <p className="eyebrow"><span className="section-index">{showLibrary ? "04" : "03"}</span> Good to know</p>
            <h2 id="faq-title">Before <em>you go.</em></h2>
            <p>A few things to know before your first class.</p>
          </div>
          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question} name="pilates-faq">
                <summary>{question}<Plus aria-hidden="true" size={19} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="picks" id="picks" aria-labelledby="picks-title">
          <div className="wrap picks-inner">
            <div className="section-lead">
              <p className="eyebrow"><span className="section-index">{showLibrary ? "05" : "04"}</span> Brand partners</p>
              <h2 id="picks-title">Amber’s <em>picks.</em></h2>
            </div>
            <ul className="picks-grid" role="list">
              {affiliatePicks.map(({ name, category, code, url }) => (
                <li className="pick-card" key={name}>
                  <p className="eyebrow pick-category">{category}</p>
                  <h3>{name}</h3>
                  <p className="pick-code">Code <code>{code}</code></p>
                  <a className="card-link" href={url} rel="sponsored">
                    Shop {name} <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div>
              <p className="eyebrow"><span className="section-index">{showLibrary ? "06" : "05"}</span> Take the next step</p>
              <h2 id="contact-title">See you <em>in class.</em></h2>
              <p>Ready to book? Check the timetable. If you have a question first, send Amber a note.</p>
            </div>
            <div className="contact-actions">
              <a className={`${buttonVariants()} pill`} href={site.timetable}>
                See reformer timetable <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="text-link" href={emailLink("Pilates question")}>
                Email Amber <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-main">
            <div>
              <Wordmark />
              <p>Pilates with Amber Warne · Beckenham</p>
            </div>
            <nav aria-label="Social and contact">
              <a href={site.instagram}>Instagram <ArrowUpRight aria-hidden="true" size={14} /></a>
              <a href={site.tiktok}>TikTok <ArrowUpRight aria-hidden="true" size={14} /></a>
              <a href={emailLink()}>Email <ArrowUpRight aria-hidden="true" size={14} /></a>
            </nav>
          </div>
          <div className="footer-credit">
            <span>© {new Date().getFullYear()} Sculpt by Amber</span>
            <a href="https://halfpennydigital.co.uk/">Website by Halfpenny Digital</a>
          </div>
        </div>
      </footer>
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      )}
    </div>
  );
}
