# E11 — Everest Academy Static Website

**Case pack:** [Training Case Pack — Everest Academy](https://app.notion.com/p/435b0a8528698171b038c84e9933b05c)

## Purpose

Build the engineering deliverable described in the Everest Academy case pack: a responsive public information website using Astro. This is a static Launch Kit exercise, not a school-management system.

## Required implementation

- Build with Astro, following the assigned curriculum and approved repository setup.
- Create reusable navigation, programme-card, and admissions-call-to-action components.
- Use semantic HTML and accessible navigation.
- Implement responsive, mobile-first layouts.
- Optimize images and other assets.
- Separate content from presentation where appropriate.
- Add page metadata and basic technical SEO.
- Provide a working link to an approved third-party enquiry/admissions form, or an approved embed if explicitly assigned.
- Check the result in a browser and perform basic performance checks.

## Design and content constraints

- Use the fictional school's supplied navy, gold, and neutral palette from the case pack.
- Use Playfair Display for display headings and Inter for body text.
- Do not use Modulifyr's brand palette for this fictional client.
- Do not invent school results, accreditations, fees, admission dates, or other facts not supplied by the case.
- Use only supplied or approved assets and fictional content.

## Explicitly out of scope

Do not add:
- user login or authentication;
- student records;
- stored application or enquiry data;
- a custom admissions backend;
- a student or parent portal;
- school-management functionality.

A static site may link to or embed an approved third-party form. It must not become a custom backend.

## Suggested repository structure

Adapt this to the assigned Astro starter and do not overwrite existing project conventions:

```text
src/
  components/
    Navigation.astro
    ProgrammeCard.astro
    AdmissionsCTA.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro
  data/
    programmes.ts
public/
  images/
README.md
```

## Submission evidence

Include in your pull request:

- desktop and mobile screenshots;
- a brief explanation of the page structure and reusable components;
- accessibility checks performed;
- browser and performance checks performed, with actual results;
- any assumptions or missing content that needs supervisor confirmation.

## Acceptance criteria

The page makes the school's identity and programme pathways easy to understand, provides a clear admissions next step, works on mobile, uses accessible semantic structure, and stays within the static-site scope.

Do not claim the site is production-ready or connected to a live admissions system.
