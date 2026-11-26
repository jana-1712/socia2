import { Schema, model, Types } from "mongoose";

export interface IPost {
    content: string;
    userId: Types.ObjectId;
    commentsCount: number;
    reactionsCount: number;
    allowsComments: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

const schema = new Schema<IPost>(
    {
        content: {
            type: String,
            required: [true, "Post content is required"],
            trim: true,
            minlength: [1, "Post content cannot be empty"],
            maxlength: [1000, "Post content cannot exceed 1000 characters"]
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User ID is required"],
            index: true
        },
        commentsCount: {
            type: Number,
            default: 0
        },
        reactionsCount: {
            type: Number,
            default: 0
        },
        allowsComments: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

schema.index({ userId: 1, createdAt: -1 });

export const Post = model<IPost>("Post", schema);
export default Post;
