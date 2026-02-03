<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('residents', function (Blueprint $table) {
            $table->id();
            $table->string('first_name');
            $table->string('middle_name')->nullable();
            $table->string('last_name');
            $table->string('suffix')->nullable();
            $table->enum('sex', ['Male', 'Female']);
            $table->string('religion')->nullable();
            $table->date('birthdate');
            $table->string('civil_status');

            $table->string('employment_status')->nullable();
            $table->string('occupation')->nullable();
            $table->string('monthly_salary')->nullable();

            $table->string('email')->nullable();
            $table->text('permanent_address');
            $table->text('present_address');
            $table->string('contact_number')->nullable();

            $table->string('image')->nullable(); // store path or filename

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('residents');
    }
};
