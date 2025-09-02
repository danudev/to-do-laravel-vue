<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTodoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'completed' => 'boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'remove_image' => 'nullable|string',
        ];
    }

    /**
     * Get custom error messages for validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Todo title is required.',
            'title.max' => 'Todo title cannot exceed 255 characters.',
            'description.max' => 'Description cannot exceed 1000 characters.',
            'completed.boolean' => 'Completed field must be true or false.',
            'image.image' => 'The file must be an image.',
            'image.mimes' => 'Image must be a jpeg, png, jpg, gif, or webp file.',
            'image.max' => 'Image size cannot exceed 2MB.',
        ];
    }
}
