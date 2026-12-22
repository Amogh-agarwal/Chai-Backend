# ChaiTube Frontend

React + Vite frontend for the existing Chai-Backend Express API.

## Fast setup

1. Extract this folder next to your `Chai-Backend` folder.
2. Open a terminal in `chaitube-frontend`.
3. Run `npm install`.
4. Copy `.env.example` to `.env` (Windows: `copy .env.example .env`) and keep:
   `VITE_API_BASE_URL=http://localhost:8000/api/v1`
5. Start your backend on port 8000.
6. Run `npm run dev` and open the local URL Vite prints (usually http://localhost:5173).

## Included

- Register and login using the backend's actual request fields and cookie auth
- Public video feed and watch page
- Video upload with `videoFile` and `thumbnail` multipart fields
- Comments and video likes
- Profile editing and image uploads
- Creator dashboard and channel video list
- Watch history, liked videos, playlists, subscriptions, and tweets
- Responsive dark UI

## Backend fixes required

The frontend is aligned to the current repository routes, but the following existing controller issues should be corrected in `Chai-Backend`:

1. `src/controllers/video.controller.js`: `getVideoById` reads `req.params.video_id`, while the route is `:videoId`. Change it to `const { videoId } = req.params;` and call `Video.findById(videoId)`.
2. `src/controllers/like.controller.js`: in all three toggle handlers, replace `await existingLike.findByIdAndDelete(existingLike._id)` with `await Like.findByIdAndDelete(existingLike._id)`.
3. `src/controllers/tweet.controller.js`: route uses `:tweetId`, but update/delete read `req.params.tweetid`. Change both to `req.params.tweetId`.
4. `src/controllers/user.controller.js`: `getWatchHistory` uses `mongoose.Types.ObjectId` but the shown controller does not import mongoose. Add `import mongoose from "mongoose";`.
5. `src/controllers/user.controller.js`: `getUserChannelProfile` is protected by `verifyJWT`; keep in mind channel pages require login in the current backend.
6. `src/controllers/video.controller.js`: video update/delete try to read `.public_id` from `video.thumbnail` and `video.videoFile`, which are URL strings in the current schema. Cloudinary deletion there will fail unless you store public IDs in the model or change deletion logic.

## Important notes

- Your backend CORS configuration must allow the Vite origin, typically `http://localhost:5173`, and `credentials: true`.
- Browser cookies must be enabled. For local development, use HTTP on localhost for both apps.
- The current backend's subscription listing expects a subscriber ID. The UI uses `/subscriptions/u/me`; if your backend doesn't special-case `me`, change that route/controller to use `req.user._id` (recommended) or update the frontend to pass the logged-in user's MongoDB `_id`.
- This is a working frontend foundation wired to your current API. Backend route/controller bugs listed above can prevent the corresponding features from working until fixed.
