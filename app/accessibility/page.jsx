// app/accessibility/page.jsx
import { LegalPage } from '../legal/shared'

export const metadata = {
  title: 'Accessibility | Acoma Capital Partners',
  description: 'Acoma Capital Partners is committed to making its website accessible to as many people as possible, including people with disabilities.',
  alternates: { canonical: 'https://www.acomacapitalpartners.com/accessibility' },
  robots: { index: true, follow: true },
}

export default function Accessibility() {
  return (
    <LegalPage
      title="Accessibility"
      lead="We want this site to work for as many people as possible, including people with disabilities."
    >
      <p>{"Acoma Capital Partners, Inc. is committed to making its website accessible to as many people as possible. We want everyone who visits the site to be able to find what they need and reach us."}</p>

      <p>{"We work toward the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA as our standard, and we improve the site over time. Accessibility is an ongoing effort, and some parts of the site may not yet fully meet that standard."}</p>

      <h2>Need help or found a problem?</h2>
      <p>
        {"If you have trouble accessing any part of this site, or you need information provided in a different format, please reach out and we will work to help. Contact Gino Rodrigues at "}
        <a href="mailto:ginorod@acomacapitalpartners.com">ginorod@acomacapitalpartners.com</a>
        {" or "}
        <a href="tel:7207721327">(720) 772-1327</a>{"."}
      </p>

      <p>{"We welcome your feedback on the accessibility of this website."}</p>
    </LegalPage>
  )
}
