package com.example.backend.dto

import jakarta.validation.constraints.NotEmpty
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Min

// タスクのステータスを一括変更するリクエスト用のDTO
data class StatusUpdateRequest(
    @field:NotEmpty(message = "IDは1つ以上指定してください")
    val ids: List<Long>,

    @field:NotNull(message = "ステータスIDは必須です")
    @field:Min(value = 1, message = "ステータスIDは1以上である必要があります")
    val statusId: Long
)