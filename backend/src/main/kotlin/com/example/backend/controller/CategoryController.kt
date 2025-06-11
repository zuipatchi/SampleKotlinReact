package com.example.backend.controller

import com.example.backend.dto.CategoryResponse
import com.example.backend.service.CategoryService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.http.HttpStatus
import jakarta.validation.Valid

/**
 * タスクで使用するカテゴリーを管理するRESTコントローラー
 */
@RestController
@RequestMapping("/category")
class CategoryController(
    private val categoryService: CategoryService
) {
    // カテゴリーマスタから全ての名前を取得
    @GetMapping("/get")
    fun getCategories(): List<CategoryResponse> = categoryService.getCategory()
}