import mongoose from "mongoose";
import { Video } from "../models/video.model.js";
import { Subscription } from "../models/subscription.model.js";
import { Like } from "../models/like.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getChannelStats = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    // Total videos uploaded by the channel
    const totalVideos = await Video.countDocuments({
        owner: userId
    });

    // Total views across all channel videos
    const viewsResult = await Video.aggregate([
        {
            $match: { owner: userId }
        },
        {
            $group: {
                _id: null,
                totalViews: { $sum: "$views" }
            }
        }
    ]);

    const totalViews = viewsResult[0]?.totalViews || 0;

    // Total subscribers
    const totalSubscribers = await Subscription.countDocuments({
        channel: userId
    });

    // Total likes on channel videos
    const likesResult = await Video.aggregate([
        {
            $match: { owner: userId }
        },
        {
            $lookup: {
                from: "likes",
                localField: "_id",
                foreignField: "video",
                as: "videoLikes"
            }
        },
        {
            $group: {
                _id: null,
                totalLikes: {
                    $sum: { $size: "$videoLikes" }
                }
            }
        }
    ]);

    const totalLikes = likesResult[0]?.totalLikes || 0;

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalVideos,
                totalViews,
                totalSubscribers,
                totalLikes
            },
            "Channel stats fetched successfully"
        )
    );
});


const getChannelVideos = asyncHandler(async (req, res) => {
    // TODO: Get all videos uploaded by the channel

    const userId = req.user._id;
    
    const videos = await Video.find({ owner: userId }).sort({ createdAt: -1 });
    return res.status(200).json(
        new ApiResponse(
            200,
            { videos },
            "Channel videos fetched successfully"
        )
    );
});

export {
    getChannelStats,
    getChannelVideos
};