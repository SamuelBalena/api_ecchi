const Post = require("../models/Post");
const { successResponse, errorResponse } = require("../utils/apiResponse");

async function createPost(req, res) {
  try {
    const post = await Post.create(req.body);
    return successResponse(res, 201, "Post criado com sucesso", post);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
}

async function listPosts(req, res) {
  try {
    const posts = await Post.find().populate("collectionId").sort({ createdAt: -1 });
    return successResponse(res, 200, "Posts listados com sucesso", posts);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

async function getPostById(req, res) {
  try {
    const post = await Post.findById(req.params.id).populate("collectionId");

    if (!post) {
      return errorResponse(res, 404, "Post nao encontrado");
    }

    return successResponse(res, 200, "Post encontrado com sucesso", post);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

async function updatePost(req, res) {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!post) {
      return errorResponse(res, 404, "Post nao encontrado");
    }

    return successResponse(res, 200, "Post atualizado com sucesso", post);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
}

async function deletePost(req, res) {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return errorResponse(res, 404, "Post nao encontrado");
    }

    return successResponse(res, 200, "Post deletado com sucesso");
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

module.exports = {
  createPost,
  listPosts,
  getPostById,
  updatePost,
  deletePost
};
