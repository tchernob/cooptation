-- Cooptation Platform Database Schema

-- Users (employees/cooptants)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  department TEXT NOT NULL,
  job_title TEXT NOT NULL,
  location TEXT DEFAULT 'Paris',
  avatar TEXT,
  onboarding_completed INTEGER DEFAULT 0,
  expertise_areas TEXT DEFAULT '[]', -- JSON array
  points INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  badges TEXT DEFAULT '[]', -- JSON array
  referral_count INTEGER DEFAULT 0,
  hired_count INTEGER DEFAULT 0,
  role TEXT DEFAULT 'employee', -- employee, recruiter, admin
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Jobs (offers open for referral)
CREATE TABLE IF NOT EXISTS jobs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'CDI', -- CDI, CDD, Stage, Alternance
  description TEXT NOT NULL,
  requirements TEXT DEFAULT '[]', -- JSON array
  referral_bonus INTEGER DEFAULT 1000,
  posted_at TEXT DEFAULT CURRENT_TIMESTAMP,
  closes_at TEXT,
  is_hot INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  matching_keywords TEXT DEFAULT '[]', -- JSON array
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Referrals (cooptations)
CREATE TABLE IF NOT EXISTS referrals (
  id TEXT PRIMARY KEY,
  job_id TEXT NOT NULL,
  referrer_id TEXT NOT NULL,
  candidate_name TEXT NOT NULL,
  candidate_email TEXT NOT NULL,
  candidate_phone TEXT,
  candidate_linkedin TEXT,
  recommendation TEXT NOT NULL,
  relationship TEXT NOT NULL, -- colleague, friend, school, family, other
  confidence_level INTEGER DEFAULT 3, -- 1-5
  status TEXT DEFAULT 'pending', -- pending, contacted, interviewing, offer, hired, rejected
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (job_id) REFERENCES jobs(id),
  FOREIGN KEY (referrer_id) REFERENCES users(id)
);

-- Points history
CREATE TABLE IF NOT EXISTS points_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  action TEXT NOT NULL,
  points INTEGER NOT NULL,
  referral_id TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (referral_id) REFERENCES referrals(id)
);

-- Badges definitions
CREATE TABLE IF NOT EXISTS badge_definitions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  condition_type TEXT NOT NULL, -- referral_count, hired_count, points, etc.
  condition_value INTEGER NOT NULL
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_job ON referrals(job_id);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);
CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_points_user ON points_events(user_id);
