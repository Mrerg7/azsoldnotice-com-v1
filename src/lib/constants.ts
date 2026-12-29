export const SITE_URL = 'https://azsoldnotice.com';
export const SITE_NAME = 'azsoldnotice.com';
export const ACQUISITION_EMAIL = 'sales@desertrich.com';


/** Social share / OG image (public/og.png, 1200x630) */
export const OG_IMAGE_URL = `${SITE_URL}/og.png`;
export const LOGO_IMAGE_URL = `${SITE_URL}/logo.png`;

/** @deprecated use OG_IMAGE_URL */
export const HERO_IMAGE_URL = OG_IMAGE_URL;

export const DISCLAIMER =
  'azsoldnotice.com is an illustrative concept site for a domain name that is for sale, not an operating business. All information is provided for general informational purposes only and may be changed without notice. This is a domain-only sale, completed through an escrow provider chosen by buyer and seller; no representation or warranty is made as to future performance, traffic, revenue, or search rankings for this domain name.';

export function acquisitionMailto(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  params.set(
    'subject',
    subject ?? 'Offer: azsoldnotice.com',
  );
  if (body) params.set('body', body);
  return `mailto:${ACQUISITION_EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}
