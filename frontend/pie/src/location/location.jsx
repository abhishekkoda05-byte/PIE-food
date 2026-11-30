import { useState, useEffect } from "react";
import { useNavigate} from "react-router-dom"
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "../assets/css/Location.css";

function Location(){
    const navigate = useNavigate();
    const [ coordinates, setcoordinates ] = useState(null);
    const [ message, setmessage ] = useState("");
    const [ loading, setloading ] = useState(false);

    function getLocation(){
        if(!navigator.geolocation){
            setmessage("location is not supported by this browser");
            return 
        };
        setloading(true);
        setmessage("");
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                setcoordinates({ latitude, longitude });
                setmessage("location obtained successfully");
                setloading(false);
            },
            (error) => {
                setmessage(error.message);
                setloading(false);
            },
            {
                enableHighAccuracy : true,
                timeout : 10000,
                maximumAge : 0
            }
        );
    };
    async function saveLocation(){
        const token = localStorage.getItem("pietoken");
        setloading(true);
        setmessage("");
        try{
          const response = await fetch("http://localhost:3000/api/location", {
           method : "POST",
           headers : {
            "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`
           },
           body : JSON.stringify({
            latitude : coordinates.latitude,
            longitude : coordinates.longitude
           })
          });
          const data = await response.json();
          if(!response.ok){
            throw new Error(data.message || "failed to post location");
          };
          alert("Location saved successfully");
        }catch(error){
            console.error(error.message || "server issues");
            setmessage(error.message);
        }finally{
            setloading(false);
        }
    };
    //get Location 
    useEffect(() => {
        async function getLocation(){
            const token = localStorage.getItem("pietoken");
            setloading(true);
            setmessage("");
            try{
               const response = await fetch("http://localhost:3000/api/location", {
                method : "GET",
                headers : {
                    Authorization : `Bearer ${token}`
                }
               });
               const data = await response.json();
               if(!response.ok){
                throw new Error(data.message || "failed to fetch data ");
                
               };
               setcoordinates({
                latitude : data.savedLocation.latitude,
                longitude : data.savedLocation.longitude
               })
            }catch(error){
                console.error(error.message);
                setmessage(error.message);
            }finally{
                setloading(false);
            }
        };
        getLocation();
    }, []);

    async function updateLocation(){
        const token = localStorage.getItem("pietoken");
        setloading(true);
        setmessage("");
        try{
         const response = await fetch("http://localhost:3000/api/location", {
            method : "PUT", 
            headers : {
                "Content-Type" : "application/json",
                Authorization : `Bearer ${token}`
            },
            body : JSON.stringify({
                latitude : coordinates.latitude,
                longitude : coordinates.longitude
            })
         });
         const data = await response.json();
         if(!response.ok){
            throw new Error(data.message || "failed to update Location");
            
         };

         alert("Your location updated based on ur present Location");
         setmessage("Location updated successfully");
        }catch(error){
            console.error(error.message);
            setmessage(error.message);
        }finally{
            setloading(false);
        }
    };
    async function deleteLocation(){
        const token = localStorage.getItem("pietoken");
        setloading(true);
        setmessage("");
        try{
           const response = await fetch("http://localhost:3000/api/delete-location", {
            method : "DELETE",
            headers : {
                Authorization : `Bearer ${token}`
            }
           });
           const data = await response.json();
           if(!response.ok){
            throw new Error(data.message || "failed to delete location");
            
           };
           setcoordinates(null);
           alert("deleted location successfully");
           setmessage("deleted sucessfully");
        }catch(error){
            console.error(error.message || "server issues");
            setmessage(error.message);
        }finally{
            setloading(false);
        }
    }
    return (
        <>
         <div className="location-page">
            <button className="location-back-button" onClick={() => navigate(-1)}>Back</button>
                <h1 className="location-page-title">My location</h1>
                <button className="location-action-button location-get-button" onClick={getLocation} disabled={loading}>{loading ? "getting location..." : "get my Location"}</button>
                {message && <p className="location-message">{message}</p>}
                {coordinates && (
                    <div className="location-map-card">
            <MapContainer
                className="location-map"
                center={[coordinates.latitude, coordinates.longitude]}
                zoom={15}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />

                <Marker
                    position={[coordinates.latitude, coordinates.longitude]}
                />
            </MapContainer>
            <button className="location-action-button location-save-button" onClick={saveLocation} disabled={loading}>{loading ?  "saving Location..." : "save Location"}</button>
            <button className="location-action-button location-update-button" onClick={updateLocation} disabled={loading}>{loading ? "updating Location..." : "update Location"}</button>
             <button className="location-action-button location-delete-button" onClick={deleteLocation} disabled={loading}>{loading ? "deleteing Location ..." : "delete Location"}</button>
        </div>
            )}
         </div>
        </>
    )
};

export default Location ; 