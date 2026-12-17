import mongoose from "mongoose";
import { Video } from "../models/video.model.js";
import { Subscription } from "../models/subscription.model.js";
import { Like } from "../models/like.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getChannelStats = asyncHandler(async (req, res) => {
    // TODO: Get channel stats:
    // total video views, subscribers, videos, likes etc.
});

const getChannelVideos = asyncHandler(async (req, res) => {
    // TODO: Get all videos uploaded by the channel
});

export {
    getChannelStats,
    getChannelVideos
};