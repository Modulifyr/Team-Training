/* ==========================================================================
   Everest Academy — Educational approach
   ========================================================================== */

export interface ApproachItem {
  id: string;
  heading: string;
  body: string;
}

export const approach: ApproachItem[] = [
  {
    id: "academic-excellence",
    heading: "Academic Excellence",
    body: "Structured, progressive learning from Early Years through A-Level.",
  },
  {
    id: "inclusive-community",
    heading: "Supportive, Inclusive Community",
    body: "A welcoming school culture built around individual growth.",
  },
];

export const hasApproach = approach.length > 0;
