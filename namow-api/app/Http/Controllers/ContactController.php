<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Services\ContactService;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function __construct(
        private readonly ContactService $contactService
    ) {}

    public function store(StoreContactRequest $request): JsonResponse
    {
        $this->contactService->processSubmission($request->validated());

        return response()->json([
            'status' => 'success',
            'message' => 'Thank you for contacting us. We will evaluate your message shortly.'
        ], 201);
    }

    public function index(): JsonResponse
    {
        $messages = \App\Models\ContactMessage::orderBy('created_at', 'desc')->paginate(50);
        return response()->json($messages);
    }
}
