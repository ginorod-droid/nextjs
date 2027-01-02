// app/acptv/shell.jsx
// Shared chrome for the ACP TV channel: its own six-item menu, footer, base
// styles and data. Every /acptv page imports this so the channel feels like one
// place, separate from the main site. Not a route (only page.jsx routes).
import Link from 'next/link'

export const CAL = 'https://calendly.com/acomacapitalpartners/new-meeting'

// The six channel sections (Gino's menu).
export const MENU = [
  { key: 'featured', label: 'Featured',        href: '/acptv' },
  { key: 'presents', label: 'ACP Presents',    href: '/acptv/presents' },
  { key: 'shorts',   label: 'Shorts',          href: '/acptv/shorts' },
  { key: 'gino',     label: 'Gino from Acoma',  href: '/acptv/gino' },
  { key: 'beyond',   label: 'Beyond the Story', href: '/acptv/beyond' },
  { key: 'soon',     label: 'Coming Soon',      href: '/acptv/coming-soon' },
]

// Season One. Program match stays INTERNAL; public tags are story themes.
export const SEASON = [
  { month: 'Jan', title: 'The Cost of Fast Money',                         tag: 'Merchant Cash Advances', now: true, slug: 'the-cost-of-fast-money' },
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

export const EPISODES = [
  { n: '01', art: '/acptv-ep1.png', title: 'It Started With a Cash Advance',      date: 'January 11', len: '1:50' },
  { n: '02', art: '/acptv-ep2.png', title: 'The Domino Effect',                   date: 'January 13', len: '1:45' },
  { n: '03', art: '/acptv-ep3.png', title: 'A $1.2 Million Property on the Line', date: 'January 15', len: '2:47' },
]

export const BASE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700;800&display=swap');

#acptv { --ink:#15222A; --ink2:#1c2d37; --slate:#37515F; --cream:#F0E8D8; --paper:#FBF8F1; --olive:#B8BB90; --muted:#6f7d84;
  font-family:'Montserrat',system-ui,sans-serif; color:#2b3b44; background:var(--ink); line-height:1.6; }
#acptv *, #acptv *::before, #acptv *::after { box-sizing:border-box; margin:0; padding:0; }
#acptv a { text-decoration:none; color:inherit; }
#acptv img { display:block; max-width:100%; }
#acptv .wrap { max-width:1220px; margin:0 auto; padding:0 40px; }
#acptv .tag { display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; background:var(--olive); color:var(--ink); padding:5px 11px; }
#acptv .btn { display:inline-block; font-family:'Bebas Neue',sans-serif; font-size:20px; letter-spacing:0.05em; padding:13px 30px 10px; }
#acptv .btn-olive { background:var(--olive); color:var(--ink); }
#acptv .btn-olive:hover { background:#c7caa1; }
#acptv .btn-line { border:2px solid rgba(240,232,216,0.5); color:var(--cream); padding:11px 28px 8px; }
#acptv .btn-line:hover { border-color:var(--cream); }

/* HEADER MENU */
#acptv .tvh { position:sticky; top:0; z-index:60; background:rgba(15,22,28,0.94); backdrop-filter:blur(10px); border-bottom:1px solid rgba(240,232,216,0.08); }
#acptv .tvh-row { display:flex; align-items:center; justify-content:space-between; height:66px; gap:20px; }
#acptv .tvh-logo { font-family:'Bebas Neue',sans-serif; font-size:31px; color:var(--cream); letter-spacing:0.04em; white-space:nowrap; }
#acptv .tvh-logo em { color:var(--olive); font-style:normal; }
#acptv .tvh-nav { display:flex; align-items:center; gap:26px; }
#acptv .tvh-nav a { font-size:13px; font-weight:600; color:rgba(240,232,216,0.7); white-space:nowrap; padding:4px 0; border-bottom:2px solid transparent; }
#acptv .tvh-nav a:hover { color:var(--cream); }
#acptv .tvh-nav a.on { color:var(--cream); border-bottom-color:var(--olive); }
#acptv .tvh-talk { font-family:'Bebas Neue',sans-serif; font-size:17px; color:var(--ink); background:var(--olive); padding:9px 18px 7px; border:none; }
#acptv .tvh-talk:hover { color:var(--ink); }

/* INTERIOR PAGE HEADER */
#acptv .phead { background:radial-gradient(120% 120% at 80% 0%, #24404d 0%, var(--ink) 58%); padding:72px 0 60px; position:relative; overflow:hidden; }
#acptv .phead .kick { font-size:12px; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; color:var(--olive); margin-bottom:16px; }
#acptv .phead h1 { font-family:'Bebas Neue',sans-serif; font-size:clamp(48px,8vw,104px); line-height:0.88; color:var(--cream); letter-spacing:0.01em; }
#acptv .phead p { margin-top:20px; font-size:17px; line-height:1.7; color:rgba(240,232,216,0.66); max-width:62ch; }

/* FOOTER */
#acptv .tvf { background:#0e171d; color:rgba(240,232,216,0.72); padding:54px 0 40px; }
#acptv .tvf-top { display:flex; align-items:flex-start; justify-content:space-between; gap:30px; flex-wrap:wrap; padding-bottom:26px; border-bottom:1px solid rgba(240,232,216,0.12); }
#acptv .tvf-logo { font-family:'Bebas Neue',sans-serif; font-size:34px; color:var(--cream); letter-spacing:0.04em; }
#acptv .tvf-logo em { color:var(--olive); font-style:normal; }
#acptv .tvf-logo + div { font-size:13px; margin-top:8px; color:rgba(240,232,216,0.5); }
#acptv .tvf-menu { display:flex; flex-wrap:wrap; gap:8px 22px; }
#acptv .tvf-menu a { font-size:13px; color:rgba(240,232,216,0.66); }
#acptv .tvf-menu a:hover { color:var(--cream); }
#acptv .tvf-note { padding-top:22px; font-size:11.5px; line-height:1.7; color:rgba(240,232,216,0.38); max-width:840px; }
#acptv .tvf-back { margin-top:14px; font-size:13px; }
#acptv .tvf-back a { color:var(--olive); font-weight:600; }

@media(max-width:1040px){ #acptv .tvh-nav a:not(.tvh-talk) { display:none; } }
@media(max-width:900px){ #acptv .wrap { padding:0 22px; } #acptv .tvf-top { flex-direction:column; } }
`

export function TVHeader({ active }) {
  return (
    <header className="tvh">
      <div className="wrap tvh-row">
        <a href="/acptv" className="tvh-logo">ACP<em>TV</em></a>
        <nav className="tvh-nav">
          {MENU.map((m) => (
            <Link key={m.key} href={m.href} className={active === m.key ? 'on' : undefined}>{m.label}</Link>
          ))}
          <a href={CAL} target="_blank" rel="noreferrer" className="tvh-talk">Let&apos;s Talk</a>
        </nav>
      </div>
    </header>
  )
}

export function TVFooter() {
  return (
    <footer className="tvf">
      <div className="wrap">
        <div className="tvf-top">
          <div>
            <div className="tvf-logo">ACP<em>TV</em></div>
            <div>An Acoma Capital Partners media network</div>
          </div>
          <nav className="tvf-menu">
            {MENU.map((m) => <Link key={m.key} href={m.href}>{m.label}</Link>)}
          </nav>
        </div>
        <p className="tvf-note">
          ACP TV is an educational media project of Acoma Capital Partners, Inc., a Colorado real
          estate company (License EC.100052724). Acoma Capital Partners arranges commercial financing
          through third-party capital providers and is not a bank. Stories are composites for
          illustration and are not a commitment to lend or a promise of any outcome.
          {' '}(720) 772-1327 · ginorod@acomacapitalpartners.com
        </p>
        <p className="tvf-back"><Link href="/">Back to Acoma Capital Partners</Link></p>
      </div>
    </footer>
  )
}
