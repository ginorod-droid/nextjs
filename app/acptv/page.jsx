// app/acptv/page.jsx — Featured (the ACP TV home). Lean and cinematic: the
// flagship hero and the current series, then a way into the rest of the channel.
// The library, shorts, host and upcoming live on their own menu pages.
import Link from 'next/link'
import { BASE_CSS, TVHeader, TVFooter, EPISODES, MENU, CAL } from './shell'

export const metadata = {
  title: 'ACP TV — An Acoma Capital Partners Media Network',
  description:
    'Short documentaries about the money problems nobody explains until it is too late. ACP TV tells the stories behind commercial real estate financing, then shows what the people living them can do next.',
  alternates: { canonical: '/acptv' },
  openGraph: {
    type: 'website', url: 'https://www.acomacapitalpartners.com/acptv', siteName: 'Acoma Capital Partners',
    title: 'ACP TV — An Acoma Capital Partners Media Network',
    description: 'Short documentaries about the money problems nobody explains until it is too late.',
  },
}

const EXPLORE = MENU.filter((m) => m.key !== 'featured').map((m) => {
  const blurb = {
    presents: 'The full twelve-part season, one documentary a month.',
    shorts: 'Promos, teasers and trailers from the series.',
    gino: 'Financing insights from your host, Gino from Acoma.',
    beyond: 'The written companion to every documentary.',
    soon: 'Trailers and premiere dates for what is next.',
  }[m.key]
  return { ...m, blurb }
})

const css = `
#acptv .hero { position:relative; min-height:88vh; display:flex; align-items:center; overflow:hidden; background:radial-gradient(130% 100% at 72% 40%, #24404d 0%, var(--ink) 55%); }
#acptv .hero::before { content:'ACP TV'; position:absolute; right:-2%; bottom:-12%; font-family:'Bebas Neue',sans-serif; font-size:34vw; line-height:0.8; color:rgba(240,232,216,0.035); pointer-events:none; white-space:nowrap; }
#acptv .hero::after { content:''; position:absolute; inset:0; pointer-events:none; background:radial-gradient(120% 90% at 30% 20%, transparent 50%, rgba(0,0,0,0.45)); }
#acptv .hero-grid { position:relative; z-index:2; display:grid; grid-template-columns:1.05fr 0.95fr; gap:60px; align-items:center; width:100%; padding:70px 0; }
#acptv .hk { display:flex; align-items:center; gap:14px; margin-bottom:22px; }
#acptv .hk i { width:8px; height:8px; border-radius:50%; background:#e0564a; animation:acptv-pulse 2.4s infinite; }
#acptv .hk span { font-size:12px; font-weight:700; letter-spacing:0.16em; text-transform:uppercase; color:var(--olive); }
#acptv .ht { font-family:'Bebas Neue',sans-serif; font-size:clamp(56px,8vw,118px); line-height:0.9; color:var(--cream); }
#acptv .hd { margin-top:22px; font-size:18px; line-height:1.7; color:rgba(240,232,216,0.72); max-width:46ch; }
#acptv .hm { display:flex; flex-wrap:wrap; gap:10px; margin-top:24px; }
#acptv .hm span { font-size:12px; font-weight:600; color:rgba(240,232,216,0.82); border:1px solid rgba(240,232,216,0.25); padding:6px 12px; }
#acptv .ha { display:flex; align-items:center; gap:20px; margin-top:30px; flex-wrap:wrap; }
#acptv .hw { font-size:13px; font-weight:600; color:rgba(240,232,216,0.5); }
#acptv .hart { position:relative; }
#acptv .hart img { width:100%; box-shadow:0 50px 100px rgba(0,0,0,0.6); animation:acptv-reveal 1.5s cubic-bezier(.2,.7,.2,1) both; }
#acptv .hart::before { content:''; position:absolute; inset:-16px -16px 18px 18px; border:2px solid var(--olive); z-index:-1; }
#acptv .scr { position:absolute; left:50%; bottom:26px; transform:translateX(-50%); z-index:2; font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:rgba(240,232,216,0.45); }

#acptv .mod { background:var(--ink2); padding:92px 0; }
#acptv .mh { display:flex; align-items:baseline; gap:16px; margin-bottom:38px; flex-wrap:wrap; }
#acptv .mh h2 { font-family:'Bebas Neue',sans-serif; font-size:clamp(34px,4.4vw,58px); color:var(--cream); line-height:0.95; }
#acptv .mh span { font-size:14px; color:var(--olive); font-weight:600; }
#acptv .mg { display:grid; grid-template-columns:1.5fr 1fr; gap:34px; align-items:start; }
#acptv .stage { position:relative; aspect-ratio:16/9; background:#0e171d url('/acptv-ep3.png') center/cover; }
#acptv .stage::after { content:''; position:absolute; inset:0; background:linear-gradient(to top, rgba(15,22,28,0.85), rgba(15,22,28,0.2)); }
#acptv .stage .l { position:absolute; left:24px; bottom:22px; z-index:2; }
#acptv .stage .l b { display:block; font-family:'Bebas Neue',sans-serif; font-size:30px; color:var(--cream); line-height:1; }
#acptv .stage .l span { font-size:12px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:var(--olive); }
#acptv .pl { list-style:none; display:grid; gap:14px; }
#acptv .pl a { display:grid; grid-template-columns:118px 1fr; gap:16px; align-items:center; }
#acptv .pl .th { aspect-ratio:16/9; overflow:hidden; background:#0e171d; }
#acptv .pl .th img { width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
#acptv .pl a:hover .th img { transform:scale(1.06); }
#acptv .pl .ep { font-size:11px; font-weight:700; letter-spacing:0.1em; color:var(--olive); }
#acptv .pl .t { font-size:15px; font-weight:700; color:var(--cream); line-height:1.25; margin:3px 0; }
#acptv .pl .d { font-size:12px; color:rgba(240,232,216,0.5); }

#acptv .expl { background:var(--cream); padding:88px 0; }
#acptv .expl h2 { font-family:'Bebas Neue',sans-serif; font-size:clamp(34px,4.6vw,58px); color:var(--ink); line-height:0.95; margin-bottom:38px; }
#acptv .eg { display:grid; grid-template-columns:repeat(5,1fr); gap:1px; background:rgba(21,34,42,0.14); border:1px solid rgba(21,34,42,0.14); }
#acptv .ec { background:var(--cream); padding:26px 22px 24px; display:flex; flex-direction:column; min-height:180px; transition:background .2s ease; }
#acptv .ec:hover { background:#e9e1cf; }
#acptv .ec h3 { font-family:'Bebas Neue',sans-serif; font-size:24px; color:var(--ink); line-height:1; margin-bottom:10px; }
#acptv .ec p { font-size:13px; line-height:1.55; color:var(--slate); flex:1; }
#acptv .ec .go { margin-top:14px; font-size:11px; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; color:var(--olive); }

@keyframes acptv-reveal { from { transform:scale(1.07); opacity:0.2; } to { transform:scale(1); opacity:1; } }
@keyframes acptv-pulse { 0% { box-shadow:0 0 0 0 rgba(224,86,74,0.6);} 70% { box-shadow:0 0 0 10px rgba(224,86,74,0);} 100% { box-shadow:0 0 0 0 rgba(224,86,74,0);} }
@media (prefers-reduced-motion: reduce){ #acptv .hart img, #acptv .hk i { animation:none; } }
@media(max-width:1040px){ #acptv .eg { grid-template-columns:1fr 1fr; } }
@media(max-width:900px){ #acptv .hero { min-height:auto; } #acptv .hero-grid { grid-template-columns:1fr; gap:36px; padding:44px 0; } #acptv .hero::before { font-size:60vw; } #acptv .mg { grid-template-columns:1fr; gap:26px; } #acptv .eg { grid-template-columns:1fr; } }
`

export default function ACPTVFeatured() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="featured" />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="hk"><i /><span>Now premiering · Season One</span></div>
            <h1 className="ht">The Cost<br />of Fast Money</h1>
            <p className="hd">
              A business owner with a $1.2 million property reaches for a merchant cash advance.
              A three-part documentary on how fast money finds its way all the way to the building,
              and what an owner can do before it gets there.
            </p>
            <div className="hm">
              <span>Three-part documentary</span><span>Merchant Cash Advances</span><span>Premieres January 8</span>
            </div>
            <div className="ha">
              <Link href="/acptv/the-cost-of-fast-money" className="btn btn-olive">Read the story</Link>
              <span className="hw">Trailer premieres January 8</span>
            </div>
          </div>
          <div className="hart">
            <img src="/acptv-poster.png" alt="The Cost of Fast Money — a three-part documentary from Acoma Capital Partners" />
          </div>
        </div>
        <div className="scr">Scroll</div>
      </section>

      <section className="mod">
        <div className="wrap">
          <div className="mh">
            <h2>Watch the series</h2>
            <span>Three chapters, premiering January 11 to 15</span>
          </div>
          <div className="mg">
            <div className="stage"><div className="l"><span>Premiering this month</span><b>The Cost of Fast Money</b></div></div>
            <ul className="pl">
              {EPISODES.map((e) => (
                <li key={e.n}>
                  <Link href="/acptv/the-cost-of-fast-money">
                    <div className="th"><img src={e.art} alt={`Episode ${e.n}, ${e.title}`} /></div>
                    <div>
                      <div className="ep">Episode {e.n} · {e.len}</div>
                      <div className="t">{e.title}</div>
                      <div className="d">Premieres {e.date}</div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="expl">
        <div className="wrap">
          <h2>What&apos;s on ACP TV</h2>
          <div className="eg">
            {EXPLORE.map((m) => (
              <Link key={m.key} href={m.href} className="ec">
                <h3>{m.label}</h3>
                <p>{m.blurb}</p>
                <span className="go">Open</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TVFooter />
    </div>
  )
}
