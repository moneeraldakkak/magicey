import type { PortfolioVideo } from '~/config/site'
export function selectVideos(ids: string[], videos: PortfolioVideo[]) {
  const byId = new Map(videos.map(video => [video.id, video]))
  return [...new Set(ids)].map(id => byId.get(id)).filter((video): video is PortfolioVideo => Boolean(video))
}
export function driveEmbed(id: string) {
  return /^[\w-]+$/.test(id) ? `https://drive.google.com/file/d/${id}/preview` : ''
}
