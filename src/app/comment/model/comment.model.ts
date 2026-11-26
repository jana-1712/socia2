import { Schema, model, Types, Document } from "mongoose";

export interface IComment extends Document {
    content: string;
    postId: Types.ObjectId;
    userId: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}

const commentSchema = new Schema<IComment>(
    {
        content: {
            type: String,
            required: [true, "Comment content is required"],
            trim: true,
            minlength: [1, "Comment content cannot be empty"],
            maxlength: [500, "Comment content cannot exceed 500 characters"]
        },
        postId: {
            type: Schema.Types.ObjectId,
            ref: "Post",
            required: [true, "Post ID is required"],
            index: true
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User ID is required"],
            index: true
        }
    },
    {
        timestamps: true
    }
);

commentSchema.index({ postId: 1, createdAt: -1 });

export const Comment = model<IComment>("Comment", commentSchema);
export default Comment;
