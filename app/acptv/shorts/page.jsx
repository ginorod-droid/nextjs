// app/acptv/shorts/page.jsx — Shorts: promos, teasers and trailers.
import { BASE_CSS, TVHeader, TVFooter } from '../shell'

export const metadata = {
  title: 'Shorts — Promos & Trailers | ACP TV',
  description: 'Short promos, teasers and trailers from the ACP TV documentary series.',
  alternates: { canonical: '/acptv/shorts' },
}

const SHORTS = [
  { art: '/acptv-poster.png', label: 'Series trailer', when: 'Premieres January 8' },
  { art: '/acptv-ep1.png', label: 'When fast money costs too much', when: 'January 5' },
  { art: '/acptv-ep2.png', label: 'The domino effect', when: 'January 12' },
  { art: '/acptv-ep3.png', label: 'A $1.2 million property on the line', when: 'January 14' },
]

const css = `
#acptv .sh { background:var(--ink2); padding:70px 0 92px; }
#acptv .sg { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
#acptv .sc figure { aspect-ratio:9/16; overflow:hidden; background:#0e171d; position:relative; }
#acptv .sc figure img { width:100%; height:100%; object-fit:cover; opacity:0.9; }
#acptv .sc figure::after { content:''; position:absolute; inset:0; background:linear-gradient(to top, rgba(15,22,28,0.8), transparent 55%); }
#acptv .sc .when { position:absolute; left:14px; bottom:14px; z-index:2; font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--cream); }
#acptv .sc .lab { padding:14px 2px 0; font-size:14px; font-weight:700; color:var(--cream); line-height:1.3; }
#acptv .note { margin-bottom:34px; font-size:15px; color:rgba(240,232,216,0.6); }
@media(max-width:900px){ #acptv .sg { grid-template-columns:1fr 1fr; } }
`

export default function Shorts() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="shorts" />
      <section className="phead">
        <div className="wrap">
          <p className="kick">ACP TV</p>
          <h1>Shorts</h1>
          <p>Vertical promos, teasers and trailers that run alongside each series. The first ones drop the week before the premiere.</p>
        </div>
      </section>
      <section className="sh">
        <div className="wrap">
          <p className="note">Arriving with Season One. Vertical cuts, built for the feed.</p>
          <div className="sg">
            {SHORTS.map((s) => (
              <article key={s.label} className="sc">
                <figure><img src={s.art} alt={s.label} /><span className="when">{s.when}</span></figure>
                <p className="lab">{s.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TVFooter />
    </div>
  )
}
