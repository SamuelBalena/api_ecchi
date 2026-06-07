const Collection = require("../models/Collection");
const { successResponse, errorResponse } = require("../utils/apiResponse");

async function createCollection(req, res) {
  try {
    const collection = await Collection.create(req.body);
    return successResponse(res, 201, "Colecao criada com sucesso", collection);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
}

async function listCollections(req, res) {
  try {
    const collections = await Collection.find().sort({ createdAt: -1 });
    return successResponse(res, 200, "Colecoes listadas com sucesso", collections);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

async function getCollectionById(req, res) {
  try {
    const collection = await Collection.findById(req.params.id);

    if (!collection) {
      return errorResponse(res, 404, "Colecao nao encontrada");
    }

    return successResponse(res, 200, "Colecao encontrada com sucesso", collection);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

async function updateCollection(req, res) {
  try {
    const collection = await Collection.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!collection) {
      return errorResponse(res, 404, "Colecao nao encontrada");
    }

    return successResponse(res, 200, "Colecao atualizada com sucesso", collection);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
}

async function deleteCollection(req, res) {
  try {
    const collection = await Collection.findByIdAndDelete(req.params.id);

    if (!collection) {
      return errorResponse(res, 404, "Colecao nao encontrada");
    }

    return successResponse(res, 200, "Colecao deletada com sucesso");
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
}

module.exports = {
  createCollection,
  listCollections,
  getCollectionById,
  updateCollection,
  deleteCollection
};
