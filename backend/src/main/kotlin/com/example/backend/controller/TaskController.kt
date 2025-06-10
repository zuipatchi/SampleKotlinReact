package com.example.backend.controller

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.http.HttpStatus

/**
 * タスクを管理するRESTコントローラー
 */
@RestController
@RequestMapping("/task")
class TaskController(

) {
    /**
     * 自分が作成した全てのタスクを取得するエンドポイント
     */
    @GetMapping("/get-list")
    fun getTasks(): ResponseEntity<String> {
        // TODO: DBからタスクを取得する
        return ResponseEntity.ok("ok")
    }
}