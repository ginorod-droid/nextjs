// app/acptv/page.jsx
// ACP TV — Acoma's owned documentary network. A standalone destination with
// its own chrome, identity and layout, deliberately distinct from the lending
// site. Cues taken from the documentary key art: deep ink, cream, olive,
// condensed Bebas display. Unlinked from the main site nav/sitemap until
// Gino approves public launch. Honest placeholders only.
import Link from 'next/link'
import { CAL } from '../broker-programs/shared'

export const metadata = {
  title: 'ACP TV — An Acoma Capital Partners Media Network',
  description:
    'Short documentaries about the money problems nobody explains until it is too late. ACP TV tells the stories behind commercial real estate financing, then shows what the people living them can do next.',
  alternates: { canonical: '/acptv' },
  openGraph: {
    type: 'website',
    url: 'https://www.acomacapitalpartners.com/acptv',
    siteName: 'Acoma Capital Partners',
    title: 'ACP TV — An Acoma Capital Partners Media Network',
    description: 'Short documentaries about the money problems nobody explains until it is too late.',
  },
}

// Season One — monthly schedule. Program match kept INTERNAL (never surfaced):
// Jan equity refi · Feb No Doc/Bank Statement · Mar DSCR · Apr permanent refi ·
// May Silver Tsunami/sale · Jun Fast50 · Jul Bank Statement · Aug Silver Tsunami ·
// Sep bridge/refi takeout · Oct owner-occupied purchase · Nov Fast50 cash-out · Dec DSCR/Bank Statement.
const SEASON = [
  { month: 'Jan', title: 'The Cost of Fast Money',                         now: true },
  { month: 'Feb', title: "The Deal a Bank Couldn't Close" },
  { month: 'Mar', title: 'When Good Properties Have Bad Credit' },
  { month: 'Apr', title: 'The Hidden Cost of Short-Term Capital' },
  { month: 'May', title: 'When Inherited Real Estate Becomes a Burden' },
  { month: 'Jun', title: 'The Cash Buyer Wins Again' },
  { month: 'Jul', title: "When the Tax Returns Don't Tell the Whole Story" },
  { month: 'Aug', title: "The Landlord Who Couldn't Retire" },
  { month: 'Sep', title: 'When the Balloon Payment Comes Due' },
  { month: 'Oct', title: 'The Business That Outgrew Its Building' },
  { month: 'Nov', title: 'Property Rich, Cash Poor' },
  { month: 'Dec', title: 'The Second Chance' },
]

const EPISODES = [
  { art: '/acptv-ep1.png', title: 'It Started With a Cash Advance',      date: 'January 11' },
  { art: '/acptv-ep2.png', title: 'The Domino Effect',                   date: 'January 13' },
  { art: '/acptv-ep3.png', title: 'A $1.2 Million Property on the Line', date: 'January 15' },
]

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700;800&display=swap');

#acptv { --ink:#15222A; --slate:#37515F; --cream:#F0E8D8; --paper:#FBF8F1; --olive:#B8BB90; --muted:#6f7d84;
  font-family:'Montserrat',system-ui,sans-serif; color:var(--slate); background:var(--cream); line-height:1.6; }
#acptv *, #acptv *::before, #acptv *::after { box-sizing:border-box; margin:0; padding:0; }
#acptv a { text-decoration:none; color:inherit; }
#acptv .wrap { max-width:1180px; margin:0 auto; padding:0 36px; }
#acptv .bebas { font-family:'Bebas Neue',sans-serif; font-weight:400; letter-spacing:0.01em; }

/* HEADER */
#acptv .tvh { position:sticky; top:0; z-index:50; background:rgba(21,34,42,0.96); backdrop-filter:blur(8px); }
#acptv .tvh-row { display:flex; align-items:center; justify-content:space-between; height:64px; }
#acptv .tvh-logo { font-family:'Bebas Neue',sans-serif; font-size:30px; line-height:1; color:var(--cream); letter-spacing:0.04em; }
#acptv .tvh-logo em { color:var(--olive); font-style:normal; }
#acptv .tvh-nav { display:flex; align-items:center; gap:30px; }
#acptv .tvh-nav a { font-size:13px; font-weight:600; color:rgba(240,232,216,0.72); }
#acptv .tvh-nav a:hover { color:var(--cream); }
#acptv .tvh-talk { font-family:'Bebas Neue',sans-serif; font-size:17px; letter-spacing:0.06em; color:var(--ink); background:var(--olive); padding:9px 20px 7px; }
#acptv .tvh-talk:hover { background:#c7caa1; }

/* HERO */
#acptv .hero { background:var(--ink); color:var(--cream); padding:74px 0 0; overflow:hidden; }
#acptv .hero-grid { display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
#acptv .hero-kicker { font-size:13px; font-weight:600; letter-spacing:0.02em; color:var(--olive); margin-bottom:26px; }
#acptv .hero-word { font-family:'Bebas Neue',sans-serif; font-size:clamp(96px,17vw,210px); line-height:0.82; letter-spacing:0.01em; color:var(--cream); }
#acptv .hero-word em { color:var(--olive); font-style:normal; }
#acptv .hero-line { font-size:clamp(19px,2.3vw,26px); font-weight:500; line-height:1.4; color:#dfe6e2; max-width:24ch; margin:30px 0 0; }
#acptv .hero-sub { font-size:15px; color:rgba(223,230,226,0.6); margin-top:14px; }
#acptv .hero-art { position:relative; margin-bottom:-60px; }
#acptv .hero-art img { width:100%; display:block; box-shadow:0 40px 90px rgba(0,0,0,0.5); }
#acptv .hero-art::before { content:''; position:absolute; inset:0 -18px -18px 0; border:2px solid var(--olive); z-index:-1; }
#acptv .hero-tag { display:inline-block; position:absolute; top:18px; left:0; background:var(--olive); color:var(--ink); font-family:'Bebas Neue',sans-serif; font-size:17px; letter-spacing:0.08em; padding:7px 16px 5px; }

/* FEATURED */
#acptv .feat { background:var(--cream); padding:96px 0 92px; }
#acptv .feat-head { max-width:760px; margin-bottom:54px; }
#acptv .feat-now { font-size:13px; font-weight:700; color:var(--olive); margin-bottom:14px; }
#acptv .feat-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(40px,6vw,76px); line-height:0.94; color:var(--ink); letter-spacing:0.01em; margin-bottom:22px; }
#acptv .feat-desc { font-size:18px; line-height:1.7; color:var(--slate); max-width:66ch; }
#acptv .feat-actions { display:flex; align-items:center; gap:26px; margin-top:28px; flex-wrap:wrap; }
#acptv .btn-ink { font-family:'Bebas Neue',sans-serif; font-size:21px; letter-spacing:0.05em; color:var(--cream); background:var(--slate); padding:13px 30px 10px; display:inline-block; }
#acptv .btn-ink:hover { background:var(--ink); }
#acptv .feat-when { font-size:14px; font-weight:600; color:var(--muted); }

#acptv .eps { display:grid; grid-template-columns:repeat(3,1fr); gap:30px; }
#acptv .ep figure { overflow:hidden; background:var(--ink); }
#acptv .ep img { width:100%; display:block; transition:transform .5s ease; }
#acptv .ep:hover img { transform:scale(1.04); }
#acptv .ep figcaption { display:flex; align-items:baseline; justify-content:space-between; gap:12px; padding:16px 2px 0; }
#acptv .ep-t { font-size:14px; font-weight:700; color:var(--slate); }
#acptv .ep-d { font-size:12px; font-weight:600; color:var(--muted); white-space:nowrap; }

#acptv .disc { margin-top:40px; font-size:12.5px; line-height:1.7; color:var(--muted); max-width:70ch; }

/* SEASON SCHEDULE */
#acptv .season { background:var(--ink); color:var(--cream); padding:92px 0; }
#acptv .season-head { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; flex-wrap:wrap; margin-bottom:44px; }
#acptv .season-h { font-family:'Bebas Neue',sans-serif; font-size:clamp(38px,5vw,64px); line-height:0.95; color:var(--cream); letter-spacing:0.01em; }
#acptv .season-note { font-size:14px; color:rgba(240,232,216,0.55); }
#acptv .sched { border-top:1px solid rgba(240,232,216,0.16); }
#acptv .sched-row { display:grid; grid-template-columns:86px 1fr auto; align-items:center; gap:20px;
  padding:19px 4px; border-bottom:1px solid rgba(240,232,216,0.12); }
#acptv .sched-m { font-family:'Bebas Neue',sans-serif; font-size:24px; color:var(--olive); letter-spacing:0.05em; }
#acptv .sched-t { font-size:17px; font-weight:600; color:var(--cream); }
#acptv .sched-s { font-size:12px; font-weight:700; color:var(--ink); background:var(--olive); padding:5px 11px; }
#acptv .sched-soon { font-size:12px; font-weight:600; color:rgba(240,232,216,0.4); }
#acptv .sched-row.live .sched-t { color:#fff; }

/* HOST */
#acptv .host { background:var(--paper); padding:84px 0; }
#acptv .host-grid { display:grid; grid-template-columns:auto 1fr; gap:48px; align-items:center; }
#acptv .host-card { width:220px; }
#acptv .host-card .frame { aspect-ratio:3/4; background:var(--ink); display:flex; align-items:center; justify-content:center; position:relative; }
#acptv .host-card .frame span { font-family:'Bebas Neue',sans-serif; font-size:90px; color:var(--olive); line-height:1; }
#acptv .host-card .cap { margin-top:12px; font-size:12px; font-weight:600; color:var(--muted); text-align:center; }
#acptv .host-h { font-family:'Bebas Neue',sans-serif; font-size:clamp(36px,5vw,60px); line-height:0.96; color:var(--ink); margin-bottom:18px; }
#acptv .host p { font-size:17px; line-height:1.75; color:var(--slate); max-width:56ch; margin-bottom:22px; }

/* FOOTER */
#acptv .tvf { background:var(--ink); color:rgba(240,232,216,0.72); padding:54px 0 40px; }
#acptv .tvf-top { display:flex; align-items:flex-start; justify-content:space-between; gap:30px; flex-wrap:wrap; padding-bottom:30px; border-bottom:1px solid rgba(240,232,216,0.14); }
#acptv .tvf-logo { font-family:'Bebas Neue',sans-serif; font-size:34px; color:var(--cream); letter-spacing:0.04em; }
#acptv .tvf-logo em { color:var(--olive); font-style:normal; }
#acptv .tvf-logo + div { font-size:13px; margin-top:8px; color:rgba(240,232,216,0.55); }
#acptv .tvf-right { text-align:right; font-size:14px; line-height:1.9; }
#acptv .tvf-right a { color:var(--cream); font-weight:600; }
#acptv .tvf-note { padding-top:22px; font-size:11.5px; line-height:1.7; color:rgba(240,232,216,0.4); max-width:820px; }
#acptv .tvf-back { margin-top:14px; font-size:13px; }
#acptv .tvf-back a { color:var(--olive); font-weight:600; }

/* cinematic polish, studio-site cues */
#acptv .hero { position:relative; }
#acptv .hero .wrap { position:relative; z-index:1; }
#acptv .hero::after { content:''; position:absolute; inset:0; z-index:0; pointer-events:none;
  background:radial-gradient(130% 90% at 50% -10%, transparent 55%, rgba(0,0,0,0.38)); }
#acptv .feat-meta { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:24px; }
#acptv .feat-meta span { font-size:12px; font-weight:600; letter-spacing:0.02em; color:var(--slate);
  border:1px solid rgba(55,81,95,0.26); padding:6px 13px; }
@media (prefers-reduced-motion: no-preference){
  #acptv .hero-art img { animation:acptv-reveal 1.5s cubic-bezier(.2,.7,.2,1) both; }
}
@keyframes acptv-reveal { from { transform:scale(1.08); opacity:0.2; } to { transform:scale(1); opacity:1; } }

@media(max-width:860px){
  #acptv .wrap { padding:0 22px; }
  #acptv .tvh-nav { gap:16px; }
  #acptv .tvh-nav a:not(.tvh-talk) { display:none; }
  #acptv .hero { padding:48px 0 0; }
  #acptv .hero-grid { grid-template-columns:1fr; gap:38px; }
  #acptv .hero-art { margin-bottom:-36px; }
  #acptv .eps { grid-template-columns:1fr; gap:24px; }
  #acptv .host-grid { grid-template-columns:1fr; gap:26px; }
  #acptv .host-card { width:160px; }
  #acptv .sched-row { grid-template-columns:54px 1fr auto; gap:12px; }
  #acptv .tvf-top { flex-direction:column; }
  #acptv .tvf-right { text-align:left; }
}
`

export default function ACPTVPage() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* HEADER */}
      <header className="tvh">
        <div className="wrap tvh-row">
          <a href="/acptv" className="tvh-logo">ACP<em>TV</em></a>
          <nav className="tvh-nav">
            <a href="#featured">Now Showing</a>
            <a href="#season">The Season</a>
            <a href="/acptv/the-cost-of-fast-money">Beyond the Story</a>
            <a href={CAL} target="_blank" rel="noreferrer" className="tvh-talk">Let&apos;s Talk</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="hero-kicker">An Acoma Capital Partners media network</p>
            <h1 className="hero-word">ACP<em>TV</em></h1>
            <p className="hero-line">Short documentaries about the money problems nobody explains until it is too late.</p>
            <p className="hero-sub">The stories behind commercial real estate financing, and what the people living them can do next.</p>
          </div>
          <div className="hero-art">
            <span className="hero-tag">Now Showing</span>
            <img src="/acptv-poster.png" alt="The Cost of Fast Money — a three-part documentary from Acoma Capital Partners" />
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="feat" id="featured">
        <div className="wrap">
          <div className="feat-head">
            <p className="feat-now">Season One, premiering this month</p>
            <h2 className="feat-title">The Cost of Fast Money</h2>
            <div className="feat-meta">
              <span>Three-part documentary</span>
              <span>A new chapter every other day</span>
              <span>Premieres January 8</span>
            </div>
            <p className="feat-desc">
              A business owner with a $1.2 million property reaches for a merchant cash advance to get
              through a tight stretch. Over three short films, Gino from Acoma follows Carl, a composite
              character, as fast money works its way all the way to the building, and shows what a
              property owner can do before it gets there.
            </p>
            <div className="feat-actions">
              <a href="/acptv/the-cost-of-fast-money" className="btn-ink">Read the companion</a>
              <span className="feat-when">Trailer premieres January 8</span>
            </div>
          </div>

          <div className="eps">
            {EPISODES.map((e, i) => (
              <article key={e.title} className="ep">
                <figure><img src={e.art} alt={`Episode ${i + 1}, ${e.title}`} /></figure>
                <figcaption>
                  <span className="ep-t">{e.title}</span>
                  <span className="ep-d">Premieres {e.date}</span>
                </figcaption>
              </article>
            ))}
          </div>

          <p className="disc">
            Carl is a composite character inspired by the experiences of several clients. Names and
            details have been changed, and the financing figures shown are illustrative. Acoma Capital
            Partners arranges commercial financing and is not the lender. Nothing here is a promise of
            approval.
          </p>
        </div>
      </section>

      {/* SEASON SCHEDULE */}
      <section className="season" id="season">
        <div className="wrap">
          <div className="season-head">
            <h2 className="season-h">The Season</h2>
            <p className="season-note">The Other Side of Capital. One new story a month through 2027.</p>
          </div>
          <div className="sched">
            {SEASON.map((s) => (
              <div key={s.title} className={'sched-row' + (s.now ? ' live' : '')}>
                <span className="sched-m">{s.month}</span>
                <span className="sched-t">{s.title}</span>
                {s.now
                  ? <span className="sched-s">Now Showing</span>
                  : <span className="sched-soon">Upcoming</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOST */}
      <section className="host">
        <div className="wrap host-grid">
          <div className="host-card">
            <div className="frame"><span>G</span></div>
            <p className="cap">Host video in production</p>
          </div>
          <div>
            <h2 className="host-h">Your host, Gino from Acoma</h2>
            <p>
              Gino Rodrigues has spent decades arranging financing for the deals banks decline. On ACP
              TV he walks through the problems he sees every week, plainly and without the sales pitch,
              so the person living one of these stories knows there is a path worth a conversation.
            </p>
            <a href={CAL} target="_blank" rel="noreferrer" className="btn-ink">Let&apos;s talk</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="tvf">
        <div className="wrap">
          <div className="tvf-top">
            <div>
              <div className="tvf-logo">ACP<em>TV</em></div>
              <div>An Acoma Capital Partners media network</div>
            </div>
            <div className="tvf-right">
              Gino Rodrigues<br />
              <a href="tel:7207721327">(720) 772-1327</a><br />
              <a href="mailto:ginorod@acomacapitalpartners.com">ginorod@acomacapitalpartners.com</a>
            </div>
          </div>
          <p className="tvf-note">
            ACP TV is an educational media project of Acoma Capital Partners, Inc., a Colorado real
            estate company (License EC.100052724). Acoma Capital Partners arranges commercial financing
            through third-party capital providers and is not a bank. Stories are composites for
            illustration and are not a commitment to lend or a promise of any outcome.
          </p>
          <p className="tvf-back"><Link href="/">Back to Acoma Capital Partners</Link></p>
        </div>
      </footer>
    </div>
  )
}
