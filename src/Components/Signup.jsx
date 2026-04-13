import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../store/CounterSlice'
import { Navigate, useNavigate } from 'react-router-dom'

function Signup() {

    const [signIn , setSignIn] = useState({
        name:"",
        email:"",
        password:""
    })

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleInput =(e)=>{
        setSignIn({...signIn,[e.target.name]:e.target.value});
    }

    const handleSubmit =(e)=>{
        e.preventDefault()

         if (!signIn.email || !signIn.password) return;

        dispatch(loginSuccess(signIn))
        navigate("/login")
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.9)] space-y-4"
      >
        <h1 className="text-xl font-semibold text-white">SignUp</h1>
        <p className="text-xs text-slate-400">
          Enter your credentials to access the dashboard.
        </p>

         <div className="space-y-1">
          <label className="text-xs text-slate-300">Name</label>
          <input
            type="text"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            name='name'
            value={signIn.name}
            onChange={handleInput}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">Email</label>
          <input
            type="email"
            autoComplete="username"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            name='email'
            value={signIn.email}
            onChange={handleInput}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">Password</label>
          <input
            type="password"
            autoComplete="new-password"
            name='password'
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
            value={signIn.password}
            onChange={handleInput}
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-emerald-500 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 active:scale-95 transition"
        >
          SignUp
        </button>
      </form>
    </div>
  )
}

export default Signup
