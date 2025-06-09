package com.example.backend.repository

import com.example.backend.model.User
import org.springframework.data.jpa.repository.JpaRepository

// SQLを実行するユーザーリポジトリ
interface UserRepository : JpaRepository<User, Long> {
    // メールアドレスを条件にユーザーを検索する
    fun findByEmail(email: String): User?
}
