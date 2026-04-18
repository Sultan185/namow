<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:100', 'regex:/^[a-zA-Z\s\-]+$/'],
            'email' => ['required', 'string', 'email:rfc,dns', 'max:255'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
            'honeypot' => ['present', 'nullable', 'max:0'],
            'timestamp' => ['required', 'integer']
        ];
    }
    
    public function withValidator($validator): void
    {
        $validator->after(function ($validator) {
            $timestamp = $this->input('timestamp');
            $currentTime = time();
            
            if ($currentTime - $timestamp < 3 || $currentTime - $timestamp > 7200) {
                $validator->errors()->add('timestamp', 'We detected rapid submission behavior. Please take a moment before sending.');
            }
        });
    }

    public function messages(): array
    {
        return [
            'name.regex' => 'Please enter a genuine name using valid characters.',
            'email.dns' => 'The provided email domain does not exist or cannot receive mail. Please use a real email.',
            'email.email' => 'Please enter a standard valid email address.',
            'message.min' => 'Your encrypted message must be at least 10 characters long.',
        ];
    }
}
