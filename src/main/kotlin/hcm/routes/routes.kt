package org.example.hcm.routes

import io.ktor.server.application.*
import io.ktor.server.response.*
import io.ktor.server.request.*
import io.ktor.server.routing.*
import io.ktor.http.*
import org.example.hcm.model.enums.*
import org.example.hcm.layanan.LayananHCM

// Request sederhana biar JSON-nya mudah dikirim
data class KaryawanRequest(val nama: String, val email: String, val jabatan: String, val departemen: String)
data class CutiRequest(val idKaryawan: String, val jenisCuti: JenisCuti, val tanggalMulai: String, val tanggalSelesai: String, val alasan: String)

val layanan = LayananHCM() // simpan di luar supaya datanya persist antar request

fun Route.hcmRoutes() {

    // ====== Karyawan ======
    route("/karyawan") {
        // GET semua karyawan
        get {
            call.respond(layanan.lihatSemuaKaryawan())
        }

        // POST tambah karyawan baru
        post {
            try {
                val data = call.receive<KaryawanRequest>()
                val karyawanBaru = layanan.daftarkanKaryawan(
                    data.nama,
                    data.email,
                    data.jabatan,
                    data.departemen
                )
                call.respond(mapOf("status" to "berhasil", "karyawan" to karyawanBaru))
            } catch (e: Exception) {
                call.respond(HttpStatusCode.BadRequest, mapOf("error" to "Format data tidak valid: ${e.message}"))
            }
        }
    }

    // ====== Cuti ======
    route("/cuti") {
        // POST ajukan cuti
        post("/ajukan") {
            try {
                val req = call.receive<CutiRequest>()

                val karyawan = layanan.lihatKaryawan(req.idKaryawan)
                if (karyawan == null) {
                    call.respond(HttpStatusCode.NotFound, mapOf("error" to "Karyawan tidak ditemukan"))
                    return@post
                }

                val hasil = layanan.ajukanCuti(
                    idKaryawan = req.idKaryawan,
                    jenis = req.jenisCuti,
                    mulai = req.tanggalMulai,
                    selesai = req.tanggalSelesai,
                    alasan = req.alasan
                )
                call.respond(HttpStatusCode.OK, hasil)

            } catch (e: Exception) {
                call.respond(HttpStatusCode.BadRequest, mapOf("error" to "Data tidak valid: ${e.message}"))
            }
        }

        // GET riwayat cuti
        get("/riwayat/{id}") {
            val id = call.parameters["id"]
            if (id == null) {
                call.respond(HttpStatusCode.BadRequest, mapOf("error" to "ID karyawan harus diisi"))
                return@get
            }

            val karyawan = layanan.lihatKaryawan(id)
            if (karyawan == null) {
                call.respond(HttpStatusCode.NotFound, mapOf("error" to "Karyawan dengan ID $id tidak ditemukan"))
                return@get
            }

            call.respond(HttpStatusCode.OK, layanan.riwayatCuti(karyawan))
        }
    }
}
