CREATE TABLE mst_status (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

INSERT INTO mst_status (name) VALUES
  ('未着手'),
  ('着手'),
  ('完了');