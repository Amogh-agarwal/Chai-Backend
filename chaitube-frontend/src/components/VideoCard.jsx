import { Link } from "react-router-dom";
export default function VideoCard({ video }) {
  const owner = typeof video.owner === "object" ? video.owner : null;
  return <article className="min-w-0">
    <Link to={`/watch/${video._id}`} className="block overflow-hidden rounded-xl bg-zinc-900">
      <img src={video.thumbnail} alt={video.title} className="video-thumb hover:scale-[1.02] transition"/>
    </Link>
    <div className="flex gap-3 pt-3">
      {owner?.avatar ? <img src={owner.avatar} className="w-9 h-9 rounded-full object-cover" alt=""/> : <div className="w-9 h-9 rounded-full bg-zinc-800"/>}
      <div className="min-w-0"><Link to={`/watch/${video._id}`} className="font-semibold line-clamp-2 hover:text-orange-400">{video.title}</Link>
        <p className="muted text-sm mt-1">{owner?.username || "ChaiTube creator"}</p>
        <p className="muted text-xs mt-1">{Number(video.views||0).toLocaleString()} views · {video.createdAt ? new Date(video.createdAt).toLocaleDateString() : ""}</p>
      </div>
    </div>
  </article>;
}