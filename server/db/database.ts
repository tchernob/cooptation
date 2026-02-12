import Database from 'better-sqlite3'
import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Create database file in server directory
const dbPath = join(__dirname, '..', 'cooptation.db')
const db = new Database(dbPath)

// Enable foreign keys
db.pragma('foreign_keys = ON')

// Initialize schema immediately
function initSchema() {
  const schemaPath = join(__dirname, 'schema.sql')
  const seedPath = join(__dirname, 'seed.sql')

  try {
    const schema = readFileSync(schemaPath, 'utf-8')
    db.exec(schema)

    const seed = readFileSync(seedPath, 'utf-8')
    db.exec(seed)

    console.log('Database initialized with schema and seed data')
  } catch (error) {
    console.error('Database initialization error:', error)
    throw error
  }
}

// Run initialization
initSchema()

// Export for backward compatibility
export function initializeDatabase() {
  // Already initialized above, this is a no-op
  console.log('Database already initialized')
}

// Helper to generate UUID
export function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

// User queries
export const userQueries = {
  findByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
  findById: db.prepare('SELECT * FROM users WHERE id = ?'),
  create: db.prepare(`
    INSERT INTO users (id, email, password_hash, first_name, last_name, department, job_title, location)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `),
  updateOnboarding: db.prepare(`
    UPDATE users SET onboarding_completed = 1, expertise_areas = ?, points = points + 50, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `),
  updatePoints: db.prepare(`
    UPDATE users SET points = points + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `),
  incrementReferralCount: db.prepare(`
    UPDATE users SET referral_count = referral_count + 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `),
  incrementHiredCount: db.prepare(`
    UPDATE users SET hired_count = hired_count + 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `),
  getLeaderboard: db.prepare(`
    SELECT id, first_name, last_name, department, points, level, referral_count, hired_count, avatar
    FROM users WHERE role = 'employee' ORDER BY points DESC LIMIT 20
  `),
}

// Job queries
export const jobQueries = {
  findAll: db.prepare('SELECT * FROM jobs WHERE is_active = 1 ORDER BY is_hot DESC, posted_at DESC'),
  findById: db.prepare('SELECT * FROM jobs WHERE id = ?'),
  create: db.prepare(`
    INSERT INTO jobs (id, title, department, location, type, description, requirements, referral_bonus, is_hot, matching_keywords)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  update: db.prepare(`
    UPDATE jobs SET title = ?, department = ?, location = ?, type = ?, description = ?, requirements = ?, referral_bonus = ?, is_hot = ?, matching_keywords = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `),
  deactivate: db.prepare('UPDATE jobs SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?'),
}

// Referral queries
export const referralQueries = {
  findByReferrer: db.prepare(`
    SELECT r.*, j.title as job_title, j.department as job_department, j.referral_bonus
    FROM referrals r
    JOIN jobs j ON r.job_id = j.id
    WHERE r.referrer_id = ?
    ORDER BY r.created_at DESC
  `),
  findById: db.prepare('SELECT * FROM referrals WHERE id = ?'),
  findAll: db.prepare(`
    SELECT r.*, j.title as job_title, j.department as job_department, u.first_name as referrer_first_name, u.last_name as referrer_last_name
    FROM referrals r
    JOIN jobs j ON r.job_id = j.id
    JOIN users u ON r.referrer_id = u.id
    ORDER BY r.created_at DESC
  `),
  create: db.prepare(`
    INSERT INTO referrals (id, job_id, referrer_id, candidate_name, candidate_email, candidate_phone, candidate_linkedin, recommendation, relationship, confidence_level)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  updateStatus: db.prepare('UPDATE referrals SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'),
  getStats: db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN status = 'hired' THEN 1 ELSE 0 END) as hired,
      SUM(CASE WHEN status NOT IN ('hired', 'rejected') THEN 1 ELSE 0 END) as pending
    FROM referrals
  `),
  getStatsByReferrer: db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN status = 'hired' THEN 1 ELSE 0 END) as hired,
      SUM(CASE WHEN status NOT IN ('hired', 'rejected') THEN 1 ELSE 0 END) as pending
    FROM referrals WHERE referrer_id = ?
  `),
}

// Points queries
export const pointsQueries = {
  addEvent: db.prepare(`
    INSERT INTO points_events (id, user_id, action, points, referral_id)
    VALUES (?, ?, ?, ?, ?)
  `),
  getByUser: db.prepare('SELECT * FROM points_events WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'),
}

// Badge queries
export const badgeQueries = {
  getDefinitions: db.prepare('SELECT * FROM badge_definitions'),
}

export default db
