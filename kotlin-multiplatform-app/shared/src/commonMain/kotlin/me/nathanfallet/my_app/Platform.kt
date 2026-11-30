package me.nathanfallet.my_app

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform