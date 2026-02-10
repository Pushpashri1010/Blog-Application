import Home from './component/Home';
import Navbar from './component/Navbar';
import Login from './component/Login';
import ProtectedRoute from './component/ProtectedRoute';
import AddBlog from './component/AddBlog';
import Signup from './component/Signup';
import BlogDetail from "./component/BlogDetail";
import Dashboard from "./component/Dashboard";
import  {Routes,Route,Navigate} from "react-router-dom";
import {useState} from 'react';
function App() {
  const [login,setlogin] = useState(false);
  const setLogin=()=>{
    setlogin(true);
  }
 
  return (
    <div className="App">
      <Navbar/>
      <Routes>
    <Route path="/" element={<Home/>}/>
     <Route path="/login" element={<Login value={setLogin}/>}/>
     <Route
          path="/addblog"
          element={<ProtectedRoute value={login} >
            <AddBlog/>
          </ProtectedRoute>}
           
        /> 
        <Route path="/register" element={<Signup/>}/>
        <Route path="/blog/:id" element={<BlogDetail />} />
        
        <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </div>
  );
}

export default App;
