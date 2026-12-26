'use client'
import { useEffect, useRef, useState } from 'react'
import { STATES } from '../service-area'

// Deals go into the Acoma deal desk. Its answer decides what the broker sees.
const DESK = 'https://wpgmerahvecnnftyahhz.supabase.co/functions/v1/submit'
// The Apps Script web app logs the deal to the "Acoma Website Leads" sheet and emails Gino. The desk sends no alerts.
const NOTICE =
  'https://script.google.com/macros/s/AKfycbze_jrkesBUQyu4rVUFko2EGoXDhOGw1WiNJ4iGaOuwW7rczi3EjG-F4uIxXYV93Gy4/exec'
const STORAGE_KEY = 'acoma_broker_portal'
const FAILED = "That didn't go through. Try again, or call Gino at (720) 772-1327."

const NEEDS = [
  ['refi', 'Refinance', 'or cash out'],
  ['purchase', 'Purchase', 'under contract or looking'],
  ['build', 'Construction', 'ground up or major work'],
  ['biz', 'Business loan', 'working capital, equipment'],
]
// The keys are the deal desk's own property types.
const TYPES = [
  ['mf', 'Apartments (5+ units)'], ['alf', 'Assisted living'], ['auto', 'Automotive'], ['church', 'Church'],
  ['daycare', 'Daycare center'], ['res24', '2 to 4 units'], ['res1', 'House or condo (1 unit)'], ['land', 'Land'],
  ['mobile', 'Manufactured home'], ['mixed', 'Mixed-use'], ['mhp', 'Mobile home park'], ['office', 'Office'],
  ['restaurant', 'Restaurant or bar'], ['retail', 'Retail'], ['storage', 'Self-storage'],
  ['warehouse', 'Warehouse or light industrial'], ['other', 'Something else'],
]
const MONEY = {
  refi: [['value', "What it's worth"], ['owed', "Total owed"], ['cash', 'Cash wanted']],
  purchase: [['price', 'Purchase price'], ['down', 'Down payment']],
  build: [['lot', 'What the lot is worth'], ['budget', 'Construction budget'], ['loan', 'Loan wanted']],
  biz: [['amount', 'Amount wanted']],
}
const BROKER = { brokerName: '', brokerCompany: '', brokerPhone: '', brokerEmail: '' }

const digits = (v) => v.split('.')[0].replace(/\D/g, '').slice(0, 10)
const commas = (v) => (v ? Number(v).toLocaleString('en-US') : '')
const dollars = (n) => '$' + Math.round(n).toLocaleString('en-US')

function request(need, d) {
  const has = (k) => Boolean(d[k])
  const n = (k) => Number(d[k] || 0)
  if (need === 'refi' && (has('owed') || has('cash'))) return { loan: n('owed') + n('cash'), base: n('value') }
  if (need === 'purchase' && has('price') && has('down')) return { loan: n('price') - n('down'), base: n('price') }
  return null
}

function Field({ id, label, error, full, children }) {
  return (
    <div className={'df-f' + (full ? ' full' : '')}>
      <label htmlFor={'df-' + id}>{label}</label>
      {children}
      {error && <p className="df-err" id={'df-' + id + '-err'}>{error}</p>}
    </div>
  )
}

export default function DealForm() {
  const [need, setNeed] = useState('')
  const [deal, setDeal] = useState({})
  const [broker, setBroker] = useState(BROKER)
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [problem, setProblem] = useState('')
  const ref = useRef('')
  const card = useRef(null)

  // A broker who has sent a deal from this device doesn't retype their details.
  useEffect(() => {
    try {
      const b = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser has this
      if (b && b.email) setBroker({ brokerName: b.name || '', brokerCompany: b.company || '', brokerPhone: b.phone || '', brokerEmail: b.email })
    } catch {}
  }, [])

  const clear = (k) => setErrors((e) => (e[k] ? { ...e, [k]: '' } : e))
  const onDeal = (k, v) => { setDeal((d) => ({ ...d, [k]: v })); clear(k) }
  const onBroker = (k, v) => { setBroker((b) => ({ ...b, [k]: v })); clear(k) }
  const props = (k) => ({ id: 'df-' + k, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? 'df-' + k + '-err' : undefined })

  const property = need !== 'biz'
  const typed = need === 'refi' || need === 'purchase'
  const ask = request(need, deal)

  const check = () => {
    const e = {}
    if (property && !deal.state) e.state = 'Pick the state.'
    if (typed && !deal.type) e.type = 'Pick the closest one.'
    if (deal.score && (Number(deal.score) < 300 || Number(deal.score) > 850)) e.score = 'Scores run from 300 to 850.'
    if (!broker.brokerName.trim()) e.brokerName = 'Add your name.'
    if (broker.brokerPhone.replace(/\D/g, '').length < 10) e.brokerPhone = 'Add your phone number with area code.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(broker.brokerEmail.trim())) e.brokerEmail = 'Add your full email address.'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (status === 'sending') return
    setProblem('')
    const e = check()
    setErrors(e)
    const first = ['type', 'state', 'score', 'brokerName', 'brokerPhone', 'brokerEmail'].find((k) => e[k])
    if (first) { document.getElementById('df-' + first)?.focus(); return }

    if (!ref.current) ref.current = crypto.randomUUID() // kept on a retry, so one deal can't land twice
    const body = { ref: ref.current, website: trap, need }
    const text = ['borrowerName', 'note', ...(property ? ['state', 'address'] : ['company', 'use']), ...(typed ? ['type'] : [])]
    for (const k of text) if (deal[k]?.trim()) body[k] = deal[k].trim()
    for (const [k] of MONEY[need]) if (deal[k]) body[k] = Number(deal[k])
    if (deal.score) body.score = Number(deal.score)
    for (const k in broker) if (broker[k].trim()) body[k] = broker[k].trim()

    setStatus('sending')
    try {
      const res = await fetch(DESK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const out = await res.json().catch(() => null)
      if (!res.ok || !out?.ok) {
        setProblem((res.status === 400 || res.status === 429) && out?.error ? out.error : FAILED)
        setStatus('idle')
        return
      }
    } catch { setProblem(FAILED); setStatus('idle'); return }

    const me = { name: body.brokerName, company: body.brokerCompany || '', phone: body.brokerPhone, email: body.brokerEmail }
    const amount = ask?.loan || body.loan || body.amount || ''
    fetch(NOTICE, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        formType: 'broker_deal', ...me, website: trap, page: '/broker-portal',
        dealType: NEEDS.find(([k]) => k === need)[1], amount: amount ? dollars(amount) : 'Not given',
        buildingType: TYPES.find(([k]) => k === body.type)?.[1] || 'Not asked', credit: body.score || 'Not given',
      }),
    }).catch(() => {})
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(me)) } catch {}
    ref.current = ''
    setStatus('done')
    requestAnimationFrame(() => { card.current?.scrollIntoView({ block: 'center' }); card.current?.focus({ preventScroll: true }) })
  }

  const another = () => { setDeal({}); setNeed(''); setErrors({}); setStatus('idle') }
  const forget = () => { try { localStorage.removeItem(STORAGE_KEY) } catch {} setBroker(BROKER) }

  const money = ([k, label]) => (
    <Field key={k} id={k} label={label}>
      <span className="df-money"><input {...props(k)} type="text" inputMode="numeric" autoComplete="off" value={commas(deal[k])} onChange={(e) => onDeal(k, digits(e.target.value))} /></span>
    </Field>
  )

  if (status === 'done') {
    return (
      <div className="df df-done" ref={card} tabIndex={-1} role="status">
        <p className="df-step">Received</p>
        <h2 className="df-h">Your deal is on Gino&rsquo;s desk.</h2>
        <p>{ask?.loan > 0 ? `A ${dollars(ask.loan)} request` : 'The request'}{deal.borrowerName ? ` for ${deal.borrowerName.trim()}` : ''}. Gino reads it and comes back to you with a straight answer, usually the same day.</p>
        <p>If it can&rsquo;t wait, call <a href="tel:7207721327">(720) 772-1327</a>.</p>
        <button type="button" className="df-send" onClick={another}>Send another deal</button>
      </div>
    )
  }

  return (
    <form className="df" onSubmit={submit} noValidate>
      <fieldset className="df-needs">
        <legend className="df-h">What does your borrower need?</legend>
        {NEEDS.map(([k, name, hint]) => (
          <label key={k} className="df-need">
            <input type="radio" name="need" value={k} checked={need === k} onChange={() => { setNeed(k); setErrors({}); setProblem('') }} />
            <span><b>{name}</b><small>{hint}</small></span>
          </label>
        ))}
      </fieldset>
      <input type="text" name="website" className="df-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />

      {!need && <p className="df-foot">Pick one to start. No login, and no documents yet.</p>}

      {need && (
        <>
          <p className="df-step">The deal</p>
          <div className="df-grid">
            {typed && (
              <Field id="type" label="Property type" error={errors.type} full>
                <select {...props('type')} value={deal.type || ''} onChange={(e) => onDeal('type', e.target.value)}>
                  <option value="">Select one</option>
                  {TYPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              </Field>
            )}
            {property && (
              <>
                <Field id="address" label="Address or city">
                  <input {...props('address')} type="text" autoComplete="off" maxLength={200} value={deal.address || ''} onChange={(e) => onDeal('address', e.target.value)} />
                </Field>
                <Field id="state" label="State" error={errors.state}>
                  <select {...props('state')} value={deal.state || ''} onChange={(e) => onDeal('state', e.target.value)}>
                    <option value="">Select one</option>
                    {STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
              </>
            )}
            {!property && (
              <Field id="company" label="Business name" full>
                <input {...props('company')} type="text" autoComplete="off" maxLength={120} value={deal.company || ''} onChange={(e) => onDeal('company', e.target.value)} />
              </Field>
            )}
            {MONEY[need].map(money)}
            <Field id="score" label="Rough credit score" error={errors.score}>
              <input {...props('score')} type="text" inputMode="numeric" autoComplete="off" placeholder="Blank if unsure" value={deal.score || ''} onChange={(e) => onDeal('score', e.target.value.replace(/\D/g, '').slice(0, 3))} />
            </Field>
            {!property && (
              <Field id="use" label="What the money is for" full>
                <input {...props('use')} type="text" autoComplete="off" maxLength={200} value={deal.use || ''} onChange={(e) => onDeal('use', e.target.value)} />
              </Field>
            )}
            {ask && ask.loan > 0 && (
              <p className="df-ask full" role="status">
                <b>{dollars(ask.loan)}</b> loan request{ask.base > 0 && <>, <b>{Math.round((ask.loan / ask.base) * 100)}%</b> of the {need === 'refi' ? 'value' : 'price'}</>}.
                {ask.base > 0 && ask.loan > ask.base && ' That is more than the property is worth, so use the note to say how the gap gets covered.'}
              </p>
            )}
            <Field id="borrowerName" label="Borrower name" full>
              <input {...props('borrowerName')} type="text" autoComplete="off" maxLength={100} value={deal.borrowerName || ''} onChange={(e) => onDeal('borrowerName', e.target.value)} />
            </Field>
            <Field id="note" label="Anything Gino should know" full>
              <textarea {...props('note')} rows={3} maxLength={1000} placeholder="Turned down already? Foreclosure date? Say so here." value={deal.note || ''} onChange={(e) => onDeal('note', e.target.value)} />
            </Field>
          </div>

          <p className="df-step">You</p>
          <div className="df-grid df-you">
            <Field id="brokerName" label="Your name" error={errors.brokerName}>
              <input {...props('brokerName')} type="text" autoComplete="name" maxLength={100} value={broker.brokerName} onChange={(e) => onBroker('brokerName', e.target.value)} />
            </Field>
            <Field id="brokerCompany" label="Company (optional)">
              <input {...props('brokerCompany')} type="text" autoComplete="organization" maxLength={100} value={broker.brokerCompany} onChange={(e) => onBroker('brokerCompany', e.target.value)} />
            </Field>
            <Field id="brokerPhone" label="Phone" error={errors.brokerPhone}>
              <input {...props('brokerPhone')} type="tel" autoComplete="tel" maxLength={30} value={broker.brokerPhone} onChange={(e) => onBroker('brokerPhone', e.target.value)} />
            </Field>
            <Field id="brokerEmail" label="Email" error={errors.brokerEmail}>
              <input {...props('brokerEmail')} type="email" autoComplete="email" maxLength={150} value={broker.brokerEmail} onChange={(e) => onBroker('brokerEmail', e.target.value)} />
            </Field>
          </div>
          {problem && <p className="df-problem" role="alert">{problem}</p>}
          <button className="df-send" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send the deal'}</button>
          <p className="df-foot">Leave out Social Security numbers and birth dates. We use your details only to reach you about the deal, and keep them on this device for next time. <button type="button" className="df-link" onClick={forget}>Clear my details</button></p>
        </>
      )}
    </form>
  )
}
