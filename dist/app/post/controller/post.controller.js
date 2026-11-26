"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostController = void 0;
const post_service_1 = __importDefault(require("../service/post.service"));
class PostController {
    async createPost(req, res, next) {
        try {
            const userId = req.user.id;
            const post = await post_service_1.default.createPost(userId, req.body);
            res.status(201).json({
                success: true,
                message: "Post created successfully",
                data: post
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAllPosts(req, res, next) {
        try {
            const userId = req.user.id;
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 20;
            const result = await post_service_1.default.getMyPosts(userId, page, limit);
            res.status(200).json({
                success: true,
                data: result.posts,
                total: result.total,
                page,
                limit
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getSinglePost(req, res, next) {
        try {
            const postId = Array.isArray(req.params.id) ? req.params.id[0] : String(req.params.id);
            const post = await post_service_1.default.getSinglePost(postId);
            res.status(200).json({
                success: true,
                data: post
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updatePost(req, res, next) {
        try {
            const userId = req.user.id;
            const postId = Array.isArray(req.params.id) ? req.params.id[0] : String(req.params.id);
            const updated = await post_service_1.default.updatePost(userId, postId, req.body);
            res.status(200).json({
                success: true,
                message: "Post updated successfully",
                data: updated
            });
        }
        catch (error) {
            next(error);
        }
    }
    async deletePost(req, res, next) {
        try {
            const userId = req.user.id;
            const postId = Array.isArray(req.params.id) ? req.params.id[0] : String(req.params.id);
            const result = await post_service_1.default.deletePost(userId, postId);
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
exports.PostController = PostController;
exports.default = new PostController();
