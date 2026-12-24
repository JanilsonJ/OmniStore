package com.omnistore

import android.content.Context
import androidx.appcompat.app.AppCompatDelegate

/**
 * O tema escolhido no app só chega ao nativo quando o JavaScript roda. Guardado
 * aqui e reaplicado na abertura seguinte, o fundo da janela já nasce certo. A
 * tela de abertura do Android 12 em diante continua seguindo o sistema.
 */
object NightModeMemory {
  private const val FILE = "appearance"
  private const val KEY = "nightMode"

  fun save(context: Context) {
    preferences(context).edit().putInt(KEY, AppCompatDelegate.getDefaultNightMode()).apply()
  }

  fun restore(context: Context) {
    val mode = preferences(context).getInt(KEY, AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM)
    AppCompatDelegate.setDefaultNightMode(mode)
  }

  private fun preferences(context: Context) =
      context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
}
