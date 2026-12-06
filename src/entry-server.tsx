import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { SiteContentProvider } from './content/SiteContent'
import App from './App'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <SiteContentProvider>
          <App />
        </SiteContentProvider>
      </StaticRouter>
    </StrictMode>,
  )
}
