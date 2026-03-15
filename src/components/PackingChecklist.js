import React,{useState} from "react"

function PackingChecklist(){

const [items,setItems] = useState({
passport:false,
clothes:false,
charger:false,
tickets:false,
medicine:false
})

function toggleItem(item){

setItems({
...items,
[item]:!items[item]
})

}

return(

<div className="packing-box">

<h2>Packing Checklist</h2>

{Object.keys(items).map(item=>(

<label key={item}>

<input
type="checkbox"
checked={items[item]}
onChange={()=>toggleItem(item)}
/>

{item}

</label>

))}

</div>

)

}

export default PackingChecklist
