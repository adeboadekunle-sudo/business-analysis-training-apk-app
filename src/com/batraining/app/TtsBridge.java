package com.batraining.app;

import android.app.Activity;
import android.content.Intent;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONArray;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Exposes Android's native text-to-speech engine to the web app as window.AndroidTTS.
 * Defaults to a British English (en-GB) voice at normal speaking rate (1.0).
 */
public class TtsBridge implements TextToSpeech.OnInitListener {
    // 0 = initialising, 1 = ready (British English), 2 = British voice data missing, -1 = TTS unavailable
    private volatile int status = 0;
    private final Activity activity;
    private final WebView web;
    private final TextToSpeech tts;
    private float rate = 1.0f;
    private String preferredVoice = null;

    public TtsBridge(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
        this.tts = new TextToSpeech(activity, this);
    }

    @Override
    public void onInit(int result) {
        if (result != TextToSpeech.SUCCESS) {
            status = -1;
            emit("status", "-1");
            return;
        }
        int lang = tts.setLanguage(Locale.UK);
        status = (lang == TextToSpeech.LANG_MISSING_DATA || lang == TextToSpeech.LANG_NOT_SUPPORTED) ? 2 : 1;
        tts.setSpeechRate(rate);
        tts.setPitch(1.0f);
        if (status == 1) applyVoice();
        tts.setOnUtteranceProgressListener(new ProgressListener(this));
        emit("status", String.valueOf(status));
    }

    private boolean isBritish(Voice v) {
        Locale l = v.getLocale();
        return l != null && "en".equals(l.getLanguage()) && "GB".equalsIgnoreCase(l.getCountry());
    }

    private boolean isInstalled(Voice v) {
        Set<String> f = v.getFeatures();
        return f == null || !f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
    }

    private List<Voice> britishVoices() {
        List<Voice> out = new ArrayList<>();
        try {
            Set<Voice> voices = tts.getVoices();
            if (voices == null) return out;
            for (Voice v : voices) if (isBritish(v) && isInstalled(v)) out.add(v);
        } catch (Exception ignored) { }
        return out;
    }

    /** Choose the requested British voice, otherwise the best offline British voice. */
    private void applyVoice() {
        List<Voice> list = britishVoices();
        Voice best = null;
        for (Voice v : list) {
            if (preferredVoice != null && v.getName().equals(preferredVoice)) { best = v; break; }
            if (best == null) { best = v; continue; }
            boolean bOff = !best.isNetworkConnectionRequired(), vOff = !v.isNetworkConnectionRequired();
            if (vOff && !bOff) best = v;
            else if (vOff == bOff && v.getQuality() > best.getQuality()) best = v;
        }
        if (best != null) tts.setVoice(best);
        else tts.setLanguage(Locale.UK);
    }

    private void emit(final String type, final String id) {
        activity.runOnUiThread(() -> web.evaluateJavascript(
            "window.ttsEvent && window.ttsEvent('" + type + "','" + id.replace("'", "") + "')", null));
    }

    @JavascriptInterface public int getStatus() { return status; }

    /** JSON array of British voice names available offline or online. */
    @JavascriptInterface public String getVoices() {
        JSONArray a = new JSONArray();
        for (Voice v : britishVoices()) a.put(v.getName());
        return a.toString();
    }

    @JavascriptInterface public void setVoice(String name) {
        preferredVoice = (name == null || name.isEmpty()) ? null : name;
        if (status == 1) applyVoice();
    }

    @JavascriptInterface public void setRate(float r) {
        rate = Math.max(0.5f, Math.min(2.0f, r));
        if (status != 0) tts.setSpeechRate(rate);
    }

    /** Speak chunks[start..] in order. Utterance ids are prefix + index so the page can follow along. */
    @JavascriptInterface public void speakChunks(String json, int start, String prefix) {
        try {
            JSONArray chunks = new JSONArray(json);
            int max = TextToSpeech.getMaxSpeechInputLength() - 10;
            tts.stop();
            for (int i = start; i < chunks.length(); i++) {
                String text = chunks.getString(i);
                int mode = i == start ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
                if (text.startsWith("[[pause:") && text.endsWith("]]")) {
                    long ms = Long.parseLong(text.substring(8, text.length() - 2));
                    tts.playSilentUtterance(ms, mode, prefix + i);
                    continue;
                }
                if (text.length() > max) text = text.substring(0, max);
                tts.speak(text, mode, null, prefix + i);
            }
        } catch (Exception e) {
            emit("error", prefix + start);
        }
    }

    @JavascriptInterface public void stop() { tts.stop(); }

    @JavascriptInterface public boolean isSpeaking() { return tts.isSpeaking(); }

    /** Opens the system screen to install voice data (e.g. British English). */
    @JavascriptInterface public void installVoiceData() {
        activity.runOnUiThread(() -> {
            try {
                Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(i);
            } catch (Exception ignored) { }
        });
    }

    public void shutdown() {
        try { tts.stop(); tts.shutdown(); } catch (Exception ignored) { }
    }

    /** Forwards speech progress to the page so it can highlight the section being read. */
    private static final class ProgressListener extends UtteranceProgressListener {
        private final TtsBridge bridge;
        ProgressListener(TtsBridge bridge) { this.bridge = bridge; }
        @Override public void onStart(String id) { bridge.emit("start", id); }
        @Override public void onDone(String id) { bridge.emit("done", id); }
        @Override public void onError(String id) { bridge.emit("error", id); }
    }
}
