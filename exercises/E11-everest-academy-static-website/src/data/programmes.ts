/* ==========================================================================
   Everest Academy — Programme data
   ========================================================================== */

export interface Programme {
  slug: string;
  name: string;
  stage: string;
  description: string;
  image: string;
  imageAlt: string;
  link?: string;
}

export const programmes: Programme[] = [
  {
    slug: "early-years",
    name: "Early Years",
    stage: "First stage",
    description: "A nurturing start to lifelong learning.",
    image: "/images/prog-early-years.jpg",
    imageAlt: "Young student smiling in an Early Years classroom at Everest Academy",
    link: "#admissions",
  },
  {
    slug: "cambridge-primary",
    name: "Cambridge Primary",
    stage: "Second stage",
    description: "Building strong foundations for the future.",
    image: "/images/prog-primary.jpg",
    imageAlt: "Primary classroom with hanging artwork, a basket of toys and an easel",
    link: "#admissions",
  },
  {
    slug: "igcse",
    name: "IGCSE",
    stage: "Third stage",
    description: "Developing skills for what's next.",
    image: "/images/prog-igcse.jpg",
    imageAlt: "Secondary student in school uniform smiling outside the school building",
    link: "#admissions",
  },
  {
    slug: "a-level",
    name: "A-Level",
    stage: "Final stage",
    description: "Preparing for higher education and beyond.",
    image: "/images/prog-alevel.jpg",
    imageAlt: "A-Level student writing notes in the sixth-form library",
    link: "#admissions",
  },
];
