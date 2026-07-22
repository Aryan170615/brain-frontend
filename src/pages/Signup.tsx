import { useRef } from "react"
import Button from "../components/Button"
import { BACKEND_URL } from "../config"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Signup = () => {
    const navigate = useNavigate()
    const usernameRef = useRef<HTMLInputElement | null>(null)
    const passwordRef = useRef<HTMLInputElement | null>(null)

    async function signup(){
       const username = usernameRef.current?.value;
       const password = passwordRef.current?.value

       await axios.post(`${BACKEND_URL}/api/v1/signup`, {
                username: username,
                password: password    
       })
       navigate("/signin")
    }

  return (
    <div className="h-screen flex flex-col bg-gray-200 justify-center items-center">
      <div className="bg-white rounded-xl min-w-48 p-10 flex flex-col gap-4">
        <input ref= {usernameRef} type="text" placeholder="username" className="px-2 py-4 outline-none border border-gray-200 w-64 rounded-2xl"/>
        <input ref= {passwordRef} type="text" placeholder="password" className="px-2 py-4 outline-none border border-gray-200 w-64 rounded-2xl"/>
        <div className="flex justify-center">
        <Button onClick={signup} variant="primary" text="SignUp" size="md" />
        </div>
      </div>
    </div>
  )
}

export default Signup
