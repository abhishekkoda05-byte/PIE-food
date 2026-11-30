import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Hero from "./hero"
import "./assets/css/Home.css"
import API from "./api";

function Home() {
    const navigate = useNavigate();

    const [foods, setfoods] = useState([]);
    const [loading, setloading] = useState(false);
    const [message, setmessage] = useState("");
    const [search, setsearch] = useState("");

    useEffect(() => {
        async function PRODUCTS() {
            setloading(true);
            setmessage("");

            try {
                const response = await fetch(`${API}/api/upload`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "failed to fetch data");
                }

                setfoods(data.foods);

            } catch (error) {
                console.error(error.message);
                setmessage(error.message);
            } finally {
                setloading(false);
            }
        }

        PRODUCTS();
    }, []);

    const filteredFoods = foods.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <p className="home-brand">PIE 🍴</p>

            <input
                className="home-search"
                type="text"
                placeholder="search homefoods"
                value={search}
                onChange={(e) => setsearch(e.target.value)}
            />
           

            <button className="home-action-button home-action-orders" onClick={() => navigate("/outgoing")}>
                My orders
            </button>

            <button className="home-action-button home-action-location" onClick={() => navigate("/Location")}>
                Get my location
            </button>

            <button className="home-action-button home-action-sell" onClick={() => navigate("/upload")}>
                sell food
            </button>

            <button className="home-action-button home-action-provider" onClick={() => navigate("/Form")}>
                Become a provider
            </button>

            <button className="home-action-button home-action-profile" onClick={() => navigate("/Profile")}>
                Profile
            </button>
             <Hero/>

            {loading && <p className="home-status home-status-loading">Loading foods...</p>}

            {message && <p className="home-status home-status-error">{message}</p>}

            {!loading && filteredFoods.length === 0 && (
                <p className="home-status home-status-empty">No foods found</p>
            )}

            {filteredFoods.map((food) => (
                <div className="home-food-card" key={food._id}>
                    <Link className="home-food-link" to={`/food/${food._id}`}>
                        <img
                            className="home-food-image"
                            src={food.images[0].imageUrl}
                            alt={food.title}
                            width="150"
                        />

                        <h3 className="home-food-title">{food.title}</h3>
                        <h3 className="home-food-price">${food.price}</h3>
                    </Link>
        </div>
            ))}

            <footer className="home-footer">
                <span className="home-footer-logo">PIE 🍴</span>
                <span className="home-footer-credit">Made for Unified Mentor · Created by abhishekkoda05@gmail.com · Inspired from honeypie</span>
            </footer>
        </>
    );
}

export default Home;