// app/acptv/the-cost-of-fast-money/page.jsx
// Beyond the Story — companion article for Season One, Series 01.
// Template for the other eleven. Server component on the shared site shell.
// No lender or capital source is named anywhere.
import { bpStyles, BrokerNav, BrokerFooter, CAL, FORM } from '../../broker-programs/shared'

export const metadata = {
  title: 'The Cost of Fast Money — Beyond the Story | ACP TV',
  description:
    'What a merchant cash advance can really cost a business owner, how a cash-flow problem becomes a credit problem, and what a property owner can do before it reaches the building. The companion story to the ACP TV series.',
  alternates: { canonical: '/acptv/the-cost-of-fast-money' },
  openGraph: {
    type: 'article',
    url: 'https://www.acomacapitalpartners.com/acptv/the-cost-of-fast-money',
    siteName: 'Acoma Capital Partners',
    title: 'The Cost of Fast Money — Beyond the Story | ACP TV',
    description:
      'What a merchant cash advance can really cost a business owner, and what a property owner can do before it reaches the building.',
  },
}

const artStyles = `
.ar-hero { background:#202A54; padding:72px 0 56px; }
.ar-eyebrow { font-size:12px; font-weight:700; letter-spacing:0.22em; text-transform:uppercase; color:#F6D200; margin-bottom:18px; display:block; }
#bp .ar-h1 { font-size:clamp(34px,6vw,66px); font-weight:900; letter-spacing:-0.03em; line-height:1.0; color:#fff; text-transform:uppercase; margin:0; }
.ar-dek { margin-top:22px; font-size:18px; line-height:1.7; color:rgba(255,255,255,0.72); max-width:720px; }
.ar-disclosure { margin-top:24px; font-size:12px; line-height:1.6; color:rgba(255,255,255,0.45); max-width:720px; }

.ar-player { aspect-ratio:16/9; background:linear-gradient(135deg,#202A54,#11183a); position:relative; display:flex; align-items:center; justify-content:center; margin-top:-28px; }
.ar-player-bar { position:absolute; left:0; right:0; bottom:0; height:6px; background:#F6D200; }
.ar-play { width:72px; height:72px; border-radius:50%; background:rgba(255,255,255,0.12); border:2px solid rgba(255,255,255,0.6); display:flex; align-items:center; justify-content:center; }
.ar-play span { width:0; height:0; border-left:20px solid #fff; border-top:13px solid transparent; border-bottom:13px solid transparent; margin-left:5px; }
.ar-ribbon { position:absolute; top:18px; left:18px; background:#F6D200; color:#202A54; font-size:11px; font-weight:900; letter-spacing:0.12em; text-transform:uppercase; padding:7px 14px; }

.ar-body { max-width:760px; padding:60px 0 20px; }
#bp .ar-body h2 { font-size:26px; font-weight:900; color:#202A54; letter-spacing:-0.015em; line-height:1.2; margin:40px 0 14px; max-width:none; }
#bp .ar-body h2:first-child { margin-top:0; }
#bp .ar-body p { font-size:17px; line-height:1.85; color:#333; margin:0 0 18px; }
.ar-pull { border-left:4px solid #F6D200; padding:6px 0 6px 20px; margin:26px 0; font-size:19px; line-height:1.6; font-weight:700; color:#202A54; }
.ar-options { background:#f4f6f9; border-top:4px solid #2C9143; padding:30px 32px; margin:34px 0; }
#bp .ar-options h3 { font-size:16px; font-weight:900; letter-spacing:0.02em; text-transform:uppercase; color:#202A54; margin:0 0 12px; }
#bp .ar-options p { font-size:16px; margin:0 0 12px; color:#444; }
.ar-sources { margin-top:40px; padding-top:20px; border-top:1px solid #e4e8f0; }
.ar-sources h4 { font-size:12px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#8a93a3; margin:0 0 10px; }
.ar-sources p { font-size:13px; line-height:1.7; color:#777; margin:0 0 6px; }
.ar-sources a { color:#1179EC; text-decoration:none; }
@media(max-width:820px){ .ar-body { padding:40px 0 10px; } }
`

export default function CostOfFastMoneyPage() {
  return (
    <div id="bp">
      <style dangerouslySetInnerHTML={{ __html: bpStyles + artStyles }} />

      <div className="bp-colorbar">
        <span style={{ background: '#2C9143' }} /><span style={{ background: '#202A54' }} />
        <span style={{ background: '#1179EC' }} /><span style={{ background: '#F6D200' }} />
      </div>

      <BrokerNav current="acptv" />

      {/* HERO */}
      <section className="ar-hero">
        <div className="bp-wrap">
          <span className="ar-eyebrow">Beyond the Story · Season One</span>
          <h1 className="ar-h1">The Cost of Fast Money</h1>
          <p className="ar-dek">
            A business owner with a $1.2 million property reaches for a merchant cash advance
            to get through a tight stretch. Here is how that decision can work its way all the
            way to the building, and what a property owner can do before it does.
          </p>
          <p className="ar-disclosure">
            Carl is a composite character inspired by the experiences of several clients. Names
            and details have been changed. The financing figures below are illustrative examples,
            not the terms of any one deal.
          </p>
        </div>
      </section>

      {/* VIDEO SLOT */}
      <section>
        <div className="bp-wrap">
          <div className="ar-player" style={{ background: "linear-gradient(135deg, rgba(32,42,84,0.70), rgba(17,24,58,0.78)), url('/deal-closing.jpg') center/cover" }}>
            <span className="ar-ribbon">Premieres Jan 8</span>
            <div className="ar-play" aria-hidden="true"><span /></div>
            <div className="ar-player-bar" />
          </div>
        </div>
      </section>

      {/* ARTICLE */}
      <section>
        <div className="bp-wrap ar-body">
          <h2>It started with a cash advance</h2>
          <p>
            Carl owns a commercial property worth about $1.2 million. Today he is facing the
            possibility of losing it, and it started with a merchant cash advance. Like a lot of
            owners, Carl needed capital and needed it quickly. The advance was easy to get. Less
            paperwork, money in days, no long bank approval. Getting the money was never the
            problem. What happened after he got it was.
          </p>
          <p>
            A merchant cash advance is not a loan in the usual sense. It is an advance against
            future receipts, and it is priced with a factor rate instead of an interest rate.
            Say a business takes $100,000 at a factor rate of 1.4. It owes back $140,000. Spread
            over about 130 business days, that is more than $5,000 a week coming straight out of
            the account. That is an example, not Carl&apos;s actual advance, but it shows how fast the
            money going out can outrun the money coming in.
          </p>

          <h2>The domino effect</h2>
          <p>
            As the payments came out, Carl had less left for his credit cards and his other
            obligations. When the payments on one advance get hard to carry, an owner is often
            offered another one to cover the first. That buys a little room and adds a second
            payment. Taking more than one advance against the same revenue is called stacking,
            and the revenue has not gone up. Something has to give.
          </p>
          <p>
            For Carl it was his credit. As he fell behind on other accounts, his score dropped.
            A cash-flow problem had quietly turned into a credit problem. He still owned the same
            building, but his ability to borrow against it had changed, because traditional
            lenders look past the value of the property to the credit history and the documented
            ability to repay.
          </p>

          <p className="ar-pull">
            Carl had gone from needing money to run his business to needing money to protect
            what he already owned.
          </p>

          <h2>What fast money really costs</h2>
          <p>
            Merchant cash advances use factor rates rather than stated interest, so the real cost
            is easy to underestimate. Annualized, it often works out to 40 percent or more, and in
            some cases past 100 percent. At that point an owner can end up taking on expensive
            money to make payments on money that was already expensive. The question is how long
            any business can carry that before it is raising capital just to pay back capital.
          </p>
          <p>
            Meanwhile the first mortgage on the property still comes due every month. As Carl&apos;s
            cash thinned out, he started falling behind on it. Under other circumstances he might
            have refinanced, cleared some of the pressure, and bought himself time. But his credit
            had been damaged by the missed payments, and conventional financing was no longer
            within reach. He owned a $1.2 million property and could not borrow against it to
            protect it. Eventually the first mortgage lender foreclosed.
          </p>

          <h2>There is usually a conversation worth having first</h2>
          <p>
            The hard part of Carl&apos;s story is how many owners are somewhere on that same path right
            now. Some are on their first advance. Some are considering their third. Some are
            already behind on a mortgage. If you own commercial real estate, it is worth knowing
            there are financing options outside of conventional bank lending, and there are
            underwriters who weigh the value and the equity in your property more heavily than a
            credit score that has taken a hit.
          </p>

          <div className="ar-options">
            <h3>What the options look like</h3>
            <p>
              Acoma arranges equity-based financing for owners in exactly this spot: financing
              that leans on the value and available equity in the property rather than on a
              perfect credit file or a full tax package. Used early, it can clear an advance,
              steady the cash flow, and protect the building.
            </p>
            <p>
              Acoma is a commercial real estate brokerage. It arranges and places the financing,
              it is not the lender, and nobody is promising an approval. Not every owner qualifies,
              and any financing secured by your property can put that property at risk if the
              payments are not made. That is the honest trade, and it is why the time to look at it
              is before you sign another advance or miss another mortgage payment.
            </p>
          </div>

          <div className="ar-sources">
            <h4>Sources</h4>
            <p>
              Federal Trade Commission, Strictly Business Forum staff perspective (February 2020)
              — merchant cash advance structure, stacking, and estimated triple-digit APRs.{' '}
              <a href="https://www.ftc.gov/system/files/documents/reports/staff-perspective-paper-ftcs-strictly-business-forum/strictly_business_forum_staff_perspective.pdf" target="_blank" rel="noreferrer">ftc.gov</a>
            </p>
            <p>
              Nav, &ldquo;What Is a Credit Card Processing Loan?&rdquo; — effective rates of 40 percent
              or more, sometimes over 100 percent; the equivalent APR depends on repayment timing
              and terms.{' '}
              <a href="https://www.nav.com/business-financing-options/credit-card-processing-loans-638689/" target="_blank" rel="noreferrer">nav.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bp-section bp-section-navy" style={{ borderTop: 'none' }}>
        <div className="bp-wrap bp-cta-block">
          <h2 className="bp-white">If Carl&apos;s story sounds like yours, let&apos;s talk.</h2>
          <p className="bp-muted-white">
            Send the basics on your property and get a straight read on whether there is a path,
            usually the same day. No cost to ask, and no advance fee, ever.
          </p>
          <div className="bp-cta-row">
            <a href={CAL} target="_blank" rel="noreferrer" className="bp-btn-yellow">Schedule A Call</a>
            <a href={FORM} className="bp-btn-green">Start Your File</a>
            <a href="/acptv" className="bp-btn-ghost-white">← Back to ACP TV</a>
          </div>
          <p className="bp-cta-phone"><a href="tel:7207721327">(720) 772-1327</a> &nbsp;·&nbsp; Gino Rodrigues &nbsp;·&nbsp; Acoma Capital Partners</p>
        </div>
      </section>

      <BrokerFooter />
    </div>
  )
}
