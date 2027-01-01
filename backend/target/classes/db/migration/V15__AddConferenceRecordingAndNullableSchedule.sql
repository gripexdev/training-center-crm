-- Migration V15: Add recording columns and allow unscheduled conferences
ALTER TABLE conferences ADD COLUMN IF NOT EXISTS recording_id VARCHAR(100);
ALTER TABLE conferences ADD COLUMN IF NOT EXISTS recording_url VARCHAR(500);
ALTER TABLE conferences ALTER COLUMN scheduled_date DROP NOT NULL;
ALTER TABLE conferences ALTER COLUMN duration_minutes DROP NOT NULL;
ALTER TABLE conferences DROP CONSTRAINT IF EXISTS chk_conferences_duration;