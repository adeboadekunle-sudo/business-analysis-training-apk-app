package com.batraining.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;

/** Lets the web app match the Android status and navigation bars to its current theme. */
public class UiBridge {
    private final Activity activity;

    public UiBridge(Activity activity) { this.activity = activity; }

    @JavascriptInterface
    public void setSystemBars(final String color, final boolean lightBars) {
        activity.runOnUiThread(() -> apply(color, lightBars));
    }

    @SuppressWarnings("deprecation")
    private void apply(String color, boolean lightBars) {
        try {
            Window w = activity.getWindow();
            int c = Color.parseColor(color.trim());
            w.setStatusBarColor(c);
            w.setNavigationBarColor(c);
            if (Build.VERSION.SDK_INT >= 30) {
                WindowInsetsController ctl = w.getInsetsController();
                if (ctl != null) {
                    int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                             | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                    ctl.setSystemBarsAppearance(lightBars ? mask : 0, mask);
                }
            } else {
                View d = w.getDecorView();
                int flags = d.getSystemUiVisibility();
                int light = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                d.setSystemUiVisibility(lightBars ? (flags | light) : (flags & ~light));
            }
        } catch (Exception ignored) { }
    }

    /** Keep the screen on while a lecture is playing. */
    @JavascriptInterface
    public void keepScreenOn(final boolean on) {
        activity.runOnUiThread(() -> {
            if (on) activity.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else activity.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        });
    }

    /** Open an https link (e.g. YouTube) in the browser or matching app. */
    @JavascriptInterface
    public void openExternal(final String url) {
        if (url == null || !url.startsWith("https://")) return;
        activity.runOnUiThread(() -> {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(i);
            } catch (Exception ignored) { }
        });
    }

    /** Share text through the Android share sheet (email, Drive, Teams and so on). */
    @JavascriptInterface
    public void share(final String text, final String subject) {
        activity.runOnUiThread(() -> {
            try {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_SUBJECT, subject == null ? "Business Analysis Academy" : subject);
                i.putExtra(Intent.EXTRA_TEXT, text);
                Intent chooser = Intent.createChooser(i, "Share");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(chooser);
            } catch (Exception ignored) { }
        });
    }
}
