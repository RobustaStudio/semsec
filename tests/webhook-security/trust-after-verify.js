async function handler(request) {
  // ok: robusta-vibe-webhook-trust-before-verify
  const body = await request.json();
  const evt = await webhooks.verify(JSON.stringify(body), sig);
  if (body.type === 'user.created') { await grant(body.data); }
}
