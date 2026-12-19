async function handler(request) {
  // ruleid: robusta-vibe-webhook-github-no-verify
  const body = await request.json();
  deploy(body.action);
}
