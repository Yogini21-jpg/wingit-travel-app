import React,{useState} from "react"
import {useNavigate} from "react-router-dom"

function Home(){

const navigate = useNavigate()

const [destination,setDestination] = useState("")

const places = [

{
name:"Paris",
img:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
desc:"Paris is famous for the Eiffel Tower, art museums, fashion and romantic streets."
},

{
name:"Bali",
img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4",
desc:"Bali offers beautiful beaches, temples and vibrant nightlife."
},

{
name:"Tokyo",
img:"https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
desc:"Tokyo mixes modern technology with traditional Japanese culture."
},

{
name:"Dubai",
img:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
desc:"Dubai is known for luxury shopping, skyscrapers and desert safaris."
}

]

function searchDestination(){

if(destination.trim()===""){
alert("Please enter a destination")
return
}

navigate("/destination",{state:{destination}})

}



return(

<div className="fade-in">

<h2>✈️ WingIt Travel</h2>

<input
className="bubble-input"
placeholder="Search destination"
value={destination}
onChange={(e)=>setDestination(e.target.value)}
/>

<button
className="wingit-now-btn-bubble"
onClick={searchDestination}
>
Search Destination
</button>

<div className="bubble-glass">

<h3>WingIt Guidelines</h3>

<ul>
<li>Carry valid ID during travel</li>
<li>Respect local culture</li>
<li>Follow safety instructions</li>
<li>Confirm bookings beforehand</li>
<li>Keep emergency contacts saved</li>
</ul>

</div>

<div className="bubble-glass">

<h3>⭐ WingIt Premium</h3>

<ul>
<li>AI Travel Planner</li>
<li>24/7 Travel Assistance</li>
<li>Exclusive hotel discounts</li>
<li>Priority flight deals</li>
</ul>

</div>

</div>

)

}

export default Home
