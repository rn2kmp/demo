package me.nathanfallet.my_app

actual fun getPlatform(): Platform = object : Platform {
    override val name: String = "Web"
}
