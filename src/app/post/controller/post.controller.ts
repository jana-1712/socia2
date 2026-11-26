import type { Request, Response, NextFunction } from "express";
import postService from "../service/post.service";

export class PostController {
    async createPost(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const post = await postService.createPost(userId, req.body);
            res.status(201).json({
                success: true,
                message: "Post created successfully",
                data: post
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllPosts(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 20;

            const result = await postService.getMyPosts(userId, page, limit);
            res.status(200).json({
                success: true,
                data: result.posts,
                total: result.total,
                page,
                limit
            });
        } catch (error) {
            next(error);
        }
    }

    async getSinglePost(req: Request, res: Response, next: NextFunction) {
        try {
            const postId = Array.isArray(req.params.id) ? req.params.id[0] : String(req.params.id);
            const post = await postService.getSinglePost(postId);
            res.status(200).json({
                success: true,
                data: post
            });
        } catch (error) {
            next(error);
        }
    }

    async updatePost(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const postId = Array.isArray(req.params.id) ? req.params.id[0] : String(req.params.id);
            const updated = await postService.updatePost(userId, postId, req.body);
            res.status(200).json({
                success: true,
                message: "Post updated successfully",
                data: updated
            });
        } catch (error) {
            next(error);
        }
    }

    async deletePost(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const postId = Array.isArray(req.params.id) ? req.params.id[0] : String(req.params.id);
            const result = await postService.deletePost(userId, postId);
            res.status(200).json({
                success: true,
                message: result.message
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new PostController();
