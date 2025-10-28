# FitMate

A full-stack application for personalized health and nutrition management, featuring diet tracking, calorie monitoring, and AI-powered chatbot assistance.

## Features

- User authentication and profile management
- Calorie tracking and monitoring
- AI-powered nutrition chatbot
- Personalized diet recommendations
- Mobile-responsive design
- Protected routes for authenticated users
- Modern UI with shadcn/ui components

## Tech Stack

### Frontend
- Next.js 
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Custom hooks for authentication and mobile responsiveness

### Backend
- Django
- Django REST Framework
- SQLite Database
- Machine Learning Model Integration (Linear Regression)
- Custom User Model

## Project Structure

```
├── frontend/               # Next.js frontend application
│   ├── app/               # Next.js app directory
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   └── styles/           # Global styles
│
├── backend/               # Django backend application
│   ├── ml_model/         # Machine learning model integration
│   ├── users/            # User management app
│   └── backend_main/     # Main Django settings
```

## Setup Instructions

### Backend Setup

1. Create and activate virtual environment:
```bash
python -m venv env
source env/bin/activate  # On Windows use: env\Scripts\activate
```

2. Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Start Django server:
```bash
python manage.py runserver
```

### Frontend Setup

1. Install frontend dependencies:
```bash
cd frontend
npm install
```

2. Run development server:
```bash
npm run dev
```


## Key Features Explained

### User Authentication
- Custom user model with extended profile information
- JWT-based authentication
- Protected routes in frontend

### Nutrition Tracking
- Calorie monitoring system
- Diet preference management
- Progress tracking

### AI Chatbot
- Integrated nutrition advice
- Diet recommendations
- Real-time interaction

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 👥 Authors

- Atharva Dudhe

## Acknowledgments

- shadcn/ui for the beautiful components
- Django community for the robust backend framework
- Next.js team for the amazing frontend framework