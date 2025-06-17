package com.example.backend.service

import com.example.backend.model.Task
import com.example.backend.model.TaskDetail
import com.example.backend.dto.TaskCreateRequest
import com.example.backend.dto.TaskUpdateRequest
import com.example.backend.dto.TaskResponse
import com.example.backend.dto.TaskDetailResponse
import com.example.backend.repository.TaskRepository
import com.example.backend.repository.TaskDetailRepository
import com.example.backend.repository.CategoryRepository
import com.example.backend.repository.StatusRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.format.DateTimeFormatter
import java.time.LocalDateTime
import org.springframework.orm.ObjectOptimisticLockingFailureException

// タスクに関するビジネスロジックを提供するサービスクラス
@Service
class TaskService(
    private val taskRepository: TaskRepository,
    private val taskDetailRepository: TaskDetailRepository,
    private val categoryRepository: CategoryRepository,
    private val statusRepository: StatusRepository
) {
    /**
     * 
     * 全てのタスクを取得。タスクの詳細情報は含まれない
     * 
     * @return タスク情報のリスト
     */
    fun getAllTasks(): List<TaskResponse> {
        val tasks = taskRepository.findAll()
        return tasks.map { task ->
            val category = task.category!!
            val status = task.status!!
            TaskResponse(
                id = task.id,
                name = task.name,
                categoryId = category!!.id,
                categoryName = category!!.name,
                statusId = status!!.id,
                statusName = status!!.name,
                version = task.version ?:0L
            )
        }
    }

    /**
     * 新しいタスクと、詳細タスクを登録する
     *
     * @param req タスク作成リクエストDTO
     * @return 登録されたタスク詳細のレスポンスDTO
     * @throws IllegalArgumentException カテゴリーが存在しない場合
     */
    @Transactional
    fun createTask(req: TaskCreateRequest): TaskDetailResponse {
        // カテゴリーが存在しない場合は例外を投げる
        val category = categoryRepository.findById(req.categoryId)
            .orElseThrow { IllegalArgumentException("カテゴリーが存在しません: ${req.categoryId}") }

        // ステータスが存在しない場合は例外を投げる
        val status = statusRepository.findById(req.statusId)
            .orElseThrow { IllegalArgumentException("ステータスが存在しません: ${req.statusId}") }

        // タスクを保存
        val task = Task(
            name = req.name,
            category = category,
            status = status
        )
        val savedTask = taskRepository.save(task)

        // タスク詳細の保存
        val task_detail = TaskDetail(
            task = savedTask,
            procedure = req.procedure,
            comment = req.comment
        )
        val savedTaskDetail = taskDetailRepository.save(task_detail)

        return TaskDetailResponse(
            id = savedTaskDetail.id,
            taskId = savedTask.id,
            name = savedTask.name, 
            categoryId = savedTask.category!!.id, 
            categoryName = savedTask.category!!.name,
            statusId = savedTask.status!!.id,
            statusName = savedTask.status!!.name,
            procedure = savedTaskDetail.procedure,
            comment = savedTaskDetail.comment,
            taskVersion = savedTask.version ?:0L,
            taskDetailVersion = savedTaskDetail.version ?:0L
        )
    }
    /**
     * タスクIDから詳細タスクを取得する
     */
    fun getTaskDetailByTaskId(taskId: Long): TaskDetailResponse {
        // タスクが見つからない場合は例外を投げる
        val task = taskRepository.findById(taskId)
            .orElseThrow { IllegalArgumentException("タスクが見つかりません: $taskId") }

        // タスク詳細が見つからない場合は例外を投げる
        val taskDetail = taskDetailRepository.findByTask(task)
            ?: throw IllegalArgumentException("タスク詳細が見つかりません: $taskId")

        return TaskDetailResponse(
            id = taskDetail.id,
            taskId = task.id,
            name = task.name,
            categoryId = task.category!!.id,
            categoryName = task.category!!.name,
            statusId = task.status!!.id,
            statusName = task.status!!.name,
            procedure = taskDetail.procedure,
            comment = taskDetail.comment,
            taskVersion = task.version,
            taskDetailVersion = taskDetail.version
        )
    }

    /**
     * タスクIDとタスクリクエストを元にタスクを編集する
     */
    @Transactional
    fun updateTask(taskId: Long, req: TaskUpdateRequest): TaskDetailResponse {
        // カテゴリーが見つからない場合は例外を投げる
        val category = categoryRepository.findById(req.categoryId)
            .orElseThrow { IllegalArgumentException("カテゴリーが見つかりません: ${req.categoryId}") }

        // ステータスが見つからない場合は例外を投げる
        val status = statusRepository.findById(req.statusId)
            .orElseThrow { IllegalArgumentException("ステータスが見つかりません: ${req.statusId}") }

        // 保存時にバージョン情報をチェックして古ければ楽観ロックのエラーを投げる
        val mergedTask = taskRepository.saveAndFlush(
            Task(id = taskId, name = req.name, category = category, status = status, version = req.taskVersion)
        )

        // 詳細タスクが見つからない場合は例外を投げる
        val existingDetail = taskDetailRepository.findByTask(mergedTask)
            ?: throw IllegalArgumentException("詳細タスクが見つかりません: $taskId")

        // 保存時にバージョン情報をチェックして古ければ楽観ロックのエラーを投げる
        val mergedDetail = taskDetailRepository.saveAndFlush(
            TaskDetail(
                id = existingDetail.id,
                task = mergedTask,
                procedure = req.procedure,
                comment = req.comment,
                version = req.taskDetailVersion
            )
        )

        return TaskDetailResponse(
            id = mergedDetail.id,
            taskId = mergedTask.id,
            name = mergedTask.name,
            categoryId = mergedTask.category!!.id,
            categoryName = mergedTask.category!!.name,
            statusId = mergedTask.status!!.id,
            statusName = mergedTask.status!!.name,
            procedure = mergedDetail.procedure,
            comment = mergedDetail.comment,
            taskVersion = mergedTask.version,
            taskDetailVersion = mergedDetail.version
        )
    }

    /**
     * タスクIDを元にタスクと詳細タスクを削除する
     */
    @Transactional
    fun deleteTask(taskId: Long) {
        // タスク詳細から先に削除する
        taskDetailRepository.deleteByTaskId(taskId)
        taskRepository.deleteById(taskId)
    }
}
