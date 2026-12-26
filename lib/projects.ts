// Content source for the portfolio. To move this to Neon PostgreSQL, replace the
// body of `getProjects` with a query that returns the same `Project` shape
// (see scripts/001_create_tables.sql).

export const projectCategories = [
  'AI Storytelling',
  'Mythology',
  'Mystery & Suspense',
  'Interesting Facts',
  'Promotional Videos',
  'YouTube Shorts',
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  description: string
  thumbnail: string
  videoUrl: string
  featured?: boolean
  isSample?: boolean
}

const channelUrl = 'https://www.youtube.com/@frames_tales_ai_story'

const projects: Project[] = [
  {
    id: 'frames-tales',
    title: 'Frames Tales AI Story',
    category: 'AI Storytelling',
    description:
      'My YouTube channel, where AI visuals, narration and cinematic editing come together to tell original stories.',
    thumbnail: '/images/featured.png',
    videoUrl: channelUrl,
    featured: true,
  },
  {
    id: 'sample-mythology',
    title: 'Legends of the Ancient Temple',
    category: 'Mythology',
    description: 'A mythological retelling built around epic scenes and a slow, reverent pace.',
    thumbnail: '/images/mythology.png',
    videoUrl: channelUrl,
    isSample: true,
  },
  {
    id: 'sample-mystery',
    title: 'The House at the End of the Road',
    category: 'Mystery & Suspense',
    description: 'A slow-burn suspense story where sound design does most of the work.',
    thumbnail: '/images/mystery.png',
    videoUrl: channelUrl,
    isSample: true,
  },
  {
    id: 'sample-facts',
    title: 'Our Planet, Explained',
    category: 'Interesting Facts',
    description: 'A documentary-style explainer with clear visual pacing and narration.',
    thumbnail: '/images/facts.png',
    videoUrl: channelUrl,
    isSample: true,
  },
  {
    id: 'sample-promo',
    title: 'Timepiece Launch Film',
    category: 'Promotional Videos',
    description: 'A short product film with dramatic lighting and deliberate motion.',
    thumbnail: '/images/promo.png',
    videoUrl: channelUrl,
    isSample: true,
  },
  {
    id: 'sample-short',
    title: 'Rain City',
    category: 'YouTube Shorts',
    description: 'A vertical short edited to hold attention from the very first second.',
    thumbnail: '/images/shorts.png',
    videoUrl: channelUrl,
    isSample: true,
  },
]

export async function getProjects(): Promise<Project[]> {
  return projects
}
