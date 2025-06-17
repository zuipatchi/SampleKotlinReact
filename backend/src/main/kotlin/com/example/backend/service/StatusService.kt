package com.example.backend.service

import com.example.backend.model.Status
import com.example.backend.dto.StatusResponse
import com.example.backend.repository.StatusRepository
import org.springframework.stereotype.Service

// ステータスに関するビジネスロジックを提供するサービスクラス
@Service
class StatusService(
    private val statusRepository: StatusRepository
) {
    /**
     *  ステータスマスタから名前を全て取得
     */
    fun getStatus(): List<StatusResponse> {
        val statuses: List<Status> = statusRepository.findAll()
        return statuses.map {status -> StatusResponse(id = status.id, name = status.name)}
    }
}