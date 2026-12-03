async function handler(request) {
  // ok: robusta-vibe-webhook-github-no-verify
  const body = await request.json();
  if (!(await webhooks.verify(JSON.stringify(body), sig))) return bad();
  deploy(body.action);
}
