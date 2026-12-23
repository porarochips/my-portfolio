import { PortfolioSite } from '@/components/portfolio-site'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('projects')
  const projects = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.slug.localeCompare(b.slug))

  return <PortfolioSite projects={projects} />
}
