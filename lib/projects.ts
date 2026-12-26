// Phase 1 placeholder content. In Phase 2, replace `getProjects` with a Neon
// PostgreSQL query that returns the same `Project` shape.

export const projectCategories = [
  'AI Storytelling',
  'Mystery & Horror',
  'Mythology',
  'Facts & Educational',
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
  orientation?: 'landscape' | 'portrait'
  featured?: boolean
  isPlaceholder?: boolean
}

const projects: Project[] = [
  {
    id: 'frames-tales',
    title: 'Frames Tales AI Story',
    category: 'AI Storytelling',
    description:
      'The YouTube channel where AI visuals, narration and cinematic editing come together to tell original stories, one frame at a time.',
    thumbnail: '/images/featured.png',
    videoUrl: 'https://www.youtube.com/@frames_tales_ai_story',
    featured: true,
  },
  {
    id: 'placeholder-mystery',
    title: 'The House at the End of the Road',
    category: 'Mystery & Horror',
    description: 'Sample slot for a slow-burn horror narrative with atmospheric sound design.',
    thumbnail: '/images/mystery.png',
    videoUrl: 'https://www.youtube.com/@frames_tales_ai_story',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-mythology',
    title: 'Legends of the Ancient Temple',
    category: 'Mythology',
    description: 'Sample slot for a mythological retelling with epic AI-generated scenes.',
    thumbnail: '/images/mythology.png',
    videoUrl: 'https://www.youtube.com/@frames_tales_ai_story',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-facts',
    title: 'Our Planet, Explained',
    category: 'Facts & Educational',
    description: 'Sample slot for a documentary-style explainer with clear visual pacing.',
    thumbnail: '/images/facts.png',
    videoUrl: 'https://www.youtube.com/@frames_tales_ai_story',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-promo',
    title: 'Timepiece Launch Film',
    category: 'Promotional Videos',
    description: 'Sample slot for a product promo with dramatic lighting and motion.',
    thumbnail: '/images/promo.png',
    videoUrl: 'https://www.youtube.com/@frames_tales_ai_story',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-short',
    title: 'Rain City Short',
    category: 'YouTube Shorts',
    description: 'Sample slot for a vertical short built for retention in the first second.',
    thumbnail: '/images/shorts.png',
    videoUrl: 'https://www.youtube.com/@frames_tales_ai_story',
    orientation: 'portrait',
    isPlaceholder: true,
  },
]

export async function getProjects(): Promise<Project[]> {
  return projects
}
