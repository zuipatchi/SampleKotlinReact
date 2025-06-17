package com.example.backend.model

import jakarta.persistence.*

// このクラスはtrn_task_detailテーブルに対応するエンティティ
@Entity
@Table(name = "trn_task_detail")
data class TaskDetail(
    // ID　主キー
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,
    
    // タスクID 外部キー
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trn_task_id", nullable = false)
    val task: Task? = null,
    
    // 手順
    @Column(length = 255)
    var procedure: String = "",

    // 備考
    @Column(length = 255)
    var comment: String? = "",

    // 楽観ロックに使用するバージョン情報
    @Version
    @Column(nullable = false)
    var version: Long = 0
)
