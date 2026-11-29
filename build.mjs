import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const root = new URL('./', import.meta.url)
async function source(file) {
  const content = await readFile(new URL('ui/' + file, root), 'utf8')
  return content.replace(/\r\n?/g, '\n')
}
const [template, css, js] = await Promise.all([
  source('index.html'),
  source('style.css'),
  source('app.js')
])

if (/<\/script(?=[\s/>])/i.test(js) || /<\/style(?=[\s/>])/i.test(css)) {
  throw new Error('Source contains a closing tag that cannot be safely embedded.')
}

const scriptHash = createHash('sha256').update(js).digest('base64')
const policy = "default-src 'none'; script-src 'sha256-" + scriptHash +
  "'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
const standalone = template
  .replace('<link rel="stylesheet" href="style.css">', () =>
    '<meta http-equiv="Content-Security-Policy" content="' + policy + '">\n<style>' + css + '</style>')
  .replace('<script src="app.js" defer></script>', '')
  .replace('</body>', () => '<script>' + js + '</script>\n</body>')

await mkdir(new URL('renderer/', root), { recursive: true })
await writeFile(new URL('renderer/index.html', root), standalone, 'utf8')
