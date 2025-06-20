package com.example.backend.controller

import com.example.backend.dto.TaskCreateRequest
import com.example.backend.dto.TaskUpdateRequest
import com.example.backend.dto.TaskResponse
import com.example.backend.dto.TaskDetailResponse
import com.example.backend.dto.TaskNameUpdateRequest
import com.example.backend.dto.TaskCreateBulkRequest
import com.example.backend.dto.StatusUpdateRequest
import com.example.backend.service.TaskService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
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
     * 全てのタスクを取得するエンドポイント
     */
    @GetMapping("/get")
    fun getTasks(): ResponseEntity<List<TaskResponse>> =
        ResponseEntity.ok(taskService.getAllTasks())

    /**
     * タスクを作成するエンドポイント
     */
    @PostMapping("/create")
    fun createTask(@RequestBody @Valid req: TaskCreateRequest): ResponseEntity<TaskDetailResponse> =
        ResponseEntity.ok(taskService.createTask(req))

    // CSVファイルを読み込んで取得した複数のタスクを作成するエンドポイント
    @PostMapping("/create/bulk")
    fun bulkCreateTask(@RequestBody @Valid req: TaskCreateBulkRequest):ResponseEntity<Void> {
        taskService.bulkCreateTask(req)
        return ResponseEntity.ok().build()
    }

    /**
     * 指定したタスクの詳細情報を取得するエンドポイント
     */
    @GetMapping("/detail/{taskId}")
    fun getTaskDetail(@PathVariable taskId: Long): ResponseEntity<TaskDetailResponse> =
        ResponseEntity.ok(taskService.getTaskDetailByTaskId(taskId))

    /**
     * タスクを編集するエンドポイント
     */
    @PutMapping("/update/{taskId}")
    fun updateTask(
        @PathVariable taskId: Long,
        @RequestBody @Valid req: TaskUpdateRequest
    ): ResponseEntity<Void> {
        taskService.updateTask(taskId, req)
        return ResponseEntity.ok().build()
    }
    /**
     * タスクのステータスを一括変更するエンドポイント
     */
    @PutMapping("/update/status")
    fun updateStatus(@RequestBody @Valid req: StatusUpdateRequest): ResponseEntity<Void> {
        taskService.updateStatus(req)
        return ResponseEntity.noContent().build()
    }

    /**
     * タスクの名前のみを一括変更するエンドポイント
     */
    @PutMapping("/update/name")
    fun updateName(@RequestBody @Valid req: TaskNameUpdateRequest): ResponseEntity<Void> {
        taskService.updateNames(req)
        return ResponseEntity.noContent().build()
    }

    /**
     * タスクを削除するエンドポイント
     */
    @DeleteMapping("/delete/{taskId}")
    fun deleteTask(@PathVariable taskId: Long): ResponseEntity<Void> {
        taskService.deleteTask(taskId)
        return ResponseEntity.noContent().build()
    }
}
