// app/ai-disclosure/page.jsx
import { LegalPage } from '../legal/shared'

export const metadata = {
  title: 'AI Disclosure | Acoma Capital Partners',
  description: 'How Acoma Capital Partners uses automated tools, including artificial intelligence, to support its work.',
  alternates: { canonical: 'https://www.acomacapitalpartners.com/ai-disclosure' },
  robots: { index: true, follow: true },
}

export default function AiDisclosure() {
  return (
    <LegalPage title="AI Disclosure">
      <h2>Use of Automated Tools</h2>
      <p>{"Acoma Capital Partners, Inc. may use automated tools, including artificial intelligence, to assist in processing, evaluating, underwriting, marketing, wholesaling real estate properties and lending applications. These tools support but do not replace human review. Any outputs are preliminary only. Final decisions rest solely with Acoma Capital Partners."}</p>

      <h2>How we use these tools</h2>
      <p>{"We may use automated and AI-assisted tools to help with tasks such as preparing documents and marketing materials, organizing and reviewing client information, evaluating properties and financing scenarios, and responding to inquiries. A qualified person at Acoma reviews the work these tools support before it is relied on or acted upon."}</p>

      <h2>Accuracy and your decisions</h2>
      <p>
        {"AI-assisted outputs can contain errors and are preliminary. They are not a substitute for professional advice or for your own judgment. Before making any final decision, you should confirm the information and seek advice from your own attorney, accountant, or other advisers as appropriate. See our "}
        <a href="/financial-disclaimer">Financial Disclaimer</a>{"."}
      </p>

      <h2>Your information</h2>
      <p>
        {"Information you provide may be processed with these tools solely to deliver and improve our services. We handle your information as described in our "}
        <a href="/privacy-policy">Privacy Policy</a>{"."}
      </p>

      <h2>Questions</h2>
      <p>
        {"If you have questions about how we use automated tools, contact us at "}
        <a href="mailto:ginorod@acomacapitalpartners.com">ginorod@acomacapitalpartners.com</a>
        {" or "}
        <a href="tel:7207721327">(720) 772-1327</a>{"."}
      </p>
    </LegalPage>
  )
}
