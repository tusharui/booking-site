import mongoose from "mongoose";


const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("MongoDB connection secured");
    });

    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/form`, {
            
        });
        console.log("MongoDB connected");
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    }
};

export default connectDB;
