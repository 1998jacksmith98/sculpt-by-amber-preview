export const site = {
  name: "Sculpt by Amber",
  title: "Sculpt by Amber | Pilates Instructor in Beckenham",
  description:
    "I’m Amber Warne, a reformer and mat Pilates instructor in Beckenham. Explore my classes, check my timetable or get in touch.",
  email: "sculptbyamber@gmail.com",
  instagram: "https://www.instagram.com/sculptbyamber/",
  tiktok: "https://www.tiktok.com/@sculptbyamber",
  timetable: "https://www.mindbodyonline.com/explore/fitness/instructors/amber-warne-de1a7728",
  studio: {
    name: "Everybody Reformer · Eden Park",
    address: "325 Upper Elmers End Road, Beckenham BR3 3QP",
    directions: "https://www.google.com/maps/search/?api=1&query=Everybody+Reformer+325+Upper+Elmers+End+Road+Beckenham+BR3+3QP",
  },
};

export const sections = [
  { label: "Classes", href: "#classes" },
  { label: "About me", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "My picks", href: "#picks" },
] as const;

export const libraryLink = { label: "Library", href: "/library" } as const;

// Keep the original tracking URLs from brand/AFFILIATES.md, not the merchant redirects.
export const affiliatePicks = [
  {
    name: "Oner Active",
    category: "Activewear",
    code: "SCULPTBYAMBER",
    url: "https://oner.shop/sculptbyamber",
  },
  {
    name: "HelloFresh UK",
    category: "Recipe boxes",
    code: "HFRESHUK126",
    url: "https://go.tano.ai/r/K7yRWzlV",
  },
  {
    name: "NEOM Wellbeing",
    category: "Home & wellbeing",
    code: "AMBER20",
    url: "https://go.neomwellbeing.com/r/3LeNgeDQ",
  },
] as const;

export function emailLink(subject?: string) {
  return `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}
