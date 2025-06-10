package com.example.backend.util

import io.jsonwebtoken.Jwts
import io.jsonwebtoken.SignatureAlgorithm
import io.jsonwebtoken.security.Keys
import org.springframework.stereotype.Component
import java.util.*
import org.springframework.beans.factory.annotation.Value

// JWTを管理するユーティリティ
@Component
class JwtUtil(
    @Value("\${jwt.secret}")
    secret: String
) {
    private val secretKey = Keys.hmacShaKeyFor(secret.toByteArray())
    private val EXPIRATION_TIME = 24 * 60 * 60 * 1000 // トークン有効期限：24時間

    // JWTの発行
    fun generateToken(email: String): String {
        val now = Date()
        val expiry = Date(now.time + EXPIRATION_TIME)
        return Jwts.builder()
            .setSubject(email)
            .setIssuedAt(now)
            .setExpiration(expiry)
            .signWith(secretKey)
            .compact()
    }

    // JWTからメールアドレスを取り出す
    fun getEmail(token: String): String? {
        return try {
            val jwt = Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
            jwt.payload.subject
        } catch (e: Exception) {
            null
        }
    }

}
