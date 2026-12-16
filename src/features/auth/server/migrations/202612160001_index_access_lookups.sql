-- Role-driven lookups (role member counts and role deletion cascades) scanned
-- the whole user_roles table without this index.
CREATE INDEX idx_user_roles_role_id ON user_roles (role_id, user_id);
