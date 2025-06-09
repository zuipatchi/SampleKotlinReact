package com.example.backend.dto

// レスポンス用のDTO（ID, パスワードなし）
data class UserResponse(
    val name: String,
    val email: String
)