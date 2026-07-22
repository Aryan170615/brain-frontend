import { useRef } from "react";
import Button from "../components/Button"
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signin = () => {
    const Navigate = useNavigate()
    const usernameRef = useRef<HTMLInputElement | null>(null)
    const passwordRef = useRef<HTMLInputElement | null>(null)

    async function signin(){
       const username = usernameRef.current?.value;
       const password = passwordRef.current?.value

      // use http not https wasted so much time
       const response = await axios.post("http://localhost:3000/api/v1/signin", {
                username: username,
                password: password    
       })
       const jwt = response.data.token;
       localStorage.setItem("token", jwt);
       localStorage.setItem("user",   username || "");  
    //    redirect the user to the dashboard
          Navigate('/');
    }

  return (
    <div className="h-screen flex flex-col bg-gray-200 justify-center items-center">
      <div className="bg-white rounded-xl min-w-48 p-10 flex flex-col gap-4">
        <input ref={usernameRef} type="text" placeholder="username" className="px-2 py-4 outline-none border border-gray-200 w-64 rounded-2xl"/>
        <input ref={passwordRef} type="text" placeholder="password" className="px-2 py-4 outline-none border border-gray-200 w-64 rounded-2xl"/>
        <div className="flex justify-center">
        <Button onClick={signin} variant="primary" text="Signin" size="md" />
        </div>
      </div>
    </div>
  )
}

export default Signin
