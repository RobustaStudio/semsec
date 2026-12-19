const fs = require('fs')
const path = require('path')

app.get('/proxy', async (req, res) => {
  // ruleid: robusta-js-ssrf-taint
  await fetch(new URL(req.query.url))
  // ruleid: robusta-js-ssrf-taint
  await axios.get(url.parse(req.query.url).href)
  // ruleid: robusta-js-ssrf-taint
  await fetch(req.query.url)
})

app.get('/proxy-checked', async (req, res) => {
  const target = req.query.url
  if (!isAllowedUrl(target)) return res.sendStatus(400)
  // ok: robusta-js-ssrf-taint
  await fetch(target)
  // ok: robusta-js-ssrf-taint
  await fetch(assertSafeUrl(req.query.other))
})

app.get('/file', (req, res) => {
  // ruleid: robusta-js-pathtraver-taint
  fs.readFile(path.resolve('/data', req.query.file), cb)
  // ruleid: robusta-js-pathtraver-taint
  fs.readFileSync(path.normalize(req.query.file))
  // ok: robusta-js-pathtraver-taint
  fs.readFile(path.join('/data', path.basename(req.query.file)), cb)
})

app.get('/file-checked', (req, res) => {
  const p = path.resolve('/data', req.query.file)
  if (!p.startsWith('/data/')) return res.sendStatus(400)
  // ok: robusta-js-pathtraver-taint
  res.sendFile(p)
})

app.get('/proxy-assigned', async (req, res) => {
  const safe = await requireAllowedHost(req.query.url)
  // ok: robusta-js-ssrf-taint
  await fetch(safe)
})
