package com.example.backend.dto

// レスポンス用のユーザーDTO（パスワードなし）
data class UserResponse(
    val id: string,
    val name: String,
    val email: String
)