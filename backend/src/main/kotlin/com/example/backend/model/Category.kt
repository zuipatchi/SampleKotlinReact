package com.example.backend.model

import jakarta.persistence.*

// このクラスはmst_categoryテーブルに対応するエンティティ
@Entity
@Table(name = "mst_category")
data class Category(
    // ID　主キー
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    // カテゴリー名
    @Column(nullable = false, length = 255)
    val name: String = "",
)