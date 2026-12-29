// app/fair-housing/page.jsx
import { LegalPage } from '../legal/shared'

export const metadata = {
  title: 'Fair Housing & Equal Opportunity | Acoma Capital Partners',
  description: 'Acoma Capital Partners is committed to fair housing and equal opportunity and complies with federal, state, and local fair housing laws.',
  alternates: { canonical: 'https://www.acomacapitalpartners.com/fair-housing' },
  robots: { index: true, follow: true },
}

export default function FairHousing() {
  return (
    <LegalPage
      title="Fair Housing & Equal Opportunity"
      lead="Acoma Capital Partners is committed to fair housing and equal opportunity in everything we do."
    >
      <p>{"Acoma Capital Partners, Inc. is committed to the principles of fair housing and equal opportunity. We comply with the federal Fair Housing Act and all applicable state and local fair housing laws, including the Colorado Anti-Discrimination Act."}</p>

      <p>{"We do not discriminate, and we do not tolerate discrimination, on the basis of race, color, religion, sex, national origin, familial status, disability, sexual orientation, gender identity, marital status, ancestry, creed, source of income, or any other characteristic protected by federal, state, or local law."}</p>

      <p>{"This commitment applies to every part of our business, including the sale, brokerage, and financing of real estate, and the way we market our services and work with clients, partners, and the public."}</p>

      <h2>Filing a complaint</h2>
      <p>
        {"If you believe you have experienced housing discrimination, you may file a complaint with the U.S. Department of Housing and Urban Development (HUD) at "}
        <a href="https://www.hud.gov/fairhousing" target="_blank" rel="noreferrer">hud.gov/fairhousing</a>
        {" or 1-800-669-9777, or with the Colorado Civil Rights Division at "}
        <a href="https://ccrd.colorado.gov" target="_blank" rel="noreferrer">ccrd.colorado.gov</a>{"."}
      </p>

      <p>{"Acoma Capital Partners, Inc. is an Equal Housing Opportunity brokerage."}</p>
    </LegalPage>
  )
}
