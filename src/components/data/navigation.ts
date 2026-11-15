export interface NavItem {
  label: string;
  href: string;
  number: string;
  description?: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "About",
    href: "/about",
    number: "01",
    description: "Philosophy, operating model & engineering vision",
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    number: "02",
    description: "AI, Cloud, Security, Software & 3D Interactive",
  },
  {
    label: "Products",
    href: "/products",
    number: "03",
    description: "Independent labs & proprietary intelligent systems",
  },
  {
    label: "Projects",
    href: "/projects",
    number: "04",
    description: "Selected client engineering work & technical case studies",
  },
  {
    label: "Insights",
    href: "/insights",
    number: "05",
    description: "Technical essays, architecture notes & research",
  },
];
