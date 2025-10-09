package org.example.hcm.kebijakan

import org.example.hcm.model.PermohonanCuti

class KebijakanCutiTahunan : KebijakanCuti(12, true) {
    override fun validasiPermohonan(request: PermohonanCuti): Boolean {
        return request.hitungJumlahHari() <= maksHariPerPermintaan
    }

    override fun hitungPotongan(hari: Int): Int = hari
}
