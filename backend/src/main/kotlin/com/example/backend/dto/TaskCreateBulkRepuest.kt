package com.example.backend.dto

import jakarta.validation.constraints.NotEmpty

/**
 * CSVアップロード／一括作成用のリクエストDTO
 * 個々のタスクはTaskCreateRequestを使用
 */
data class TaskCreateBulkRequest(
    @field:NotEmpty(message = "tasksリストを1件以上指定してください")
    val tasks: List<TaskCreateRequest>
)
