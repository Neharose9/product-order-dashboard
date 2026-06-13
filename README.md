# Product Management & Order Management Dashboard

## Overview

A responsive dashboard application built with React, TypeScript, Tailwind CSS, and FastAPI. The application provides product management and order management functionality with dashboard analytics.

## Features

### Dashboard

* Product statistics
* Order distribution pie chart
* Revenue analytics
* Responsive dashboard layout

### Product Management

* View products
* Add new products
* Edit existing products
* Search products
* Product status management

### Order Management

* View orders
* Filter orders by status
* Update order status
* View order details in modal
* Order distribution visualization

## Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Recharts
* Context API

### Backend

* FastAPI
* Python
* REST API

## Project Structure

frontend/

* src/

  * components/
  * pages/
  * context/
  * api/
  * layouts/

backend/

* main.py

## Setup Instructions

### Backend

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```

Backend runs on:

http://127.0.0.1:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

http://localhost:5173

## API Endpoints

### Products

* GET /products
* POST /products
* PUT /products/{id}

### Orders

* GET /orders
* POST /orders

## Notes

* Product and order data are currently stored in memory for demonstration purposes.
* The dashboard is fully responsive and supports mobile navigation.
* Order status changes update dashboard visualizations in real time.
