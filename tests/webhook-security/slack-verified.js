async function handler(req) {
  const expected = crypto.createHmac('sha256', secret).update(base).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return;
  // ok: robusta-vibe-webhook-slack-no-verify
  const body = req.body;
  handle(body.event);
}
