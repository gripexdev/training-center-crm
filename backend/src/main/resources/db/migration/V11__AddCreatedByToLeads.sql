-- Flyway Migration V11: Add created_by column to leads table
-- This migration adds the missing created_by foreign key relationship to the leads table

-- Add created_by column to leads table
ALTER TABLE leads ADD COLUMN created_by BIGINT;

-- Add foreign key constraint for created_by
ALTER TABLE leads ADD CONSTRAINT fk_leads_created_by FOREIGN KEY (created_by) REFERENCES users (id);

-- Create index for better query performance
CREATE INDEX idx_leads_created_by ON leads (created_by);