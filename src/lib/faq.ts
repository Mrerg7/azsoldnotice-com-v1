export interface Faq {
  question: string;
  answer: string;
}

/** Single source of truth — rendered on-page and as FAQPage structured data. */
export const FAQS: Faq[] = [
  {
    question: 'How do I make an offer on azsoldnotice.com?',
    answer:
      'azsoldnotice.com is offered on an offer-only basis. Serious offers considered — use any Make an Offer link on this page to contact us, and we respond to every serious inquiry within 24 hours.',
  },
  {
    question: 'What is azsoldnotice.com good for?',
    answer:
      'azsoldnotice.com is an exact-match geo domain built for Arizona real estate sold data: sold-notice alerts, investor lead lists, comps and AVM dashboards, MLS aggregators, title and escrow services, and real estate media.',
  },
  {
    question: 'How do I buy a domain name safely?',
    answer:
      'Every purchase is completed through an escrow provider chosen by buyer and seller. Your payment is held securely by the escrow provider while the domain is transferred, and funds are only released once the transfer is confirmed.',
  },
  {
    question: 'How long does a domain transfer take?',
    answer:
      'Most transfers complete within 24 to 48 hours after payment clears. The domain is pushed directly to your registrar account at Namecheap, GoDaddy, Cloudflare, Porkbun, or any other ICANN-accredited registrar.',
  },
  {
    question: 'What is included in the sale?',
    answer:
      'The sale is for the azsoldnotice.com domain name only. Once an offer is accepted, the transfer is completed through an escrow provider chosen by buyer and seller.',
  },
  {
    question: 'Why is azsoldnotice.com valuable for Arizona real estate?',
    answer:
      'It combines three high-intent signals in one short name: AZ for Arizona, sold for transaction data, and notice for alerts. Exact-match domains match the phrase buyers already type, lower cost per acquisition, and instantly communicate what the business does.',
  },
];
