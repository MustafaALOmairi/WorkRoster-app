package com.workroster.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/**
 * Home-screen widget: a mini month calendar coloured by shift (large sizes),
 * or today's shift with the next days (small sizes). The app pushes its schedule
 * rules through WidgetPlugin; the widget works out every day itself, so it stays
 * right even when the app is not opened.
 *
 * Built from ordinary views (RemoteViews) rather than a drawn picture: a picture of
 * a big widget is over the size some launchers accept (Android 10 on Samsung), and
 * then the update is silently dropped.
 */
public class RosterWidget extends AppWidgetProvider {
    static final String PREFS = "workroster.widget";
    static final String ACTION_TICK = "com.workroster.app.WIDGET_TICK";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) draw(ctx, mgr, id);
        scheduleMidnight(ctx);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context ctx, AppWidgetManager mgr, int id, Bundle opts) {
        draw(ctx, mgr, id);
    }

    @Override
    public void onReceive(Context ctx, Intent intent) {
        super.onReceive(ctx, intent);
        String a = intent.getAction();
        if (ACTION_TICK.equals(a) || Intent.ACTION_TIME_CHANGED.equals(a) || Intent.ACTION_TIMEZONE_CHANGED.equals(a)
                || Intent.ACTION_LOCALE_CHANGED.equals(a) || Intent.ACTION_DATE_CHANGED.equals(a)) updateAll(ctx);
    }

    @Override
    public void onDisabled(Context ctx) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(tickIntent(ctx));
    }

    static void updateAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, RosterWidget.class));
        for (int id : ids) draw(ctx, mgr, id);
        if (ids.length > 0) scheduleMidnight(ctx);
    }

    private static PendingIntent tickIntent(Context ctx) {
        Intent i = new Intent(ctx, RosterWidget.class).setAction(ACTION_TICK);
        return PendingIntent.getBroadcast(ctx, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    // redraw just after midnight so "today" moves on (inexact alarm: no special permission needed)
    private static void scheduleMidnight(Context ctx) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Calendar c = Calendar.getInstance();
        c.add(Calendar.DAY_OF_MONTH, 1);
        c.set(Calendar.HOUR_OF_DAY, 0); c.set(Calendar.MINUTE, 1); c.set(Calendar.SECOND, 0); c.set(Calendar.MILLISECOND, 0);
        am.setAndAllowWhileIdle(AlarmManager.RTC, c.getTimeInMillis(), tickIntent(ctx));
    }

    /* ------------------------------------------------------------------ */

    static void draw(Context ctx, AppWidgetManager mgr, int id) {
        Bundle o = mgr.getAppWidgetOptions(id);
        boolean portrait = ctx.getResources().getConfiguration().orientation != android.content.res.Configuration.ORIENTATION_LANDSCAPE;
        int wDp = o.getInt(portrait ? AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH : AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, 250);
        int hDp = o.getInt(portrait ? AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT : AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 250);
        if (wDp <= 0) wDp = 250;
        if (hDp <= 0) hDp = 250;

        RemoteViews rv;
        try { rv = new Builder(ctx, wDp, hDp).build(); }
        catch (Exception e) { rv = new RemoteViews(ctx.getPackageName(), R.layout.widget_roster); }
        Intent open = new Intent(ctx, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        rv.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        mgr.updateAppWidget(id, rv);
    }

    static class Builder {
        final Context ctx; final float W, H; final String pkg;
        JSONObject data, th, col, lab, shiftNames;
        boolean rtl, dark;
        int bg, text, muted, accent, fri, sat;

        Builder(Context ctx, int wDp, int hDp) { this.ctx = ctx; this.W = wDp; this.H = hDp; this.pkg = ctx.getPackageName(); }

        RemoteViews build() throws Exception {
            SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            String json = p.getString("data", null);
            data = json != null ? new JSONObject(json) : new JSONObject();
            th = obj("theme"); col = obj("colors"); lab = obj("labels"); shiftNames = obj("shift");
            rtl = "rtl".equals(data.optString("dir", "rtl"));
            dark = th.optBoolean("dark", false);
            bg = color(th.optString("bg"), 0xFFE4F6FA); text = color(th.optString("text"), 0xFF12343B);
            muted = color(th.optString("muted"), 0xFF5D7F86); accent = color(th.optString("accent"), 0xFF0FA3B1);
            fri = color(th.optString("fri"), 0xFF3B82C4); sat = color(th.optString("sat"), 0xFFE19A1C);

            RemoteViews rv = new RemoteViews(pkg, R.layout.widget_roster);
            tint(rv, R.id.w_bg, bg, 1f);
            // launchers may re-apply an update onto the views of the last one: set every part's state
            rv.setViewVisibility(R.id.w_setup, View.GONE);
            rv.setViewVisibility(R.id.w_month, View.GONE);
            rv.setViewVisibility(R.id.w_small, View.GONE);
            rv.setViewVisibility(R.id.w_chipL, View.GONE);
            rv.setViewVisibility(R.id.w_chipR, View.GONE);
            if (data.optString("cycle", "").isEmpty() || data.optString("start", "").isEmpty()) {
                rv.setViewVisibility(R.id.w_setup, View.VISIBLE);
                rv.setTextViewText(R.id.w_setup, "📅\n" + label("setup", "WorkRoster"));
                rv.setTextColor(R.id.w_setup, text);
                return rv;
            }
            if (H < 150 || W < 170) small(rv); else month(rv);
            return rv;
        }

        /* ---------- helpers ---------- */
        JSONObject obj(String k) { JSONObject x = data.optJSONObject(k); return x != null ? x : new JSONObject(); }
        static int color(String v, int def) { try { return v == null || v.isEmpty() ? def : Color.parseColor(v); } catch (Exception e) { return def; } }
        static int opaque(int c) { return c | 0xFF000000; }
        /** colours a white shape: solid colour, then see-through by alpha */
        static void tint(RemoteViews rv, int id, int c, float alpha) {
            rv.setInt(id, "setColorFilter", opaque(c));
            rv.setInt(id, "setImageAlpha", Math.round(alpha * 255));
        }
        static void size(RemoteViews rv, int id, float sp) { rv.setTextViewTextSize(id, TypedValue.COMPLEX_UNIT_SP, sp); }
        String label(String k, String def) { return lab.optString(k, def); }
        String shiftName(String t) { return shiftNames.optString(t, t); }
        static String emo(String t) { switch (t) { case "M": return "☀️"; case "E": return "🌇"; case "N": return "🌙"; case "R": return "🍃"; case "V": return "🏖️"; case "H": return "🎉"; default: return "📅"; } }
        int shiftColor(String t) { return color(col.optString(t), muted); }

        /* ---------- schedule (mirrors app.js) ---------- */
        // days since 1970-01-01 for a civil date (no java.time on Android 7)
        static long dn(int y, int m, int dd) {
            y -= m <= 2 ? 1 : 0; long era = (y >= 0 ? y : y - 399) / 400; long yoe = y - era * 400;
            long doy = (153 * (m + (m > 2 ? -3 : 9)) + 2) / 5 + dd - 1; long doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
            return era * 146097 + doe - 719468;
        }
        static long dnOf(String k) {
            if (k == null || k.length() < 10) return Long.MIN_VALUE;
            try { return dn(Integer.parseInt(k.substring(0, 4)), Integer.parseInt(k.substring(5, 7)), Integer.parseInt(k.substring(8, 10))); }
            catch (Exception e) { return Long.MIN_VALUE; }
        }
        static long today() { Calendar c = Calendar.getInstance(); return dn(c.get(Calendar.YEAR), c.get(Calendar.MONTH) + 1, c.get(Calendar.DAY_OF_MONTH)); }
        static int wd(long dn) { return (int) (((dn + 4) % 7 + 7) % 7); } // 0 = Sunday
        boolean inRanges(String key, long day) {
            JSONArray a = data.optJSONArray(key); if (a == null) return false;
            for (int i = 0; i < a.length(); i++) { JSONArray r = a.optJSONArray(i); if (r == null) continue; long f = dnOf(r.optString(0)), t = dnOf(r.optString(1, r.optString(0))); if (day >= f && day <= t) return true; }
            return false;
        }
        String shiftOf(long day) {
            String cyc = data.optString("cycle", ""); long st = dnOf(data.optString("start"));
            if (cyc.isEmpty() || st == Long.MIN_VALUE) return null;
            int i = (int) ((((day - st) % cyc.length()) + cyc.length()) % cyc.length()); return String.valueOf(cyc.charAt(i));
        }
        /** what the day shows: V (leave) wins over the shift */
        String typeOf(long day) { return inRanges("vac", day) ? "V" : shiftOf(day); }
        String timesOf(String t) {
            JSONObject tm = data.optJSONObject("times"); if (tm == null) return "";
            JSONArray a = tm.optJSONArray(t); return a == null ? "" : a.optString(0) + " – " + a.optString(1);
        }

        /* ---------- month ---------- */
        void month(RemoteViews rv) {
            rv.setViewVisibility(R.id.w_month, View.VISIBLE);
            long td = today();
            int[] ymd = civil(td); int y = ymd[0], m = ymd[1];

            // header: month name + today's chip (chip on the far side from the title)
            JSONArray months = data.optJSONArray("months");
            String title = (months != null ? months.optString(m - 1, "") : String.valueOf(m)) + " " + y;
            rv.setTextViewText(R.id.w_title, title);
            rv.setTextColor(R.id.w_title, text);
            size(rv, R.id.w_title, Math.min(17, W / 14));
            rv.setInt(R.id.w_title, "setGravity", (rtl ? Gravity.RIGHT : Gravity.LEFT) | Gravity.CENTER_VERTICAL);
            String t0 = typeOf(td); boolean hol0 = inRanges("hol", td);
            if ((t0 != null || hol0) && W >= 200) {
                String k = t0 != null ? t0 : "H";
                int chip = rtl ? R.id.w_chipL : R.id.w_chipR, cbg = rtl ? R.id.w_chipL_bg : R.id.w_chipR_bg, ctx_ = rtl ? R.id.w_chipL_tx : R.id.w_chipR_tx;
                rv.setViewVisibility(chip, View.VISIBLE);
                tint(rv, cbg, shiftColor(k), 1f);
                rv.setTextViewText(ctx_, emo(k) + " " + shiftName(k));
                size(rv, ctx_, Math.min(12, W / 20));
            }

            // weekday row
            int ws = data.optInt("weekStart", 6);
            JSONArray wn = data.optJSONArray("wshort");
            int[] wk = {R.id.w_wk0, R.id.w_wk1, R.id.w_wk2, R.id.w_wk3, R.id.w_wk4, R.id.w_wk5, R.id.w_wk6};
            float cw = (W - 20) / 7f;
            for (int i = 0; i < 7; i++) {
                int dow = (ws + i) % 7, slot = rtl ? 6 - i : i;
                rv.setTextViewText(wk[slot], wn != null ? wn.optString(dow, "") : "");
                rv.setTextColor(wk[slot], dow == 5 ? fri : dow == 6 ? sat : muted);
                size(rv, wk[slot], Math.min(10.5f, cw / 3.4f));
            }

            // grid
            long first = dn(y, m, 1); int lead = ((wd(first) - ws) % 7 + 7) % 7;
            int days = daysIn(y, m); int rows = (lead + days + 6) / 7;
            float rh = (H - 58 - 10) / rows;
            float num = Math.max(9, Math.min(15, Math.min(cw, rh) * 0.42f));
            rv.removeAllViews(R.id.w_grid);   // launchers re-apply onto the old views: start empty
            for (int r = 0; r < rows; r++) {
                RemoteViews row = new RemoteViews(pkg, R.layout.widget_row);
                for (int slot = 0; slot < 7; slot++) {
                    int colI = rtl ? 6 - slot : slot;      // column counted from the week start
                    int dd = r * 7 + colI - lead + 1;
                    RemoteViews cell = new RemoteViews(pkg, R.layout.widget_cell);
                    if (dd >= 1 && dd <= days) {
                        long day = first + dd - 1; String t = typeOf(day);
                        boolean isToday = day == td, hol = inRanges("hol", day);
                        if (t != null) {
                            cell.setViewVisibility(R.id.c_bg, View.VISIBLE);
                            tint(cell, R.id.c_bg, shiftColor(t), isToday ? 1f : dark ? 0.32f : t.equals("R") ? 0.16f : 0.24f);
                        }
                        if (isToday) { cell.setViewVisibility(R.id.c_ring, View.VISIBLE); tint(cell, R.id.c_ring, accent, 1f); }
                        cell.setTextViewText(R.id.c_num, String.valueOf(dd));
                        cell.setTextColor(R.id.c_num, isToday && t != null ? Color.WHITE : text);
                        size(cell, R.id.c_num, num);
                        if (hol) { cell.setViewVisibility(R.id.c_dot, View.VISIBLE); tint(cell, R.id.c_dot, isToday ? Color.WHITE : shiftColor("H"), 1f); }
                    }
                    row.addView(R.id.w_row, cell);
                }
                rv.addView(R.id.w_grid, row);
            }
        }

        /* ---------- small ---------- */
        void small(RemoteViews rv) {
            rv.setViewVisibility(R.id.w_small, View.VISIBLE);
            long td = today();
            String t = typeOf(td); boolean hol = inRanges("hol", td);
            String k = t != null ? t : hol ? "H" : null;
            tint(rv, R.id.w_band_bg, k != null ? shiftColor(k) : muted, dark ? 0.3f : 0.18f);
            float bandH = (H - 12) * 0.56f;
            rv.setViewVisibility(rtl ? R.id.w_emoL : R.id.w_emoR, View.GONE);
            rv.setViewVisibility(rtl ? R.id.w_emoR : R.id.w_emoL, View.VISIBLE);
            rv.setViewVisibility(R.id.w_time, View.GONE);
            int emo = rtl ? R.id.w_emoR : R.id.w_emoL;
            rv.setTextViewText(emo, k != null ? emo(k) : "📅");
            size(rv, emo, Math.min(26, bandH * 0.4f));
            int g = (rtl ? Gravity.RIGHT : Gravity.LEFT) | Gravity.CENTER_VERTICAL;
            rv.setTextViewText(R.id.w_lab, label("today", "Today"));
            rv.setTextColor(R.id.w_lab, muted); rv.setInt(R.id.w_lab, "setGravity", g);
            size(rv, R.id.w_lab, Math.min(11, bandH * 0.2f));
            rv.setTextViewText(R.id.w_name, k != null ? shiftName(k) : "–");
            rv.setTextColor(R.id.w_name, text); rv.setInt(R.id.w_name, "setGravity", g);
            size(rv, R.id.w_name, Math.min(17, bandH * 0.3f));
            String time = k != null && (k.equals("M") || k.equals("E") || k.equals("N")) ? timesOf(k) : "";
            if (!time.isEmpty() && bandH >= 52) {
                rv.setViewVisibility(R.id.w_time, View.VISIBLE);
                rv.setTextViewText(R.id.w_time, "⁦" + time + "⁩");
                rv.setTextColor(R.id.w_time, text); rv.setInt(R.id.w_time, "setGravity", g);
            }

            // next days
            int n = W >= 250 ? 7 : W >= 200 ? 6 : 5;
            rv.removeAllViews(R.id.w_next);
            JSONArray wn = data.optJSONArray("wshort");
            for (int slot = 0; slot < n; slot++) {
                int i = rtl ? n - 1 - slot : slot;
                long day = td + 1 + i; String dt = typeOf(day);
                RemoteViews c = new RemoteViews(pkg, R.layout.widget_next);
                c.setTextViewText(R.id.n_wd, wn != null ? wn.optString(wd(day), "") : "");
                c.setTextColor(R.id.n_wd, muted);
                tint(c, R.id.n_bg, dt != null ? shiftColor(dt) : muted, dt != null ? (dark ? 0.4f : 0.3f) : 0.12f);
                c.setTextViewText(R.id.n_tx, dt != null ? emo(dt) : String.valueOf(civil(day)[2]));
                c.setTextColor(R.id.n_tx, text);
                rv.addView(R.id.w_next, c);
            }
        }

        static int[] civil(long z) {
            z += 719468; long era = (z >= 0 ? z : z - 146096) / 146097; long doe = z - era * 146097;
            long yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365; long y = yoe + era * 400;
            long doy = doe - (365 * yoe + yoe / 4 - yoe / 100); long mp = (5 * doy + 2) / 153;
            long d = doy - (153 * mp + 2) / 5 + 1; long m = mp + (mp < 10 ? 3 : -9);
            return new int[]{(int) (y + (m <= 2 ? 1 : 0)), (int) m, (int) d};
        }
        static int daysIn(int y, int m) { return (int) (dn(m == 12 ? y + 1 : y, m == 12 ? 1 : m + 1, 1) - dn(y, m, 1)); }
    }
}
