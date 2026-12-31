package me.nykon.rhumb

import android.graphics.Color
import android.graphics.drawable.ColorDrawable
import android.os.Build
import android.os.Bundle
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebView
import androidx.activity.enableEdgeToEdge
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat

class MainActivity : TauriActivity() {
  private var page: WebView? = null
  @Volatile private var topInset = 0f
  private var splash: SplashView? = null

  private val content: View
    get() = findViewById(android.R.id.content)

  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    super.onCreate(savedInstanceState)

    val themed = launchThemed()
    window.setBackgroundDrawable(ColorDrawable(themed.getColor(R.color.splash_background)))
    val cover = SplashView(themed)
    splash = cover
    (window.decorView as ViewGroup).addView(cover)

    if (Build.VERSION.SDK_INT >= 31) {
      splashScreen.setOnExitAnimationListener { system ->
        system.remove()
        cover.reveal()
      }
    }

    ViewCompat.setOnApplyWindowInsetsListener(content) { view, insets ->
      val bars = insets.getInsets(
        WindowInsetsCompat.Type.systemBars() or
          WindowInsetsCompat.Type.displayCutout() or
          WindowInsetsCompat.Type.ime()
      )

      view.setPadding(bars.left, 0, bars.right, bars.bottom)

      topInset = bars.top / resources.displayMetrics.density

      page?.evaluateJavascript("window.dispatchEvent(new Event('rhumbinsets'))", null)
      WindowInsetsCompat.CONSUMED
    }
  }

  override fun onWebViewCreate(webView: WebView) {
    page = webView
    webView.addJavascriptInterface(Bridge(), "RhumbAndroid")
  }

  private inner class Bridge {
    @JavascriptInterface
    fun ready() = runOnUiThread {
      splash?.open()
      splash = null
    }

    @JavascriptInterface
    fun topInset(): Float = this@MainActivity.topInset

    @JavascriptInterface
    fun setDark(dark: Boolean) = runOnUiThread {
      content.setBackgroundColor(Color.parseColor(if (dark) "#09090b" else "#ffffff"))

      WindowCompat.getInsetsController(window, content).run {
        isAppearanceLightStatusBars = !dark
        isAppearanceLightNavigationBars = !dark
      }
    }

    @JavascriptInterface
    fun setTheme(theme: String) = runOnUiThread { saveLaunchTheme(theme) }

    @JavascriptInterface
    fun setImmersive(immersive: Boolean) = runOnUiThread {
      WindowCompat.getInsetsController(window, content).run {
        systemBarsBehavior =
          WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE

        if (immersive) {
          hide(WindowInsetsCompat.Type.systemBars())
        } else {
          show(WindowInsetsCompat.Type.systemBars())
        }
      }
    }
  }
}
