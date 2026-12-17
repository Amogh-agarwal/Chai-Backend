import mongoose from "mongoose";
import { Subscription } from "../models/subscription.model.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const toggleSubscription = asyncHandler(async (req, res) => {
    // TODO: toggle subscription
});

const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    // TODO: get channel subscribers
});

const getSubscribedChannels = asyncHandler(async (req, res) => {
    // TODO: get subscribed channels
});

export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
};