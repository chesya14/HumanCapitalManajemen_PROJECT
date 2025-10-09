package org.example.hcm.model

class SaldoCuti(
    private var totalHari: Int = 12
) {
    fun kurangi(hari: Int) {
        totalHari -= hari
        if (totalHari < 0) totalHari = 0
    }

    fun getHariTersisa(): Int = totalHari
}
