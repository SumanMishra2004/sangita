export type PublicationType = "journal" | "conference" | "chapter";

export type PublicationStatus =
  | "published"
  | "accepted"
  | "conditionally-accepted"
  | "revision-submitted"
  | "communicated";

export interface Publication {
  /** Stable, URL-safe identifier */
  id: string;
  /** Exact paper title as recorded in the résumé */
  title: string;
  /** Author list, in original order, as recorded */
  authors: string;
  type: PublicationType;
  /** Journal, conference, or book name */
  venue: string;
  year: number;
  status: PublicationStatus;
  /** DOI identifier, e.g. "10.1109/TENCON61640.2024.10902812" */
  doi?: string;
  publisher?: string;
  paperId?: string;
  pages?: string;
  volume?: string;
  isbn?: string;
  /** Canonical internal URL for the detail page */
  href: string;
}

export interface ResearchArea {
  slug: string;
  title: string;
  /** One-line summary used in grids and lists */
  summary: string;
  /** Longer description shown on the detail page */
  description: string;
  icon:
    | "network"
    | "users"
    | "brain"
    | "scale"
    | "cpu"
    | "layers"
    | "message-square"
    | "eye"
    | "scan-eye"
    | "share-2";
  /** Canonical internal URL */
  href: string;
}

export interface ResearchProject {
  name: string;
  slug: string;
  description: string;
  category: string;
  /** Canonical internal URL for the detail page */
  href: string;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  detail?: string;
}

export interface TimelineEvent {
  period: string;
  title: string;
  place: string;
  items?: string[];
}

export interface Award {
  year: string;
  title: string;
  detail?: string;
}

export interface Responsibility {
  role: string;
  event: string;
  place?: string;
  date: string;
  detail?: string;
}
