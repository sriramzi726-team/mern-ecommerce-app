const express = require('express')

const app = express();
const dotenv = require('dotenv');
const connectDatabase = require('./config/connectDatabase')


const path = require('path');
dotenv.config({path: path.join(__dirname, 'config', 'config.env')});

const products = require('./routes/product');
const orders = require('./routes/order');

const cors = require('cors');



connectDatabase();
app.use(express.json())
app.use(cors());
app.use('/api/v1/',products);
app.use('/api/v1/',orders);


app .listen(process.env.Port, () => {
    console.log(`Server listening to port ${process.env.Port} in ${process.env.NODE_ENV}`);
    
})



