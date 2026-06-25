const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

const db = require('./models');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const postRouter = require('./routes/postRoutes');
app.use('/posts', postRouter);

db.sequelize.sync().then(() => {
    app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
  console.log('Database synced');
}).catch((err) => {
  console.error('Error syncing database:', err);
});
