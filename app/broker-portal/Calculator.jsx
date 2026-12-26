'use client'
import { useState } from 'react'

export default function Calculator() {
  const [calc, setCalc] = useState({ amt: 500000, rate: 9.25, yrs: 25 })
  const P = parseFloat(calc.amt) || 0
  const r = (parseFloat(calc.rate) || 0) / 100 / 12
  const n = (parseFloat(calc.yrs) || 0) * 12
  const pay = r > 0 && n > 0 ? (P * r) / (1 - Math.pow(1 + r, -n)) : n > 0 ? P / n : 0
  const field = (k, label, step) => (
    <div className="df-f">
      <label htmlFor={'calc-' + k}>{label}</label>
      <input id={'calc-' + k} type="number" inputMode="decimal" min="0" step={step} value={calc[k]} onChange={(e) => setCalc({ ...calc, [k]: e.target.value })} />
    </div>
  )
  return (
    <section className="pp-sec pp-off">
      <div className="bp-wrap">
        <h2>Payment calculator</h2>
        <p className="pp-lead">Size the payment before you send it. Rates start around 9.25% and move with the deal, so this is an estimate and not a quote.</p>
        <div className="pp-calc">
          {field('amt', 'Loan amount', 1000)}
          {field('rate', 'Interest rate (%)', 0.05)}
          {field('yrs', 'Years', 1)}
          <p className="pp-pay" aria-live="polite"><b>{'$' + Math.round(pay).toLocaleString('en-US')}</b> a month, principal and interest</p>
        </div>
      </div>
    </section>
  )
}
