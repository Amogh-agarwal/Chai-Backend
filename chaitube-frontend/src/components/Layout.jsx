import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, Compass, Upload, LayoutDashboard, UserRound, History, Heart, ListVideo, Users, MessageSquare, LogOut, Coffee } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  ["/", "Home", Home], ["/subscriptions", "Subscriptions", Users],
  ["/history", "Watch history", History], ["/liked", "Liked videos", Heart],
  ["/playlists", "Playlists", ListVideo], ["/tweets", "Your posts", MessageSquare],
  ["/upload", "Upload video", Upload], ["/dashboard", "Dashboard", LayoutDashboard],
  ["/profile", "Your channel", UserRound]
];
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const doLogout = async () => { try { await logout(); navigate("/login"); } catch(e) { alert(e.response?.data?.message || "Logout failed"); } };
  return <div className="min-h-screen bg-zinc-950">
    <header className="h-16 sticky top-0 z-30 bg-zinc-950/95 backdrop-blur border-b border-zinc-800 flex items-center justify-between px-5">
      <NavLink to="/" className="flex items-center gap-2 text-2xl font-black"><Coffee className="text-orange-500"/><span>Chai<span className="text-orange-500">Tube</span></span></NavLink>
      <div className="flex items-center gap-3">
        <NavLink to="/upload" className="btn hidden sm:inline-flex"><Upload size={17}/> Upload</NavLink>
        {user ? <>
          {user.avatar && <img src={user.avatar} className="w-9 h-9 rounded-full object-cover" alt="avatar"/>}
          <span className="text-sm hidden sm:block">{user.username}</span>
          <button onClick={doLogout} className="btn btn-secondary"><LogOut size={16}/><span className="hidden sm:inline">Logout</span></button>
        </> : <>
          <NavLink to="/login" className="btn btn-secondary">Log in</NavLink>
          <NavLink to="/register" className="btn">Sign up</NavLink>
        </>}
      </div>
    </header>
    <div className="flex">
      <aside className="w-60 shrink-0 border-r border-zinc-800 min-h-[calc(100vh-64px)] p-3 hidden md:block">
        <nav className="sticky top-20 space-y-1">{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${isActive?"bg-orange-500/15 text-orange-400":"text-zinc-300 hover:bg-zinc-900"}`}><Icon size={18}/>{label}</NavLink>)}</nav>
      </aside>
      <main className="min-w-0 flex-1">
        <div className="md:hidden flex gap-2 overflow-x-auto p-3 border-b border-zinc-800">{links.slice(0,6).map(([to,label])=><NavLink key={to} to={to} className="whitespace-nowrap rounded-full bg-zinc-900 px-3 py-2 text-xs">{label}</NavLink>)}</div>
        <Outlet/>
      </main>
    </div>
  </div>;
}