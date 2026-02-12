-- Seed data for development/demo

-- Insert demo jobs
INSERT OR IGNORE INTO jobs (id, title, department, location, type, description, requirements, referral_bonus, is_hot, matching_keywords) VALUES
('job-1', 'Développeur Full Stack Senior', 'IT / Tech', 'Paris', 'CDI',
 'Rejoignez notre équipe tech pour développer des solutions innovantes. Vous travaillerez sur notre plateforme SaaS avec les dernières technologies.',
 '["5+ ans d''expérience", "React/TypeScript", "Node.js", "PostgreSQL", "AWS"]',
 2000, 1, '["React", "Node.js", "TypeScript", "Full Stack", "AWS"]'),

('job-2', 'Product Designer', 'Design', 'Lyon', 'CDI',
 'Concevez des expériences utilisateur exceptionnelles pour nos produits B2B. Vous serez responsable du design system et des parcours utilisateurs.',
 '["3+ ans en Product Design", "Figma", "Design System", "User Research"]',
 1500, 0, '["Figma", "UX", "UI", "Design System", "Product"]'),

('job-3', 'Data Engineer', 'Data', 'Paris', 'CDI',
 'Construisez notre infrastructure data de demain. Vous travaillerez sur des pipelines de données à grande échelle.',
 '["Python", "Spark/Databricks", "AWS/GCP", "SQL avancé"]',
 1800, 1, '["Python", "Spark", "AWS", "Data", "ETL"]'),

('job-4', 'Chef de Projet Digital', 'Marketing', 'Bordeaux', 'CDI',
 'Pilotez nos projets de transformation digitale. Vous coordonnerez les équipes tech et métier.',
 '["Gestion de projet Agile", "Expérience B2B", "Communication"]',
 1200, 0, '["Agile", "Digital", "Gestion de projet", "Scrum"]'),

('job-5', 'Commercial B2B', 'Commercial', 'Paris', 'CDI',
 'Développez notre portefeuille clients grands comptes. Vous serez responsable du cycle de vente complet.',
 '["3+ ans en vente B2B", "Négociation", "CRM", "Anglais courant"]',
 1500, 1, '["Vente", "B2B", "Négociation", "Commercial", "SaaS"]'),

('job-6', 'DevOps Engineer', 'IT / Tech', 'Paris', 'CDI',
 'Optimisez notre infrastructure cloud et nos pipelines CI/CD. Kubernetes, Terraform et monitoring.',
 '["Kubernetes", "Terraform", "CI/CD", "AWS/GCP", "Monitoring"]',
 1800, 0, '["DevOps", "Kubernetes", "Terraform", "CI/CD", "Cloud"]'),

('job-7', 'UX Researcher', 'Design', 'Paris', 'CDI',
 'Menez des études utilisateurs pour informer les décisions produit. Tests utilisateurs, interviews, analytics.',
 '["User Research", "Tests utilisateurs", "Analytics", "Communication"]',
 1400, 0, '["UX Research", "User Testing", "Analytics", "Interviews"]'),

('job-8', 'Développeur Mobile React Native', 'IT / Tech', 'Remote', 'CDI',
 'Développez nos applications mobiles iOS et Android avec React Native.',
 '["React Native", "TypeScript", "iOS/Android", "API REST"]',
 1700, 1, '["React Native", "Mobile", "TypeScript", "iOS", "Android"]');

-- Insert badge definitions
INSERT OR IGNORE INTO badge_definitions (id, name, description, icon, condition_type, condition_value) VALUES
('badge-first', 'Premier Pas', 'Première cooptation envoyée', '🌱', 'referral_count', 1),
('badge-rising', 'Rising Star', '3 cooptations envoyées', '⭐', 'referral_count', 3),
('badge-fire', 'On Fire', '5 cooptations en un mois', '🔥', 'monthly_referrals', 5),
('badge-champion', 'Champion', '1 embauche via cooptation', '🏆', 'hired_count', 1),
('badge-legend', 'Légende', '5 embauches via cooptation', '👑', 'hired_count', 5),
('badge-sniper', 'Sniper', 'Taux de conversion > 50%', '🎯', 'conversion_rate', 50);

-- Insert a demo admin user (password: admin123)
-- Hash generated with bcryptjs for "admin123"
INSERT OR IGNORE INTO users (id, email, password_hash, first_name, last_name, department, job_title, role, onboarding_completed, points, level) VALUES
('user-admin', 'admin@coopt.io', '$2a$10$K.0HwpsoPDGaB/atFBmmXOGTw4ceeg33.WrxJx/FeCs9E.hLGQ.0S', 'Admin', 'Coopt', 'RH', 'Responsable Cooptation', 'admin', 1, 0, 1);

-- Insert demo recruiter user (password: recruiter123)
INSERT OR IGNORE INTO users (id, email, password_hash, first_name, last_name, department, job_title, role, onboarding_completed, points, level) VALUES
('user-recruiter', 'recruteur@coopt.io', '$2a$10$Xk5Y8VZ5WzQmHJPNTqKxFuKQZjT5L5hG5dG5dG5dG5dG5dG5dG5dG', 'Sophie', 'Martin', 'RH', 'Chargée de recrutement', 'recruiter', 1, 0, 1);

-- Insert demo employee user (password: employee123)
INSERT OR IGNORE INTO users (id, email, password_hash, first_name, last_name, department, job_title, role, onboarding_completed, points, level) VALUES
('user-employee', 'marie@coopt.io', '$2a$10$Yk6Z9WA6XzRnIKQOUrLyGvLRAmU6M6iH6eH6eH6eH6eH6eH6eH6eH', 'Marie', 'Dupont', 'IT / Tech', 'Développeuse Full Stack', 'employee', 1, 850, 2);
