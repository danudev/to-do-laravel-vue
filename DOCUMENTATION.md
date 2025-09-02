# To-Do Laravel Vue Application

## Overview

Aplikasi To-Do yang dibangun dengan Laravel sebagai backend API dan Vue.js sebagai frontend. Aplikasi ini memungkinkan pengguna untuk mengelola daftar tugas (todo) dengan fitur autentikasi dan otorisasi.

## Tech Stack

### Backend
- **Laravel 12.0** - PHP Framework
- **Laravel Sanctum** - API Authentication
- **PHP 8.2+** - Programming Language
- **SQLite** - Database (default)

### Frontend
- **Vue.js 3.5** - Frontend Framework
- **Vite 7.0** - Build Tool
- **Tailwind CSS 4.0** - CSS Framework
- **Axios** - HTTP Client

## Fitur Aplikasi

### Authentication
- User registration
- User login/logout
- Token-based authentication menggunakan Laravel Sanctum
- Automatic token verification
- Browser navigation protection

### Todo Management
- Create todo dengan title, description, dan image
- Read todos (list dan detail)
- Update todo
- Delete todo
- Mark todo sebagai completed/incomplete
- Todo filtering berdasarkan user (policy protection)

## Struktur Database

### Users Table
- `id` - Primary key
- `name` - Nama user
- `email` - Email (unique)
- `password` - Password (hashed)
- `email_verified_at` - Email verification timestamp
- `created_at`, `updated_at` - Timestamps

### Todos Table
- `id` - Primary key
- `title` - Judul todo
- `description` - Deskripsi todo
- `image_path` - Path gambar (nullable)
- `completed` - Status completed (boolean)
- `user_id` - Foreign key ke users table
- `created_at`, `updated_at` - Timestamps

## API Endpoints

### Authentication Routes
```
POST /api/register - Register user baru
POST /api/login    - Login user
POST /api/logout   - Logout user (protected)
GET  /api/user     - Get user data (protected)
```

### Todo Routes (Protected)
```
GET    /api/todos     - Get semua todos user
POST   /api/todos     - Create todo baru
GET    /api/todos/{id} - Get todo spesifik
PUT    /api/todos/{id} - Update todo
DELETE /api/todos/{id} - Delete todo
```

## Struktur File Backend

### Models
- `app/Models/User.php` - User model dengan relasi ke todos
- `app/Models/Todo.php` - Todo model dengan relasi ke user

### Controllers
- `app/Http/Controllers/AuthController.php` - Handling authentication
- `app/Http/Controllers/TodoController.php` - CRUD operations untuk todos

### Requests
- `app/Http/Requests/LoginRequest.php` - Validasi login
- `app/Http/Requests/RegisterRequest.php` - Validasi register
- `app/Http/Requests/StoreTodoRequest.php` - Validasi create todo
- `app/Http/Requests/UpdateTodoRequest.php` - Validasi update todo

### Resources
- `app/Http/Resources/UserResource.php` - Format response user data
- `app/Http/Resources/TodoResource.php` - Format response todo data

### Policies
- `app/Policies/TodoPolicy.php` - Authorization untuk todo operations

## Struktur File Frontend

### Components
- `resources/js/App.vue` - Main application component
- `resources/js/components/LoginForm.vue` - Form login
- `resources/js/components/RegisterForm.vue` - Form register  
- `resources/js/components/TodoApp.vue` - Main todo application

### Features
- Single Page Application (SPA)
- Reactive state management
- Token-based authentication
- Responsive design dengan Tailwind CSS
- Form validation
- Error handling

## Setup & Installation

### Prerequisites
- PHP 8.2+
- Composer
- Node.js & npm
- SQLite (atau database lain sesuai konfigurasi)

### Backend Setup
```bash
# Install dependencies
composer install

# Setup environment
cp .env.example .env
php artisan key:generate

# Database setup
touch database/database.sqlite
php artisan migrate

# Start development server
php artisan serve
```

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Development Mode
```bash
# Run both backend dan frontend
composer run dev
```

## Configuration

### Environment Variables
- `APP_URL` - URL aplikasi
- `DB_CONNECTION` - Database connection
- `DB_DATABASE` - Database file path (untuk SQLite)

### API Configuration
Frontend dikonfigurasi untuk menggunakan API base URL yang dapat disesuaikan melalui `resources/js/config/api.js`.

## Security Features

- Password hashing
- API token authentication
- CSRF protection
- Input validation
- Authorization policies
- XSS protection melalui Laravel's built-in security

## Testing

```bash
# Run tests
composer run test
# atau
php artisan test
```

## Production Deployment

### Build Frontend
```bash
npm run build
```

### Optimize Backend
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Development Notes

- Aplikasi menggunakan SQLite sebagai default database untuk kemudahan development
- Frontend dan backend berjalan secara terpisah dalam development mode
- Token disimpan di localStorage untuk persistence
- Axios interceptor digunakan untuk automatic token handling
- Browser history API digunakan untuk navigation protection

## Future Enhancements

Beberapa fitur yang dapat ditambahkan:
- Image upload functionality
- Todo categories/tags
- Todo due dates
- Email notifications
- Search dan filtering
- Pagination untuk large datasets
- Real-time updates menggunakan websockets