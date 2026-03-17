<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('movies', function (Blueprint $table) {
            $table->id();
            $table->boolean('status')->default(false);
            $table->string('title_uk');
            $table->string('title_en');
            $table->string('description_uk');
            $table->string('description_en');
            $table->string('poster')->nullable();
            $table->string('youtube_trailer_id')->nullable();
            $table->year('release-year')->nullable();
            $table->date('watch_start')->nullable();
            $table->date('watch_end')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('movies');
    }
};
