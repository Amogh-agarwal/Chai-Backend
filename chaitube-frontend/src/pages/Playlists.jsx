import { useEffect,useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Loading,Empty } from "../components/State";
export default function Playlists(){
 const {user}=useAuth();const [items,setItems]=useState(null),[name,setName]=useState(""),[description,setDescription]=useState("");
 const load=()=>api.get(`/playlist/user/${user._id}`).then(r=>setItems(r.data.data||[])).catch(()=>setItems([]));
 useEffect(()=>{load()},[]);
 const create=async e=>{e.preventDefault();try{await api.post("/playlist",{name,description});setName("");setDescription("");load()}catch(e){alert(e.response?.data?.message||"Could not create playlist")}};
 const remove=async id=>{if(!confirm("Delete this playlist?"))return;try{await api.delete(`/playlist/${id}`);load()}catch(e){alert(e.response?.data?.message||"Delete failed")}};
 return <div className="container-page"><h1 className="page-title">Your playlists</h1><form onSubmit={create} className="panel p-5 flex flex-col md:flex-row gap-3 mb-6"><input className="field" placeholder="Playlist name" required value={name} onChange={e=>setName(e.target.value)}/><input className="field" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/><button className="btn">Create</button></form>{items===null?<Loading/>:items.length?<div className="grid md:grid-cols-2 gap-4">{items.map(p=><div className="panel p-5" key={p._id}><div className="flex justify-between gap-3"><div><h2 className="font-bold text-lg">{p.name}</h2><p className="muted text-sm mt-1">{p.description}</p><p className="muted text-xs mt-3">{p.videos?.length||0} videos</p></div><button onClick={()=>remove(p._id)} className="text-red-400 text-sm">Delete</button></div></div>)}</div>:<Empty>Create your first playlist.</Empty>}</div>;
}