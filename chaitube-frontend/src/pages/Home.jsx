import { useEffect, useState } from "react";
import api from "../api/axios";
import VideoCard from "../components/VideoCard";
import { Loading, Empty, ErrorMessage } from "../components/State";
export default function Home(){
 const [videos,setVideos]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[query,setQuery]=useState("");
 const load=async(search="")=>{setLoading(true);setError("");try{const r=await api.get("/videos",{params:{page:1,limit:40,query:search||undefined}});setVideos(r.data.data?.videos||[])}catch(e){setError(e.response?.data?.message||"Could not load videos")}finally{setLoading(false)}};
 useEffect(()=>{load()},[]);
 return <div className="container-page"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7"><div><p className="text-orange-400 text-sm font-semibold mb-2">YOUR DAILY DOSE OF VIDEOS</p><h1 className="page-title mb-0">Explore videos</h1></div><form onSubmit={e=>{e.preventDefault();load(query)}} className="flex gap-2 w-full sm:max-w-md"><input className="field" placeholder="Search videos..." value={query} onChange={e=>setQuery(e.target.value)}/><button className="btn">Search</button></form></div>
 {loading?<Loading/>:error?<ErrorMessage message={error}/>:videos.length?<div className="video-grid">{videos.map(v=><VideoCard key={v._id} video={v}/>)}</div>:<Empty>No published videos found. Upload one to get started.</Empty>}</div>;
}