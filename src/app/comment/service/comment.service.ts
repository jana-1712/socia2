import { Types } from "mongoose";
import commentRepository from "../repository/comment.repository";
import postRepository from "../../post/repository/post.repository";
import { CreateCommentDto, UpdateCommentDto } from "../dto";
import { AppError } from "../../../lib/error/app-error";

export class CommentService {
    async createComment(userId: string, postId: string, data: CreateCommentDto) {
        if (!postId || !Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid or missing post ID", 400);
        }

        if (!data.content || data.content.trim().length === 0) {
            throw new AppError("Comment content cannot be empty", 400);
        }

        const post = await postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }

        if (post.allowsComments === false) {
            throw new AppError("Comments are disabled for this post", 400);
        }

        const comment = await commentRepository.create({
            content: data.content.trim(),
            postId: new Types.ObjectId(postId),
            userId: new Types.ObjectId(userId)
        });

        // Increment post's commentsCount
        await postRepository.updateCommentsCount(postId, 1);

        return commentRepository.findCommentWithDetails(comment._id);
    }

    async getPostComments(postId: string, page: number = 1, limit: number = 20) {
        if (!postId || !Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid or missing post ID", 400);
        }

        const post = await postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }

        const skip = (page - 1) * limit;
        return commentRepository.findCommentsByPostId(postId, skip, limit);
    }

    async getSingleComment(commentId: string) {
        if (!commentId || !Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }

        const comment = await commentRepository.findCommentWithDetails(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }

        return comment;
    }

    async updateComment(userId: string, commentId: string, data: UpdateCommentDto) {
        if (!commentId || !Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }

        if (!data.content || data.content.trim().length === 0) {
            throw new AppError("Comment content cannot be empty", 400);
        }

        const comment = await commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }

        // Only the comment owner can update their comment
        if (comment.userId.toString() !== userId) {
            throw new AppError("Forbidden: Only the comment owner can update their comment", 403);
        }

        const updated = await commentRepository.updateById(commentId, {
            content: data.content.trim()
        });

        return commentRepository.findCommentWithDetails(updated!._id);
    }

    async deleteComment(userId: string, commentId: string) {
        if (!commentId || !Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }

        const comment = await commentRepository.findById(commentId);
        if (!comment) {
            throw new AppError("Comment not found", 404);
        }

        const post = await postRepository.findById(comment.postId);

        // Permission: Comment owner OR Post owner can delete the comment
        const isCommentOwner = comment.userId.toString() === userId;
        const isPostOwner = post && post.userId.toString() === userId;

        if (!isCommentOwner && !isPostOwner) {
            throw new AppError("Forbidden: Only the comment owner or the post owner can delete this comment", 403);
        }

        // Delete the comment
        await commentRepository.delete(commentId);

        // Decrement post commentsCount
        if (post) {
            await postRepository.updateCommentsCount(comment.postId, -1);
        }

        return { message: "Comment deleted successfully" };
    }
}

export default new CommentService();
