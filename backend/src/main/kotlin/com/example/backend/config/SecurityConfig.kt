package com.example.backend.config

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.web.SecurityFilterChain
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import org.springframework.web.filter.CorsFilter

/**
 * Spring Securityの全体設定クラス。
 * ・パスワードのハッシュ化に使うエンコーダーのBean登録
 * ・エンドポイントごとのアクセス制御
 *  CORSの設定でlocalhost:3000からの通信を許可
 */
@Configuration
class SecurityConfig {
    // パスワードハッシュ化用のエンコーダーをBean登録する
    @Bean
    fun passwordEncoder(): BCryptPasswordEncoder {
        return BCryptPasswordEncoder()
    }
    /**
     * /user/create と /user/login と /healthは未認証でもアクセス可能
     * フォームログインは使用しない。Next.JSで制御する
     * basic認証は使用しない
     * CSRF対策は開発用にオフにしてある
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
