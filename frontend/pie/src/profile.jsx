import { useState , useEffect } from "react";
import { useNavigate  } from "react-router-dom";
import "./assets/css/Profile.css";

const PROFILE_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 150 150'%3E%3Crect width='150' height='150' fill='%23F8F5EF'/%3E%3Ccircle cx='75' cy='57' r='28' fill='%23E8E8E8'/%3E%3Cpath d='M20 142c6-30 27-47 55-47s49 17 55 47' fill='%23E8E8E8'/%3E%3C/svg%3E";

function Profile(){
    const navigate = useNavigate();
 const [ user, setuser ] = useState(null);
 const [loading, setloading ] = useState(false);
 const [message, setmessage ] =useState("");

 const [name, setname ] = useState("");
 const [phoneNumber, setphoneNumber ] = useState("");
 const [ bio, setbio] = useState("");
 const [location, setlocation ] = useState("");
 const [profileImage, setprofileImage ] = useState("");

 const [currentPassword, setcurrentPassword ] = useState("");
 const [ newPassword, setnewPassword ] = useState("");
 //get 
  async function Details(){
        const token = localStorage.getItem("pietoken");
        setloading(true);
        setmessage("");
        try{
          const response = await fetch("http://localhost:3000/api/profile", { 
            method : "GET",
            headers : {
                Authorization :`Bearer ${token}`
            }
          });
          const data = await response.json();
          if(!response.ok){
            throw new Error(data.message || "failed to fetch data");
            
          };
          setuser(data.user);
          setname(data.user.name || "");
          setphoneNumber( data.user.phoneNumber || "");
           setbio(data.user.bio || "");
             setlocation(data.user.location || "");
             const savedImage = data.user.profileImage || "";
             setprofileImage(/^https?:\/\//.test(savedImage) ? savedImage : "");
        }catch(error){
            console.error(error.message || "server issues");
            setmessage(error.message);
        }finally{
            setloading(false);
        }
    };

 useEffect(() => {
    Details();
 }, []);

 async function UpdateProfile(e){
  e.preventDefault();
  setloading(true);
  setmessage("");
  try{
    const token = localStorage.getItem("pietoken");
     const response = await fetch("http://localhost:3000/api/profile",{
        method : "PUT",
        headers : {
            "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`
        },
        body : JSON.stringify({
            name,
            phoneNumber,
            location,
            bio,
            profileImage
        })
     });
     const data = await response.json();
     if(!response.ok){
        throw new Error(data.message || "failed to update data");
        
     };
     setuser(data.user);
    
  }catch(error){
    console.error(error.message || "server issues");
    setmessage(error.message);
  }finally{
    setloading(false);
  }
 };
 //change password
 async function Harshini(e){
  e.preventDefault();
  setloading(true);
  setmessage("");
  try{
    const token = localStorage.getItem("pietoken");
   const response = await fetch("http://localhost:3000/api/changepass", {
    method : "PUT",
    headers : {
      "Content-Type" : "application/json",
      Authorization : `Bearer ${token}`
    },
    body : JSON.stringify({
      currentPassword,
      newPassword
    })
   });
   const data = await response.json();
   if(!response.ok){
    throw new Error(data.message || "failed to update password");
    
   }
   setcurrentPassword("");
   setnewPassword("");
   setmessage(data.message);
   alert("password changed");
  }catch(error){
console.error(error.message || "server issues");
setmessage(error.message);
  }finally{
    setloading(false);
  }
 }
      if (loading && !user) {
        return <p className="profile-state profile-state-loading">Loading profile...</p>;
     }
         if (!user) {
        return (
            <div className="profile-error-state">
                <p className="profile-state profile-state-error">{message}</p>
                <button className="profile-retry-button" onClick={Details}>Retry</button>
            </div>
        );
     }
     return (
         <>
          <button className="profile-back-button" onClick={() => navigate(-1)}>Back</button>
           {message && <p className="profile-notice">{message}</p>}

          
    <div className="profile-container">

              <h2 className="profile-page-title">My Profile</h2>
              {/* Profile Header */}
      <div className="profile-header">

          <div className="profile-image-wrap">
              <img
                  className="profile-image-img"
                  src={profileImage && /^(https?:\/\/|blob:|data:image\/)/.test(profileImage) ? profileImage : PROFILE_FALLBACK}
                  onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = PROFILE_FALLBACK;
                  }}
                  alt="Profile"
                  width = "150"
              />
          </div>

         

      </div>

        {/* Profile Details */}
        <form onSubmit={UpdateProfile} className="profile-form profile-card">

            <h3 className="profile-section-title">Personal Details</h3>

            <div className="profile-field">
                <label className="profile-label">Name</label>
                <input
                    className="profile-input"
                    type="text"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    required
                />
            </div>

            <div className="profile-field">
                <label className="profile-label">Email</label>
                <input
                    className="profile-input"
                    type="email"
                    value={user.email}
                    disabled
                />
            </div>

            <div className="profile-field">
                <label className="profile-label">Phone Number</label>
                <input
                    className="profile-input"
                    type="number"
                    value={phoneNumber}
                    onChange={(e) => setphoneNumber(e.target.value)}
                />
            </div>

            <div className="profile-field">
                <label className="profile-label">Location</label>
                <input
                    className="profile-input"
                    type="text"
                    value={location}
                    onChange={(e) => setlocation(e.target.value)}
                />
            </div>

            <div className="profile-field profile-field-full">
                <label className="profile-label">Bio</label>
                <textarea
                    className="profile-input profile-textarea"
                    value={bio}
                    onChange={(e) => setbio(e.target.value)}
                    rows={4}
                />
            </div>
            <div className="profile-field profile-field-full">
            <label className="profile-label">Change Profile Picture</label>

            <input
                className="profile-input profile-file-input"
                type="file"
                accept="image/*"
                onChange={async (e) => {
                    const file = e.target.files[0];

                    if (file) {
                        const previousImage = profileImage;
                        const previewUrl = URL.createObjectURL(file);
                        setprofileImage(previewUrl);

                        try {
                            const token = localStorage.getItem("pietoken");
                            const formData = new FormData();
                            formData.append("profileImage", file);
                            const response = await fetch("http://localhost:3000/api/profile-image", {
                                method: "PUT",
                                headers: {
                                    Authorization: `Bearer ${token}`
                                },
                                body: formData
                            });
                            const data = await response.json();
                            if (!response.ok) {
                                throw new Error(data.message || "failed to upload profile image");
                            }
                            setprofileImage(data.profileImage);
                            setuser((previous) => previous ? { ...previous, profileImage: data.profileImage } : previous);
                            URL.revokeObjectURL(previewUrl);
                        } catch (error) {
                            console.error(error.message || "server issues");
                            setprofileImage(previousImage);
                            setmessage(error.message);
                            URL.revokeObjectURL(previewUrl);
                        }
                    }
                }}
            />
        </div>

            <button className="profile-primary-button profile-save-button" type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
            </button>

        </form>

        {/* Change Password */}
        <div className="password-section profile-card">

            <h3 className="profile-section-title">Change Password</h3>

            <form className="profile-password-form" onSubmit={Harshini}>

                <div className="profile-field">
                    <label className="profile-label">Current Password</label>
                    <input
                        className="profile-input"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setcurrentPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="profile-field">
                    <label className="profile-label">New Password</label>
                    <input
                        className="profile-input"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setnewPassword(e.target.value)}
                        required
                    />
                </div>

                <button className="profile-primary-button profile-password-button" type="submit" disabled={loading}>
                    {loading ? "Changing..." : "Change Password"}
                </button>

            </form>

        </div>

    </div>

        </>
    )
}

export default Profile;