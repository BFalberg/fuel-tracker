# Fuel Tracker

Fuel Tracker is a personal logbook for car running costs. You log each refuel or charge, and each bill such as tax, insurance, or a workshop visit. The app then shows what the car costs per month and per kilometer.

It handles petrol and diesel cars and electric cars in the same app. It is built mobile first and installs on your phone as an app.

| Dashboard | Monthly stats | Car costs |
| :---: | :---: | :---: |
| <img src=".github/screenshots/dashboard.png" width="250" alt="Dashboard with a monthly bar chart of charged kWh"> | <img src=".github/screenshots/dashboard-stats.png" width="250" alt="Dashboard stat cards for cost, efficiency, distance, and price per km"> | <img src=".github/screenshots/car-costs.png" width="250" alt="Car page with total cost of ownership"> |

## Features

- **Dashboard.** Pick a car and a month range to see charts of fuel or energy used, cost, efficiency, and distance. Stat cards show this month's cost, L/100 km or kWh/100 km, kilometers driven, and price per kilometer, each with a monthly average.
- **Fossil and electric cars.** An EV logs charges in kWh. A fossil car logs refuels in liters. Units and labels follow the car type.
- **Refuel log.** Each entry has the date, odometer reading, amount, price, and station. When you open the form at a station, it uses your location to select the nearest saved station. The form also shows the last odometer reading, and you can add a new station without leaving the form. You can filter the list by car.
- **Car expenses.** Log workshop visits, insurance, tax, add-ons, and subscriptions, such as a charging subscription.
- **Total cost of ownership.** The car page adds energy, other expenses, and purchase price less sale price. It shows the total cost and the cost per kilometer.
- **Gas stations.** Save stations with an address. The address is geocoded with OpenStreetMap, or the app fills it in from your current location when you stand at the station.
- **Shared cars.** An owner can add co-drivers to a car, so a household logs refuels in one place.
- **Archived cars.** Archive a car after you sell it. Its history and costs stay available.
- **Installable app.** Fuel Tracker is a PWA (progressive web app) with a service worker. It installs to the home screen, opens full screen, and shows an offline page when there is no connection.
- **Light and dark mode.**

| Cars | Refuels | Add a refuel |
| :---: | :---: | :---: |
| <img src=".github/screenshots/cars.png" width="250" alt="Car list with EV and fossil badges"> | <img src=".github/screenshots/refuels.png" width="250" alt="Refuel list with odometer, kWh, and price per entry"> | <img src=".github/screenshots/add-refuel.png" width="250" alt="Form to add a refuel"> |

Registration numbers, names, and station locations are blurred in the screenshots.

## Tech stack

- Laravel 13 on PHP 8.5, with business logic in single-purpose action classes in `app/Actions`
- Inertia v3 with React 19 and TypeScript
- Tailwind CSS v4 and Radix UI
- Recharts for the dashboard charts
- Laravel Wayfinder for typed routes in the frontend
- Pest for tests, and Pint, PHPStan, and Rector for code quality
