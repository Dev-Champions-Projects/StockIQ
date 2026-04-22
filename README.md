# Stock Prediction Portal

A full-stack web application for stock price prediction, combining a modern React frontend, a Django REST backend, and a machine learning model (LSTM with Keras) for accurate stock forecasting.

---

## Screenshots

Here are some sample outputs from the StockIQ platform:

### Dashboard View
![Dashboard Screenshot](Resources/screenshots/stock_image1.png)

### Prediction Example
![Prediction Screenshot](Resources/screenshots/stock_image2.png)

### Moving Averages Visualization
![Moving Averages Screenshot](Resources/screenshots/stock_image3.png)


## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Frontend (React)](#frontend-react)
- [Backend (Django REST Framework)](#backend-django-rest-framework)
- [Machine Learning Model](#machine-learning-model)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Usage](#usage)
- [License](#license)

---

## Project Overview
StockIQ is an end-to-end platform that allows users to register, log in, and predict future stock prices using advanced machine learning. The backend exposes RESTful APIs, while the frontend provides a responsive, modern UI. The ML model is trained using LSTM (Long Short-Term Memory) networks with Keras, leveraging historical stock data.

## Features
- User authentication (register/login/logout)
- Secure dashboard for predictions
- Upload and visualize stock data
- Predict future prices using LSTM
- View moving averages (100-day, 200-day)
- Responsive, modern UI

## Tech Stack
- **Frontend:** React, Vite, Bootstrap 5, Custom CSS
- **Backend:** Django, Django REST Framework
- **Machine Learning:** Keras, TensorFlow, NumPy, Pandas, Matplotlib
- **Database:** SQLite (default, can be changed)

## Frontend (React)
- Located in `frontend-react/`
- Built with React and Vite for fast development
- Uses Bootstrap 5 and custom CSS for styling
- Handles authentication, routing, and API integration
- Main files: `src/App.jsx`, `src/components/`, `src/assets/css/style.css`

## Backend (Django REST Framework)
- Located in `backend-drf/`
- Django project with REST API endpoints
- Handles user registration, authentication, and prediction requests
- Main files: `manage.py`, `stock_prediction_main/`, `api/`, `accounts/`

## Machine Learning Model
- LSTM (Long Short-Term Memory) neural network
- Implemented with Keras (TensorFlow backend)
- Trained on historical stock data (e.g., `TSLA.csv`)
- Model file: `stock_prediction_model.keras`
- Predicts future stock prices and moving averages
- Model can be retrained with new data

## Project Structure
```
backend-drf/
  ├── db.sqlite3
  ├── manage.py
  ├── requirements.txt
  ├── stock_prediction_model.keras
  ├── accounts/
  ├── api/
  ├── stock_prediction_main/
frontend-react/
  ├── index.html
  ├── package.json
  ├── vite.config.js
  ├── src/
Resources/
  ├── auto_sales_data.csv
  ├── TSLA.csv
  ├── keras_model.keras
  ├── stock_prediction_using_LSTM.ipynb
  └── ...
```

## Setup & Installation

### 1. Clone the Repository
```
git clone <repo-url>
cd stockiq
```

### 2. Backend Setup (Django)
```
cd backend-drf
python -m venv venv
venv\Scripts\activate  # On Windows
source venv/bin/activate  # On Mac/Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 3. Frontend Setup (React)
```
cd ../frontend-react
npm install
npm run dev
```

### 4. Environment Variables
- Configure `.env` files as needed for backend and frontend (API URLs, secrets, etc.)

## Usage
- Register a new user or log in
- Navigate to the dashboard
- Enter a stock ticker to get predictions
- View plots and moving averages

## License
This project is licensed under the MIT License.

---

**Authors:** Dev Champions

For questions or contributions, please open an issue or pull request.
