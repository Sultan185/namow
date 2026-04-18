<?php

namespace App\Services;

use App\Models\ContactMessage;
use Illuminate\Support\Facades\Log;

readonly class ContactService
{
    public function __construct(
        private PurificationService $purifier
    ) {}

    public function processSubmission(array $validatedData): ContactMessage
    {
        $sanitizedMessage = $this->purifier->sanitize($validatedData['message']);
        $sanitizedName = $this->purifier->sanitize($validatedData['name']);
        
        $contact = ContactMessage::create([
            'name' => $sanitizedName,
            'email' => $validatedData['email'],
            'message' => $sanitizedMessage,
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);

        Log::info('Secure contact submission processed', ['contact_id' => $contact->id]);

        return $contact;
    }
}
