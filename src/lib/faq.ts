export interface Faq {
  question: string;
  answer: string;
}

/** Single source of truth — rendered on-page and as FAQPage structured data. */
export const FAQS: Faq[] = [
  {
    question: 'How much does azsoldnotice.com cost?',
    answer:
      'The buy-it-now price is $14,997 USD. Serious offers are also reviewed — use any Make an Offer link on this page to contact us, and we respond to every serious inquiry within 24 hours.',
  },
  {
    question: 'What is azsoldnotice.com good for?',
    answer:
      'azsoldnotice.com is an exact-match geo domain built for Arizona real estate sold data: sold-notice alerts, investor lead lists, comps and AVM dashboards, MLS aggregators, title and escrow services, and real estate media.',
  },
  {
    question: 'How do I buy a domain name safely?',
    answer:
      'Every purchase is completed through Escrow.com. Your payment is held securely by the escrow provider while the domain is transferred, and funds are only released once the transfer is confirmed.',
  },
  {
    question: 'How long does a domain transfer take?',
    answer:
      'Most transfers complete within 24 to 48 hours after payment clears. The domain is pushed directly to your registrar account at Namecheap, GoDaddy, Cloudflare, Porkbun, or any other ICANN-accredited registrar.',
  },
  {
    question: 'Can I pay for the domain in installments?',
    answer:
      'Yes. Escrow.com installment plans can be arranged for qualified buyers. Mention your preferred structure in your inquiry and we will send terms that protect both parties.',
  },
  {
    question: 'Why is azsoldnotice.com valuable for Arizona real estate?',
    answer:
      'It combines three high-intent signals in one short name: AZ for Arizona, sold for transaction data, and notice for alerts. Exact-match domains match the phrase buyers already type, lower cost per acquisition, and instantly communicate what the business does.',
  },
];
