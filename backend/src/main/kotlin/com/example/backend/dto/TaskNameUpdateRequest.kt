package com.example.backend.dto

import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Size
import jakarta.validation.constraints.NotBlank


// タスクの名前のみ一括更新する際に使われるリクエストDTO
data class TaskNameUpdateRequest(
    @field:NotNull(message = "タスクIDは必須です")
    val id: Long,

    // 名称
    @field:NotBlank(message = "タスク名は必須です")
    @field:Size(max = 255, message = "255文字以内で入力してください")
    val name: String,
)