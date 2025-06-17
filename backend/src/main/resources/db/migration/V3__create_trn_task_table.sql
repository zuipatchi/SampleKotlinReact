CREATE TABLE trn_task (
    id SERIAL PRIMARY KEY,
    mst_category_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    version BIGINT NOT NULL DEFAULT 0,
    CONSTRAINT fk_category
        FOREIGN KEY (mst_category_id)
        REFERENCES mst_category(id)
);


CREATE INDEX idx_trn_task_mst_category_id ON trn_task(mst_category_id);