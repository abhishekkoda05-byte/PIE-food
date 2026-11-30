import { useState } from "react"
import Incoming from "./adminincomin"
import "./assets/css/Admin.css"
import API from "./api";

function AdminLogin(){

 const [email, setemail ] = useState("");
 const [ password, setpassword ] = useState("");
 const [ loading, setloading ] = useState(false);
 const [ message , setmessage ] = useState("");
 const [ Admin, setAdmin ] = useState(() => {
    const user = localStorage.getItem("pieadmin");
    return user ? JSON.parse(user) : null;
 })

 async function admin(e){
    e.preventDefault();
    setloading(true);
    setmessage("");
  
    try{
     const response = await fetch(`${API}/api/login1`,{
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        
        },
        body : JSON.stringify({
            email,
            password
        })
     });
     const data = await response.json();
     if(!response.ok){
        throw new Error(data.message || "failed to load data");
        
     }
   if(data.type !== "admin"){
    throw new Error("admin access only");
   }
   const admindata = {
       name : data.name,
       type : data.type
   }
   
   localStorage.setItem("pieadminuser", data.token);
   localStorage.setItem("pieadmin", JSON.stringify(admindata))
   setAdmin(admindata)
    }catch(error){
        console.error(error.message || "server issues");
        setmessage(error.message);
    }finally{
        setloading(false);
    }
 }
 function handlelogout(){
    localStorage.removeItem("pieadmin");
    localStorage.removeItem("pieadminuser");
    setemail("");
    setpassword("");
    setAdmin(null);
 }
    return (
   <div className="admin-page">
   {Admin ? (
    <div className="admin-dashboard">
        <h1 className="admin-greeting">hello</h1>
        <Incoming/>
        <button className="admin-logout-button" onClick={ handlelogout}>log out admin</button>
    </div>
   ) : (
    <div className="admin-login-shell">
            <h2 className="admin-login-title">Admin Login</h2>

        <form className="admin-login-form" onSubmit={admin}>
            <input
                className="admin-input"
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
                required
            />

            <input
                className="admin-input"
                type="password"
                placeholder="Admin Password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                required
            />

            <button className="admin-login-button" type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
            </button>

            {message && <p className="admin-message">{message}</p>}
        </form>
    </div>
   )}
   </div>
    );
};

export default AdminLogin ; 