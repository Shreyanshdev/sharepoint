/** Sourced from M365/Graph (Δ5) — no maintained KhSmeDirectory fields duplicated here besides curation extras. */
export interface ISmeProfile {
  id: string;
  displayName: string;
  jobTitle?: string;
  department?: string;
  mail?: string;
  photoUrl?: string;
  capability?: string;
}
