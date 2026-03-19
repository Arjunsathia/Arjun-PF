import { Github, Mail, MapPin } from 'lucide-react';

export const SITE_NAME = 'Arjun Sathia';
export const CONTACT_EMAIL = 'arjunsathia123@gmail.com';
export const GITHUB_URL = 'https://github.com/Arjunsathia';

export const contactItems = [
  {
    icon: Mail,
    text: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Github,
    text: 'github.com/Arjunsathia',
    href: GITHUB_URL,
    external: true,
  },
  {
    icon: MapPin,
    text: 'Remote / Worldwide',
  },
];

export const socialLinks = [
  {
    icon: Mail,
    href: `mailto:${CONTACT_EMAIL}`,
    label: 'Email',
  },
  {
    icon: Github,
    href: GITHUB_URL,
    label: 'GitHub',
    external: true,
  },
];

const normalizeMailtoValue = (value) => value.trim();

export const buildMailtoHref = ({
  subject,
  name,
  email,
  message,
  contextLabel,
}) => {
  const bodyLines = [
    name ? `Name: ${normalizeMailtoValue(name)}` : null,
    email ? `Email: ${normalizeMailtoValue(email)}` : null,
    contextLabel ? `Source: ${contextLabel}` : null,
    '',
    normalizeMailtoValue(message),
  ].filter((line) => line !== null);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    normalizeMailtoValue(subject),
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
};
