interface PageHeadingProps {
  eyebrow: string
  title: string
  lead: string
}

export default function PageHeading({ eyebrow, title, lead }: PageHeadingProps) {
  return (
    <section className="page-heading">
      <p className="page-heading__eyebrow">{eyebrow}</p>
      <h1 className="page-heading__title">{title}</h1>
      <p className="page-heading__lead">{lead}</p>
    </section>
  )
}
