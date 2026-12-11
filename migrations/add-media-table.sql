-- Create the media table and bring older installations up to the current API schema.
CREATE TABLE IF NOT EXISTS media (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  alt_text VARCHAR(255),
  slug TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE media ADD COLUMN IF NOT EXISTS alt_text VARCHAR(255);
ALTER TABLE media ADD COLUMN IF NOT EXISTS slug TEXT;
ALTER TABLE media ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false;

UPDATE media
SET alt_text = title
WHERE alt_text IS NULL OR alt_text = '';

UPDATE media
SET slug = 'media-' || id::text
WHERE slug IS NULL OR BTRIM(slug) = '';

UPDATE media
SET featured = false
WHERE featured IS NULL;

ALTER TABLE media ALTER COLUMN featured SET DEFAULT false;
ALTER TABLE media ALTER COLUMN featured SET NOT NULL;

CREATE INDEX IF NOT EXISTS idx_media_featured ON media(featured);
CREATE INDEX IF NOT EXISTS idx_media_created_at ON media(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_media_slug ON media(slug);
