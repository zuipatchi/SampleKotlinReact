package com.example.backend.repository

import com.example.backend.model.Task
import com.example.backend.model.TaskDetail
import org.springframework.data.jpa.repository.JpaRepository

// SQLを実行するタスク詳細リポジトリ
interface TaskDetailRepository : JpaRepository<TaskDetail, Long> {
    // タスクIDを条件にタスク詳細を取得する
    fun findByTask(task: Task): TaskDetail?
    //タスクIDを条件にタスク詳細を削除する
    fun deleteByTaskId(taskId: Long)
}
