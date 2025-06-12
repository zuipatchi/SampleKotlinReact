package com.example.backend.service

import com.example.backend.model.Category
import com.example.backend.dto.CategoryResponse
import com.example.backend.repository.CategoryRepository
import org.springframework.stereotype.Service

// カテゴリーに関するビジネスロジックを提供するサービスクラス
@Service
class CategoryService(
    private val categoryRepository: CategoryRepository
) {
    /**
     * カテゴリーマスタから名前を全て取得
     */
    fun getCategory(): List<CategoryResponse> {
        val categories: List<Category> = categoryRepository.findAll()
        return categories.map {category -> CategoryResponse(id = category.id, name = category.name)}
    }
}