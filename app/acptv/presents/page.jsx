// app/acptv/presents/page.jsx — ACP Presents: the full Season One library.
import Link from 'next/link'
import { BASE_CSS, TVHeader, TVFooter, SEASON } from '../shell'

export const metadata = {
  title: 'ACP Presents — The Season | ACP TV',
  description: 'Acoma Capital Partners Presents: The Other Side of Capital. The full twelve-part documentary season, one story a month.',
  alternates: { canonical: '/acptv/presents' },
}

const css = `
#acptv .lib { background:var(--cream); padding:72px 0 90px; }
#acptv .sched { border-top:2px solid var(--ink); }
#acptv .row { display:grid; grid-template-columns:70px 1fr 200px auto; align-items:center; gap:22px; padding:20px 4px; border-bottom:1px solid rgba(21,34,42,0.14); transition:padding-left .25s ease; }
#acptv .row:hover { padding-left:12px; }
#acptv .m { font-family:'Bebas Neue',sans-serif; font-size:26px; color:var(--slate); }
#acptv .t { font-size:18px; font-weight:700; color:var(--ink); }
#acptv .t a:hover { color:var(--slate); }
#acptv .g { font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--slate); }
#acptv .s { justify-self:end; font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; }
#acptv .s.now { background:var(--ink); color:var(--cream); padding:6px 12px; }
#acptv .s.soon { color:var(--muted); }
@media(max-width:900px){ #acptv .row { grid-template-columns:48px 1fr auto; } #acptv .g { display:none; } }
`

export default function Presents() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="presents" />
      <section className="phead">
        <div className="wrap">
          <p className="kick">Acoma Capital Partners Presents</p>
          <h1>The Season</h1>
          <p>The Other Side of Capital runs all year, one documentary a month. Each one takes a financing problem that sinks good businesses quietly, tells the story of someone living it, and walks the options that were there the whole time.</p>
        </div>
      </section>
      <section className="lib">
        <div className="wrap sched">
          {SEASON.map((s) => (
            <div key={s.title} className="row">
              <span className="m">{s.month}</span>
              <span className="t">{s.slug ? <Link href={`/acptv/${s.slug}`}>{s.title}</Link> : s.title}</span>
              <span className="g">{s.tag}</span>
              {s.now ? <span className="s now">Now Showing</span> : <span className="s soon">Upcoming</span>}
            </div>
          ))}
        </div>
      </section>
      <TVFooter />
    </div>
  )
}
