/* Free AI Search Audit (lead magnet). Copy from "100Bold – Free AI Search Audit – Website Copy".
   The sign-up form is a MinAI form: set its id in FORM_ID (from MinAI > Sites > Forms). */
export const FORM_ID = process.env.NEXT_PUBLIC_AUDIT_FORM_ID || 'Kx18ByTHAzkRvhyMv3I0'
// link to the full sample report (Roofline); the button shows once this is set
export const SAMPLE_REPORT_URL = process.env.NEXT_PUBLIC_AUDIT_SAMPLE_URL || ''

export const audit = {
  slug: 'free-ai-search-audit',
  title: 'Free AI Search Audit | See How Your Business Appears in AI Search | 100Bold',
  description: 'Find out how your business appears in ChatGPT, Claude, and Google. Compare yourself with competitors and get a free, personalized 90-day action plan.',
  hero: {
    eyebrow: 'Free AI search audit',
    h1: 'Is AI recommending you, or your competitors?',
    sub: 'Customers now ask ChatGPT and Claude who to hire. Find out if your name comes up.',
    chips: ['100% free', 'Report in 24 hours', 'No sales call'],
  },
  form: {
    h2: 'Get your free audit',
    sub: 'Four fields. We do the research.',
    fields: [
      ['Company Name', 'Enter your company name'],
      ['Website URL', 'www.yourcompany.com'],
      ['Target Market / Location', 'Austin, Texas, USA'],
      ['Email Address', 'you@company.com'],
    ],
    button: 'Get My Free Audit',
    note: 'No credit card. No sales call.',
  },
  /* the hero chat: fictional businesses, labelled on the page */
  asks: [
    { q: 'Who is the best roofer in Austin?', names: ['Summit Roofing', 'Capital Roof Co.', 'Hill Country Roofs'] },
    { q: 'Best personal injury lawyer in Houston?', names: ['Bayou Injury Law', 'Lone Star Trial Group', 'Main Street Legal'] },
    { q: 'Good chiropractor near Dallas for back pain?', names: ['North Dallas Spine', 'Align Chiropractic', 'Elm Street Wellness'] },
    { q: 'Who should I call for AC repair in San Antonio?', names: ['Alamo Air Pros', 'Riverwalk Cooling', 'Cool Breeze HVAC'] },
  ],
  shift: {
    eyebrow: 'Search changed',
    h2: 'Ten blue links became one answer.',
    google: 'Google gives ten results. Rank seventh and people still see you.',
    ai: 'An AI answer names a handful of businesses. Miss the list and you are invisible.',
  },
  preview: {
    h2: 'See what your customers see.',
    sub: 'A sample of the report you get.',
    button: 'View Sample Report',
  },
  inside: {
    h2: 'Six answers in one report.',
    items: [
      ['AI Search Visibility', 'Does ChatGPT or Claude name you, and how often?'],
      ['Google Search Performance', 'What people search for, and where you rank.'],
      ['Competitor Comparison', 'Who gets seen more, on Google and in AI.'],
      ['Website Performance', 'What stops visitors from becoming customers.'],
      ['Missed Opportunities', 'Questions you have not answered yet. Your competitors may have.'],
      ['Your 90-Day Action Plan', 'What to fix first, next and after that.'],
    ],
    button: 'Get My Free Audit',
  },
  steps: {
    h2: 'Three steps. One day.',
    items: [
      ['Tell us about your business', 'Website, company name, market and email.'],
      ['We run your audit', 'We test real customer questions in ChatGPT, Claude and Google, and check your competitors.'],
      ['Get your report', 'Findings and a 90-day plan in your inbox within 24 hours.'],
    ],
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

/* Sample report preview: a fictional roofing company. Illustrative data only, labelled on the page. */
export const sample = {
  name: 'Roofline Roofing',
  market: 'Austin, Texas',
  ai: { score: 18, asked: 100, engines: [['ChatGPT', 21], ['Claude', 15]], cited: ['rooflineroofing.com', 'yelp.com', 'bbb.org'] },
  google: [
    ['roof repair austin', 14, '1.9K'],
    ['roof replacement cost austin', 27, '880'],
    ['hail damage roof inspection', 9, '590'],
    ['metal roofing contractor near me', '—', '1.3K'],
  ],
  rivals: [['Summit Roofing', 46], ['Capital Roof Co.', 33], ['Roofline Roofing', 18], ['Hill Country Roofs', 12]],
  plan: [
    ['Days 1–30', ['Fix Google Business Profile categories', 'Add service pages for hail and metal roofs']],
    ['Days 31–60', ['Answer the 12 questions AI asks most', 'Earn listings on 5 local directories']],
    ['Days 61–90', ['Publish 3 project case studies', 'Re-test AI visibility and compare']],
  ],
}
