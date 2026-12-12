import PageHeading from '../components/PageHeading'

interface SectionPageProps {
  eyebrow: string
  title: string
  lead: string
  children: React.ReactNode
}

export default function SectionPage({ eyebrow, title, lead, children }: SectionPageProps) {
  return (
    <>
      <PageHeading eyebrow={eyebrow} title={title} lead={lead} />
      {children}
    </>
  )
}
