// Short, silent preview edits of videos/training-session-02, -03 and -04.
export const clips = [
  {
    slug: "short-box-flow",
    title: "Short box flow",
    theme: "Foundations",
    duration: "0:35",
    description: "Amber demonstrates a seated short box sequence, using the reformer straps for controlled arm work.",
  },
  {
    slug: "reformer-class-plan",
    title: "Reformer class plan",
    theme: "Class notes",
    duration: "0:58",
    description: "A few movements from Amber’s class plan: a hinge and row combination followed by seated work.",
  },
  {
    slug: "standing-reformer-flow",
    title: "Standing reformer flow",
    theme: "Studio practice",
    duration: "0:14",
    description: "A short standing sequence with reformer lunges, shown from the side.",
  },
] as const;

export type LibraryClip = (typeof clips)[number];

export function getClip(slug: string | string[] | undefined) {
  return clips.find((clip) => clip.slug === slug);
}

export function clipPoster(clip: LibraryClip) {
  return `/images/library/${clip.slug}.webp`;
}
