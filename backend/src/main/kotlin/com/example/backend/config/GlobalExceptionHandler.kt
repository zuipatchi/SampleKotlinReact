package com.example.backend.config

import com.example.backend.exception.TaskNotFoundException
import org.slf4j.LoggerFactory
import org.springframework.dao.DataIntegrityViolationException
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice
import org.springframework.orm.ObjectOptimisticLockingFailureException

data class ErrorResponse(val message: String)

/**
 * エラーを一元的に管理
 * - メールアドレスの重複時エラー
 * - 楽観ロックエラー
 * - 予期しないエラー
 * - タスク未検出エラー
 */
@RestControllerAdvice
class GlobalExceptionHandler {

    private val logger = LoggerFactory.getLogger(GlobalExceptionHandler::class.java)

    @ExceptionHandler(DataIntegrityViolationException::class)
    fun handleDuplicate(e: DataIntegrityViolationException): ResponseEntity<ErrorResponse> {
        logger.error("一意制約違反", e)
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(ErrorResponse("そのメールアドレスは既に登録されています"))
    }

    @ExceptionHandler(ObjectOptimisticLockingFailureException::class)
    fun handleOptimisticLock(e: ObjectOptimisticLockingFailureException): ResponseEntity<ErrorResponse> {
        logger.warn("楽観ロックエラー", e)
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(ErrorResponse("他のユーザーが先に更新しています。再読み込みしてください"))
    }

    @ExceptionHandler(TaskNotFoundException::class)
    fun handleTaskNotFound(e: TaskNotFoundException): ResponseEntity<ErrorResponse> {
        logger.warn("タスク未検出", e)
        return ResponseEntity
            .status(HttpStatus.NOT_FOUND)
            .body(ErrorResponse(e.message ?: "タスクが見つかりませんでした"))
    }

    @ExceptionHandler(Exception::class)
    fun handleAll(e: Exception): ResponseEntity<ErrorResponse> {
        logger.error("予期しないエラー", e)
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(ErrorResponse("予期しないエラーが発生しました"))
    }
}
