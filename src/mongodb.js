const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/hackathon", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB connected: hackathon database");
})
.catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});


    const UserSchema = new mongoose.Schema({
        name: {
            type: String,
            required: true 
        },
        phonenumber: {
            type: String,
            required: true 
        },
        dob: {
            type: Date,
            required: true
        },
        phonenumber: {
            type: int,
            required: true
        },
        aadhar: {  
            type: int,
            required: true
        },
        password: {
            type: String,
            required: true
        },
        cpassword: {
            type: String,
            required: true
        }

    });
    const collection = new mongoose.Collection('User',UserSchema);


    module.exports = collection;