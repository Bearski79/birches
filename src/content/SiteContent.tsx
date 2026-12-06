import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { defaultMenu, defaultPageText, defaultSettings } from './defaults'
import { loadSiteContent } from './sanity'
import type { SiteContent } from './types'

const initialContent: SiteContent = {
  settings: defaultSettings,
  menu: defaultMenu,
  pageText: defaultPageText,
  fromCms: false,
}

const SiteContentContext = createContext<SiteContent>(initialContent)

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(initialContent)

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
