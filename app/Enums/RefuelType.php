<?php

declare(strict_types=1);

namespace App\Enums;

/**
 * What a refuel put in the car: a charge for an electric car, fuel otherwise.
 */
enum RefuelType: string
{
    case Charge = 'charge';
    case Fossil = 'fossil';

    public static function forElectric(bool $isElectric): self
    {
        return $isElectric ? self::Charge : self::Fossil;
    }
}
