export const legacyPaths = {
  projects: 'work',
  experience: 'experience',
  contact: 'contact',
} as const
const projectAnchors: Record<string, string> = {
  'project-9': 'geopalm',
  'project-3': 'lion-parcel',
  'project-1': 'inspire',
  inspire: 'inspire',
  lionscope: 'lionscope',
  geopalm: 'geopalm',
  'lion-parcel': 'lion-parcel',
}
export function legacySection(path: string, hash: string) {
  const segment = path.replace(/^\/+|\/+$/g, '')
  if (segment === 'projects') {
    const anchor = hash.replace(/^#/, '')
    return Object.prototype.hasOwnProperty.call(projectAnchors, anchor)
      ? projectAnchors[anchor]
      : legacyPaths.projects
  }
  return segment === 'experience'
    ? legacyPaths.experience
    : segment === 'contact'
      ? legacyPaths.contact
      : undefined
}
