const User = require("../models/User");
const { successResponse, errorResponse } = require("../utils/apiResponse");

async function createUser(req, res) {
  try {
    const user = await User.create(req.body);
    const userResponse = user.toObject();
    delete userResponse.password;

    return successResponse(res, 201, "Usuario criado com sucesso", userResponse);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
}

async function listUsers(req, res) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return successResponse(res, 200, "Usuarios listados com sucesso", users);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return errorResponse(res, 404, "Usuario nao encontrado");
    }

    return successResponse(res, 200, "Usuario encontrado com sucesso", user);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

async function updateUser(req, res) {
  try {
    const user = await User.findById(req.params.id).select("+password");

    if (!user) {
      return errorResponse(res, 404, "Usuario nao encontrado");
    }

    user.name = req.body.name ?? user.name;
    user.email = req.body.email ?? user.email;
    user.role = req.body.role ?? user.role;

    if (req.body.password) {
      user.password = req.body.password;
    }

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    return successResponse(res, 200, "Usuario atualizado com sucesso", userResponse);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
}

async function deleteUser(req, res) {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return errorResponse(res, 404, "Usuario nao encontrado");
    }

    return successResponse(res, 200, "Usuario deletado com sucesso");
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deleteUser
};
