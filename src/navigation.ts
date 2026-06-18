import { client } from '~/config/client';

export const headerData = {
  // Main nav links come from the per-client config. The "Kapcsolat" entry is
  // promoted to the brand-blue CTA button below, so it's filtered out here.
  links: client.nav.filter((item) => item.href !== '#contact').map((item) => ({ text: item.label, href: item.href })),
  actions: [{ text: 'Kapcsolat', href: '#contact', variant: 'primary' as const }],
};
