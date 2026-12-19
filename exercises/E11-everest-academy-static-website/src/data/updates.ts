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
    imageAlt: "Stack of hardcover books resting on a sunlit wooden desk",
    link: "#admissions",
  },
  {
    id: "community-in-action",
    title: "School community in action",
    description: "Discover moments from our vibrant school life.",
    image: "/images/news-field.jpg",
    imageAlt: "Green campus sports pitch and school buildings framed by trees",
    link: "#school-life",
  },
  {
    id: "learning-without-limits",
    title: "Learning without limits",
    description: "Our commitment to holistic education.",
    image: "/images/news-shelves.jpg",
    imageAlt: "Warm wooden library bookshelves lined with hardcover books",
    link: "#approach",
  },
];

export const hasUpdates = updates.length > 0;
