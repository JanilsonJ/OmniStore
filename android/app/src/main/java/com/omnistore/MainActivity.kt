package com.omnistore

import android.content.res.Configuration
import android.os.Build
import android.os.Bundle
import android.view.WindowInsetsController
import androidx.core.view.WindowCompat
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.swmansion.rnscreens.fragment.restoration.RNScreensFragmentFactory

class MainActivity : ReactActivity() {

  /**
   * O react-native-screens não sabe restaurar os próprios fragments. Sem esta
   * fábrica, recriar a Activity (ex.: mudar o tamanho da fonte) derruba o app.
   */
  override fun onCreate(savedInstanceState: Bundle?) {
    supportFragmentManager.fragmentFactory = RNScreensFragmentFactory()
    super.onCreate(savedInstanceState)
  }

  /**
   * O React Native só escolhe a cor dos ícones da barra de navegação ao criar a
   * janela. Como a Activity trata `uiMode` sozinha, a troca de tema com o app
   * aberto precisa repetir a escolha.
   */
  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    // Antes do Android 10 a barra tem fundo próprio, que não muda junto.
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      updateNavigationBarIcons()
    }
  }

  private fun updateNavigationBarIcons() {
    // `newConfig` traz o modo do sistema; o tema forçado no app está em `resources`.
    val night = resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK
    val light = night != Configuration.UI_MODE_NIGHT_YES
    WindowCompat.getInsetsController(window, window.decorView).isAppearanceLightNavigationBars = light
    // Depois que a API nova é usada, o sistema ignora a flag antiga que o AndroidX mexe.
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      val mask = WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
      window.insetsController?.setSystemBarsAppearance(if (light) mask else 0, mask)
    }
  }

  override fun onPause() {
    NightModeMemory.save(this)
    super.onPause()
  }

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "OmniStore"

  /**
   * Returns the instance of the [ReactActivityDelegate].
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)
}
