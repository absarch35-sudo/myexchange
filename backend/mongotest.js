const mongoose = require('mongoose'); 
mongoose.connect('mongodb://localhost:27017/test') 
.then(() => console.log('MongoDB connected successfully')) 
.catch(err => console.log('MongoDB connection error:', err)); 
