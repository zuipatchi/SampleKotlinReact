package com.example.backend.repository

import com.example.backend.model.Category
import org.springframework.data.jpa.repository.JpaRepository

// SQLを実行するカテゴリーリポジトリ
interface CategoryRepository : JpaRepository<Category, Long> {

}