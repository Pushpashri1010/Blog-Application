import { useState } from "react";
import './AddBlog.css';
import { useNavigate } from "react-router-dom";

export default function AddBlog() {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(""); // for image URL

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(
      "http://localhost:5001/api/blog/addblog",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include", 
        body: JSON.stringify({ title, excerpt, content, image })
      }
    )
    .then((res) => res.json())
    .then((result) => {
      if(result.message === "Blog added successfully") {
        navigate('/');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Blog</h2>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Short Excerpt"
        value={excerpt}
        onChange={(e) => setExcerpt(e.target.value)}
        required
      />

      <textarea
        placeholder="Full Blog Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button type="submit">Add Blog</button>
    </form>
  );
}
