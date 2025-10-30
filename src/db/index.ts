import mongoose from "mongoose";

const dbConnection = async () => {  

    try {
        if (!process.env.MONGO_DB_URI) {
            throw new Error('Not found MONGO_DB_URI');
        }
        console.log('Connecting to DB');
        await mongoose.connect(process.env.MONGO_DB_URI);
        console.log('DB Online');
    } catch (error) {
        throw new Error(`Error a la hora de inicializar DB: ${error} `);
    }
} 

export default dbConnection;