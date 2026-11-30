# 🍽️ PIE – Homemade Food Marketplace


  Discover homemade food. Support local food creators



  A full-stack food marketplace where people can discover homemade food, order from local providers, and share their own food with their community.

  🌐 <b>Live Website: https://pie-food.vercel.app/


---

## 📖 About the Project

PIE is a full-stack web application designed to connect customers with local homemade food providers. It allows users to explore homemade food, place orders, become food providers, and manage their food listings.

The platform includes a provider approval system, food management, order tracking, location-based functionality, and messaging, creating a complete marketplace experience.

## ✨ Features

### 👤 Authentication
- User registration and login
- JWT-based authentication
- Protected routes and APIs
- User profile management
- Password change functionality

### 🍲 Food Marketplace
- Browse available homemade foods
- Search food listings
- View food details, images, prices, and descriptions
- Upload food with multiple images
- Edit and delete food listings

### 🧑‍🍳 Provider System
- Apply to become a food provider
- Admin approval and rejection system
- Only approved providers can upload food
- Manage personal food listings

### 📦 Order Management
- Place food orders
- Choose quantity
- Select delivery or pickup
- Provide delivery address
- View personal orders
- Receive incoming orders as a provider
- Accept or reject orders
- Update order status

### 📍 Location Features
- Select and save location using an interactive map
- Store latitude and longitude
- Update or delete saved locations
- Configure delivery radius
- Location-based provider discovery

### 💬 Messaging
- Chat between users
- Send and receive messages
- Real-time communication using Socket.IO

### 📝 Profile Management
- Update personal information
- Edit bio and location
- Upload profile picture
- Change password

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Leaflet / OpenStreetMap

### Backend
- Node.js
- Express.js
- REST APIs
- Socket.IO

### Database
- MongoDB
- Mongoose

### Authentication & Storage
- JSON Web Token (JWT)
- bcrypt
- Cloudinary
- Multer

### Deployment
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

---

## 🏗️ Project Architecture

```text
PIE
│
├── Frontend
│   ├── React
│   ├── Pages
│   ├── Components
│   ├── CSS
│   └── API Integration
│
├── Backend
│   ├── Express Server
│   ├── Authentication
│   ├── Admin Management
│   ├── Provider Management
│   ├── Food Management
│   ├── Order Management
│   ├── Location APIs
│   └── Chat / Socket.IO
│
└── Database
    └── MongoDB
```

---

## 🔄 How PIE Works

1. A user creates an account and logs in.
2. The user explores homemade food available on the platform.
3. The user selects a food item and places an order.
4. Users interested in selling food can apply to become providers.
5. The administrator reviews and approves provider applications.
6. Approved providers can upload and manage their food listings.
7. Providers receive incoming orders and manage their order status.
8. Customers can track their orders and communicate with other users.

---

## 🚀 Live Demo

👉 **[Visit PIE – Homemade Food Marketplace](https://pie-food.vercel.app/)**

---

## 📂 GitHub Repository

👉 **[View PIE Source Code](https://github.com/abhishekkoda05-byte/PIE-food)**

---

## 🔮 Future Improvements

- Online payment integration
- Improved delivery tracking
- Enhanced location-based food recommendations
- Notifications for order updates
- Ratings and reviews
- Improved mobile responsiveness

---

## 👨‍💻 Developer

**Abhishek Koda**  
ECE Student | Full-Stack Developer

---

<p align="center">
  Made with ❤️ for homemade food and local communities.
</p>
