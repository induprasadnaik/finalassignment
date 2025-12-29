import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { Link,useNavigate  } from 'react-router-dom'
import api from "../api";

import Swal from 'sweetalert2'
import Cookies from "js-cookie";

function Login() {
  const [data,setData] = useState({username:" ",password:" "})
  const [message,setMessge] = useState("")
  const navigate = useNavigate();
  const handleChange =(event)=>{

    setData((prev)=>({...prev,
      [event.target.name]:event.target.value}
    ));

  }
  const handleSubmit =async(event)=>{
    event.preventDefault();
    try{
     const response = await api.post("users/login", data); 
    // console.log(response.data.user.username);
     //return false;
      if(response.data.success === true){
          setMessge(response.data.message);
          setData({username:"",password:""})
          window.dispatchEvent(new Event("auth-change"));
          Cookies.set("username", response.data.user.username, {
            expires: 7, // days
            path: "/",
          });
          Cookies.set("token", response.data.token, {
            expires: 7, // days
            path: "/",
          });
          navigate("/");
      }else{
        Swal.fire({
          title: 'Error!',
          text: response.data.message,
          icon: 'error',
          confirmButtonText: 'Ok'
        });
      }
    

    }
    catch(error){
      
    //setMessge(error.message);
      Swal.fire({
        title: 'Error!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Ok'
      });
    }
  }
  return (
<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-6">
  <form
    onSubmit={handleSubmit}
    className="relative w-full max-w-md bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-2xl"
  >
    {/* Glow */}
    <div className="absolute -inset-1 bg-emerald-500/20 blur-2xl rounded-2xl"></div>

    <div className="relative">
      <h2 className="text-3xl font-bold text-center mb-2 text-white">
        Welcome Back
      </h2>
      <p className="text-center text-slate-400 mb-8">
        Login to your CRM dashboard
      </p>

      {/* Username */}
      <input
        type="text"
        name="username"
        onChange={handleChange}
        placeholder="Username"
        className="w-full mb-4 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
      />

      {/* Password */}
      <input
        type="password"
        name="password"
        onChange={handleChange}
        placeholder="Password"
        className="w-full mb-6 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
      />

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition text-slate-900 font-semibold shadow-lg"
      >
        Login
      </button>

      {/* Message */}
      {message && (
        <p className="mt-5 text-center text-emerald-400 font-medium">
          {message}
        </p>
      )}

      {/* Footer */}
      <p className="mt-6 text-center text-slate-400 text-sm">
        Don’t have an account?{" "}
        <Link
          to="/register"
          className="text-emerald-400 hover:underline font-medium"
        >
          Sign up
        </Link>
      </p>
    </div>
  </form>
</div>


  )
}

export default Login