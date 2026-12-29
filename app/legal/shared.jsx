// app/legal/shared.jsx
// Shared shell and styles for Acoma's footer legal pages
// (Privacy Policy, Terms of Use, Financial Disclaimer, AI Disclosure, Customer Care).
import { bpStyles, BrokerNav, BrokerFooter } from '../broker-programs/shared'

export const EFFECTIVE = 'December 2026'

export const legalStyles = `
.lg-hero { background:#202A54; padding:72px 0 56px; }
#bp .lg-hero h1 { font-size:clamp(34px,6vw,64px); font-weight:900; letter-spacing:-0.03em; line-height:1.0; color:#fff; text-transform:uppercase; margin:0; }
.lg-eyebrow { font-size:12px; font-weight:700; letter-spacing:0.22em; text-transform:uppercase; color:#F6D200; margin-bottom:22px; display:block; }
.lg-lead { margin-top:22px; font-size:17px; line-height:1.7; color:rgba(255,255,255,0.68); max-width:760px; }
.lg-section { padding:64px 0 88px; }
.lg-body { max-width:820px; }
#bp .lg-body h2 { font-size:22px; font-weight:900; color:#202A54; letter-spacing:-0.01em; line-height:1.25; margin:40px 0 14px; max-width:none; }
#bp .lg-body h2:first-child { margin-top:0; }
#bp .lg-body p { font-size:16px; line-height:1.85; color:#444; margin:0 0 16px; }
#bp .lg-body ul { list-style:disc; margin:0 0 16px; padding-left:22px; }
#bp .lg-body li { font-size:16px; line-height:1.8; color:#444; margin:0 0 6px; }
#bp .lg-body a { color:#1179EC; text-decoration:none; }
#bp .lg-body a:hover { text-decoration:underline; }
.lg-eff { margin-top:40px; padding-top:20px; border-top:1px solid #e4e8f0; font-size:13px; font-weight:700; letter-spacing:0.04em; text-transform:uppercase; color:#8a93a3; }
@media(max-width:820px){ .lg-section { padding:44px 0 64px; } }
`

export function LegalPage({ title, lead, children }) {
  return (
    <div id="bp">
      <style dangerouslySetInnerHTML={{ __html: bpStyles + legalStyles }} />

      <div className="bp-colorbar">
        <span style={{ background: '#2C9143' }} /><span style={{ background: '#202A54' }} />
        <span style={{ background: '#1179EC' }} /><span style={{ background: '#F6D200' }} />
      </div>

      <BrokerNav current="legal" />

      <section className="lg-hero">
        <div className="bp-wrap">
          <span className="lg-eyebrow">Acoma Capital Partners</span>
          <h1>{title}</h1>
          {lead ? <p className="lg-lead">{lead}</p> : null}
        </div>
      </section>

      <section className="lg-section">
        <div className="bp-wrap lg-body">
          {children}
          <p className="lg-eff">Effective as of {EFFECTIVE}</p>
        </div>
      </section>

      <BrokerFooter />
    </div>
  )
}
