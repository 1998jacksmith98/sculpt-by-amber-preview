// Short, silent preview edits of videos/training-session-02, -03 and -04.
export const clips = [
  {
    slug: "short-box-flow",
    title: "Short box flow",
    theme: "Foundations",
    duration: "0:35",
    description: "I use the reformer straps for controlled arm work in this seated short box sequence.",
  },
  {
    slug: "reformer-class-plan",
    title: "Reformer class plan",
    theme: "Class notes",
    duration: "0:58",
    description: "Here’s a snippet from my class plan: I start with a hinge and row, then move into seated work.",
  },
  {
    slug: "standing-reformer-flow",
    title: "Standing reformer flow",
    theme: "Studio practice",
    duration: "0:14",
    description: "In this short clip, I work through a standing sequence, including reformer lunges.",
  },
] as const;

export type LibraryClip = (typeof clips)[number];

export function getClip(slug: string | string[] | undefined) {
  return clips.find((clip) => clip.slug === slug);
}

export function clipPoster(clip: LibraryClip) {
  return `/images/library/${clip.slug}.webp`;
}
