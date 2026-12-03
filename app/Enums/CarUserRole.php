<?php

declare(strict_types=1);

namespace App\Enums;

/**
 * A user's membership on a car. The owner manages the car and its members;
 * a co-driver shares the car's refuel and expense ledger.
 */
enum CarUserRole: string
{
    case Owner = 'owner';
    case CoDriver = 'co_driver';
}
