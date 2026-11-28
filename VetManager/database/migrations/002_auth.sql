BEGIN;
CREATE TABLE app_user(id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text UNIQUE NOT NULL CHECK(email=lower(email)), password_hash text NOT NULL, role text NOT NULL CHECK(role IN ('admin','vet','recepcao')));
CREATE TABLE app_session(token_hash char(64) PRIMARY KEY, user_id integer NOT NULL REFERENCES app_user(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL);
CREATE INDEX app_session_expiry ON app_session(expires_at);
COMMIT;
