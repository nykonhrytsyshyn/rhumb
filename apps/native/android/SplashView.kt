package me.nykon.rhumb

import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.animation.ValueAnimator
import android.app.UiModeManager
import android.content.Context
import android.content.res.Configuration
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.DashPathEffect
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.os.Build
import android.os.SystemClock
import android.view.View
import android.view.ViewGroup
import android.view.animation.PathInterpolator
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin

private fun Context.launchPreferences() =
  getSharedPreferences("launch", Context.MODE_PRIVATE)

/** Remembers the theme chosen in the app for the next launch. */
fun Context.saveLaunchTheme(theme: String) {
  launchPreferences().edit().putString("theme", theme).apply()

  // The system splash is drawn before the app runs: Android 12+ can be told
  if (Build.VERSION.SDK_INT >= 31) {
    getSystemService(UiModeManager::class.java).setApplicationNightMode(
      when (theme) {
        "dark" -> UiModeManager.MODE_NIGHT_YES
        "light" -> UiModeManager.MODE_NIGHT_NO
        else -> UiModeManager.MODE_NIGHT_AUTO
      }
    )
  }
}

/** Resources in the chosen theme rather than the system one. */
fun Context.launchThemed(): Context {
  val night = when (launchPreferences().getString("theme", null)) {
    "dark" -> Configuration.UI_MODE_NIGHT_YES
    "light" -> Configuration.UI_MODE_NIGHT_NO
    else -> return this
  }
  val config = Configuration(resources.configuration)
  config.uiMode = (config.uiMode and Configuration.UI_MODE_NIGHT_MASK.inv()) or night

  return createConfigurationContext(config)
}

/**
 * Covers the web view while it loads: the dashed wheel of the landing page
 * turns behind the rose of the system splash, then an iris opens onto the app.
 */
class SplashView(context: Context) : View(context) {
  private val rose = BitmapFactory.decodeResource(resources, R.drawable.splash_rose)
  private val rosePaint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
  private val backdrop = Paint(Paint.ANTI_ALIAS_FLAG).apply {
    color = context.getColor(R.color.splash_background)
  }
  private val cover = Path()
  private val bounds = RectF()
  private val density = resources.displayMetrics.density
  private val half = 72 * density

  // The wheel of the landing page (hero-wheel.ts), in dp
  private val line = Paint(Paint.ANTI_ALIAS_FLAG).apply {
    style = Paint.Style.STROKE
    color = context.getColor(R.color.splash_foreground)
    strokeWidth = density
    pathEffect = DashPathEffect(floatArrayOf(3 * density, 3 * density), 0f)
  }
  private val inner = Path()
  private val outer = Path()
  private val spokes = Path()

  private var shownAt = 0L
  private var iris = 0f
  private var opening = false

  private val clock = ValueAnimator.ofFloat(0f, 1f).apply {
    duration = 1000
    repeatCount = ValueAnimator.INFINITE
    addUpdateListener { invalidate() }
  }

  private val timeout = Runnable { open() }

  init {
    isClickable = true
  }

  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    clock.start()
    postDelayed({ reveal() }, 700)
    postDelayed(timeout, 6000)
  }

  override fun onDetachedFromWindow() {
    clock.cancel()
    removeCallbacks(timeout)
    super.onDetachedFromWindow()
  }

  fun reveal() {
    if (shownAt == 0L) shownAt = SystemClock.uptimeMillis()
  }

  fun open() {
    if (opening) return

    opening = true
    isClickable = false

    ValueAnimator.ofFloat(0f, 1f).apply {
      duration = 700
      interpolator = PathInterpolator(0.65f, 0f, 0.35f, 1f)
      addUpdateListener {
        iris = it.animatedValue as Float
        invalidate()
      }
      addListener(object : AnimatorListenerAdapter() {
        override fun onAnimationEnd(animation: Animator) {
          (parent as? ViewGroup)?.removeView(this@SplashView)
        }
      })
      start()
    }
  }

  override fun onSizeChanged(width: Int, height: Int, oldWidth: Int, oldHeight: Int) {
    val x = width / 2f
    val y = height / 2f
    val scale = min(max(width / 736f, height / 456f), width / 456f)

    inner.reset()
    inner.addCircle(x, y, 262 * scale, Path.Direction.CW)
    outer.reset()
    outer.addCircle(x, y, 372 * scale, Path.Direction.CW)
    spokes.reset()

    val reach = 900 * scale

    for (i in 0 until 4) {
      val angle = i * Math.PI / 4
      val dx = (cos(angle) * reach).toFloat()
      val dy = (sin(angle) * reach).toFloat()

      spokes.moveTo(x - dx, y - dy)
      spokes.lineTo(x + dx, y + dy)
    }
  }

  private fun drawTurned(canvas: Canvas, path: Path, degrees: Float, opacity: Float) {
    line.alpha = (255 * opacity).toInt()

    canvas.save()
    canvas.rotate(degrees, width / 2f, height / 2f)
    canvas.drawPath(path, line)
    canvas.restore()
  }

  override fun onDraw(canvas: Canvas) {
    val x = width / 2f
    val y = height / 2f

    cover.reset()
    cover.fillType = Path.FillType.EVEN_ODD
    cover.addRect(0f, 0f, width.toFloat(), height.toFloat(), Path.Direction.CW)
    cover.addCircle(x, y, iris * hypot(x, y), Path.Direction.CW)
    canvas.drawPath(cover, backdrop)

    if (Build.VERSION.SDK_INT < 31) reveal()

    val elapsed =
      if (shownAt == 0L) 0f else (SystemClock.uptimeMillis() - shownAt) / 1000f
    val turn = -220 * (1 - min(elapsed / 2, 1f)).pow(3) + 8 * elapsed
    val shown = min(elapsed / 0.5f, 1f) * (1 - iris)

    drawTurned(canvas, inner, turn, 0.35f * shown)
    drawTurned(canvas, outer, turn * -0.6f, 0.35f * shown)
    drawTurned(canvas, spokes, turn * 0.35f, 0.15f * shown)

    val size = half * (1 + iris)
    bounds.set(x - size, y - size, x + size, y + size)
    rosePaint.alpha = (255 * (1 - iris)).toInt()

    canvas.drawBitmap(rose, null, bounds, rosePaint)
  }
}
