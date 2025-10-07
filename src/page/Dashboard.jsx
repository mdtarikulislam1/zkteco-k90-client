import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io('http://192.168.10.167:3000')

export default function Dashboard() {
const [data,setData]=useState([])
const [punch, setPunch] = useState(null);

  useEffect(() => {
  socket.on('userPunch', (data)=>{
    setPunch(data);
console.log(data)
})
return ()=> {
    socket.off('userPunch')
}
  }, []);


  return <div className="w-full h-full flex items-center justify-center">
       {punch &&  <div> <h1>name = {punch.name}</h1> <h1>role = {punch.role}</h1>
      <h1>
  {new Date(punch.attTime).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}
</h1></div>}
 dhhhd
  </div>;
}
