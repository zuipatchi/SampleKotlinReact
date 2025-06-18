package com.example.backend.exception

/**
 * サービス層で「タスクが見つからない」ことを表す例外
 */
class TaskNotFoundException(message: String) : RuntimeException(message)
