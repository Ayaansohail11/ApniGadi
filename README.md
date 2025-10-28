<<<<<<< HEAD
# ApniGadi - MERN Stack Marketplace

A modern, interactive platform for buying and selling second-hand cars and bikes with Netflix-style UI and iPhone-style minimal design.

## 🚀 Features

- **User Authentication**: JWT-based secure login/signup
- **Vehicle Listings**: Create, edit, delete listings with image uploads
- **Advanced Filters**: Price range, mileage, vehicle type, brand search
- **Favorites System**: Save and manage favorite listings
- **Hot Deals**: Special carousel for featured listings
- **Dark/Light Mode**: Theme toggle with persistent storage
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Netflix-style UI**: Horizontal carousels and smooth animations

## 🛠️ Tech Stack

**Frontend:**
- React.js with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- Axios for API calls
- React Router for navigation
- React Toastify for notifications

**Backend:**
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- CORS for cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file and configure:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/apnigadi
JWT_SECRET=your_jwt_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🗂️ Project Structure

```
ApniGadi-MERN/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Listing.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── listings.js
│   │   └── favorites.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── ListingCard.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   └── CarouselRow.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── context/
│   │   │   ├── AuthContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── utils/
│   │   │   └── api.ts
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Listings
- `GET /api/listings` - Get all listings with filters
- `GET /api/listings/:id` - Get single listing
- `POST /api/listings` - Create new listing
- `PUT /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing
- `GET /api/listings/hot/deals` - Get hot deals

### Favorites
- `GET /api/favorites` - Get user favorites
- `POST /api/favorites/:listingId` - Add to favorites
- `DELETE /api/favorites/:listingId` - Remove from favorites

## 🎨 UI Features

- **Netflix-style Carousels**: Horizontal scrolling rows
- **Interactive Filters**: Live price and mileage sliders
- **Smooth Animations**: Framer Motion powered transitions
- **Dark/Light Mode**: Persistent theme switching
- **Responsive Grid**: Adaptive layout for all devices
- **Trust Badges**: Vehicle condition and history indicators

## 🚧 Upcoming Features

- [ ] Listing detail page with image gallery
- [ ] User profile with listing management
- [ ] Advanced search with location
- [ ] Seller ratings and reviews
- [ ] Real-time chat between buyers/sellers
- [ ] Email notifications
- [ ] Payment integration
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created with ❤️ for the ApniGadi marketplace platform.
=======
# ApniGadi
ApniGadi is a modern MERN Stack web application designed to provide a seamless experience for buying and selling second-hand cars and bikes. Built with React.js, Node.js, Express, and MongoDB, ApniGadi offers a premium, visually appealing platform inspired by Netflix’s modern layout and Apple’s minimalist iPhone design.
>>>>>>> c9570fd306b73c3e80fbbe553abb46b839c6292a
