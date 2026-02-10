import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const BlogAction = ({ blog, refreshBlog }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const navigate=useNavigate();
  useEffect(() => {
    if (blog) {
      
      setIsLiked(blog.likes.includes(blog.currentUserId));
      setIsSaved(blog.savedBy.includes(blog.currentUserId));
    }
  }, [blog]);

  const handleLike =  () => {
     fetch(`http://localhost:5001/api/blog/likeblog/${blog._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include" 
      })
      .then((res)=> res.json())
      .then(result=>{
        if(result.message==="Blog liked"){
            alert("Blog liked");
        }
        if(result.message==="Blog unliked"){
          alert("Blog unliked");
        }
      });
      
    
  };

  const handleSave=()=>{
    fetch(`http://localhost:5001/api/users/saveblog/${blog._id}`,{
      method:"PATCH",
      headers:{"Content-Type":"application/json"},
      credentials:"include"
    })
    .then((res)=>res.json())
    .then(result=>{
         
         if(result.message==="Blog saved"){
             alert("Saved successfully");
             
             navigate('/dashboard');
         }
         if(result.message==="Blog unsaved"){
          alert("unsaved successfully");
         }
    })
  }

  return (
    <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
      <button
        onClick={handleLike}
        style={{
          padding: "10px 20px",
          backgroundColor: isLiked ? "#ff4b5c" : "#667eea",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Like ({blog.likes.length})
      </button>

      <button
        onClick={handleSave}
        style={{
          padding: "10px 20px",
          backgroundColor: isSaved ? "#ff9800" : "#1b263b",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
       Save
      </button>
    </div>
  );
};

export default BlogAction;
