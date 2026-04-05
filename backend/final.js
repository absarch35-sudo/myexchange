const express = require('express'); 
const mongoose = require('mongoose'); 
const app = express(); 
app.use(express.json()); 
mongoose.connect('mongodb://localhost:27017/test'); 
app.get('/', (req, res) => res.send('API Running with DB')); 
app.listen(5000, () => console.log('Final server started')); 
