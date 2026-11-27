
import { useState } from "react";
import Upload from "./upload"
import { Routes, Route } from "react-router-dom";
import Edit from "./edit"
import Fetchfood from "./productdetails"
import FetchFood from "./productdetails";
import Order from "./orders/order";
import Incoming from "./orders/incomingorders"
import Outgoing from "./orders/outgoing"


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
                `http://localhost:3000/api${endpoint}`,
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
                      <div>
                    <h1>PIE 🍴</h1>
                    <p>Welcome</p>
                    <p>You are successfully logged in.</p>

                    <p>{currentUser.name}</p>
                    <p>{currentUser.role}</p>
                    <p>{currentUser.status}</p>


                    <Upload currentUser={currentUser}/>

                    <button onClick={handleLogout}>
                        Log out
                    </button>
                </div>
                }
                />
                <Route path="/edit-food/:id" element={<Edit/>}/>
                <Route path="/food/:id" element={<FetchFood/>}/>
                <Route path="/order/:id" element={<Order/>}></Route>
                <Route path="/incoming" element={<Incoming/>}></Route>
                <Route path="outgoing" element={<Outgoing/>}></Route>
              </Routes>
            ) : (
                <div>
                    <p>PIE 🍴</p>

                    <button
                        onClick={() => {
                            setisLogin(true);
                            setmessage("");
                        }}
                    >
                        Login
                    </button>

                    <button
                        onClick={() => {
                            setisLogin(false);
                            setmessage("");
                        }}
                    >
                        Create Account
                    </button>

                    <p>{isLogin ? "Login" : "Create Account"}</p>

                    <form onSubmit={handleLogin}>
                        {!isLogin && (
                            <input
                                type="text"
                                placeholder="Enter name"
                                value={name}
                                onChange={(e) => setname(e.target.value)}
                                required
                            />
                        )}

                        <input
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            required
                        />

                        <p>{message}</p>

                        <button type="submit" disabled={loading}>
                            {loading
                                ? "Please wait..."
                                : isLogin
                                    ? "Login"
                                    : "Create Account"}
                        </button>
                    </form>
                </div>
            )}
        </>
    );
}

export default App;
