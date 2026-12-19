async function handler(request) {
  // ruleid: robusta-vibe-webhook-lemonsqueezy-no-verify
  const body = await request.json();
  grant(body.meta);
}
