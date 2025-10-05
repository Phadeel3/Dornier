<?php

namespace App\Http\Controllers;

use App\Models\Delegation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DelegationController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $users = \App\Models\User::where('department_id', $user->department_id)
            ->where('id', '!=', $user->id)
            ->get();
        $delegations = Delegation::with('delegate')
            ->where('delegator_id', auth()->id())
            ->get();

        return Inertia::render('Delegations/Index', [
            'delegations' => $delegations,
            'users' => $users,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'delegate_id' => 'required|exists:users,id',
            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',
        ]);

        $hasActive = \App\Models\Delegation::where('delegate_id', auth()->id())
            ->where('active', true)
            ->exists();

        if ($hasActive) {
            return back()->withErrors([
                'delegate_id' => 'This user already has an active delegation.',
            ]);
        }

        $delegation = Delegation::create([
            'delegator_id' => auth()->id(),
            'delegate_id' => $data['delegate_id'],
            'starts_at' => $data['starts_at'] ?? now(),
            'ends_at' => $data['ends_at'] ?? null,
            'active' => true,
        ]);

        // $delegation->delegate->notify(new \App\Notifications\DelegationCreated($delegation));

        return redirect()->route('delegations.index');
    }

    public function destroy(Delegation $delegation)
    {
        // $this->authorize('delete', $delegation); // optional policy check
        $delegation->update([
            'active' => false,
        ]);
        $delegation->delete(); // Soft delete

        return redirect()->route('delegations.index');
    }
}
