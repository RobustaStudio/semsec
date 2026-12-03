// ruleid: robusta-vibe-webhook-generic-no-verify
export async function POST(request) {
  const body = await request.text();
  await queue.add(body);
  return new Response('ok');
}
