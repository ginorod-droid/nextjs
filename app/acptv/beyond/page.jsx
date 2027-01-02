// app/acptv/beyond/page.jsx — Beyond the Story: the written companions.
import Link from 'next/link'
import { BASE_CSS, TVHeader, TVFooter } from '../shell'

export const metadata = {
  title: 'Beyond the Story — Companion Articles | ACP TV',
  description: 'The written companion to every ACP TV documentary: the full story in plain language, the options laid out, and a straight read on whether there is a path.',
  alternates: { canonical: '/acptv/beyond' },
}

const css = `
#acptv .by { background:var(--paper); padding:72px 0 92px; }
#acptv .feat { display:grid; grid-template-columns:1.1fr 0.9fr; gap:44px; align-items:center; background:var(--cream); }
#acptv .feat img { width:100%; height:100%; object-fit:cover; }
#acptv .feat .body { padding:40px 40px 40px 0; }
#acptv .feat .tg { font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--olive); }
#acptv .feat h2 { font-family:'Bebas Neue',sans-serif; font-size:clamp(30px,3.6vw,48px); color:var(--ink); line-height:0.98; margin:12px 0 14px; }
#acptv .feat p { font-size:16px; line-height:1.7; color:var(--slate); margin-bottom:22px; max-width:48ch; }
#acptv .more { margin-top:40px; font-size:15px; color:var(--muted); }
@media(max-width:900px){ #acptv .feat { grid-template-columns:1fr; } #acptv .feat .body { padding:28px 24px 32px; } }
`

export default function BeyondIndex() {
  return (
    <div id="acptv">
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      <TVHeader active="beyond" />
      <section className="phead">
        <div className="wrap">
          <p className="kick">ACP TV</p>
          <h1>Beyond the Story</h1>
          <p>Every documentary comes with a written companion: the full story in plain language, the mechanics explained, the options laid out, and a straight read on whether there is a path.</p>
        </div>
      </section>
      <section className="by">
        <div className="wrap">
          <article className="feat">
            <img src="/acptv-poster.png" alt="The Cost of Fast Money" />
            <div className="body">
              <span className="tg">Merchant Cash Advances</span>
              <h2>The Cost of Fast Money</h2>
              <p>What a merchant cash advance really costs, how a cash-flow problem becomes a credit problem, and what a property owner can do before it reaches the building.</p>
              <Link href="/acptv/the-cost-of-fast-money" className="btn btn-olive">Read the story</Link>
            </div>
          </article>
          <p className="more">A new companion lands with each documentary through the season.</p>
        </div>
      </section>
      <TVFooter />
    </div>
  )
}
