"use client";
import { useEffect, useState } from "react";

const NAVY   = "#202A54";
const GREEN  = "#2C9143";
const BLUE   = "#1179EC";
const YELLOW = "#F6D200";
const W = "#ffffff";
const P = "'Poppins', sans-serif";
const I = "'Inter', sans-serif";

const CAL = "https://calendly.com/acomacapitalpartners/new-meeting";
const DEAL_ENDPOINT = "https://script.google.com/macros/s/AKfycbze_jrkesBUQyu4rVUFko2EGoXDhOGw1WiNJ4iGaOuwW7rczi3EjG-F4uIxXYV93Gy4/exec";

function DealForm() {
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "", ptype: "", value: "", loan: "", purpose: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const lbl: React.CSSProperties = { fontFamily: P, fontWeight: 600, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5b667d", marginBottom: 6, display: "block" };
  const inp: React.CSSProperties = { width: "100%", fontFamily: I, fontSize: 15, color: "#0a0a0a", background: W, border: "1px solid #d5dbe6", padding: "12px 14px", outline: "none", boxSizing: "border-box" };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!f.name || !f.email) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const src = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("src") : null;
      const page = "/fast50" + (src ? "?src=" + src : "");
      const res = await fetch(DEAL_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          type: "deal-submission", source: "fast50", name: f.name, email: f.email, phone: f.phone,
          propertyType: f.ptype, address: f.address, propertyValue: f.value,
          loanAmount: f.loan, purpose: f.purpose, website: f.website, page,
        }),
      });
      const out = await res.json();
      if (!out.ok) throw new Error("failed");
      setStatus("done");
    } catch { setStatus("error"); }
  };

  if (status === "done") {
    return (
      <div style={{ textAlign: "center", padding: "40px 8px" }}>
        <div style={{ fontFamily: P, fontWeight: 900, fontSize: 24, color: NAVY, marginBottom: 10 }}>Got it. Thank you.</div>
        <p style={{ fontFamily: I, fontSize: 15, lineHeight: 1.7, color: "#555" }}>Your property is on our desk. We will come back to you with a read, usually the same day. If it is time-sensitive, call <a href="tel:7207721327" style={{ color: NAVY, fontWeight: 600, textDecoration: "none" }}>(720) 772-1327</a>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} aria-hidden="true" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div><label style={lbl}>Name *</label><input style={inp} value={f.name} onChange={set("name")} required /></div>
        <div><label style={lbl}>Phone</label><input style={inp} value={f.phone} onChange={set("phone")} /></div>
      </div>
      <div style={{ marginTop: 14 }}><label style={lbl}>Email *</label><input type="email" style={inp} value={f.email} onChange={set("email")} required /></div>
      <div style={{ marginTop: 14 }}><label style={lbl}>Property address</label><input style={inp} value={f.address} onChange={set("address")} placeholder="Street, city, state" /></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
        <div>
          <label style={lbl}>Property type</label>
          <select style={inp} value={f.ptype} onChange={set("ptype")}>
            <option value="">Select</option>
            <option>Single-family rental</option>
            <option>2 to 4 units</option>
            <option>Multifamily (5+)</option>
            <option>Mixed-use</option>
            <option>Office / retail / warehouse</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label style={lbl}>Purpose</label>
          <select style={inp} value={f.purpose} onChange={set("purpose")}>
            <option value="">Select</option>
            <option>Cash-out refinance</option>
            <option>Refinance existing loan</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
        <div><label style={lbl}>Property value</label><input style={inp} value={f.value} onChange={set("value")} placeholder="$" /></div>
        <div><label style={lbl}>Cash you need</label><input style={inp} value={f.loan} onChange={set("loan")} placeholder="$" /></div>
      </div>
      {status === "error" && <p style={{ fontFamily: I, fontSize: 13, color: "#c0392b", marginTop: 14 }}>Name and email are required. If it keeps failing, call (720) 772-1327.</p>}
      <button type="submit" disabled={status === "sending"} style={{ width: "100%", marginTop: 20, fontFamily: P, fontWeight: 700, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", background: status === "sending" ? "#8a93a3" : GREEN, color: W, border: "none", padding: "17px", cursor: status === "sending" ? "default" : "pointer" }}>
        {status === "sending" ? "Sending…" : "Submit Property →"}
      </button>
      <p style={{ fontFamily: I, fontSize: 12, lineHeight: 1.6, color: "#8a93a3", marginTop: 14 }}>
        Fast50 is for commercial property and rentals you do not live in. By submitting you agree we may contact you about your deal. Acoma arranges financing through its network and is not a lender.
      </p>
    </form>
  );
}

export default function Fast50() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const stats: [string, string, string][] = [
    ["Up to 50% of as-is value", "Free and clear or under 50% owed", YELLOW],
    ["No minimum credit score", "Your score is used to set the rate", GREEN],
    ["1-day title seasoning", "Just took title? You can apply", YELLOW],
    ["30-year fixed", "No balloon and no extension fees", GREEN],
  ];

  const cards: [string, string, string][] = [
    ["Wholesalers who paid cash", "You bought with cash to lock up the deal, and now that money is sitting in the deed. Fast50 can pull up to half of the as-is value back out as early as one day after closing. It works best on a property you plan to hold or rent, because a prepay penalty applies if you sell or refinance in the first five years. We walk through that cost with you before you apply.", GREEN],
    ["Investors done with short-term money", "Six and twelve month hard money comes with a clock, extension fees and a balloon at the end. Fast50 is a 30-year fixed loan with no balloon, so the loan matches how long you actually hold the property. It covers single-family rentals through four units, multifamily, mixed-use and commercial property.", YELLOW],
    ["Heirs who need cash now", "You inherited a rental or a commercial building, and the bank turned you down over credit. Fast50 has no minimum credit score, and your score is used to set the rate. You can apply one day after the property is in your name. It costs more than a bank loan, so before you sign anything we show you the rate, the points, the prepay and the cash you walk away with. A house you plan to live in does not qualify.", BLUE],
  ];

  const steps: [string, string, string, string][] = [
    ["01", "Send the property", "The address, what you think it is worth, what you owe on it and how much cash you need. That is enough to start.", YELLOW],
    ["02", "Get your read", "Usually the same day. We tell you what Fast50 can do and what it costs. If another program fits you better, we say so.", GREEN],
    ["03", "Close and get funded", "We take your file to the underwriters and work with you through closing.", BLUE],
  ];

  return (
    <main>
      <style>{`
        .f50-nav-phone { font-family:${P}; font-weight:600; font-size:13px; color:rgba(255,255,255,.65); text-decoration:none; }
        .f50-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:28px; }
        .f50-grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:28px; }
        .f50-submit { display:grid; grid-template-columns:1.25fr 1fr; gap:48px; align-items:start; }
        @media (max-width:760px){
          .f50-stats { grid-template-columns:1fr 1fr; }
          .f50-grid3 { grid-template-columns:1fr; }
          .f50-submit { grid-template-columns:1fr; }
          .f50-nav-phone { display:none; }
          .f50-h1 { font-size:clamp(34px,9vw,46px) !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: scrolled ? "rgba(32,42,84,0.97)" : NAVY, backdropFilter: scrolled ? "blur(12px)" : "none", transition: "all .3s" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
          <img src="/acoma-logo-white.png" alt="Acoma Capital Partners" style={{ height: 38, width: "auto", display: "block" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <a href="tel:7207721327" className="f50-nav-phone">(720) 772-1327</a>
            <a href={CAL} target="_blank" rel="noopener" style={{ fontFamily: P, fontWeight: 700, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", background: YELLOW, color: NAVY, padding: "12px 24px", textDecoration: "none" }}>Schedule A Call</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "flex-end", background: NAVY, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src="/hero.jpeg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%", opacity: 0.3 }} />
        </div>
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "70px 40px 84px", width: "100%" }}>
          <p style={{ fontFamily: P, fontWeight: 700, fontSize: 13, letterSpacing: "0.25em", textTransform: "uppercase", color: W, marginBottom: 10 }}>Fast50 · Cash Out Of Property You Own · Nationwide</p>
          <p style={{ fontFamily: I, fontSize: 13, letterSpacing: "0.04em", color: "rgba(255,255,255,.55)", marginBottom: 26 }}>Except California and Arizona</p>
          <h1 className="f50-h1" style={{ fontFamily: P, fontWeight: 900, fontSize: "clamp(40px,6.6vw,84px)", lineHeight: 1.0, color: W, marginBottom: 30, letterSpacing: "-0.02em", maxWidth: 940 }}>
            Own it free and clear? <span style={{ color: YELLOW }}>Pull your cash out.</span>
          </h1>
          <p style={{ fontFamily: I, fontSize: 19, lineHeight: 1.7, color: "rgba(255,255,255,.78)", maxWidth: 660, marginBottom: 40 }}>
            Fast50 is a 30-year fixed loan against commercial property or a rental you own outright, or owe less than half its value on. The underwriters lend on today&apos;s as-is value, there is no minimum credit score, and you can apply one day after you take title.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 60 }}>
            <a href="#submit-deal" style={{ fontFamily: P, fontWeight: 700, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", background: GREEN, color: W, padding: "18px 40px", textDecoration: "none" }}>Submit Your Property →</a>
          </div>
          <div className="f50-stats">
            {stats.map(([big, small, c], i) => (
              <div key={i} style={{ borderLeft: `3px solid ${c}`, paddingLeft: 16 }}>
                <div style={{ fontFamily: P, fontWeight: 900, fontSize: 19, color: W, lineHeight: 1.2 }}>{big}</div>
                <div style={{ fontFamily: I, fontSize: 13, color: "rgba(255,255,255,.6)", marginTop: 4 }}>{small}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RULE */}
      <div style={{ background: NAVY, borderTop: `3px solid ${YELLOW}`, borderBottom: `3px solid ${YELLOW}`, padding: "18px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", fontFamily: P, fontWeight: 700, fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,.75)", textAlign: "center" }}>More ways to get to the money in your property</div>
      </div>

      {/* PITCH */}
      <section style={{ background: W, padding: "92px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <p style={{ fontFamily: P, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: GREEN, marginBottom: 16 }}>Who uses Fast50</p>
          <h2 style={{ fontFamily: P, fontWeight: 900, fontSize: "clamp(28px,4vw,42px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em", maxWidth: 760, marginBottom: 54 }}>Built for owners with equity and a reason to use it now.</h2>
          <div className="f50-grid3">
            {cards.map(([t, body, c], i) => (
              <div key={i} style={{ background: "#f7f8fb", borderTop: `5px solid ${c}`, padding: "34px 30px" }}>
                <h3 style={{ fontFamily: P, fontWeight: 800, fontSize: 20, color: NAVY, marginBottom: 14 }}>{t}</h3>
                <p style={{ fontFamily: I, fontSize: 15, lineHeight: 1.75, color: "#3a4668" }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT IT COSTS */}
      <section style={{ background: "#f7f8fb", padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <p style={{ fontFamily: P, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: GREEN, marginBottom: 16 }}>What it costs</p>
          <h2 style={{ fontFamily: P, fontWeight: 900, fontSize: "clamp(26px,3.6vw,38px)", color: NAVY, lineHeight: 1.1, marginBottom: 24, maxWidth: 760 }}>You see the whole cost before you commit.</h2>
          <p style={{ fontFamily: I, fontSize: 16, lineHeight: 1.8, color: "#3a4668", maxWidth: 820 }}>
            Fast50 rates run above bank and standard rental loan rates, because the program says yes to owners those lenders turn away. The underwriters pull credit, and your score is part of how the rate is set. Broker points are paid at closing, and a prepay penalty applies for the first five years, starting at 5% and stepping down each year. Before you sign, you get one page with your rate, points, prepay schedule, monthly payment and cash to you. If another program in our lineup costs you less, we tell you.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: NAVY, padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <p style={{ fontFamily: P, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: YELLOW, marginBottom: 16 }}>How it works</p>
          <h2 style={{ fontFamily: P, fontWeight: 900, fontSize: "clamp(26px,3.6vw,38px)", color: W, lineHeight: 1.1, marginBottom: 50 }}>From your property to your cash.</h2>
          <div className="f50-grid3">
            {steps.map(([n, t, body, c], i) => (
              <div key={i}>
                <div style={{ fontFamily: P, fontWeight: 900, fontSize: 40, color: c, lineHeight: 1, marginBottom: 14 }}>{n}</div>
                <h3 style={{ fontFamily: P, fontWeight: 800, fontSize: 19, color: W, marginBottom: 10 }}>{t}</h3>
                <p style={{ fontFamily: I, fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,.7)" }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUBMIT A DEAL */}
      <section id="submit-deal" style={{ background: "#eef1f6", padding: "92px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <div className="f50-submit">
            <div style={{ background: W, padding: "40px 38px", boxShadow: "0 1px 3px rgba(32,42,84,.1)" }}>
              <h2 style={{ fontFamily: P, fontWeight: 900, fontSize: 30, color: NAVY, marginBottom: 8 }}>Put the property on our desk</h2>
              <p style={{ fontFamily: I, fontSize: 15, lineHeight: 1.7, color: "#5b667d", marginBottom: 28 }}>Tell us about the property and what you need. We come back with a read, usually the same day.</p>
              <DealForm />
            </div>
            <div style={{ paddingTop: 8 }}>
              <h3 style={{ fontFamily: P, fontWeight: 800, fontSize: 21, color: NAVY, marginBottom: 14 }}>Prefer to talk it through?</h3>
              <p style={{ fontFamily: I, fontSize: 15, lineHeight: 1.75, color: "#3a4668", marginBottom: 24 }}>Get Gino on the phone and walk the property. If it is time-sensitive, call and we will give you a read on the spot.</p>
              <a href={CAL} target="_blank" rel="noopener" style={{ fontFamily: P, fontWeight: 700, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", background: GREEN, color: W, padding: "16px 34px", textDecoration: "none", display: "inline-block" }}>Schedule A Call →</a>
              <p style={{ fontFamily: P, fontWeight: 600, fontSize: 15, color: NAVY, marginTop: 22 }}>Or call <a href="tel:7207721327" style={{ color: GREEN, textDecoration: "none" }}>(720) 772-1327</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: NAVY, padding: "52px 0 36px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 24 }}>
            <div>
              <img src="/acoma-logo-white.png" alt="Acoma Capital Partners" style={{ height: 32, width: "auto", display: "block", marginBottom: 8 }} />
              <p style={{ fontFamily: I, fontSize: 12, color: "rgba(255,255,255,.35)" }}>Denver, Colorado</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <a href="tel:7207721327" style={{ fontFamily: P, fontWeight: 600, fontSize: 13, color: "rgba(255,255,255,.65)", textDecoration: "none", display: "block", marginBottom: 4 }}>(720) 772-1327</a>
              <a href="mailto:ginorod@acomacapitalpartners.com" style={{ fontFamily: I, fontSize: 12, color: "rgba(255,255,255,.35)", textDecoration: "none" }}>ginorod@acomacapitalpartners.com</a>
            </div>
          </div>
          <p style={{ fontFamily: I, fontSize: 12, lineHeight: 1.7, color: "rgba(255,255,255,.35)", maxWidth: 860, marginBottom: 22 }}>
            Acoma Capital Partners arranges financing through its lending network and is not a lender. Fast50 is a business-purpose loan for commercial property and non-owner-occupied rentals only. It is not available for a home you live in. Programs, terms and eligibility are subject to underwriting approval and may change without notice.
          </p>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontFamily: I, fontSize: 12, color: "rgba(255,255,255,.2)" }}>© 2026 Acoma Capital Partners, Inc. · CO Real Estate License EC.100052724</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
