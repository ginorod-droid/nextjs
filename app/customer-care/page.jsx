// app/customer-care/page.jsx
import { LegalPage } from '../legal/shared'

export const metadata = {
  title: 'Customer Care Policy | Acoma Capital Partners',
  description: 'The standards of client service you can expect from Acoma Capital Partners, Inc.',
  alternates: { canonical: 'https://www.acomacapitalpartners.com/customer-care' },
  robots: { index: true, follow: true },
}

export default function CustomerCare() {
  return (
    <LegalPage
      title="Customer Care Policy"
      lead="How we serve our clients and the standards we hold ourselves to."
    >
      <h2>Purpose and scope</h2>
      <p>{"This document sets out the customer care policy of Acoma Capital Partners, Inc. (\u201cAcoma\u201d). It covers how we serve clients across our real estate brokerage, lending, and advisory work. This policy is reviewed for continued suitability every two years and is made available to clients and partners on request."}</p>

      <h2>Policy statement</h2>
      <p>{"We are committed to providing exceptional client service. We work within a set of principles that benefit our clients, partners, and staff: we work collaboratively, we welcome a challenge, we look for better ways to solve problems, and we aim to be the partner people choose to come back to. We comply with all laws, licensing requirements, and professional obligations relevant to our activities and the jurisdictions in which we operate."}</p>

      <h2>Responsibilities</h2>
      <p>{"The principal broker is responsible for reviewing and approving this policy and its implementation. Everyone who works on Acoma\u2019s behalf is responsible for acting in line with it."}</p>

      <h2>Standards of customer care</h2>
      <p>{"We aim to meet the following standards:"}</p>
      <ul>
        <li>{"Correspondence. We answer client correspondence in a timely and clear manner, within five business days."}</li>
        <li>{"Appointments. We keep scheduled appointments punctually and let clients know promptly if a time needs to change."}</li>
        <li>{"Inquiries. We make it easy to reach us. Our phone number, email address, and website inquiry form are published on our site, and we respond to inquiries promptly during business hours."}</li>
        <li>{"Information. We provide clear, straightforward information about our services so clients can find the guidance they need."}</li>
        <li>{"Complaints. We take complaints seriously and deal with them promptly. Our complaints procedure is published on our website. We respond to any complaint within twenty business days with either a full response or a progress report, with escalation to the principal broker if needed."}</li>
        <li>{"Access to our services. We do everything reasonably possible to make our services available to everyone, consistent with fair housing and equal opportunity requirements."}</li>
      </ul>

      <h2>Contact</h2>
      <p>
        {"Acoma Capital Partners, Inc."}<br />
        <a href="mailto:ginorod@acomacapitalpartners.com">ginorod@acomacapitalpartners.com</a><br />
        <a href="tel:7207721327">(720) 772-1327</a>
      </p>
    </LegalPage>
  )
}
