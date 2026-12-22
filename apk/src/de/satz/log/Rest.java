package de.satz.log;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Handler;
import android.os.IBinder;
import android.os.PowerManager;

/** Läuft nur während einer Pause im Vordergrund, damit das System die App nicht vorher beendet. Der Wecker in Main ist die zweite Sicherung. */
public class Rest extends Service {
    private final Handler handler = new Handler();
    private PowerManager.WakeLock lock;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("rest", Context.MODE_PRIVATE); }

    /** Dienst und Wecker melden sich beide; nur der erste darf das Signal geben. */
    static synchronized boolean claim(Context c, long due) {
        SharedPreferences p = prefs(c);
        if (due == 0 || p.getLong("due", 0) != due || p.getLong("fired", 0) == due) return false;
        return p.edit().putLong("fired", due).commit();
    }

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public int onStartCommand(final Intent i, int flags, final int id) {
        if (i == null) { stopSelf(); return START_NOT_STICKY; }
        final long due = i.getLongExtra("due", 0), wait = Math.max(0, due - System.currentTimeMillis());
        startForeground(1, new Notification.Builder(this).setSmallIcon(R.drawable.rest).setContentTitle("Satz").setContentText(i.getStringExtra("text"))
            .setPriority(Notification.PRIORITY_LOW).setShowWhen(false)
            .setContentIntent(PendingIntent.getActivity(this, 2, new Intent(this, Main.class), PendingIntent.FLAG_UPDATE_CURRENT)).build());
        handler.removeCallbacksAndMessages(null);
        if (lock == null) {
            lock = ((PowerManager) getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "satz:rest");
            lock.setReferenceCounted(false);
        }
        lock.acquire(wait + 10000);
        handler.postDelayed(new Runnable() { public void run() {
            new Thread(new Runnable() { public void run() {
                if (claim(Rest.this, due)) Alarm.signal(Rest.this, i.getBooleanExtra("sound", true), i.getBooleanExtra("vib", true));
                stopSelf(id);
            }}).start();
        }}, wait);
        return START_REDELIVER_INTENT;
    }

    @Override public void onDestroy() {
        handler.removeCallbacksAndMessages(null);
        if (lock != null && lock.isHeld()) lock.release();
        stopForeground(true);
        super.onDestroy();
    }
}
