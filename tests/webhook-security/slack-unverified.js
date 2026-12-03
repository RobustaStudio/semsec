async function handler(req) {
  // ruleid: robusta-vibe-webhook-slack-no-verify
  const body = req.body;
  handle(body.event);
}
