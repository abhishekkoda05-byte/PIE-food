import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom";
import "./assets/css/Edit.css";
import APi from "./api";


function Edit(){
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, settitle] = useState("");
    const [ price, setprice ] = useState("");
    const [ description, setdescription ] = useState("");
    const [ images, setimages ] = useState([]);
    const [ oldimages, setoldimages ] = useState([]);

    const [loading, setloading ] = useState(false);
    const [ fetchloading, setfetchloading ] = useState(true);

    const API = `${APi}/api/upload`;
    const token = localStorage.getItem("pietoken");
    //fetch product details 
    async function fetchfood(){
        try{
            const response = await fetch(API);
            const data = await response.json();
            if(!response.ok){
                console.log(data.message || "failed to fetch data ");
                throw new Error( data.message || "failed to fetch data");
            }
         const selectedFood = data.foods.find((item) => item._id === id);
         if(!selectedFood){
            throw new Error("missing data");  
         }

         settitle(selectedFood.title);
         setprice(selectedFood.price);
         setdescription(selectedFood.description);
         setoldimages(selectedFood.images)
        }catch(error){
            console.error(error.message);
            
        }finally{
            setfetchloading(false);
        }
    };

    useEffect(() => {fetchfood()}, [id]);

    //update food 
    async function update(e){
        console.log("UPDATE FUNCTION CALLED");
        e.preventDefault();
        const formData = new FormData();

        formData.append("title", title);
        formData.append("price", price);
        formData.append("description", description);
        for(const image of images){
            formData.append("images", image)
        }
        try{
           setloading(true);
           const response = await fetch(`${API}/${id}`,{
            method : "PUT",
            headers : {
                Authorization : `Bearer ${token}`
            },
            body : formData
           })
            const data = await response.json();
            console.log("UPDATE RESPONSE:", data);
        if(!response.ok){
            throw new Error(data.message || "failed to fetch data");
        } ;
        alert("food updated successfully");
        navigate(-1);
        
        }catch(error){
            console.error(error.message);
         
        }finally{
            setloading(false);
        }
    }

    if(fetchloading){
        return ( <><h1 className="edit-loading">loading food details... </h1></>)
    }
    return (
        <>
        <button className="product-back-button edit-back-button" onClick={() => navigate(-1)}>Back</button>
         <h1 className="edit-page-title">update food </h1>
         <form className="edit-form" onSubmit={update}>
             <input className="edit-input edit-title-input" type="text" placeholder="title" 
             value={title}
             onChange={(e) => settitle(e.target.value)}
             required
             />
                <input className="edit-input edit-price-input" type="number" placeholder="price" 
             value={price}
             onChange={(e) => setprice(e.target.value)}
             required
             />
             <textarea
              className="edit-input edit-textarea"
              placeholder="description"
              value={description}
              onChange={(e) => setdescription(e.target.value)}
              required
             />
             <input
                className="edit-input edit-file-input"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setimages(Array.from(e.target.files))}
            />
             {oldimages.map((image) => (
                <img className="edit-image-preview" key={image._id} src={image.imageUrl} alt={image.title} width="120"/>
             ))}
             <button className="edit-submit-button" type="submit" disabled={loading}>{loading ? "uploading..." : "upload"}</button>
         </form>
        </>
    )
}

export default Edit;