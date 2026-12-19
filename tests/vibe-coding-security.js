// Generic-language rules (Firebase rules, Supabase SQL) are tested on text
// kept in template strings so the file also parses as JavaScript.

// Firebase security rules (issue #13)
export const firestoreRules = `
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{id} {
      // ruleid: robusta-vibe-firebase-rules-open-read, robusta-vibe-firebase-rules-open-write
      allow read, write: if true;
    }
    match /posts/{id} {
      // ruleid: robusta-vibe-firebase-rules-open-read
      allow get, list: if true;
      // ruleid: robusta-vibe-firebase-rules-open-write
      allow create: if true;
      // ok: robusta-vibe-firebase-rules-open-read, robusta-vibe-firebase-rules-open-write
      allow read, write: if request.auth != null;
    }
  }
}
`

// Supabase migrations (issue #13)
export const migration = `
// ruleid: robusta-vibe-supabase-rls-bypass-sql
alter table public.users disable row level security;
// ruleid: robusta-vibe-supabase-rls-bypass-sql
ALTER TABLE "profiles" DISABLE ROW LEVEL SECURITY;

// ruleid: robusta-vibe-supabase-rls-permissive-policy
create policy "Anyone can read"
  on public.users
  for select
  using (true);

// ok: robusta-vibe-supabase-rls-permissive-policy
create policy "Owners can read"
  on public.users
  for select
  using (auth.uid() = id);
`
