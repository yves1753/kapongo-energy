import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { projects as builtInProjects, team as builtInTeam, type Project } from '@/data/content'
import { company, emailHref, phoneHref } from '@/lib/site'
import { supabase } from '@/lib/supabase'

export type TeamMember = { name: string; role: string; portraitUrl?: string | null }

type SiteState = {
  phone: string
  email: string
  phoneLink: string
  emailLink: string
  profileUrl: string | null
  projects: Project[]
  team: TeamMember[]
  remote: boolean
}

const SiteDataContext = createContext<SiteState>({
  phone: company.phone,
  email: company.email,
  phoneLink: company.phoneHref,
  emailLink: company.emailHref,
  profileUrl: null,
  projects: builtInProjects,
  team: builtInTeam,
  remote: false,
})

export function useSiteData() {
  return useContext(SiteDataContext)
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState(company.phone)
  const [email, setEmail] = useState(company.email)
  const [profileUrl, setProfileUrl] = useState<string | null>(null)
  const [projectRows, setProjectRows] = useState<Project[] | null>(null)
  const [teamRows, setTeamRows] = useState<TeamMember[] | null>(null)

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    async function load() {
      const client = supabase
      if (!client) return
      const [settings, remoteProjects, remoteTeam] = await Promise.all([
        client.from('kapongo_settings').select('key,value'),
        client.from('kapongo_projects').select('*').eq('published', true).order('sort_order'),
        client.from('kapongo_team').select('*').eq('published', true).order('sort_order'),
      ])
      if (cancelled) return
      if (!settings.error && settings.data?.length) {
        const map = Object.fromEntries(settings.data.map((row) => [row.key, row.value]))
        if (typeof map.phone === 'string' && map.phone.trim().length > 5) setPhone(map.phone.trim())
        if (typeof map.email === 'string' && map.email.includes('@')) setEmail(map.email.trim())
        if (typeof map.profile_url === 'string' && map.profile_url.startsWith('http')) setProfileUrl(map.profile_url)
      }
      if (!remoteProjects.error && remoteProjects.data && remoteProjects.data.length > 0) {
        setProjectRows(
          remoteProjects.data.map((row) => ({
            slug: row.slug,
            title: row.title,
            location: row.location,
            markers: row.markers ?? [],
            scope: row.scope,
            mainContractor: row.main_contractor ?? '',
            client: row.client ?? '',
            completion: row.completion ?? '',
            completionNote: row.completion_note ?? undefined,
            tags: row.tags ?? [],
            summary: row.summary ?? row.scope,
            photos: row.photos ?? [],
          })),
        )
      }
      if (!remoteTeam.error && remoteTeam.data && remoteTeam.data.length > 0) {
        setTeamRows(remoteTeam.data.map((row) => ({ name: row.name, role: row.role, portraitUrl: row.portrait_url })))
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<SiteState>(
    () => ({
      phone,
      email,
      phoneLink: phoneHref(phone),
      emailLink: emailHref(email),
      profileUrl,
      projects: projectRows ?? builtInProjects,
      team: teamRows ?? builtInTeam,
      remote: Boolean(projectRows || teamRows),
    }),
    [phone, email, profileUrl, projectRows, teamRows],
  )

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}
