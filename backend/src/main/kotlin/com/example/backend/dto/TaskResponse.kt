package com.example.backend.dto

// タスクレスポンス用DTO
data class TaskResponse(
    val id:Long,
    val name: String,
    val categoryId: Long,
    val categoryName: String
)