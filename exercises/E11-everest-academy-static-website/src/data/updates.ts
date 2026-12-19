/* ==========================================================================
   Everest Academy — School updates
   ========================================================================== */

export interface SchoolUpdate {
  id: string;
  title: string;
  date?: string;
  description: string;
  image: string;
  imageAlt: string;
  link?: string;
}

export const updates: SchoolUpdate[] = [
  {
    id: "new-chapter",
    title: "A new chapter begins",
    description: "Stay informed with the latest school news and events.",
    image: "/images/news-books.jpg",
    imageAlt: "Open books on a wooden library desk",
    link: "#admissions",
  },
  {
    id: "community-in-action",
    title: "School community in action",
    description: "Discover moments from our vibrant school life.",
    image: "/images/news-field.jpg",
    imageAlt: "Brick school building with a tree in front",
    link: "#school-life",
  },
  {
    id: "learning-without-limits",
    title: "Learning without limits",
    description: "Our commitment to holistic education.",
    image: "/images/news-shelves.jpg",
    imageAlt: "Tall wooden library shelves lined with books",
    link: "#approach",
  },
];

export const hasUpdates = updates.length > 0;
