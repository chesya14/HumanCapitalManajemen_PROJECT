package org.example.hcm.kebijakan

import org.example.hcm.model.PermohonanCuti

class KebijakanCutiSakit : KebijakanCuti() {
    override fun hitungLamaCuti(permohonan: PermohonanCuti): Int {
        return 2 // default 2 hari untuk cuti sakit
    }
}
