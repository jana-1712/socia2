"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const abstract_repository_1 = require("../../../lib/db/abstract.repository");
const post_model_1 = require("../model/post.model");
class PostRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(post_model_1.Post);
    }
    async findUserPosts(userId, skip = 0, limit = 20) {
        const filter = { userId: new mongoose_1.Types.ObjectId(userId) };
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
    async findPostWithAuthor(postId) {
        return this.model.findById(postId).populate("userId", "userName profilePic email");
    }
    async updateCommentsCount(postId, change) {
        return this.model.findByIdAndUpdate(postId, { $inc: { commentsCount: change } }, { new: true });
    }
}
exports.default = new PostRepository();
