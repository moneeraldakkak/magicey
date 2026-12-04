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
  email: '', phone: '', logoIvory: '', logoPlum: '',
  socials: [] as { label: string; url: string; icon: string }[],
  portfolio: {
    driveFolderUrl: '',
    status: 'empty' as 'ready' | 'loading' | 'empty' | 'unavailable',
    featuredIds: [] as string[],
    folders: [] as PortfolioFolder[],
    videos: [] as PortfolioVideo[]
  }
}
