// app/acptv/the-cost-of-fast-money/page.jsx
// Beyond the Story — companion article, Series 01, inside the ACP TV channel shell.
// Honest placeholders only; no lender or capital source named anywhere.
import Link from 'next/link'
import { BASE_CSS, TVHeader, TVFooter, CAL } from '../shell'

export const metadata = {
  title: 'The Cost of Fast Money — Beyond the Story | ACP TV',
  description: 'What a merchant cash advance can really cost a business owner, how a cash-flow problem becomes a credit problem, and what a property owner can do before it reaches the building.',
  alternates: { canonical: '/acptv/the-cost-of-fast-money' },
  openGraph: {
    type: 'article', url: 'https://www.acomacapitalpartners.com/acptv/the-cost-of-fast-money', siteName: 'Acoma Capital Partners',
    title: 'The Cost of Fast Money — Beyond the Story | ACP TV',
    description: 'What a merchant cash advance can really cost a business owner, and what a property owner can do before it reaches the building.',
  },
}

const css = `
#acptv .top { background:var(--cream); padding:56px 0 44px; }
#acptv .top-grid { display:grid; grid-template-columns:1fr 1fr; gap:46px; align-items:center; }
#acptv .top img { width:100%; box-shadow:0 20px 50px rgba(21,34,42,0.28); }
#acptv .eyb { font-size:12px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:var(--olive); margin-bottom:14px; }
#acptv .top h1 { font-family:'Bebas Neue',sans-serif; font-size:clamp(34px,5vw,60px); line-height:0.96; color:var(--ink); margin-bottom:16px; }
#acptv .dek { font-size:17px; line-height:1.7; color:var(--slate); margin-bottom:14px; }
#acptv .when { font-size:12px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--muted); }
#acptv .disc { margin-top:16px; font-size:12px; line-height:1.6; color:var(--muted); border-left:3px solid var(--olive); padding-left:14px; max-width:58ch; }
#acptv .art { background:#fff; padding:60px 0 20px; }
#acptv .art-in { max-width:720px; margin:0 auto; }
#acptv .art-in h2 { font-family:'Bebas Neue',sans-serif; font-size:30px; color:var(--ink); line-height:1.05; margin:36px 0 14px; letter-spacing:0.01em; }
#acptv .art-in h2:first-child { margin-top:0; }
#acptv .art-in p { font-size:17px; line-height:1.85; color:#3a4a52; margin:0 0 18px; }
#acptv .pull { border-left:4px solid var(--olive); padding:6px 0 6px 20px; margin:26px 0; font-size:19px; line-height:1.55; font-weight:700; color:var(--slate); }
#acptv .opt { background:var(--cream); border-left:4px solid var(--slate); padding:28px 30px; margin:34px 0; }
#acptv .opt h3 { font-size:15px; font-weight:900; letter-spacing:0.02em; text-transform:uppercase; color:var(--slate); margin-bottom:12px; }
#acptv .opt p { font-size:16px; margin:0 0 12px; color:#49585f; }
#acptv .src { margin-top:40px; padding-top:18px; border-top:1px solid #e3dcc9; }
#acptv .src h4 { font-size:12px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:var(--muted); margin:0 0 10px; }
#acptv .src p { font-size:13px; line-height:1.7; color:#7d878d; margin:0 0 6px; }
#acptv .src a { color:var(--slate); font-weight:600; }
#acptv .cta { background:var(--ink); padding:66px 0; text-align:center; }
#acptv .cta h2 { font-family:'Bebas Neue',sans-serif; font-size:clamp(28px,3.6vw,46px); color:var(--cream); margin-bottom:14px; }
#acptv .cta p { font-size:16px; line-height:1.7; color:rgba(240,232,216,0.72); max-width:560px; margin:0 auto 26px; }
#acptv .cta-row { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
#acptv .phone { margin-top:22px; font-size:13px; color:rgba(240,232,216,0.45); }
#acptv .phone a { color:rgba(240,232,216,0.75); font-weight:600; }
@media(max-width:860px){ #acptv .top-grid { grid-template-columns:1fr; gap:26px; } #acptv .art { padding:42px 0 10px; } }
`

export default function CostOfFastMoney() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="beyond" />

      <section className="top">
        <div className="wrap top-grid">
          <img src="/acptv-poster.png" alt="The Cost of Fast Money — a three-part documentary from Acoma Capital Partners" />
          <div>
            <p className="eyb">Beyond the Story · Season One</p>
            <h1>The Cost of Fast Money</h1>
            <p className="dek">A business owner with a $1.2 million property reaches for a merchant cash advance to get through a tight stretch. Here is how that decision can work its way all the way to the building, and what a property owner can do before it does.</p>
            <p className="when">Trailer premieres January 8 · Episodes January 11, 13, 15</p>
            <p className="disc">Carl is a composite character inspired by the experiences of several clients. Names and details have been changed. The financing figures below are illustrative examples, not the terms of any one deal.</p>
          </div>
        </div>
      </section>

      <section className="art">
        <div className="wrap art-in">
          <h2>It started with a cash advance</h2>
          <p>Carl owns a commercial property worth about $1.2 million. Today he is facing the possibility of losing it, and it started with a merchant cash advance. Like a lot of owners, Carl needed capital and needed it quickly. The advance was easy to get. Less paperwork, money in days, no long bank approval. Getting the money was never the problem. What happened after he got it was.</p>
          <p>A merchant cash advance is not a loan in the usual sense. It is an advance against future receipts, and it is priced with a factor rate instead of an interest rate. Say a business takes $100,000 at a factor rate of 1.4. It owes back $140,000. Spread over about 130 business days, that is more than $5,000 a week coming straight out of the account. That is an example, not Carl&apos;s actual advance, but it shows how fast the money going out can outrun the money coming in.</p>

          <h2>The domino effect</h2>
          <p>As the payments came out, Carl had less left for his credit cards and his other obligations. When the payments on one advance get hard to carry, an owner is often offered another one to cover the first. That buys a little room and adds a second payment. Taking more than one advance against the same revenue is called stacking, and the revenue has not gone up. Something has to give.</p>
          <p>For Carl it was his credit. As he fell behind on other accounts, his score dropped. A cash-flow problem had quietly turned into a credit problem. He still owned the same building, but his ability to borrow against it had changed, because traditional lenders look past the value of the property to the credit history and the documented ability to repay.</p>

          <p className="pull">Carl had gone from needing money to run his business to needing money to protect what he already owned.</p>

          <h2>What fast money really costs</h2>
          <p>Merchant cash advances use factor rates rather than stated interest, so the real cost is easy to underestimate. Annualized, it often works out to 40 percent or more, and in some cases past 100 percent. At that point an owner can end up taking on expensive money to make payments on money that was already expensive. The question is how long any business can carry that before it is raising capital just to pay back capital.</p>
          <p>Meanwhile the first mortgage on the property still comes due every month. As Carl&apos;s cash thinned out, he started falling behind on it. Under other circumstances he might have refinanced, cleared some of the pressure, and bought himself time. But his credit had been damaged by the missed payments, and conventional financing was no longer within reach. He owned a $1.2 million property and could not borrow against it to protect it. Eventually the first mortgage lender foreclosed.</p>

          <h2>There is usually a conversation worth having first</h2>
          <p>The hard part of Carl&apos;s story is how many owners are somewhere on that same path right now. Some are on their first advance. Some are considering their third. Some are already behind on a mortgage. If you own commercial real estate, it is worth knowing there are financing options outside of conventional bank lending, and there are underwriters who weigh the value and the equity in your property more heavily than a credit score that has taken a hit.</p>

          <div className="opt">
            <h3>What the options look like</h3>
            <p>Acoma arranges equity-based financing for owners in exactly this spot: financing that leans on the value and available equity in the property rather than on a perfect credit file or a full tax package. Used early, it can clear an advance, steady the cash flow, and protect the building.</p>
            <p>Acoma is a commercial real estate brokerage. It arranges and places the financing, it is not the lender, and nobody is promising an approval. Not every owner qualifies, and any financing secured by your property can put that property at risk if the payments are not made. That is the honest trade, and it is why the time to look at it is before you sign another advance or miss another mortgage payment.</p>
          </div>

          <div className="src">
            <h4>Sources</h4>
            <p>Federal Trade Commission, Strictly Business Forum staff perspective (February 2020) — merchant cash advance structure, stacking, and estimated triple-digit APRs. <a href="https://www.ftc.gov/system/files/documents/reports/staff-perspective-paper-ftcs-strictly-business-forum/strictly_business_forum_staff_perspective.pdf" target="_blank" rel="noreferrer">ftc.gov</a></p>
            <p>Nav, &ldquo;What Is a Credit Card Processing Loan?&rdquo; — effective rates of 40 percent or more, sometimes over 100 percent; the equivalent APR depends on repayment timing and terms. <a href="https://www.nav.com/business-financing-options/credit-card-processing-loans-638689/" target="_blank" rel="noreferrer">nav.com</a></p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>If Carl&apos;s story sounds like yours, let&apos;s talk.</h2>
          <p>Send the basics on your property and get a straight read on whether there is a path, usually the same day. No cost to ask, and no advance fee, ever.</p>
          <div className="cta-row">
            <a href={CAL} target="_blank" rel="noreferrer" className="btn btn-olive">Schedule a call</a>
            <Link href="/acptv" className="btn btn-line">Back to ACP TV</Link>
          </div>
          <p className="phone"><a href="tel:7207721327">(720) 772-1327</a> · Gino Rodrigues · Acoma Capital Partners</p>
        </div>
      </section>

      <TVFooter />
    </div>
  )
}
