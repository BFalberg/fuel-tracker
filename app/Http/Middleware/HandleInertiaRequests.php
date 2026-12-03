<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Middleware;
use Symfony\Component\HttpFoundation\Response;

final class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Hand a message flashed with `->with('success', ...)` to Inertia's flash
     * data, so it reaches the page like one flashed with `Inertia::flash()`.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $success = $request->session()->get('success');

        if (is_string($success)) {
            Inertia::flash('success', $success);
        }

        return parent::handle($request, $next);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => function (): array {
                $quote = Inspiring::quotes()->random();

                return $this->splitQuote(is_string($quote) ? $quote : '');
            },
            'auth' => [
                'user' => $request->user(),
            ],
        ];
    }

    /**
     * Split an "Inspiring" quote into its message and author. The author is
     * the text after the last " - ", so a hyphenated name stays whole.
     *
     * @return array{message: string, author: string}
     */
    public function splitQuote(string $quote): array
    {
        if (! str_contains($quote, ' - ')) {
            return ['message' => mb_trim($quote), 'author' => ''];
        }

        return [
            'message' => mb_trim(Str::beforeLast($quote, ' - ')),
            'author' => mb_trim(Str::afterLast($quote, ' - ')),
        ];
    }
}
