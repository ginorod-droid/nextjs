export const ppStyles = `
#bp a:focus-visible,#bp button:focus-visible { outline:3px solid #1179EC; outline-offset:3px; }
.pp-navy a:focus-visible,.pp-hero a:focus-visible,.pp-gino a:focus-visible { outline-color:#F6D200 !important; }

.pp-hero { background:#202A54 url(/about.jpeg) center 30%/cover; position:relative; }
.pp-hero::before { content:''; position:absolute; inset:0; background:linear-gradient(90deg,rgba(32,42,84,0.97) 0%,rgba(32,42,84,0.82) 55%,rgba(32,42,84,0.62) 100%); }
.pp-hero-grid { position:relative; display:grid; grid-template-columns:1fr minmax(0,520px); gap:64px; padding-top:72px; padding-bottom:88px; align-items:start; }
.pp-welcome { padding-top:28px; position:sticky; top:90px; }
#bp .pp-welcome h1 { font-size:clamp(34px,4.2vw,56px); font-weight:900; line-height:1.04; letter-spacing:-0.03em; color:#fff; text-wrap:balance; margin-bottom:22px; }
#bp .pp-welcome p { font-size:18px; line-height:1.6; color:rgba(255,255,255,0.86); max-width:480px; }
#bp .pp-welcome .pp-small { font-size:14px; color:rgba(255,255,255,0.72); margin-top:16px; }
.pp-doors { display:flex; flex-wrap:wrap; gap:12px; margin-top:30px; }
.pp-door { display:flex; align-items:center; justify-content:center; min-height:56px; padding:0 30px; font-size:16px; font-weight:700; color:#fff; border:2px solid rgba(255,255,255,0.6); text-decoration:none; }
.pp-door:hover { border-color:#fff; }
.pp-door-main { background:#F6D200; border-color:#F6D200; color:#202A54; }
.pp-door-main:hover { background:#ffe23a; border-color:#ffe23a; }
.pp-form { scroll-margin-top:96px; }

.df { background:#fff; color:#202A54; padding:32px; border-top:6px solid #F6D200; }
.df:focus { outline:none; }
.df-needs { border:0; margin:0; padding:0; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-width:0; }
#bp .df-h { font-size:24px; font-weight:900; letter-spacing:-0.02em; line-height:1.2; color:#202A54; padding:0; margin-bottom:18px; }
.df-need { position:relative; cursor:pointer; display:block; }
.df-need input { position:absolute; inset:0; opacity:0; width:100%; height:100%; margin:0; cursor:pointer; }
.df-need span { display:block; height:100%; border:2px solid #d4d9e0; padding:14px 16px; }
.df-need b { display:block; font-size:16px; line-height:1.3; }
.df-need small { display:block; font-size:13px; line-height:1.4; color:#5b6478; margin-top:2px; }
.df-need:hover span { border-color:#1179EC; }
.df-need input:checked + span { border-color:#202A54; background:#202A54; color:#fff; }
.df-need input:checked + span small { color:rgba(255,255,255,0.8); }
.df-need input:focus-visible + span { outline:3px solid #1179EC; outline-offset:2px; }
#bp .df-step { font-size:16px; font-weight:900; margin:28px 0 14px; padding-top:22px; border-top:1px solid #e4e8f0; }
.df-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; align-items:start; }
.df-grid .full { grid-column:1 / -1; }
.df-f { min-width:0; }
.df-f label { display:block; font-size:14px; font-weight:600; margin-bottom:6px; color:#202A54; }
.df-f input,.df-f select,.df-f textarea { width:100%; min-height:48px; border:1px solid #8b94a7; border-radius:0; background:#fff; color:#202A54; padding:0 12px; font:400 16px 'Poppins',sans-serif; }
.df-f textarea { padding:12px; resize:vertical; display:block; }
.df-f ::placeholder { color:#667085; opacity:1; }
.df-f input:focus,.df-f select:focus,.df-f textarea:focus { outline:3px solid #1179EC; outline-offset:0; border-color:#1179EC; }
.df-f [aria-invalid] { border:2px solid #b42318; }
.df-money { position:relative; display:block; }
.df-money::before { content:'$'; position:absolute; left:12px; top:0; line-height:48px; color:#5b6478; }
.df-money input { padding-left:28px; font-variant-numeric:tabular-nums; }
#bp .df-err { color:#b42318; font-size:13px; margin-top:5px; }
#bp .df-ask { background:#e9f5ec; padding:14px 16px; font-size:15px; }
.df-ask b { font-size:18px; font-weight:900; font-variant-numeric:tabular-nums; }
#bp .df-problem { background:#fdecea; color:#8f1c13; padding:14px 16px; margin-top:20px; font-size:15px; }
.df-send { width:100%; min-height:56px; margin-top:22px; border:0; background:#237a37; color:#fff; font:700 17px 'Poppins',sans-serif; cursor:pointer; }
.df-send:hover { background:#1b642c; }
.df-send:disabled { opacity:0.7; cursor:wait; }
#bp .df-foot { font-size:13px; line-height:1.55; color:#5b6478; margin-top:14px; }
.df-link { background:none; border:0; padding:0; font:inherit; color:#0c5fbd; text-decoration:underline; cursor:pointer; }
.df-trap { position:absolute; left:-9999px; width:1px; height:1px; opacity:0; }
.df-done p { font-size:16px; margin-bottom:12px !important; }
#bp .df-done .df-step { border:0; padding:0; margin:0 0 6px !important; color:#237a37; }
.df-done a { color:#0c5fbd; font-weight:700; }

.pp-sec { padding:84px 0; }
.pp-off { background:#f4f6f9; }
.pp-navy { background:#202A54; }
#bp.pp h2:not(.df-h) { font-size:clamp(28px,3.4vw,42px); margin-bottom:30px; }
#bp .pp-navy h2, #bp .pp-gino h2 { color:#fff; }
#bp.pp h3 { font-size:17px; font-weight:700; line-height:1.35; margin-bottom:6px; }
.pp-lead { font-size:17px; color:#4a5268; max-width:640px; }
.pp-tr { display:grid; grid-template-columns:2.2fr 1fr 1fr 0.8fr; gap:24px; padding:20px 0 20px 20px; border-bottom:1px solid #e4e8f0; border-left:5px solid transparent; align-items:center; font-weight:700; }
.pp-th { font-size:14px; font-weight:600; color:#5b6478; padding-top:0; padding-bottom:12px; }
.pp-tr a { font-size:20px; font-weight:900; color:#202A54; text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:4px; text-decoration-color:#b9c0ce; }
.pp-tr a:hover { text-decoration-color:#1179EC; }
.pp-tr small { display:block; font-size:14px; font-weight:400; line-height:1.5; color:#4a5268; margin-top:5px; max-width:460px; }
.pp-wide { grid-column:span 2; }
.pp-facts { display:grid; grid-template-columns:1fr 1.3fr 1.3fr; gap:44px; margin-top:44px; }
.pp-facts p,.pp-paid p { font-size:15px; color:#4a5268; line-height:1.65; }
.pp-steps { list-style:none; margin:0; padding:0; counter-reset:s; display:grid; grid-template-columns:repeat(4,1fr); gap:36px 32px; }
.pp-steps li { counter-increment:s; border-top:2px solid rgba(255,255,255,0.25); padding-top:16px !important; }
.pp-steps li::before { content:counter(s); display:block; font-size:30px; font-weight:900; line-height:1; color:#F6D200; margin-bottom:12px; }
.pp-steps h3 { color:#fff; }
.pp-steps p { font-size:15px; line-height:1.6; color:rgba(255,255,255,0.8); }
.pp-paid { display:grid; grid-template-columns:repeat(3,1fr); gap:44px; }
.pp-calc { display:grid; grid-template-columns:1fr 1fr 1fr 1.6fr; gap:20px; align-items:end; margin-top:28px; }
#bp .pp-pay { font-size:15px; line-height:1.3; padding-left:12px; }
.pp-pay b { display:block; font-size:38px; font-weight:900; letter-spacing:-0.02em; font-variant-numeric:tabular-nums; }
.pp-gino { background:#202A54; padding:84px 0; }
.pp-gino p { font-size:17px; color:rgba(255,255,255,0.8); max-width:560px; }
#bp.pp .pp-gino h2 { margin-bottom:12px; }
.pp-phone { display:inline-block; margin-top:18px; font-size:clamp(34px,5vw,56px); font-weight:900; letter-spacing:-0.02em; color:#F6D200; text-decoration:none; }

@media(max-width:1000px){
  .pp-hero-grid { grid-template-columns:minmax(0,1fr); gap:36px; padding-top:36px; padding-bottom:48px; }
  .pp-hero { background-position:center top; background-size:auto 640px; background-repeat:no-repeat; }
  .pp-hero::before { background:linear-gradient(180deg,rgba(32,42,84,0.8) 0,rgba(32,42,84,0.88) 380px,#202A54 640px); }
  .pp-welcome { position:static; padding-top:0; }
  .pp-steps { grid-template-columns:1fr 1fr; }
  .pp-calc { grid-template-columns:1fr 1fr; }
}
@media(max-width:700px){
  .pp-doors { flex-direction:column; margin-top:24px; }
  #bp .pp-welcome p { font-size:17px; }
  .df { padding:24px 18px; }
  .df-you { grid-template-columns:1fr; }
  .pp-sec,.pp-gino { padding:60px 0; }
  .pp-facts,.pp-paid,.pp-steps { grid-template-columns:1fr; gap:28px; }
  .pp-th { display:none; }
  .pp-tr { grid-template-columns:1fr 1fr 1fr; gap:14px 10px; padding-left:16px; font-size:15px; align-items:start; }
  .pp-tr > :first-child { grid-column:1 / -1; }
  .pp-tr > [data-l]::before { content:attr(data-l); display:block; font-size:13px; font-weight:400; color:#5b6478; }
}
@media(max-width:380px){ #bp .pp-welcome h1 { font-size:31px; } .df-needs { grid-template-columns:1fr; } .df-grid,.pp-calc { grid-template-columns:1fr; } }
`
