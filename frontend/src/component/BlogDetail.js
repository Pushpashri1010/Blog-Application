import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // ✅ FETCH ALL BLOGS & FIND ONE
  const fetchBlog = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/blog/getblog", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await res.json();

      const foundBlog = data.find(
        (b) => b._id.toString() === id.toString()
      );

      if (!foundBlog) {
        setBlog(null);
        setLoading(false);
        return;
      }

      setBlog(foundBlog);
      setIsLiked(foundBlog.likes?.includes(foundBlog.currentUserId));
      setIsSaved(foundBlog.savedBy?.includes(foundBlog.currentUserId));
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  // ❤️ LIKE
  const handleLike = async () => {
    const res = await fetch(
      `http://localhost:5001/api/blog/likeblog/${blog._id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );

    if (res.status === 401) {
      navigate("/login");
      return;
    }

    await res.json();
    fetchBlog();
  };

 
  const handleSave = async () => {
    const res = await fetch(
      `http://localhost:5001/api/users/saveblog/${blog._id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );

    if (res.status === 401) {
      navigate("/login");
      return;
    }
    const result = await res.json();
    if (result.message === "Blog saved")
       { setIsSaved(true); 

    }
     if (result.message === "Blog unsaved") { setIsSaved(false); };
  };

  // 💬 COMMENT
  const handleComment = async () => {
    if (!comment.trim()) return;

    const res = await fetch(
      `http://localhost:5001/api/blog/commentblog/${blog._id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message: comment }),
      }
    );

    const data = await res.json();

    if (data.message === "Authentication required") {
      navigate("/login");
      return;
    }

    setComment("");
    fetchBlog();
  };

  // 🗑️ DELETE (FIXED)
  const handleDelete = async (blogId) => {
    const res = await fetch(
      `http://localhost:5001/api/blog/deleteblog/${blogId}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );

    const result = await res.json();

    if (result.message === "Blog deleted successfully") {
      alert("Deleted successfully");
      navigate(-1);
    } else {
      alert("Failed to delete");
    }
  };

  // ⏳ LOADING
  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  // ❌ NOT FOUND
  if (!blog)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Blog not found
      </p>
    );

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh" }}>
      

      <div
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          padding: "20px",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1>{blog.title}</h1>

        <img
          src={blog.image || "https://picsum.photos/600"}
          alt={blog.title}
          style={{ width: "100%", borderRadius: "8px" }}
        />

        <p>{blog.content}</p>

        {/* LIKE & SAVE */}
        <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
          <button
            onClick={handleLike}
            style={{
              padding: "10px 20px",
              backgroundColor: isLiked ? "#ff4b5c" : "#667eea",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
            }}
          >
            {isLiked ? "Unlike" : "Like"} ({blog.likes?.length || 0})
          </button>

          <button
            onClick={handleSave}
            style={{
              padding: "10px 20px",
              backgroundColor: isSaved ? "#ff9800" : "#1b263b",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
            }}
          >
            {isSaved ? "Unsave" : "Save"}
          </button>
        </div>

        {/* COMMENTS */}
        <div style={{ marginTop: "30px" }}>
          <h3>Comments</h3>

          {blog.comments?.length === 0 ? (
            <p>No comments yet.</p>
          ) : (
            blog.comments?.map((c, i) => (
              <p key={i}>{c.message}</p>
            ))
          )}

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              style={{ flex: 1, padding: "10px" }}
            />
            <button
              onClick={handleComment}
              style={{
                padding: "10px 20px",
                backgroundColor: "#667eea",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Comment
            </button>
          </div>

          <button
            onClick={() => handleDelete(blog._id)}
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "#1b263b",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
            }}
          >
            Delete
          </button>
        </div>

        <button onClick={() => navigate(-1)} style={{ marginTop: "20px" }}>
          ← Back
        </button>
      </div>
    </div>
  );
};

export default BlogDetail;
