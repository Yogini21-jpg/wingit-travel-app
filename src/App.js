import React from "react";
import ChatWidget from "./components/ChatWidget"

import {BrowserRouter as Router,Routes,Route} from "react-router-dom";

import Home from "./pages/Home";
import Destination from "./pages/Destination";
import Planner from "./pages/Planner";
import Booking from "./pages/Booking";

import "./App.css";

function App(){

return(

<Router>

<div className="app-container">

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/destination" element={<Destination/>}/>
<Route path="/planner" element={<Planner/>}/>
<Route path="/booking" element={<Booking/>}/>

</Routes>
<ChatWidget/>

</div>


</Router>

)

}

export default App
