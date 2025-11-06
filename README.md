# Moviesverse 🎬

A React-based movie browsing application with dark mode, user reviews, and integration with The Movie Database (TMDb) API.

## Features

- **Browse Movies**: View popular, top-rated, and upcoming movies
- **Movie Details**: See full information including cast, ratings, and overview
- **Dark Mode**: Toggle between light and dark themes
- **Auto-Playing Carousel**: Homepage slider with popular movies
- **User Reviews**: Submit and view movie reviews
- **Responsive Design**: Works on all screen sizes

## Tech Stack

### Frontend
- React.js
- React Router DOM
- React Responsive Carousel
- React Loading Skeleton

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### API
- TMDb API (The Movie Database)

## Installation

### Prerequisites
- Node.js installed
- MongoDB installed and running
- TMDb API key (get free at [themoviedb.org](https://www.themoviedb.org/))

### Setup

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/moviesverse.git
cd moviesverse
```

2. **Install frontend dependencies:**
```bash
npm install
```

3. **Install backend dependencies:**
```bash
cd backend
npm install express mongoose cors
```

4. **Start MongoDB:**
```bash
mongod
```

5. **Start the backend server:**
```bash
cd backend
node index.js
```

6. **Start the React app:**
```bash
npm start
```

7. Open browser: `http://localhost:3000`

## Project Structure

```
moviesverse/
├── src/
│   ├── components/
│   │   ├── card/           # Movie card component
│   │   ├── header/         # Navigation header
│   │   └── movieList/      # Movie list display
│   ├── pages/
│   │   ├── home/           # Homepage with carousel
│   │   └── movieDetail/    # Individual movie page
│   ├── App.js              # Main app component
│   └── index.js            # Entry point
├── backend/
│   └── index.js            # Express server
└── public/
    └── form.html           # Review form
```

## Configuration

### API Key Setup
Replace the API key in the fetch URLs:
```javascript
// Current key in code
api_key=4e44d9029b1270a757cddc766a1bcb63

// Replace with your key
api_key=YOUR_API_KEY_HERE
```

### MongoDB Connection
Default connection string in `backend/index.js`:
```javascript
mongodb://localhost:27017/movieverseDB
```

## Features Breakdown

### Movie Categories
- **Popular**: Currently trending movies
- **Top Rated**: Highest rated movies of all time
- **Upcoming**: Movies releasing soon

### Movie Details Page
- Backdrop and poster images
- Title, tagline, and rating
- Runtime and release date
- Genre tags
- Overview/synopsis
- Production companies
- Links to homepage and IMDb
- User review submission

### Dark Mode
Click the moon/sun icon in header to toggle theme

### User Reviews
- Submit feedback via "Share your Thoughts"
- Store reviews in MongoDB
- View all submitted reviews

## API Endpoints

### Backend Routes
```
POST /api/reviews    - Submit a new review
GET  /api/reviews    - Fetch all reviews
```

## Dependencies

### Frontend
```json
"react": "^18.x",
"react-dom": "^18.x",
"react-router-dom": "^6.x",
"react-responsive-carousel": "^3.x",
"react-loading-skeleton": "^3.x"
```

### Backend
```json
"express": "^4.x",
"mongoose": "^6.x",
"cors": "^2.x"
```

## Review Schema

```javascript
{
  name: String,
  email: String,
  gender: String,
  genres: String,
  likes: String,
  dislikes: String,
  suggestions: String
}
```

## Usage

1. Browse movies on the homepage
2. Click any movie to view details
3. Use navigation to filter by category
4. Toggle dark mode with theme button
5. Submit reviews via "Share your Thoughts"
6. Click IMDb or Homepage buttons for external links

## Notes

- Requires active internet for TMDb API
- MongoDB must be running for review features
- API key is rate-limited (check TMDb limits)
- Backend runs on port 5000, frontend on port 3000

## License

MIT License

---

**Powered by TMDb API** 🎥
