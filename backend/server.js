const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const cookie=require('cookie-parser');
const user=require('./routes/userRoutes');
const blogRoutes=require('./routes/blogRoutes');
const app=express();
require("dotenv").config();
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true,
}));
app.use(express.json());
app.use(cookie());

mongoose
  .connect(process.env.DB_STRING)
  .then(()=>console.log("MongoDB conneted"))
  .catch((err)=>console.error(err));

const User=require('./models/user');
const Blog=require('./models/blog');

app.use('/api/users',user);
app.use('/api/blog',blogRoutes);

app.listen(5001,()=>{
    console.log("server running at 5001");
})