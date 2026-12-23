// app/broker-programs/[slug]/page.jsx
import { notFound } from 'next/navigation'
import { programs, getProgram, ProgramView } from '../shared'

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = getProgram(slug)
  if (!p) return {}
  const title = `${p.name} Commercial Loans | Acoma Capital Partners`
  const description = `${p.name}: ${p.tagline}`
  const url = `https://www.acomacapitalpartners.com/broker-programs/${p.slug}`
  // Without its own canonical, a page inherits the homepage's from app/layout.tsx
  // and tells search engines it is a copy of the homepage.
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'Acoma Capital Partners', title, description, url, images: [p.image] },
  }
}

export default async function ProgramPage({ params }) {
  const { slug } = await params
  const program = getProgram(slug)
  if (!program) notFound()
  return <ProgramView program={program} />
}
