const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");


const app = express();


// middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
// database connection
connectDB();
app.use("/api/tasks", taskRoutes);

// test route
app.get("/", (req,res)=>{
    res.send("Task Manager Backend Running");
});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});