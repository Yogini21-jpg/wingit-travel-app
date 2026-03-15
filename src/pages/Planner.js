import React,{useState} from "react"
import {useLocation,useNavigate} from "react-router-dom"

function Planner(){

const location = useLocation()
const navigate = useNavigate()

const place = location.state?.destination || location.state?.name || "Selected Destination"

const [travelType,setTravelType] = useState("")
const [people,setPeople] = useState(1)
const [names,setNames] = useState("")
const [date,setDate] = useState("")

const [budget,setBudget] = useState("")
const [error,setError] = useState("")

function generatePlan(){

if(travelType===""){
setError("Please select travel type")
return
}

if(people<1){
setError("Enter number of travellers")
return
}

if(names.trim()===""){
setError("Please enter traveller names")
return
}

if(date===""){
setError("Please select travel date")
return
}

setError("")

let base=20000

if(travelType==="group") base=15000
if(travelType==="family") base=18000

const total = base * Number(people)

setBudget(total)

}

return(

<div className="fade-in">

<h2>Trip Planner</h2>

<p><b>Destination:</b> {place}</p>

<div className="travel-buttons">

<button
className="t-btn-bubble"
onClick={()=>setTravelType("solo")}
>
Solo
</button>

<button
className="t-btn-bubble"
onClick={()=>setTravelType("group")}
>
Group
</button>

<button
className="t-btn-bubble"
onClick={()=>setTravelType("family")}
>
Family
</button>

</div>

<input
className="bubble-input"
type="number"
placeholder="Number of people"
value={people}
onChange={(e)=>setPeople(e.target.value)}
/>

<input
className="bubble-input"
placeholder="Names of travellers"
value={names}
onChange={(e)=>setNames(e.target.value)}
/>

<input
className="bubble-input"
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<button
className="wingit-now-btn-bubble"
onClick={generatePlan}
>
Generate Plan
</button>

{error && (
<p style={{color:"red"}}>{error}</p>
)}

{budget && (

<div className="summary-bubble-card">

<h3>Estimated Budget</h3>

<h2>₹{budget}</h2>

<p>

Trip Type: {travelType}  
Travellers: {people}

</p>

<button
className="wingit-now-btn-bubble"
onClick={()=>navigate("/booking",{state:{place,people,names,date,budget}})}
>
Proceed to Booking
</button>

</div>

)}

</div>

)

}

export default Planner
