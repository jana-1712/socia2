"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentService = void 0;
const mongoose_1 = require("mongoose");
const comment_repository_1 = __importDefault(require("../repository/comment.repository"));
const post_repository_1 = __importDefault(require("../../post/repository/post.repository"));
const app_error_1 = require("../../../lib/error/app-error");
class CommentService {
    async createComment(userId, postId, data) {
        if (!postId || !mongoose_1.Types.ObjectId.isValid(postId)) {
            throw new app_error_1.AppError("Invalid or missing post ID", 400);
        }
        if (!data.content || data.content.trim().length === 0) {
            throw new app_error_1.AppError("Comment content cannot be empty", 400);
        }
        const post = await post_repository_1.default.findById(postId);
        if (!post) {
            throw new app_error_1.AppError("Post not found", 404);
        }
        if (post.allowsComments === false) {
            throw new app_error_1.AppError("Comments are disabled for this post", 400);
        }
        const comment = await comment_repository_1.default.create({
            content: data.content.trim(),
            postId: new mongoose_1.Types.ObjectId(postId),
            userId: new mongoose_1.Types.ObjectId(userId)
        });
        // Increment post's commentsCount
        await post_repository_1.default.updateCommentsCount(postId, 1);
        return comment_repository_1.default.findCommentWithDetails(comment._id);
    }
    async getPostComments(postId, page = 1, limit = 20) {
        if (!postId || !mongoose_1.Types.ObjectId.isValid(postId)) {
            throw new app_error_1.AppError("Invalid or missing post ID", 400);
        }
        const post = await post_repository_1.default.findById(postId);
        if (!post) {
            throw new app_error_1.AppError("Post not found", 404);
        }
        const skip = (page - 1) * limit;
        return comment_repository_1.default.findCommentsByPostId(postId, skip, limit);
    }
    async getSingleComment(commentId) {
        if (!commentId || !mongoose_1.Types.ObjectId.isValid(commentId)) {
            throw new app_error_1.AppError("Invalid comment ID", 400);
        }
        const comment = await comment_repository_1.default.findCommentWithDetails(commentId);
        if (!comment) {
            throw new app_error_1.AppError("Comment not found", 404);
        }
        return comment;
    }
    async updateComment(userId, commentId, data) {
        if (!commentId || !mongoose_1.Types.ObjectId.isValid(commentId)) {
            throw new app_error_1.AppError("Invalid comment ID", 400);
        }
        if (!data.content || data.content.trim().length === 0) {
            throw new app_error_1.AppError("Comment content cannot be empty", 400);
        }
        const comment = await comment_repository_1.default.findById(commentId);
        if (!comment) {
            throw new app_error_1.AppError("Comment not found", 404);
        }
        // Only the comment owner can update their comment
        if (comment.userId.toString() !== userId) {
            throw new app_error_1.AppError("Forbidden: Only the comment owner can update their comment", 403);
        }
        const updated = await comment_repository_1.default.updateById(commentId, {
            content: data.content.trim()
        });
        return comment_repository_1.default.findCommentWithDetails(updated._id);
    }
    async deleteComment(userId, commentId) {
        if (!commentId || !mongoose_1.Types.ObjectId.isValid(commentId)) {
            throw new app_error_1.AppError("Invalid comment ID", 400);
        }
        const comment = await comment_repository_1.default.findById(commentId);
        if (!comment) {
            throw new app_error_1.AppError("Comment not found", 404);
        }
        const post = await post_repository_1.default.findById(comment.postId);
        // Permission: Comment owner OR Post owner can delete the comment
        const isCommentOwner = comment.userId.toString() === userId;
        const isPostOwner = post && post.userId.toString() === userId;
        if (!isCommentOwner && !isPostOwner) {
            throw new app_error_1.AppError("Forbidden: Only the comment owner or the post owner can delete this comment", 403);
        }
        // Delete the comment
        await comment_repository_1.default.delete(commentId);
        // Decrement post commentsCount
        if (post) {
            await post_repository_1.default.updateCommentsCount(comment.postId, -1);
        }
        return { message: "Comment deleted successfully" };
    }
}
exports.CommentService = CommentService;
exports.default = new CommentService();
