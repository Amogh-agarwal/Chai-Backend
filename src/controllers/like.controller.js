import mongoose from "mongoose";
import { Like } from "../models/like.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Video } from "../models/video.model.js";
import { Comment } from "../models/comment.model.js";
import { Tweet } from "../models/tweet.model.js";

const toggleVideoLike = asyncHandler(async (req, res) => {
    // TODO: toggle video like
    const { videoId } = req.params;
    const userId = req.user._id;

    if(!videoId) {
        throw new ApiError(400, "Video ID is required");
    }

    const video = await Video.findById(videoId);

    if(!video) {
        throw new ApiError(404, "Video not found");
    }

    const existingLike = await Like.findOne({
        video: videoId,
        likedBy: userId
    });

    if(existingLike) {
        await existingLike.findByIdAndDelete(existingLike._id);
        return res.status(200).json(
            new ApiResponse(200, null, "Video unliked successfully")
        );
    }

    const like = await Like.create({
        video: videoId,
        likedBy: userId
    });

    return res.status(200).json(
        new ApiResponse(200, like, "Video liked successfully")
    );
});

const toggleCommentLike = asyncHandler(async (req, res) => {
    // TODO: toggle comment like
    const { commentId } = req.params;
    const userId = req.user._id;

    if(!commentId) {
        throw new ApiError(400, "Comment ID is required");
    }

    const comment = await Comment.findById(commentId);

    if(!comment) {
        throw new ApiError(404, "Comment not found");
    }

    const existingLike = await Like.findOne({
        comment: commentId,
        likedBy: userId
    });

    if(existingLike) {
        await existingLike.findByIdAndDelete(existingLike._id);
        return res.status(200).json(
            new ApiResponse(200, null, "Comment unliked successfully")
        );
    }

    const like = await Like.create({
        comment: commentId,
        likedBy: userId
    });

    return res.status(200).json(
        new ApiResponse(200, like, "Comment liked successfully")
    );
});

const toggleTweetLike = asyncHandler(async (req, res) => {
    // TODO: toggle tweet like
    const { tweetId } = req.params;
    const userId = req.user._id;

    if(!tweetId) {
        throw new ApiError(400, "Tweet ID is required");
    }

    const tweet = await Tweet.findById(tweetId);

    if(!tweet) {
        throw new ApiError(404, "Tweet not found");
    }

    const existingLike = await Like.findOne({
        tweet: tweetId,
        likedBy: userId
    });

    if(existingLike) {
        await existingLike.findByIdAndDelete(existingLike._id);
        return res.status(200).json(
            new ApiResponse(200, null, "Tweet unliked successfully")
        );
    }

    const like = await Like.create({
        tweet: tweetId,
        likedBy: userId
    });

    return res.status(200).json(
        new ApiResponse(200, like, "Tweet liked successfully")
    );
});

const getLikedVideos = asyncHandler(async (req, res) => {
    // TODO: get all liked videos
    const userId = req.user._id;

    const likedVideos = await Like.find({ likedBy: userId, video: { $ne: null } })
    .populate("video");

    return res.status(200).json(
        new ApiResponse(200, likedVideos, "Liked videos fetched successfully")
    );
});

export {
    toggleVideoLike,
    toggleCommentLike,
    toggleTweetLike,
    getLikedVideos
};