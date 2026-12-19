async function handler(request) {
  if (!crypto.timingSafeEqual(digest(raw), Buffer.from(sig, 'hex'))) throw new Error('bad');
  // ok: robusta-vibe-webhook-lemonsqueezy-no-verify
  const body = await request.json();
  grant(body.meta);
}
