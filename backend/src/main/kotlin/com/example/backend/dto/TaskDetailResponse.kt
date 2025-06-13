package com.example.backend.dto

// タスクレスポンス用DTO
data class TaskDetailResponse(
    val id: Long,
    val taskId: Long,
    val name: String,
    val categoryId: Long,
    val categoryName: String,
    val procedure: String?,
    val comment: String?
)