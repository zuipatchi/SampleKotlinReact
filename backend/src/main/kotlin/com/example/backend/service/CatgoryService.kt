package com.example.backend.service

import com.example.backend.model.Category
import com.example.backend.dto.CategoryResponse
import com.example.backend.repository.CategoryRepository
import org.springframework.stereotype.Service

// カテゴリーサービス
@Service
class CategoryService(
    private val categoryRepository: CategoryRepository
) {
    /**
     * カテゴリーマスタから名前を全て取得
     */
    fun getCategory(): List<CategoryResponse> {
        val categories: List<Category> = categoryRepository.findAll()
        return categories.map {category -> CategoryResponse(name = category.name)}
    }
}