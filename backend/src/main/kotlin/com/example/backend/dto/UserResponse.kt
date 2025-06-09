package com.example.backend.dto

// レスポンス用のユーザーDTO（ID, パスワードなし）
data class UserResponse(
    val name: String,
    val email: String
)