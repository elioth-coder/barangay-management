<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Resident;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Transaction>
 */
class TransactionFactory extends Factory
{
    public function definition(): array
    {
        // Example certificate types & purposes
        $purposes = [
            'Employment',
            'Scholarship',
            'Financial Assistance',
            'Barangay Clearance',
            'Business Permit',
            'Travel',
            'Others',
        ];

        $purpose = $this->faker->randomElement($purposes);

        return [
            // Assuming you have residents in DB. If not, Resident::factory() can generate one.
            'resident_id' => Resident::factory(),

            'quantity' => $this->faker->numberBetween(1, 5),

            // If “Others”, we’ll create a random description; otherwise just use the chosen purpose
            'purpose' => $purpose === 'Others'
                ? $this->faker->sentence(3)
                : $purpose,

            'certificate_name' => $this->faker->randomElement([
                'Certificate of Residency',
                'Barangay Clearance',
                'Certificate of Indigency',
                'Business Permit',
                'Certificate of Good Moral Character',
            ]),
        ];
    }
}
