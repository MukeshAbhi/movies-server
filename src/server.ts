import express from 'express';
import dotenv from 'dotenv';
import  dbConnection  from './db';
import router from './routes';
dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

const port = process.env.PORT || 3000;

dbConnection();

app.use('api/v1', router);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});



