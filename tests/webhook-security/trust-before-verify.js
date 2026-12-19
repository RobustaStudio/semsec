async function handler(request) {
  // ruleid: robusta-vibe-webhook-trust-before-verify
  const body = await request.json();
  if (body.type === 'user.created') { await grant(body.data); }
}
