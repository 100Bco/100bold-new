/* Free AI Search Audit (lead magnet). Copy from "100Bold – Free AI Search Audit – Website Copy".
   The sign-up form is a MinAI form: set its id in FORM_ID (from MinAI > Sites > Forms). */
export const FORM_ID = process.env.NEXT_PUBLIC_AUDIT_FORM_ID || 'Kx18ByTHAzkRvhyMv3I0'

export const audit = {
  slug: 'free-ai-search-audit',
  title: 'Free AI Search Audit | See How Your Business Appears in AI Search | 100Bold',
  description: 'Find out how your business appears in ChatGPT, Claude, and Google. Compare yourself with competitors and get a free, personalized 90-day action plan.',
  hero: {
    eyebrow: 'Free AI search audit · report in 24 hours',
    h1a: 'Is AI recommending',
    h1em: 'you',
    h1b: ', or your competitors?',
    sub: 'Your customers ask ChatGPT and Claude who to hire. We ask too, the way they do, and show you whose name comes back.',
    cta: 'Get my free audit',
    asks: ['best roofer in Austin', 'personal injury lawyer near me', 'chiropractor in Dallas for back pain', 'who fixes AC fast in San Antonio'],
    facts: ['Free', 'No call needed', 'No logins asked'],
  },
  form: {
    h2: 'Get your free audit',
    sub: 'Four fields. We do the research and email the report within 24 hours.',
    fields: [
      ['Company Name', 'Enter your company name'],
      ['Website URL', 'www.yourcompany.com'],
      ['Target Market / Location', 'Austin, Texas, USA'],
      ['Email Address', 'you@company.com'],
    ],
    button: 'Get My Free Audit',
    note: '100% free. No credit card required. No sales call necessary.',
  },
  faq: {
    h2: 'Frequently asked questions',
    cta: 'Get My Free Audit',
    href: '#audit-form',
    items: [
      { q: 'Is the audit really free?', a: 'Yes. There’s no payment required, no obligation to work with us, and no need to book a call to receive your report.' },
      { q: 'Which AI platforms do you analyze?', a: 'We test how your business appears in ChatGPT and Claude. We also analyze your Google search performance to give you a broader picture of how customers find you online.' },
      { q: 'How do you choose my competitors?', a: 'We identify businesses that appear for the same searches and customer questions in your target market. Where enough data is available, we compare your performance across both Google and AI search.' },
      { q: 'Do I need to give you access to my website?', a: 'No. We use publicly available information and search data. You don’t need to share passwords or give us access to your accounts.' },
      { q: 'What if my business doesn’t appear in AI search yet?', a: 'That’s exactly what this audit can help you understand. We’ll identify potential gaps and show you where to focus your efforts to improve your chances of being discovered.' },
      { q: 'How and when will I receive my report?', a: 'We’ll send your personalized report to the email address you provide within 24 hours of submitting the form.' },
      { q: 'Can 100Bold help me implement the recommendations?', a: 'Absolutely. Your report includes recommendations for how 100Bold can help based on your specific results. You can also book a call with our team to discuss your next steps.' },
    ],
  },
  closing: {
    h2: 'Your next customer might already be asking AI about your services.',
    body: 'Find out whose name comes up and what it takes to make yours one of them.',
    cta: 'Get My Free AI Search Audit',
    href: '#audit-form',
    note: 'Free personalized report. No commitment required.',
  },
}

/* "Explore the full audit": the fictional Roofline sample report (public/samples/roofline-audit.html). Illustrative data, labelled on the page. */
export const report = {
  eyebrow: 'Fictional example · Austin, TX',
  h2: 'Explore the full audit',
  lede: 'AI mentioned Roofline in 7 of 24 answers. See which roofers came up more often and what Roofline could do next.',
  caption: 'AI answers mentioning each roofer',
  of: 24,
  bars: [['Cedar Peak Roofing', 18], ['Hillcrest Roof Co.', 16], ['Roofline', 7]],
  name: 'Roofline · Austin, TX',
  meta: '12 sections · Fictional data',
  first: 'Key Findings',
  region: 'Roofline sample audit, 12 sections, fictional data',
  open: 'Open in a new tab',
  expand: 'Expand report',
  close: 'Close full view',
}
