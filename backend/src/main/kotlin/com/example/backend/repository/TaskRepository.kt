package com.example.backend.repository

import com.example.backend.model.Task
import org.springframework.data.jpa.repository.JpaRepository

// SQLを実行するタスクリポジトリ
interface TaskRepository : JpaRepository<Task, Long>
