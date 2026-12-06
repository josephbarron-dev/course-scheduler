-- Final milestone: run once on the team database, after schema.sql and seed.sql.
ALTER TABLE users ADD COLUMN password_hash VARCHAR(60) NOT NULL AFTER username;
