const express = require('express');
const movieRoutes = require('./src/routes/movieRoutes');
const sessionRoutes = require('./src/routes/sessionRoutes');
const app = express();
const PORT = process.env.PORT

app.use(express.json());
app.use('/movies' , movieRoutes);
app.use('/session' , sessionRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
