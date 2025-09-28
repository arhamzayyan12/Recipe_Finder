# Recipe Finder

## Overview

Recipe Finder is a web-based application that helps users discover recipes based on ingredients they have available at home. Users can input a comma-separated list of ingredients, and the application fetches relevant recipes from the Spoonacular API. The application features a clean, responsive interface with a gradient background and modern UI elements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Vanilla HTML, CSS, and JavaScript
- **Design Pattern**: Single-page application with DOM manipulation
- **UI Components**: Search input, results grid, loading states, and error handling
- **Styling Approach**: CSS3 with gradients, flexbox layouts, and responsive design
- **State Management**: Simple JavaScript variables to track search state and results

### API Integration
- **External API**: Spoonacular Recipe API for recipe data
- **Authentication**: API key-based authentication
- **Endpoint**: Uses the `findByIngredients` endpoint to search recipes
- **Data Flow**: User input → API request → JSON response → DOM rendering

### User Experience Features
- **Input Handling**: Comma-separated ingredient parsing with cleanup
- **Loading States**: Visual feedback during API calls with spinner animation
- **Error Handling**: User-friendly error messages for failed requests
- **Responsive Design**: Mobile-first approach with flexible layouts
- **Interactive Elements**: Enter key support, clear functionality, and disabled states

## External Dependencies

### APIs
- **Spoonacular API**: Primary recipe data source
  - Endpoint: `https://api.spoonacular.com/recipes/findByIngredients`
  - Authentication: API key required
  - Purpose: Recipe search based on available ingredients

### Browser APIs
- **DOM API**: Element manipulation and event handling
- **Fetch API**: HTTP requests to external recipe service
- **CSS3 Features**: Modern styling with gradients and animations

### Setup and Installation
- **app.py**: Main server file that starts the HTTP server on port 5000
- **requirements.txt**: Documents minimal dependencies for running the application
- **Quick Start**: Run `python app.py` to start the server instantly

### No Backend Infrastructure
- **Client-Side Only**: Pure frontend application with no server components
- **Static Hosting Compatible**: Can be deployed to any static file hosting service
- **No Database**: All data fetched from external API in real-time