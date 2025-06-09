package com.example.backend.dto

import jakarta.validation.Valid
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

// ユーザーログイン用のDTO
data class UserLoginRequest(
    @field:NotBlank(message = "メールアドレスは必須です")
    @field:Email(message = "正しいメールアドレス形式で入力してください")
    @field:Size(min = 1, max = 70, message = "メールアドレスまたはパスワードが間違っています")
    val email: String,

    @field:NotBlank(message = "パスワードは必須です")
    val password: String
)