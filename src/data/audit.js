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
  /* the scroll film: one AI answer for the fictional sample company, then the hundred questions behind its score */
  film: {
    q: 'Who is the best roofer in Austin?',
    lead: 'For roofing in Austin, these three come up most often in reviews and local listings:',
    names: ['Summit Roofing', 'Capital Roof Co.', 'Hill Country Roofs'],
    miss: 'Roofline Roofing is not in this answer.',
    beats: ['A customer asks an AI who to hire.', 'It names three roofers. Not this one.', 'Now ask a hundred different ways.', 'The gaps become a number you can fix.'],
    countLabel: 'of 100 answers named Roofline Roofing',
    note: 'Sample report · fictional company · illustrative numbers',
  },
  turn: { h2: 'One report. Six answers.', how: 'In your inbox within a day.' },
  inside: {
    h2: 'What the report shows',
    items: [
      ['AI search visibility', 'How often ChatGPT and Claude name you, and which sites they link to.'],
      ['Google search performance', 'What people search for, and where you rank.'],
      ['Competitor comparison', 'Who gets seen more, on Google and in AI answers.'],
      ['Website performance', 'Slow pages and phone problems that lose visitors.'],
      ['Missed opportunities', 'Customer questions your site never answers.'],
      ['A 90-day action plan', 'What to fix in the first 30, 60 and 90 days.'],
    ],
  },
  steps: {
    h2: 'How it works',
    when: ['Step one', 'Step two', 'Within 24 hours'],
    items: [
      ['You fill four fields', 'Company, website, market, email.'],
      ['We test real questions', 'In ChatGPT, Claude and Google, against your competitors.'],
      ['The report lands', 'In your inbox within 24 hours.'],
    ],
  },
  preview: {
    h2: 'This is what lands in the inbox.',
    sub: 'The full sample report for Roofline Roofing, the fictional company from above.',
    button: 'View Sample Report',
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
