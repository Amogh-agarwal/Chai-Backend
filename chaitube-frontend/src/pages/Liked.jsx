import { useEffect,useState } from "react";
import api from "../api/axios";
import VideoCard from "../components/VideoCard";
import { Loading,Empty } from "../components/State";
export default function Liked(){const [items,setItems]=useState(null);useEffect(()=>{api.get("/likes/videos").then(r=>setItems((r.data.data||[]).map(x=>x.video).filter(Boolean))).catch(()=>setItems([]))},[]);return <div className="container-page"><h1 className="page-title">Liked videos</h1>{items===null?<Loading/>:items.length?<div className="video-grid">{items.map(v=><VideoCard key={v._id} video={v}/>)}</div>:<Empty>You haven't liked any videos yet.</Empty>}</div>}