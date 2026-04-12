import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

async function prerender() {
  const vite = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
    const { html: appHtml } = render()

    // React 19 hoists <title>, <meta>, <link>, <script> to the top of the
    // renderToString output. Split at the first body-level element (<header>).
    const bodyStart = appHtml.indexOf('<header')
    const headContent = appHtml.slice(0, bodyStart)
    const bodyContent = appHtml.slice(bodyStart)

    const template = fs.readFileSync(path.resolve(root, 'dist/index.html'), 'utf-8')

    const output = template
      .replace('<!--app-head-->', headContent)
      .replace('<!--ssr-outlet-->', bodyContent)

    fs.writeFileSync(path.resolve(root, 'dist/index.html'), output)
    console.log('✓ Prerendered dist/index.html (Norwegian default)')
  } finally {
    await vite.close()
  }
}

prerender().catch(err => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
