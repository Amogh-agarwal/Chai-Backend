import { useEffect,useState } from "react";
import api from "../api/axios";
import VideoCard from "../components/VideoCard";
import { Loading,Empty } from "../components/State";
export default function History(){const [items,setItems]=useState(null);useEffect(()=>{api.get("/users/history").then(r=>setItems(r.data.data||[])).catch(()=>setItems([]))},[]);return <div className="container-page"><h1 className="page-title">Watch history</h1>{items===null?<Loading/>:items.length?<div className="video-grid">{items.map(v=><VideoCard key={v._id} video={v}/>)}</div>:<Empty>Your watch history is empty.</Empty>}</div>}