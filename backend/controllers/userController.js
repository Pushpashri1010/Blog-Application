const express=require('express');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const User =require( "../models/user.js");
const Blog=require("../models/blog.js");
const authMiddleware =require( "../middleware/authMiddleware.js");

const registerController=async (req, res) => {
  const { name, email, password } = req.body;

  console.log({ name, email, password });
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });  

  res.status(201).json({
    success:true,
    message: "User registered successfully"
  });
};



const loginController=async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
  console.log(token);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: false 
  });

  res.json({
    success:true,
    message: "Login successful"
  });
};



const logoutController=(req, res) => {
  res.clearCookie("token");
  res.json({ success:true,message: "Logged out successfully" });
};

const authController=(authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.userId).select("-password");

  res.json({
    user
  });
});
const saveBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user.userId;

    
    const user = await User.findById(userId); 

    if (!user) {
     
      return res.status(404).json({ message: "User not found" });
    }

    
    const isSaved = user.savedBlogs.includes(blogId);

    if (isSaved) {
      
      user.savedBlogs = user.savedBlogs.filter(
        (id) => id.toString() !== blogId.toString()
      );
      res.json({message:"Blog unsaved"})
    } else {
     
      user.savedBlogs.push(blogId);
      res.json({message:"Blog saved"})
    }

   
    await user.save();

   
   
  } catch (err) {
    
    console.error(err); 
    res.status(500).json({ message: "Error saving blog" });
  }
};
const getSavedBlogs = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const blogs = await Blog.find({
      _id: { $in: user.savedBlogs }
    });

    
    res.json(
     {
      savedBlogs:blogs
     } 
    );

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching saved blogs" });
  }
};



module.exports= {registerController,loginController,logoutController,authController,saveBlog,getSavedBlogs};