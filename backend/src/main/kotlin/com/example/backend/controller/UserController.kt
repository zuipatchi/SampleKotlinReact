package com.example.backend.controller

import com.example.backend.model.User
import com.example.backend.dto.UserRegisterRequest
import com.example.backend.dto.UserResponse
import com.example.backend.repository.UserRepository
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.http.HttpStatus
import jakarta.validation.Valid
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder

/**
 * ユーザー操作用のRESTコントローラー
 * ・新規ユーザー登録機能
 */
@RestController
@RequestMapping("/user")
class UserController(
    private val userRepository: UserRepository,
    private val passwordEncoder: BCryptPasswordEncoder
) {
    /**
     * 新規ユーザー登録エンドポイント
     * @param req バリデーション付きのユーザー登録リクエスト
     * @return 作成したUserResponseエンティティを返却（HTTP 201）
     */
    @PostMapping("/create")
    @ResponseStatus(HttpStatus.CREATED)
    fun createUser(@RequestBody @Valid req: UserRegisterRequest): ResponseEntity<User> {
        val hashedPassword = passwordEncoder.encode(req.password)
        val user = User(name = req.name, password = hashedPassword, email = req.email)
        val saved = userRepository.save(user)
        val res = UserResponse(name = saved.name, email = saved.email)
        return ResponseEntity.ok(saved)
    }
}
