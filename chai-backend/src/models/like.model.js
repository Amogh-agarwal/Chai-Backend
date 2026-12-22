import mongoose, { Schema } from "mongoose";

const likeSchema = new Schema(
    {
        video: {
            type: Schema.Types.ObjectId,
            ref: "Video"
        },
        comment: {
            type: Schema.Types.ObjectId,
            ref: "Comment"
        },
        tweet: {
            type: Schema.Types.ObjectId,
            ref: "Tweet"
        },
        likedBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// A like must belong to exactly one target:
// video OR comment OR tweet.
likeSchema.pre("validate", function () {
    const targets = [
        this.video,
        this.comment,
        this.tweet
    ].filter(Boolean);

    if (targets.length !== 1) {
        this.invalidate(
            "video",
            "A like must belong to exactly one video, comment, or tweet"
        );
    }
});

// Prevent duplicate likes by the same user.
likeSchema.index(
    { likedBy: 1, video: 1 },
    {
        unique: true,
        partialFilterExpression: {
            video: { $type: "objectId" }
        }
    }
);

likeSchema.index(
    { likedBy: 1, comment: 1 },
    {
        unique: true,
        partialFilterExpression: {
            comment: { $type: "objectId" }
        }
    }
);

likeSchema.index(
    { likedBy: 1, tweet: 1 },
    {
        unique: true,
        partialFilterExpression: {
            tweet: { $type: "objectId" }
        }
    }
);

export const Like = mongoose.model("Like", likeSchema);