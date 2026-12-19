async function handler(req) {
  const digest = crypto.createHmac('sha256', secret).update(req.rawBody).digest('base64');
  if (!crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(hmac))) {
    return res.sendStatus(401);
  }
  // ok: robusta-vibe-webhook-shopify-no-verify
  const body = req.body;
  sync(body.topic);
}
