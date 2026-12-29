-- Rollback of migration 002: Remove role and full_name from users
-- WARNING: permanently deletes the role and full name of every user!
-- created_at is kept, because it belongs to migration 001.
ALTER TABLE users
  DROP COLUMN IF EXISTS role,
  DROP COLUMN IF EXISTS full_name;
