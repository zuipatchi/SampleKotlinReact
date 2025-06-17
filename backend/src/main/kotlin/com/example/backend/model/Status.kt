package com.example.backend.model

import jakarta.persistence.*

// このクラスはmst_statusテーブルに対応するエンティティ
@Entity
@Table(name = "mst_status")
data class Status(
    // ID　主キー
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    // ステータス名
    @Column(nullable = false, length = 255)
    val name: String = "",
)