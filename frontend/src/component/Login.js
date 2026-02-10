import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({value}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
  
    fetch("http://localhost:5001/api/users/login",{
        method:"POST",
        credentials:'include',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
           
            email:email,
            password:password
        }),
    })
        .then(res=>res.json())
        .then(result=>{
          if(result.success){  
            alert("login successfully");
            navigate('/addblog');
           
          }
          else {
           alert("Please enter username and password");
           }
        });
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} >
        <h2 style={styles.heading}>Login</h2>

        {/* EMAIL FIELD */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        {/* PASSWORD FIELD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={(e)=>{e.preventDefault();value() ;handleLogin();}} style={styles.button}>
          Login
        </button>

        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <span
            style={styles.signupLink}
            onClick={() => navigate("/register")}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}


const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },
  form: {
    background: "#fff",
    padding: "30px",
    borderRadius: "8px",
    width: "300px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#1b263b",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  signupText: {
    textAlign: "center",
    marginTop: "15px",
    fontSize: "14px",
  },
  signupLink: {
    color: "#1b263b",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
