import mongoose from "mongoose";
import { Video } from "../models/video.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getAllVideos = asyncHandler(async (req, res) => {
    // TODO: get all videos based on query, sort, pagination
});

const publishAVideo = asyncHandler(async (req, res) => {
    // TODO: publish a video
});

const getVideoById = asyncHandler(async (req, res) => {
    // TODO: get video by ID
});

const updateVideo = asyncHandler(async (req, res) => {
    // TODO: update video details
});

const deleteVideo = asyncHandler(async (req, res) => {
    // TODO: delete video
});

const togglePublishStatus = asyncHandler(async (req, res) => {
    // TODO: toggle publish status
});

export {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
};