import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { defaultMenu, defaultSettings } from './defaults'
import { loadSiteContent } from './sanity'
import type { SiteContent } from './types'

const SiteContentContext = createContext<SiteContent>({
  settings: defaultSettings,
  menu: defaultMenu,
  fromCms: false,
})

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>({
    settings: defaultSettings,
    menu: defaultMenu,
    fromCms: false,
  })

  useEffect(() => {
    let active = true
    loadSiteContent().then((next) => {
      if (active) setContent(next)
    })
    return () => {
      active = false
    }
  }, [])

  const value = useMemo(() => content, [content])

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
}

export function useSiteContent() {
  return useContext(SiteContentContext)
}
