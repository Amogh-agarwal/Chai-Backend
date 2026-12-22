import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Send, UserPlus, UserCheck } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Loading, Empty } from "../components/State";

export default function Watch() {
  const { videoId } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState(0);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [v, c] = await Promise.all([
          api.get(`/videos/${videoId}`),
          api.get(`/comments/${videoId}`, { params: { page: 1, limit: 50 } })
        ]);
        if (!active) return;
        const currentVideo = v.data.data;
        setVideo(currentVideo);
        setComments(c.data.data?.comments || []);
        if (user && currentVideo.owner?.username) {
          try {
            const profile = await api.get(`/users/c/${currentVideo.owner.username}`);
            if (active) {
              setSubscribed(Boolean(profile.data.data?.isSubscribed));
              setSubscriberCount(profile.data.data?.subscribersCount || 0);
            }
          } catch (e) { console.warn("Could not load channel subscription state", e); }
        }
        if (user) {
          try {
            const likes = await api.get("/likes/videos");
            if (active) setLiked((likes.data.data || []).some(item => String(item.video?._id || item.video) === String(videoId)));
          } catch (e) { console.warn("Could not load like state", e); }
        }
      } catch (e) {
        if (active) setError(e.response?.data?.message || "Could not load this video.");
      }
    }
    load();
    return () => { active = false; };
  }, [videoId, user?._id]);

  const toggleLike = async () => {
    if (!user) return alert("Log in to like this video.");
    try {
      await api.post(`/likes/toggle/v/${videoId}`);
      setLiked(value => !value);
    } catch (e) { alert(e.response?.data?.message || "Could not update like."); }
  };

  const toggleSubscribe = async () => {
    if (!user) return alert("Log in to subscribe to this channel.");
    const channelId = video?.owner?._id;
    if (!channelId) return alert("Creator details are unavailable. Apply the backend populate fix shown in the instructions.");
    try {
      await api.post(`/subscriptions/c/${channelId}`);
      setSubscribed(value => !value);
      setSubscriberCount(count => Math.max(0, count + (subscribed ? -1 : 1)));
    } catch (e) { alert(e.response?.data?.message || "Could not update subscription."); }
  };

  const addComment = async e => {
    e.preventDefault();
    if (!content.trim()) return;
    setBusy(true);
    try {
      const r = await api.post(`/comments/${videoId}`, { content });
      setComments(current => [r.data.data, ...current]);
      setContent("");
    } catch (e) { alert(e.response?.data?.message || "Could not post comment"); }
    finally { setBusy(false); }
  };

  if (!video) return <div className="container-page">{error ? <div className="panel p-5 text-red-300">{error}</div> : <Loading />}</div>;
  const owner = typeof video.owner === "object" ? video.owner : null;

  return <div className="container-page max-w-5xl">
    <div className="bg-black rounded-2xl overflow-hidden"><video src={video.videoFile} controls autoPlay className="w-full max-h-[70vh] aspect-video" /></div>
    <h1 className="text-2xl font-bold mt-5">{video.title}</h1>
    <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
      <div className="flex items-center gap-3">
        {owner?.avatar && <img src={owner.avatar} alt="Creator" className="w-11 h-11 rounded-full object-cover" />}
        <div><p className="font-semibold">{owner?.fullName || owner?.username || "ChaiTube creator"}</p><p className="muted text-xs">{subscriberCount.toLocaleString()} subscribers</p></div>
        {owner && String(owner._id) !== String(user?._id) && <button onClick={toggleSubscribe} className="btn ml-2">{subscribed ? <UserCheck size={17}/> : <UserPlus size={17}/>} {subscribed ? "Subscribed" : "Subscribe"}</button>}
      </div>
      <div className="flex items-center gap-3"><p className="muted text-sm">{Number(video.views || 0).toLocaleString()} views</p><button onClick={toggleLike} className={`btn ${liked ? "" : "btn-secondary"}`}><Heart size={17} fill={liked ? "currentColor" : "none"}/> {liked ? "Liked" : "Like"}</button></div>
    </div>
    <p className="muted whitespace-pre-wrap mt-5">{video.description}</p>
    <hr className="border-zinc-800 my-7" />
    <h2 className="text-xl font-bold mb-4">Comments ({comments.length})</h2>
    {user ? <form onSubmit={addComment} className="flex gap-2 mb-6"><input className="field" placeholder="Add a comment..." value={content} onChange={e => setContent(e.target.value)} /><button disabled={busy} className="btn"><Send size={16} /></button></form> : <p className="muted mb-5"><Link className="text-orange-400" to="/login">Log in</Link> to leave a comment.</p>}
    {comments.length ? comments.map(c => <div key={c._id} className="border-b border-zinc-800 py-4"><p className="text-sm">{c.content}</p><p className="muted text-xs mt-2">{c.createdAt ? new Date(c.createdAt).toLocaleString() : ""}</p></div>) : <Empty>No comments yet.</Empty>}
  </div>;
}
