<?php

namespace App\Services;

class PurificationService
{
    public function sanitize(string $input): string
    {
        $stripped = strip_tags($input);
        return htmlspecialchars($stripped, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }
}
