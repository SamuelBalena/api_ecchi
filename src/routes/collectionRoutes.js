const express = require("express");
const collectionController = require("../controllers/collectionController");

const router = express.Router();

/**
 * @swagger
 * /collections:
 *   post:
 *     summary: Cria uma colecao
 *     tags: [Colecoes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Collection'
 *     responses:
 *       201:
 *         description: Colecao criada com sucesso
 */
router.post("/", collectionController.createCollection);

/**
 * @swagger
 * /collections:
 *   get:
 *     summary: Lista todas as colecoes
 *     tags: [Colecoes]
 *     responses:
 *       200:
 *         description: Lista de colecoes
 */
router.get("/", collectionController.listCollections);

/**
 * @swagger
 * /collections/{id}:
 *   get:
 *     summary: Busca uma colecao pelo ID
 *     tags: [Colecoes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Colecao encontrada
 *       404:
 *         description: Colecao nao encontrada
 */
router.get("/:id", collectionController.getCollectionById);

/**
 * @swagger
 * /collections/{id}:
 *   put:
 *     summary: Atualiza uma colecao
 *     tags: [Colecoes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Collection'
 *     responses:
 *       200:
 *         description: Colecao atualizada
 *       404:
 *         description: Colecao nao encontrada
 */
router.put("/:id", collectionController.updateCollection);

/**
 * @swagger
 * /collections/{id}:
 *   delete:
 *     summary: Deleta uma colecao
 *     tags: [Colecoes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Colecao deletada
 *       404:
 *         description: Colecao nao encontrada
 */
router.delete("/:id", collectionController.deleteCollection);

module.exports = router;
