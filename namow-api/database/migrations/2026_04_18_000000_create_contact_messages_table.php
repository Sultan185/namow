<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('email')->index(); 
            $table->text('message');
            $table->ipAddress('ip_address')->nullable(); 
            $table->text('user_agent')->nullable();
            $table->boolean('is_resolved')->default(false);
            $table->timestamps(); 
            $table->softDeletes(); 
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_messages');
    }
};
