"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRouter = void 0;
const express_1 = require("express");
const comment_controller_1 = __importDefault(require("./controller/comment.controller"));
const guard_1 = require("../../lib/auth/guard");
exports.commentRouter = (0, express_1.Router)();
// Create Comment
exports.commentRouter.post("/:postId", guard_1.authGuard, (req, res, next) => comment_controller_1.default.createComment(req, res, next));
exports.commentRouter.post("/", guard_1.authGuard, (req, res, next) => comment_controller_1.default.createComment(req, res, next));
// Get Comments of a Post
exports.commentRouter.get("/post/:postId", guard_1.optionalAuthGuard, (req, res, next) => comment_controller_1.default.getPostComments(req, res, next));
// Single Comment Operations
exports.commentRouter.get("/:id", guard_1.optionalAuthGuard, (req, res, next) => comment_controller_1.default.getSingleComment(req, res, next));
exports.commentRouter.patch("/:id", guard_1.authGuard, (req, res, next) => comment_controller_1.default.updateComment(req, res, next));
exports.commentRouter.put("/:id", guard_1.authGuard, (req, res, next) => comment_controller_1.default.updateComment(req, res, next));
exports.commentRouter.delete("/:id", guard_1.authGuard, (req, res, next) => comment_controller_1.default.deleteComment(req, res, next));
exports.default = exports.commentRouter;
