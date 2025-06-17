package com.example.backend.dto

import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Size

// タスク登録リクエスト用DTO
data class TaskCreateRequest(
    @field:NotBlank(message = "タスク名は必須です")
    @field:Size(min = 1, max = 255, message = "1～255文字で入力してください")
    val name: String,

    @field:NotNull(message = "カテゴリーIDは必須です")
    val categoryId: Long,

    @field:NotNull(message = "ステータスIDは必須です")
    val statusId: Long,

    @field:Size(max = 255, message = "手順は255文字以内で入力してください")
    val procedure: String = "",

    @field:Size(max = 255, message = "備考は255文字以内で入力してください")
    val comment: String = ""
)
