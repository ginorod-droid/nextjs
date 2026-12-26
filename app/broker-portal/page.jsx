// app/broker-portal/page.jsx — the brokers' home. In the top menu, but kept out of search engines.
import BrokerPortal from './BrokerPortal'

export const metadata = {
  title: 'Broker Portal | Acoma Capital Partners',
  description: 'Send a commercial deal to Acoma Capital Partners. No login needed. For brokers and professionals.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.acomacapitalpartners.com/broker-portal' },
}

export default function Page() {
  return <BrokerPortal />
}
