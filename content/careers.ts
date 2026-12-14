/* Positions an applicant can tick on the careers form. Edit this list to
   change what appears — the server only accepts names listed here. */
export const careerPositions: readonly string[] = [
  "Snow Shoveler",
  "Car Detailer",
  "House Cleaner",
  "Landscape Laborer",
  "Landscape Foreman",
  "Irrigation Technician",
  "Painter & Carpenter",
  "Property Manager",
  "Operations Associate",
];

/** Largest resume we accept. Vercel caps request bodies at 4.5 MB. */
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;

export const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
