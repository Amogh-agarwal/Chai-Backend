import mongoose from "mongoose";
import { Like } from "../models/like.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const toggleVideoLike = asyncHandler(async (req, res) => {
    // TODO: toggle video like
});

const toggleCommentLike = asyncHandler(async (req, res) => {
    // TODO: toggle comment like
});

const toggleTweetLike = asyncHandler(async (req, res) => {
    // TODO: toggle tweet like
});

const getLikedVideos = asyncHandler(async (req, res) => {
    // TODO: get all liked videos
});

export {
    toggleVideoLike,
    toggleCommentLike,
    toggleTweetLike,
    getLikedVideos
};