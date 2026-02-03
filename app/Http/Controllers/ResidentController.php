<?php

namespace App\Http\Controllers;

use App\Models\Resident;
use App\Models\Settings;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class ResidentController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $residentData = Resident::query()
            ->when($search, function ($query, $search) {
                $query->where('first_name', 'like', "%{$search}%")
                    ->orWhere('middle_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('present_address', 'like', "%{$search}%");
            })
            ->paginate(20)
            ->withQueryString(); // retain search in pagination links

        $settings = Settings::first();

        return Inertia::render('Resident/ManageResident', [
            'residentData' => $residentData,
            'search' => $search,
            'barangayName' => $settings,
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'id' => 'nullable|exists:residents,id',
            'first_name' => 'required|string|max:255',
            'middle_name' => 'nullable|string|max:255',
            'last_name' => 'required|string|max:255',
            'suffix' => 'nullable|string|max:10',
            'sex' => 'required|in:Male,Female',
            'religion' => 'nullable|string|max:100',
            'birthdate' => 'required|date',
            'civil_status' => 'required|string|max:100',
            'employment_status' => 'nullable|string|max:100',
            'occupation' => 'nullable|string|max:100',
            'monthly_salary' => 'nullable|string',
            'email' => 'nullable|email|max:255',
            'present_address' => 'required|string',
            'permanent_address' => 'required|string',
            'contact_number' => 'nullable|string|max:20',
            'image' => 'nullable',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $data = $validator->validated();

        $imagePath = null;

        if (!empty($data['id'])) {
            $resident = Resident::findOrFail($data['id']);
            if ($request->hasFile('image')) {
                if ($resident->image && Storage::disk('public')->exists($resident->image)) {
                    Storage::disk('public')->delete($resident->image);
                }
                $imagePath = $request->file('image')->store('resident_images', 'public');
            } else {
                $imagePath = is_string($request->image) ? $request->image : $resident->image;
            }

            $resident->update([
                ...$data,
                'image' => $imagePath,
            ]);

            return response()->json([
                'message' => 'Resident updated successfully.',
                'resident' => $resident,
            ], 200);
        }

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('resident_images', 'public');
        }

        $resident = Resident::create([
            ...$data,
            'image' => $imagePath,
        ]);

        return response()->json([
            'message' => 'Resident saved successfully.',
            'resident' => $resident,
        ], 200);
    }

    public function destroy($id)
    {
        $resident = Resident::findOrFail($id);
        if ($resident->image && Storage::disk('public')->exists($resident->image)) {
            Storage::disk('public')->delete($resident->image);
        }
        $resident->delete();

        return response()->json(['message' => 'Resident deleted successfully.']);
    }
}
