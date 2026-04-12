import { renderToString } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'

export function render() {
  // React 19: <title>/<meta>/<link>/<script> are hoisted to the top of the
  // renderToString output. The prerender script splits at the first <header>.
  const html = renderToString(
    <HelmetProvider>
      <App />
    </HelmetProvider>
  )
  return { html }
}
