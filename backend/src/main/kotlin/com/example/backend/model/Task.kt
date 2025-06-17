package com.example.backend.model

import jakarta.persistence.*
import java.time.LocalDateTime

// このクラスはtrn_taskテーブルに対応するエンティティ
@Entity
@Table(name = "trn_task")
data class Task(
    // ID　主キー
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    // タスク名
    @Column(nullable = false, length = 255)
    var name: String = "",

    // カテゴリーID 外部キー
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mst_category_id", nullable = false)
    var category: Category? = null,

    // ステータスID 外部キー
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mst_status_id", nullable = false)
    var status: Status? = null,

    // 楽観ロックに使用するバージョン情報
    @Version
    @Column(nullable = false)
    var version: Long = 0
)
