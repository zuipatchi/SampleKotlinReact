package com.example.backend.service

import com.example.backend.model.User
import com.example.backend.dto.UserRegisterRequest
import com.example.backend.dto.UserLoginRequest
import com.example.backend.dto.UserResponse
import com.example.backend.repository.UserRepository
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.stereotype.Service

// ユーザーに関する処理を行うサービス
@Service
class UserService(
    private val userRepository: UserRepository,
    private val passwordEncoder: BCryptPasswordEncoder
) {
    /**
     * ユーザー登録処理
     * @param req バリデーションを通ったユーザー登録リクエスト
     * @return UserResponse DTO （ID, 名前, メールアドレス）
     */
    fun registerUser(req: UserRegisterRequest): UserResponse {
        // パスワードをハッシュ化
        val hashedPassword = passwordEncoder.encode(req.password)
        val user = User(name = req.name, password = hashedPassword, email = req.email)
        val saved = userRepository.save(user)
        return UserResponse(id = saved.id, name = saved.name, email = saved.email)
    }

    /**
     * ユーザーログイン処理
     * @param req バリデーションを通ったユーザーログインリクエスト
     * @return UserResponse DTO （ID, 名前, メールアドレス）
     */
    fun loginUser(req: UserLoginRequest): UserResponse? {
        val user = userRepository.findByEmail(req.email) ?: return null
        return if (passwordEncoder.matches(req.password, user.password)) {
            UserResponse(id = user.id, name = user.name, email = user.email)
        } else {
            null
        }
    }
}
