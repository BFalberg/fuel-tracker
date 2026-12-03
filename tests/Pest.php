<?php

declare(strict_types=1);

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Sleep;
use Illuminate\Support\Str;
use Tests\TestCase;

$setUpTestEnvironment = function (): void {
    Str::createRandomStringsNormally();
    Str::createUuidsNormally();
    Http::preventStrayRequests();
    Process::preventStrayProcesses();
    Sleep::fake();

    $this->freezeTime();
};

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->beforeEach($setUpTestEnvironment)
    ->in('Feature', 'Unit/Actions', 'Unit/Middleware', 'Unit/Models', 'Unit/Policies');

/*
 * These tests boot the application but never touch the database. Unit/ArchTest.php
 * is left out on purpose: architecture tests need neither the application nor a database.
 */
pest()->extend(TestCase::class)
    ->beforeEach($setUpTestEnvironment)
    ->in('Unit/Providers');
