"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentController = void 0;
const comment_service_1 = __importDefault(require("../service/comment.service"));
class CommentController {
    async createComment(req, res, next) {
        try {
            const userId = req.user.id;
            const rawPostId = req.params.postId || req.body.postId;
            const postId = Array.isArray(rawPostId) ? rawPostId[0] : String(rawPostId);
            const comment = await comment_service_1.default.createComment(userId, postId, req.body);
            res.status(201).json({
                success: true,
                message: "Comment added successfully",
                data: comment
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getPostComments(req, res, next) {
        try {
            const rawPostId = req.params.postId;
            const postId = Array.isArray(rawPostId) ? rawPostId[0] : String(rawPostId);
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 20;
            const result = await comment_service_1.default.getPostComments(postId, page, limit);
            res.status(200).json({
                success: true,
                data: result.comments,
                total: result.total,
                page,
                limit
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getSingleComment(req, res, next) {
        try {
            const rawId = req.params.id;
            const commentId = Array.isArray(rawId) ? rawId[0] : String(rawId);
            const comment = await comment_service_1.default.getSingleComment(commentId);
            res.status(200).json({
                success: true,
                data: comment
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updateComment(req, res, next) {
        try {
            const userId = req.user.id;
            const rawId = req.params.id;
            const commentId = Array.isArray(rawId) ? rawId[0] : String(rawId);
            const updated = await comment_service_1.default.updateComment(userId, commentId, req.body);
            res.status(200).json({
                success: true,
                message: "Comment updated successfully",
                data: updated
            });
        }
        catch (error) {
            next(error);
        }
    }
    async deleteComment(req, res, next) {
        try {
            const userId = req.user.id;
            const rawId = req.params.id;
            const commentId = Array.isArray(rawId) ? rawId[0] : String(rawId);
            const result = await comment_service_1.default.deleteComment(userId, commentId);
            res.status(200).json({
                success: true,
                message: result.message
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.CommentController = CommentController;
exports.default = new CommentController();
