import { Router } from "express";
import {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
} from "../controllers/playlist.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/")
    .post(verifyJWT, createPlaylist);

router.route("/user").get(
    verifyJWT,
    getUserPlaylists
);

router.route("/add/:videoId/:playlistId").patch(
    verifyJWT,
    addVideoToPlaylist
);

router.route("/remove/:videoId/:playlistId").patch(
    verifyJWT,
    removeVideoFromPlaylist
);

router.route("/:playlistId")
    .get(verifyJWT, getPlaylistById)
    .patch(verifyJWT, updatePlaylist)
    .delete(verifyJWT, deletePlaylist);

export default router;