import Link from "next/link";

export function Wordmark({ home = false }: { home?: boolean }) {
  const name = <>sculpt <em>by amber</em><span>.</span></>;

  return home ? (
    <Link className="wordmark" href="/" aria-label="Sculpt by Amber — home">{name}</Link>
  ) : (
    <a className="wordmark" href="#top" aria-label="Sculpt by Amber — top of page">{name}</a>
  );
}
