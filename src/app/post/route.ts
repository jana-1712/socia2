import { Router } from "express";
import postController from "./controller/post.controller";
import commentController from "../comment/controller/comment.controller";
import { authGuard, optionalAuthGuard } from "../../lib/auth/guard";

export const postRouter = Router();

// Post CRUD Endpoints
postRouter.post("/", authGuard, (req, res, next) => postController.createPost(req, res, next));
postRouter.get("/", authGuard, (req, res, next) => postController.getAllPosts(req, res, next));
postRouter.get("/my-posts", authGuard, (req, res, next) => postController.getAllPosts(req, res, next));
postRouter.get("/:id", optionalAuthGuard, (req, res, next) => postController.getSinglePost(req, res, next));
postRouter.patch("/:id", authGuard, (req, res, next) => postController.updatePost(req, res, next));
postRouter.put("/:id", authGuard, (req, res, next) => postController.updatePost(req, res, next));
postRouter.delete("/:id", authGuard, (req, res, next) => postController.deletePost(req, res, next));

// Nested Comment Endpoints under Post
postRouter.post("/:postId/comments", authGuard, (req, res, next) => commentController.createComment(req, res, next));
postRouter.post("/:postId/comment", authGuard, (req, res, next) => commentController.createComment(req, res, next));
postRouter.get("/:postId/comments", optionalAuthGuard, (req, res, next) => commentController.getPostComments(req, res, next));

export default postRouter;
