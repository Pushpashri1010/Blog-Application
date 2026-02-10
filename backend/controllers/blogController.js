const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieparser = require('cookie-parser');
const Blog = require("../models/blog.js");
const authMiddleware = require("../middleware/authMiddleware.js");


const addBlog = async(req,res)=>{
    const authorId = req.user.userId;
    const {title,excerpt,content,image} = req.body;
    const blog = new Blog({
      authorId:authorId,
      title:title,
      excerpt:excerpt,
      content:content,
      image:image
    });
    await blog.save();
    res.json({
    message: "Blog added successfully"
  });
};

const getBlog = async(req,res)=>{
  try{
    const blog = await Blog.find();
    res.json(blog);
  }
  catch{
    res.json({message:"Failed to fetch blogs.."});
  }
};

const likeBlog=async (req, res) => {
    try {
        const blogId = req.params.id;
        const userId = req.user.userId; 

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).json({ msg: 'Blog not found' });
        }

        const isLiked = blog.likes.includes(userId);

        if (isLiked) {
            
            blog.likes = blog.likes.filter(id => id.toString() !== userId.toString());
        } else {
            
            blog.likes.push(userId);
        }

        await blog.save();

        res.status(200).json({ 
            msg: isLiked ? 'Blog unliked' : 'Blog liked', 
            likesCount: blog.likes.length,
            likes: blog.likes
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
const commentBlog=async(req,res)=>{
  try{
    const blogId=req.params.id;
    const userId=req.user.userId;
    const {message}=req.body;
    const blog=await Blog.findById(blogId);
    if(!blog){
       return res.status(404).json({ msg: 'Blog not found' });
    }
    const comment={userId,message};
    blog.comments.push(comment);
    await blog.save();
    res.json({message:"comment added"});
  }catch(err){
       console.error(err.message);
        res.status(500).send('Server Error');
  }
}

 const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findOneAndDelete({
      _id: req.params.blogId,
      authorId: req.user.userId,
    });

    if (!blog) {
      return res.status(403).json({ message: "Unauthorized or blog not found" });
    }

    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};




module.exports = {
    addBlog,
    getBlog,
    likeBlog,
    commentBlog,
    deleteBlog
    
} 