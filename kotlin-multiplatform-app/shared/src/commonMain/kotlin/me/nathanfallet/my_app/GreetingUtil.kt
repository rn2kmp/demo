package me.nathanfallet.my_app

import dev.rn2kmp.annotations.ReactNativeFunction

@ReactNativeFunction
fun sayHello(to: String): String =
    "Hello, $to!"
