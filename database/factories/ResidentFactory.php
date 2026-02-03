<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class ResidentFactory extends Factory
{
    public function definition(): array
    {
        $sex = $this->faker->randomElement(['Male', 'Female']);
        $firstName = $sex === 'Male'
            ? $this->faker->firstNameMale()
            : $this->faker->firstNameFemale();

        return [
            'first_name' => $firstName,
            'middle_name' => $this->faker->optional()->firstName(),
            'last_name' => $this->faker->lastName(),
            'suffix' => $this->faker->optional(0.2)->randomElement(['Jr.', 'Sr.', 'III', 'IV']),
            'sex' => $sex,
            'religion' => $this->faker->optional()->randomElement([
                'Roman Catholic','Iglesia ni Cristo','Born Again Christian','Muslim','Buddhist','Hindu','Aglipayan'
            ]),
            'birthdate' => $this->faker->dateTimeBetween('-80 years', '-18 years')->format('Y-m-d'),
            'civil_status' => $this->faker->randomElement(['Single','Married','Widowed','Separated']),
            'employment_status' => $this->faker->optional()->randomElement([
                'Employed','Unemployed','Self-employed','Retired','Student'
            ]),
            'occupation' => $this->faker->optional()->jobTitle(),
            'monthly_salary' => $this->faker->optional()->randomElement([
                'Below ₱10,000','₱10,001–₱20,000','₱20,001–₱30,000','₱30,001–₱50,000','Above ₱50,000'
            ]),

            // ✅ Use a ternary so we never call a method on null
            'email' => $this->faker->boolean(70) ? $this->faker->unique()->safeEmail() : null,

            'present_address' => $this->faker->address(),
            'permanent_address' => $this->faker->address(),
            'contact_number' => $this->faker->optional()->phoneNumber(),

            // keep as optional URL or set to null if you plan to upload real files
            'image' => $this->faker->boolean(40) ? $this->faker->imageUrl(640, 480, 'people', true, 'resident') : null,
        ];
    }
}
