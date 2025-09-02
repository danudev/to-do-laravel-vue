# 📝 Todo Laravel Vue Application

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel">
  <img src="https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D" alt="Vue.js">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
</p>

<p align="center">
  A modern, full-stack todo application built with Laravel backend API and Vue.js frontend with authentication and real-time features.
</p>

## ✨ Features

- 🔐 **User Authentication** - Register, login, logout with Laravel Sanctum
- 📝 **Todo Management** - Create, read, update, delete todos
- 🖼️ **Image Support** - Upload and display images for todos
- ✅ **Task Status** - Mark todos as completed or incomplete
- 🔒 **User Authorization** - Users can only access their own todos
- 📱 **Responsive Design** - Mobile-friendly interface with Tailwind CSS
- ⚡ **Real-time Updates** - Seamless user experience with Vue.js
- 🛡️ **Security** - Input validation, XSS protection, and secure API endpoints

## 🚀 Tech Stack

### Backend
- **Laravel 12.0** - PHP web framework
- **Laravel Sanctum** - API authentication
- **SQLite** - Database (easily configurable to other databases)
- **PHP 8.2+** - Programming language

### Frontend
- **Vue.js 3.5** - Progressive JavaScript framework
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Vite 7.0** - Fast build tool and dev server
- **Axios** - HTTP client for API communication

## 📋 Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js & npm
- SQLite (or your preferred database)

## 🛠️ Installation

### 1. Clone the Repository
```bash
git clone https://github.com/danudev/to-do-laravel-vue.git
cd to-do-laravel-vue
```

### 2. Backend Setup
```bash
# Install PHP dependencies
composer install

# Create environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Create SQLite database
touch database/database.sqlite

# Run migrations
php artisan migrate
```

### 3. Frontend Setup
```bash
# Install JavaScript dependencies
npm install
```

## 🏃‍♂️ Running the Application

### Development Mode (Recommended)
Run both backend and frontend concurrently:
```bash
composer run dev
```

This command starts:
- Laravel development server (http://localhost:8000)
- Queue worker for background jobs
- Log monitoring with Pail
- Vite development server for hot module replacement

### Manual Setup
If you prefer to run services separately:

**Backend:**
```bash
php artisan serve
```

**Frontend:**
```bash
npm run dev
```

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/register     - Register a new user
POST /api/login        - Login user
POST /api/logout       - Logout user (requires auth)
GET  /api/user         - Get authenticated user data (requires auth)
```

### Todo Endpoints
```
GET    /api/todos        - Get user's todos (requires auth)
POST   /api/todos        - Create new todo (requires auth)
GET    /api/todos/{id}   - Get specific todo (requires auth)
PUT    /api/todos/{id}   - Update todo (requires auth)
DELETE /api/todos/{id}   - Delete todo (requires auth)
```

### Request/Response Examples

**Create Todo:**
```json
POST /api/todos
{
  "title": "Learn Vue.js",
  "description": "Complete the Vue.js tutorial",
  "image": "file_upload_optional"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Vue.js",
    "description": "Complete the Vue.js tutorial",
    "completed": false,
    "image_path": "/storage/todos/image.jpg",
    "created_at": "2025-09-02T10:00:00Z"
  }
}
```

## 🗄️ Database Schema

### Users Table
- `id` - Primary key
- `name` - User's full name
- `email` - Email address (unique)
- `password` - Hashed password
- `email_verified_at` - Email verification timestamp
- `created_at`, `updated_at` - Timestamps

### Todos Table
- `id` - Primary key
- `title` - Todo title
- `description` - Todo description (optional)
- `image_path` - Path to uploaded image (optional)
- `completed` - Boolean status
- `user_id` - Foreign key reference to users
- `created_at`, `updated_at` - Timestamps

## 🧪 Testing

Run the test suite:
```bash
# Run all tests
php artisan test

# Or using the composer script
composer run test
```

## 🚀 Production Deployment

### 1. Build Frontend Assets
```bash
npm run build
```

### 2. Optimize Laravel
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### 3. Environment Configuration
Update your `.env` file with production settings:
- Set `APP_ENV=production`
- Configure database connection
- Set proper `APP_URL`
- Configure file storage settings

## 📁 Project Structure

```
├── app/
│   ├── Http/Controllers/    # API Controllers
│   ├── Models/             # Eloquent Models
│   ├── Policies/           # Authorization Policies
│   └── Http/Requests/      # Form Requests & Validation
├── resources/
│   ├── js/
│   │   ├── components/     # Vue Components
│   │   └── App.vue        # Main Vue App
│   └── css/               # Tailwind CSS
├── routes/
│   ├── api.php            # API Routes
│   └── web.php            # Web Routes
├── database/
│   └── migrations/        # Database Migrations
└── public/                # Public Assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 Additional Documentation

- [DOCUMENTATION.md](DOCUMENTATION.md) - Comprehensive technical documentation
- [PROJECT_PLANNING_TEMPLATE.md](PROJECT_PLANNING_TEMPLATE.md) - Complete project planning template
- [SOLO_DEV_PLANNING.md](SOLO_DEV_PLANNING.md) - Simplified planning guide for solo developers

## 🐛 Issues & Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/danudev/to-do-laravel-vue/issues) section
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

## 🌟 Features Roadmap

- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] File attachments
- [ ] Search and filtering
- [ ] Pagination for large todo lists
- [ ] Real-time collaboration
- [ ] Email notifications
- [ ] Mobile app (React Native/Flutter)

## 👨‍💻 Developer

**Anggi Danu Saputra**  
- GitHub: [@danudev](https://github.com/danudev)
- Email: danusaputra068@gmail.com

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
