
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const app = express();
require('dotenv').config();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Item = mongoose.model('Item', new mongoose.Schema({
  title: String,
  description: String,
  type: String,
  location: String,
  image: String,
  date: { type: Date, default: Date.now },
}));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage: storage });

app.post('/api/items', upload.single('image'), async (req, res) => {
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
});

app.get('/api/items', async (req, res) => {
  const items = await Item.find().sort({ date: -1 });
  res.json(items);
});

app.listen(5000, () => console.log('Server started on port 5000'));
