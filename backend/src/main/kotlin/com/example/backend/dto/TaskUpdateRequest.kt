package com.example.backend.dto

import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Size

// タスク更新用に使われるリクエストDTO
data class TaskUpdateRequest(
    // 名称
    @field:NotBlank(message = "タスク名は必須です")
    @field:Size(max = 255, message = "255文字以内で入力してください")
    val name: String,

    // カテゴリーID
    @field:NotNull(message = "カテゴリーIDは必須です")
    val categoryId: Long,

    // ステータスID
    @field:NotNull(message = "ステータスIDは必須です")
    val statusId: Long,

    // 手順
    @field:Size(max = 255, message = "手順は255文字以内で入力してください")
    val procedure: String = "",
    
    // 備考
    @field:Size(max = 255, message = "備考は255文字以内で入力してください")
    val comment: String = "",

    // trn_taskのバージョン番号
    @field:NotNull(message = "バージョン情報は必須です")
    val taskVersion: Long,

    // trn_task_detailのバージョン番号
    @field:NotNull(message = "バージョン情報は必須です")
    val taskDetailVersion: Long
)