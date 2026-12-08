import portfolio from '~/data/portfolio.json'

export type LocalizedText = { en: string; ar: string }
export interface PortfolioVideo {
  id: string
  title: LocalizedText
  category: LocalizedText
  poster: string
  driveId?: string
  videoUrl?: string
}
export interface PortfolioFolder { id: string; label: LocalizedText; videoIds: string[] }
export const site = {
  logoIvory: '/Vector.svg', logoPlum: '/Vector.svg',
  portfolio: {
    driveFolderUrl: 'https://drive.google.com/drive/folders/1WC26mYxlTMAhRhwz0aK0FijLbLWdov4a',
    status: 'ready' as 'ready' | 'loading' | 'empty' | 'unavailable',
    featuredIds: portfolio.featuredIds,
    folders: portfolio.folders as PortfolioFolder[],
    videos: portfolio.videos as PortfolioVideo[]
  }
}


