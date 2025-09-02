<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTodoRequest;
use App\Http\Requests\UpdateTodoRequest;
use App\Http\Resources\TodoResource;
use App\Models\Todo;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TodoController extends Controller
{
    use AuthorizesRequests;
    public function index()
    {
        $this->authorize('viewAny', Todo::class);
        
        $todos = auth()->user()->todos()->orderBy('created_at', 'desc')->get();
        
        return TodoResource::collection($todos);
    }

    public function store(StoreTodoRequest $request)
    {
        $this->authorize('create', Todo::class);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('todo-images', 'public');
        }

        $todo = auth()->user()->todos()->create([
            'title' => $request->validated()['title'],
            'description' => $request->validated()['description'] ?? null,
            'image_path' => $imagePath,
            'completed' => false,
        ]);

        return new TodoResource($todo);
    }

    public function show(Todo $todo)
    {
        $this->authorize('view', $todo);
        
        return new TodoResource($todo);
    }

    public function update(UpdateTodoRequest $request, Todo $todo)
    {
        $this->authorize('update', $todo);

        $imagePath = $todo->image_path;
        
        // Handle image removal
        if ($request->has('remove_image') && $request->remove_image == '1') {
            if ($todo->image_path) {
                Storage::disk('public')->delete($todo->image_path);
            }
            $imagePath = null;
        }
        
        // Handle new image upload
        if ($request->hasFile('image')) {
            if ($todo->image_path) {
                Storage::disk('public')->delete($todo->image_path);
            }
            $imagePath = $request->file('image')->store('todo-images', 'public');
        }

        $todo->update([
            'title' => $request->validated()['title'],
            'description' => $request->validated()['description'] ?? null,
            'image_path' => $imagePath,
            'completed' => $request->boolean('completed'),
        ]);

        return new TodoResource($todo);
    }

    public function destroy(Todo $todo)
    {
        $this->authorize('delete', $todo);
        
        if ($todo->image_path) {
            Storage::disk('public')->delete($todo->image_path);
        }

        $todo->delete();

        return response()->json([
            'message' => 'Todo deleted successfully'
        ], 200);
    }
}
