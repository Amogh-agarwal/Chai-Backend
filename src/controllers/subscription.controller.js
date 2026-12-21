import { Subscription } from "../models/subscription.model.js";
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/apiErroe.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const toggleSubscription = asyncHandler(async (req, res) => {
    const { channelId } = req.params;
    const userId = req.user._id;

    if (!channelId) {
        throw new ApiError(400, "Channel ID is required");
    }

    if (userId.toString() === channelId) {
        throw new ApiError(400, "You cannot subscribe to your own channel");
    }

    const channel = await User.findById(channelId);

    if (!channel) {
        throw new ApiError(404, "Channel not found");
    }

    const existingSubscription = await Subscription.findOne({
        subscriber: userId,
        channel: channelId
    });

    if (existingSubscription) {
        await Subscription.findByIdAndDelete(existingSubscription._id);

        return res.status(200).json(
            new ApiResponse(200, null, "Unsubscribed successfully")
        );
    }

    const subscription = await Subscription.create({
        subscriber: userId,
        channel: channelId
    });

    return res.status(200).json(
        new ApiResponse(200, subscription, "Subscribed successfully")
    );
});

const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    const { channelId } = req.params;

    if (!channelId) {
        throw new ApiError(400, "Channel ID is required");
    }

    const channel = await User.findById(channelId);

    if (!channel) {
        throw new ApiError(404, "Channel not found");
    }

    const subscribers = await Subscription.find({
        channel: channelId
    }).populate("subscriber", "username");

    return res.status(200).json(
        new ApiResponse(
            200,
            { subscribers },
            "Channel subscribers fetched successfully"
        )
    );
});

const getSubscribedChannels = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    const subscribedChannels = await Subscription.find({
        subscriber: userId
    }).populate("channel", "username");

    return res.status(200).json(
        new ApiResponse(
            200,
            { subscribedChannels },
            "Subscribed channels fetched successfully"
        )
    );
});

export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
};