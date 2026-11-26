import { Router } from "express";
import commentController from "./controller/comment.controller";
import { authGuard, optionalAuthGuard } from "../../lib/auth/guard";

export const commentRouter = Router();

// Create Comment
commentRouter.post("/:postId", authGuard, (req, res, next) => commentController.createComment(req, res, next));
commentRouter.post("/", authGuard, (req, res, next) => commentController.createComment(req, res, next));

// Get Comments of a Post
commentRouter.get("/post/:postId", optionalAuthGuard, (req, res, next) => commentController.getPostComments(req, res, next));

// Single Comment Operations
commentRouter.get("/:id", optionalAuthGuard, (req, res, next) => commentController.getSingleComment(req, res, next));
commentRouter.patch("/:id", authGuard, (req, res, next) => commentController.updateComment(req, res, next));
commentRouter.put("/:id", authGuard, (req, res, next) => commentController.updateComment(req, res, next));
commentRouter.delete("/:id", authGuard, (req, res, next) => commentController.deleteComment(req, res, next));

export default commentRouter;
