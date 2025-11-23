package org.example.hcm.kebijakan

import org.example.hcm.model.PermohonanCuti
import org.example.hcm.model.enums.JenisCuti

class KebijakanCutiSakit : KebijakanCuti(30, false) {
    override fun validasiPermohonan(request: PermohonanCuti): Boolean {
        return request.jenisCuti == JenisCuti.SAKIT
    }

    override fun hitungPotongan(hari: Int): Int = 0
}

