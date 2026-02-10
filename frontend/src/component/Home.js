import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
  const navigate = useNavigate();
  const [blogs, setBlog] = useState([]);

  const fetchBlog = () => {
    fetch("http://localhost:5001/api/blog/getblog", {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    })
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh" }}>
      

      <div
        style={{
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          color: "white",
          padding: "60px 20px",
          textAlign: "center"
        }}
      >
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
          Welcome to My Blog
        </h1>
        <p style={{ fontSize: "18px", opacity: 0.9 }}>
          Read stories, tutorials and personal experiences
        </p>
      </div>

      <div
        style={{
          maxWidth: "1100px",
          margin: "40px auto",
          padding: "0 20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px"
        }}
      >
        {blogs.map((blog) => (
          <div
            key={blog._id}
            onClick={() => navigate(`/blog/${blog._id}`)}
            style={{
              background: "#fff",
              borderRadius: "14px",
              overflow: "hidden",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.3s, box-shadow 0.3s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 25px rgba(0,0,0,0.08)";
            }}
          >
            <img
              src={blog.image || "https://picsum.photos/400"} 
              alt={blog.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />

            <div style={{ padding: "20px" }}>
              <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
                {blog.title}
              </h2>
              <p style={{ color: "#555", lineHeight: "1.6" }}>
                {blog.excerpt}
              </p>

              <p
                style={{
                  marginTop: "15px",
                  color: "#667eea",
                  fontWeight: "600"
                }}
              >
                Read more →
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
