package com.example.backend.model

import jakarta.persistence.*

// このクラスはtrn_userテーブルに対応するエンティティ
@Entity
@Table(name = "trn_user")
data class User(
    // ID　主キー
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    // ユーザーネーム
    @Column(nullable = false, length = 20)
    val name: String = "",

    // パスワード
    @Column(nullable = false, length = 255)
    val password: String = "",

    // メールアドレス
    @Column(nullable = false, unique = true, length = 70)
    val email: String = ""
)
