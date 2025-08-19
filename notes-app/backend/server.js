require('dotenv').config();
require('express-async-errors');
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const notesRouter = require('./routes/notes');
const errorHandler = require('./middleware/errorHandler');


const app = express();


app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '5mb' }));


app.use('/api/notes', notesRouter);


app.get('/', (req, res) => res.send('Notes API running'));


app.use(errorHandler);


const PORT = process.env.PORT || 33400;
const MONGO_URI = process.env.MONGO_URI;


if (!MONGO_URI) {
console.error('MONGO_URI missing in environment');
process.exit(1);
}


connectDB(MONGO_URI).then(() => {
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});