import mongoose, { Schema, Document } from "mongoose";

export interface Message extends Document {
    content: string;
    createAt: Date;
}

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    isVerified: boolean;
    isAcceptingMessage: boolean;
    messages: Message[]
}


const MessageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true,
    },
    createAt: {
        type: Date,
        required: true,
        default: Date.now,
    },
});

const UserSchema: Schema<User> = new Schema({
    username: {
        type: String,
        required: [true, "User name is required"],
        trim: true,
        unique: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        unique: true,
        match: [/\b[\w\.-]+@[\w\.-]+\.\w{2,4}\b/gi, "please use a vaild Email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    verifyCode: {
        type: String,
        required: [true, "verify Code is required"],
    },
    isVerified: {
        type: Boolean,
        defualt: false
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "verify Code Expiry is required"],
    },
    isAcceptingMessage: {
        type: Boolean,
        defualt: true
    },
    messages: [MessageSchema]
});

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User" , UserSchema)

export default UserModel