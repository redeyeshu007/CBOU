export const siteConfig = {
  name: 'Bank Employees Union',
  shortName: 'CBOU',
  description:
    'Official institutional portal of the Bank Employees Union — circulars, service conditions, banking news, legal updates, and Bank Flag journals.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.org',
  locale: 'en_IN',
} as const;
