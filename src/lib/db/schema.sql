-- Fresh schema for resume system with encryption support
-- Drop and recreate the resumes table

DROP TABLE IF EXISTS resumes CASCADE;

CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Owner identification (multi-user support)
  owner_id TEXT NOT NULL,

  -- Title and content (always encrypted)
  title TEXT,
  content TEXT,

  -- Encryption fields
  title_iv TEXT,
  content_iv TEXT,
  is_shareable BOOLEAN DEFAULT FALSE,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  is_archived BOOLEAN DEFAULT FALSE,
  is_public BOOLEAN DEFAULT FALSE,
  private_token TEXT NOT NULL UNIQUE,
  parent_resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
  theme TEXT DEFAULT 'professional',
  color_scheme TEXT DEFAULT NULL,
  animation_enabled BOOLEAN DEFAULT TRUE,
  view_count INTEGER DEFAULT 0
);

-- Indexes for performance
CREATE INDEX idx_resumes_owner_id ON resumes(owner_id);
CREATE INDEX idx_resumes_is_archived ON resumes(is_archived);
CREATE INDEX idx_resumes_is_public ON resumes(is_public);
CREATE INDEX idx_resumes_is_shareable ON resumes(is_shareable);
CREATE INDEX idx_resumes_private_token ON resumes(private_token);
CREATE INDEX idx_resumes_parent_resume_id ON resumes(parent_resume_id);
CREATE INDEX idx_resumes_updated_at ON resumes(updated_at DESC);
CREATE INDEX idx_resumes_color_scheme ON resumes(color_scheme);

-- Comments for documentation
COMMENT ON TABLE resumes IS 'Stores encrypted resume data with multi-user isolation';
COMMENT ON COLUMN resumes.owner_id IS 'Unique identifier of the user who owns this resume (GitHub user ID or UUID for email auth). Used for multi-user isolation without storing PII.';
COMMENT ON COLUMN resumes.title IS 'Resume title (base64 encrypted ciphertext)';
COMMENT ON COLUMN resumes.content IS 'Resume content (base64 encrypted ciphertext)';
COMMENT ON COLUMN resumes.title_iv IS 'Initialization vector for encrypted title';
COMMENT ON COLUMN resumes.content_iv IS 'Initialization vector for encrypted content';
COMMENT ON COLUMN resumes.is_shareable IS 'Whether the resume uses per-resume encryption key for public sharing (key in URL fragment)';
COMMENT ON COLUMN resumes.is_public IS 'Whether the resume is publicly accessible';
COMMENT ON COLUMN resumes.private_token IS 'Unique token for accessing the resume';
COMMENT ON COLUMN resumes.color_scheme IS 'Color scheme ID for templates that support color customization (e.g., amber, navy, emerald)';
COMMENT ON COLUMN resumes.animation_enabled IS 'Whether animations are enabled for this resume preview (default: true)';
COMMENT ON COLUMN resumes.view_count IS 'Number of times the resume has been viewed';

-- Share links table for managing multiple share links per resume
DROP TABLE IF EXISTS share_links CASCADE;

CREATE TABLE share_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
  token TEXT NOT NULL UNIQUE,
  label TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for share_links
CREATE INDEX idx_share_links_resume_id ON share_links(resume_id);
CREATE INDEX idx_share_links_token ON share_links(token);

-- Comments for share_links
COMMENT ON TABLE share_links IS 'Stores multiple shareable links for encrypted resumes';
COMMENT ON COLUMN share_links.resume_id IS 'Reference to the resume being shared';
COMMENT ON COLUMN share_links.token IS 'Unique token for accessing the resume via this share link';
COMMENT ON COLUMN share_links.label IS 'Optional label to identify this share link (e.g., "For recruiters", "Public portfolio")';

-- User deletion requests table (reference/audit log)
DROP TABLE IF EXISTS user_deletion_requests CASCADE;

CREATE TABLE user_deletion_requests (
  owner_id TEXT PRIMARY KEY,
  requested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  scheduled_for TIMESTAMP WITH TIME ZONE NOT NULL,
  deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMP WITH TIME ZONE,
  notes TEXT
);

-- Indexes for user_deletion_requests
CREATE INDEX idx_user_deletion_requests_deleted ON user_deletion_requests(deleted);
CREATE INDEX idx_user_deletion_requests_scheduled ON user_deletion_requests(scheduled_for) WHERE deleted = FALSE;

-- Comments for user_deletion_requests
COMMENT ON TABLE user_deletion_requests IS 'Reference log of Stack Auth users pending deletion (for manual processing)';
COMMENT ON COLUMN user_deletion_requests.owner_id IS 'Stack Auth user ID';
COMMENT ON COLUMN user_deletion_requests.requested_at IS 'When the user requested account deletion';
COMMENT ON COLUMN user_deletion_requests.scheduled_for IS 'When the Stack Auth account should be deleted (30 days after request)';
COMMENT ON COLUMN user_deletion_requests.deleted IS 'Whether the Stack Auth user has been manually deleted';
COMMENT ON COLUMN user_deletion_requests.deleted_at IS 'When the Stack Auth user was manually deleted';
COMMENT ON COLUMN user_deletion_requests.notes IS 'Optional notes about the deletion (e.g., reason, admin who processed it)';

-- Access requests table (for managing access requests)
DROP TABLE IF EXISTS access_requests CASCADE;

CREATE TABLE access_requests (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  token VARCHAR(255) UNIQUE NOT NULL,
  verified BOOLEAN DEFAULT false,
  user_created BOOLEAN DEFAULT false,
  stack_user_id TEXT,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  verified_at TIMESTAMP WITH TIME ZONE,
  approved_by TEXT,
  approved_at TIMESTAMP WITH TIME ZONE,
  rejection_reason TEXT
);

-- Indexes for access_requests
CREATE INDEX idx_access_requests_token ON access_requests(token);
CREATE INDEX idx_access_requests_email ON access_requests(email);
CREATE INDEX idx_access_requests_verified ON access_requests(verified);
CREATE INDEX idx_access_requests_user_created ON access_requests(user_created);

-- Comments for access_requests
COMMENT ON TABLE access_requests IS 'Stores access requests with email verification';
COMMENT ON COLUMN access_requests.email IS 'Email address of the requester';
COMMENT ON COLUMN access_requests.token IS 'Unique verification token (32-byte hex)';
COMMENT ON COLUMN access_requests.verified IS 'Whether the email has been verified';
COMMENT ON COLUMN access_requests.user_created IS 'Whether a Stack Auth user has been created';
COMMENT ON COLUMN access_requests.stack_user_id IS 'Stack Auth user ID after account creation';
COMMENT ON COLUMN access_requests.expires_at IS 'When the verification token expires (24 hours)';
COMMENT ON COLUMN access_requests.approved_by IS 'Admin who approved the request';
COMMENT ON COLUMN access_requests.approved_at IS 'When the request was approved';
COMMENT ON COLUMN access_requests.rejection_reason IS 'Reason for rejection (if applicable)';
