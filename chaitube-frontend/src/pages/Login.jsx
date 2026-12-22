import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
export default function Login(){
 const [form,setForm]=useState({identity:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const {setUser}=useAuth(),navigate=useNavigate();
 const submit=async e=>{e.preventDefault();setBusy(true);setError("");try{const r=await api.post("/users/login",{email:form.identity.includes("@")?form.identity:undefined,username:form.identity.includes("@")?undefined:form.identity,password:form.password});setUser(r.data.data.user);navigate("/")}catch(e){setError(e.response?.data?.message||"Login failed")}finally{setBusy(false)}};
 return <div className="min-h-screen grid place-items-center p-5"><form onSubmit={submit} className="panel p-8 w-full max-w-md space-y-5"><div><p className="text-orange-400 font-semibold">WELCOME BACK</p><h1 className="text-3xl font-black mt-2">Log in to ChaiTube</h1><p className="muted mt-2 text-sm">Use your username or email and password.</p></div>{error&&<p className="text-red-400 text-sm">{error}</p>}<input className="field" placeholder="Username or email" required value={form.identity} onChange={e=>setForm({...form,identity:e.target.value})}/><input className="field" type="password" placeholder="Password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button disabled={busy} className="btn w-full">{busy?"Logging in...":"Log in"}</button><p className="muted text-sm text-center">New here? <Link className="text-orange-400" to="/register">Create an account</Link></p></form></div>;
}