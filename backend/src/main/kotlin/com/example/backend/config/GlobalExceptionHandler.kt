package com.example.backend.config

import org.slf4j.LoggerFactory
import org.springframework.dao.DataIntegrityViolationException
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice

data class ErrorResponse(val message: String)

/**
 * エラーを一元的に管理
 * メールアドレスの重複時エラー
 * 予期しないエラー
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

    @ExceptionHandler(Exception::class)
    fun handleAll(e: Exception): ResponseEntity<ErrorResponse> {
        logger.error("予期しないエラー", e)
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(ErrorResponse("予期しないエラーが発生しました"))
    }
}
