package org.example.hcm.model.enums
import kotlinx.serialization.Serializable

@Serializable
enum class StatusCuti {
    MENUNGGU,
    DISETUJUI,
    DITOLAK
}