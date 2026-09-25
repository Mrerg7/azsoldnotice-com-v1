export const SITE_URL = 'https://azsoldnotice.com';
export const SITE_NAME = 'azsoldnotice.com';
export const ACQUISITION_EMAIL = 'sales@desertrich.com';

/** Buy-it-now price (also declared in Product/Offer structured data) */
export const DOMAIN_PRICE_USD = 14997;
export const DOMAIN_PRICE_DISPLAY = '$14,997';

/** Social share / OG image (public/og.png, 1200x630) */
export const OG_IMAGE_URL = `${SITE_URL}/og.png`;
export const LOGO_IMAGE_URL = `${SITE_URL}/logo.png`;

/** @deprecated use OG_IMAGE_URL */
export const HERO_IMAGE_URL = OG_IMAGE_URL;

export const DISCLAIMER =
  'This website is a domain name sales listing. All information is provided for general informational purposes only and may be changed without notice. Purchases are completed through a licensed escrow provider; the seller makes no representation or warranty as to future performance, traffic, revenue, or search rankings for this domain name.';

export function acquisitionMailto(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  params.set(
    'subject',
    subject ?? 'Domain acquisition inquiry: azsoldnotice.com',
  );
  if (body) params.set('body', body);
  return `mailto:${ACQUISITION_EMAIL}?${params.toString()}`;
}
