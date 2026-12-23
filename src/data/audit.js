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
    h1: 'Is AI recommending your business or your competitors?',
    sub: 'Your customers are asking ChatGPT and Claude who to hire. Find out if your business makes the list, who’s getting recommended instead, and what you can do about it.',
    note: 'Free personalized report. Delivered to your inbox within 24 hours.',
    link: 'See what’s inside',
  },
  form: {
    h2: 'Get your free AI search audit in 24 hours',
    sub: 'Tell us a little about your business. We’ll take care of the research.',
    fields: [
      ['Company Name', 'Enter your company name'],
      ['Website URL', 'www.yourcompany.com'],
      ['Target Market / Location', 'Austin, Texas, USA'],
      ['Email Address', 'you@company.com'],
    ],
    button: 'Get My Free Audit',
    note: '100% free. No credit card required. No sales call necessary.',
  },
  preview: {
    h2: 'See what your customers see.',
    sub: 'Get a closer look at how AI and Google present your business when potential customers search for the services you offer.',
    button: 'View Sample Report',
  },
  inside: {
    h2: 'Everything you need to know about your online visibility.',
    sub: 'One personalized report that shows where you stand, where you’re losing potential customers, and where your biggest opportunities are.',
    items: [
      ['AI Search Visibility', 'Does ChatGPT or Claude mention your business when someone searches for your services? See how often you appear, whether AI recommends you, and which websites it links to.'],
      ['Google Search Performance', 'Discover what potential customers are searching for, where your website ranks, and which searches could bring more business your way.'],
      ['Competitor Comparison', 'See how your business stacks up against competitors on Google and in AI search. Find out who’s getting more visibility and where you have room to catch up.'],
      ['Website Performance', 'Discover what could be stopping visitors from becoming customers, from slow-loading pages to a frustrating mobile experience.'],
      ['Missed Opportunities', 'Uncover valuable customer questions your website hasn’t answered, services that deserve more visibility, and gaps your competitors are already taking advantage of.'],
      ['Your 90-Day Action Plan', 'Get a prioritized roadmap for the next 30, 60, and 90 days, so you know exactly where to start, what to improve, and how to measure progress.'],
    ],
    button: 'Get My Free Audit',
  },
  steps: {
    h2: 'Three simple steps to get your report.',
    items: [
      ['Tell us about your business.', 'Enter your website, company name, target market, and email address.'],
      ['We run your audit.', 'We research how customers search for your services, test real-world questions across AI platforms, analyze your Google rankings, and compare your visibility with competitors.'],
      ['Get your personalized report in 24 hours.', 'Receive a comprehensive report in your inbox with clear findings, missed opportunities, and a 90-day action plan tailored to your business.'],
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
