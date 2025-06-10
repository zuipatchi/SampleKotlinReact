package com.example.backend.config

import com.example.backend.util.JwtAuthenticationFilter
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.web.SecurityFilterChain
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import org.springframework.web.filter.CorsFilter
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter

/**
 * Spring Securityの全体設定クラス。
 * ・パスワードのハッシュ化に使うエンコーダーのBean登録
 * ・エンドポイントごとにアクセス制御を行う
 * ・CORSの設定でlocalhost:3000からの通信を許可
 */
@Configuration
class SecurityConfig(
    private val jwtAuthenticationFilter: JwtAuthenticationFilter
) {
    // パスワードハッシュ化用のエンコーダーをBeanに登録する
    @Bean
    fun passwordEncoder(): BCryptPasswordEncoder {
        return BCryptPasswordEncoder()
    }
    /**
     * /user/create と /user/login と /healthは未認証でもアクセス可能
     * フォームログインは使用しない。Next.JSで制御する
     * basic認証は使用しない
     * CSRF対策はオフで問題ない。ローカルストレージにJWTトークンを保存するため
     * 認証にはJWT認証を使用
     */
    @Bean
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        http
            .csrf { it.disable() }
            .cors { }
            .authorizeHttpRequests {
                it
                    .requestMatchers("/user/create").permitAll()
                    .requestMatchers("/user/login").permitAll()
                    .requestMatchers("/health").permitAll()
                    .anyRequest().authenticated()
            }
            .formLogin { it.disable() }
            .httpBasic { it.disable() }
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter::class.java)
        return http.build()
    }

    // localhost:3000からのアクセスを許可
    @Bean
    fun corsFilter(): CorsFilter {
        val config = CorsConfiguration()
        config.allowedOrigins = listOf("http://localhost:3000")
        config.allowedMethods = listOf("GET", "POST", "PUT", "DELETE", "OPTIONS")
        config.allowedHeaders = listOf("*")
        config.allowCredentials = true

        val source = UrlBasedCorsConfigurationSource()
        source.registerCorsConfiguration("/**", config)
        return CorsFilter(source)
    }
}
