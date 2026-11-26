"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRouter = void 0;
const express_1 = require("express");
const post_controller_1 = __importDefault(require("./controller/post.controller"));
const comment_controller_1 = __importDefault(require("../comment/controller/comment.controller"));
const guard_1 = require("../../lib/auth/guard");
exports.postRouter = (0, express_1.Router)();
// Post CRUD Endpoints
exports.postRouter.post("/", guard_1.authGuard, (req, res, next) => post_controller_1.default.createPost(req, res, next));
exports.postRouter.get("/", guard_1.authGuard, (req, res, next) => post_controller_1.default.getAllPosts(req, res, next));
exports.postRouter.get("/my-posts", guard_1.authGuard, (req, res, next) => post_controller_1.default.getAllPosts(req, res, next));
exports.postRouter.get("/:id", guard_1.optionalAuthGuard, (req, res, next) => post_controller_1.default.getSinglePost(req, res, next));
exports.postRouter.patch("/:id", guard_1.authGuard, (req, res, next) => post_controller_1.default.updatePost(req, res, next));
exports.postRouter.put("/:id", guard_1.authGuard, (req, res, next) => post_controller_1.default.updatePost(req, res, next));
exports.postRouter.delete("/:id", guard_1.authGuard, (req, res, next) => post_controller_1.default.deletePost(req, res, next));
// Nested Comment Endpoints under Post
exports.postRouter.post("/:postId/comments", guard_1.authGuard, (req, res, next) => comment_controller_1.default.createComment(req, res, next));
exports.postRouter.post("/:postId/comment", guard_1.authGuard, (req, res, next) => comment_controller_1.default.createComment(req, res, next));
exports.postRouter.get("/:postId/comments", guard_1.optionalAuthGuard, (req, res, next) => comment_controller_1.default.getPostComments(req, res, next));
exports.default = exports.postRouter;
