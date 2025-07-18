# Component Reference Guide

## React Components

### App Component (`client/src/App.js`)

The main application component that serves as the root of the Lost & Found application.

#### Import Dependencies
```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
```

#### Component Signature
```javascript
function App()
```

#### State Variables

##### `items` State
```javascript
const [items, setItems] = useState([]);
```
- **Type**: `Array<Object>`
- **Purpose**: Stores all lost and found items retrieved from the API
- **Initial Value**: Empty array `[]`
- **Structure**: Array of item objects with properties:
  - `_id`: MongoDB ObjectId (string)
  - `title`: Item title (string)
  - `description`: Item description (string)
  - `type`: "Lost" or "Found" (string)
  - `location`: Location information (string)
  - `image`: Image filename (string)
  - `date`: Creation date (ISO string)

##### `form` State
```javascript
const [form, setForm] = useState({ 
  title: '', 
  description: '', 
  type: 'Lost', 
  location: '' 
});
```
- **Type**: `Object`
- **Purpose**: Manages form input values
- **Properties**:
  - `title` (string): Item title input
  - `description` (string): Item description input
  - `type` (string): Item type selection ("Lost" or "Found")
  - `location` (string): Location input
- **Default Values**: Empty strings except `type` defaults to "Lost"

##### `image` State
```javascript
const [image, setImage] = useState(null);
```
- **Type**: `File | null`
- **Purpose**: Stores the selected image file for upload
- **Initial Value**: `null`

#### Effects

##### Data Loading Effect
```javascript
useEffect(() => {
  axios.get('http://localhost:5000/api/items').then(res => setItems(res.data));
}, []);
```
- **Trigger**: Component mount (empty dependency array)
- **Purpose**: Fetches all items from the API when component first renders
- **API Call**: `GET /api/items`
- **Side Effect**: Updates `items` state with fetched data

#### Event Handlers

##### `handleSubmit` Function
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
- **Parameters**: 
  - `e` (Event): Form submission event
- **Purpose**: Handles form submission to create new items
- **Process**:
  1. Prevents default form submission
  2. Creates FormData with form fields and image
  3. Makes POST request to API
  4. Updates local state with new item
  5. Resets form to initial state
- **API Call**: `POST /api/items`
- **Returns**: `void`

#### Form Input Handlers

##### Title Input Handler
```javascript
onChange={e => setForm({ ...form, title: e.target.value })}
```
- **Purpose**: Updates form title field
- **Validation**: Required field (HTML5 validation)

##### Description Input Handler
```javascript
onChange={e => setForm({ ...form, description: e.target.value })}
```
- **Purpose**: Updates form description field
- **Validation**: Required field (HTML5 validation)

##### Type Select Handler
```javascript
onChange={e => setForm({ ...form, type: e.target.value })}
```
- **Purpose**: Updates form type field
- **Options**: "Lost" or "Found"

##### Location Input Handler
```javascript
onChange={e => setForm({ ...form, location: e.target.value })}
```
- **Purpose**: Updates form location field
- **Validation**: Required field (HTML5 validation)

##### File Input Handler
```javascript
onChange={e => setImage(e.target.files[0])}
```
- **Purpose**: Updates selected image file
- **Validation**: Required field (HTML5 validation)
- **File Access**: Uses `e.target.files[0]` to get first selected file

#### Render Structure

##### Main Container
```jsx
<div className="app">
```
- **CSS Class**: `app`
- **Purpose**: Main application container
- **Styling**: Defined in App.css

##### Header
```jsx
<h1>Back to You - Lost & Found</h1>
```
- **Purpose**: Application title and branding

##### Form Section
```jsx
<form onSubmit={handleSubmit} className="form">
```
- **CSS Class**: `form`
- **Event Handler**: `handleSubmit`
- **Purpose**: Contains all input fields for item creation

###### Form Inputs

**Title Input**
```jsx
<input 
  placeholder="Title" 
  value={form.title} 
  onChange={e => setForm({ ...form, title: e.target.value })} 
  required 
/>
```
- **Type**: Text input
- **Validation**: Required
- **Controlled**: Yes (value from state)

**Description Textarea**
```jsx
<textarea 
  placeholder="Description" 
  value={form.description} 
  onChange={e => setForm({ ...form, description: e.target.value })} 
  required 
/>
```
- **Type**: Textarea
- **Validation**: Required
- **Controlled**: Yes (value from state)

**Type Select**
```jsx
<select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
  <option>Lost</option>
  <option>Found</option>
</select>
```
- **Type**: Select dropdown
- **Options**: "Lost" and "Found"
- **Controlled**: Yes (value from state)

**Location Input**
```jsx
<input 
  placeholder="Location" 
  value={form.location} 
  onChange={e => setForm({ ...form, location: e.target.value })} 
  required 
/>
```
- **Type**: Text input
- **Validation**: Required
- **Controlled**: Yes (value from state)

**File Input**
```jsx
<input 
  type="file" 
  onChange={e => setImage(e.target.files[0])} 
  required 
/>
```
- **Type**: File input
- **Validation**: Required
- **Accepted Files**: Any (no restriction set)

**Submit Button**
```jsx
<button type="submit">Submit</button>
```
- **Type**: Submit button
- **Action**: Triggers form submission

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

###### Items Container
- **CSS Class**: `items`
- **Purpose**: Grid container for item cards
- **Styling**: CSS Grid layout (2 columns)

###### Item Card Structure
Each item is rendered as:

**Item Container**
```jsx
<div key={item._id} className="item">
```
- **CSS Class**: `item`
- **Key**: MongoDB ObjectId for React list optimization

**Item Image**
```jsx
<img src={`http://localhost:5000/uploads/${item.image}`} alt={item.title} />
```
- **Source**: Static file server URL + filename
- **Alt Text**: Item title for accessibility

**Item Title**
```jsx
<h3>{item.title}</h3>
```
- **Element**: H3 heading
- **Content**: Item title from database

**Item Description**
```jsx
<p>{item.description}</p>
```
- **Element**: Paragraph
- **Content**: Item description from database

**Item Metadata**
```jsx
<span>{item.type} @ {item.location}</span>
```
- **Element**: Span
- **Content**: Item type and location concatenated

#### Component Props
This component takes no props as it's the root component.

#### Component State Summary
| State Variable | Type | Purpose | Initial Value |
|----------------|------|---------|---------------|
| `items` | Array | Store all items | `[]` |
| `form` | Object | Form input values | `{title: '', description: '', type: 'Lost', location: ''}` |
| `image` | File/null | Selected image file | `null` |

#### API Integration
| Method | Endpoint | Purpose | Trigger |
|--------|----------|---------|---------|
| GET | `/api/items` | Fetch all items | Component mount |
| POST | `/api/items` | Create new item | Form submission |

#### Error Handling
Currently, the component has minimal error handling:
- No try/catch blocks around API calls
- No loading states
- No error display to users
- Relies on browser's default error handling

#### Accessibility Features
- Form inputs have placeholder text
- Images have alt text using item titles
- Semantic HTML structure (h1, h3, form, etc.)
- Required field validation

#### Performance Considerations
- Items are re-rendered on every state update
- No memoization or optimization
- Images are loaded immediately without lazy loading
- No pagination for large item lists

#### Browser Compatibility
- Uses modern JavaScript features (async/await, arrow functions)
- Requires ES6+ support
- Uses FormData API for file uploads
- Uses fetch/axios for HTTP requests