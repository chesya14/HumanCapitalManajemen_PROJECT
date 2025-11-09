package org.example.hcm

import org.example.hcm.model.enums.JenisCuti
import org.example.hcm.model.enums.StatusCuti
import org.example.hcm.layanan.LayananHCM
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.Test

class LayananHCMTest {

    @Test
    fun `test daftarkan karyawan`() {
        val layanan = LayananHCM()
        val karyawan = layanan.daftarkanKaryawan("Ceca", "ceca@mail.com", "Staff", "HRD")

        assertEquals("Ceca", karyawan.nama)
        assertEquals("Staff", karyawan.jabatan)
        assertEquals("HRD", karyawan.departemen)
        assertNotNull(karyawan.id)
    }

    @Test
    fun `test ajukan cuti tahunan`() {
        val layanan = LayananHCM()
        val karyawan = layanan.daftarkanKaryawan("Ceca", "ceca@mail.com", "Staff", "HRD")

        val permohonan = layanan.ajukanCuti(
            idKaryawan = karyawan.id,
            jenis = JenisCuti.TAHUNAN,
            mulai = "2025-10-09",
            selesai = "2025-10-11",
            alasan = "Liburan"
        )

        assertEquals(StatusCuti.MENUNGGU, permohonan.status)
        assertEquals(JenisCuti.TAHUNAN, permohonan.jenisCuti)
    }

    @Test
    fun `test setujui cuti`() {
        val layanan = LayananHCM()
        val karyawan = layanan.daftarkanKaryawan("Ceca", "ceca@mail.com", "Staff", "HRD")
        val permohonan = layanan.ajukanCuti(
            idKaryawan = karyawan.id,
            jenis = JenisCuti.TAHUNAN,
            mulai = "2025-10-09",
            selesai = "2025-10-11",
            alasan = "Liburan"
        )

        layanan.setujuiCuti(permohonan.id)
        assertEquals(StatusCuti.DISETUJUI, permohonan.status)
    }

    @Test
    fun `test tolak cuti`() {
        val layanan = LayananHCM()
        val karyawan = layanan.daftarkanKaryawan("Ceca", "ceca@mail.com", "Staff", "HRD")
        val permohonan = layanan.ajukanCuti(
            idKaryawan = karyawan.id,
            jenis = JenisCuti.SAKIT,
            mulai = "2025-10-09",
            selesai = "2025-10-10",
            alasan = "Sakit kepala"
        )

        layanan.tolakCuti(permohonan.id, "Tidak ada surat dokter")
        assertEquals(StatusCuti.DITOLAK, permohonan.status)
    }
}
