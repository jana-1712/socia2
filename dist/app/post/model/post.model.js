"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Post = void 0;
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    content: {
        type: String,
        required: [true, "Post content is required"],
        trim: true,
        minlength: [1, "Post content cannot be empty"],
        maxlength: [1000, "Post content cannot exceed 1000 characters"]
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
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
}, {
    timestamps: true
});
schema.index({ userId: 1, createdAt: -1 });
exports.Post = (0, mongoose_1.model)("Post", schema);
exports.default = exports.Post;
