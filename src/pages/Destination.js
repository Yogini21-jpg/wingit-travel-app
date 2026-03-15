import React,{useEffect,useState} from "react"
import {useLocation,useNavigate} from "react-router-dom"

function Destination(){

const location = useLocation()
const navigate = useNavigate()

const destination = location.state?.destination

const [weather,setWeather] = useState(null)

useEffect(()=>{

if(destination){

fetch(`https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&current_weather=true`)
.then(res=>res.json())
.then(data=>setWeather(data.current_weather))

}

},[destination])

if(!destination){
return <h2>No destination selected</h2>
}

const image = `https://source.unsplash.com/900x500/?${destination},city`
const map = `https://www.google.com/maps?q=${destination}&output=embed`

return(

<div className="fade-in">

<h1>{destination}</h1>

<img
src={image}
alt={destination}
className="destination-img"
/>

<h2>Location</h2>

<iframe
title="map"
src={map}
className="map-frame"
/>

{/* WEATHER */}

<h2>Current Weather</h2>

{weather ? (

<p>

Temperature: {weather.temperature}°C  
Wind Speed: {weather.windspeed} km/h

</p>

):(

<p>Loading weather...</p>

)}

{/* CURRENCY */}

<h2>Currency Converter</h2>

<p>

Approx travel conversion:  
₹1000 ≈ $12 USD (approx)

</p>

<div className="destination-buttons">

<button
className="wingit-now-btn-bubble"
onClick={()=>navigate("/planner",{state:{destination}})}
>

Generate AI Travel Plan

</button>

<button
className="premium-btn"
onClick={()=>navigate("/booking",{state:{destination}})}
>

Book Trip with WingIt

</button>

</div>

</div>

)

}

export default Destination
