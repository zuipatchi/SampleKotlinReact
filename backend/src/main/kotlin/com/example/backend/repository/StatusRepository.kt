package com.example.backend.repository

import com.example.backend.model.Status
import org.springframework.data.jpa.repository.JpaRepository

// SQLを実行するステータスリポジトリ
interface StatusRepository : JpaRepository<Status, Long> {

}