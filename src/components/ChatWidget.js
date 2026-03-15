import React,{useState} from "react"

function ChatWidget(){

const [open,setOpen] = useState(false)
const [message,setMessage] = useState("")
const [messages,setMessages] = useState([
{sender:"bot",text:"Hello! I'm WingIt AI. How can I help you with your travel plans? ✈️"}
])

function sendMessage(){

if(message.trim()==="") return

const userMessage = {sender:"user",text:message}

setMessages([...messages,userMessage])

let reply=""

const msg = message.toLowerCase()

if(msg.includes("budget"))
reply="Your travel budget depends on destination, travel type and number of people."

else if(msg.includes("passport"))
reply="Make sure your passport is valid for at least 6 months before international travel."

else if(msg.includes("best time"))
reply="The best time depends on the destination climate and tourist season."

else if(msg.includes("flight"))
reply="WingIt Premium can help you find the best flight deals."

else
reply="Thanks for your question! Our travel team will respond shortly."

const botMessage = {sender:"bot",text:reply}

setTimeout(()=>{
setMessages(prev=>[...prev,botMessage])
},600)

setMessage("")

}

return(

<div>

{/* Floating Button */}

<button
className="chat-button"
onClick={()=>setOpen(!open)}
>
💬
</button>

{/* Chat Window */}

{open && (

<div className="chat-window">

<div className="chat-header">

WingIt Support

</div>

<div className="chat-body">

{messages.map((msg,i)=>(

<div
key={i}
className={msg.sender==="user"?"user-msg":"bot-msg"}
>

{msg.text}

</div>

))}

</div>

<div className="chat-input">

<input
placeholder="Ask a question..."
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button onClick={sendMessage}>
Send
</button>

</div>

</div>

)}

</div>

)

}

export default ChatWidget
