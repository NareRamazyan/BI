require('reflect-metadata');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/apiRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// app.use(cors({
//     origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',') : [],
//     methods: process.env.ALLOWED_METHODS ? process.env.ALLOWED_METHODS.split(',') : ['GET', 'POST'],
//     credentials: true 
// }));
app.use(cors());
app.use('/api', apiRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});