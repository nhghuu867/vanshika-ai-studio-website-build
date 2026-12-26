import { getProjects } from '@/lib/projects'
import { PortfolioGallery } from './portfolio-gallery'
import { SectionHeading } from './reveal'

export async function Portfolio() {
  const projects = await getProjects()
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Stories told in frames."
          description="A growing collection of AI storytelling, cinematic edits and short-form videos. Sample slots are marked and ready to be replaced with real work."
        />
        <PortfolioGallery featured={featured} projects={rest} />
      </div>
    </section>
  )
}
