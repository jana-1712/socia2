"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comment = void 0;
const mongoose_1 = require("mongoose");
const commentSchema = new mongoose_1.Schema({
    content: {
        type: String,
        required: [true, "Comment content is required"],
        trim: true,
        minlength: [1, "Comment content cannot be empty"],
        maxlength: [500, "Comment content cannot exceed 500 characters"]
    },
    postId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Post",
        required: [true, "Post ID is required"],
        index: true
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User ID is required"],
        index: true
    }
}, {
    timestamps: true
});
commentSchema.index({ postId: 1, createdAt: -1 });
exports.Comment = (0, mongoose_1.model)("Comment", commentSchema);
exports.default = exports.Comment;
