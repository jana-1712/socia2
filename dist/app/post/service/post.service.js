"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const mongoose_1 = require("mongoose");
const post_repository_1 = __importDefault(require("../repository/post.repository"));
const comment_repository_1 = __importDefault(require("../../comment/repository/comment.repository"));
const app_error_1 = require("../../../lib/error/app-error");
class PostService {
    async createPost(userId, data) {
        if (!data.content || data.content.trim().length === 0) {
            throw new app_error_1.AppError("Post content cannot be empty", 400);
        }
        const newPost = await post_repository_1.default.create({
            content: data.content.trim(),
            userId: new mongoose_1.Types.ObjectId(userId),
            allowsComments: data.allowsComments !== undefined ? data.allowsComments : true,
            commentsCount: 0,
            reactionsCount: 0
        });
        return post_repository_1.default.findPostWithAuthor(newPost._id);
    }
    async getMyPosts(userId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        return post_repository_1.default.findUserPosts(userId, skip, limit);
    }
    async getSinglePost(postId) {
        if (!mongoose_1.Types.ObjectId.isValid(postId)) {
            throw new app_error_1.AppError("Invalid post ID", 400);
        }
        const post = await post_repository_1.default.findPostWithAuthor(postId);
        if (!post) {
            throw new app_error_1.AppError("Post not found", 404);
        }
        return post;
    }
    async updatePost(userId, postId, data) {
        if (!mongoose_1.Types.ObjectId.isValid(postId)) {
            throw new app_error_1.AppError("Invalid post ID", 400);
        }
        const post = await post_repository_1.default.findById(postId);
        if (!post) {
            throw new app_error_1.AppError("Post not found", 404);
        }
        if (post.userId.toString() !== userId) {
            throw new app_error_1.AppError("Forbidden: Only the post owner can update their post", 403);
        }
        const updateData = {};
        if (data.content !== undefined) {
            if (data.content.trim().length === 0) {
                throw new app_error_1.AppError("Post content cannot be empty", 400);
            }
            updateData.content = data.content.trim();
        }
        if (data.allowsComments !== undefined) {
            updateData.allowsComments = Boolean(data.allowsComments);
        }
        const updated = await post_repository_1.default.updateById(postId, updateData);
        return post_repository_1.default.findPostWithAuthor(updated._id);
    }
    async deletePost(userId, postId) {
        if (!mongoose_1.Types.ObjectId.isValid(postId)) {
            throw new app_error_1.AppError("Invalid post ID", 400);
        }
        const post = await post_repository_1.default.findById(postId);
        if (!post) {
            throw new app_error_1.AppError("Post not found", 404);
        }
        if (post.userId.toString() !== userId) {
            throw new app_error_1.AppError("Forbidden: Only the post owner can delete their post", 403);
        }
        // Cascade delete all comments belonging to this post
        await comment_repository_1.default.deleteByPostId(postId);
        // Delete post
        await post_repository_1.default.delete(postId);
        return { message: "Post and its comments deleted successfully" };
    }
}
exports.PostService = PostService;
exports.default = new PostService();
