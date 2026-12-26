import { getProjects } from '@/lib/projects'
import { PortfolioGallery } from './portfolio-gallery'
import { SectionHeading } from './reveal'

export async function Portfolio() {
  const projects = await getProjects()

  return (
    <section id="portfolio" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          label="Selected Work"
          title="Things I've Created."
          description="A collection of stories, visuals and creative projects."
        />
        <PortfolioGallery projects={projects} />
      </div>
    </section>
  )
}
