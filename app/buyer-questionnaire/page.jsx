// app/buyer-questionnaire/page.jsx — native buyer intake, replaces the old Google Form.
import BuyerQuestionnaire from './BuyerQuestionnaire'

const title = 'Buyer Questionnaire | Acoma Capital Partners'
const description = 'Tell Acoma Capital Partners what commercial or investment property you are looking to buy and we will match you to the right opportunity.'
const url = 'https://www.acomacapitalpartners.com/buyer-questionnaire'

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', siteName: 'Acoma Capital Partners', title, description, url },
}

export default function Page() {
  return <BuyerQuestionnaire />
}
