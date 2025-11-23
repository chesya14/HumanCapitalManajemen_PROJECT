package org.example.hcm.routes

import kotlinx.serialization.Serializable
import io.ktor.server.application.*
import io.ktor.server.response.*
import io.ktor.server.request.*
import io.ktor.server.routing.*
import io.ktor.http.*
import org.example.hcm.model.enums.*
import org.example.hcm.layanan.LayananHCM

@Serializable
data class KaryawanRequest(
    val nama: String,
    val email: String,
    val jabatan: String,
    val departemen: String
)

@Serializable
data class CutiRequest(
    val idKaryawan: String,
    val jenisCuti: JenisCuti,
    val tanggalMulai: String,
    val tanggalSelesai: String,
    val alasan: String
)

val layanan = LayananHCM()

fun Route.hcmRoutes() {

    post("/karyawan") {
        val req = call.receive<KaryawanRequest>()
        val karyawan = layanan.daftarkanKaryawan(req.nama, req.email, req.jabatan, req.departemen)
        call.respond(HttpStatusCode.Created, karyawan)
    }

    get("/karyawan") {
        call.respond(HttpStatusCode.OK, layanan.lihatSemuaKaryawan())
    }

    get("/karyawan/{id}") {
        val id = call.parameters["id"]
        val karyawan = layanan.lihatKaryawan(id ?: "")
        if (karyawan == null) call.respond(HttpStatusCode.NotFound, mapOf("error" to "Karyawan tidak ditemukan"))
        else call.respond(HttpStatusCode.OK, karyawan)
    }

    post("/cuti/ajukan") {
        try {
            val req = call.receive<CutiRequest>()
            val karyawan = layanan.lihatKaryawan(req.idKaryawan)
            if (karyawan == null) {
                call.respond(HttpStatusCode.NotFound, mapOf("error" to "Karyawan tidak ditemukan"))
                return@post
            }
            val permohonan = layanan.ajukanCuti(req.idKaryawan, req.jenisCuti, req.tanggalMulai, req.tanggalSelesai, req.alasan)
            call.respond(HttpStatusCode.Created, permohonan)
        } catch (e: Exception) {
            call.respond(HttpStatusCode.BadRequest, mapOf("error" to e.message))
        }
    }

    get("/cuti/riwayat/{id}") {
        val id = call.parameters["id"]
        val karyawan = layanan.lihatKaryawan(id ?: "")
        if (karyawan == null) call.respond(HttpStatusCode.NotFound, mapOf("error" to "Karyawan tidak ditemukan"))
        else call.respond(HttpStatusCode.OK, layanan.riwayatCuti(karyawan))
    }

    get("/") {
        call.respondText("Backend HCM Running!", ContentType.Text.Plain)
    }
}