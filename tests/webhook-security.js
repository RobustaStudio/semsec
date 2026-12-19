// Shopify: verified in an if condition (issue #15)
export async function shopifyVerified(req) {
  // ok: robusta-vibe-webhook-shopify-no-verify
  const raw = await req.text()
  const digest = crypto.createHmac('sha256', process.env.SHOPIFY_SECRET).update(raw).digest('base64')
  if (!crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(req.headers.get('x-shopify-hmac-sha256')))) {
    return new Response('invalid', { status: 401 })
  }
  return handle(JSON.parse(raw))
}

export const shopifyUnverified = (req, res) => {
  // ruleid: robusta-vibe-webhook-shopify-no-verify
  const payload = req.body
  return handle(payload.topic)
}

// LemonSqueezy: signature check as a condition only
export const lemonVerified = async (req) => {
  // ok: robusta-vibe-webhook-lemonsqueezy-no-verify
  const payload = await req.json()
  if (!isValid(req) || !crypto.timingSafeEqual(a, b)) return
  return payload.meta
}

export const lemonUnverified = async (req) => {
  // ruleid: robusta-vibe-webhook-lemonsqueezy-no-verify
  const payload = await req.json()
  return payload.meta
}

// GitHub: helper whose name contains "verify"
export async function githubVerified(req) {
  // ok: robusta-vibe-webhook-github-no-verify
  const body = await req.json()
  if (!(await verifyGithubSignature(req))) return new Response(null, { status: 401 })
  return body.action
}

export async function githubUnverified(req) {
  // ruleid: robusta-vibe-webhook-github-no-verify
  const body = await req.json()
  return body.action
}

// Slack: HMAC compared inside an if
app.post('/slack/events', (req, res) => {
  // ok: robusta-vibe-webhook-slack-no-verify
  const body = req.body
  const sig = 'v0=' + crypto.createHmac('sha256', secret).update(base).digest('hex')
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(req.headers['x-slack-signature']))) return res.sendStatus(401)
  return handle(body.event)
})

app.post('/slack/other', (req, res) => {
  // ruleid: robusta-vibe-webhook-slack-no-verify
  const body = req.body
  return handle(body.event)
})

// Generic: Stripe constructEvent assigned inside try (issue #15)
export async function POST(req, ctx) {
  // ok: robusta-vibe-webhook-generic-no-verify
  const body = await req.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(body, req.headers.get('stripe-signature'), secret)
  } catch (err) {
    return new Response('bad signature', { status: 400 })
  }
  return handle(event)
}

// Generic: no signature check at all
export async function POST(req, ctx) {
  // ruleid: robusta-vibe-webhook-generic-no-verify
  const body = await req.json()
  await save(body)
  return Response.json({ ok: true })
}


// trust-before-verify: verification in a condition, before branching on type
export async function handleVerified(req) {
  // ok: robusta-vibe-webhook-trust-before-verify
  const body = await req.json()
  if (!(await verifyWebhookSignature(req, body))) return new Response(null, { status: 401 })
  if (body.type === 'invoice.paid') { await markPaid(body) }
}

export async function handleUnverified(req) {
  // ruleid: robusta-vibe-webhook-trust-before-verify
  const body = await req.json()
  if (body.type === 'invoice.paid') { await markPaid(body) }
  if (!(await verifyWebhookSignature(req, body))) return
}
