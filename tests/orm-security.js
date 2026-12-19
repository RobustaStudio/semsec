import { eq } from 'drizzle-orm'

export async function wipe(db, tx, ctx) {
  // ruleid: robusta-vibe-drizzle-delete-no-where
  await db.delete(users)
  // ruleid: robusta-vibe-drizzle-delete-no-where
  await tx.delete(schema.sessions)
  // ruleid: robusta-vibe-drizzle-delete-no-where
  const gone = await ctx.db.delete(posts).returning()
  return gone
}

export async function scoped(db, id) {
  // ok: robusta-vibe-drizzle-delete-no-where
  await db.delete(users).where(eq(users.id, id))
  // ok: robusta-vibe-drizzle-delete-no-where
  return db.delete(posts).where(eq(posts.authorId, id)).returning()
}

// Not Drizzle (issue #15)
export async function others(cache, prisma, seen, kv, request, key, id) {
  // ok: robusta-vibe-drizzle-delete-no-where
  cache.delete(key)
  // ok: robusta-vibe-drizzle-delete-no-where
  await caches.default.delete(request)
  // ok: robusta-vibe-drizzle-delete-no-where
  await prisma.user.delete({ where: { id } })
  // ok: robusta-vibe-drizzle-delete-no-where
  seen.delete(id)
  // ok: robusta-vibe-drizzle-delete-no-where
  await kv.delete(key)
}
