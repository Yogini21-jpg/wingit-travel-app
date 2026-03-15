import React,{useState} from "react"

function Booking(){

const [aadhar,setAadhar] = useState("")
const [passport,setPassport] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")
const [address,setAddress] = useState("")
const [payment,setPayment] = useState("")

const [error,setError] = useState("")

function confirmBooking(){

/* Aadhaar validation */

if(!/^[0-9]{12}$/.test(aadhar)){
setError("Aadhaar must be 12 digits")
return
}

/* Passport validation */

if(passport.length < 6){
setError("Enter a valid passport number")
return
}

/* Email validation */

if(!/\S+@\S+\.\S+/.test(email)){
setError("Enter a valid email address")
return
}

/* Phone validation */

if(!/^[0-9]{10}$/.test(phone)){
setError("Phone number must be 10 digits")
return
}

/* Address validation */

if(address.trim()===""){
setError("Address is required")
return
}

/* Payment validation */

if(payment===""){
setError("Please select a payment method")
return
}

setError("")

alert("Booking Confirmed! ✈️ Your WingIt trip is successfully booked.")

}

return(

<div className="fade-in">

<h2>Booking Details</h2>

<input
className="bubble-input"
placeholder="Aadhaar Number"
value={aadhar}
onChange={(e)=>setAadhar(e.target.value)}
/>

<input
className="bubble-input"
placeholder="Passport Number"
value={passport}
onChange={(e)=>setPassport(e.target.value)}
/>

<input
className="bubble-input"
placeholder="Email Address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
className="bubble-input"
placeholder="Phone Number"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<input
className="bubble-input"
placeholder="Address"
value={address}
onChange={(e)=>setAddress(e.target.value)}
/>

<select
className="bubble-input"
value={payment}
onChange={(e)=>setPayment(e.target.value)}
>

<option value="">Select Payment Method</option>
<option value="upi">UPI</option>
<option value="card">Credit / Debit Card</option>
<option value="netbanking">Net Banking</option>

</select>

{error && (

<p style={{color:"red",fontSize:"14px"}}>
{error}
</p>

)}

<button
className="wingit-now-btn-bubble"
onClick={confirmBooking}
>
Confirm Booking
</button>

</div>

)

}

export default Booking
