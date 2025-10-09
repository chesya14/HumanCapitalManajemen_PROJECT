package org.example.hcm.repository

interface Repositori<T> {
    fun cariById(id: String): T?
    fun cariSemua(): List<T>
    fun simpan(entitas: T): T
    fun hapus(id: String): Boolean
}
