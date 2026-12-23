// app/commercial-loan-questions/page.jsx
// Borrower questions, answered with the terms already published on the program pages.
import Link from 'next/link'
import { bpStyles, BrokerNav, BrokerFooter, JsonLd, CAL, EMAIL } from '../broker-programs/shared'

const title = 'Commercial Loan Questions, Answered | Acoma Capital Partners'
const description = 'Turned down over your tax returns? Straight answers on bank statement, lite doc, no doc, rental and bridge financing for commercial and investment property.'
const url = 'https://www.acomacapitalpartners.com/commercial-loan-questions'

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', siteName: 'Acoma Capital Partners', title, description, url },
}

// Each answer is a list of paragraphs. The first one answers the question on its own.
const groups = [
  {
    label: 'When the Bank Says No',
    items: [
      {
        q: 'The bank turned me down because of my tax returns. Do I still have options?',
        a: [
          'Yes. Some commercial loans are qualified on your business bank statements, on the property, or on your credit and equity instead of your tax returns.',
          'Tax returns are built to lower what you owe. That is good at tax time and bad at the bank. If the business earns more than the return shows, a turndown on the return is not the last word on the deal.',
        ],
        link: ['/commercial-loans', 'Compare the programs'],
      },
      {
        q: 'Can I get a commercial property loan without tax returns?',
        a: [
          'Yes, if the deal fits. Bank statement, lite doc and no doc programs do not use tax returns to qualify you.',
          'Which one fits depends on who occupies the property, your credit, and how much equity you have. Every loan still goes through underwriting.',
        ],
      },
    ],
  },
  {
    label: 'The Programs',
    items: [
      {
        q: 'How does a commercial bank statement loan work?',
        a: [
          'Twelve months of business bank statements take the place of tax returns. The program is for owners who run their business from the building.',
          'Loan sizes run from $100K to $2M, up to 80 percent of the property value, with credit starting at 650. You can use it to buy, refinance or take cash out.',
        ],
        link: ['/broker-programs/bank-statement', 'Bank statement program terms'],
      },
      {
        q: 'What is the difference between lite doc and no doc?',
        a: [
          'Lite doc cuts the paperwork. No doc cuts it further, and asks for stronger credit and more equity in return.',
          'Lite doc skips tax returns and the 4506-T. It goes from $100K to $2M, up to 80 percent of value, with credit starting at 650.',
          'No doc also skips bank statements and operating statements. It goes from $100K to $1M, up to 75 percent of value, with credit starting at 700. The appraiser may still ask for income documents on the property.',
        ],
        link: ['/broker-programs/no-doc', 'No doc program terms'],
      },
      {
        q: 'Can I finance a one to four unit rental without showing personal income?',
        a: [
          'Yes, when it is an investment property. The loan is qualified on the property and your credit, up to 75 percent of value.',
          'These are business-purpose loans. A home you live in does not qualify. They also carry a prepayment schedule, so read it before you commit.',
        ],
      },
      {
        q: 'When does a bridge loan make sense?',
        a: [
          'When the deal cannot wait on a bank and you have a clear way to pay the loan off. A bridge loan is short-term money, qualified on the property and that exit.',
          'We arrange bridge loans from $100K to $20M on most commercial property types. If you do not have an exit yet, work that out first.',
        ],
        link: ['/commercial-loans#bridge', 'More on bridge financing'],
      },
    ],
  },
  {
    label: 'Your Deal',
    items: [
      {
        q: 'What kinds of property can be financed?',
        a: [
          'Office, retail, warehouse, self-storage, light industrial, automotive, commercial mixed-use, mobile home parks, restaurants, bars and day care.',
          'Investors can also finance one to four unit rentals and apartment buildings of five units or more.',
        ],
      },
      {
        q: 'What do I need to send to find out if my deal fits?',
        a: [
          'Four things: the property address, the price or value, the amount you want to borrow, and a rough idea of your credit.',
          'That is enough to tell you which program to look at, or that the deal does not work.',
        ],
        link: ['/#submit-deal', 'Submit a deal'],
      },
      {
        q: 'What should I plan to pay for before closing?',
        a: [
          'The appraisal, for sure. Once your deal clears pre-approval and goes into loan processing, you pay for it.',
          'Some deals also need a Phase I environmental report, and you pay for that too. You review written terms before you spend money on either one.',
        ],
      },
    ],
  },
  {
    label: 'Working With Acoma',
    items: [
      {
        q: 'Is Acoma Capital Partners a lender?',
        a: [
          'No. Acoma is a licensed real estate company in Denver that brokers commercial loans. The money comes from third-party capital sources.',
          'We take your file to the sources that fit it, and you deal with one person from the first call to closing.',
        ],
      },
      {
        q: 'Do you work outside Colorado?',
        a: [
          'Yes. We arrange commercial financing nationwide, except California and Arizona. We do not do deals in either state.',
          'Property sales are different. We handle those directly in Colorado and through licensed local partners in other states.',
        ],
      },
    ],
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url,
  mainEntity: groups.flatMap((g) => g.items).map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.join(' ') },
  })),
}

const faqStyles = `
#bp .faq-h1 { font-size:clamp(38px,5.6vw,72px); line-height:1.05; max-width:960px; text-transform:none; margin-bottom:28px; }
#bp .bp-hero .bp-hero-sub { margin-bottom:40px; }
.faq-group { display:grid; grid-template-columns:260px 1fr; gap:64px; }
#bp .faq-group h2 { font-size:clamp(24px,2.4vw,32px); }
.faq-item { padding:0 0 40px; margin:0 0 40px; border-bottom:1px solid #e4e8f0; max-width:760px; }
.faq-item:last-child { padding-bottom:0; margin-bottom:0; border-bottom:none; }
#bp .faq-item h3 { font-size:22px; font-weight:700; line-height:1.35; color:#202A54; margin-bottom:14px; }
#bp .faq-item p { font-size:17px; line-height:1.75; color:#444; margin-bottom:12px; }
.faq-item a { display:inline-block; margin-top:4px; font-size:15px; font-weight:700; color:#1179EC; }
@media(max-width:820px){ .faq-group { grid-template-columns:1fr; gap:20px; } }
`

export default function CommercialLoanQuestions() {
  return (
    <div id="bp">
      <style dangerouslySetInnerHTML={{ __html: bpStyles + faqStyles }} />
      <JsonLd data={faqJsonLd} />
      <BrokerNav />

      <section className="bp-hero">
        <div className="bp-wrap">
          <h1 className="bp-h1 faq-h1">Commercial loan questions, answered straight.</h1>
          <p className="bp-hero-sub">For owners and investors whose deal is stronger than their tax return.</p>
          <div className="bp-cta-row">
            <Link href="/#submit-deal" className="bp-btn-yellow">Submit a Deal</Link>
            <a href={CAL} target="_blank" rel="noreferrer" className="bp-btn-ghost-white">Schedule A Call</a>
          </div>
        </div>
      </section>

      {groups.map((g, i) => (
        <section key={g.label} className={'bp-section' + (i % 2 ? ' bp-section-off' : '')}>
          <div className="bp-wrap faq-group">
            <h2>{g.label}</h2>
            <div>
              {g.items.map(({ q, a, link }) => (
                <div key={q} className="faq-item">
                  <h3>{q}</h3>
                  {a.map((p) => <p key={p}>{p}</p>)}
                  {link ? <a href={link[0]}>{link[1]}</a> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bp-section bp-section-navy">
        <div className="bp-wrap bp-cta-block">
          <h2 className="bp-white">Send us the deal.</h2>
          <p className="bp-muted-white">The address, the value, the loan you need and a rough idea of your credit. If it does not work, we will tell you that too.</p>
          <div className="bp-cta-row">
            <Link href="/#submit-deal" className="bp-btn-yellow">Submit a Deal</Link>
            <a href={EMAIL} className="bp-btn-ghost-white">Email Gino</a>
          </div>
        </div>
      </section>

      <BrokerFooter />
    </div>
  )
}
