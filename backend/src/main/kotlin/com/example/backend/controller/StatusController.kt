package com.example.backend.controller

import com.example.backend.dto.StatusResponse
import com.example.backend.service.StatusService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.http.HttpStatus
import jakarta.validation.Valid

/**
 * タスクで使用するステータスを管理するRESTコントローラー
 */
@RestController
@RequestMapping("/status")
class StatusController(
    private val statusService: StatusService
) {
    // ステータスマスタから全ての名前を取得
    @GetMapping("/get")
    fun getStatuses(): List<StatusResponse> = statusService.getStatus()
}