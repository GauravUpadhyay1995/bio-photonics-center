export type ThemeId =
  | "theme-1"
  | "theme-2"
  | "theme-3"
  | "theme-4"
  | "theme-5"
  | "theme-6"
  | "theme-7";

export interface ThemeDefinition {
  id: ThemeId;
  number: string;
  name: string;
  tagline: string;
  description: string;
  designDirection: string[];
  typography: string;
  palette: {
    name: string;
    hex: string;
  }[];
  previewBg: string;
  previewAccent: string;
  previewText: string;
  category: "institutional" | "modern" | "editorial";
}

export interface ResearchArea {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  leadResearcherSlug: string;
  keyFocus: string[];
  relatedProjectSlugs: string[];
  metricsLabel: string;
}

export interface ResearchProject {
  slug: string;
  code: string;
  title: string;
  status: "Ongoing" | "Completed" | "Upcoming";
  researchAreaSlug: string;
  abstract: string;
  detailedDescription: string;
  principalInvestigator: string;
  coInvestigators: string[];
  fundingPartner: string;
  duration: string;
  objectives: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  type: "Journal Article" | "Conference Paper" | "Review Article" | "Book Chapter";
  venue: string;
  year: number;
  demoReferenceId: string;
  researchAreaSlug: string;
  abstract: string;
  featured: boolean;
}

export interface Patent {
  id: string;
  title: string;
  demoFilingCode: string;
  inventors: string[];
  status: "Illustrative Grant" | "Published Application" | "Filed";
  year: number;
  jurisdiction: string;
  abstract: string;
  technologyArea: string;
}

export interface Technology {
  slug: string;
  title: string;
  trl: number;
  commercializationStatus: "Available for Licensing" | "Prototype Validation" | "Industry Co-Development";
  problemStatement: string;
  proposedSolution: string;
  applications: string[];
  image: string;
  imageAlt: string;
}

export interface Laboratory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  capabilities: string[];
  equipmentHighlights: string[];
  inCharge: string;
  bookingStatus: "Available for Academic & Industry Access" | "Scheduled Maintenance" | "By Prior Appointment";
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  category: "Leadership" | "Faculty" | "Scientists" | "Postdoctoral & PhD" | "Advisory";
  qualifications: string;
  researchInterests: string[];
  biography: string;
  email: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface EventItem {
  slug: string;
  title: string;
  type: "Symposium" | "Workshop" | "Seminar" | "Webinar" | "Conference";
  date: string;
  time: string;
  venue: string;
  registrationStatus: "Open" | "Closing Soon" | "Archived";
  summary: string;
  agenda: string[];
  speakers: string[];
  image: string;
  imageAlt: string;
}

export interface NewsItem {
  slug: string;
  title: string;
  category: "Research Highlight" | "Announcement" | "Notice" | "Collaboration";
  date: string;
  pinned?: boolean;
  summary: string;
  content: string[];
  image: string;
  imageAlt: string;
}

export interface Collaborator {
  id: string;
  name: string;
  type: "Academic" | "Industry" | "Hospital" | "Funding Partner";
  location: string;
  description: string;
}

export interface CareerOpportunity {
  id: string;
  title: string;
  category: "Faculty" | "Postdoctoral" | "PhD Fellowship" | "Technical Staff" | "Internship";
  deadline: string;
  location: string;
  eligibility: string;
  summary: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: "Annual Report" | "Policy" | "Brochure" | "Guidelines" | "Application Form";
  date: string;
  fileSize: string;
  isNew?: boolean;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Optics & Lasers" | "Microscopy" | "Biosensors" | "Facilities" | "Events";
  caption: string;
  image: string;
  imageAlt: string;
}
