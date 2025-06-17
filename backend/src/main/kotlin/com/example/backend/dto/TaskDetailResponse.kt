package com.example.backend.dto

// タスクとタスク詳細を合わせたレスポンス用DTO
data class TaskDetailResponse(
    val id: Long,
    val taskId: Long,
    val name: String,
    val categoryId: Long,
    val categoryName: String,
    val statusId: Long,
    val statusName: String,
    val procedure: String?,
    val comment: String?,
    val taskVersion: Long,
    val taskDetailVersion: Long
)