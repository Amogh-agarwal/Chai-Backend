import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Upload from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import History from "./pages/History";
import Liked from "./pages/Liked";
import Playlists from "./pages/Playlists";
import Subscriptions from "./pages/Subscriptions";
import Tweets from "./pages/Tweets";

export default function App(){return <Routes>
  <Route element={<GuestRoute/>}><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/></Route>
  <Route element={<Layout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/watch/:videoId" element={<Watch/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route path="/upload" element={<Upload/>}/><Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/profile" element={<Profile/>}/><Route path="/history" element={<History/>}/>
      <Route path="/liked" element={<Liked/>}/><Route path="/playlists" element={<Playlists/>}/>
      <Route path="/subscriptions" element={<Subscriptions/>}/><Route path="/tweets" element={<Tweets/>}/>
    </Route>
  </Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
</Routes>;}