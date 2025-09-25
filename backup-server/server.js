const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3000;

// Configure multer to save uploaded files to ./uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads'); // Ensure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); // Keep original file name
  }
});
const upload = multer({ storage: storage });

app.post('/api/receive-backup', upload.single('backup_file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  console.log(`Received backup file: ${req.file.originalname}`);
  res.json({ message: 'Backup received successfully', filename: req.file.originalname });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
