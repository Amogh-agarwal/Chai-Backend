import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/apiErroe.js";
import { User } from "../models/user.models.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js";



const registerUser = asyncHandler( async (req, res) => {

    // 1. get user details from frontend
    // 2. validation - not empty
    // 3. check if user already exists: username, email
    // 4. check for images, check for avatar
    // 5. upload them to cloudinary, avatar
    // 6. create user object - create entry in db
    // 7. remove password and refresh token field from response
    // 8. check for user creation
    // 9. return res

    //1
    const {fullname, username, email, password } = req.body;
    console.log(email)

    //2
    if([fullname, username, email, password].some((field) => !field.trim()=== ""))  
        {
        throw new ApiError("All fields are required", 400)
    }

    //3
    const existedUser = await User.findOne({
        $or: [
            {username: username},
            {email: email}
        ]
    })
    if(existedUser){
        throw new ApiError(409, "User already exists" )
    }

    //4
    const avatarLocalpath = req.files?.avatar[0]?.path;
    const coverImageLocalpath = req.files?.coverImage[0]?.path;

    if(!avatarLocalpath){
        throw new ApiError(400, "Avatar is required")
    }

    //5
    const avatar = await uploadOnCloudinary(avatarLocalpath);
    const coverImage = await uploadOnCloudinary(coverImageLocalpath);
    
    if(!avatar)
    {
        throw new ApiError(500, "Avatar upload failed")
    }

    //6
    const user = await User.create({
        fullname,
        username: username.toLowerCase(),
        email,
        password,
        avatar : avatar.url,
        coverImage : coverImage?.url || ""
})

    //7
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    //8

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user")
    }

    //9

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User registered successfully")
    )
})

export {
    registerUser
}
