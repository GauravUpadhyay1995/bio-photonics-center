export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export function getThemeNavigation(basePath: string): NavItem[] {
  return [
    { label: "Home", href: `${basePath}` },
    {
      label: "Centre",
      href: `${basePath}/about`,
      children: [
        { label: "About Us", href: `${basePath}/about`, description: "Mission, vision, and leadership" },
        { label: "Our Team", href: `${basePath}/team`, description: "Faculty, scientists, and scholars" },
        { label: "Laboratory Facilities", href: `${basePath}/laboratories`, description: "Core optical & laser infrastructure" },
        { label: "Collaborations", href: `${basePath}/collaborations`, description: "Academic, clinical & industry partners" },
      ],
    },
    {
      label: "Research",
      href: `${basePath}/research`,
      children: [
        { label: "Research Areas", href: `${basePath}/research`, description: "8 core biophotonics domains" },
        { label: "Research Projects", href: `${basePath}/projects`, description: "Ongoing and completed programs" },
        { label: "Publications", href: `${basePath}/publications`, description: "Peer-reviewed scholarly output" },
        { label: "Patents & Innovations", href: `${basePath}/patents`, description: "Illustrative IP portfolio" },
        { label: "Technologies & TRL", href: `${basePath}/technologies`, description: "Translational readiness & licensing" },
      ],
    },
    {
      label: "Community",
      href: `${basePath}/events`,
      children: [
        { label: "Events & Symposia", href: `${basePath}/events`, description: "Conferences, seminars & workshops" },
        { label: "News & Notices", href: `${basePath}/news`, description: "Latest announcements & highlights" },
        { label: "Gallery", href: `${basePath}/gallery`, description: "Laboratory & optical imaging archive" },
        { label: "Careers", href: `${basePath}/careers`, description: "Fellowships, PhD & faculty openings" },
        { label: "Documents", href: `${basePath}/documents`, description: "Reports, guidelines & forms" },
      ],
    },
    { label: "Contact", href: `${basePath}/contact` },
  ];
}
