async function handler(req) {
  // ruleid: robusta-vibe-webhook-shopify-no-verify
  const body = req.body;
  sync(body.topic);
}
