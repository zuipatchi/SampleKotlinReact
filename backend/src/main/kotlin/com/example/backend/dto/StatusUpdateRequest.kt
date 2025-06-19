package com.example.backend.dto

import com.fasterxml.jackson.annotation.JsonCreator
import com.fasterxml.jackson.annotation.JsonProperty
import jakarta.validation.constraints.Min
import jakarta.validation.constraints.NotEmpty
import jakarta.validation.constraints.NotNull

/**
 * タスクのステータスを一括変更するリクエスト用のDTO
 * 各要素で id と version を持たせ、楽観ロック用のバージョンチェックを行えるようにする
 */
data class StatusUpdateRequest(
    /** 更新対象タスクの id/version ペア一覧 */
    @field:NotEmpty(message = "更新対象は1つ以上指定してください")
    val updates: List<UpdateInfo>,

    /** 新しいステータスID */
    @field:NotNull(message = "ステータスIDは必須です")
    @field:Min(value = 1, message = "ステータスIDは1以上である必要があります")
    val statusId: Long
)

/**
 * 単一タスクの更新情報（id + version）
 */
data class UpdateInfo @JsonCreator constructor(
    /** タスクのID */
    @JsonProperty("id")
    @field:NotNull(message = "タスクIDは必須です")
    val id: Long,

    /** 現在のバージョン番号 */
    @JsonProperty("version")
    @field:NotNull(message = "バージョン情報は必須です")
    @field:Min(value = 0, message = "バージョンは0以上である必要があります")
    val version: Long
)