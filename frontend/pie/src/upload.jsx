import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./assets/css/Upload.css";
import API from "./api";

function Upload({currentUser}){
   console.log("Current User:", JSON.stringify(currentUser, null, 2));
    const navigate = useNavigate();
    const [ title, settitle ] = useState("");
    const [ price, setprice ] = useState("");
    const [ description, setdescription ] = useState("");
    const [location , setlocation ] = useState("");
    const [ images, setimages ] = useState([]);

    const [ food, setfood ] = useState([]);
    const [loading, setloading ] = useState(false);
    
    const API = `${API}/api/upload`;
    const token = localStorage.getItem("pietoken");

    //fetch data

    async function fetchProducts(){
        try{
                const response = await fetch(API);
                const data = await response.json();
                if(!response.ok){
                    throw new Error(data.message || "failed to fetch");
                };

            setfood(data.foods);
        }catch(error){
            console.log(error.message);
        }
    }
    useEffect(() => {
        fetchProducts();
    }, []);

    //upload products
    async function handleUpload(e){
        e.preventDefault();
        const formData = new FormData();

        formData.append("title", title);
        formData.append("price", price);
        formData.append("description", description);
        formData.append("location", location)
        for (const image of images){
            formData.append("images", image);
        }
        try{
            setloading(true);
            const response = await fetch(API, {
                method : "POST",
                headers : {
                  Authorization : `Bearer ${token}`
                },
                body : formData
            });
            const data = await response.json();
            if(!response.ok){
                throw new Error(data.message || "failed to fettch data");
            };
            alert("food uploaded sucessfully");
            settitle("");
            setprice("");
            setdescription("");
            setlocation("");
            setimages([]);
            await fetchProducts();

        }catch(error){
           alert(error.message)
        }finally{
            setloading(false);
        }
    }
     //delete product 
     async function Delete(id){
       try{ 
        const response = await fetch(`${API}/${id}`, {
            method : "DELETE",
            headers : {
                Authorization : `Bearer ${token}`
            },
        });
        const data = await response.json();
        if(!response.ok){
            throw new Error(data.message ||"failed to delete ");
        };
        alert("food deleted successfully");
        await fetchProducts();
       }catch(error){
        console.error(error.message)
        
       }
     }
    return (
        <>
         <button className="upload-back-button" onClick={() => navigate(-1)}>Back</button>
        <button className="upload-nav-button" onClick={() => navigate("/incoming")}>
            Incoming Orders
        </button>
       
       
        <button className="upload-nav-button upload-admin-button" onClick={() => navigate("/Admin")}>Admin Only</button>
        
      
         <h1 className="upload-page-title">Uplaod food </h1>
          <form className="upload-form" onSubmit={handleUpload}> 

            <input
         className="upload-input upload-file-input"
         type="file"
         accept="image/*"
         multiple
         onChange={(e) => {
            setimages(Array.from(e.target.files))
         }} 
         required
         />

         <input
         className="upload-input upload-title-input"
         type="text"
         placeholder="title"
         value={title}
         onChange={(e) => settitle(e.target.value)}
         required
         />

         <input 
         className="upload-input upload-price-input"
         type="number"
         placeholder="price"
         value={price}
         onChange={(e) => setprice(e.target.value)} 
         required
         />
           <input 
         className="upload-input upload-location-input"
         type="text"
         placeholder="location"
         value={location}
         onChange={(e) => setlocation(e.target.value)} 
         required
         />

            <textarea
          className="upload-input upload-textarea"
          placeholder="Food description"
          value={description}
          onChange={(e) => setdescription(e.target.value)}
          required
        /> 
        <button className="upload-submit-button" type="submit" disabled={loading}>{loading ? "uploading..." : "uploadfood"}</button>
          </form>
       
        <div className="upload-products">
           {
            food.map((item) => {
            
                return (
                  item.owner === currentUser._id && (
                        <div className="upload-product-card" key={item._id}>
                       <Link className="upload-product-link" to={`/food/${item._id}`}>
                       <img className="upload-product-image" src={item.images[0].imageUrl} alt={item.title}
                        width="150"/>
                       <h1 className="upload-product-title">{item.title}</h1>
                       <p className="upload-product-price">{item.price}</p>
                       </Link>
                       <button className="upload-delete-button" onClick={() => Delete(item._id)}>Delete</button>
                       <button className="upload-edit-button" onClick={() => navigate(`/edit-food/${item._id}`)}>Edit</button>
                    </div>
                  )
                )
            })
           }
        </div>
        </>
    )
};

export default  Upload;