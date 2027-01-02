// app/acptv/page.jsx
// ACP TV — Acoma's owned media destination, built as a light editorial
// media network (cream / slate / olive sub-brand) inside the site shell.
// Unlinked from nav/footer/sitemap until Gino approves public launch.
// Story out front, financing behind it. Honest placeholders only: no play
// buttons over unavailable video, no invented YouTube URLs.
import { bpStyles, BrokerNav, BrokerFooter, CAL } from '../broker-programs/shared'

export const metadata = {
  title: 'ACP TV — An Acoma Capital Partners Media Network',
  description:
    'Real stories. Real challenges. A different perspective on commercial financing. ACP TV explores the stories behind commercial real estate financing through short documentaries, educational features and articles.',
  alternates: { canonical: '/acptv' },
  openGraph: {
    type: 'website',
    url: 'https://www.acomacapitalpartners.com/acptv',
    siteName: 'Acoma Capital Partners',
    title: 'ACP TV — An Acoma Capital Partners Media Network',
    description:
      'Real stories. Real challenges. A different perspective on commercial financing.',
  },
}

// Season One — The Other Side of Capital.
// Program match kept INTERNAL only (do not surface on public cards):
// Jan Cost of Fast Money → equity-based refi | Feb Deal a Bank Couldn't Close → No Doc/Bank Statement |
// Mar Good Properties Bad Credit → DSCR | Apr Hidden Cost of Short-Term Capital → permanent refi |
// May Inherited Real Estate → Silver Tsunami/sale | Jun Cash Buyer Wins Again → Fast50 |
// Jul Tax Returns → Bank Statement | Aug Landlord Couldn't Retire → Silver Tsunami |
// Sep Balloon Payment → bridge/refi takeout | Oct Outgrew Its Building → owner-occupied purchase |
// Nov Property Rich Cash Poor → Fast50 cash-out | Dec The Second Chance → DSCR/Bank Statement.
const SHOWS = [
  { month: 'January',   title: 'The Cost of Fast Money',                         problem: 'A business owner buried under a merchant cash advance.',   status: 'Now Featured', featured: true },
  { month: 'February',  title: "The Deal a Bank Couldn't Close",                  problem: 'A clean deal the bank turned down anyway.' },
  { month: 'March',     title: 'When Good Properties Have Bad Credit',            problem: 'A strong building behind a damaged credit score.' },
  { month: 'April',     title: 'The Hidden Cost of Short-Term Capital',           problem: 'Trapped in a refinance-and-maturity cycle.' },
  { month: 'May',       title: 'When Inherited Real Estate Becomes a Burden',     problem: 'Heirs holding property they cannot carry.' },
  { month: 'June',      title: 'The Cash Buyer Wins Again',                       problem: 'Losing every deal to all-cash offers.' },
  { month: 'July',      title: "When the Tax Returns Don't Tell the Whole Story", problem: 'Self-employed income the returns hide.' },
  { month: 'August',    title: "The Landlord Who Couldn't Retire",               problem: 'Decades of equity he cannot reach.' },
  { month: 'September', title: 'When the Balloon Payment Comes Due',              problem: 'A maturity with no refinance in sight.' },
  { month: 'October',   title: 'The Business That Outgrew Its Building',          problem: 'A company that needs a bigger home.' },
  { month: 'November',  title: 'Property Rich, Cash Poor',                        problem: 'All equity, no working capital.' },
  { month: 'December',  title: 'The Second Chance',                               problem: 'Rebuilding after a credit event.' },
]

const EPISODES = [
  { art: '/acptv-ep1.png', title: 'It Started With a Cash Advance',      date: 'January 11' },
  { art: '/acptv-ep2.png', title: 'The Domino Effect',                   date: 'January 13' },
  { art: '/acptv-ep3.png', title: 'A $1.2 Million Property on the Line', date: 'January 15' },
]

const tvStyles = `
#tv { background:#F0E8D8; color:#2b3b44; font-family:'Poppins',sans-serif; }
#tv *, #tv *::before, #tv *::after { box-sizing:border-box; }
#tv .tvw { max-width:1200px; margin:0 auto; padding:0 40px; }
#tv section { border:none; }
#tv h1,#tv h2,#tv h3,#tv p { margin:0; }

/* WELCOME */
.tv-welcome { background:#F0E8D8; padding:72px 0 64px; }
.tv-welcome-grid { display:grid; grid-template-columns:1.05fr 0.95fr; gap:56px; align-items:center; }
.tv-eyebrow { font-size:12px; font-weight:700; letter-spacing:0.22em; text-transform:uppercase; color:#37515F; opacity:0.72; margin-bottom:18px; }
.tv-wordmark { font-size:clamp(58px,10vw,118px); font-weight:900; letter-spacing:-0.04em; line-height:0.88; color:#37515F; text-transform:uppercase; }
.tv-wordmark span { color:#B8BB90; }
.tv-welcome-lead { margin-top:24px; font-size:19px; font-weight:600; line-height:1.5; color:#37515F; max-width:30ch; }
.tv-welcome-body { margin-top:16px; font-size:15px; line-height:1.75; color:#5a6b73; max-width:46ch; }
.tv-welcome-invite { margin-top:26px; display:flex; gap:18px; align-items:center; flex-wrap:wrap; }
.tv-invite-line { font-size:14px; font-style:italic; color:#37515F; }
.tv-btn { display:inline-block; padding:14px 30px; font-size:12px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; text-decoration:none; }
.tv-btn-olive { background:#B8BB90; color:#2b3b44; }
.tv-btn-olive:hover { background:#a7ab7c; }
.tv-btn-slate { background:#37515F; color:#fff; }
.tv-btn-slate:hover { background:#2b404b; }
.tv-btn-ghost { border:2px solid #37515F; color:#37515F; padding:12px 28px; }
.tv-btn-ghost:hover { background:#37515F; color:#fff; }

.tv-welcome-media { position:relative; aspect-ratio:4/3; background:#37515F; display:flex; align-items:center; justify-content:center; flex-direction:column; }
.tv-welcome-media::after { content:''; position:absolute; top:14px; left:14px; right:-14px; bottom:-14px; border:2px solid #B8BB90; z-index:-1; }
.tv-media-note { font-size:12px; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; color:rgba(255,255,255,0.55); }
.tv-media-sub { margin-top:8px; font-size:13px; color:rgba(255,255,255,0.4); }

/* FEATURED */
.tv-featured { background:#fff; padding:76px 0; }
.tv-sec-label { font-size:12px; font-weight:800; letter-spacing:0.2em; text-transform:uppercase; color:#B8BB90; margin-bottom:12px; }
.tv-sec-label b { color:#37515F; font-weight:800; }
.tv-featured-grid { display:grid; grid-template-columns:1.1fr 0.9fr; gap:52px; align-items:center; }
.tv-poster { position:relative; }
.tv-poster img { width:100%; aspect-ratio:4/3; object-fit:cover; display:block; box-shadow:0 24px 60px rgba(55,81,95,0.22); }
.tv-poster-bar { position:absolute; left:0; bottom:-6px; width:120px; height:6px; background:#B8BB90; }
#tv .tv-feat-title { font-size:clamp(28px,3.6vw,44px); font-weight:900; letter-spacing:-0.02em; line-height:1.08; color:#37515F; margin:14px 0 16px; }
.tv-feat-desc { font-size:16px; line-height:1.8; color:#55666e; margin-bottom:20px; }
.tv-feat-actions { display:flex; gap:14px; align-items:center; flex-wrap:wrap; margin-bottom:18px; }
.tv-feat-pending { font-size:12px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#8a99a0; }
.tv-disclosure { font-size:12px; line-height:1.6; color:#8a99a0; max-width:52ch; border-left:3px solid #B8BB90; padding-left:14px; }

/* EPISODES */
.tv-eps { background:#F0E8D8; padding:72px 0; }
.tv-eps-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:34px; }
.tv-ep img { width:100%; aspect-ratio:4/3; object-fit:cover; display:block; }
.tv-ep-cap { display:flex; align-items:baseline; justify-content:space-between; gap:10px; padding:14px 2px 0; }
.tv-ep-ord { font-size:11px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#37515F; }
.tv-ep-date { font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#97824f; }

/* SHOWS */
.tv-shows { background:#fff; padding:76px 0; }
.tv-shows-head { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:14px; margin-bottom:36px; }
#tv .tv-shows-h2 { font-size:clamp(26px,3.4vw,42px); font-weight:900; letter-spacing:-0.02em; color:#37515F; }
.tv-shows-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
.tv-show { background:#F0E8D8; padding:24px 24px 20px; border-left:4px solid #B8BB90; display:flex; flex-direction:column; }
.tv-show-feat { border-left-color:#37515F; background:#eef0e4; }
.tv-show-month { font-size:11px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#97824f; margin-bottom:10px; }
#tv .tv-show-title { font-size:19px; font-weight:900; letter-spacing:-0.01em; line-height:1.14; color:#37515F; margin-bottom:9px; }
.tv-show-problem { font-size:14px; line-height:1.6; color:#5a6b73; margin-bottom:16px; flex:1; }
.tv-show-foot { border-top:1px solid rgba(55,81,95,0.12); padding-top:12px; }
.tv-show-status { font-size:11px; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; color:#8a99a0; }
.tv-show-status.live { color:#37515F; }

/* ANCHOR + BEYOND */
.tv-anchor { background:#37515F; padding:72px 0; }
.tv-anchor-grid { display:grid; grid-template-columns:auto 1fr; gap:40px; align-items:center; }
.tv-anchor-badge { width:150px; height:150px; background:#F0E8D8; display:flex; align-items:center; justify-content:center; position:relative; }
.tv-anchor-badge span { font-weight:900; font-size:62px; color:#37515F; letter-spacing:-0.04em; }
.tv-anchor-badge::after { content:''; position:absolute; inset:0; border:2px solid #B8BB90; transform:translate(10px,10px); }
.tv-anchor-label { font-size:12px; font-weight:800; letter-spacing:0.2em; text-transform:uppercase; color:#B8BB90; margin-bottom:12px; }
#tv .tv-anchor h2 { font-size:clamp(26px,3.2vw,40px); font-weight:900; color:#fff; letter-spacing:-0.02em; margin-bottom:14px; }
.tv-anchor p { font-size:16px; line-height:1.8; color:rgba(255,255,255,0.72); max-width:58ch; }

.tv-beyond { background:#F0E8D8; padding:72px 0; text-align:center; }
#tv .tv-beyond h2 { font-size:clamp(28px,3.6vw,46px); font-weight:900; color:#37515F; letter-spacing:-0.025em; margin-bottom:16px; }
.tv-beyond p { font-size:17px; line-height:1.7; color:#55666e; max-width:620px; margin:0 auto 28px; }
.tv-beyond-actions { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }

@media(max-width:900px){
  #tv .tvw { padding:0 22px; }
  .tv-welcome-grid, .tv-featured-grid, .tv-anchor-grid { grid-template-columns:1fr; gap:34px; }
  .tv-eps-grid, .tv-shows-grid { grid-template-columns:1fr; }
  .tv-anchor-grid { text-align:left; }
}
`

export default function ACPTVPage() {
  return (
    <>
      <div id="bp">
        <style dangerouslySetInnerHTML={{ __html: bpStyles + tvStyles }} />
        <div className="bp-colorbar">
          <span style={{ background: '#2C9143' }} /><span style={{ background: '#202A54' }} />
          <span style={{ background: '#1179EC' }} /><span style={{ background: '#F6D200' }} />
        </div>
        <BrokerNav current="acptv" />
      </div>

      <div id="tv">
        {/* WELCOME — evergreen front door */}
        <section className="tv-welcome">
          <div className="tvw tv-welcome-grid">
            <div>
              <p className="tv-eyebrow">An Acoma Capital Partners Media Network</p>
              <h1 className="tv-wordmark">ACP<span> TV</span></h1>
              <p className="tv-welcome-lead">Real stories. Real challenges. A different perspective on commercial financing.</p>
              <p className="tv-welcome-body">
                Presented by Acoma Capital Partners, ACP TV explores the stories behind commercial
                real estate financing, from unexpected challenges to overlooked opportunities.
                Through short documentaries, educational features and articles, we help borrowers,
                investors and brokers make sense of the financing challenges they encounter.
              </p>
              <div className="tv-welcome-invite">
                <span className="tv-invite-line">When our stories start sounding like yours, let&apos;s continue the conversation.</span>
                <a href={CAL} target="_blank" rel="noreferrer" className="tv-btn tv-btn-ghost">Let&apos;s Talk</a>
              </div>
            </div>
            <div className="tv-welcome-media">
              <span className="tv-media-note">Office Welcome</span>
              <span className="tv-media-sub">Host video in production</span>
            </div>
          </div>
        </section>

        {/* NOW FEATURED — January series */}
        <section className="tv-featured">
          <div className="tvw">
            <p className="tv-sec-label"><b>Now Featured</b> · Acoma Capital Partners Presents</p>
            <div className="tv-featured-grid">
              <div className="tv-poster">
                <img src="/acptv-poster.png" alt="Merchant Cash Advances: The Cost of Fast Money — a three-part documentary from Acoma Capital Partners" />
                <span className="tv-poster-bar" />
              </div>
              <div>
                <h2 className="tv-feat-title">Merchant Cash Advances: The Cost of Fast Money</h2>
                <p className="tv-feat-desc">
                  For a business owner facing financial pressure, access to capital can feel like a
                  lifeline. But what happens when the cost of that capital begins to affect everything
                  else? In this three-part documentary series, Gino from Acoma follows Carl, a composite
                  character whose commercial property becomes part of a larger financial challenge.
                </p>
                <div className="tv-feat-actions">
                  <a href="/acptv/the-cost-of-fast-money" className="tv-btn tv-btn-slate">Read the Story →</a>
                  <span className="tv-feat-pending">Trailer premieres January 8</span>
                </div>
                <p className="tv-disclosure">
                  Carl is a composite character inspired by the experiences of several clients. Names
                  and details have been changed. Financing examples are illustrative.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EPISODES */}
        <section className="tv-eps">
          <div className="tvw">
            <p className="tv-sec-label"><b>This Week on ACP TV</b> · Season One</p>
            <div className="tv-eps-grid">
              {EPISODES.map((e, i) => (
                <article key={e.title} className="tv-ep">
                  <img src={e.art} alt={`Episode ${i + 1} — ${e.title}`} />
                  <div className="tv-ep-cap">
                    <span className="tv-ep-ord">Episode {String(i + 1).padStart(2, '0')}</span>
                    <span className="tv-ep-date">Premieres {e.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEASON ONE — shows (no program labels) */}
        <section className="tv-shows">
          <div className="tvw">
            <div className="tv-shows-head">
              <div>
                <p className="tv-sec-label"><b>Season One</b> · The Other Side of Capital</p>
                <h2 className="tv-shows-h2">Twelve stories. One a month.</h2>
              </div>
            </div>
            <div className="tv-shows-grid">
              {SHOWS.map((s) => (
                <article key={s.title} className={'tv-show' + (s.featured ? ' tv-show-feat' : '')}>
                  <span className="tv-show-month">{s.month}</span>
                  <h3 className="tv-show-title">{s.title}</h3>
                  <p className="tv-show-problem">{s.problem}</p>
                  <div className="tv-show-foot">
                    <span className={'tv-show-status' + (s.featured ? ' live' : '')}>{s.status || `Coming ${s.month}`}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ANCHOR */}
        <section className="tv-anchor">
          <div className="tvw tv-anchor-grid">
            <div className="tv-anchor-badge" aria-hidden="true"><span>G</span></div>
            <div>
              <p className="tv-anchor-label">Your Host</p>
              <h2>Gino from Acoma.</h2>
              <p>
                Gino Rodrigues has spent decades arranging financing for the deals banks decline.
                On ACP TV he walks through the problems he sees every week, plainly and without the
                sales pitch, so the person living one of these stories knows there is a path worth a
                conversation.
              </p>
            </div>
          </div>
        </section>

        {/* BEYOND THE STORY */}
        <section className="tv-beyond">
          <div className="tvw">
            <p className="tv-sec-label" style={{ textAlign: 'center' }}><b>Beyond the Story</b></p>
            <h2>Every story has a companion.</h2>
            <p>
              Each series comes with a written page: the full story in plain language, the options
              laid out, and a straight read on whether there is a path. If one of these sounds like
              your situation, start there.
            </p>
            <div className="tv-beyond-actions">
              <a href="/acptv/the-cost-of-fast-money" className="tv-btn tv-btn-olive">Read The Cost of Fast Money →</a>
              <a href={CAL} target="_blank" rel="noreferrer" className="tv-btn tv-btn-ghost">Let&apos;s Talk</a>
            </div>
          </div>
        </section>
      </div>

      <div id="bp">
        <BrokerFooter />
      </div>
    </>
  )
}
