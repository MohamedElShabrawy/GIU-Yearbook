<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StudentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        // The table says class_year, the API speaks classYear (like Angular).
        return [
            'id' => $this->id,
            'name' => $this->name,
            'faculty' => $this->faculty,
            'classYear' => $this->class_year,
            'quote' => $this->quote,
            'photo' => $this->photo,
            'featured' => $this->featured,
        ];
    }
}
