import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Empty, Loading } from "../components/State";
export default function Tweets() {
  const { user } = useAuth();
  const [items, setItems] = useState(null);
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const load = () => api.get("/tweets").then(r => setItems(r.data.data?.tweets || [])).catch(e => { setError(e.response?.data?.message || "Could not load posts"); setItems([]); });
  useEffect(() => { load(); }, []);
  const post = async e => { e.preventDefault(); if (!content.trim()) return; setBusy(true); setError(""); try { await api.post("/tweets", { content }); setContent(""); await load(); } catch(e) { setError(e.response?.data?.message || "Post failed"); } finally { setBusy(false); } };
  const del = async id => { try { await api.delete(`/tweets/${id}`); await load(); } catch(e) { alert(e.response?.data?.message || "Delete failed"); } };
  return <div className="container-page max-w-3xl"><h1 className="page-title">Community posts</h1><form onSubmit={post} className="panel p-5 mb-5 space-y-3"><textarea className="field min-h-24" maxLength={280} placeholder="What's happening?" value={content} onChange={e => setContent(e.target.value)}/><div className="flex justify-between items-center"><span className="muted text-xs">{content.length}/280</span><button className="btn" disabled={busy || !content.trim()}>{busy ? "Posting..." : "Post"}</button></div></form>{error && <p className="text-red-400 mb-4">{error}</p>}{items === null ? <Loading/> : items.length ? <div className="space-y-3">{items.map(t => <article className="panel p-5" key={t._id}><div className="flex justify-between gap-3"><p className="font-semibold">{t.owner?.username || "ChaiTube member"}</p>{String(t.owner?._id || t.owner) === String(user?._id) && <button onClick={() => del(t._id)} className="text-red-400 text-sm">Delete</button>}</div><p className="whitespace-pre-wrap mt-3">{t.content}</p><p className="muted text-xs mt-4">{t.createdAt ? new Date(t.createdAt).toLocaleString() : ""}</p></article>)}</div> : <Empty>No community posts yet. Be the first to post.</Empty>}</div>;
}
