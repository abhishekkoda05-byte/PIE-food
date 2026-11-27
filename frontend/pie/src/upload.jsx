import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Upload({currentUser}){
    const navigate = useNavigate();
    const [ title, settitle ] = useState("");
    const [ price, setprice ] = useState("");
    const [ description, setdescription ] = useState("");
    const [location , setlocation ] = useState("");
    const [ images, setimages ] = useState([]);

    const [ food, setfood ] = useState([]);
    const [loading, setloading ] = useState(false);
    
    const API = "http://localhost:3000/api/upload";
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
            console.error("server issues", error.message);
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
        console.log(error.message);
        throw new Error(error.message ,"server issues");
        
       }
     }
    return (
        <>
        <button onClick={() => navigate("/incoming")}>
            Incoming Orders
        </button>
        <button onClick={() => navigate("/outgoing")}>My orders </button>
         <h1>Uplaod food </h1>
          <form onSubmit={handleUpload}> 

            <input
         type="file"
         accept="image/*"
         multiple
         onChange={(e) => {
            setimages(Array.from(e.target.files))
         }} 
         required
         />

         <input
         type="text"
         placeholder="title"
         value={title}
         onChange={(e) => settitle(e.target.value)}
         required
         />

         <input 
         type="number"
         placeholder="price"
         value={price}
         onChange={(e) => setprice(e.target.value)} 
         required
         />
           <input 
         type="text"
         placeholder="location"
         value={location}
         onChange={(e) => setlocation(e.target.value)} 
         required
         />

            <textarea
          placeholder="Food description"
          value={description}
          onChange={(e) => setdescription(e.target.value)}
          required
        /> 
        <button type="submit" disabled={loading}>{loading ? "uploading..." : "uploadfood"}</button>
          </form>
       
        <div>
           {
            food.map((item) => {
                console.log(item.images[0]);
                return (
                  item.provider === currentUser._id && (
                        <div key={item._id}>
                       <Link to={`/food/${item._id}`}>
                       <img src={item.images[0].imageUrl} alt={item.title}
                        width="150"/>
                       <h1>{item.title}</h1>
                       <p>{item.price}</p>
                       <button onClick={() => Delete(item._id)}>Delete</button>
                       <button onClick={() => navigate(`/edit-food/${item._id}`)}>Edit</button>
                       </Link>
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