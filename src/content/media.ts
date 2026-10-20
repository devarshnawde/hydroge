import type { Dealer, DocType, Video } from "./types";

/**
 * Client-supplied content. These lists are intentionally empty until Sarovar provides
 * verified data — the UI shows an honest pending state instead of invented entries.
 */

/**
 * Existing Sarovar Hydrogel YouTube videos (links supplied by the client on 2026-10-20).
 * Titles, categories and languages should be updated to match each video.
 */
export const videos: Video[] = [
  { id: "v1", title: "Sarovar Hydrogel video 1", category: "sarovar", youtubeId: "z53urW3rI78" },
  { id: "v2", title: "Sarovar Hydrogel video 2", category: "sarovar", youtubeId: "rxCf8QV4Upo" },
  { id: "v3", title: "Sarovar Hydrogel video 3", category: "sarovar", youtubeId: "9giSxOpbr3M" },
];

export const videoCategories = [
  { id: "sarovar", label: "From the Sarovar channel" },
  { id: "demonstrations", label: "Agricultural product demonstrations" },
  { id: "testimonials", label: "Farmer testimonials" },
  { id: "tutorials", label: "Application tutorials" },
  { id: "science", label: "SAP science explainers" },
  { id: "regional", label: "Hindi & Marathi educational videos" },
  { id: "industrial", label: "Industrial product demonstrations" },
];

/** Authorised dealers — add once Sarovar publishes its verified dealer list. */
export const dealers: Dealer[] = [];

/** Certificates & recognition — add with issuing body, number and validity once supplied. */
export const certifications: { name: string; issuer: string; validUntil?: string }[] = [];

/** Field trials & case studies — add with location, season, method and results. */
export const fieldTrials: { title: string; crop: string; location: string; season: string; summary: string }[] = [];

export const docTypes: { type: DocType; name: string; slug: string; description: string }[] = [
  {
    type: "TDS",
    name: "Technical Data Sheets",
    slug: "technical-data-sheets",
    description: "Typical properties, specifications and usage guidance for each grade.",
  },
  {
    type: "COA",
    name: "Certificates of Analysis",
    slug: "certificates-of-analysis",
    description: "Measured test results for a specific production batch, supplied with every order.",
  },
  {
    type: "SDS",
    name: "Safety Data Sheets",
    slug: "safety-data-sheets",
    description: "Hazards, handling, storage, PPE and first aid, for safe use on site.",
  },
];
