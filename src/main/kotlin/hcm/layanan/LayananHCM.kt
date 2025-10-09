package org.example.hcm.layanan

import org.example.hcm.enums.JenisCuti
import org.example.hcm.model.Karyawan
import org.example.hcm.model.PermohonanCuti
import org.example.hcm.model.SaldoCuti
import java.util.*

class LayananHCM {
    private val daftarKaryawan = mutableListOf<Karyawan>()
    private val daftarPermohonan = mutableListOf<PermohonanCuti>()
    private val saldoCutiMap = mutableMapOf<String, SaldoCuti>()

    fun daftarkanKaryawan(nama: String, email: String, jabatan: String): Karyawan {
        val id = "EMP" + (daftarKaryawan.size + 1).toString().padStart(3, '0')
        val karyawan = Karyawan(id, nama, email, jabatan)
        daftarKaryawan.add(karyawan)
        saldoCutiMap[id] = SaldoCuti()
        return karyawan
    }

    fun lihatSemuaKaryawan(): List<Karyawan> = daftarKaryawan

    fun ajukanCuti(
        idKaryawan: String,
        jenis: JenisCuti,
        mulai: String,
        selesai: String,
        alasan: String
    ): PermohonanCuti {
        val id = "CUTI-" + UUID.randomUUID().toString().take(6).uppercase()
        val permohonan = PermohonanCuti(id, idKaryawan, jenis, mulai, selesai, alasan)
        daftarPermohonan.add(permohonan)
        return permohonan
    }

    fun lihatSemuaPermohonan(): List<PermohonanCuti> = daftarPermohonan

    fun setujuiCuti(idPermohonan: String) {
        val permohonan = daftarPermohonan.find { it.id == idPermohonan }
        permohonan?.let {
            it.status = "DISETUJUI"
            saldoCutiMap[it.idKaryawan]?.kurangi(it.jenisCuti.durasiDefault)
        }
    }

    fun tolakCuti(idPermohonan: String, alasan: String) {
        val permohonan = daftarPermohonan.find { it.id == idPermohonan }
        permohonan?.let {
            it.status = "DITOLAK"
            it.catatan = alasan
        }
    }

    fun hitungSaldoCuti(idKaryawan: String): SaldoCuti {
        return saldoCutiMap[idKaryawan] ?: SaldoCuti()
    }
}
