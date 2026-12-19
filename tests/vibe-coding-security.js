const firestoreRules = `
service cloud.firestore {
  match /a/{id} {
    // ruleid: robusta-vibe-firebase-rules-open-read
    allow read: if true;
  }
  match /b/{id} {
    // ruleid: robusta-vibe-firebase-rules-open-read, robusta-vibe-firebase-rules-open-write
    allow read, write: if true;
  }
  match /c/{id} {
    // ruleid: robusta-vibe-firebase-rules-open-read, robusta-vibe-firebase-rules-open-write
    allow read, write;
  }
  match /d/{id} {
    // ruleid: robusta-vibe-firebase-rules-open-write
    allow create, update: if true;
  }
  match /e/{id} {
    // ok: robusta-vibe-firebase-rules-open-read, robusta-vibe-firebase-rules-open-write
    allow read, write: if request.auth != null;
  }
  match /f/{id} {
    // ok: robusta-vibe-firebase-rules-open-read, robusta-vibe-firebase-rules-open-write
    allow read, write: if false;
  }
}
`;

const migration = `
// ruleid: robusta-vibe-supabase-rls-bypass-sql
alter table users disable row level security;
// ruleid: robusta-vibe-supabase-rls-bypass-sql
alter table public.users disable row level security;
// ruleid: robusta-vibe-supabase-rls-bypass-sql
alter table "public"."users" disable row level security;
// ruleid: robusta-vibe-supabase-rls-bypass-sql
alter table if exists users disable row level security;
// ok: robusta-vibe-supabase-rls-bypass-sql
alter table public.users enable row level security;

// ruleid: robusta-vibe-supabase-rls-permissive-policy
create policy "p1" on notes for select using (true);
// ruleid: robusta-vibe-supabase-rls-permissive-policy
create policy "p2" on notes
  for select
  using (true);
// ruleid: robusta-vibe-supabase-rls-permissive-policy
create policy "p3" on notes for insert with check (true);
// ok: robusta-vibe-supabase-rls-permissive-policy
create policy "p4" on notes
  for select
  using (auth.uid() = user_id);
// ok: robusta-vibe-supabase-rls-permissive-policy
select count(*) from notes where (true);
`;
