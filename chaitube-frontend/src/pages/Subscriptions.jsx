import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Empty, Loading } from "../components/State";
export default function Subscriptions() {
  const { user } = useAuth();
  const [items, setItems] = useState(null);
  useEffect(() => {
    if (!user?._id) return;
    api.get(`/subscriptions/u/${user._id}`).then(r => setItems(r.data.data?.subscribedChannels || [])).catch(() => setItems([]));
  }, [user?._id]);
  return <div className="container-page"><h1 className="page-title">Subscriptions</h1>{items === null ? <Loading/> : items.length ? <div className="space-y-3">{items.map(s => <Link to={`/channel/${s.channel?.username || ""}`} className="panel p-4 flex items-center gap-3" key={s._id}>{s.channel?.avatar && <img src={s.channel.avatar} className="w-10 h-10 rounded-full object-cover"/>}<span className="font-semibold">{s.channel?.username || "Channel"}</span></Link>)}</div> : <Empty>You haven't subscribed to any channels yet. Open a video and use Subscribe beside its creator's name.</Empty>}</div>;
}
