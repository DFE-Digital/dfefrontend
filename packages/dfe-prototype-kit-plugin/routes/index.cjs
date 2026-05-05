const path = require('path')
const fs = require('fs')

/**
 * Register DfE prototype admin + SQLite-backed design history routes.
 * Uses sql.js (WebAssembly SQLite) — no native sqlite3 / node-gyp addons.
 * Usage in app/routes.js:
 *   const registerDfePrototypeRoutes = require('@dfedigital/dfe-prototype-kit-plugin/routes')
 *   registerDfePrototypeRoutes(router)
 */
function registerDfePrototypeRoutes(router) {
  const projectRoot = process.cwd()
  const dbDir = path.join(projectRoot, '.prototype')
  const dbPath = path.join(dbDir, 'dfe-prototype.sqlite')

  let sqlJsPromise = null
  function loadSqlJs() {
    if (!sqlJsPromise) {
      const initSqlJs = require('sql.js')
      sqlJsPromise = initSqlJs()
    }
    return sqlJsPromise
  }

  function openDb(SQL) {
    if (!fs.existsSync(dbPath)) return null
    const buffer = fs.readFileSync(dbPath)
    return new SQL.Database(buffer)
  }

  function stmtAll(db, sql, params = []) {
    const stmt = db.prepare(sql)
    stmt.bind(params)
    const rows = []
    while (stmt.step()) {
      rows.push(stmt.getAsObject())
    }
    stmt.free()
    return rows
  }

  function stmtGet(db, sql, params = []) {
    const stmt = db.prepare(sql)
    stmt.bind(params)
    let row = null
    if (stmt.step()) row = stmt.getAsObject()
    stmt.free()
    return row
  }

  router.get('/manage-prototype/dfe', (req, res) => {
    res.redirect('/manage-prototype/dfe/products')
  })

  router.get('/manage-prototype/dfe/products', async (req, res, next) => {
    try {
      let products = []
      if (fs.existsSync(dbPath)) {
        const SQL = await loadSqlJs()
        const db = openDb(SQL)
        if (db) {
          try {
            products = stmtAll(db, 'SELECT * FROM products ORDER BY updated_at DESC')
          } finally {
            db.close()
          }
        }
      }
      res.send(
        renderPage(
          'DfE prototype — products',
          `<ul class="govuk-list">${products.map((p) => `<li><a class="govuk-link" href="/manage-prototype/dfe/products/${encodeURIComponent(p.slug)}">${escapeHtml(p.name)}</a></li>`).join('') || '<li class="govuk-body">No products yet. Run the kit and create a product via the CLI.</li>'}</ul>`
        )
      )
    } catch (err) {
      next(err)
    }
  })

  router.get('/manage-prototype/dfe/products/:slug/history', async (req, res, next) => {
    try {
      const slug = req.params.slug
      let rows = []
      if (fs.existsSync(dbPath)) {
        const SQL = await loadSqlJs()
        const db = openDb(SQL)
        if (db) {
          try {
            const product = stmtGet(db, 'SELECT * FROM products WHERE slug = ?', [slug])
            if (product) {
              rows = stmtAll(db, 'SELECT * FROM decisions WHERE product_id = ? ORDER BY created_at DESC LIMIT 100', [
                product.id
              ])
            }
          } finally {
            db.close()
          }
        }
      }
      const list = rows
        .map(
          (d) =>
            `<li><h3 class="govuk-heading-s">${escapeHtml(d.title)}</h3><p class="govuk-body">${escapeHtml(d.decision)}</p></li>`
        )
        .join('')
      res.send(
        renderPage(
          'Design history',
          `<h2 class="govuk-heading-l">Decisions for ${escapeHtml(slug)}</h2><ul class="govuk-list">${list || '<li>No decisions recorded.</li>'}</ul>`
        )
      )
    } catch (err) {
      next(err)
    }
  })
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderPage(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="/extension-assets/govuk-frontend/govuk/govuk-frontend.min.css" />
</head><body class="govuk-template__body govuk-body">
  <div class="govuk-width-container"><main class="govuk-main-wrapper"><h1 class="govuk-heading-xl">${escapeHtml(title)}</h1>${bodyHtml}</main></div>
</body></html>`
}

module.exports = registerDfePrototypeRoutes
