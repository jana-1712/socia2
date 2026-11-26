"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const abstract_repository_1 = require("../../../lib/db/abstract.repository");
const comment_model_1 = require("../model/comment.model");
class CommentRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(comment_model_1.Comment);
    }
    async findCommentsByPostId(postId, skip = 0, limit = 20) {
        const filter = { postId: new mongoose_1.Types.ObjectId(postId) };
        const [comments, total] = await Promise.all([
            this.model.find(filter)
                .populate("userId", "userName profilePic email")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            this.model.countDocuments(filter)
        ]);
        return { comments, total };
    }
    async findCommentWithDetails(commentId) {
        return this.model.findById(commentId)
            .populate("userId", "userName profilePic email")
            .populate("postId", "content userId allowsComments");
    }
    async deleteByPostId(postId) {
        return this.model.deleteMany({ postId: new mongoose_1.Types.ObjectId(postId) });
    }
}
exports.default = new CommentRepository();
