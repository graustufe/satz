package de.satz.log;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.os.PowerManager;
import android.os.Vibrator;

/** Pausenende: Ton und Vibration, auch bei ausgeschaltetem Display. */
public class Alarm extends BroadcastReceiver {
    @Override public void onReceive(final Context c, final Intent i) {
        final PendingResult res = goAsync();
        final PowerManager.WakeLock w = ((PowerManager) c.getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "satz:pause");
        w.acquire(5000);
        new Thread(new Runnable() { public void run() {
            try { if (Rest.claim(c, i.getLongExtra("due", 0))) signal(c, i.getBooleanExtra("sound", true), i.getBooleanExtra("vib", true)); }
            finally { if (w.isHeld()) w.release(); res.finish(); }
        }}).start();
    }

    static void signal(Context c, boolean sound, boolean vib) {
        try {
            if (vib) ((Vibrator) c.getSystemService(Context.VIBRATOR_SERVICE)).vibrate(300,
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
        } catch (Exception e) { }
        if (sound) beep((AudioManager) c.getSystemService(Context.AUDIO_SERVICE));
    }

    /** Ein leiser, tiefer Ton über den Medienkanal, Musik wird dabei leiser. */
    static void beep(AudioManager am) {
        AudioTrack t = null;
        try {
            int rate = 22050, n = rate / 2;
            short[] b = new short[n];
            for (int k = 0; k < n * 3 / 5; k++) {
                double p = (double) k / rate, env = Math.min(p / 0.02, (0.3 - p) / 0.28); // weich an, langsam aus
                b[k] = (short) (Math.sin(2 * Math.PI * 330 * p) * 9000 * Math.max(0, env));
            }
            am.requestAudioFocus(null, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
            t = new AudioTrack(AudioManager.STREAM_MUSIC, rate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT, n * 2, AudioTrack.MODE_STATIC);
            t.write(b, 0, n);
            t.play();
            Thread.sleep(600);
        } catch (Exception e) {
        } finally {
            if (t != null) t.release();
            am.abandonAudioFocus(null);
        }
    }
}
