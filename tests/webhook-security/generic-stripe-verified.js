// ok: robusta-vibe-webhook-generic-no-verify
export async function POST(request) {
  const body = await request.text();
  const event = stripe.webhooks.constructEvent(body, sig, secret);
  return new Response('ok');
}
