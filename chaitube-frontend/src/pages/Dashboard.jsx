import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { Eye,Heart,Users,Video } from "lucide-react";
import api from "../api/axios";
import { Loading } from "../components/State";
export default function Dashboard(){
 const [stats,setStats]=useState(null),[videos,setVideos]=useState([]),[error,setError]=useState("");
 useEffect(()=>{Promise.all([api.get("/dashboard/stats"),api.get("/dashboard/videos")]).then(([s,v])=>{setStats(s.data.data);setVideos(v.data.data?.videos||[])}).catch(e=>setError(e.response?.data?.message||"Could not load dashboard"))},[]);
 if(!stats&&!error)return <div className="container-page"><Loading/></div>;
 const items=[["Videos",stats?.totalVideos,Video],["Views",stats?.totalViews,Eye],["Subscribers",stats?.totalSubscribers,Users],["Likes",stats?.totalLikes,Heart]];
 return <div className="container-page"><h1 className="page-title">Creator dashboard</h1>{error&&<p className="text-red-400 mb-4">{error}</p>}<div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">{items.map(([name,value,Icon])=><div className="panel p-5" key={name}><Icon className="text-orange-400"/><p className="muted text-sm mt-4">{name}</p><p className="text-3xl font-black mt-1">{Number(value||0).toLocaleString()}</p></div>)}</div><div className="flex items-center justify-between mb-4"><h2 className="text-xl font-bold">Your videos</h2><Link className="btn" to="/upload">Upload</Link></div><div className="space-y-3">{videos.map(v=><div key={v._id} className="panel p-3 flex gap-4 items-center"><img src={v.thumbnail} className="w-32 aspect-video object-cover rounded-lg"/><div className="min-w-0 flex-1"><p className="font-semibold">{v.title}</p><p className="muted text-sm">{v.views} views · {v.isPublished?"Published":"Unpublished"}</p><Link className="text-orange-400 text-sm" to={`/watch/${v._id}`}>Open video</Link></div><span className="text-xs muted">{v.isPublished?"Public":"Private"}</span></div>)}</div></div>;
}