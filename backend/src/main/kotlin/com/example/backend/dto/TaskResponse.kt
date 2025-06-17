package com.example.backend.dto

// タスクのみでタスク詳細を含まないレスポンス用DTO
data class TaskResponse(
    val id:Long,
    val name: String,
    val categoryId: Long,
    val categoryName: String,
    val statusId: Long,
    val statusName: String,
    val version: Long,
)