# Back to You - Lost & Found Application

A full-stack web application for reporting and finding lost items, built with React.js and Express.js.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Components](#components)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

The "Back to You" application helps people report lost items and found items with photos, making it easier to reconnect lost belongings with their owners. Users can submit detailed reports including images, descriptions, and location information.

## ✨ Features

- 📝 **Report Lost Items**: Submit detailed reports of lost items with photos
- 🔍 **Report Found Items**: Post found items to help reunite them with owners  
- 📷 **Image Upload**: Upload photos of items for better identification
- 📍 **Location Tracking**: Record where items were lost or found
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔄 **Real-time Updates**: See new reports instantly
- 🎨 **Clean UI**: Modern, user-friendly interface

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library for building the user interface
- **Axios** - HTTP client for API requests
- **CSS3** - Styling with Flexbox and Grid

### Backend  
- **Express.js** - Web framework for Node.js
- **Node.js** - JavaScript runtime
- **Multer** - File upload middleware
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB** - NoSQL database for storing item data
- **Mongoose** - MongoDB object modeling

### File Storage
- **Local File System** - Image storage in uploads directory

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd back-to-you-project
   ```

2. **Setup the backend**
   ```bash
   cd server
   npm install express mongoose cors multer dotenv
   mkdir uploads
   ```

3. **Configure environment variables**
   Create a `.env` file in the server directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/backtoyou
   PORT=5000
   ```

4. **Start the backend server**
   ```bash
   node index.js
   ```

5. **Setup the frontend**
   ```bash
   cd ../client
   npm install react axios
   ```

6. **Start the frontend development server**
   ```bash
   npm start
   ```

7. **Access the application**
   Open http://localhost:3000 in your browser

## 📚 Documentation

This project includes comprehensive documentation covering all aspects of the application:

### 📖 Main Documentation
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference with examples
- **[COMPONENT_REFERENCE.md](./COMPONENT_REFERENCE.md)** - Detailed React component documentation
- **[BACKEND_API_REFERENCE.md](./BACKEND_API_REFERENCE.md)** - In-depth backend API reference
- **[STYLING_GUIDE.md](./STYLING_GUIDE.md)** - CSS and styling documentation

### 🔗 Quick Links
- [API Endpoints](#api-endpoints-summary)
- [Component Overview](#component-overview)
- [Database Schema](#database-schema-summary)
- [Setup Instructions](#installation)

## 📁 Project Structure

```
back-to-you-project/
├── client/                 # React frontend
│   └── src/
│       ├── App.js         # Main React component
│       └── App.css        # Application styles
├── server/                # Express backend
│   ├── index.js          # Server entry point
│   └── uploads/          # Uploaded images storage
├── API_DOCUMENTATION.md   # Complete API documentation
├── COMPONENT_REFERENCE.md # React component reference
├── BACKEND_API_REFERENCE.md # Backend API reference
├── STYLING_GUIDE.md      # CSS and styling guide
└── README.md             # This file
```

## 🔗 API Endpoints Summary

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Body Type |
|--------|----------|-------------|-----------|
| GET | `/api/items` | Retrieve all items | - |
| POST | `/api/items` | Create new item | multipart/form-data |
| GET | `/uploads/{filename}` | Serve uploaded images | - |

### Example Usage

**Create an item:**
```bash
curl -X POST http://localhost:5000/api/items \
  -F "title=Lost Wallet" \
  -F "description=Brown leather wallet" \
  -F "type=Lost" \
  -F "location=Central Park" \
  -F "image=@wallet.jpg"
```

**Get all items:**
```bash
curl http://localhost:5000/api/items
```

## 🧩 Component Overview

### App Component (`client/src/App.js`)
The main React component that handles:
- **State Management**: Items list, form data, and image selection
- **API Integration**: Fetching and submitting data
- **User Interface**: Form for submissions and grid for displaying items

#### Key Features:
- Form validation with required fields
- Image upload with preview
- Real-time UI updates after submission
- Responsive grid layout for items

#### State Variables:
```javascript
const [items, setItems] = useState([]);        // All items from API
const [form, setForm] = useState({...});       // Form input values  
const [image, setImage] = useState(null);      // Selected image file
```

## 💾 Database Schema Summary

### Item Model
```javascript
{
  _id: ObjectId,           // Auto-generated MongoDB ID
  title: String,           // Item title (required)
  description: String,     // Item description (required)
  type: String,           // "Lost" or "Found" (required)
  location: String,       // Location information (required)
  image: String,          // Image filename (required)
  date: Date             // Creation timestamp (auto-generated)
}
```

## 🔧 Configuration

### Environment Variables
```env
# Required
MONGO_URI=mongodb://localhost:27017/backtoyou

# Optional (defaults to 5000)
PORT=5000
```

### File Upload Settings
- **Storage**: Local filesystem (`./uploads/`)
- **Naming**: Timestamp-based unique filenames
- **Types**: All file types accepted (images recommended)
- **Size**: No explicit limit (uses Multer defaults)

## 🎨 Styling Overview

The application uses a clean, modern design with:
- **Color Scheme**: Light gray background (`#f0f2f5`) with white cards
- **Layout**: Centered container with responsive grid
- **Typography**: Arial font family
- **Cards**: Rounded corners with subtle shadows
- **Images**: Fixed height (150px) with cover scaling

## 🚨 Error Handling

### Current Implementation
- Basic browser-level error handling
- No explicit error messages to users
- Server errors logged to console

### Recommended Improvements
- Add try/catch blocks around API calls
- Implement user-friendly error messages
- Add loading states for better UX
- Validate file types and sizes

## 🔒 Security Considerations

### Current Status
- Basic CORS enabled
- No input validation
- No file type restrictions
- No authentication required

### Production Recommendations
- Implement input validation and sanitization
- Restrict file uploads to images only
- Add rate limiting
- Implement user authentication
- Configure CORS for specific domains
- Add HTTPS support

## 📱 Browser Support

### Supported Features
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- JavaScript ES6+ features
- FileReader API for file uploads

### Known Issues
- CSS Grid limited support in IE
- Object-fit CSS property not supported in IE
- No polyfills included

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

### Development Guidelines
- Follow existing code style and structure
- Add documentation for new features
- Test thoroughly before submitting
- Update relevant documentation files

## 📄 License

This project is provided as-is for educational and demonstration purposes. Please check with the original authors before using in production environments.

## 🆘 Support

For questions, issues, or feature requests:
1. Check the documentation files in this repository
2. Review the API documentation for endpoint details
3. Examine the component reference for frontend guidance
4. Consult the styling guide for UI modifications

## 🚀 Deployment

### Development
- Frontend: `npm start` (typically runs on port 3000)
- Backend: `node index.js` (runs on port 5000)

### Production Considerations
- Build React app for production (`npm run build`)
- Set up process manager (PM2) for Node.js
- Configure reverse proxy (Nginx)
- Set up SSL certificates
- Use production MongoDB instance
- Implement proper logging and monitoring

---

**Built with ❤️ for helping people find their lost belongings**