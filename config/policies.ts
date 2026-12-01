export interface PolicyLink {
  name: string;
  href: string;
}

export interface PolicyTocItem {
  id: string;
  label: string;
}

export const POLICY_LINKS: PolicyLink[] = [
  { name: "Terms of Service", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Guidelines", href: "/guidelines" },
  { name: "Intellectual Property", href: "/intellectual-property" },
];
