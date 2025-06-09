package com.example.backend.dto

import jakarta.validation.Valid
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

// ユーザー登録用のDTO
data class UserRegisterRequest(
    // /user/createで行われるユーザー登録処理で使われるバリデーション
    @field:NotBlank(message = "ユーザー名は必須です")
    @field:Size(min = 1, max = 20, message = "1〜20文字で入力してください")
    val name: String,

    @field:NotBlank(message = "パスワードは必須です")
    @field:Size(min = 8, max = 20, message = "8〜20文字で入力してください")
    val password: String,

    @field:NotBlank(message = "メールアドレスは必須です")
    @field:Email(message = "正しいメールアドレス形式で入力してください")
    @field:Size(min = 1, max = 70, message = "1～70文字で入力してください")
    val email: String
)
