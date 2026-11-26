import type { Request, Response, NextFunction } from "express";
import commentService from "../service/comment.service";

export class CommentController {
    async createComment(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const rawPostId = req.params.postId || req.body.postId;
            const postId = Array.isArray(rawPostId) ? rawPostId[0] : String(rawPostId);

            const comment = await commentService.createComment(userId, postId, req.body);
            res.status(201).json({
                success: true,
                message: "Comment added successfully",
                data: comment
            });
        } catch (error) {
            next(error);
        }
    }

    async getPostComments(req: Request, res: Response, next: NextFunction) {
        try {
            const rawPostId = req.params.postId;
            const postId = Array.isArray(rawPostId) ? rawPostId[0] : String(rawPostId);
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 20;

            const result = await commentService.getPostComments(postId, page, limit);
            res.status(200).json({
                success: true,
                data: result.comments,
                total: result.total,
                page,
                limit
            });
        } catch (error) {
            next(error);
        }
    }

    async getSingleComment(req: Request, res: Response, next: NextFunction) {
        try {
            const rawId = req.params.id;
            const commentId = Array.isArray(rawId) ? rawId[0] : String(rawId);

            const comment = await commentService.getSingleComment(commentId);
            res.status(200).json({
                success: true,
                data: comment
            });
        } catch (error) {
            next(error);
        }
    }

    async updateComment(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const rawId = req.params.id;
            const commentId = Array.isArray(rawId) ? rawId[0] : String(rawId);

            const updated = await commentService.updateComment(userId, commentId, req.body);
            res.status(200).json({
                success: true,
                message: "Comment updated successfully",
                data: updated
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteComment(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const rawId = req.params.id;
            const commentId = Array.isArray(rawId) ? rawId[0] : String(rawId);

            const result = await commentService.deleteComment(userId, commentId);
            res.status(200).json({
                success: true,
                message: result.message
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new CommentController();
