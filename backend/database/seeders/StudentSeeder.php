<?php

namespace Database\Seeders;

use App\Models\Student;
use Illuminate\Database\Seeder;

class StudentSeeder extends Seeder
{
    /**
     * The 8 sample students of the old mock-api/students.json, for a new
     * database. If you already created students in Lab 9, this does nothing.
     */
    public function run(): void
    {
        if (Student::query()->exists()) {
            return;
        }

        $students = [
            ['Maya Hassan', 'Engineering', 'Build things that make a difference.', true],
            ['Adam Schneider', 'Informatics', 'The best code starts with a little curiosity.', true],
            ['Farah Adel', 'Design', "Make room for ideas that don't fit the brief.", true],
            ['Omar Khalil', 'Business', 'Good company makes every journey better.', true],
            ['Lina Weber', 'Engineering', 'Small steps. Bold possibilities.', false],
            ['Karim Youssef', 'Informatics', 'Stay curious. Keep building.', false],
            ['Nour Ibrahim', 'Business', 'Collect moments, not just milestones.', false],
            ['Youssef Samir', 'Design', 'This is only the first draft.', false],
        ];

        foreach ($students as [$name, $faculty, $quote, $featured]) {
            Student::create([
                'name' => $name,
                'faculty' => $faculty,
                'class_year' => 2028,
                'quote' => $quote,
                'featured' => $featured,
            ]);
        }
    }
}
