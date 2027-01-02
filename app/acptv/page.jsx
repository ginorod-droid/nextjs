// app/acptv/page.jsx
// ACP TV — a site within the site. Built as a documentary-network portal with
// its own chrome, a cinematic flagship hero, a video module, a magazine season,
// and a sidebar, so arriving from the main site feels like a whole new network.
// Cream / slate / olive / ink brand, Bebas display. Honest placeholders only:
// no play buttons over unavailable video, no invented YouTube URLs. Photographic
// hero plate and richer art arrive from C-C and swap into the marked slots.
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

// Program match stays INTERNAL (never surfaced). Public tags are story themes.
const SEASON = [
  { month: 'Jan', title: 'The Cost of Fast Money',                         tag: 'Merchant Cash Advances', now: true },
  { month: 'Feb', title: "The Deal a Bank Couldn't Close",                  tag: 'Bank Turndowns' },
  { month: 'Mar', title: 'When Good Properties Have Bad Credit',            tag: 'Credit' },
  { month: 'Apr', title: 'The Hidden Cost of Short-Term Capital',           tag: 'Short-Term Debt' },
  { month: 'May', title: 'When Inherited Real Estate Becomes a Burden',     tag: 'Inheritance' },
  { month: 'Jun', title: 'The Cash Buyer Wins Again',                       tag: 'Speed' },
  { month: 'Jul', title: "When the Tax Returns Don't Tell the Whole Story", tag: 'Self-Employed' },
  { month: 'Aug', title: "The Landlord Who Couldn't Retire",               tag: 'Retirement' },
  { month: 'Sep', title: 'When the Balloon Payment Comes Due',              tag: 'Maturity' },
  { month: 'Oct', title: 'The Business That Outgrew Its Building',          tag: 'Growth' },
  { month: 'Nov', title: 'Property Rich, Cash Poor',                        tag: 'Liquidity' },
  { month: 'Dec', title: 'The Second Chance',                               tag: 'Recovery' },
]

const EPISODES = [
  { n: '01', art: '/acptv-ep1.png', title: 'It Started With a Cash Advance',      date: 'January 11', len: '1:50' },
  { n: '02', art: '/acptv-ep2.png', title: 'The Domino Effect',                   date: 'January 13', len: '1:45' },
  { n: '03', art: '/acptv-ep3.png', title: 'A $1.2 Million Property on the Line', date: 'January 15', len: '2:47' },
]

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700;800&display=swap');

#acptv { --ink:#15222A; --ink2:#1c2d37; --slate:#37515F; --cream:#F0E8D8; --paper:#FBF8F1; --olive:#B8BB90; --muted:#6f7d84;
  font-family:'Montserrat',system-ui,sans-serif; color:#2b3b44; background:var(--ink); line-height:1.6; }
#acptv *, #acptv *::before, #acptv *::after { box-sizing:border-box; margin:0; padding:0; }
#acptv a { text-decoration:none; color:inherit; }
#acptv img { display:block; max-width:100%; }
#acptv .wrap { max-width:1220px; margin:0 auto; padding:0 40px; }
#acptv .bebas { font-family:'Bebas Neue',sans-serif; letter-spacing:0.01em; }
#acptv .tag { display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase;
  background:var(--olive); color:var(--ink); padding:5px 11px; }
#acptv .btn { display:inline-block; font-family:'Bebas Neue',sans-serif; font-size:20px; letter-spacing:0.05em; padding:13px 30px 10px; }
#acptv .btn-olive { background:var(--olive); color:var(--ink); }
#acptv .btn-olive:hover { background:#c7caa1; }
#acptv .btn-line { border:2px solid rgba(240,232,216,0.5); color:var(--cream); padding:11px 28px 8px; }
#acptv .btn-line:hover { border-color:var(--cream); }

/* HEADER */
#acptv .tvh { position:sticky; top:0; z-index:60; background:rgba(15,22,28,0.92); backdrop-filter:blur(10px); border-bottom:1px solid rgba(240,232,216,0.08); }
#acptv .tvh-row { display:flex; align-items:center; justify-content:space-between; height:66px; }
#acptv .tvh-logo { font-family:'Bebas Neue',sans-serif; font-size:31px; color:var(--cream); letter-spacing:0.04em; }
#acptv .tvh-logo em { color:var(--olive); font-style:normal; }
#acptv .tvh-nav { display:flex; align-items:center; gap:30px; }
#acptv .tvh-nav a { font-size:13px; font-weight:600; color:rgba(240,232,216,0.72); }
#acptv .tvh-nav a:hover { color:var(--cream); }
#acptv .tvh-talk { font-family:'Bebas Neue',sans-serif; font-size:17px; color:var(--ink); background:var(--olive); padding:9px 20px 7px; }

/* HERO — cinematic flagship */
#acptv .hero { position:relative; min-height:88vh; display:flex; align-items:center; overflow:hidden;
  background:radial-gradient(130% 100% at 72% 40%, #24404d 0%, var(--ink) 55%); }
#acptv .hero::before { content:'ACP TV'; position:absolute; right:-2%; bottom:-12%; font-family:'Bebas Neue',sans-serif;
  font-size:34vw; line-height:0.8; color:rgba(240,232,216,0.035); pointer-events:none; white-space:nowrap; }
#acptv .hero::after { content:''; position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(120% 90% at 30% 20%, transparent 50%, rgba(0,0,0,0.45)); }
#acptv .hero-grid { position:relative; z-index:2; display:grid; grid-template-columns:1.05fr 0.95fr; gap:60px; align-items:center; width:100%; padding:70px 0; }
#acptv .hero-kicker { display:flex; align-items:center; gap:14px; margin-bottom:22px; }
#acptv .hero-kicker .dot { width:8px; height:8px; border-radius:50%; background:#e0564a; box-shadow:0 0 0 0 rgba(224,86,74,0.6); animation:acptv-pulse 2.4s infinite; }
#acptv .hero-kicker span { font-size:12px; font-weight:700; letter-spacing:0.16em; text-transform:uppercase; color:var(--olive); }
#acptv .hero-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(56px,8vw,118px); line-height:0.9; color:var(--cream); }
#acptv .hero-dek { margin-top:22px; font-size:18px; line-height:1.7; color:rgba(240,232,216,0.72); max-width:46ch; }
#acptv .hero-meta { display:flex; flex-wrap:wrap; gap:10px; margin-top:24px; }
#acptv .hero-meta span { font-size:12px; font-weight:600; color:rgba(240,232,216,0.82); border:1px solid rgba(240,232,216,0.25); padding:6px 12px; }
#acptv .hero-actions { display:flex; align-items:center; gap:20px; margin-top:30px; flex-wrap:wrap; }
#acptv .hero-when { font-size:13px; font-weight:600; letter-spacing:0.04em; color:rgba(240,232,216,0.5); }
#acptv .hero-art { position:relative; }
#acptv .hero-art img { width:100%; box-shadow:0 50px 100px rgba(0,0,0,0.6); animation:acptv-reveal 1.5s cubic-bezier(.2,.7,.2,1) both; }
#acptv .hero-art::before { content:''; position:absolute; inset:-16px -16px 18px 18px; border:2px solid var(--olive); z-index:-1; }
#acptv .hero-scroll { position:absolute; left:50%; bottom:26px; transform:translateX(-50%); z-index:2; font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:rgba(240,232,216,0.45); }

/* VIDEO MODULE */
#acptv .mod { background:var(--ink2); padding:92px 0; }
#acptv .mod-head { display:flex; align-items:baseline; gap:16px; margin-bottom:38px; flex-wrap:wrap; }
#acptv .mod-h { font-family:'Bebas Neue',sans-serif; font-size:clamp(34px,4.4vw,58px); color:var(--cream); line-height:0.95; }
#acptv .mod-sub { font-size:14px; color:var(--olive); font-weight:600; }
#acptv .mod-grid { display:grid; grid-template-columns:1.5fr 1fr; gap:34px; align-items:start; }
#acptv .mod-stage { position:relative; aspect-ratio:16/9; background:#0e171d url('/acptv-ep3.png') center/cover; }
#acptv .mod-stage::after { content:''; position:absolute; inset:0; background:linear-gradient(to top, rgba(15,22,28,0.85), rgba(15,22,28,0.25)); }
#acptv .mod-stage .label { position:absolute; left:24px; bottom:22px; z-index:2; }
#acptv .mod-stage .label b { display:block; font-family:'Bebas Neue',sans-serif; font-size:30px; color:var(--cream); line-height:1; }
#acptv .mod-stage .label span { font-size:12px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:var(--olive); }
#acptv .play { list-style:none; display:grid; gap:14px; }
#acptv .play li a { display:grid; grid-template-columns:118px 1fr; gap:16px; align-items:center; }
#acptv .play .thumb { aspect-ratio:16/9; overflow:hidden; background:#0e171d; }
#acptv .play .thumb img { width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
#acptv .play li a:hover .thumb img { transform:scale(1.06); }
#acptv .play .meta .ep { font-size:11px; font-weight:700; letter-spacing:0.1em; color:var(--olive); }
#acptv .play .meta .t { font-size:15px; font-weight:700; color:var(--cream); line-height:1.25; margin:3px 0; }
#acptv .play .meta .d { font-size:12px; color:rgba(240,232,216,0.5); }
#acptv .mod-disc { margin-top:34px; font-size:12px; line-height:1.7; color:rgba(240,232,216,0.4); max-width:74ch; }

/* SEASON — magazine */
#acptv .season { background:var(--cream); padding:90px 0; }
#acptv .season-top { display:grid; grid-template-columns:1fr 1.3fr; gap:54px; align-items:center; margin-bottom:54px; }
#acptv .season-kick { font-size:12px; font-weight:700; letter-spacing:0.16em; text-transform:uppercase; color:var(--olive); margin-bottom:14px; }
#acptv .season-h { font-family:'Bebas Neue',sans-serif; font-size:clamp(44px,6vw,88px); line-height:0.9; color:var(--ink); }
#acptv .season-lead { font-size:17px; line-height:1.8; color:var(--slate); }
#acptv .sched { border-top:2px solid var(--ink); }
#acptv .sched-row { display:grid; grid-template-columns:70px 1fr 200px auto; align-items:center; gap:22px;
  padding:20px 4px; border-bottom:1px solid rgba(21,34,42,0.14); transition:padding-left .25s ease; }
#acptv .sched-row:hover { padding-left:12px; }
#acptv .sched-m { font-family:'Bebas Neue',sans-serif; font-size:26px; color:var(--slate); }
#acptv .sched-t { font-size:18px; font-weight:700; color:var(--ink); }
#acptv .sched-tag { font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--slate); }
#acptv .sched-s { justify-self:end; font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; }
#acptv .sched-s.now { background:var(--ink); color:var(--cream); padding:6px 12px; }
#acptv .sched-s.soon { color:var(--muted); }

/* SIDEBAR / STAY */
#acptv .stay { background:var(--paper); padding:72px 0; }
#acptv .stay-grid { display:grid; grid-template-columns:1.2fr 0.8fr; gap:44px; align-items:center; }
#acptv .stay-h { font-family:'Bebas Neue',sans-serif; font-size:clamp(34px,4.6vw,58px); line-height:0.95; color:var(--ink); margin-bottom:14px; }
#acptv .stay p { font-size:17px; line-height:1.75; color:var(--slate); max-width:46ch; }
#acptv .stay-card { background:var(--ink); padding:34px 32px; }
#acptv .stay-card h3 { font-family:'Bebas Neue',sans-serif; font-size:30px; color:var(--cream); line-height:1; margin-bottom:10px; }
#acptv .stay-card p { font-size:14px; color:rgba(240,232,216,0.6); margin-bottom:20px; max-width:none; }

/* HOST */
#acptv .host { background:var(--ink); padding:84px 0; }
#acptv .host-grid { display:grid; grid-template-columns:200px 1fr; gap:48px; align-items:center; }
#acptv .host-frame { aspect-ratio:3/4; background:var(--ink2); display:flex; align-items:center; justify-content:center; position:relative; }
#acptv .host-frame span { font-family:'Bebas Neue',sans-serif; font-size:86px; color:var(--olive); }
#acptv .host-frame::after { content:''; position:absolute; inset:0; border:2px solid var(--olive); transform:translate(12px,12px); }
#acptv .host-cap { margin-top:12px; font-size:11px; color:var(--muted); letter-spacing:0.04em; }
#acptv .host-h { font-family:'Bebas Neue',sans-serif; font-size:clamp(36px,5vw,62px); line-height:0.95; color:var(--cream); margin-bottom:16px; }
#acptv .host p { font-size:17px; line-height:1.8; color:rgba(240,232,216,0.72); max-width:58ch; margin-bottom:22px; }

/* FOOTER */
#acptv .tvf { background:#0e171d; color:rgba(240,232,216,0.72); padding:54px 0 40px; }
#acptv .tvf-top { display:flex; align-items:flex-start; justify-content:space-between; gap:30px; flex-wrap:wrap; padding-bottom:28px; border-bottom:1px solid rgba(240,232,216,0.12); }
#acptv .tvf-logo { font-family:'Bebas Neue',sans-serif; font-size:34px; color:var(--cream); letter-spacing:0.04em; }
#acptv .tvf-logo em { color:var(--olive); font-style:normal; }
#acptv .tvf-logo + div { font-size:13px; margin-top:8px; color:rgba(240,232,216,0.5); }
#acptv .tvf-right { text-align:right; font-size:14px; line-height:1.9; }
#acptv .tvf-right a { color:var(--cream); font-weight:600; }
#acptv .tvf-note { padding-top:22px; font-size:11.5px; line-height:1.7; color:rgba(240,232,216,0.38); max-width:840px; }
#acptv .tvf-back { margin-top:14px; font-size:13px; }
#acptv .tvf-back a { color:var(--olive); font-weight:600; }

@keyframes acptv-reveal { from { transform:scale(1.07); opacity:0.2; } to { transform:scale(1); opacity:1; } }
@keyframes acptv-pulse { 0% { box-shadow:0 0 0 0 rgba(224,86,74,0.6); } 70% { box-shadow:0 0 0 10px rgba(224,86,74,0); } 100% { box-shadow:0 0 0 0 rgba(224,86,74,0); } }
@media (prefers-reduced-motion: reduce){ #acptv .hero-art img, #acptv .hero-kicker .dot { animation:none; } }

@media(max-width:900px){
  #acptv .wrap { padding:0 22px; }
  #acptv .tvh-nav a:not(.tvh-talk) { display:none; }
  #acptv .hero { min-height:auto; padding:20px 0; }
  #acptv .hero-grid { grid-template-columns:1fr; gap:36px; padding:44px 0; }
  #acptv .hero::before { font-size:60vw; }
  #acptv .mod-grid { grid-template-columns:1fr; gap:26px; }
  #acptv .season-top { grid-template-columns:1fr; gap:24px; }
  #acptv .sched-row { grid-template-columns:48px 1fr auto; }
  #acptv .sched-tag { display:none; }
  #acptv .stay-grid, #acptv .host-grid { grid-template-columns:1fr; gap:26px; }
  #acptv .tvf-top, #acptv .tvf-right { text-align:left; flex-direction:column; }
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
            <a href="#watch">Now Showing</a>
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
            <div className="hero-kicker"><i className="dot" /><span>Now premiering · Season One</span></div>
            <h1 className="hero-title">The Cost<br />of Fast Money</h1>
            <p className="hero-dek">
              A business owner with a $1.2 million property reaches for a merchant cash advance.
              A three-part documentary on how fast money finds its way all the way to the building,
              and what an owner can do before it gets there.
            </p>
            <div className="hero-meta">
              <span>Three-part documentary</span>
              <span>Merchant Cash Advances</span>
              <span>Premieres January 8</span>
            </div>
            <div className="hero-actions">
              <Link href="/acptv/the-cost-of-fast-money" className="btn btn-olive">Read the story</Link>
              <span className="hero-when">Trailer premieres January 8</span>
            </div>
          </div>
          <div className="hero-art">
            <img src="/acptv-poster.png" alt="The Cost of Fast Money — a three-part documentary from Acoma Capital Partners" />
          </div>
        </div>
        <div className="hero-scroll">Scroll</div>
      </section>

      {/* VIDEO MODULE */}
      <section className="mod" id="watch">
        <div className="wrap">
          <div className="mod-head">
            <h2 className="mod-h">Watch the series</h2>
            <span className="mod-sub">Three chapters, premiering January 11 to 15</span>
          </div>
          <div className="mod-grid">
            <div className="mod-stage">
              <div className="label">
                <span>Premiering this month</span>
                <b>The Cost of Fast Money</b>
              </div>
            </div>
            <ul className="play">
              {EPISODES.map((e) => (
                <li key={e.n}>
                  <a href="/acptv/the-cost-of-fast-money">
                    <div className="thumb"><img src={e.art} alt={`Episode ${e.n}, ${e.title}`} /></div>
                    <div className="meta">
                      <div className="ep">Episode {e.n} · {e.len}</div>
                      <div className="t">{e.title}</div>
                      <div className="d">Premieres {e.date}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mod-disc">
            Carl is a composite character inspired by the experiences of several clients. Names and
            details have been changed, and the financing figures are illustrative. Acoma Capital
            Partners arranges commercial financing and is not the lender. Nothing here is a promise of approval.
          </p>
        </div>
      </section>

      {/* SEASON */}
      <section className="season" id="season">
        <div className="wrap">
          <div className="season-top">
            <div>
              <p className="season-kick">Acoma Capital Partners Presents</p>
              <h2 className="season-h">The Season</h2>
            </div>
            <p className="season-lead">
              The Other Side of Capital runs all year, one documentary a month. Each one takes a
              financing problem that sinks good businesses quietly, tells the story of someone
              living it, and walks the options that were there the whole time.
            </p>
          </div>
          <div className="sched">
            {SEASON.map((s) => (
              <div key={s.title} className="sched-row">
                <span className="sched-m">{s.month}</span>
                <span className="sched-t">{s.title}</span>
                <span className="sched-tag">{s.tag}</span>
                {s.now
                  ? <span className="sched-s now">Now Showing</span>
                  : <span className="sched-s soon">Upcoming</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAY / SIDEBAR */}
      <section className="stay">
        <div className="wrap stay-grid">
          <div>
            <h2 className="stay-h">Don&apos;t catch it late.</h2>
            <p>
              A new documentary lands every month, and the story usually shows up in someone&apos;s
              business long before they go looking for help. See each one when it drops.
            </p>
          </div>
          <div className="stay-card">
            <h3>See it first</h3>
            <p>New episodes, straight to you. No pitch, just the next story.</p>
            <a href={CAL} target="_blank" rel="noreferrer" className="btn btn-olive">Get on the list</a>
          </div>
        </div>
      </section>

      {/* HOST */}
      <section className="host">
        <div className="wrap host-grid">
          <div>
            <div className="host-frame"><span>G</span></div>
            <p className="host-cap">Host video in production</p>
          </div>
          <div>
            <h2 className="host-h">Your host, Gino from Acoma</h2>
            <p>
              Gino Rodrigues has spent decades arranging financing for the deals banks decline. On
              ACP TV he walks through the problems he sees every week, plainly and without the sales
              pitch, so the person living one of these stories knows there is a path worth a conversation.
            </p>
            <a href={CAL} target="_blank" rel="noreferrer" className="btn btn-line">Let&apos;s talk</a>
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
