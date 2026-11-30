
import { useState } from "react";
import "./assets/css/App.css";
import Upload from "./upload"
import { Routes, Route } from "react-router-dom";
import Edit from "./edit"
import Fetchfood from "./productdetails"
import Location  from "./location/location"
import FetchFood from "./productdetails";
import Order from "./orders/order";
import Incoming from "./orders/incomingorders"
import Outgoing from "./orders/outgoing"
import Admin from  "./admin"
import Form from "./becomeone"
import IncomingAdmin from  "./adminincomin"
import OutgoingUser from "./useroutgoing"
import Profile from "./profile"
import Home from "./home"
import API from "./api";


function App() {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [message, setmessage] = useState("");
    const [isLogin, setisLogin] = useState(true);
    const [loading, setloading] = useState(false);

    const [currentUser, setcurrentUser] = useState(() => {
        const User = localStorage.getItem("pieUser");
        return User ? JSON.parse(User) : null;
    });

    async function handleLogin(e) {
        e.preventDefault();
        setmessage("");
        setloading(true);

        try {
            const endpoint = isLogin ? "/login" : "/register";

            const payload = isLogin
                ? { email, password }
                : { name, email, password };

            const response = await fetch(
                `${API}/api${endpoint}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                
                throw new Error(data.message || "Failed to fetch data");
            }

            if (isLogin) {
                const body = {
                     _id: data._id,
                    name: data.name,
                    role: data.role,
                    status: data.status
                };

                localStorage.setItem("pietoken", data.token);
                localStorage.setItem("pieUser", JSON.stringify(body));

                setcurrentUser(body);
                setmessage("Login successful!");

            } else {
                setmessage("Account created successfully!");

                setisLogin(true);
                setname("");
                setemail("");
                setpassword("");
            }

        } catch (error) {
            console.error(error.message);
            setmessage(error.message);
        } finally {
            setloading(false);
        }
    }

    function handleLogout() {
        localStorage.removeItem("pieUser");
        localStorage.removeItem("pietoken");

        setcurrentUser(null);
        setname("");
        setemail("");
        setpassword("");
        setmessage("");
        setisLogin(true);
    }

    return (
        <>
            {currentUser ? (
              <Routes>
                <Route 
                path="/"
                element = {
                      <div className="app-shell">
                    
                     <Home/>

                    <button className="logout-button" onClick={handleLogout}>
                        Log out
                    </button>
                </div>
                }
                />
                <Route path="upload" element={<Upload  currentUser={currentUser}/>}/>
                <Route path="/edit-food/:id" element={<Edit/>}/>
                <Route path="/food/:id" element={<FetchFood/>}/>
                <Route path="/order/:id" element={<Order/>}></Route>
                <Route path="/incoming" element={<Incoming/>}></Route>
                <Route path="outgoing" element={<Outgoing/>}></Route>
                <Route path="location" element={<Location/>}/>
                <Route path="/admin" element={<Admin/>} />
                <Route path = "/Form" element={<Form/>}/>
                <Route path="/incomingAdmin" element={<IncomingAdmin/>}/>
                <Route path="/OutgoingUser" element={<OutgoingUser/>}/>
                <Route path="/Profile" element={<Profile/>}/>
                <Route path="/home" element={<Home/>}/>
              </Routes>
            ) : (
                <div className="auth-page auth-marketplace-layout">
                      <p className="auth-brand auth-visual-brand">PIE 🍴</p>

                    <button
                        className="auth-tab auth-tab-login"
                        onClick={() => {
                            setisLogin(true);
                            setmessage("");
                        }}
                    >
                        Login
                    </button>

                    <button
                        className="auth-tab auth-tab-register"
                        onClick={() => {
                            setisLogin(false);
                            setmessage("");
                        }}
                    >
                        Create Account
                    </button>

                    <p className="auth-title auth-form-title">{isLogin ? "Login" : "Create Account"}</p>

                    <form className="auth-form auth-form-card" onSubmit={handleLogin}>
                        {!isLogin && (
                            <input
                                className="auth-input auth-input-name"
                                type="text"
                                placeholder="Enter name"
                                value={name}
                                onChange={(e) => setname(e.target.value)}
                                required
                            />
                        )}

                        <input
                            className="auth-input auth-input-email"
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            required
                        />

                        <input
                            className="auth-input auth-input-password"
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            required
                        />

                        <p className="auth-message auth-form-message">{message}</p>

                        <button className="auth-submit auth-submit-button" type="submit" disabled={loading}>
                            {loading
                                ? "Please wait..."
                                : isLogin
                                    ? "Login"
                                    : "Create Account"}
                        </button>
                    </form>
                </div>
            )};
            
        </>
    );
}

export default App;
