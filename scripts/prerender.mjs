/**
 * Post-build pre-rendering script.
 * Spins up a local server, visits each route with Puppeteer,
 * and saves the fully-rendered HTML to dist/.
 *
 * Usage: node scripts/prerender.mjs
 */

import { createServer } from 'http'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import puppeteer from 'puppeteer'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = join(__dirname, '..', 'dist')
const PORT = 4567
const ROUTES = ['/', '/focus', '/calm', '/today3', '/superroom', '/about']
const SITE_URL = 'https://tinysteps.app'

// Simple static file server for the dist folder
function startServer() {
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.xml': 'application/xml',
    '.txt': 'text/plain',
  }

  const server = createServer((req, res) => {
    let filePath = join(DIST, req.url === '/' ? 'index.html' : req.url)
    const ext = '.' + filePath.split('.').pop()

    // SPA fallback: serve index.html for routes without file extensions
    if (!ext || !mimeTypes[ext]) {
      filePath = join(DIST, 'index.html')
    }

    try {
      const content = readFileSync(filePath)
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/html' })
      res.end(content)
    } catch {
      // Fallback to index.html for SPA routing
      const content = readFileSync(join(DIST, 'index.html'))
      res.writeHead(200, { 'Content-Type': 'text/html' })
      res.end(content)
    }
  })

  return new Promise((resolve) => {
    server.listen(PORT, () => {
      console.log(`  Static server running on http://localhost:${PORT}`)
      resolve(server)
    })
  })
}

async function prerender() {
  console.log('\n  Pre-rendering routes...\n')

  const server = await startServer()
  const browser = await puppeteer.launch({ headless: true })

  for (const route of ROUTES) {
    const page = await browser.newPage()
    const url = `http://localhost:${PORT}${route}`

    console.log(`  Rendering: ${route}`)
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 })

    // Wait a bit for React to finish rendering + helmet to inject meta tags
    await page.waitForSelector('title', { timeout: 5000 }).catch(() => {})

    let html = await page.content()

    // Replace localhost references with production URL
    html = html.replace(new RegExp(`http://localhost:${PORT}`, 'g'), SITE_URL)

    // Write the rendered HTML
    const outputDir = route === '/' ? DIST : join(DIST, route)
    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true })
    }
    const outputFile = route === '/' ? join(DIST, 'index.html') : join(outputDir, 'index.html')
    writeFileSync(outputFile, html)
    console.log(`  Wrote: ${outputFile.replace(DIST, 'dist')}`)

    await page.close()
  }

  await browser.close()
  server.close()

  console.log(`\n  Pre-rendered ${ROUTES.length} routes successfully!\n`)
}

prerender().catch((err) => {
  console.error('Pre-render failed:', err)
  process.exit(1)
})
