// app/acptv/gino/page.jsx — Gino from Acoma: the host and his financing insights.
import { BASE_CSS, TVHeader, TVFooter, CAL } from '../shell'

export const metadata = {
  title: 'Gino from Acoma | ACP TV',
  description: 'Your host on ACP TV. Financing insights from Gino Rodrigues of Acoma Capital Partners, plainly and without the sales pitch.',
  alternates: { canonical: '/acptv/gino' },
}

const css = `
#acptv .gn { background:var(--paper); padding:72px 0 90px; }
#acptv .gg { display:grid; grid-template-columns:260px 1fr; gap:54px; align-items:start; }
#acptv .gf { aspect-ratio:3/4; background:var(--ink); display:flex; align-items:center; justify-content:center; position:relative; }
#acptv .gf span { font-family:'Bebas Neue',sans-serif; font-size:120px; color:var(--olive); }
#acptv .gf::after { content:''; position:absolute; inset:0; border:2px solid var(--olive); transform:translate(14px,14px); }
#acptv .gcap { margin-top:14px; font-size:12px; color:var(--muted); letter-spacing:0.04em; }
#acptv .gn h2 { font-family:'Bebas Neue',sans-serif; font-size:clamp(30px,3.4vw,46px); color:var(--ink); line-height:1; margin-bottom:16px; }
#acptv .gn p { font-size:17px; line-height:1.8; color:var(--slate); max-width:60ch; margin-bottom:18px; }
#acptv .gn .btn { margin-top:8px; }
@media(max-width:900px){ #acptv .gg { grid-template-columns:1fr; gap:28px; } #acptv .gf { max-width:200px; } }
`

export default function GinoFromAcoma() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="gino" />
      <section className="phead">
        <div className="wrap">
          <p className="kick">Your Host</p>
          <h1>Gino from Acoma</h1>
          <p>The face of ACP TV. Straight talk on the financing problems business and property owners actually run into, and what to do about them.</p>
        </div>
      </section>
      <section className="gn">
        <div className="wrap gg">
          <div>
            <div className="gf"><span>G</span></div>
            <p className="gcap">Host video in production</p>
          </div>
          <div>
            <h2>Decades of getting the deal done</h2>
            <p>
              Gino Rodrigues has spent decades arranging financing for the deals banks decline. On ACP
              TV he walks through the problems he sees every week, plainly and without the sales pitch,
              so the person living one of these stories knows there is a path worth a conversation.
            </p>
            <p>
              Short host segments and financing explainers land here alongside the documentaries, the
              kind of thing you would ask a broker over coffee if you knew which one to call.
            </p>
            <a href={CAL} target="_blank" rel="noreferrer" className="btn btn-olive">Talk to Gino</a>
          </div>
        </div>
      </section>
      <TVFooter />
    </div>
  )
}
