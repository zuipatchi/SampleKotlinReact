package com.example.backend.dto

// タスクのステータスを一括変更するリクエスト用のDTO
data class StatusUpdateRequest(
    val ids: List<Long>,
    val statusId: Long
)