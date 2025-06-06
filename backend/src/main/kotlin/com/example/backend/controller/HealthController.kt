package com.example.backend.controller

import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import javax.sql.DataSource

@RestController
class HealthController(
    private val dataSource: DataSource
) {
    @GetMapping("/health")
    fun dbHealthCheck(): String {
        return try {
            dataSource.connection.use { conn ->
                val isValid = conn.isValid(2) // タイムアウト2秒
                if (isValid) "Spring BootからDBへの接続OK" else "NG"
            }
        } catch (e: Exception) {
            "NG: ${e.message}"
        }
    }
}
