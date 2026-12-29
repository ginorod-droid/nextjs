// app/financial-disclaimer/page.jsx
import { LegalPage } from '../legal/shared'

export const metadata = {
  title: 'Financial Disclaimer | Acoma Capital Partners',
  description: 'Acoma Capital Partners is not engaged in rendering legal, tax, or financial advice through this website.',
  alternates: { canonical: 'https://www.acomacapitalpartners.com/financial-disclaimer' },
  robots: { index: true, follow: true },
}

export default function FinancialDisclaimer() {
  return (
    <LegalPage title="Financial Disclaimer">
      <p>{"Acoma Capital Partners, Inc. is not engaged in rendering legal, tax, or financial advice or services through this website. Acoma Capital Partners is a licensed real estate brokerage. It is not a financial planner, investment adviser, securities broker, or tax advisor."}</p>

      <p>{"The information provided on this website is intended only to assist you in your real estate and financing decisions and is general in scope. Your personal and financial situation is unique, and any information obtained through this website may not be appropriate for your situation. Before making any final decision or implementing any financing strategy, you should obtain additional information and advice from your attorney, accountant, or other professional advisers who are fully aware of your individual circumstances."}</p>

      <p>{"Acoma Capital Partners arranges and places financing with third-party institutional lenders. It does not make loans or extend credit in its own name, and it does not buy, sell, or hold property as a principal. Any reference to loan programs, rates, terms, or approvals is for general information only, does not constitute an offer or commitment to lend, and is subject to credit review, underwriting, and final lender approval. All terms are subject to change without notice."}</p>
    </LegalPage>
  )
}
