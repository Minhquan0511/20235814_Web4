
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const studentRoutes = require('./routes/students'); 

const app = express();
const PORT = 5000;
const DB_URL = 'mongodb://localhost:27017/student_db';

// Kết nối MongoDB
mongoose.connect(DB_URL)
    .then(() => console.log("Đã kết nối MongoDB thành công")) 
    .catch(err => console.error("Lỗi kết nối MongoDB:", err)); 

// Middleware
app.use(cors());
app.use(bodyParser.json()); 
app.use(express.json()); 

// Routes
app.use('/api/students', studentRoutes); // Định nghĩa endpoint /api/students

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});