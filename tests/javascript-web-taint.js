const fs = require('fs');
const path = require('path');

app.get('/fetch', (req, res) => {
  const u = new URL(req.query.url);
  // ruleid: robusta-js-ssrf-taint
  fetch(u);
});

app.get('/fetch-protocol', (req, res) => {
  const u = new URL(req.query.url);
  if (u.protocol !== 'https:') return res.sendStatus(400);
  // ruleid: robusta-js-ssrf-taint
  fetch(u);
});

app.get('/fetch-checked', (req, res) => {
  const u = new URL(req.query.url);
  if (!ALLOWED.includes(u.hostname)) return res.sendStatus(400);
  // ok: robusta-js-ssrf-taint
  fetch(u.toString());
});

app.get('/fetch-raw-checked', (req, res) => {
  const raw = req.query.url;
  const u = new URL(raw);
  if (!ALLOWED.includes(u.hostname)) return res.sendStatus(400);
  // ok: robusta-js-ssrf-taint
  fetch(raw);
});

app.get('/file', (req, res) => {
  const p = path.resolve('/data', req.query.file);
  // ruleid: robusta-js-pathtraver-taint
  fs.readFile(p, done);
});

app.get('/file-normalize', (req, res) => {
  const p = path.normalize(req.query.file);
  // ruleid: robusta-js-pathtraver-taint
  fs.readFile(p, done);
});

app.get('/file-unresolved', (req, res) => {
  const p = '/data/' + req.query.file;
  if (!p.startsWith('/data/')) return res.sendStatus(400);
  // ruleid: robusta-js-pathtraver-taint
  fs.readFile(p, done);
});

app.get('/file-checked', (req, res) => {
  const p = path.resolve('/data', req.query.file);
  if (!p.startsWith('/data/')) return res.sendStatus(400);
  // ok: robusta-js-pathtraver-taint
  fs.readFile(p, done);
});

app.get('/file-checked-block', (req, res) => {
  const p = path.resolve('/data', req.query.file);
  if (p.startsWith('/data/')) {
    // ok: robusta-js-pathtraver-taint
    fs.readFile(p, done);
  }
});

app.get('/fetch-host-checked', (req, res) => {
  const raw = req.query.url;
  const host = new URL(raw).hostname;
  if (!ALLOWED.includes(host)) return res.sendStatus(400);
  // ok: robusta-js-ssrf-taint
  fetch(raw);
});

app.get('/fetch-parse-checked', (req, res) => {
  const raw = req.query.url;
  const u = url.parse(raw);
  if (!ALLOWED.includes(u.hostname)) return res.sendStatus(400);
  // ok: robusta-js-ssrf-taint
  fetch(raw);
});
