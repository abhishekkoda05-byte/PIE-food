
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "./assets/css/ProductDetails.css";

const API = "http://localhost:3000/api/upload";

function FetchFood() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [food, setfood] = useState(null);
    const [loading, setloading] = useState(false);
    const [error, seterror] = useState("");

    // Delivery
    const [delivery, setdelivery] = useState(null);
    const [deliveryLoading, setdeliveryloading] = useState(false);
    const [deliveryerror, setdeliveryerror] = useState("");

    useEffect(() => {
        async function Food() {
            setloading(true);
            seterror("");

            try {
                const token = localStorage.getItem("pietoken");

                const response = await fetch(`${API}/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch food");
                }

                setfood(data.data);

                // Check delivery only for customers
                const user = JSON.parse(localStorage.getItem("pieUser"));

                console.log("USER ROLE:", user?.role);
console.log("FOOD OWNER:", data.data.owner);
                if (user?.role === "requester") {
                    Delivery(data.data.owner);
                }

            } catch (error) {
                seterror(error.message);
            } finally {
                setloading(false);
            }
        }

        Food();
    }, [id]);

    async function Delivery(providerId) {
        const token = localStorage.getItem("pietoken");
     

        setdeliveryloading(true);
        setdeliveryerror("");

        try {
     

            const response = await fetch("http://localhost:3000/api/delivery", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ providerId })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to check delivery");
            }

            setdelivery(data);
              console.log("Delivery API response:", data);
        } catch (error) {
            console.error(error.message);
            setdeliveryerror(error.message);
        } finally {
            setdeliveryloading(false);
        }
    }

    const positions =
        delivery?.customerLocation?.latitude != null &&
        delivery?.customerLocation?.longitude != null &&
        delivery?.providerLocation?.latitude != null &&
        delivery?.providerLocation?.longitude != null
            ? [
                [
                    delivery.customerLocation.latitude,
                    delivery.customerLocation.longitude
                ],
                [
                    delivery.providerLocation.latitude,
                    delivery.providerLocation.longitude
                ]
            ]
            : [];

    if (loading) {
        return <p className="product-page-status product-page-status-loading">Loading product details...</p>;
    }

    if (error) {
        return <p className="product-page-status product-page-status-error">{error}</p>;
    }

    if (!food) {
        return <p className="product-page-status product-page-status-empty">Food not found</p>;
    }

    return (
        <>
            <button className="product-back-button" onClick={() => navigate(-1)}>Back</button>

            <p className="product-eyebrow">Food details</p>

            {food.images?.map((image) => (
                <img
                    className="product-image"
                    key={image._id}
                    src={image.imageUrl}
                    alt={food.title}
                    width="150"
                />
            ))}

            <p className="product-title">{food.title}</p>
            <p className="product-price">{food.price}</p>
            <p className="product-description">{food.description}</p>
            <p className="product-location">{food.location}</p>

            <button className="product-order-button" onClick={() => navigate(`/order/${food._id}`)}>
                Order
            </button>

            {deliveryLoading && <p className="product-delivery-message">Checking delivery availability...</p>}

            {deliveryerror && <p className="product-delivery-message product-delivery-error">{deliveryerror}</p>}

            {delivery && positions.length === 2 && (
                <MapContainer
                    className="product-map"
                    center={positions[0]}
                    zoom={13}
                    style={{ height: "400px", width: "100%" }}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution="&copy; OpenStreetMap"
                    />

                    <Marker position={positions[0]} />
                    <Marker position={positions[1]} />

                    <Polyline positions={positions} />
                </MapContainer>
            )}
        </>
    );
}

export default FetchFood;
