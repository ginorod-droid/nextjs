// app/acptv/coming-soon/page.jsx — Coming Soon: upcoming titles and premiere dates.
import { BASE_CSS, TVHeader, TVFooter, SEASON } from '../shell'

export const metadata = {
  title: 'Coming Soon | ACP TV',
  description: 'What is next on ACP TV. Upcoming documentaries in The Other Side of Capital, one a month through 2027.',
  alternates: { canonical: '/acptv/coming-soon' },
}

const UPCOMING = SEASON.filter((s) => !s.now)

const css = `
#acptv .cs { background:var(--cream); padding:72px 0 92px; }
#acptv .cg { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
#acptv .cc { background:var(--paper); border-top:4px solid var(--olive); padding:26px 24px 24px; display:flex; flex-direction:column; min-height:180px; }
#acptv .cc .mo { font-family:'Bebas Neue',sans-serif; font-size:30px; color:var(--slate); line-height:1; margin-bottom:10px; }
#acptv .cc h3 { font-size:19px; font-weight:800; color:var(--ink); line-height:1.15; margin-bottom:12px; flex:1; }
#acptv .cc .tg { font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--slate); }
@media(max-width:900px){ #acptv .cg { grid-template-columns:1fr; } }
`

export default function ComingSoon() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="soon" />
      <section className="phead">
        <div className="wrap">
          <p className="kick">ACP TV</p>
          <h1>Coming Soon</h1>
          <p>Eleven more documentaries after the premiere, one a month through the year. Here is what is on the way.</p>
        </div>
      </section>
      <section className="cs">
        <div className="wrap cg">
          {UPCOMING.map((s) => (
            <article key={s.title} className="cc">
              <span className="mo">{s.month}</span>
              <h3>{s.title}</h3>
              <span className="tg">{s.tag}</span>
            </article>
          ))}
        </div>
      </section>
      <TVFooter />
    </div>
  )
}
