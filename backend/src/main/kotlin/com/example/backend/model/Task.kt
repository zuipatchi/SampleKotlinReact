package com.example.backend.model

import jakarta.persistence.*

// このクラスはtrn_taskテーブルに対応するエンティティ
@Entity
@Table(name = "trn_task")
data class Task(
    // ID　主キー
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    // タスク名
    @Column(nullable = false, length = 255)
    val name: String = "",

    // カテゴリーID 外部キー
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mst_category_id", nullable = false)
    val category: Category? = null

)
