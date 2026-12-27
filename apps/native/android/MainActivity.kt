package me.nykon.rhumb

import android.graphics.Color
import android.os.Bundle
import android.view.View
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

  private val content: View
    get() = findViewById(android.R.id.content)

  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    super.onCreate(savedInstanceState)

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
