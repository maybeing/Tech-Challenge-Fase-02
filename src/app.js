const express = require('express');
const cors = require('cors');
const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const studentRoutes = require('./routes/studentRoutes');
const connectDB = require('./database/conn');

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json'); 

require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
    res.redirect('/api-docs');
});

if (process.env.NODE_ENV !== 'test') {
    connectDB();
}

app.use('/posts', postRoutes);
app.use('/auth', authRoutes);
app.use('/teachers', teacherRoutes);
app.use('/students', studentRoutes);

module.exports = app;