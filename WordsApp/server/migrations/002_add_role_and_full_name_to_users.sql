-- Migration 002: Add role, full_name and created_at to users
-- Existing users get the role 'patient' (the least privileged role).
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'patient'
    CONSTRAINT users_role_check CHECK (role IN ('clinician', 'patient')),
  ADD COLUMN IF NOT EXISTS full_name VARCHAR(255),
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT NOW();
