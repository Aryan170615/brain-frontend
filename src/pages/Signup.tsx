import { useRef } from "react";
import Button from "../components/Button";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();
    const usernameRef = useRef<HTMLInputElement | null>(null);
    const passwordRef = useRef<HTMLInputElement | null>(null);

    async function signup() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;

        if (!username || !password) {
            alert("Please enter both username and password.");
            return;
        }

        try {
            await axios.post(`${BACKEND_URL}/api/v1/signup`, {
                username: username,
                password: password    
            });
            alert("Sign up successful! Please sign in.");
            navigate("/signin");
        } catch (err: any) {
            console.error("Signup error", err);
            alert("Signup failed: " + (err.response?.data?.message || err.message));
        }
    }

    return (
        <div className="h-screen flex flex-col bg-slate-100 justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl min-w-80 p-8 flex flex-col gap-4 border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-2">Create Account</h2>
                <input ref={usernameRef} type="text" placeholder="Username" className="px-4 py-3 outline-none border border-slate-300 w-full rounded-xl text-sm focus:ring-2 focus:ring-purple-500" />
                <input ref={passwordRef} type="password" placeholder="Password" className="px-4 py-3 outline-none border border-slate-300 w-full rounded-xl text-sm focus:ring-2 focus:ring-purple-500" />
                <div className="flex flex-col gap-2 pt-2">
                    <Button onClick={signup} variant="primary" text="Sign Up" size="md" />
                    <button onClick={() => navigate('/signin')} className="text-xs text-purple-600 font-semibold hover:underline text-center pt-2">
                        Already have an account? Sign In →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Signup;
