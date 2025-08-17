// Import mongoose for MongoDB object modeling
import mongoose from "mongoose";

// Function to connect to MongoDB using the connection string from .env
const connectDB = async () => {
  try {
    // Connect to MongoDB and get the connection object
    const conn = await mongoose.connect(process.env.MONGO_URI);
    // Log the host to which MongoDB is connected
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    // Log any connection errors and exit process
    console.error(err.message);
    process.exit(1);
  }
};

// Export the connection function for use in server.js
export default connectDB;
