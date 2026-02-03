<?php

namespace App\Http\Controllers;

use App\Models\Settings;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index()
    {
        $settings = Settings::first();

        return Inertia::render('Settings/Settings', [
            'settings' => $settings ? [
                'name' => $settings->name,
                'theme' => $settings->theme,
                'logo_url' => $settings->logo ? asset('storage/'.$settings->logo) : null,
            ] : null,
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'logo' => 'nullable|image|max:2048',
            'theme' => 'required|string|in:dark,light',
        ]);

        $setting = Settings::first();

        if (!$setting) {
            $setting = new Settings();
        }

        $setting->name = $validated['name'];
        $setting->theme = $validated['theme'];

        if ($request->hasFile('logo')) {
            $path = $request->file('logo')->store('logos', 'public');
            $setting->logo = $path;
        }

        $setting->save();

        return back()->with('success', 'Settings updated.');
    }
}
