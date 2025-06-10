package com.example.backend.util

import io.jsonwebtoken.JwtException
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource
import org.springframework.stereotype.Component
import org.springframework.web.filter.OncePerRequestFilter
import jakarta.servlet.FilterChain
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse

/**
 * JWT認証用のカスタムフィルター
 * ・全リクエストでAuthorizationヘッダー内のJWTを検証し、認証状態にセットする
 * ・トークンが不正な場合は401エラーを返す
 */
@Component
class JwtAuthenticationFilter(
    private val jwtUtil: JwtUtil  // JWT操作用ユーティリティをDI
) : OncePerRequestFilter() {

    /**
     * リクエストごとに呼ばれる
     * @param request  HTTPリクエスト
     * @param response HTTPレスポンス
     * @param filterChain フィルターチェーン
     */
    override fun doFilterInternal(
        request: HttpServletRequest,
        response: HttpServletResponse,
        filterChain: FilterChain
    ) {
        // Authorizationヘッダーからトークンを抽出（"Bearer ..."形式のみ対応）
        val header = request.getHeader("Authorization")
        val token = if (header != null && header.startsWith("Bearer ")) {
            header.substring(7) // "Bearer "のあとだけ抜き出す
        } else {
            null
        }

        // トークンが存在すれば検証
        if (token != null) {
            try {
                // JWTからメールアドレスを取得
                val email = jwtUtil.getEmail(token)
                // 未認証状態かつメールアドレスが取得できたら
                if (email != null && SecurityContextHolder.getContext().authentication == null) {
                    // Spring Securityに認証情報をセット
                    val auth = UsernamePasswordAuthenticationToken(email, null, emptyList())
                    auth.details = WebAuthenticationDetailsSource().buildDetails(request)
                    SecurityContextHolder.getContext().authentication = auth
                }
            } catch (e: JwtException) {
                // トークンが不正な場合は401エラーを返して処理中断
                response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "JWTトークンが不正です")
                return
            }
        }
        // チェーンの次のフィルターへ処理を進める
        filterChain.doFilter(request, response)
    }
}
