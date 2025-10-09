package org.example.hcm.repository

interface Repositori<T> {
    /**
     * Mencari entitas berdasarkan ID
     * @param id identifier unik entitas
     * @return entitas jika ditemukan, null jika tidak ada
     */
    fun cariById(id: String): T?

    /**
     * Mengambil semua entitas
     * @return List berisi semua entitas
     */
    fun cariSemua(): List<T>

    /**
     * Menyimpan entitas baru
     * @param entitas objek yang akan disimpan
     * @return entitas yang telah disimpan
     */
    fun simpan(entitas: T): T

    /**
     * Menghapus entitas berdasarkan ID
     * @param id identifier entitas yang akan dihapus
     * @return true jika berhasil, false jika tidak ditemukan
     */
    fun hapus(id: String): Boolean

    /**
     * Memperbarui entitas yang sudah ada
     * @param entitas objek dengan data terbaru
     * @return entitas yang diperbarui, atau null jika tidak ditemukan
     */
    fun perbarui(entitas: T): T?
}