<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUserSignaturesTable extends Migration
{
    public function up()
    {
        Schema::create('user_signatures', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('signature_path');
            $table->string('original_filename');
            $table->timestamp('uploaded_at');
            $table->timestamps();
            
            $table->unique('user_id'); // One signature per user
        });
    }

    public function down()
    {
        Schema::dropIfExists('user_signatures');
    }
}