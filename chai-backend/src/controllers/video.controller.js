import { Video } from "../models/video.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
    uploadOnCloudinary,
    deleteFromCloudinary
} from "../utils/cloudinary.js";

const getAllVideos = asyncHandler(async (req, res) => {
    const {
        query,
        sortBy = "createdAt",
        sortType = "desc",
        page = 1,
        limit = 10
    } = req.query;

    const filter = {
        isPublished: true,
        ...(query && {
            $or: [
                { title: { $regex: query, $options: "i" } },
                { description: { $regex: query, $options: "i" } }
            ]
        })
    };

    const pageNumber = Number(page);
    const pageSize = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        throw new ApiError(400, "Invalid page number");
    }

    if (
        !Number.isInteger(pageSize) ||
        pageSize < 1 ||
        pageSize > 100
    ) {
        throw new ApiError(400, "Limit must be between 1 and 100");
    }

    const skip = (pageNumber - 1) * pageSize;

    const allowedSortFields = ["createdAt", "views", "title"];

    const finalSortBy = allowedSortFields.includes(sortBy)
        ? sortBy
        : "createdAt";

    if (sortType !== "asc" && sortType !== "desc") {
        throw new ApiError(400, "Invalid sort type");
    }

    const sortOptions = {
        [finalSortBy]: sortType === "asc" ? 1 : -1
    };

    const videos = await Video.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(pageSize);

    const totalVideos = await Video.countDocuments(filter);
    const totalPages = Math.ceil(totalVideos / pageSize);

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                videos,
                totalVideos,
                totalPages,
                currentPage: pageNumber
            },
            "Videos fetched successfully"
        )
    );
});

const publishAVideo = asyncHandler(async (req, res) => {
    const videoLocalPath = req.files?.videoFile?.[0]?.path;
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path;

    const { title, description } = req.body;

    if (
        !title ||
        !description ||
        !videoLocalPath ||
        !thumbnailLocalPath
    ) {
        throw new ApiError(400, "All fields are required");
    }

    const video = await uploadOnCloudinary(videoLocalPath);

    if (!video) {
        throw new ApiError(500, "Video upload failed");
    }

    const thumbnail = await uploadOnCloudinary(thumbnailLocalPath);

    if (!thumbnail) {
        await deleteFromCloudinary(video.public_id, "video");

        throw new ApiError(500, "Thumbnail upload failed");
    }

    let videoDoc;

    try {
        videoDoc = await Video.create({
            title,
            description,
            videoFile: video.url,
            thumbnail: thumbnail.url,
            videoFilePublicId: video.public_id,
            thumbnailPublicId: thumbnail.public_id,
            duration: video.duration,
            owner: req.user._id
        });
    } catch (error) {
        await deleteFromCloudinary(video.public_id, "video");
        await deleteFromCloudinary(thumbnail.public_id, "image");

        throw new ApiError(500, "Upload unsuccessful");
    }

    return res.status(201).json(
        new ApiResponse(201, videoDoc, "Video published successfully")
    );
});

const getVideoById = asyncHandler(async (req, res) => {
    const { videoId } = req.params;

    const video = await Video.findById(videoId)
        .populate("owner", "fullName username avatar");

    if (!video) {
        throw new ApiError(404, "Video not found");
    }

    return res.status(200).json(
        new ApiResponse(200, video, "Video fetched successfully")
    );
});

const updateVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    const { title, description } = req.body;
    const thumbnailLocalPath = req.file?.path;

    if (!videoId) {
        throw new ApiError(400, "Video ID is required");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new ApiError(404, "Video not found");
    }

    if (video.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(
            403,
            "You are not authorized to update this video"
        );
    }

    if (title) {
        video.title = title;
    }

    if (description) {
        video.description = description;
    }

    let newThumbnailPublicId = null;
    let oldThumbnailPublicId = null;

    if (thumbnailLocalPath) {
        const thumbnail = await uploadOnCloudinary(thumbnailLocalPath);

        if (!thumbnail) {
            throw new ApiError(500, "Thumbnail upload failed");
        }

        newThumbnailPublicId = thumbnail.public_id;
        oldThumbnailPublicId = video.thumbnailPublicId;

        video.thumbnail = thumbnail.url;
        video.thumbnailPublicId = thumbnail.public_id;
    }

    try {
        await video.save();
    } catch (error) {
        if (newThumbnailPublicId) {
            await deleteFromCloudinary(newThumbnailPublicId, "image");
        }

        throw error;
    }

    if (oldThumbnailPublicId) {
        await deleteFromCloudinary(oldThumbnailPublicId, "image");
    }

    return res.status(200).json(
        new ApiResponse(200, video, "Video updated successfully")
    );
});

const deleteVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params;

    if (!videoId) {
        throw new ApiError(400, "Video ID is required");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new ApiError(404, "Video not found");
    }

    if (video.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(
            403,
            "You are not authorized to delete this video"
        );
    }

    await Video.findByIdAndDelete(videoId);

    if (video.videoFilePublicId) {
        await deleteFromCloudinary(video.videoFilePublicId, "video");
    }

    if (video.thumbnailPublicId) {
        await deleteFromCloudinary(video.thumbnailPublicId, "image");
    }

    return res.status(200).json(
        new ApiResponse(200, null, "Video deleted successfully")
    );
});

const togglePublishStatus = asyncHandler(async (req, res) => {
    const { videoId } = req.params;

    if (!videoId) {
        throw new ApiError(400, "Video ID is required");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new ApiError(404, "Video not found");
    }

    if (video.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(
            403,
            "You are not authorized to toggle publish status of this video"
        );
    }

    video.isPublished = !video.isPublished;

    await video.save();

    return res.status(200).json(
        new ApiResponse(
            200,
            video,
            `Video ${video.isPublished ? "published" : "unpublished"} successfully`
        )
    );
});

export {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
};