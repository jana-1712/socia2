export interface CreateCommentDto {
    content: string;
    postId?: string;
}

export interface UpdateCommentDto {
    content: string;
}

export interface CommentQueryDto {
    page?: number;
    limit?: number;
}
