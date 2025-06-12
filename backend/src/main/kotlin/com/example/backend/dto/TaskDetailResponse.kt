package com.example.backend.dto

// タスクレスポンス用DTO
data class TaskDetailResponse(
    val id: Long,
    val taskId: Long,
    val name: String,
    val categoryId: Long,
    val procedure: String?,
    val comment: String?
)