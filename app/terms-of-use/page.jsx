// app/terms-of-use/page.jsx
import { LegalPage } from '../legal/shared'

export const metadata = {
  title: 'Terms of Use | Acoma Capital Partners',
  description: 'The terms that govern your use of the Acoma Capital Partners, Inc. website.',
  alternates: { canonical: 'https://www.acomacapitalpartners.com/terms-of-use' },
  robots: { index: true, follow: true },
}

export default function TermsOfUse() {
  return (
    <LegalPage
      title="Terms of Use"
      lead="These terms govern your use of www.acomacapitalpartners.com. Please read them before using the site."
    >
      <h2>Acceptance of these terms</h2>
      <p>{"This website is operated by Acoma Capital Partners, Inc. (\u201cAcoma,\u201d \u201cwe,\u201d \u201cus\u201d). By accessing or using www.acomacapitalpartners.com, you agree to these Terms of Use. If you do not agree, please do not use the site."}</p>

      <h2>About our services</h2>
      <p>{"Acoma is a licensed real estate brokerage. We provide commercial real estate brokerage, financing arrangement, wholesale, and related advisory services. Acoma arranges and places financing with third-party institutional lenders. We do not make loans or extend credit in our own name, and we do not buy, sell, or hold property as a principal."}</p>

      <h2>No offer or commitment</h2>
      <p>
        {"Information on this site is for general informational purposes only. Nothing on this site is an offer or commitment to lend, to buy or sell property, or to provide any specific service or term. Any loan program, rate, or term referenced is subject to change without notice and to credit review, underwriting, and final lender approval. Nothing here constitutes legal, tax, or financial advice. See our "}
        <a href="/financial-disclaimer">Financial Disclaimer</a>{"."}
      </p>

      <h2>Accuracy of information</h2>
      <p>{"We work to keep the information on this site accurate and current, but we do not warrant that it is complete, error-free, or up to date. We may change or remove content at any time without notice."}</p>

      <h2>Your use of the site</h2>
      <p>{"You agree to use this site only for lawful purposes and not to interfere with its operation, attempt to gain unauthorized access, or use it to transmit harmful or unlawful material."}</p>

      <h2>Intellectual property</h2>
      <p>{"The content on this site, including text, graphics, logos, and the Acoma name and marks, is the property of Acoma or its licensors and is protected by law. You may not reproduce, distribute, or use it without our prior written permission."}</p>

      <h2>Third-party links</h2>
      <p>{"This site may contain links to third-party websites. We provide them for convenience only and are not responsible for the content, accuracy, or practices of those sites."}</p>

      <h2>Limitation of liability</h2>
      <p>{"To the fullest extent permitted by law, Acoma is not liable for any direct, indirect, incidental, or consequential damages arising from your use of, or inability to use, this site or any information on it."}</p>

      <h2>Indemnification</h2>
      <p>{"You agree to indemnify and hold harmless Acoma and its officers, agents, and representatives from any claim arising out of your use of this site or your violation of these Terms."}</p>

      <h2>Governing law</h2>
      <p>{"These Terms are governed by the laws of the State of Colorado, without regard to its conflict of laws provisions. Any dispute will be resolved in the state or federal courts located in Denver, Colorado."}</p>

      <h2>Changes to these terms</h2>
      <p>{"We may update these Terms from time to time. Continued use of the site after changes are posted constitutes your acceptance of the revised Terms."}</p>

      <h2>Contact</h2>
      <p>
        {"Acoma Capital Partners, Inc."}<br />
        <a href="mailto:ginorod@acomacapitalpartners.com">ginorod@acomacapitalpartners.com</a><br />
        <a href="tel:7207721327">(720) 772-1327</a>
      </p>
    </LegalPage>
  )
}
