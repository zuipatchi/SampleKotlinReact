package com.example.backend.controller

import com.example.backend.dto.TaskCreateRequest
import com.example.backend.dto.TaskUpdateRequest
import com.example.backend.dto.TaskResponse
import com.example.backend.dto.TaskDetailResponse
import com.example.backend.service.TaskService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.http.HttpStatus
import jakarta.validation.Valid

/**
 * タスクを管理するRESTコントローラー
 */
@RestController
@RequestMapping("/task")
class TaskController(
    private val taskService: TaskService
) {
    /**
     * た全てのタスクを取得するエンドポイント
     * 
     * @return 登録されている全タスクのリスト
     */
    @GetMapping("/get")
    fun getTasks(): ResponseEntity<List<TaskResponse>> {
        val tasks = taskService.getAllTasks()
        return ResponseEntity.ok(tasks)
    }

    /**
     * タスクを作成するエンドポイント
     * 
     * @param req タスク作成リクエスト（リクエストボディ）
     * @return 作成されたタスクの詳細
     */
    @PostMapping("/create")
    fun createTask(@RequestBody @Valid req: TaskCreateRequest): ResponseEntity<TaskDetailResponse> {
        val taskDetail = taskService.createTask(req)
        return ResponseEntity.ok(taskDetail)
    }

    /**
     * 指定したタスクの詳細情報を取得するエンドポイント
     * @param taskId trn_taskのIDカラム
     * @return 該当するタスクの詳細
     */
    @GetMapping("/detail/{taskId}")
    fun getTaskDetail(@PathVariable taskId: Long): ResponseEntity<TaskDetailResponse> {
        val detail = taskService.getTaskDetailByTaskId(taskId)
        return ResponseEntity.ok(detail)
    }

    /**
     * タスクを編集するエンドポイント
     * @param req タスク更新リクエスト（リクエストボディ）
     * @return 編集されたタスクの詳細
     */
    @PutMapping("/update/{taskId}")
    fun updateTask(
        @PathVariable taskId: Long,
        @RequestBody @Valid req: TaskUpdateRequest
    ): ResponseEntity<TaskDetailResponse> {
        val updated = taskService.updateTask(taskId, req)
        return ResponseEntity.ok(updated)
    }
    
    /**
     * タスクを削除するエンドポイント
     * @param taskId trn_taskのIDカラム
     * @return noContent 
     */
    @DeleteMapping("/delete/{taskId}")
    fun deleteTask(@PathVariable taskId: Long): ResponseEntity<Void> {
        taskService.deleteTask(taskId)
        return ResponseEntity.noContent().build()
    }
}