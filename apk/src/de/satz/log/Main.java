package de.satz.log;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.MediaScannerConnection;
import android.os.Bundle;
import android.net.Uri;
import android.os.Environment;
import android.os.PowerManager;
import android.provider.Settings;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

/** Hülle um die Oberfläche in assets/. Kein Internetzugriff. */
public class Main extends Activity {
    WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setUseWideViewPort(true);      // immer 360 Einheiten breit, egal welche DPI eingestellt ist
        s.setLoadWithOverviewMode(true);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.addJavascriptInterface(new Bridge(), "Native");
        setContentView(web);
        web.loadUrl("file:///android_asset/app.html");
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("back()", new ValueCallback<String>() {
            public void onReceiveValue(String v) { if (v == null || v.contains("exit") || v.equals("null")) moveTaskToBack(true); }
        });
    }

    @Override protected void onResume() { super.onResume(); web.evaluateJavascript("window.onShow&&onShow()", null); }

    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

    @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) {
        web.evaluateJavascript("onPermission(" + (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) + ")", null);
    }

    static String read(File f) throws IOException {
        FileInputStream in = new FileInputStream(f);
        try {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] buf = new byte[65536]; int n;
            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
            return o.toString("UTF-8");
        } finally { in.close(); }
    }

    /** Erst vollständig daneben schreiben, dann umbenennen: nie eine halbe Datei. */
    static void write(File f, String t) throws IOException {
        File tmp = new File(f.getPath() + ".tmp");
        FileOutputStream o = new FileOutputStream(tmp);
        try { o.write(t.getBytes("UTF-8")); o.getFD().sync(); } finally { o.close(); }
        if (!tmp.renameTo(f)) { f.delete(); if (!tmp.renameTo(f)) throw new IOException("rename"); }
    }

    boolean allowed() {
        if (checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) == PackageManager.PERMISSION_GRANTED) return true;
        runOnUiThread(new Runnable() { public void run() {
            requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE, Manifest.permission.READ_EXTERNAL_STORAGE}, 1);
        }});
        return false;
    }

    static File newest(File dir, int depth, File best) {
        File[] l = dir.listFiles();
        if (l == null) return best;
        for (File f : l) {
            if (f.isDirectory()) { if (depth > 0 && !f.getName().equals("Android")) best = newest(f, depth - 1, best); }
            else if (f.getName().startsWith("Satz-Backup") && f.getName().endsWith(".txt") && (best == null || f.lastModified() > best.lastModified())) best = f;
        }
        return best;
    }

    PendingIntent alarm(boolean sound, boolean vib, long due) {
        return PendingIntent.getBroadcast(this, 1, new Intent(this, Alarm.class).putExtra("sound", sound).putExtra("vib", vib).putExtra("due", due), PendingIntent.FLAG_UPDATE_CURRENT);
    }

    class Bridge {
        final File data = new File(getFilesDir(), "satz.json");

        @JavascriptInterface public synchronized String load() {
            try { return data.exists() ? read(data) : ""; } catch (IOException e) { return ""; }
        }
        @JavascriptInterface public synchronized boolean save(String t) {
            try { write(data, t); return true; } catch (IOException e) { return false; }
        }
        @JavascriptInterface public synchronized void corrupt() { data.renameTo(new File(getFilesDir(), "satz-defekt-" + System.currentTimeMillis() + ".json")); }

        @JavascriptInterface public void timer(int ms, boolean sound, boolean vib, String text) {
            long due = System.currentTimeMillis() + ms;
            Rest.prefs(Main.this).edit().putLong("due", due).commit();
            AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
            PendingIntent show = PendingIntent.getActivity(Main.this, 2, new Intent(Main.this, Main.class), PendingIntent.FLAG_UPDATE_CURRENT);
            am.setAlarmClock(new AlarmManager.AlarmClockInfo(due, show), alarm(sound, vib, due));
            startService(new Intent(Main.this, Rest.class).putExtra("due", due).putExtra("sound", sound).putExtra("vib", vib).putExtra("text", text));
        }
        @JavascriptInterface public void cancel() {
            Rest.prefs(Main.this).edit().putLong("due", 0).commit();
            ((AlarmManager) getSystemService(Context.ALARM_SERVICE)).cancel(alarm(true, true, 0));
            stopService(new Intent(Main.this, Rest.class));
        }
        /** Hat das System das letzte Pausensignal verschluckt? */
        @JavascriptInterface public boolean missed() {
            long due = Rest.prefs(Main.this).getLong("due", 0);
            return due != 0 && due < System.currentTimeMillis() - 3000 && Rest.prefs(Main.this).getLong("fired", 0) != due;
        }
        @JavascriptInterface public boolean unrestricted() { return ((PowerManager) getSystemService(Context.POWER_SERVICE)).isIgnoringBatteryOptimizations(getPackageName()); }
        @JavascriptInterface public boolean unrestrict() {
            try { startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName()))); return true; }
            catch (Exception e) {
                try { startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)); return true; } catch (Exception f) { return false; }
            }
        }
        @JavascriptInterface public void test(final boolean sound, final boolean vib) {
            new Thread(new Runnable() { public void run() { Alarm.signal(Main.this, sound, vib); }}).start();
        }
        @JavascriptInterface public void awake(final boolean on) {
            runOnUiThread(new Runnable() { public void run() {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }});
        }
        @JavascriptInterface public String backup(String t) {
            if (!allowed()) return "perm";
            try {
                File d = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOCUMENTS);
                d.mkdirs();
                File f = new File(d, "Satz-Backup.txt");
                write(f, t);
                MediaScannerConnection.scanFile(Main.this, new String[]{f.getPath()}, new String[]{"text/plain"}, null);
                return "ok";
            } catch (Exception e) { return String.valueOf(e.getMessage()); }
        }
        @JavascriptInterface public String restore() {
            if (!allowed()) return "perm";
            try { File f = newest(Environment.getExternalStorageDirectory(), 2, null); return f == null ? "" : read(f); } catch (Exception e) { return ""; }
        }
    }
}
