import { Types } from "mongoose";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IPost, Post } from "../model/post.model";

class PostRepository extends AbstractRepository<IPost> {
    constructor() {
        super(Post);
    }

    async findUserPosts(userId: string | Types.ObjectId, skip: number = 0, limit: number = 20) {
        const filter = { userId: new Types.ObjectId(userId) };

        const [posts, total] = await Promise.all([
            this.model.find(filter)
                .populate("userId", "userName profilePic email")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            this.model.countDocuments(filter)
        ]);

        return { posts, total };
    }

    async findPostWithAuthor(postId: string | Types.ObjectId) {
        return this.model.findById(postId).populate("userId", "userName profilePic email");
    }

    async updateCommentsCount(postId: string | Types.ObjectId, change: number) {
        return this.model.findByIdAndUpdate(
            postId,
            { $inc: { commentsCount: change } },
            { new: true }
        );
    }
}

export default new PostRepository();
