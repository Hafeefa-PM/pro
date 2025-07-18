# Back to You - Lost & Found Application API Documentation

## Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Backend API](#backend-api)
4. [Frontend Components](#frontend-components)
5. [Database Schema](#database-schema)
6. [Setup Instructions](#setup-instructions)
7. [Usage Examples](#usage-examples)

## Overview

The "Back to You" application is a Lost & Found platform that allows users to report lost or found items with images. The application consists of a React.js frontend and an Express.js backend with MongoDB for data persistence.

### Key Features
- Report lost items with images
- Report found items with images
- View all reported items in a grid layout
- Image upload and storage
- Responsive design

## Architecture

```
┌─────────────────┐    HTTP/REST API    ┌─────────────────┐
│   React Client  │ ◄─────────────────► │  Express Server │
│   (Frontend)    │                     │   (Backend)     │
└─────────────────┘                     └─────────────────┘
                                                 │
                                                 ▼
                                        ┌─────────────────┐
                                        │   MongoDB       │
                                        │   (Database)    │
                                        └─────────────────┘
```

- **Frontend**: React.js with CSS3
- **Backend**: Express.js with Multer for file uploads
- **Database**: MongoDB with Mongoose ODM
- **File Storage**: Local file system (uploads/ directory)

## Backend API

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Create New Item
**POST** `/api/items`

Creates a new lost or found item entry with an uploaded image.

**Headers:**
```
Content-Type: multipart/form-data
```

**Request Body (FormData):**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| title | string | Yes | Title of the item |
| description | string | Yes | Detailed description of the item |
| type | string | Yes | Either "Lost" or "Found" |
| location | string | Yes | Location where item was lost/found |
| image | file | Yes | Image file of the item |

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Blue Backpack",
  "description": "A blue Nike backpack with laptop compartment",
  "type": "Lost",
  "location": "Central Park",
  "image": "1703123456789.jpg",
  "date": "2024-01-15T10:30:00.000Z"
}
```

**Status Codes:**
- `200 OK`: Item created successfully
- `400 Bad Request`: Missing required fields
- `500 Internal Server Error`: Server error

**Example:**
```javascript
const formData = new FormData();
formData.append('title', 'Blue Backpack');
formData.append('description', 'A blue Nike backpack');
formData.append('type', 'Lost');
formData.append('location', 'Central Park');
formData.append('image', imageFile);

const response = await fetch('http://localhost:5000/api/items', {
  method: 'POST',
  body: formData
});
```

#### 2. Get All Items
**GET** `/api/items`

Retrieves all lost and found items, sorted by date (newest first).

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Blue Backpack",
    "description": "A blue Nike backpack with laptop compartment",
    "type": "Lost",
    "location": "Central Park",
    "image": "1703123456789.jpg",
    "date": "2024-01-15T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "iPhone 12",
    "description": "Black iPhone 12 with cracked screen",
    "type": "Found",
    "location": "Coffee Shop",
    "image": "1703123456790.jpg",
    "date": "2024-01-14T15:20:00.000Z"
  }
]
```

**Status Codes:**
- `200 OK`: Items retrieved successfully
- `500 Internal Server Error`: Server error

**Example:**
```javascript
const response = await fetch('http://localhost:5000/api/items');
const items = await response.json();
```

#### 3. Static File Serving
**GET** `/uploads/{filename}`

Serves uploaded image files.

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| filename | string | Name of the image file |

**Example:**
```
http://localhost:5000/uploads/1703123456789.jpg
```

## Frontend Components

### App Component
**Location:** `client/src/App.js`

The main application component that manages the entire Lost & Found interface.

#### State Management
```javascript
const [items, setItems] = useState([]);           // Array of all items
const [form, setForm] = useState({                // Form state
  title: '', 
  description: '', 
  type: 'Lost', 
  location: '' 
});
const [image, setImage] = useState(null);         // Selected image file
```

#### Methods

##### `useEffect` - Data Fetching
```javascript
useEffect(() => {
  axios.get('http://localhost:5000/api/items').then(res => setItems(res.data));
}, []);
```
**Purpose**: Loads all items when component mounts
**Dependencies**: Empty array (runs once)

##### `handleSubmit` - Form Submission
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  for (const key in form) formData.append(key, form[key]);
  formData.append('image', image);

  const res = await axios.post('http://localhost:5000/api/items', formData);
  setItems([res.data, ...items]);
  setForm({ title: '', description: '', type: 'Lost', location: '' });
  setImage(null);
};
```
**Purpose**: Handles form submission and creates new items
**Parameters**: `e` (Event) - Form submit event
**Side Effects**: 
- Submits data to API
- Updates local state
- Resets form

#### UI Elements

##### Form Section
```jsx
<form onSubmit={handleSubmit} className="form">
  <input placeholder="Title" value={form.title} 
         onChange={e => setForm({ ...form, title: e.target.value })} required />
  <textarea placeholder="Description" value={form.description} 
            onChange={e => setForm({ ...form, description: e.target.value })} required />
  <select value={form.type} 
          onChange={e => setForm({ ...form, type: e.target.value })}>
    <option>Lost</option>
    <option>Found</option>
  </select>
  <input placeholder="Location" value={form.location} 
         onChange={e => setForm({ ...form, location: e.target.value })} required />
  <input type="file" onChange={e => setImage(e.target.files[0])} required />
  <button type="submit">Submit</button>
</form>
```

**Form Fields:**
- **Title Input**: Text input for item title (required)
- **Description Textarea**: Multi-line text for item description (required)
- **Type Select**: Dropdown to choose "Lost" or "Found" (required)
- **Location Input**: Text input for location (required)
- **File Input**: File picker for item image (required)
- **Submit Button**: Submits the form

##### Items Display Section
```jsx
<div className="items">
  {items.map((item) => (
    <div key={item._id} className="item">
      <img src={`http://localhost:5000/uploads/${item.image}`} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <span>{item.type} @ {item.location}</span>
    </div>
  ))}
</div>
```

**Item Card Components:**
- **Image**: Displays the uploaded item image
- **Title**: Item title as h3 heading
- **Description**: Item description paragraph
- **Type & Location**: Shows if item is lost/found and location

## Database Schema

### Item Model
**Collection:** `items`

```javascript
const ItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String, 
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Lost', 'Found']
  },
  location: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});
```

**Field Descriptions:**
| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| title | String | Item title | Required |
| description | String | Item description | Required |
| type | String | "Lost" or "Found" | Required, enum |
| location | String | Location info | Required |
| image | String | Image filename | Required |
| date | Date | Creation timestamp | Auto-generated |

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Environment Variables
Create a `.env` file in the server directory:
```
MONGO_URI=mongodb://localhost:27017/backtoyou
PORT=5000
```

### Backend Setup
```bash
cd server
npm install express mongoose cors multer dotenv
mkdir uploads
node index.js
```

### Frontend Setup
```bash
cd client
npm install react axios
npm start
```

### Dependencies

#### Backend Dependencies
```json
{
  "express": "Server framework",
  "mongoose": "MongoDB ODM",
  "cors": "Cross-origin resource sharing",
  "multer": "File upload middleware",
  "dotenv": "Environment variables"
}
```

#### Frontend Dependencies
```json
{
  "react": "UI library", 
  "axios": "HTTP client"
}
```

## Usage Examples

### Complete Item Submission Flow

#### 1. User fills out the form:
```javascript
// User interactions update form state
setForm({
  title: "MacBook Pro",
  description: "13-inch MacBook Pro with Touch Bar",
  type: "Lost",
  location: "University Library"
});
setImage(selectedFile);
```

#### 2. Form submission:
```javascript
// On form submit
const formData = new FormData();
formData.append('title', 'MacBook Pro');
formData.append('description', '13-inch MacBook Pro with Touch Bar');
formData.append('type', 'Lost');
formData.append('location', 'University Library');
formData.append('image', imageFile);

// API call
const response = await axios.post('http://localhost:5000/api/items', formData);
```

#### 3. Backend processing:
```javascript
// Server receives multipart/form-data
// Multer processes the image upload
// Item is saved to MongoDB
const newItem = new Item({
  title: req.body.title,
  description: req.body.description,
  type: req.body.type,
  location: req.body.location,
  image: req.file.filename  // Generated by multer
});
await newItem.save();
```

#### 4. UI update:
```javascript
// Frontend receives response and updates state
setItems([response.data, ...items]);  // Prepend new item
setForm({ title: '', description: '', type: 'Lost', location: '' });
setImage(null);
```

### Retrieving and Displaying Items

#### API Call:
```javascript
const response = await axios.get('http://localhost:5000/api/items');
const allItems = response.data;
```

#### Rendering Items:
```jsx
{allItems.map(item => (
  <div key={item._id} className="item">
    <img src={`http://localhost:5000/uploads/${item.image}`} 
         alt={item.title} />
    <h3>{item.title}</h3>
    <p>{item.description}</p>
    <span>{item.type} @ {item.location}</span>
  </div>
))}
```

### Error Handling Examples

#### Frontend Error Handling:
```javascript
try {
  const response = await axios.post('http://localhost:5000/api/items', formData);
  setItems([response.data, ...items]);
} catch (error) {
  console.error('Error submitting item:', error);
  alert('Failed to submit item. Please try again.');
}
```

#### Backend Error Handling:
```javascript
app.post('/api/items', upload.single('image'), async (req, res) => {
  try {
    const newItem = new Item({ /* ... */ });
    await newItem.save();
    res.json(newItem);
  } catch (error) {
    console.error('Error saving item:', error);
    res.status(500).json({ error: 'Failed to save item' });
  }
});
```

## File Upload Configuration

### Multer Configuration
```javascript
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');  // Save to uploads directory
  },
  filename: function (req, file, cb) {
    // Generate unique filename with timestamp
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage: storage });
```

### Supported File Types
- Images: .jpg, .jpeg, .png, .gif
- Maximum file size: Default multer limit (no explicit limit set)

## API Response Examples

### Successful Item Creation
```http
POST /api/items
Status: 200 OK

{
  "_id": "64a5b8c123456789abcdef01",
  "title": "Blue Backpack",
  "description": "Nike backpack with laptop compartment",
  "type": "Lost",
  "location": "Central Park",
  "image": "1703123456789.jpg",
  "date": "2024-01-15T10:30:00.000Z"
}
```

### All Items Response
```http
GET /api/items
Status: 200 OK

[
  {
    "_id": "64a5b8c123456789abcdef01",
    "title": "Blue Backpack", 
    "description": "Nike backpack with laptop compartment",
    "type": "Lost",
    "location": "Central Park",
    "image": "1703123456789.jpg",
    "date": "2024-01-15T10:30:00.000Z"
  },
  {
    "_id": "64a5b8c123456789abcdef02",
    "title": "iPhone 12",
    "description": "Black iPhone with cracked screen",
    "type": "Found", 
    "location": "Coffee Shop",
    "image": "1703123456790.jpg",
    "date": "2024-01-14T15:20:00.000Z"
  }
]
```

---

**Note**: This documentation covers all public APIs, components, and functionality available in the Back to You Lost & Found application. The application is designed for local development and would require additional security and production considerations for deployment.