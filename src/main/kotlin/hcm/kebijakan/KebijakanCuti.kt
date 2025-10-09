package org.example.hcm.kebijakan

import org.example.hcm.model.PermohonanCuti

abstract class KebijakanCuti(
    protected val maksHariPerPermintaan: Int,
    protected val perluPersetujuan: Boolean
) {
    abstract fun validasiPermohonan(request: PermohonanCuti): Boolean
    abstract fun hitungPotongan(hari: Int): Int
}
