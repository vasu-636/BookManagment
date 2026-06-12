const mongoose = require('mongoose');


const connectDB = async () =>{
      try {
        const mongoUrl = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bookmanagement';
        await mongoose.connect(mongoUrl);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("Database Connection Error:", error);
        process.exit(1);
    }
}

module.exports = connectDB;
