package com.workroster.app;

import android.content.Context;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Receives the schedule from the web app and redraws the home-screen widgets. */
@CapacitorPlugin(name = "RosterWidget")
public class WidgetPlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        String data = call.getString("data");
        if (data == null) { call.reject("no data"); return; }
        Context ctx = getContext();
        ctx.getSharedPreferences(RosterWidget.PREFS, Context.MODE_PRIVATE).edit().putString("data", data).apply();
        RosterWidget.updateAll(ctx);
        call.resolve();
    }
}
