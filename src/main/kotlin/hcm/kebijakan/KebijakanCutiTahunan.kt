package org.example.hcm.kebijakan

import org.example.hcm.model.PermohonanCuti

class KebijakanCutiTahunan : KebijakanCuti() {
    override fun hitungLamaCuti(permohonan: PermohonanCuti): Int {
        return 3 // misal default 3 hari untuk cuti tahunan
    }
}
