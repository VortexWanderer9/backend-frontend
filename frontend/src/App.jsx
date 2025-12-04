import { useEffect, useState } from "react"
import axios from 'axios'

function App() {
  const [profile, setProfile] = useState([])
 useEffect(() =>{
   axios.get('/api/user')
   .then((response) =>{
    setProfile(response.data)
   })
   .catch((err) =>{
    console.error(err)
   })
 }, [])
 console.log(profile);
 
  return (
    <>
    <div className="poster">
       {profile.map((item) => (
        <div key={item.id} className="card">
        <h2 className="name">{item.name}</h2>
        <div className="image">
          <img width={200} src={item.profileImage} alt="Image" />
        </div>
        <div className="other-info">
          <p className="email">{item.email}</p>
             <div className="add">
              <p>{item.address.street}</p>
              <p>{item.address.city}</p>
               <p>{item.address.postcode}</p>
             </div>
        </div>
      </div>
       ))}
    </div>
    </>
  )
}


export default App
