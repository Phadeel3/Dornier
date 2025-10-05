<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\UserSignature;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log; 
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SignatureController extends Controller
{
    public function upload(Request $request)
    {
        /** @var User $user */
        $user = Auth::user();
        
        if (!$user->hasSignatureUploadPermission()) {
            abort(403, 'You do not have permission to upload signatures.');
        }

        $request->validate([
            'signature' => 'required|image|mimes:png,jpg,jpeg|max:2048',
        ]);
        
        Log::info('Starting signature upload for user: ' . $user->id);
        
        // Delete existing signature if exists
        if ($user->signature) {
            Storage::delete('public/signatures/' . $user->signature->signature_path);
            $user->signature->delete();
            Log::info('Deleted existing signature');
        }

        // Store new signature
        $file = $request->file('signature');
        $filename = $user->id . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
        
        Log::info('Generated filename: ' . $filename);
        
        // Create directory if it doesn't exist
        $targetDir = storage_path('app/public/signatures');
        if (!file_exists($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        // Move file to correct location
        $file->move($targetDir, $filename);
        $stored = 'public/signatures/' . $filename;
        
        Log::info('File stored: ' . $stored);
        
        // Check if file actually exists
        $exists = file_exists($targetDir . '/' . $filename);
        Log::info('File exists after storage: ' . ($exists ? 'yes' : 'no'));

        UserSignature::create([
            'user_id' => $user->id,
            'signature_path' => $filename,
            'original_filename' => $file->getClientOriginalName(),
            'uploaded_at' => now(),
        ]);
        
        Log::info('Database record created');

        return back()->with('success', 'Signature uploaded successfully.');
    }

    public function delete()
    {
        /** @var User $user */
        $user = Auth::user();
        
        if (!$user->hasSignatureUploadPermission()) {
            abort(403, 'You do not have permission to delete signatures.');
        }
        
        if ($user->signature) {
            Storage::delete('public/signatures/' . $user->signature->signature_path);
            $user->signature->delete();
        }

        return back()->with('success', 'Signature deleted successfully.');
    }
}