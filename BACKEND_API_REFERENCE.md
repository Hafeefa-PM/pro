# Backend API Reference

## Express.js Server (`server/index.js`)

### Dependencies and Imports
```javascript
const express = require('express');      // Web framework
const mongoose = require('mongoose');    // MongoDB ODM
const cors = require('cors');            // Cross-origin resource sharing
const multer = require('multer');        // File upload middleware
const path = require('path');            // Path utilities
const app = express();                   // Express application instance
require('dotenv').config();              // Environment variables
```

### Server Configuration

#### Middleware Setup
```javascript
app.use(cors());                    // Enable CORS for all routes
app.use(express.json());            // Parse JSON request bodies
app.use('/uploads', express.static('uploads')); // Serve static files
```

##### CORS Configuration
- **Purpose**: Allows cross-origin requests from the React frontend
- **Settings**: Default CORS settings (allows all origins)
- **Production Note**: Should be configured to allow only specific origins

##### JSON Parser
- **Purpose**: Automatically parses incoming JSON request bodies
- **Availability**: `req.body` contains parsed JSON data

##### Static File Serving
- **Route**: `/uploads/*`
- **Directory**: `./uploads/`
- **Purpose**: Serves uploaded image files
- **Example**: `GET /uploads/1703123456789.jpg`

#### Database Connection
```javascript
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
```
- **Connection String**: From `MONGO_URI` environment variable
- **Options**: 
  - `useNewUrlParser`: Use new URL parser
  - `useUnifiedTopology`: Use new topology engine
- **Error Handling**: No explicit error handling (uses Mongoose defaults)

### Data Models

#### Item Schema
```javascript
const Item = mongoose.model('Item', new mongoose.Schema({
  title: String,
  description: String,
  type: String,
  location: String,
  image: String,
  date: { type: Date, default: Date.now },
}));
```

##### Schema Fields
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `title` | String | No* | - | Item title |
| `description` | String | No* | - | Item description |
| `type` | String | No* | - | "Lost" or "Found" |
| `location` | String | No* | - | Location information |
| `image` | String | No* | - | Uploaded image filename |
| `date` | Date | No | `Date.now` | Creation timestamp |

*Fields are required by the frontend but not enforced at the database level.

##### Model Methods
The schema uses default Mongoose model methods:
- `save()`: Save document to database
- `find()`: Query documents
- `findById()`: Find by ObjectId
- `deleteOne()`: Delete document
- `updateOne()`: Update document

### File Upload Configuration

#### Multer Storage Configuration
```javascript
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage: storage });
```

##### Storage Settings
- **Type**: Disk storage (local filesystem)
- **Destination**: `uploads/` directory
- **Filename Generation**: `{timestamp}{original_extension}`
- **Example**: `1703123456789.jpg`

##### File Processing
```javascript
// Destination function
destination: function (req, file, cb) {
  cb(null, 'uploads/');
}
```
- **Parameters**:
  - `req`: Express request object
  - `file`: Multer file object
  - `cb`: Callback function
- **Purpose**: Determines where uploaded files are stored

```javascript
// Filename function  
filename: function (req, file, cb) {
  cb(null, Date.now() + path.extname(file.originalname));
}
```
- **Parameters**:
  - `req`: Express request object
  - `file`: Multer file object
  - `cb`: Callback function
- **Purpose**: Generates unique filename using timestamp
- **Format**: `{unix_timestamp}{file_extension}`

##### File Object Properties
When a file is uploaded, Multer provides a file object with:
```javascript
{
  fieldname: 'image',           // Field name from form
  originalname: 'photo.jpg',    // Original filename
  encoding: '7bit',             // File encoding
  mimetype: 'image/jpeg',       // MIME type
  destination: 'uploads/',      // Upload destination
  filename: '1703123456789.jpg', // Generated filename
  path: 'uploads/1703123456789.jpg', // Full file path
  size: 12345                   // File size in bytes
}
```

### API Endpoints

#### 1. Create Item Endpoint

##### Route Definition
```javascript
app.post('/api/items', upload.single('image'), async (req, res) => {
  // Implementation
});
```

##### Parameters
- **HTTP Method**: POST
- **Path**: `/api/items`
- **Middleware**: `upload.single('image')` - Handles single file upload
- **Handler**: Async function

##### Request Processing
```javascript
const { title, description, type, location } = req.body;
const newItem = new Item({
  title,
  description,
  type,
  location,
  image: req.file.filename,
});
await newItem.save();
res.json(newItem);
```

##### Request Body (multipart/form-data)
| Field | Type | Source | Description |
|-------|------|--------|-------------|
| `title` | string | `req.body.title` | Item title |
| `description` | string | `req.body.description` | Item description |
| `type` | string | `req.body.type` | "Lost" or "Found" |
| `location` | string | `req.body.location` | Location info |
| `image` | file | `req.file` | Image file |

##### Response Format
```javascript
// Success Response (200)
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

##### Error Scenarios
- **Missing file**: Multer error if no image uploaded
- **Invalid form data**: Express parsing errors
- **Database errors**: Mongoose validation or connection errors
- **File system errors**: Disk space or permission issues

#### 2. Get All Items Endpoint

##### Route Definition
```javascript
app.get('/api/items', async (req, res) => {
  const items = await Item.find().sort({ date: -1 });
  res.json(items);
});
```

##### Parameters
- **HTTP Method**: GET
- **Path**: `/api/items`
- **Query Parameters**: None
- **Handler**: Async function

##### Database Query
```javascript
const items = await Item.find().sort({ date: -1 });
```
- **Method**: `find()` - Retrieves all documents
- **Sorting**: `sort({ date: -1 })` - Newest first (descending order)
- **Projection**: None (returns all fields)

##### Response Format
```javascript
// Success Response (200)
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

##### Performance Considerations
- **No pagination**: Returns all items (could be memory-intensive)
- **No filtering**: No query parameters for filtering by type/location
- **No field selection**: Returns all fields for each item
- **Sorting**: Database-level sorting is efficient

### Server Startup

#### Server Initialization
```javascript
app.listen(5000, () => console.log('Server started on port 5000'));
```
- **Port**: 5000 (hardcoded)
- **Host**: All interfaces (0.0.0.0)
- **Callback**: Console log message
- **Environment**: Should use `process.env.PORT` for flexibility

### Environment Variables

#### Required Variables
```bash
MONGO_URI=mongodb://localhost:27017/backtoyou
```
- **Purpose**: MongoDB connection string
- **Format**: Standard MongoDB URI
- **Local Development**: `mongodb://localhost:27017/{database_name}`
- **Production**: Should include authentication and SSL options

#### Optional Variables
```bash
PORT=5000
```
- **Current**: Hardcoded in application
- **Recommended**: Use `process.env.PORT || 5000`

### Error Handling

#### Current Error Handling
The application has minimal error handling:
- **Database Errors**: Relies on Mongoose default error handling
- **File Upload Errors**: Relies on Multer default error handling
- **HTTP Errors**: No explicit error response formatting

#### Missing Error Handling
```javascript
// Recommended error handling for POST /api/items
app.post('/api/items', upload.single('image'), async (req, res) => {
  try {
    // Validate required fields
    if (!req.body.title || !req.body.description || !req.body.type || !req.body.location) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Validate file upload
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }
    
    const newItem = new Item({
      title: req.body.title,
      description: req.body.description,
      type: req.body.type,
      location: req.body.location,
      image: req.file.filename,
    });
    
    await newItem.save();
    res.json(newItem);
  } catch (error) {
    console.error('Error creating item:', error);
    res.status(500).json({ error: 'Failed to create item' });
  }
});
```

### Security Considerations

#### Current Security Issues
1. **No input validation**: Accepts any string values
2. **No file type validation**: Accepts any file type
3. **No file size limits**: Could accept very large files
4. **No rate limiting**: Vulnerable to abuse
5. **CORS wide open**: Allows requests from any origin
6. **No authentication**: Anyone can create/view items
7. **Path traversal**: No validation of uploaded filenames

#### Recommended Security Improvements
```javascript
// File type validation
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    // Allow only images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Input validation middleware
const validateItemInput = (req, res, next) => {
  const { title, description, type, location } = req.body;
  
  if (!title || !description || !type || !location) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  if (!['Lost', 'Found'].includes(type)) {
    return res.status(400).json({ error: 'Type must be Lost or Found' });
  }
  
  next();
};
```

### Database Indexes

#### Recommended Indexes
```javascript
// For better query performance
Item.index({ date: -1 });        // For sorting by date
Item.index({ type: 1 });         // For filtering by type
Item.index({ location: 1 });     // For location-based queries
Item.index({ title: 'text', description: 'text' }); // For text search
```

### API Testing

#### Test Endpoints with curl

##### Create Item
```bash
curl -X POST http://localhost:5000/api/items \
  -F "title=Test Item" \
  -F "description=Test Description" \
  -F "type=Lost" \
  -F "location=Test Location" \
  -F "image=@/path/to/image.jpg"
```

##### Get All Items
```bash
curl -X GET http://localhost:5000/api/items
```

##### Get Static File
```bash
curl -X GET http://localhost:5000/uploads/1703123456789.jpg
```

### Logging and Monitoring

#### Recommended Logging
```javascript
const morgan = require('morgan');
app.use(morgan('combined')); // HTTP request logging

// Custom logging for API endpoints
app.post('/api/items', upload.single('image'), async (req, res) => {
  console.log(`Creating item: ${req.body.title} (${req.body.type})`);
  // ... rest of implementation
});
```

#### Health Check Endpoint
```javascript
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```