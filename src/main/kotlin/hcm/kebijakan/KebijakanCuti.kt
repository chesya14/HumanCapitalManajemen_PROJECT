package org.example.hcm.kebijakan

import org.example.hcm.model.PermohonanCuti

abstract class KebijakanCuti {
    abstract fun hitungLamaCuti(permohonan: PermohonanCuti): Int
}
