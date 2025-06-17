CREATE TABLE trn_task_detail (
    id SERIAL PRIMARY KEY,
    trn_task_id INTEGER NOT NULL,
    procedure VARCHAR(255),
    comment  VARCHAR(255),
    version BIGINT NOT NULL DEFAULT 0,
    CONSTRAINT fk_trn_task
        FOREIGN KEY (trn_task_id)
        REFERENCES trn_task(id)
);

CREATE INDEX idx_trn_task_detail_trn_task_id ON trn_task_detail(trn_task_id);