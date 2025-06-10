package com.example.backend.controller

import com.example.backend.dto.UserRegisterRequest
import com.example.backend.dto.UserLoginRequest
import com.example.backend.dto.UserResponse
import com.example.backend.service.UserService
import com.example.backend.util.JwtUtil
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.http.HttpStatus
import jakarta.validation.Valid

/**
 * ユーザー情報操作用のRESTコントローラー
 * ・新規ユーザー登録機能
 * ・ログイン機能
 */
@RestController
@RequestMapping("/user")
class UserController(
    private val userService: UserService,
    private val jwtUtil: JwtUtil
) {
    /**
     * 新規ユーザー登録エンドポイント
     * @param req バリデーションを通ったユーザー登録リクエスト
     * @return 作成したUserResponse DTOを返却（HTTP 201）
     */
    @PostMapping("/create")
    @ResponseStatus(HttpStatus.CREATED)
    fun createUser(@RequestBody @Valid req: UserRegisterRequest): ResponseEntity<UserResponse> {
        val res = userService.registerUser(req)
        return ResponseEntity.status(HttpStatus.CREATED).body(res)
    }

    /**
     * ログインエンドポイント
     * @param req ユーザーログインリクエスト
     * @return 作成済のUserResponse DTO（HTTP 201）またはUNAUTHORIZEDを返却
     */
    @PostMapping("/login")
    fun login(@RequestBody @Valid req: UserLoginRequest): ResponseEntity<Any> {
        val res = userService.loginUser(req)
        return if (res != null) {
            val token = jwtUtil.generateToken(res.email)
            ResponseEntity.ok(mapOf("token" to token))
        } else {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(mapOf("message" to "メールアドレスまたはパスワードが間違っています"))
        }
    }
    /**
     * ユーザーネームを取得するエンドポイント
     * @param authorization JWTトークン
     * @return 作成済のUserResponse DTO（HTTP 201 またはNot Found
     */
    @GetMapping("/name")
    fun getUsername(@RequestHeader("Authorization") authorization: String): ResponseEntity<UserResponse> {
        val token = authorization.removePrefix("Bearer ").trim()
        // JWTトークンからメールアドレスを取り出す
        val email = try {
            jwtUtil.getEmail(token)
        } catch (e: Exception) {
            null
        }
        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build()
        }
        // メールアドレスを条件に使ってユーザーネームを取得する
        val userResponse = userService.getUsernameByEmail(email)
        return if (userResponse != null) {
            ResponseEntity.ok(userResponse)
        } else {
            ResponseEntity.notFound().build()
        }
    }

}
