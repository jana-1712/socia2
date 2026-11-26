import { Types } from "mongoose";
import postRepository from "../repository/post.repository";
import commentRepository from "../../comment/repository/comment.repository";
import { CreatePostDto, UpdatePostDto } from "../dto";
import { AppError } from "../../../lib/error/app-error";

export class PostService {
    async createPost(userId: string, data: CreatePostDto) {
        if (!data.content || data.content.trim().length === 0) {
            throw new AppError("Post content cannot be empty", 400);
        }

        const newPost = await postRepository.create({
            content: data.content.trim(),
            userId: new Types.ObjectId(userId),
            allowsComments: data.allowsComments !== undefined ? data.allowsComments : true,
            commentsCount: 0,
            reactionsCount: 0
        });

        return postRepository.findPostWithAuthor(newPost._id);
    }

    async getMyPosts(userId: string, page: number = 1, limit: number = 20) {
        const skip = (page - 1) * limit;
        return postRepository.findUserPosts(userId, skip, limit);
    }

    async getSinglePost(postId: string) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const post = await postRepository.findPostWithAuthor(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }

        return post;
    }

    async updatePost(userId: string, postId: string, data: UpdatePostDto) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const post = await postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }

        if (post.userId.toString() !== userId) {
            throw new AppError("Forbidden: Only the post owner can update their post", 403);
        }

        const updateData: any = {};
        if (data.content !== undefined) {
            if (data.content.trim().length === 0) {
                throw new AppError("Post content cannot be empty", 400);
            }
            updateData.content = data.content.trim();
        }
        if (data.allowsComments !== undefined) {
            updateData.allowsComments = Boolean(data.allowsComments);
        }

        const updated = await postRepository.updateById(postId, updateData);
        return postRepository.findPostWithAuthor(updated!._id);
    }

    async deletePost(userId: string, postId: string) {
        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const post = await postRepository.findById(postId);
        if (!post) {
            throw new AppError("Post not found", 404);
        }

        if (post.userId.toString() !== userId) {
            throw new AppError("Forbidden: Only the post owner can delete their post", 403);
        }

        // Cascade delete all comments belonging to this post
        await commentRepository.deleteByPostId(postId);

        // Delete post
        await postRepository.delete(postId);

        return { message: "Post and its comments deleted successfully" };
    }
}

export default new PostService();
