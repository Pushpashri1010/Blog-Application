import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [save, setSave] = useState([]);
  const navigate = useNavigate();

  // 🔹 Fetch saved blogs
  const fetchSave = async () => {
    try {
      const res = await fetch(
        "http://localhost:5001/api/users/getsaveblog",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        }
      );

      if (res.status === 401) {
        navigate("/login");
        return;
      }

      const data = await res.json();
      setSave(data.savedBlogs || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSave();
  }, []);

  // 🔹 Unsave blog
  const handleUnsave = async (blogId) => {
    try {
      const res = await fetch(
        `http://localhost:5001/api/users/saveblog/${blogId}`,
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

      // refresh saved blogs after unsave
      fetchSave();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Saved Blogs</h2>

      {!save || save.length === 0 ? (
        <p style={{ textAlign: "center" }}>No saved blogs</p>
      ) : (
        save.map((blog) => (
          <div key={blog._id} style={styles.card}>
            <h3 style={styles.title}>{blog.title}</h3>

            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                style={styles.image}
              />
            )}

            <p style={styles.excerpt}>{blog.excerpt}</p>
            <p style={styles.content}>{blog.content}</p>

            {/* 💾 UNSAVE BUTTON */}
            <div style={{ textAlign: "center", marginTop: "15px" }}>
              <button
                onClick={() => handleUnsave(blog._id)}
                style={styles.unsaveBtn}
              >
                Unsave
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;

// 🔹 Styles
const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    margin: "20px auto",
    padding: "20px",
    maxWidth: "700px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "15px",
  },
  image: {
    display: "block",
    margin: "0 auto 15px auto",
    maxWidth: "100%",
    height: "auto",
    borderRadius: "6px",
  },
  excerpt: {
    fontStyle: "italic",
    color: "#555",
    marginBottom: "10px",
  },
  content: {
    lineHeight: "1.6",
    color: "#333",
  },
  unsaveBtn: {
    padding: "8px 18px",
    backgroundColor: "#ff9800",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
