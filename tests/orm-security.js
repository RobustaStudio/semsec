async function remove(id) {
  // ruleid: robusta-vibe-drizzle-delete-no-where
  await db.delete(users);
  // ruleid: robusta-vibe-drizzle-delete-no-where
  await db.delete(users).returning();
  // ok: robusta-vibe-drizzle-delete-no-where
  await db.delete(users).where(eq(users.id, id));
  // ok: robusta-vibe-drizzle-delete-no-where
  await db.delete(users).where(eq(users.id, id)).returning();
  // ok: robusta-vibe-drizzle-delete-no-where
  cache.delete(id);
  // ok: robusta-vibe-drizzle-delete-no-where
  await prisma.user.delete({ where: { id } });
  // ok: robusta-vibe-drizzle-delete-no-where
  await env.SESSIONS.delete(`session:${id}`);
}
