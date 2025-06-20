package com.example.backend.dto

import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Size
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotEmpty
import jakarta.validation.constraints.Min


// タスクの名前のみ一括更新する際に使われるリクエストDTO
data class TaskNameUpdateRequest(
    @field:NotEmpty(message = "名前の更新リストを1件以上指定してください")
    val updates: List<NameInfo>
)

data class NameInfo(
    // ID
    @field:NotNull(message = "タスクIDは必須です")
    val id: Long,
    
    // 名前
    @field:NotEmpty(message = "タスク名は必須です")
    @field:Size(max = 255, message = "タスク名は255文字以内で入力してください")
    val name: String,

    // バージョン
    @field:NotNull(message = "バージョン情報は必須です")
    @field:Min(value = 0, message = "バージョンは0以上である必要があります")
    val version: Long
)