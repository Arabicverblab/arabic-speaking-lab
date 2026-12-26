package org.arabicverblab.speakinglab;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.KeyEvent;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;

import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {
    static final String HOME = "https://arabic-speaking-lab.pages.dev/";
    static final String[] OWN = { "arabic-speaking-lab.pages.dev", "arabicverblab.github.io" };

    WebView web;
    TextToSpeech tts;
    volatile boolean ttsReady = false;
    String ttsJs = "";
    boolean docStart = false;
    boolean showingOffline = false;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " SpeakingLabApp/1.0");
        web.setBackgroundColor(0xFFFFFDF7);

        ttsJs = readAsset("tts.js");
        web.addJavascriptInterface(new Tts(), "AndroidTTS");
        web.addJavascriptInterface(new App(), "AndroidApp");
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            Set<String> rules = new HashSet<>();
            for (String h : OWN) rules.add("https://" + h);
            WebViewCompat.addDocumentStartJavaScript(web, ttsJs, rules);
            docStart = true;
        }

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return handle(r.getUrl());
            }

            @Override
            public void onPageStarted(WebView v, String url, Bitmap fav) {
                if (!docStart && isOwn(Uri.parse(url))) v.evaluateJavascript(ttsJs, null);
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                if (isOwn(Uri.parse(url))) {
                    if (!docStart) v.evaluateJavascript(ttsJs, null);
                    if (ttsReady) v.evaluateJavascript("window.__aslVoices&&__aslVoices()", null);
                }
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame() && !showingOffline) {
                    showingOffline = true;
                    v.loadUrl("file:///android_asset/offline.html");
                }
            }
        });

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { js(id, "start", 0); }
                    @Override public void onDone(String id) { js(id, "end", 0); }
                    @Override public void onError(String id) { js(id, "error", 0); }
                    @Override public void onError(String id, int code) { js(id, "error", 0); }
                    @Override public void onRangeStart(String id, int start, int end, int frame) { js(id, "boundary", start); }
                });
                ttsReady = true;
                web.post(() -> web.evaluateJavascript("window.__aslVoices&&__aslVoices()", null));
            }
        });

        if (b != null) web.restoreState(b);
        if (web.getUrl() == null) {
            Uri data = getIntent() != null ? getIntent().getData() : null;
            web.loadUrl(data != null && isOwn(data) ? data.toString() : HOME);
        }
    }

    boolean isOwn(Uri u) {
        if (u == null || u.getHost() == null) return false;
        String h = u.getHost();
        if (h.equals(OWN[0]) || h.endsWith("." + OWN[0])) return true;
        String p = u.getPath() == null ? "" : u.getPath();
        return h.equals(OWN[1]) && p.startsWith("/arabic-speaking-lab");
    }

    boolean handle(Uri u) {
        String sc = u.getScheme() == null ? "" : u.getScheme();
        if ((sc.equals("https") || sc.equals("http")) && isOwn(u)) return false;
        if (sc.equals("https") && u.getHost() != null && (u.getHost().endsWith(".firebaseapp.com") || u.getHost().endsWith(".google.com") || u.getHost().endsWith(".gstatic.com"))) return false;
        try {
            Intent i;
            if (sc.equals("intent")) {
                i = Intent.parseUri(u.toString(), Intent.URI_INTENT_SCHEME);
                i.addCategory(Intent.CATEGORY_BROWSABLE);
                i.setComponent(null);
                i.setSelector(null);
            } else {
                i = new Intent(Intent.ACTION_VIEW, u);
            }
            startActivity(i);
        } catch (Exception e) { /* nothing to open it with */ }
        return true;
    }

    void js(String id, String type, int at) {
        String safeId = id == null ? "" : id.replaceAll("[^A-Za-z0-9]", "");
        web.post(() -> web.evaluateJavascript("window.__aslTts&&__aslTts('" + safeId + "','" + type + "'," + at + ")", null));
    }

    String readAsset(String name) {
        try (InputStream in = getAssets().open(name)) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] buf = new byte[8192]; int n;
            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
            return o.toString("UTF-8");
        } catch (Exception e) { return ""; }
    }

    class Tts {
        @JavascriptInterface
        public String voices() {
            JSONArray a = new JSONArray();
            if (!ttsReady) return a.toString();
            try {
                Set<Voice> vs = tts.getVoices();
                if (vs != null) for (Voice v : vs) {
                    Locale l = v.getLocale();
                    if (l == null || !"ar".equals(l.getLanguage())) continue;
                    if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    JSONObject o = new JSONObject();
                    o.put("n", v.getName());
                    o.put("l", l.toLanguageTag());
                    a.put(o);
                }
            } catch (Exception e) { }
            return a.toString();
        }

        @JavascriptInterface
        public boolean speak(String id, String text, String voiceName, String lang, double rate, double pitch) {
            if (!ttsReady) return false;
            try {
                Voice pick = null;
                if (voiceName != null && !voiceName.isEmpty()) {
                    Set<Voice> vs = tts.getVoices();
                    if (vs != null) for (Voice v : vs) if (voiceName.equals(v.getName())) { pick = v; break; }
                }
                if (pick != null) tts.setVoice(pick);
                else tts.setLanguage(Locale.forLanguageTag(lang == null || lang.isEmpty() ? "ar" : lang));
                tts.setSpeechRate((float) Math.max(0.1, Math.min(rate, 4.0)));
                tts.setPitch((float) Math.max(0.5, Math.min(pitch, 2.0)));
                Bundle p = new Bundle();
                return tts.speak(text, TextToSpeech.QUEUE_ADD, p, id) == TextToSpeech.SUCCESS;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public void stop() { if (ttsReady) tts.stop(); }

        @JavascriptInterface
        public void installVoice() {
            runOnUiThread(() -> {
                try { startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA)); } catch (ActivityNotFoundException e) { }
            });
        }
    }

    class App {
        @JavascriptInterface
        public String version() { return "1.0"; }

        @JavascriptInterface
        public void retry() {
            runOnUiThread(() -> { showingOffline = false; web.loadUrl(HOME); });
        }
    }

    @Override
    public boolean onKeyDown(int code, KeyEvent e) {
        if (code == KeyEvent.KEYCODE_BACK && web != null) {
            String u = web.getUrl();
            if (u != null && u.startsWith("file:")) { finish(); return true; }
            if (web.canGoBack()) { web.goBack(); return true; }
        }
        return super.onKeyDown(code, e);
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        Uri d = i.getData();
        if (d != null && isOwn(d)) web.loadUrl(d.toString());
    }

    @Override
    protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

    @Override
    protected void onPause() { super.onPause(); if (ttsReady) tts.stop(); }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
