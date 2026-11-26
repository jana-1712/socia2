import { Types } from "mongoose";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IComment, Comment } from "../model/comment.model";

class CommentRepository extends AbstractRepository<IComment> {
    constructor() {
        super(Comment);
    }

    async findCommentsByPostId(postId: string | Types.ObjectId, skip: number = 0, limit: number = 20) {
        const filter = { postId: new Types.ObjectId(postId) };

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

    async findCommentWithDetails(commentId: string | Types.ObjectId) {
        return this.model.findById(commentId)
            .populate("userId", "userName profilePic email")
            .populate("postId", "content userId allowsComments");
    }

    async deleteByPostId(postId: string | Types.ObjectId) {
        return this.model.deleteMany({ postId: new Types.ObjectId(postId) });
    }
}

export default new CommentRepository();
