import { bpStyles, BrokerNav, BrokerFooter, programs, CAL, PTYPES } from '../broker-programs/shared'
import DealForm from './DealForm'
import Calculator from './Calculator'
import { ppStyles } from './styles'

const DESK_LOGIN = 'https://acoma-desk.ginorod.workers.dev'

const spec = (p, label) => p.specs.find(([l]) => l === label)[1]

const PAID = [
  ['Refer the deal', 'Hand us the scenario and we take it from there. You earn a referral fee when it closes.'],
  ['Work it with us', 'Stay on the file through closing and earn more. We show you how it moves and keep you in every step.'],
  ['Become a regular partner', 'Send deals often? We set you up as a standing partner with a direct line and priority reads.'],
]

const PROCESS = [
  ['You send the deal', 'The form above, with what you know today.'],
  ['Gino reads it', 'You get a straight answer on whether it fits, usually the same day.'],
  ['Credit authorization', 'The borrower signs so we can pull credit and read the file accurately.'],
  ['Letter of intent', 'Rate, term and structure in writing, with a clear list of what the file still needs.'],
  ['Appraisal', 'Ordered once the deal clears pre-approval, with a Phase I environmental report if the deal needs one. The borrower pays for both.'],
  ['Underwriting', 'The complete file goes to the underwriters and we work the conditions down to zero.'],
  ['Funded', 'The loan closes, your borrower is done, and you get paid.'],
]

export default function BrokerPortal() {
  return (
    <div id="bp" className="pp">
      <style dangerouslySetInnerHTML={{ __html: bpStyles + ppStyles }} />
      <div className="bp-colorbar">
        <span style={{ background: '#2C9143' }} /><span style={{ background: '#202A54' }} />
        <span style={{ background: '#1179EC' }} /><span style={{ background: '#F6D200' }} />
      </div>
      <BrokerNav current="broker-portal" />

      <section className="pp-hero">
        <div className="bp-wrap pp-hero-grid">
          <div className="pp-welcome">
            <h1>Welcome, brokers.<br />Bring us the deal.</h1>
            <p>Tell us what your borrower needs and Gino comes back with a straight answer, usually the same day. When it closes, you get paid.</p>
            <div className="pp-doors">
              <a href="#submit" className="pp-door pp-door-main">Submit a deal</a>
              <a href={DESK_LOGIN} className="pp-door">Broker sign in</a>
            </div>
            <p className="pp-small">No login needed to submit. Sign in is for brokers we have set up with one.</p>
          </div>
          <div id="submit" className="pp-form"><DealForm /></div>
        </div>
      </section>

      <section className="pp-sec">
        <div className="bp-wrap">
          <h2>What we close</h2>
          <div className="pp-table" role="table" aria-label="Loan programs">
            <div className="pp-tr pp-th" role="row">
              <span role="columnheader">Program</span><span role="columnheader">Loan size</span><span role="columnheader">Loan to value</span><span role="columnheader">Credit</span>
            </div>
            {programs.map((p) => (
              <div key={p.slug} className="pp-tr" role="row" style={{ borderLeftColor: p.accent }}>
                <span role="cell"><a href={'/broker-programs/' + p.slug}>{p.name}</a><small>{p.tagline}</small></span>
                <span role="cell" data-l="Loan size">{spec(p, 'Loan Size')}</span>
                <span role="cell" data-l="Loan to value">{spec(p, 'Max LTV')}</span>
                <span role="cell" data-l="Credit">{spec(p, 'Minimum FICO')}+</span>
              </div>
            ))}
            <div className="pp-tr" role="row" style={{ borderLeftColor: '#202A54' }}>
              <span role="cell"><a href="/commercial-loans#bridge">Bridge and hard money</a><small>For deals that can&rsquo;t wait on a bank.</small></span>
              <span role="cell" data-l="Loan size">$100K to $20M</span>
              <span role="cell" className="pp-wide" data-l="Qualifies on" aria-colspan={2}>The property and the exit</span>
            </div>
          </div>
          <div className="pp-facts">
            <div><h3>Where we work</h3><p>Nationwide, except California and Arizona.</p></div>
            <div><h3>Property types</h3><p>{PTYPES.split(' · ').join(', ')}.</p></div>
            <div><h3>Credit under 650?</h3><p>Send it anyway if there is real equity in the property. A lower score brings the loan amount down. It doesn&rsquo;t always end the deal.</p></div>
          </div>
        </div>
      </section>

      <section className="pp-sec pp-navy">
        <div className="bp-wrap">
          <h2>After you hit send</h2>
          <ol className="pp-steps">
            {PROCESS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="pp-sec">
        <div className="bp-wrap">
          <h2>How you get paid</h2>
          <div className="pp-paid">
            {PAID.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <Calculator />

      <section className="pp-gino">
        <div className="bp-wrap">
          <h2>Rather talk it through?</h2>
          <p>Gino Rodrigues has worked commercial real estate and lending since the 1990s. This is the direct line.</p>
          <a className="pp-phone" href="tel:7207721327">(720) 772-1327</a>
          <div className="pp-doors">
            <a href="#submit" className="pp-door pp-door-main">Submit a deal</a>
            <a href={CAL} target="_blank" rel="noreferrer" className="pp-door">Schedule a call</a>
          </div>
        </div>
      </section>

      <BrokerFooter />
    </div>
  )
}
