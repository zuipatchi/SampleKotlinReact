CREATE TABLE mst_category (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

INSERT INTO mst_category (name) VALUES
  ('カテゴリA'),
  ('カテゴリB'),
  ('カテゴリC');