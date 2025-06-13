package com.example.backend.service

import com.example.backend.model.Task
import com.example.backend.model.TaskDetail
import com.example.backend.dto.TaskCreateRequest
import com.example.backend.dto.TaskResponse
import com.example.backend.dto.TaskDetailResponse
import com.example.backend.repository.TaskRepository
import com.example.backend.repository.TaskDetailRepository
import com.example.backend.repository.CategoryRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

// タスクに関するビジネスロジックを提供するサービスクラス
@Service
class TaskService(
    private val taskRepository: TaskRepository,
    private val taskDetailRepository: TaskDetailRepository,
    private val categoryRepository: CategoryRepository
) {
    /**
     * 
     * 全てのタスクを取得
     * 
     * @return タスク情報のリスト
     */
    fun getAllTasks(): List<TaskResponse> {
        val tasks = taskRepository.findAll()
        return tasks.map { task ->
            TaskResponse(
                id = task.id,
                name = task.name,
                categoryId = task.category!!.id,
                categoryName = task.category.name
            )
        }
    }

    /**
     * 新しいタスクと、その詳細を登録する
     *
     * @param req タスク作成リクエストDTO
     * @return 登録されたタスク詳細のレスポンスDTO
     * @throws IllegalArgumentException カテゴリーが存在しない場合
     */
    @Transactional
    fun createTask(req: TaskCreateRequest): TaskDetailResponse {
        // カテゴリーが存在しない場合は例外を投げる
        val category = categoryRepository.findById(req.categoryId)
            .orElseThrow { IllegalArgumentException("Category not found: ${req.categoryId}") }

        // タスクを保存
        val task = Task(
            name = req.name,
            category = category
        )
        val savedTask = taskRepository.save(task)

        // タスク詳細の保存
        val task_detail = TaskDetail(
            task = savedTask,
            procedure = req.procedure,
            comment = req.comment
        )
        val savedTaskDetail = taskDetailRepository.save(task_detail)

        // レスポンス生成
        return TaskDetailResponse(
            id = savedTaskDetail.id,
            taskId = savedTask.id,
            name = savedTask.name, 
            categoryId = savedTask.category!!.id, 
            categoryName = savedTask.category!!.name,
            procedure = savedTaskDetail.procedure,
            comment = savedTaskDetail.comment
        )
    }
    /**
     * タスクIDから詳細を取得する
     */
    fun getTaskDetailByTaskId(taskId: Long): TaskDetailResponse {
        val task = taskRepository.findById(taskId)
            .orElseThrow { IllegalArgumentException("Task not found: $taskId") }

        val taskDetail = taskDetailRepository.findByTask(task)
            ?: throw IllegalArgumentException("TaskDetail not found for TaskId: $taskId")

        return TaskDetailResponse(
            id = taskDetail.id,
            taskId = task.id,
            name = task.name,
            categoryId = task.category!!.id,
            categoryName = task.category!!.name,
            procedure = taskDetail.procedure,
            comment = taskDetail.comment
        )
    }
}
