import { DatabaseSync } from 'node:sqlite'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const dbPath = path.resolve(dirname, 'venus.db')

if (!fs.existsSync(dbPath)) {
  console.log('No venus.db found, skipping SEO column migration.')
  process.exit(0)
}

const db = new DatabaseSync(dbPath)
const tableExists = db
  .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='site_settings'")
  .get()

if (!tableExists) {
  console.log('site_settings table does not exist yet, skipping SEO column migration.')
  process.exit(0)
}

const cols = db.prepare('PRAGMA table_info(site_settings)').all().map((c) => c.name)

const seoColumns = [
  { name: 'seo_title', sql: 'ALTER TABLE site_settings ADD COLUMN seo_title text' },
  { name: 'seo_description', sql: 'ALTER TABLE site_settings ADD COLUMN seo_description text' },
  { name: 'seo_keywords', sql: 'ALTER TABLE site_settings ADD COLUMN seo_keywords text' },
  { name: 'og_image_id', sql: 'ALTER TABLE site_settings ADD COLUMN og_image_id integer REFERENCES media(id) ON DELETE SET NULL' },
  { name: 'google_site_verification', sql: 'ALTER TABLE site_settings ADD COLUMN google_site_verification text' },
]

for (const col of seoColumns) {
  if (!cols.includes(col.name)) {
    db.exec(col.sql)
    console.log(`Added column ${col.name} to site_settings`)
  }
}

console.log('SEO schema check complete.')
