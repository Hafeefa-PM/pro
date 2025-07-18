
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', type: 'Lost', location: '' });
  const [image, setImage] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/items').then(res => setItems(res.data));
  }, []);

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

  return (
    <div className="app">
      <h1>Back to You - Lost & Found</h1>
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
          <option>Lost</option>
          <option>Found</option>
        </select>
        <input placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
        <input type="file" onChange={e => setImage(e.target.files[0])} required />
        <button type="submit">Submit</button>
      </form>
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
    </div>
  );
}

export default App;
