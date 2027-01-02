// app/acptv/page.jsx
// ACP TV — Acoma Capital Partners' owned media destination.
// Built as a TV-station newsroom, not a streaming catalog. Light body on the
// site's navy/yellow brand. Unlinked from nav/footer until approved.
import { bpStyles, BrokerNav, BrokerFooter, CAL, FORM } from '../broker-programs/shared'

export const metadata = {
  title: 'ACP TV — An Acoma Capital Partners Media Network',
  description:
    'Real estate, real challenges, real stories. Short documentary series on the financing problems business and property owners actually face, hosted by Gino from Acoma. Watch, read the companion story, and find out what the options are.',
  alternates: { canonical: '/acptv' },
  openGraph: {
    type: 'website',
    url: 'https://www.acomacapitalpartners.com/acptv',
    siteName: 'Acoma Capital Partners',
    title: 'ACP TV — An Acoma Capital Partners Media Network',
    description:
      'Real estate, real challenges, real stories. Short documentary series on the financing problems business and property owners actually face.',
  },
}

// Season One — The Other Side of Capital.
// Each show points at the Acoma program that fits the borrower it was built from.
// No lender or capital source is ever named.
const SHOWS = [
  { month: 'January',   title: 'The Cost of Fast Money',                         problem: 'A business owner buried under a merchant cash advance.',          program: 'Equity-based refinancing', slug: 'the-cost-of-fast-money', live: true },
  { month: 'February',  title: "The Deal a Bank Couldn't Close",                  problem: 'A clean deal the bank turned down anyway.',                       program: 'No Doc / Bank Statement',  slug: null, live: false },
  { month: 'March',     title: 'When Good Properties Have Bad Credit',            problem: 'A strong building behind a damaged credit score.',                program: 'DSCR',                     slug: null, live: false },
  { month: 'April',     title: 'The Hidden Cost of Short-Term Capital',           problem: 'Trapped in a refinance-and-maturity cycle.',                      program: 'Permanent refinance',      slug: null, live: false },
  { month: 'May',       title: 'When Inherited Real Estate Becomes a Burden',     problem: 'Heirs holding property they cannot carry.',                       program: 'Silver Tsunami / Sale',    slug: null, live: false },
  { month: 'June',      title: 'The Cash Buyer Wins Again',                       problem: 'Losing every deal to all-cash offers.',                           program: 'Fast50',                   slug: null, live: false },
  { month: 'July',      title: "When the Tax Returns Don't Tell the Whole Story", problem: 'Self-employed income the returns hide.',                          program: 'Bank Statement',           slug: null, live: false },
  { month: 'August',    title: "The Landlord Who Couldn't Retire",               problem: 'Decades of equity he cannot reach.',                              program: 'Silver Tsunami',           slug: null, live: false },
  { month: 'September', title: 'When the Balloon Payment Comes Due',              problem: 'A maturity with no refinance in sight.',                          program: 'Bridge / refinance takeout', slug: null, live: false },
  { month: 'October',   title: 'The Business That Outgrew Its Building',          problem: 'A company that needs a bigger home.',                             program: 'Owner-occupied purchase',  slug: null, live: false },
  { month: 'November',  title: 'Property Rich, Cash Poor',                        problem: 'All equity, no working capital.',                                 program: 'Fast50 cash-out',          slug: null, live: false },
  { month: 'December',  title: 'The Second Chance',                               problem: 'Rebuilding after a credit event.',                                program: 'DSCR / Bank Statement',    slug: null, live: false },
]

const EPISODES = [
  { n: '01', date: 'Jan 11', title: 'It Started With a Cash Advance', dek: 'Why owners reach for an MCA, and what the money starts to cost.', img: '/program-bank-statement.jpg' },
  { n: '02', date: 'Jan 13', title: 'The Domino Effect',             dek: 'How a cash-flow problem turns into a credit problem.', img: '/program-lite-doc.jpg' },
  { n: '03', date: 'Jan 15', title: 'A $1.2 Million Property on the Line', dek: 'What happens when the pressure reaches the property itself.', img: '/program-no-doc.jpg' },
]

const tvStyles = `
.tv-masthead { background:#202A54; padding:64px 0 52px; position:relative; overflow:hidden; }
.tv-masthead::after { content:''; position:absolute; right:-80px; top:-80px; width:320px; height:320px; background:radial-gradient(circle, rgba(246,210,0,0.16), transparent 70%); }
.tv-eyebrow { font-size:12px; font-weight:700; letter-spacing:0.24em; text-transform:uppercase; color:#F6D200; margin-bottom:18px; display:block; }
#bp .tv-mast-h1 { font-size:clamp(46px,9vw,104px); font-weight:900; letter-spacing:-0.04em; line-height:0.9; color:#fff; text-transform:uppercase; margin:0; }
.tv-mast-tag { margin-top:20px; font-size:15px; font-weight:700; letter-spacing:0.16em; text-transform:uppercase; color:rgba(255,255,255,0.6); }
.tv-mast-dek { margin-top:22px; font-size:17px; line-height:1.7; color:rgba(255,255,255,0.72); max-width:640px; }

.tv-lead { padding:80px 0; }
.tv-lead-grid { display:grid; grid-template-columns:1.25fr 1fr; gap:56px; align-items:center; }
.tv-player { position:relative; aspect-ratio:16/9; background:linear-gradient(135deg,#202A54,#11183a); overflow:hidden; display:flex; align-items:center; justify-content:center; }
.tv-player-bar { position:absolute; left:0; right:0; bottom:0; height:6px; background:#F6D200; }
.tv-play { width:76px; height:76px; border-radius:50%; background:rgba(255,255,255,0.12); border:2px solid rgba(255,255,255,0.6); display:flex; align-items:center; justify-content:center; }
.tv-play span { display:block; width:0; height:0; border-left:22px solid #fff; border-top:14px solid transparent; border-bottom:14px solid transparent; margin-left:6px; }
.tv-ribbon { position:absolute; top:18px; left:18px; background:#F6D200; color:#202A54; font-size:11px; font-weight:900; letter-spacing:0.12em; text-transform:uppercase; padding:7px 14px; }
.tv-lead-eyebrow { font-size:12px; font-weight:700; letter-spacing:0.2em; text-transform:uppercase; color:#1179EC; margin-bottom:14px; }
#bp .tv-lead-title { font-size:clamp(30px,4vw,50px); font-weight:900; color:#202A54; letter-spacing:-0.025em; line-height:1.05; margin:0 0 18px; }
.tv-lead-dek { font-size:17px; line-height:1.75; color:#555; margin-bottom:26px; max-width:48ch; }
.tv-lead-ctas { display:flex; gap:14px; flex-wrap:wrap; align-items:center; }
.tv-btn-ghost { display:inline-block; padding:15px 30px; border:2px solid #cdd4e0; color:#202A54; font-size:12px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; text-decoration:none; }
.tv-disclosure { margin-top:22px; font-size:12px; line-height:1.6; color:#8a93a3; max-width:52ch; }

.tv-eps { padding:24px 0 8px; }
.tv-eps-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:34px; }
.tv-ep { border:1px solid #e4e8f0; background:#fff; }
.tv-ep-thumb { aspect-ratio:16/9; background:#eef1f5; position:relative; display:flex; align-items:flex-end; }
.tv-ep-date { background:#202A54; color:#fff; font-size:11px; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; padding:6px 12px; margin:12px; }
.tv-ep-body { padding:22px 24px 26px; }
.tv-ep-n { font-size:12px; font-weight:900; letter-spacing:0.14em; color:#1179EC; }
#bp .tv-ep-title { font-size:19px; font-weight:900; color:#202A54; letter-spacing:-0.01em; line-height:1.2; margin:8px 0 8px; }
.tv-ep-dek { font-size:14px; line-height:1.65; color:#666; }

.tv-shows-head { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:16px; }
.tv-shows-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:40px; }
.tv-show { border:1px solid #e4e8f0; border-top:4px solid #1179EC; background:#fff; padding:26px 24px 24px; display:flex; flex-direction:column; }
.tv-show-live { border-top-color:#2C9143; }
.tv-show-month { font-size:11px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#aab; margin-bottom:10px; }
#bp .tv-show-title { font-size:20px; font-weight:900; color:#202A54; letter-spacing:-0.015em; line-height:1.12; margin:0 0 10px; }
.tv-show-problem { font-size:14px; line-height:1.6; color:#666; margin-bottom:18px; flex:1; }
.tv-show-foot { display:flex; align-items:center; justify-content:space-between; gap:12px; border-top:1px solid #eef1f5; padding-top:14px; }
.tv-show-prog { font-size:11px; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; color:#202A54; }
.tv-show-status { font-size:11px; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; color:#8a93a3; }
.tv-show-link { font-size:11px; font-weight:900; letter-spacing:0.1em; text-transform:uppercase; color:#2C9143; text-decoration:none; }

.tv-anchor { background:#f4f6f9; }
.tv-anchor-grid { display:grid; grid-template-columns:200px 1fr; gap:44px; align-items:center; }
.tv-anchor-badge { width:200px; height:200px; background:#202A54; display:flex; align-items:center; justify-content:center; position:relative; }
.tv-anchor-badge span { font-family:'Poppins',sans-serif; font-weight:900; font-size:64px; color:#F6D200; letter-spacing:-0.04em; }
.tv-anchor-badge::after { content:''; position:absolute; inset:0; border:3px solid #F6D200; transform:translate(12px,12px); z-index:-1; }
#bp .tv-anchor h2 { margin-bottom:16px; }
.tv-anchor p { font-size:16px; line-height:1.8; color:#555; max-width:60ch; }

@media(max-width:900px){
  .tv-lead-grid { grid-template-columns:1fr; gap:32px; }
  .tv-eps-grid { grid-template-columns:1fr; }
  .tv-shows-grid { grid-template-columns:1fr; }
  .tv-anchor-grid { grid-template-columns:1fr; gap:28px; text-align:left; }
  .tv-anchor-badge { width:140px; height:140px; }
  .tv-anchor-badge span { font-size:44px; }
}
`

export default function ACPTVPage() {
  return (
    <div id="bp">
      <style dangerouslySetInnerHTML={{ __html: bpStyles + tvStyles }} />

      <div className="bp-colorbar">
        <span style={{ background: '#2C9143' }} /><span style={{ background: '#202A54' }} />
        <span style={{ background: '#1179EC' }} /><span style={{ background: '#F6D200' }} />
      </div>

      <BrokerNav current="acptv" />

      {/* MASTHEAD */}
      <section className="tv-masthead" style={{ background: "linear-gradient(rgba(32,42,84,0.88), rgba(32,42,84,0.95)), url('/hero.jpeg') center/cover" }}>
        <div className="bp-wrap">
          <span className="tv-eyebrow">An Acoma Capital Partners Media Network</span>
          <h1 className="tv-mast-h1">ACP TV</h1>
          <p className="tv-mast-tag">Real Estate · Real Challenges · Real Stories</p>
          <p className="tv-mast-dek">
            Short documentary series on the financing problems business and property owners
            actually run into. Watch the story, read what is really going on underneath it,
            and find out what the options are.
          </p>
        </div>
      </section>

      {/* NOW FEATURED — LEAD SEGMENT */}
      <section className="tv-lead">
        <div className="bp-wrap tv-lead-grid">
          <div className="tv-player" style={{ background: "linear-gradient(135deg, rgba(32,42,84,0.70), rgba(17,24,58,0.78)), url('/deal-closing.jpg') center/cover" }}>
            <span className="tv-ribbon">Premieres Jan 8</span>
            <div className="tv-play" aria-hidden="true"><span /></div>
            <div className="tv-player-bar" />
          </div>
          <div>
            <p className="tv-lead-eyebrow">Now Featured · Season One</p>
            <h2 className="tv-lead-title">The Cost of Fast Money</h2>
            <p className="tv-lead-dek">
              A business owner with a $1.2 million property takes a merchant cash advance to
              get through a tight stretch. A three-part story on how fast money can end up
              costing far more than the amount borrowed, and what a property owner can do
              before it reaches the building.
            </p>
            <div className="tv-lead-ctas">
              <a href="/acptv/the-cost-of-fast-money" className="bp-btn-yellow">Read the Story →</a>
              <span className="tv-btn-ghost" style={{ opacity: 0.6 }}>Trailer premieres Jan 8</span>
            </div>
            <p className="tv-disclosure">
              Carl is a composite character inspired by several client experiences. Names and
              details have been changed. Financing figures shown are illustrative.
            </p>
          </div>
        </div>
      </section>

      {/* LATEST EPISODES */}
      <section className="bp-section tv-eps" style={{ paddingTop: 0, borderTop: 'none' }}>
        <div className="bp-wrap">
          <p className="bp-section-label">This Week on ACP TV</p>
          <div className="bp-rule" />
          <h2>The Cost of Fast Money, in three parts.</h2>
          <div className="tv-eps-grid">
            {EPISODES.map((e) => (
              <article key={e.n} className="tv-ep">
                <div className="tv-ep-thumb" style={{ background: `linear-gradient(to top, rgba(32,42,84,0.45), rgba(32,42,84,0.10)), url('${e.img}') center/cover` }}><span className="tv-ep-date">Premieres {e.date}</span></div>
                <div className="tv-ep-body">
                  <span className="tv-ep-n">Episode {e.n}</span>
                  <h3 className="tv-ep-title">{e.title}</h3>
                  <p className="tv-ep-dek">{e.dek}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE SHOWS — SEASON ONE */}
      <section className="bp-section bp-section-off">
        <div className="bp-wrap">
          <div className="tv-shows-head">
            <div>
              <p className="bp-section-label">Acoma Capital Partners Presents</p>
              <div className="bp-rule" />
              <h2 style={{ marginBottom: 0 }}>Season One · The Other Side of Capital</h2>
            </div>
            <p style={{ fontSize: 14, color: '#8a93a3', fontWeight: 700, letterSpacing: '0.04em' }}>One new series a month</p>
          </div>
          <div className="tv-shows-grid">
            {SHOWS.map((s) => (
              <article key={s.title} className={'tv-show' + (s.live ? ' tv-show-live' : '')}>
                <span className="tv-show-month">{s.month}</span>
                <h3 className="tv-show-title">{s.title}</h3>
                <p className="tv-show-problem">{s.problem}</p>
                <div className="tv-show-foot">
                  <span className="tv-show-prog">{s.program}</span>
                  {s.live
                    ? <a className="tv-show-link" href={'/acptv/' + s.slug}>Watch →</a>
                    : <span className="tv-show-status">Coming {s.month}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE ANCHOR */}
      <section className="bp-section tv-anchor">
        <div className="bp-wrap tv-anchor-grid">
          <div className="tv-anchor-badge" aria-hidden="true"><span>G</span></div>
          <div>
            <p className="bp-section-label">Your Host</p>
            <div className="bp-rule" />
            <h2>Hosted by Gino from Acoma.</h2>
            <p>
              Gino Rodrigues has spent decades arranging financing for the deals banks decline.
              On ACP TV he walks through the problems he sees every week, plainly and without
              the sales pitch, so the person living one of these stories knows there is a path
              worth a conversation.
            </p>
          </div>
        </div>
      </section>

      {/* BEYOND THE STORY / CTA */}
      <section className="bp-section bp-section-navy">
        <div className="bp-wrap bp-cta-block">
          <p className="bp-section-label bp-label-yellow">Beyond the Story</p>
          <div className="bp-rule bp-rule-yellow" />
          <h2 className="bp-white">Every story has a companion.</h2>
          <p className="bp-muted-white">
            Each series gets its own written page, the full story in plain language, the
            options laid out, and a straight read on whether Acoma can help. If one of these
            sounds like your situation, start there.
          </p>
          <div className="bp-cta-row">
            <a href="/acptv/the-cost-of-fast-money" className="bp-btn-yellow">Read The Cost of Fast Money →</a>
            <a href={CAL} target="_blank" rel="noreferrer" className="bp-btn-green">Schedule A Call</a>
            <a href={FORM} className="bp-btn-ghost-white">Start Your File</a>
          </div>
          <p className="bp-cta-phone"><a href="tel:7207721327">(720) 772-1327</a> &nbsp;·&nbsp; Gino Rodrigues &nbsp;·&nbsp; Acoma Capital Partners</p>
        </div>
      </section>

      <BrokerFooter />
    </div>
  )
}
