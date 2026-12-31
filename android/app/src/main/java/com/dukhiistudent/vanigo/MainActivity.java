package com.dukhiistudent.vanigo;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.*;

public final class MainActivity extends Activity {
    private static final String HOME = "https://vani-go.vercel.app/learn";
    private WebView web;
    private FrameLayout root;
    private LinearLayout error;
    private ProgressBar progress;
    private String retryUrl = HOME;
    private boolean failed;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.WHITE);
        setContentView(root);
        root.setOnApplyWindowInsetsListener((view, insets) -> {
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            } else {
                view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                    insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            }
            return insets;
        });
        root.requestApplyInsets();
        try {
            web = new WebView(this);
            root.addView(web, new FrameLayout.LayoutParams(-1, -1));
            WebSettings settings = web.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setAllowFileAccess(false);
            settings.setAllowContentAccess(false);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
            settings.setMediaPlaybackRequiresUserGesture(true);
            settings.setSupportMultipleWindows(false);
            CookieManager.getInstance().setAcceptCookie(true);
            CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
            progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
            FrameLayout.LayoutParams p = new FrameLayout.LayoutParams(-1, 8, Gravity.TOP);
            root.addView(progress, p);
            web.setWebChromeClient(new WebChromeClient() {
                @Override public void onProgressChanged(WebView view, int value) {
                    progress.setProgress(value);
                    progress.setVisibility(value >= 100 ? View.GONE : View.VISIBLE);
                }
            });
            web.setWebViewClient(new WebViewClient() {
                @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    Uri uri = request.getUrl();
                    if ("https".equalsIgnoreCase(uri.getScheme()) && "vani-go.vercel.app".equalsIgnoreCase(uri.getHost())) return false;
                    if ("https".equalsIgnoreCase(uri.getScheme()) && uri.getHost() != null) {
                        // Keep hosted authentication pages in the same cookie session, except Google OAuth.
                        if (uri.getHost().endsWith(".clerk.accounts.dev") || uri.getHost().endsWith(".clerk.com")) return false;
                        openBrowser(uri);
                    }
                    return true;
                }
                @Override public void onPageStarted(WebView view, String url, android.graphics.Bitmap icon) {
                    failed = false;
                    retryUrl = url;
                    if (error != null) error.setVisibility(View.GONE);
                    web.setVisibility(View.VISIBLE);
                }
                @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError problem) {
                    if (request.isForMainFrame()) {
                        retryUrl = request.getUrl().toString();
                        showError("Could not load VaniGo. Check your internet connection.", true);
                    }
                }
                @Override public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse response) {
                    if (request.isForMainFrame() && response.getStatusCode() >= 500) showError("VaniGo is temporarily unavailable.", true);
                }
                @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                    root.removeView(view);
                    view.destroy();
                    web = null;
                    showError("The web display stopped. Restart the app or open VaniGo in your browser.", false);
                    return true;
                }
            });
            if (saved == null || web.restoreState(saved) == null) web.loadUrl(HOME);
        } catch (RuntimeException e) {
            showError("Android System WebView is unavailable. Update it or open VaniGo in your browser.", false);
        }
    }
    private void openBrowser(Uri uri) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
        catch (android.content.ActivityNotFoundException e) {
            Toast.makeText(this, "No browser installed", Toast.LENGTH_LONG).show();
        }
    }
    private void showError(String message, boolean canRetry) {
        failed = true;
        if (web != null) web.setVisibility(View.GONE);
        if (progress != null) progress.setVisibility(View.GONE);
        if (error != null) root.removeView(error);
        error = new LinearLayout(this);
        error.setOrientation(LinearLayout.VERTICAL);
        error.setGravity(Gravity.CENTER);
        error.setPadding(40, 40, 40, 40);
        error.setBackgroundColor(Color.WHITE);
        TextView text = new TextView(this);
        text.setText(message);
        text.setTextColor(Color.rgb(43,38,112));
        text.setTextSize(18);
        text.setGravity(Gravity.CENTER);
        error.addView(text);
        Button retry = new Button(this);
        retry.setText(canRetry ? "Retry" : "Restart app");
        retry.setOnClickListener(v -> {
            if (canRetry && web != null) web.loadUrl(retryUrl);
            else recreate();
        });
        error.addView(retry);
        Button browser = new Button(this);
        browser.setText("Open in browser");
        browser.setOnClickListener(v -> openBrowser(Uri.parse(HOME)));
        error.addView(browser);
        root.addView(error, new FrameLayout.LayoutParams(-1,-1));
    }
    @Override public void onBackPressed() {
        if (!failed && web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }
    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }
    @Override protected void onDestroy() {
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
