<?php
// database/seeders/ResidentSeeder.php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Resident;

class ResidentSeeder extends Seeder
{
    public function run(): void
    {
        Resident::factory()->count(50)->create();
    }
}
