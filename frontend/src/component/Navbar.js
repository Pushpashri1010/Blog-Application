import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout=()=>{
    fetch("http://localhost:5001/api/users/logout",{
        method:"POST",
        credentials:'include'
      
    })
    .then((res)=>res.json())
    .then(result=>{
        if(result.message==="Logged out successfully"){
            navigate('/login')
        }
        else{
            alert("logout failed")
        }
    })
  }
  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "14px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {/* Logo */}
      <h2 style={{ margin: 0 }}>MyBlog</h2>

      {/* Links */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
        >
          Home
        </Link>
         <Link
          to="/login"
          style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
        >
          Login
        </Link>

        <Link
          to="/addblog"
          style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
        >
          AddBlog
        </Link>
        <Link
          to="/dashboard"
          style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
        >
          Dashboard
        </Link>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            background: "transparent",
            color: "white",
            border: "1px solid #9ca3af",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
