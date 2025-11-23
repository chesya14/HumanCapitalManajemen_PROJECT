package org.example.hcm

import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.plugins.contentnegotiation.*
import io.ktor.serialization.kotlinx.json.*
import io.ktor.server.routing.*
import org.example.hcm.routes.hcmRoutes

fun main() {
    embeddedServer(Netty, port = 8080, host = "localhost") {
        install(ContentNegotiation) {
            json()
        }

        routing {
            // Semua endpoint API HCM dikelompokkan di sini
            hcmRoutes()
        }
    }.start(wait = true)
}
