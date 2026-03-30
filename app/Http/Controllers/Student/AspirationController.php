<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class AspirationController extends Controller
{
    public function index(): Response
    {
        $aspirations = Auth::guard('student')->user()
            ->aspirations()
            ->with('category')
            ->latest()
            ->paginate(10);

        return Inertia::render('student/aspirations/index', [
            'aspirations' => $aspirations,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('student/aspirations/create', [
            'categories' => Category::all()
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'exists:categories,id'],
            'description' => ['required', 'string', 'min:10'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        Auth::guard('student')->user()->aspirations()->create([
            'category_id' => $validated['category_id'],
            'description' => $validated['description'],
            'photo_path' => $request->file('photo')?->store('aspirations', 'public'),
            'status' => 'pending',
        ]);

        return redirect()->route('student.aspirations.index')->with('message', 'Aspirasi berhasil dikirim.');
    }
    
    public function show(Aspiration $aspiration): Response
    {
        // Ensure student can only view their own aspiration
        if ($aspiration->student_id !== Auth::guard('student')->id()) {
            abort(403);
        }

        $aspiration->load('category');

        return Inertia::render('student/aspirations/show', [
            'aspiration' => [
                ...$aspiration->toArray(),
                'photo_url' => $aspiration->photo_path
                    ? Storage::url($aspiration->photo_path)
                    : null,
            ]
        ]);
    }
}
