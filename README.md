# PropertyHub

PropertyHub is a modern Property Management System built with Laravel and React. The application helps manage properties, tenants, and user authentication with a secure and scalable architecture.

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-Framework-red?style=for-the-badge&logo=laravel" alt="Laravel">
  <img src="https://img.shields.io/badge/React-Frontend-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/MySQL-Database-orange?style=for-the-badge&logo=mysql" alt="MySQL">
</p>

---

## Features

- User Authentication & Authorization
- Property Management
- Tenant Management
- Role-Based Access Control
- REST API Integration
- Database Migrations & Seeders
- Responsive UI Design
- Secure Authentication System

---

## Tech Stack

- Laravel
- React.js
- MySQL
- Vite
- Tailwind CSS

---

## Installation

Clone the repository:

```bash
git clone https://github.com/dheeraj9363/PropertyHub.git
```

Go to the project directory:

```bash
cd PropertyHub
```

Install dependencies:

```bash
composer install
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Run migrations and seeders:

```bash
php artisan migrate --seed
```

Start the development server:

```bash
php artisan serve
npm run dev
```

---

## Project Structure

- `app/` - Application core logic
- `routes/` - Web and API routes
- `resources/` - Frontend assets and views
- `database/` - Migrations and seeders
- `public/` - Public assets

---

## Author

Developed by Dheeraj Kumar

---

## License

This project is open-sourced software licensed under the MIT license.
